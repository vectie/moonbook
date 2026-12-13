///|
pub async fn run(args : Array[String]) -> Unit {
  match args {
    ["compare", binary, out] =>
      compare(suite(binary, out, "research book", "compare-pages"))
    ["dossier", binary, out] =>
      dossier(suite(binary, out, "private research book", "export-pages"))
    ["bibtex", binary, fixture, out] =>
      bibtex(suite(binary, out, "cli-book", "import-bibtex"), fixture)
    ["outline", root] => outline(@fs.realpath(root))
    ["connections", root] => connections(@fs.realpath(root))
    ["whole", file] => whole(@fs.realpath(file))
    ["epub", .. files] if files.length() > 0 => {
      let results : Array[Json] = []
      for file in files {
        results.push(epub(file))
      }
      println(ToJson::to_json(results).stringify(indent=2))
    }
    _ =>
      fail(
        "usage: moon run cmd/verify -- (compare|dossier) BINARY EVIDENCE | bibtex BINARY FIXTURE EVIDENCE | outline|connections EVIDENCE | whole HTML | epub FILE...",
      )
  }
}

///|
priv struct Suite {
  binary : String
  out : String
  book : String
  action : String
  calls : Array[Json]
}

///|
async fn suite(
  binary : String,
  destination : String,
  name : String,
  action : String,
) -> Suite {
  let binary = @fs.realpath(binary)
  let out = @path.Path(destination).resolve().to_string()
  let book = out + "/" + name
  @fs.mkdir(out, recursive=true, allow_exist=false)
  @fs.mkdir(book, allow_exist=false)
  let session = { binary, out, book, action, calls: [], }
  session.call("init", ["wiki", "init", book]) |> ignore
  session
}

///|
async fn Suite::call(
  self : Suite,
  name : String,
  args : Array[String],
  cwd? : String,
  reject~ : Bool = false,
) -> String {
  let result = @shell.Cmd(self.binary, args, cwd?).output(
    timeout_ms=60000,
    max_output_bytes=8 * 1024 * 1024,
  )
  let output = result.stdout()
  let exit = result.exit_code()
  @fs.write_file(
    self.out + "/" + name + ".stdout",
    result.stdout_bytes(),
    create_mode=CreateNew,
  )
  @fs.write_file(
    self.out + "/" + name + ".stderr",
    result.stderr(),
    create_mode=CreateNew,
  )
  let row : Json = if self.action == "compare-pages" {
    {
      "name": ToJson::to_json(name),
      "command": ToJson::to_json([self.binary, ..args]),
      "cwd": ToJson::to_json(cwd),
      "exit": ToJson::to_json(exit),
    }
  } else {
    {
      "name": ToJson::to_json(name),
      "args": ToJson::to_json(args),
      "exit": ToJson::to_json(exit),
    }
  }
  self.calls.push(row)
  if self.action == "import-bibtex" {
    let count = self.calls.length()
    let index = if count < 10 { "0\{count}" } else { count.to_string() }
    let log = "args=\{ToJson::to_json(args).stringify()}\nexit=\{exit}\n\{output}\n\{result.stderr()}"
    @fs.write_file(
      self.out + "/cli-" + index + ".txt",
      log,
      create_mode=CreateNew,
    )
    assert_true((exit == 0) != reject)
    return output
  }
  guard exit == (if reject { 1 } else { 0 }) else {
    fail("\{name} exited \{exit}: \{output} \{result.stderr()}")
  }
  if reject {
    assert_true(output.contains(self.action + " failed:"))
    if self.action == "export-pages" {
      assert_false(output.contains("\"schema\""))
    }
  }
  output
}

///|
async fn Suite::ingest(
  self : Suite,
  name : String,
  file : String,
  body : String,
) -> String {
  let source = self.out + "/" + file
  @fs.write_file(source, body, create_mode=CreateNew)
  let text = self.call("ingest-" + name, ["wiki", "ingest", self.book, source])
  for line in text.split("\n") {
    if line.strip_prefix("wiki page: ") is Some(path) {
      let relative = path.strip_prefix(self.book + "/").unwrap_or(path)
      guard !relative.has_prefix("/") && !relative.contains("../") else {
        fail(relative.to_owned())
      }
      return relative.to_owned()
    }
  }
  fail("Missing citation: " + text)
}

///|
fn sha(data : Bytes) -> String {
  @crypto.bytes_to_hex_string(@crypto.sha256(data))
}

///|
async fn snapshot(
  root : String,
  path~ : String = "",
  contents~ : Bool = false,
) -> Map[String, String] {
  let items : Map[String, String] = Map([])
  let dir = root + "/" + path
  for name in @fs.readdir(dir, include_hidden=true, sort=true) {
    let relative = if path == "" { name } else { path + "/" + name }
    let file = root + "/" + relative
    match @fs.kind(file, follow_symlink=false) {
      Directory =>
        for key, value in snapshot(root, path=relative, contents~) {
          items[key] = value
        }
      Regular => {
        let data = @fs.read_file(file)
        items[relative] = if contents {
          data.text()
        } else {
          sha(data.binary())
        }
      }
      _ => ()
    }
  }
  items
}

///|
async fn Suite::fixtures(
  self : Suite,
  values : Map[String, String],
  outside : String,
) -> Unit {
  let dir = self.book + "/wiki/concepts"
  @fs.mkdir(dir, allow_exist=true)
  for name, value in values {
    @fs.write_file(dir + "/" + name, value, create_mode=CreateNew)
  }
  @fs.symlink(target=self.out + "/" + outside, dir + "/outside.md")
}

///|
async fn receipt(dir : String, name : String, result : Json) -> Unit {
  @fs.write_file(
    dir + "/" + name + ".json",
    result.stringify(indent=2) + "\n",
    create_mode=CreateOrTruncate,
  )
}

///|
fn fields(data : Json) -> Map[String, Json] {
  guard data is Object(values) else { abort("Expected JSON object") }
  values
}

///|
fn field(data : Json, key : String) -> Json {
  fields(data)[key]
}

///|
fn str(data : Json, key : String) -> String {
  guard field(data, key) is String(value) else { abort(key) }
  value
}

///|
fn rows(data : Json, key : String) -> Array[Json] {
  guard field(data, key) is Array(value) else { abort(key) }
  value
}

///|
async fn Suite::check_page(
  self : Suite,
  page : Json,
  citation : String,
) -> String {
  assert_eq(str(page, "citation"), citation)
  let bytes = @fs.read_file(self.book + "/" + citation).binary()
  assert_eq(str(page, "digest"), "sha256:" + sha(bytes))
  @utf8.decode(bytes)
}

///|
async fn Suite::reject_paths(
  self : Suite,
  good : String,
  bad : Array[(String, String)],
) -> Unit {
  for (name, path) in bad {
    self.call(
      name,
      ["wiki", self.action, self.book, good, path, "--json"],
      reject=true,
    )
    |> ignore
  }
}
