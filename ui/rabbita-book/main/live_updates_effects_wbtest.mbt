///|

///|

///|

///|
fn live_effect_fixture_install() -> Unit {
  @fixtures.live_effect_fixture_install() |> ignore
}

///|
fn live_effect_fixture_restore() -> Unit {
  @fixtures.live_effect_fixture_restore() |> ignore
}

///|
fn live_effect_fixture_event(token : String) -> Unit {
  @fixtures.live_effect_fixture_event(@js.Value::cast_from(token)) |> ignore
}

///|
fn live_effect_fixture_requests() -> String {
  @fixtures.live_effect_fixture_requests().cast()
}

///|
fn live_effect_fixture_settle(
  start : Int32,
  end : Int32,
  version : Int32,
  failed : Bool,
) -> @js.Promise[@js.Value] {
  @fixtures.live_effect_fixture_settle(
    @js.Value::cast_from(start),
    @js.Value::cast_from(end),
    @js.Value::cast_from(version),
    @js.Value::cast_from(failed),
  ).cast()
}

///|
async test "actual SSE commands refresh only read endpoints and preserve pending work through late callbacks" {
  book_test_async(async fn() {
    live_effect_fixture_install()
    defer live_effect_fixture_restore()
    let (scheduler, close_host) = fixture_command_host()
    defer close_host()
    let original = live_test_model()
    let cell = Ref(original)
    fn dispatch(message : Msg) -> @rabbita.Cmd {
      let (command, next) = update(dispatch, message, cell.val)
      cell.val = next
      fixture_run_command(scheduler, command)
      @rabbita.none
    }
    ignore(
      dispatch(LoadedConfig(Ok({ live_reload_endpoint: Some("/events"), }))),
    )
    live_effect_fixture_event("first")
    live_effect_fixture_event("second")
    ignore(live_effect_fixture_settle(5, 10, 20, false).wait())
    fixture_command_flush()
    assert_eq(cell.val.state.title, "Snapshot 20")
    assert_eq(cell.val.bookkeeper_store.unwrap().last_sequence, 20)
    assert_eq(
      cell.val.bookkeeper_authorities.unwrap().contract_version,
      "registry-20",
    )
    assert_eq(cell.val.wiki_review.items[0].title, "Queue 20")
    assert_eq(cell.val.wiki_review.detail.unwrap().review_text, "Evidence 20")
    ignore(live_effect_fixture_settle(0, 5, 10, false).wait())
    fixture_command_flush()
    assert_eq(cell.val.state.title, "Snapshot 20")
    assert_eq(cell.val.bookkeeper_store.unwrap().last_sequence, 20)
    assert_eq(
      cell.val.bookkeeper_authorities.unwrap().contract_version,
      "registry-20",
    )
    assert_eq(cell.val.wiki_review.items[0].title, "Queue 20")
    assert_eq(cell.val.wiki_review.detail.unwrap().review_text, "Evidence 20")
    live_test_preserved(original, cell.val)
    let choice = wiki_review_test_choice()
    let (prepared, _) = wiki_review_reduce(
      cell.val.wiki_review,
      Prepare(choice),
    )
    let (pending, _) = wiki_review_reduce(prepared, Confirm(choice))
    // The original requests already exist elsewhere; this harness only runs the
    // unrelated live data read while both mutation owners remain pending.
    cell.val = {
      ..cell.val,
      wiki_review: pending,
      bookkeeper_busy: true,
      bookkeeper_notice: Some("Original mutation pending"),
    }
    let before = cell.val
    live_effect_fixture_event("third")
    live_effect_fixture_event("third")
    ignore(live_effect_fixture_settle(10, 13, 30, true).wait())
    fixture_command_flush()
    live_test_preserved(before, cell.val)
    assert_eq(
      cell.val.wiki_review.pending.unwrap().request,
      pending.pending.unwrap().request,
    )
    assert_eq(cell.val.wiki_review.pending.unwrap().choice, choice)
    assert_eq(cell.val.state.title, "Snapshot 20")
    assert_eq(cell.val.bookkeeper_store.unwrap().last_sequence, 20)
    assert_true(cell.val.error is Some(_))
    assert_true(cell.val.bookkeeper_reads.store_error is Some(_))
    assert_true(cell.val.bookkeeper_reads.authorities_error is Some(_))
    let wire = @json.parse(live_effect_fixture_requests())
    guard wire is { "reloads": 0, "requests": Array(requests), .. } else {
      fail("Missing controlled effect log")
    }
    assert_eq(requests.length(), 13)
    assert_eq(
      requests
      .filter(request => {
        request
        is {
          "url": "/api/wiki/reviews/inspect",
          "method": "POST",
          "body": "{\"review_id\":\"review-0\"}",
          ..
        }
      })
      .length(),
      2,
    )
    for request in requests {
      assert_true(
        request
        is {
          "method": "GET",
          "url": "./moonbook-ui-state.json"
          | "/api/bookkeeper/state"
          | "/api/bookkeeper/authorities"
          | "/api/wiki/reviews",
          ..
        } ||
        request is { "method": "POST", "url": "/api/wiki/reviews/inspect", .. },
      )
    }
    println(
      "Controlled SSE and deferred HTTP effects completed: 13 read requests, 0 reloads or writes",
    )
  })
}
