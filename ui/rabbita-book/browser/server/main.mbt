///|
using @values {
  type V,
  absent,
  v,
  obj,
  get,
  truthy,
  string,
  text,
  keys,
  is_array,
  rows,
  array,
  valid,
  safe_number,
  number,
  bytes,
  json,
}

///|
#module("node:util")
extern "js" fn call_sites(n : Int32) -> V = "getCallSites"

///|
#module("node:url")
extern "js" fn filename(url : String) -> String = "fileURLToPath"

///|
#module("node:path")
extern "js" fn dirname(path : String) -> String = "dirname"

///|
#module("node:path")
extern "js" fn resolve(path : String) -> String = "resolve"

///|
#module("node:path")
extern "js" fn join(parent : String, path : String) -> String = "resolve"

///|
#module("node:path")
extern "js" fn extension(path : String) -> String = "extname"

///|
#module("node:crypto")
extern "js" fn digest(algorithm : String) -> V = "createHash"

///|
#module("node:fs/promises")
extern "js" fn read_file(path : String, encoding : String) -> V = "readFile"

///|
#module("node:fs/promises")
extern "js" fn read_dir(path : String) -> V = "readdir"

///|
#module("node:fs/promises")
extern "js" fn stat(path : String) -> V = "stat"

///|
#module("node:fs")
extern "js" fn stream_file(path : String) -> V = "createReadStream"

///|
#module("node:http")
extern "js" fn create_server(handler : (V, V) -> Unit) -> V = "createServer"

///|
let process : V = @web.global("process")

///|
let script : String = filename(text(call_sites(1), "0.scriptName"))

///|
fn env(key : String, fallback~ : String = "") -> String {
  text(get(process, "env"), key, fallback~)
}

///|
let site_root : String = resolve(
  env("COURSEBOOK_SITE_ROOT", fallback=dirname(script)),
)

///|
let knowledge_root : String = resolve(
  env("COURSEBOOK_KNOWLEDGE_ROOT", fallback=site_root),
)

///|
fn enabled() -> Bool {
  env("COURSEBOOK_ENABLE_PET") == "1"
}

///|
fn under(parent : String, child : String) -> Bool {
  child == parent ||
  child.has_prefix(parent + (if parent.contains("\\") { "\\" } else { "/" }))
}

///|
fn time_limit(ms : Double) -> V {
  @web.call(@web.global("AbortSignal"), "timeout", [v(ms)])
}

///|
async fn wait(promise : V) -> V {
  (promise.cast() : @js.Promise[V]).wait()
}

///|
fn parse(s : String) -> V raise {
  @js.Error_::wrap(() => @web.call(@web.global("JSON"), "parse", [v(s)]))
}

///|
fn index_by_id(pages : V) -> V {
  let result : V = @web.global("Map").new(([] : FixedArray[V]))
  for page in rows(pages) {
    @web.invoke(result, "set", [v(text(page, "id")), page])
  }
  result
}

///|
#export_name("publicKnowledgeEntriesSafe")
pub fn public_entries(entries : V) -> Bool {
  let names = rows(entries).map(string)
  names.length() == 2 &&
  names.contains("coursebook-evidence.json") &&
  names.contains("coursebook.json")
}

///|
priv struct Runtime {
  mut book : V?
  mut active : Int32
}

///|
let runtime : Runtime = { book: None, active: 0, }

///|
async fn read_book() -> V {
  let book_file = read_file(join(knowledge_root, "coursebook.json"), "utf8")
  let evidence_file = @web.call(
    read_file(join(knowledge_root, "coursebook-evidence.json"), "utf8"),
    "catch",
    [v((_ : V) => "null")],
  )
  let entries = if enabled() {
    read_dir(knowledge_root)
  } else {
    v(([] : FixedArray[String]))
  }
  let files : FixedArray[V] = [entries, book_file, evidence_file]
  let values = wait(@web.call(@web.global("Promise"), "all", [v(files)]))
  if enabled() && !public_entries(get(values, "0")) {
    fail(
      "The enabled coursebook pet knowledge directory contains non-public files.",
    )
  }
  let source = string(get(values, "1"))
  let ledger = string(get(values, "2"))
  let book = parse(source)
  let pages = get(book, "pages")
  guard text(book, "contract_version") == "moonbook.repository-coursebook.v1" &&
    is_array(pages) else {
    fail("The published coursebook contract is invalid.")
  }
  let by_id = index_by_id(pages)
  guard number(get(by_id, "size")) == number(get(pages, "length")) else {
    fail("The published coursebook has duplicate page ids.")
  }
  let hash = digest("sha256")
  @web.invoke(hash, "update", [v(source)])
  @web.invoke(hash, "update", [v(ledger)])
  obj([
    ("book", book),
    ("evidence", parse(ledger)),
    ("pageById", by_id),
    ("version", @web.call(hash, "digest", [v("hex")])),
  ])
}

///|
async fn load_book() -> V {
  if runtime.book is Some(promise) {
    return wait(promise)
  }
  let promise = v(@js.Promise::from_async(read_book))
  runtime.book = Some(promise)
  wait(promise)
}

///|
fn safe_controller_url(value : V, allow_https : V) -> Bool {
  let url : V = @js.Error_::wrap(() => {
    @web.global("URL").new([string(value).trim().to_owned()])
  }) catch {
    _ => return false
  }
  let protocol = text(url, "protocol")
  let loopback = protocol == "http:" &&
    ["127.0.0.1", "localhost", "[::1]"].contains(text(url, "hostname"))
  let secure = protocol == "https:" &&
    allow_https.is_bool() &&
    (allow_https.cast() : Bool)
  (loopback || secure) &&
  ["username", "password", "search", "hash"].every(key => text(url, key) == "") &&
  ["", "/"].contains(text(url, "pathname"))
}

///|
#export_name("safeGatewayUrl")
pub fn gateway_safe(url : V) -> Bool {
  safe_controller_url(url, v(env("COURSEBOOK_ALLOW_HTTPS_GATEWAY") == "1"))
}
