///|
fn inquiry_path(root : String, source : String) -> String {
  root + "/memory/inquiry/" + inquiry_digest(source) + ".json"
}

///|
async fn inquiry_page(root : String, source : String) -> String {
  guard @fs.exists(root + "/wiki/index.md") else { fail("Expected a MoonBook") }
  let bytes = @fsx.read_retained_bytes(root, source)
  guard bytes.length() <= 16384 else { fail("Use a small observation log") }
  @utf8.decode(bytes)
}

///|
async fn inquiry_memory(
  root : String,
  source : String,
  text : String,
) -> InquiryMemory {
  let path = inquiry_path(root, source)
  let blank : InquiryMemory = {
    contract: "moonbook.keeper.inquiry.v1",
    book_id: book_identity(root),
    source,
    revisions: 0,
    episodes: [],
  }
  if !@fs.exists(path) {
    return blank
  }
  guard @fs.realpath(path) == path && @fs.kind(path) == Regular else {
    fail("Non-local memory")
  }
  let memory : InquiryMemory = @json.from_json(
    @json.parse(@fsx.read_file(path)),
  )
  guard memory.contract == blank.contract &&
    memory.book_id == blank.book_id &&
    memory.source == source &&
    memory.episodes.last() is Some(head) &&
    head.input.basis.book_id == blank.book_id &&
    head.input.basis.source == source else {
    fail("Memory binding")
  }
  if inquiry_tail(head.input.basis, text) is None {
    return blank
  }
  memory
}

///|
fn inquiry_view(memory : InquiryMemory) -> Json {
  guard memory.episodes.last() is Some(e) else { return Json::null() }
  let r = e.input.reading
  let b = e.input.basis
  let a = b.analysis
  {
    "result_id": b.result_id,
    "evidence_id": e.evidence_id,
    "parent": b.parent,
    "focus": { "origin": b.result_id, "relation": r.interest },
    "logic": {
      "observation": a.quote,
      "outcome": a.outcome,
      "variables": a.variables.map(v => {
        Json::object({ "name": v.name, "effect": v.effect })
      }),
    },
    "comparison": {
      "lesson": a.lesson,
      "weights": a.variables.map(v => {
        Json::object({
          "name": v.name,
          "contrast": v.contrast,
          "importance": v.importance,
        })
      }),
      "previous": e.compared_to,
      "verdict": r.verdict,
      "reason": r.reason,
    },
    "emotion": {
      "taste": r.taste,
      "intuition": r.intuition,
      "switch_if": r.switch_if,
      "adjustments": r.adjustments,
      "priorities": e.priorities,
    },
    "decision": {
      "disposition": r.disposition,
      "choice": r.choice,
      "variable": a.variables[r.choice - 1].name,
      "what": r.action,
      "how": r.experiment,
      "hypothesis": r.hypothesis,
      "refutation": r.refutation,
    },
    "question": r.question,
    "route": b.route,
    "revisions": memory.revisions,
    "experience": inquiry_state(memory),
  }
}

///|
/// Return a Book-private checkpoint and a model prompt for only the unread
/// suffix. Example CLI invocation: moonbook wiki keeper recall ./book raw/log.md
pub async fn recall_inquiry(root : String, source : String) -> Json {
  let root = @fs.realpath(root)
  let text = inquiry_page(root, source)
  let memory = inquiry_memory(root, source, text)
  let research = research_history(root, source, text)
  let prior = memory.episodes.last()
  let fresh = match prior {
    Some(head) => inquiry_tail(head.input.basis, text).unwrap()
    None => text.trim().to_owned()
  }
  {
    "book_id": memory.book_id,
    "sha256": inquiry_digest(text),
    "fresh": fresh,
    "memory": inquiry_view(memory),
    "research": research_summary(research),
    "comparison_prompt": if fresh.is_empty() {
      ""
    } else {
      inquiry_comparison(memory, fresh, research~)
    },
    "prompt": if fresh.is_empty() {
      ""
    } else {
      inquiry_prompt(fresh)
    },
  }
}

///|
fn inquiry_fresh(
  b : InquiryBasis,
  prior : InquiryEpisode?,
  text : String,
) -> String raise {
  guard inquiry_tail(b, text) is Some(_) else { fail("Observation edited") }
  let page = text[:b.extent].to_owned()
  guard prior is Some(p) else { return page.trim().to_owned() }
  guard inquiry_tail(p.input.basis, page) is Some(delta) else {
    fail("Stale source")
  }
  delta
}

///|
/// Only after a valid comparison, release personal context to a third
/// job. Example CLI invocation: moonbook wiki keeper consider ./book basis.json
pub async fn consider_inquiry(root : String, raw : String) -> Json {
  let root = @fs.realpath(root)
  let b : InquiryBasis = @json.from_json(@json.parse(raw))
  guard b.book_id == book_identity(root) else { fail("Wrong Book") }
  let text = inquiry_page(root, b.source)
  let memory = inquiry_memory(root, b.source, text)
  let research = research_history(root, b.source, text)
  if research.last() is Some(item) && item.route != b.route {
    fail("Wrong research route")
  }
  let prior = memory.episodes.last()
  let fresh = inquiry_fresh(b, prior, text)
  check_inquiry_basis(b, prior, fresh)
  {
    "context": inquiry_choice_context(b, memory, fresh, research~),
    "commitment": inquiry_digest(raw),
  }
}

///|
/// The worker committed the entire reading in the original pending event.
/// A pending event identifies an experience, never an acceptance.
async fn inquiry_event(
  root : String,
  input : InquiryBasis,
  evidence : String,
  commitment : String,
) -> Unit {
  let event = pending_inquiry(root, input.book_id, input.result_id, evidence)
  guard event.artifacts.contains("keeper-inquiry:" + commitment) &&
    event.artifacts.contains(
      input.book_id + "/" + input.source + "#" + input.sha256,
    ) else {
    fail("Unbound memory")
  }
}

///|
async fn pending_inquiry(
  root : String,
  book : String,
  result : String,
  evidence : String,
) -> ExecutableBookEvent {
  let id = "book-event-" + book + "-" + evidence
  let path = root + "/events/" + slugify_title(id) + ".json"
  guard !evidence.is_empty() &&
    @fs.realpath(path) == path &&
    @fs.kind(path) == Regular else {
    fail("Missing event")
  }
  let event : ExecutableBookEvent = @json.from_json(
    @json.parse(@fsx.read_file(path)),
  )
  guard event.protocol == "moonbook.executable_event.v1" &&
    event.source == "moonbook" &&
    event.id == id &&
    event.result_id == result &&
    event.book_id == book &&
    event.evidence_id == Some(evidence) &&
    event.event_type == "review_required" &&
    event.requires_review &&
    !event.accepted &&
    !event.notify_town else {
    fail("Unbound memory")
  }
  event
}

///|
/// Advance one exact predecessor after the owner received the reading.
/// Example CLI invocation: moonbook wiki keeper remember ./book EV-... reading.json
/// An identical retry returns the same state, including after a crash.
pub async fn remember_inquiry(
  root : String,
  evidence : String,
  raw : String,
) -> Json {
  let root = @fs.realpath(root)
  let reading : InquiryInput = @json.from_json(@json.parse(raw))
  let input = reading.basis
  guard input.book_id == book_identity(root) &&
    !input.result_id.is_empty() &&
    !input.route.is_empty() else {
    fail("Wrong Book or missing route")
  }
  let commitment = inquiry_digest(raw)
  inquiry_event(root, input, evidence, commitment)
  let lock = inquiry_write_lock(root)
  defer lock.close()
  defer lock.unlock()
  let text = inquiry_page(root, input.source)
  guard inquiry_tail(input, text) is Some(_) else { fail("Observation edited") }
  let memory = inquiry_memory(root, input.source, text)
  let prior = memory.episodes.last()
  if prior is Some(p) && p.input.basis.result_id == input.result_id {
    guard p.commitment == commitment && p.evidence_id == evidence else {
      fail("Conflicting replay")
    }
    return inquiry_view(memory)
  }
  let episode = inquiry_transition(
    reading,
    prior,
    inquiry_fresh(input, prior, text),
    evidence,
    commitment,
  )
  let episodes = memory.episodes
  episodes.push(episode)
  if episodes.length() > 12 {
    ignore(episodes.remove(0))
  }
  let updated = { ..memory, revisions: memory.revisions + 1, episodes, }
  write_inquiry_state(
    inquiry_path(root, input.source),
    ToJson::to_json(updated),
  )
  inquiry_view(updated)
}

///|
async fn inquiry_write_lock(root : String) -> @fs.File {
  let dir = root + "/memory/inquiry"
  guard @fs.realpath(root + "/memory") == root + "/memory" else {
    fail("Non-local memory")
  }
  @fs.mkdir(dir, allow_exist=true, permission=0o700)
  guard @fs.realpath(dir) == dir else { fail("Non-local inquiry") }
  let lock = @fs.open(
    dir + "/write.lock",
    mode=ReadWrite,
    create_mode=OpenOrCreate,
  )
  guard lock.try_lock(Exclusive) else {
    lock.close()
    fail("Memory busy")
  }
  lock
}

///|
async fn write_inquiry_state(path : String, state : Json) -> Unit {
  let tmp = path + ".tmp"
  if @fs.exists(tmp) {
    @fs.remove(tmp)
  }
  @fs.write_file(
    tmp,
    state.stringify(),
    permission=0o600,
    create_mode=CreateNew,
  )
  @fs.rename(tmp, path, replace=true)
}
