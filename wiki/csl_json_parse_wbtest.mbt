///|
test "CSL JSON reader requires an array of titled identified reference objects" {
  for
    input in [
      "{}", "[]", "[null]", "[{\"id\":1,\"type\":\"report\",\"title\":\"\"}]", "[{\"title\":\"A\",\"type\":\"report\"}]",
      "[{\"id\":1,\"title\":\"A\"}]", "[",
    ] {
    assert_true(
      (Ok(parse_csl_json(input)) catch { error => Err(error) }) is Err(_),
    )
  }
  let records = parse_csl_json(
    "[{\"id\":\"A\",\"type\":\"book\",\"title\":\"東京 🌙\",\"note\":{\"nested\":[1,true,null]}}]",
  )
  assert_eq(records[0].title, "東京 🌙")
  assert_eq(@json.parse(csl_json_record_text(records[0])), records[0].metadata)
}
