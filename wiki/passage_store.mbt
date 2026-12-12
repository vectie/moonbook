///|
#derive(ToJson, FromJson)
priv struct PassageAnchor {
  offset : Int32?
  page : String
  excerpt : String
  line : Int32
  digest : String
  revision : String
}

///|
#derive(ToJson, FromJson)
priv struct PassageUse {
  id : String
  source : PassageAnchor
  target : PassageAnchor
  kind : String
  relation : String
  owner : String
  scope : String
  action : String
  reason : String
  replacement : String
  expected_return : String
}

///|
#derive(ToJson, FromJson)
priv struct PassageEvent {
  timestamp : String
  token : String
  entry : PassageUse
}

///|
#derive(ToJson, FromJson)
priv struct PassageLedger {
  schema : String
  book : String
  events : Array[PassageEvent]
}

///|
fn PassageLedger::current(self : PassageLedger) -> Array[PassageUse] {
  let latest : Map[String, PassageUse] = Map([])
  for event in self.events {
    latest[event.entry.id] = event.entry
  }
  latest.values().to_array()
}

///|
/// A proposal cannot replace the evidence behind the published sentence
/// until the proposed page has returned and been confirmed.
fn PassageLedger::dependencies(self : PassageLedger) -> Array[PassageUse] {
  let latest : Map[String, PassageUse] = Map([])
  for event in self.events {
    let entry = event.entry
    if ["unresolved", "retired"].contains(entry.action) {
      latest.remove(entry.id)
    } else if entry.expected_return == "" {
      latest[entry.id] = entry
    }
  }
  latest.values().to_array()
}

///|
fn passage_problem(message : String) -> Unit raise {
  raise ReviewOperatorFailure::Rejected(409, message)
}

///|
async fn read_passages(root : String) -> PassageLedger {
  let dir = root + "/.moonbook"
  let file = dir + "/passages.json"
  let empty : PassageLedger = {
    schema: "moonbook.passages.v1",
    book: book_identity(root),
    events: [],
  }
  if !@fs.exists(dir) {
    return empty
  }
  if @fs.realpath(dir) != dir ||
    @fs.kind(dir, follow_symlink=false) != Directory {
    passage_problem("Passage storage must be local to this Book")
  }
  if !@fs.exists(file) {
    return empty
  }
  if @fs.kind(file, follow_symlink=false) != Regular {
    passage_problem("Invalid passage history file")
  }
  let data = @json.parse(@fsx.read_file(file))
  // A missing v1 offset decodes as None and requires a unique match.
  let ledger : PassageLedger = @json.from_json(data)
  if ledger.schema != empty.schema || ledger.book != empty.book {
    passage_problem("Check this Book's passage history version and identity")
  }
  ledger
}

///|
/// Serialize CLI and server writes. Each event snapshots the complete citation.
/// The old and new texts stay outside the generated book and portable exports.
async fn save_passage_event(
  root : String,
  ledger : PassageLedger,
  entry : PassageUse,
  token : String,
  versions : Map[String, String],
  peers : Array[PassageUse],
) -> Unit {
  let dir = root + "/.moonbook"
  @fs.mkdir(dir, permission=0o700, allow_exist=true)
  if @fs.realpath(dir) != dir {
    passage_problem("Invalid Book directory")
  }
  write_if_missing(
    dir + "/.gitignore",
    "/passages.json\n/passages.json.tmp-*\n/passages.lock\n",
  )
  let lock_path = dir + "/passages.lock"
  if @fs.exists(lock_path) &&
    @fs.kind(lock_path, follow_symlink=false) != Regular {
    passage_problem("Invalid passage lock")
  }
  let lock = @fs.open(
    lock_path,
    mode=@fs.ReadWrite,
    create_mode=@fs.OpenOrCreate,
    permission=0o600,
  )
  defer lock.close()
  lock.lock(@fs.Exclusive)
  let current = read_passages(root)
  if ToJson::to_json(current) != ToJson::to_json(ledger) {
    passage_problem("Passage history changed. Preview again.")
  }
  let mut target = ""
  for path, revision in versions {
    let text = query_page_text(root, path)
    if executable_sha256(text) != revision {
      passage_problem("A page changed. Preview again.")
    }
    if path == entry.target.page {
      target = text
    }
  }
  let timestamp = @async.now().to_string()
  current.events.push({ entry, token, timestamp, })
  if entry.action == "confirmed" {
    for peer in peers {
      current.events.push({ entry: peer, token, timestamp, })
    }
  }
  let path = dir + "/passages.json"
  // Persist the exact proposal first. Interrupted edits remain recoverable
  // through the same exact-return check used for external corrections.
  replace_local_text(path, ToJson::to_json(current).stringify(indent=2))
  if entry.action == "revise" {
    let changed = replace_selected(target, entry.target, entry.replacement)
    if query_page_text(root, entry.target.page) != target {
      passage_problem(
        "Target changed before revision. Check the pending proposal.",
      )
    }
    replace_local_text(root + "/" + entry.target.page, changed)
    let applied = confirm_passage(root, entry)
    current.events.push({ entry: applied, token, timestamp, })
    for peer in peers {
      current.events.push({ entry: peer, token, timestamp, })
    }
    replace_local_text(path, ToJson::to_json(current).stringify(indent=2))
  }
}
