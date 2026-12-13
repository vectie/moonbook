///|
async fn target(link : @xml.Element, base : String, book : String) -> String {
  let (path, fragment) = local_url(attr(link, "href"))
  let file = @fs.realpath(@pathx.join(@pathx.dirname(base), path))
  guard file.strip_prefix(book + "/") is Some(relative) &&
    @fs.kind(file) is Regular else {
    fail("Outside book: " + file)
  }
  if fragment != "" {
    let page = document(@fs.read_file(file).text())
    assert_true(collect_ids(find(page)).contains(fragment))
  }
  relative.to_owned()
}

///|
async fn panel_links(
  panel : @xml.Element,
  base : String,
  book : String,
) -> Json {
  let result : Map[String, Array[String]] = {
    "Referenced by": [],
    "Links to": [],
  }
  let mut heading = ""
  for child in panel.child_elements() {
    if child.name == "h3" {
      heading = child.text_content()
      assert_true(result.contains(heading))
    }
    if child.name == "ul" {
      assert_true(heading != "")
      for link in find(child, tag="a") {
        result[heading].push(target(link, base, book))
      }
    }
  }
  ToJson::to_json(result)
}

///|
async fn graph(
  source : String,
  base : String,
  book : String,
) -> Map[String, Json] {
  let doc = document(@fs.read_file(source).text())
  collect_ids(find(doc)) |> ignore
  let result : Map[String, Json] = Map([])
  for entry in find(doc, tag="section", css="connection-entry") {
    let link = find(find(entry, tag="h2")[0], tag="a")[0]
    let chapter = target(link, base, book)
    assert_false(result.contains(chapter))
    result[chapter] = panel_links(entry, base, book)
  }
  result
}

///|
async fn connections(evidence : String) -> Unit {
  let root = evidence + "/book"
  let book = root + "/book"
  let page = book + "/__moonbook/connections.html"
  let expected : Map[String, Json] = {
    "start.html": {
      "Referenced by": ["guide/index.html"],
      "Links to": ["guide/index.html", "résumé 東京.html"],
    },
    "guide/index.html": {
      "Referenced by": ["start.html"],
      "Links to": ["start.html"],
    },
    "résumé 東京.html": { "Referenced by": ["start.html"], "Links to": [] },
    "alone.html": { "Referenced by": [], "Links to": [] },
  }
  let actual = graph(page, page, book)
  assert_true(actual == expected)
  assert_true(graph(root + "/connections-before.html", page, book) == expected)
  let changed : Map[String, Json] = Map([])
  let mut total = 0
  for chapter, links in expected {
    total += rows(actual[chapter], "Links to").length()
    changed[chapter] = { "Referenced by": [], "Links to": [] }
    let path = book + "/" + chapter
    let doc = document(@fs.read_file(path).text())
    guard find(doc, tag="section", css="chapter-connections") is [panel] else {
      fail(chapter)
    }
    assert_eq(panel_links(panel, path, book), links)
    for a in find(panel, tag="a") {
      target(a, path, book) |> ignore
    }
    assert_true(
      find(doc, tag="a").any(el => el.text_content() == "Chapter connections"),
    )
  }
  changed["start.html"] = { "Referenced by": [], "Links to": ["alone.html"] }
  changed["alone.html"] = { "Referenced by": ["start.html"], "Links to": [] }
  assert_true(
    graph(root + "/connections-after-edit.html", page, book) == changed,
  )
  let edited = document(@fs.read_file(root + "/alone-after-edit.html").text())
  let panel = find(edited, tag="section", css="chapter-connections")[0]
  assert_eq(
    panel_links(panel, book + "/alone.html", book),
    changed["alone.html"],
  )
  assert_true(
    !@fs.read_file(root + "/missing-chapter-error.txt").text().is_empty(),
  )
  assert_eq(
    @fs.read_file(evidence + "/collision/book/__moonbook/connections.html").text(),
    "prior output",
  )
  let result : Json = {
    "status": "passed",
    "chapter_count": ToJson::to_json(actual.length()),
    "directed_connections": ToJson::to_json(total),
    "rebuild_directed_connections": 1,
    "all_generated_connection_links_resolve": true,
    "exact_reverse_panels_verified": 4,
    "rendered_graph": ToJson::to_json(actual),
    "no_browser_visual_qualification": true,
  }
  println(result.stringify(indent=2))
}
