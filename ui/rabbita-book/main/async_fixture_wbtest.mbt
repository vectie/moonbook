///|
#external
priv type BookAsyncFixtureTicket

///|
fn book_async_fixture_ticket() -> BookAsyncFixtureTicket {
  @fixtures.book_async_fixture_ticket().cast()
}

///|
fn BookAsyncFixtureTicket::ready(
  self : BookAsyncFixtureTicket,
) -> @js.Promise[@js.Value] {
  @fixtures.ticket_ready(@js.Value::cast_from(self)).cast()
}

///|
fn BookAsyncFixtureTicket::release(self : BookAsyncFixtureTicket) -> Unit {
  @fixtures.ticket_release(@js.Value::cast_from(self)) |> ignore
}

///|
// These fixtures own process-global browser doubles. Defer them until the
// synchronous driver finishes, then run each unchanged async body in FIFO order.
// The framework's original async assertion/error handler remains in charge.
async fn book_test_async(op : async () -> Unit) -> Unit {
  let ticket = book_async_fixture_ticket()
  ignore(ticket.ready().wait())
  defer ticket.release()
  op()
}
