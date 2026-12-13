///|
/// Local literal rehearsal only; authority remains with the existing host review.
fn lesson_revision_rehearsal_transition_json(text : String) -> String {
  @bridges.lesson_revision_rehearsal_transition_json(@js.Value::cast_from(text)).cast()
}

///|
fn lesson_revision_rehearsal_context(history : LessonHistoryWorkspace) -> Json {
  guard history.change is Some(change) else { return Json::null() }
  guard history.data is Some(data) else {
    return {
      "eligible": false,
      "binding": {
        "change_id": change.selection_id,
        "rehearsal_epoch": change.revision_rehearsal_epoch,
      },
    }
  }
  let accepted = data.versions.filter(v => {
    v.lesson.record == change.original.record && lesson_history_accepted(v)
  })
  let original = lesson_record_value(change.original).unwrap_or(Json::null())
  {
    "eligible": change.operation == "revise" &&
    data.current == Some(change.original.record) &&
    data.head == change.expected_head &&
    data.accepted_reviews == change.accepted_reviews &&
    accepted.length() == 1 &&
    ToJson::to_json(accepted[0].lesson) == ToJson::to_json(change.original),
    "original_guidance": lesson_task_text(original, "guidance"),
    "binding": {
      "change_id": change.selection_id,
      "rehearsal_epoch": change.revision_rehearsal_epoch,
      "original": ToJson::to_json(change.original.record),
      "record": ToJson::to_json(change.original),
      "current": lesson_nullable_reference_json(data.current),
      "head": lesson_nullable_reference_json(data.head),
      "accepted_reviews": Json(data.accepted_reviews),
      "reviews": Json(
        accepted.map(v => {
          Json(
            v.reviews.map(review => {
              "receipt": ToJson::to_json(review.receipt),
              "reviewer": Json::string(review.reviewer.reviewer_id),
              "summary": Json::string(review.summary),
            }),
          )
        }),
      ),
      "fields": {
        "guidance": lesson_change_field(change, "guidance"),
        "reason": lesson_change_field(change, "reason"),
        "applicability": lesson_change_field(change, "applicability"),
        "invalidation": lesson_change_field(change, "invalidation"),
      },
    },
  }
}

///|
fn lesson_revision_rehearsal_transition(
  history : LessonHistoryWorkspace,
  pending : Bool,
  action : Json,
  request_id~ : Int32 = 0,
) -> Json {
  let context = lesson_revision_rehearsal_context(history)
  let request : Json = {
    "request_id": request_id,
    "retained_cases": lesson_retained_cases(context),
    "state": match history.change {
      Some(change) => change.revision_rehearsal
      None => Json::null()
    },
    "context": context,
    "pending": pending,
    "action": action,
  }
  @json.parse(lesson_revision_rehearsal_transition_json(request.stringify())) catch {
    _ => { "error": "Rehearsal could not be read. Discard it and start again." }
  }
}

///|
fn lesson_revision_rehearsal_action(
  history : LessonHistoryWorkspace,
  kind : String,
  field~ : String = "",
  value~ : String = "",
  case_id~ : String = "",
  case_kind~ : String = "",
  request_id~ : Int32 = 0,
) -> Json {
  let draft = match history.change {
    Some(change) => change.revision_rehearsal
    None => Json::null()
  }
  {
    "kind": kind,
    "expected_request": request_id,
    "expected_change": match history.change {
      Some(change) => Json::string(change.selection_id)
      None => Json::null()
    },
    "expected_epoch": match history.change {
      Some(change) => Json::string(change.revision_rehearsal_epoch)
      None => Json::null()
    },
    "expected_revision": lesson_task_field(draft, "revision"),
    "field": field,
    "value": value,
    "case_id": case_id,
    "case_kind": case_kind,
  }
}

///|
fn lesson_revision_rehearsal_update(
  model : Model,
  action : Json,
) -> (@rabbita.Cmd, Model) {
  let state = model.outcome_lessons
  guard state.history.change is Some(change) else {
    return (@rabbita.none, model)
  }
  let result = lesson_revision_rehearsal_transition(
    state.history,
    state.pending,
    action,
    request_id=state.request,
  )
  if result is { "error": String(error), .. } {
    return (
      @rabbita.none,
      {
        ..model,
        outcome_lessons: {
          ..state,
          history: { ..state.history, notice: error, },
        },
      },
    )
  }
  let fields = change.fields.copy()
  let staged = lesson_task_field(result, "stage")
  if staged != Json::null() {
    fields["guidance"] = lesson_task_text(staged, "guidance")
    fields["reason"] = lesson_task_text(staged, "reason")
  }
  (
    @rabbita.none,
    {
      ..model,
      outcome_lessons: {
        ..state,
        history: {
          ..state.history,
          change: Some({
            ..change,
            fields,
            revision_rehearsal: lesson_task_field(result, "state"),
            // Retain a fresh owner even while empty. Null state and a restarted
            // revision counter cannot make detached callbacks current again.
            revision_rehearsal_epoch: if lesson_task_text(action, "kind") ==
              "discard" {
              bookkeeper_nonce()
            } else {
              change.revision_rehearsal_epoch
            },
          }),
          result: None,
          notice: if staged != Json::null() {
            "Exact revised guidance and operator-reported case rationale staged below. Save the ordinary revision for named-human review; current guidance is unchanged."
          } else if lesson_task_text(action, "kind") == "discard" {
            "Local rehearsal discarded. Revision fields and existing accepted guidance are kept."
          } else {
            lesson_task_text(result, "notice")
          },
        },
      },
    },
  )
}
