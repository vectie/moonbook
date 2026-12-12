///|
async fn run_wiki_passages(root : String, request : String) -> Unit {
  let body = @json.parse(@fsx.read_file(request)) catch {
    error => {
      println("Cannot read passage request: \{error}")
      @os.exit(1)
    }
  }
  let (status, response) = @wiki.review_operator_request(
    root, "POST", "/api/wiki/reviews/passages", body,
  )
  println(response.stringify(indent=2))
  if status != 200 {
    @os.exit(1)
  }
}
