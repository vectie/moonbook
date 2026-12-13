///|
/// Inspect only the static HTML subset emitted by the fixture renderer.
/// Discard raw-text script and style bodies, then normalize HTML void tags
/// and boolean attributes before handing the structure to the XML parser.
fn document(source : String) -> @xml.Element raise {
  let out = StringBuilder()
  let mut rest = source[:]
  while rest.find("<") is Some(start) {
    out.write_string(rest[:start].to_owned())
    rest = rest[start:]
    guard rest.find(">") is Some(end) else { fail("Unterminated HTML tag") }
    let tag = rest[1:end]
    rest = rest[end + 1:]
    if tag.has_prefix("!") {
      continue
    }
    let name = tag.split(" ").next().unwrap().to_owned()
    if name == "script" || name == "style" {
      let close = "</" + name + ">"
      guard rest.find(close) is Some(index) else { fail("Missing " + close) }
      rest = rest[index + close.length():]
      out.write_string("<" + tag.to_owned() + "/>")
    } else if ["img", "br", "hr", "meta", "input", "link", "wbr"].contains(name) &&
      !tag.has_suffix("/") {
      out.write_string("<" + tag.to_owned() + "/>")
    } else {
      let clean = tag
        .to_owned()
        .replace_all(old=" hidden", new=" hidden=\"hidden\"")
      out.write_string("<" + clean + ">")
    }
  }
  out.write_string(rest.to_owned())
  @xml.parse(out.to_string())
}

///|
fn find(
  root : @xml.Element,
  tag~ : String = "",
  css~ : String = "",
) -> Array[@xml.Element] {
  let result = []
  fn walk(el : @xml.Element) -> Unit {
    for child in el.child_elements() {
      if (tag == "" || child.name == tag) &&
        (
          css == "" ||
          child
          .attribute("class")
          .unwrap_or("")
          .split(" ")
          .any(name => name == css[:])
        ) {
        result.push(child)
      }
      walk(child)
    }
  }
  walk(root)
  result
}

///|
fn attr(node : @xml.Element, key : String) -> String raise {
  guard node.attribute(key) is Some(value) else {
    fail(node.name + " lacks " + key)
  }
  value
}

///|
fn collect_ids(nodes : Array[@xml.Element]) -> Set[String] raise {
  let ids : Set[String] = Set([])
  for node in nodes {
    if node.attribute("id") is Some(id) {
      guard !ids.contains(id) else { fail("Duplicate HTML id " + id) }
      ids.insert(id)
    }
  }
  ids
}

///|
fn unquote(text : StringView) -> String raise {
  fn digit(byte : Byte) -> Int32 raise {
    match byte {
      b'0'..<=b'9' => byte.to_int() - 48
      b'A'..<=b'F' => byte.to_int() - 55
      b'a'..<=b'f' => byte.to_int() - 87
      _ => fail("Invalid URL escape")
    }
  }
  let bytes = @utf8.encode(text)
  let output = []
  let mut i = 0
  while i < bytes.length() {
    if bytes[i] == b'%' {
      guard i + 2 < bytes.length() else { fail("Truncated URL escape") }
      output.push((digit(bytes[i + 1]) * 16 + digit(bytes[i + 2])).to_byte())
      i += 3
    } else {
      output.push(bytes[i])
      i += 1
    }
  }
  @utf8.decode(Bytes::from_array(output))
}

///|
fn local_url(href : String) -> (String, String) raise {
  guard !href.has_prefix("/") && !href.contains(":") else {
    fail("Expected local URL " + href)
  }
  let (url, fragment) = href.split_once("#").unwrap_or((href[:], ""))
  let (path, _) = url.split_once("?").unwrap_or((url, ""))
  let decoded = unquote(path)
  guard !@pathx.is_absolute(decoded) else {
    fail("Expected relative URL " + href)
  }
  (decoded, unquote(fragment))
}

///|
async fn whole(path : String) -> Unit {
  let raw = @fs.read_file(path).binary()
  let text = @utf8.decode(raw)
  let page = document(text)
  let ids = collect_ids(find(page))
  let sections = find(page, tag="section", css="print-section").map(el => {
    attr(el, "id")
  })
  assert_eq(sections, ["chapter-1", "chapter-2"])
  let links = find(page, tag="a").filter_map(el => el.attribute("href"))
  let assets = find(page, tag="img").filter_map(el => el.attribute("src"))
  for url in [..links, ..assets] {
    let (file, hash) = local_url(url)
    if file == "" {
      assert_true(ids.contains(hash))
    } else {
      assert_true(@fs.kind(@pathx.join(@pathx.dirname(path), file)) is Regular)
    }
  }
  assert_eq(assets, ["../guide/images/chart.svg"])
  for
    phrase in [
      "six teams", "完全な記録 😀", "&lt;a href=&quot;start.html&quot;&gt;example&lt;/a&gt;",
      "@media print", "break-before:page", "<button id=\"print-book\" type=\"button\" hidden>",
    ] {
    assert_true(text.contains(phrase))
  }
  assert_false(
    text.contains("twelve teams") || text.contains("Unlisted private note"),
  )
  let result : Json = {
    "result": "pass",
    "sections": ToJson::to_json(sections),
    "unique_ids": ToJson::to_json(ids.length()),
    "resolved_links": ToJson::to_json(links.length()),
    "resolved_local_assets": ToJson::to_json(assets),
    "sha256": ToJson::to_json(sha(raw)),
    "bytes": ToJson::to_json(raw.length()),
    "limitations": "Structural HTML inspection, not graphical print/PDF validation",
  }
  println(result.stringify(indent=2))
}

///|
async fn outline(root : String) -> Unit {
  let page = document(@fs.read_file(root + "/first.html").text())
  let expected = [
    ("start", "Start"),
    ("deep-section-and-code", "Deep section and code"),
    ("東京-😀", "東京 😀"),
    ("guide-literal", "guide & <literal>"),
    ("a", "A"),
    ("a-1", "A-1"),
    ("a-2", "A"),
    ("section", "!!!"),
    ("section-1", "Section"),
    ("section-2", "Untitled section"),
  ]
  let ids = collect_ids(
    find(page).filter(el => {
      ["h1", "h2", "h3", "h4", "h5", "h6"].contains(el.name)
    }),
  )
  guard find(page, tag="details", css="chapter-outline") is [panel] else {
    fail("Expected one outline")
  }
  let links = find(panel, tag="a")
  assert_eq(links.length(), expected.length())
  for i, link in links {
    assert_true(find(link, tag="a").is_empty())
    let (file, target) = local_url(attr(link, "href"))
    assert_eq(file, "")
    assert_true(ids.contains(target))
    assert_eq((target, link.text_content()), expected[i])
  }
  assert_eq(attr(find(panel, tag="li")[1], "class"), "outline-level-4")
  for el in find(panel) {
    assert_true(
      ["details", "summary", "nav", "ol", "li", "a"].contains(el.name),
    )
  }
  let revised = document(
    @fs.read_file(root + "/book/book/nested/guide.html").text(),
  )
  guard find(revised, tag="details", css="chapter-outline") is [updated] &&
    find(updated, tag="a") is [link] else {
    fail("Expected one revised link")
  }
  assert_eq(attr(link, "href"), "#revised-section")
  assert_eq(link.text_content(), "Revised section")
  let result : Json = {
    "schema": "moonbook.chapter-outline.smoke.v1",
    "result": "pass",
    "sections": ToJson::to_json(links.length()),
    "checks": [
      "native renderer integration", "exact target uniqueness", "Unicode URL fragments",
      "inline labels escaped", "duplicate and natural suffix collisions", "empty and punctuation headings",
      "skipped levels", "code and quote exclusion", "no-section and whole-book exclusion",
      "repeat rebuild", "edited source regeneration", "unlisted source exclusion",
      "source preservation",
    ],
    "browser_qualification": false,
    "artifacts": ToJson::to_json(snapshot(root)),
  }
  receipt(root, "receipt", result)
  let brief : Json = {
    "result": "pass",
    "sections": ToJson::to_json(links.length()),
    "receipt": ToJson::to_json(root + "/receipt.json"),
  }
  println(brief.stringify())
}
