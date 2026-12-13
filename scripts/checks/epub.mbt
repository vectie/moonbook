///|
fn u16le(data : Bytes, at : Int32) -> Int32 {
  data[at].to_int() + data[at + 1].to_int() * 256
}

///|
/// The EPUB mimetype must be stored first and have no extra fields in
/// either its local header or the corresponding central directory entry.
fn check_headers(raw : Bytes) -> Unit raise {
  guard raw.length() >= 38 &&
    raw[:4] == b"PK\x03\x04" &&
    raw[30:38] == b"mimetype" else {
    fail("Missing mimetype header")
  }
  assert_eq(u16le(raw, 8), 0)
  assert_eq(u16le(raw, 26), 8)
  assert_eq(u16le(raw, 28), 0)
  guard raw.rev_find(b"PK\x05\x06") is Some(end) && end + 22 <= raw.length() else {
    fail("Missing ZIP directory")
  }
  let central = u16le(raw, end + 16) + u16le(raw, end + 18) * 65536
  guard central >= 0 &&
    central <= end - 46 &&
    raw[central:central + 4] == b"PK\x01\x02" else {
    fail("Invalid ZIP directory offset")
  }
  assert_eq(u16le(raw, central + 30), 0)
}

///|
fn entry_xml(
  files : Map[String, FixedArray[Byte]],
  path : String,
) -> @xml.Element raise {
  guard files.get(path) is Some(data) else { fail("Missing " + path) }
  @xml.parse(@fzip.str_from_u8(data))
}

///|
fn child(parent : @xml.Element, tag : String) -> @xml.Element raise {
  guard parent.child_elements().filter(node => node.name == tag) is [el] else {
    fail("Missing " + tag)
  }
  el
}

///|
fn epub_link(
  source : String,
  key : String,
  url : String,
  files : Map[String, FixedArray[Byte]],
  ids : Map[String, Set[String]],
) -> Int32 raise {
  let lower = url.to_lower()
  if key == "href" &&
    ["http:", "https:", "mailto:"].any(item => lower.has_prefix(item)) {
    return 0
  }
  assert_false(url.contains("?"))
  let (path, fragment) = local_url(url)
  let target = if path == "" {
    source
  } else {
    @pathx.normalize(@pathx.join(@pathx.dirname(source), path))
  }
  guard files.contains(target) else {
    fail(source + " missing resource " + url)
  }
  if fragment != "" {
    guard ids.get(target) is Some(anchors) && anchors.contains(fragment) else {
      fail(source + " missing anchor " + url)
    }
  }
  1
}

///|
async fn epub(path : String) -> Json {
  let raw = @fs.read_file(path).binary()
  check_headers(raw)
  let bytes = raw.to_fixedarray()
  let entries = @fzip.unzip_list(bytes)
  assert_eq(entries[0].name, "mimetype")
  assert_eq(entries[0].compression, 0)
  let files = Map::from_array(
    @fzip.unzip_sync(bytes, opts={ verify_checksum: true, }),
  )
  assert_eq(files.length(), entries.length())
  assert_eq(@fzip.str_from_u8(files["mimetype"]), "application/epub+zip")
  let container = entry_xml(files, "META-INF/container.xml")
  assert_eq(
    attr(container, "xmlns"),
    "urn:oasis:names:tc:opendocument:xmlns:container",
  )
  let rootfile = child(child(container, "rootfiles"), "rootfile")
  assert_eq(attr(rootfile, "full-path"), "EPUB/package.opf")
  assert_eq(attr(rootfile, "media-type"), "application/oebps-package+xml")
  let opf = entry_xml(files, "EPUB/package.opf")
  assert_eq(opf.name, "package")
  assert_eq(attr(opf, "xmlns"), "http://www.idpf.org/2007/opf")
  assert_eq(attr(opf, "version"), "3.0")
  let metadata = child(opf, "metadata")
  assert_eq(attr(metadata, "xmlns:dc"), "http://purl.org/dc/elements/1.1/")
  let title = child(metadata, "dc:title").text_content()
  let language = child(metadata, "dc:language").text_content()
  assert_true(title != "" && language != "")
  let uid = child(metadata, "dc:identifier")
  assert_eq(attr(uid, "id"), attr(opf, "unique-identifier"))
  let identifier = uid.text_content()
  guard identifier.strip_prefix("urn:moonbook:sha256:") is Some(hash) &&
    hash.length() == 64 &&
    hash.trim(chars="0123456789abcdef").is_empty() else {
    fail("Invalid book identifier")
  }
  guard metadata
    .children_named("meta")
    .filter(el => el.attribute("property") == Some("dcterms:modified"))
    is [meta] else {
    fail("Missing modification timestamp")
  }
  let modified = meta.text_content()
  let pattern = "0000-00-00T00:00:00Z"
  assert_eq(modified.length(), pattern.length())
  for i in 0..<pattern.length() {
    if pattern[i] == 48 {
      assert_true(modified[i] >= 48 && modified[i] <= 57)
    } else {
      assert_eq(modified[i], pattern[i])
    }
  }
  let listed = Set(["mimetype", "META-INF/container.xml", "EPUB/package.opf"])
  let manifest : Map[String, String] = Map([])
  for item in child(opf, "manifest").children_named("item") {
    let id = attr(item, "id")
    assert_false(manifest.contains(id))
    if id == "nav" {
      assert_eq(attr(item, "properties"), "nav")
    }
    manifest[id] = attr(item, "href")
    listed.insert("EPUB/" + manifest[id])
  }
  assert_true(manifest.contains("nav"))
  assert_eq(listed.length(), files.length())
  let spine = child(opf, "spine")
    .children_named("itemref")
    .map(item => manifest[attr(item, "idref")])
  let docs : Map[String, @xml.Element] = Map([])
  let ids : Map[String, Set[String]] = Map([])
  let images : Array[Json] = []
  for entry in entries {
    let name = entry.name
    assert_true(listed.contains(name))
    if name.has_suffix(".xhtml") {
      let doc = entry_xml(files, name)
      assert_eq(doc.name, "html")
      assert_eq(attr(doc, "xmlns"), "http://www.w3.org/1999/xhtml")
      docs[name] = doc
      ids[name] = collect_ids([doc, ..find(doc)])
    }
    if name.has_prefix("EPUB/images/") {
      images.push({
        "path": ToJson::to_json(name),
        "sha256": ToJson::to_json(sha(Bytes::from_array(files[name]))),
      })
    }
  }
  let mut links = 0
  for name, doc in docs {
    for node in [doc, ..find(doc)] {
      for key in ["src", "href"] {
        if node.attribute(key) is Some(url) {
          links += epub_link(name, key, url, files, ids)
        }
      }
    }
  }
  let nav = docs["EPUB/nav.xhtml"]
  assert_eq(attr(nav, "xmlns:epub"), "http://www.idpf.org/2007/ops")
  guard find(nav).filter(el => el.attribute("epub:type") == Some("toc"))
    is [toc] else {
    fail("Missing EPUB navigation")
  }
  assert_eq(find(toc, tag="a").map(el => attr(el, "href")), spine)
  {
    "file": ToJson::to_json(path),
    "sha256": ToJson::to_json(sha(raw)),
    "bytes": ToJson::to_json(raw.length()),
    "title": ToJson::to_json(title),
    "language": ToJson::to_json(language),
    "modified": ToJson::to_json(modified),
    "identifier": ToJson::to_json(identifier),
    "chapter_order": ToJson::to_json(spine),
    "toc_matches_spine": true,
    "local_links_checked": ToJson::to_json(links),
    "images": ToJson::to_json(images),
    "entries": ToJson::to_json(files.length()),
    "zip_crc_xml_and_resources": "pass",
  }
}
