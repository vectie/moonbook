///|
async test "a large generated claim register cannot hide a readable source" {
  let root = @fs.tmpdir(prefix="query-register")
  defer @fs.rmdir(root, recursive=true)
  ignore(init_workspace(root))
  let source = "wiki/sources/ideaexample.md"
  @fs.write_file(root + "/" + source, "# ideaexample\n\nTest evidence.")
  let register = root + "/wiki/synthesis/claims.md"
  @fs.write_file(register, "# Smallregister\n\nTest claim.")
  assert_true(
    query_wiki(root, "Smallregister").citations.contains(
      "wiki/synthesis/claims.md",
    ),
  )
  let large = Bytes::make(@fsx.BOOK_READ_LIMIT + 1, b'a')
  @fs.write_file(register, large)
  let result = query_wiki(root, "ideaexample")
  assert_true(result.citations.contains(source))
  @fs.write_file(root + "/" + source, large)
  let rejected = try {
    ignore(query_wiki(root, "ideaexample"))
    false
  } catch {
    _ => true
  }
  assert_true(rejected)
}
