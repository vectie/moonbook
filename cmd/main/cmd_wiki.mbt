///|
// Wiki, keeper, review, and extension API command handlers.

async fn run_wiki(args : Array[String]) -> Unit {
  match args {
    ["extension", .. extension_args] =>
      run_wiki_extension(extension_args.to_owned())
    ["keeper", .. keeper_args] => run_wiki_keeper(keeper_args.to_owned())
    ["watch-status", root] => {
      let report = @wiki.watch_status(root) catch {
        error => {
          println("Watch status unavailable: \{error}")
          @os.exit(1)
        }
      }
      println(report.stringify(indent=2))
    }
    ["passages" | "questions" as resource, root, request] =>
      run_wiki_request(resource, root, request)
    ["state", root] => run_wiki_state(root)
    ["state"] => run_wiki_state(".")
    ["projection", root] => run_wiki_projection(root)
    ["projection"] => run_wiki_projection(".")
    ["bundle", root] => run_wiki_bundle(root)
    ["bundle"] => run_wiki_bundle(".")
    ["graph", root] => run_wiki_graph(root)
    ["graph"] => run_wiki_graph(".")
    ["enable", extension, root] => run_wiki_enable(root, extension)
    ["enable", extension] => run_wiki_enable(".", extension)
    ["lint", root] => run_wiki_lint(root)
    ["lint"] => run_wiki_lint(".")
    ["readiness", root, "--revision", revision] =>
      run_wiki_readiness(root, revision)
    ["readiness", root] => run_wiki_readiness(root, "workspace")
    ["readiness"] => run_wiki_readiness(".", "workspace")
    ["review", .. review_args] => run_wiki_review(review_args.to_owned())
    ["export-pages", .. export_args] =>
      run_wiki_export_pages(export_args.to_owned())
    ["compare-pages", .. compare_args] =>
      run_wiki_compare_pages(compare_args.to_owned())
    ["query", .. query_args] => run_wiki_query(query_args.to_owned())
    ["recall-notes", request] => {
      let ranked = @wiki.recall_notes(@json.parse(@fsx.read_file(request)))
      println(ToJson::to_json(ranked).stringify())
    }
    ["source-receipt", root, citation] => {
      let page = @wiki.query_page_text(root, citation)
      let source = @wiki.query_retained_source(
        root,
        citation,
        @wiki.executable_sha256(page),
      )
      println(
        (
          {
            "citation": citation,
            "reference": source.reference,
            "digest": source.digest,
          } : Json).stringify(),
      )
    }
    ["ingest", root, source] => run_wiki_ingest(root, source)
    ["ingest", source] => run_wiki_ingest(".", source)
    ["import-bibtex", root, source] => run_wiki_import_bibtex(root, source)
    ["import-bibtex", source] => run_wiki_import_bibtex(".", source)
    ["import-csl-json", root, source] => run_wiki_import_csl_json(root, source)
    ["import-csl-json", source] => run_wiki_import_csl_json(".", source)
    ["import-ris", root, source] => run_wiki_import_ris(root, source)
    ["import-ris", source] => run_wiki_import_ris(".", source)
    ["init", root] => run_wiki_init(root)
    ["init"] => run_wiki_init(".")
    _ =>
      println(
        "moonbook wiki usage: moonbook wiki init [root]\nmoonbook wiki watch-status <root>\nmoonbook wiki questions <root> <request.json>\nmoonbook wiki passages <root> <request.json>\nmoonbook wiki enable <extension> [root]\nmoonbook wiki ingest [root] <source>\nmoonbook wiki import-ris [root] <library.ris>\nmoonbook wiki import-bibtex [root] <library.bib>\nmoonbook wiki import-csl-json [root] <library.json>\nmoonbook wiki export-pages <root> <citation>... [--json]\nmoonbook wiki compare-pages [root] <before-citation> <after-citation> [--json]\nmoonbook wiki query [root] <question> [--save]\nmoonbook wiki state [root]\nmoonbook wiki projection [root] (fill missing local site outputs; preserve existing files)\nmoonbook wiki bundle [root]\nmoonbook wiki graph [root]\nmoonbook wiki lint [root]\nmoonbook wiki readiness [root] [--revision <revision>]\nmoonbook wiki review list [root]\nmoonbook wiki review approve [root] <review-id> [--disposition <replace|coexist|unresolved> --condition <text>] [--reason <text>]\nmoonbook wiki review reject [root] <review-id> [--reason <text>]\nmoonbook wiki keeper submit [root] <packet.json> [--confirm] [--inline] [--home <dir>] [--cwd <dir>] [--moonclaw <dir>] [--latest]\nmoonbook wiki extension accept [root] <goal>\nmoonbook wiki extension tasks [root] <goal>\nmoonbook wiki extension context [root] <goal> [--task <task-id>]\nmoonbook wiki extension persist [root] <result.json>\nmoonbook wiki extension summary [root]\nmoonbook wiki extension health [root]",
      )
  }
}

///|
async fn run_wiki_import_ris(root : String, source : String) -> Unit {
  let result = @wiki.import_ris(root, source) catch {
    error => {
      println("moonbook wiki import-ris failed: \{error}")
      @os.exit(1)
    }
  }
  println(ToJson::to_json(result).stringify(indent=2))
}

///|
async fn run_wiki_projection(root : String) -> Unit {
  let outcome = @wiki.ensure_local_projection(root) catch {
    error => {
      println("moonbook wiki projection failed: \{error}")
      @os.exit(1)
    }
  }
  println(ToJson::to_json(outcome).stringify())
}

///|
async fn run_wiki_init(root : String) -> Unit {
  let workspace = @wiki.init_workspace(root) catch {
    error => {
      println("moonbook wiki init failed: \{error}")
      return
    }
  }
  println("initialized wiki workspace at \{workspace.root}")
  println("raw sources: \{workspace.raw_dir}")
  println("wiki pages: \{workspace.wiki_dir}")
  println("schema: \{workspace.schema_path}")
}

///|
async fn run_wiki_enable(root : String, extension : String) -> Unit {
  let integration = @wiki.enable_extension(root, extension) catch {
    error => {
      println("moonbook wiki enable failed: \{error}")
      return
    }
  }
  println(
    "enabled wiki extension \{integration.extension} at \{integration.root}",
  )
  println("extension manifest: \{integration.manifest_path}")
  for path in integration.installed_files {
    println("installed: \{path}")
  }
}

///|
async fn run_wiki_ingest(root : String, source : String) -> Unit {
  let result = @wiki.ingest_source(root, source) catch {
    error => {
      println("moonbook wiki ingest failed: \{error}")
      @os.exit(1)
    }
  }
  println("ingested \{result.title}")
  println("raw source: \{result.raw_path}")
  println("wiki page: \{result.page_path}")
  if !result.keeper_packet_path.is_empty() {
    println("keeper packet: \{result.keeper_packet_path}")
  }
}

///|
async fn run_wiki_query(args : Array[String]) -> Unit {
  let parsed = parse_wiki_query_args(args) catch {
    error => {
      println("moonbook wiki query failed: \{error}")
      @os.exit(1)
    }
  }
  let result = @wiki.query_wiki(parsed.root, parsed.question, save=parsed.save) catch {
    error => {
      println("moonbook wiki query failed: \{error}")
      @os.exit(1)
    }
  }
  println(result.answer)
  match result.saved_page {
    Some(path) => println("saved question: \{path}")
    None => ()
  }
}

///|
async fn run_wiki_lint(root : String) -> Unit {
  let result = @wiki.lint_wiki(root) catch {
    error => {
      println("moonbook wiki lint failed: \{error}")
      return
    }
  }
  println(result.report)
}

///|
async fn run_wiki_readiness(root : String, revision : String) -> Unit {
  let payload = @wiki.write_wiki_readiness(root, revision~) catch {
    error => {
      println("moonbook wiki readiness failed: \{error}")
      @os.exit(1)
    }
  }
  println(payload.stringify(indent=2))
  println("book readiness: \{@wiki.wiki_readiness_path(root)}")
  if !@wiki.wiki_readiness_accepted(payload) {
    @os.exit(1)
  }
}

///|
async fn run_wiki_bundle(root : String) -> Unit {
  let path = @wiki.write_knowledge_bundle(root) catch {
    error => {
      println("moonbook wiki bundle failed: \{error}")
      return
    }
  }
  println("knowledge bundle: \{path}")
}

///|
async fn run_wiki_state(root : String) -> Unit {
  let path = @wiki.write_book_state_snapshot(root) catch {
    error => {
      println("moonbook wiki state failed: \{error}")
      return
    }
  }
  println("book state: \{path}")
}

///|
async fn run_wiki_graph(root : String) -> Unit {
  let bundle = @wiki.generate_knowledge_bundle(root) catch {
    error => {
      println("moonbook wiki graph failed: \{error}")
      return
    }
  }
  print_json(bundle.graph)
}

///|
async fn run_wiki_review(args : Array[String]) -> Unit {
  match args {
    ["native-status", root, work_id, request_digest, payload_digest, result_id] =>
      print_json(
        @wiki.native_review_status(
          root, work_id, request_digest, payload_digest, result_id,
        ),
      )
    [
      "approve",
      root,
      review_id,
      "--disposition",
      mode,
      "--condition",
      condition,
      "--reason",
      reason,
    ] =>
      run_wiki_review_action(
        root,
        review_id,
        "approve",
        reason~,
        disposition=mode,
        condition~,
      )
    [
      "approve",
      root,
      review_id,
      "--disposition",
      mode,
      "--condition",
      condition,
    ] =>
      run_wiki_review_action(
        root,
        review_id,
        "approve",
        disposition=mode,
        condition~,
      )
    ["approve" | "reject" as action, root, review_id, "--reason", reason] =>
      run_wiki_review_action(root, review_id, action, reason~)
    ["approve" | "reject" as action, review_id, "--reason", reason] =>
      run_wiki_review_action(".", review_id, action, reason~)
    ["list", root] => run_wiki_review_list(root)
    ["list"] => run_wiki_review_list(".")
    ["approve", root, review_id] =>
      run_wiki_review_action(root, review_id, "approve")
    ["approve", review_id] => run_wiki_review_action(".", review_id, "approve")
    ["reject", root, review_id] =>
      run_wiki_review_action(root, review_id, "reject")
    ["reject", review_id] => run_wiki_review_action(".", review_id, "reject")
    _ =>
      println(
        "moonbook wiki review usage: moonbook wiki review list [root]\nmoonbook wiki review approve [root] <review-id> [--disposition <replace|coexist|unresolved> --condition <text>] [--reason <text>]\nmoonbook wiki review reject [root] <review-id> [--reason <text>]\nmoonbook wiki review native-status <root> <work-id> <request-digest> <payload-digest> <result-id>",
      )
  }
}

///|
async fn run_wiki_review_list(root : String) -> Unit {
  let items = @wiki.list_pending_reviews(root) catch {
    error => {
      println("moonbook wiki review failed: \{error}")
      return
    }
  }
  if items.is_empty() {
    println("no pending review items")
    return
  }
  for item in items {
    println("\{item.review_id}\t\{item.kind}\t\{item.status}\t\{item.title}")
  }
}

///|
async fn run_wiki_review_action(
  root : String,
  review_id : String,
  action : String,
  reason~ : String = "",
  disposition~ : String = "",
  condition~ : String = "",
) -> Unit {
  let result = if action == "approve" {
    @wiki.approve_review(root, review_id, reason~, disposition~, condition~) catch {
      error => {
        println("moonbook wiki review failed: \{error}")
        @os.exit(1)
      }
    }
  } else {
    @wiki.reject_review(root, review_id, reason~) catch {
      error => {
        println("moonbook wiki review failed: \{error}")
        @os.exit(1)
      }
    }
  }
  println("\{result.action} review \{result.review_id}")
  for page in result.promoted_pages {
    println("updated: wiki/\{page}")
  }
}

///|
async fn run_wiki_keeper(args : Array[String]) -> Unit {
  match args {
    ["research", root, file] => {
      let result = @wiki.remember_research(root, @fsx.read_file(file)) catch {
        error => {
          println("Research rejected: \{error}")
          @os.exit(1)
        }
      }
      println(result.stringify())
    }
    ["consider", root, file] => {
      let result = @wiki.consider_inquiry(root, @fsx.read_file(file)) catch {
        error => {
          println("Comparison failed: \{error}")
          @os.exit(1)
        }
      }
      println(result.stringify())
    }
    ["recall", root, source] => {
      let result = @wiki.recall_inquiry(root, source) catch {
        error => {
          println("Recall failed: \{error}")
          @os.exit(1)
        }
      }
      println(result.stringify())
    }
    ["remember", root, evidence, file] => {
      let result = @wiki.remember_inquiry(root, evidence, @fsx.read_file(file)) catch {
        error => {
          println("Memory update failed: \{error}")
          @os.exit(1)
        }
      }
      println(result.stringify())
    }
    ["submit", .. raw] => run_wiki_keeper_submit(raw.to_owned())
    _ =>
      println(
        "moonbook wiki keeper research <root> <batch.json>\nmoonbook wiki keeper recall <root> <raw/log>\nmoonbook wiki keeper consider <root> <basis.json>\nmoonbook wiki keeper remember <root> <evidence> <reading.json>\nmoonbook wiki keeper submit [root] <packet.json> [--confirm] [--inline] [--home <dir>] [--cwd <dir>] [--moonclaw <dir>] [--latest]",
      )
  }
}

///|
async fn run_wiki_keeper_submit(args : Array[String]) -> Unit {
  let parsed = parse_wiki_keeper_submit_args(args) catch {
    error => {
      println("moonbook wiki keeper submit failed: \{error}")
      return
    }
  }
  ensure_wiki_keeper_submit_runtime(parsed.root) catch {
    error => {
      println("moonbook wiki keeper submit failed: \{error}")
      return
    }
  }
  let moon_args = [
    "-C",
    parsed.moonclaw_root,
    "run",
    "cmd/main",
    "--",
    "proposal",
    "import",
    parsed.packet_path,
    "--json",
    "--cwd",
    parsed.cwd,
    ..match parsed.home {
      Some(home) => ["--home", home]
      None => []
    },
    ..if parsed.confirm {
      ["--confirm"]
    } else {
      []
    },
    ..if parsed.inline {
      ["--inline"]
    } else {
      []
    },
  ]
  let code = @process.run("moon", moon_args) catch {
    error => {
      println("moonbook wiki keeper submit failed: \{error}")
      return
    }
  }
  if code != 0 {
    println(
      "moonbook wiki keeper submit failed: moonclaw exited with code \{code}",
    )
  }
}

///|
async fn run_wiki_extension(args : Array[String]) -> Unit {
  match args {
    ["accept", .. raw] => run_wiki_extension_accept(raw.to_owned())
    ["tasks", .. raw] => run_wiki_extension_tasks(raw.to_owned())
    ["context", .. raw] => run_wiki_extension_context(raw.to_owned())
    ["persist", root, path] => run_wiki_extension_persist(root, path)
    ["persist", path] => run_wiki_extension_persist(".", path)
    ["catalog", root] => run_wiki_extension_catalog(root)
    ["catalog"] => run_wiki_extension_catalog(".")
    ["state", root] => run_wiki_extension_state(root)
    ["state"] => run_wiki_extension_state(".")
    ["summary", root] => run_wiki_extension_summary(root)
    ["summary"] => run_wiki_extension_summary(".")
    ["health", root] => run_wiki_extension_health(root)
    ["health"] => run_wiki_extension_health(".")
    _ =>
      println(
        "moonbook wiki extension usage: moonbook wiki extension accept [root] <goal>\nmoonbook wiki extension tasks [root] <goal>\nmoonbook wiki extension context [root] <goal> [--task <task-id>]\nmoonbook wiki extension persist [root] <result.json>\nmoonbook wiki extension catalog [root]\nmoonbook wiki extension state [root]\nmoonbook wiki extension summary [root]\nmoonbook wiki extension health [root]",
      )
  }
}

///|
async fn run_wiki_extension_accept(args : Array[String]) -> Unit {
  let parsed = parse_wiki_extension_goal_args(args, false) catch {
    error => {
      println("moonbook wiki extension accept failed: \{error}")
      return
    }
  }
  let result = @wiki.accept_goal(parsed.root, parsed.goal) catch {
    error => {
      println("moonbook wiki extension accept failed: \{error}")
      return
    }
  }
  print_json(result)
}

///|
async fn run_wiki_extension_tasks(args : Array[String]) -> Unit {
  let parsed = parse_wiki_extension_goal_args(args, false) catch {
    error => {
      println("moonbook wiki extension tasks failed: \{error}")
      return
    }
  }
  let result = @wiki.produce_task_batch(parsed.root, parsed.goal) catch {
    error => {
      println("moonbook wiki extension tasks failed: \{error}")
      return
    }
  }
  print_json(result)
}

///|
async fn run_wiki_extension_context(args : Array[String]) -> Unit {
  let parsed = parse_wiki_extension_goal_args(args, true) catch {
    error => {
      println("moonbook wiki extension context failed: \{error}")
      return
    }
  }
  let task = @wiki.resolve_task_for_goal(
    parsed.root,
    parsed.goal,
    task_id=parsed.task_id,
  ) catch {
    error => {
      println("moonbook wiki extension context failed: \{error}")
      return
    }
  }
  match task {
    Some(task) => {
      let context = @wiki.hydrate_worker_context(parsed.root, task) catch {
        error => {
          println("moonbook wiki extension context failed: \{error}")
          return
        }
      }
      print_json(context)
    }
    None =>
      println(
        "moonbook wiki extension context failed: no matching task found for goal",
      )
  }
}

///|
async fn run_wiki_extension_persist(root : String, path : String) -> Unit {
  let text = @fsx.read_file(path) catch {
    error => {
      println("moonbook wiki extension persist failed: \{error}")
      @os.exit(1)
    }
  }
  let payload = @json.parse(text) catch {
    error => {
      println("moonbook wiki extension persist failed: \{error}")
      @os.exit(1)
    }
  }
  let outcome = @wiki.persist_result_payload(root, payload) catch {
    error => {
      println("moonbook wiki extension persist failed: \{error}")
      @os.exit(1)
    }
  }
  print_json(outcome)
}

///|
async fn run_wiki_extension_catalog(root : String) -> Unit {
  let result = @wiki.catalog_record(root) catch {
    error => {
      println("moonbook wiki extension catalog failed: \{error}")
      return
    }
  }
  print_json(result)
}

///|
async fn run_wiki_extension_state(root : String) -> Unit {
  let snapshot = @wiki.generate_book_state_snapshot(root) catch {
    error => {
      println("moonbook wiki extension state failed: \{error}")
      return
    }
  }
  print_json(snapshot)
}

///|
async fn run_wiki_extension_summary(root : String) -> Unit {
  let result = @wiki.summarize_state(root) catch {
    error => {
      println("moonbook wiki extension summary failed: \{error}")
      return
    }
  }
  print_json(result)
}

///|
async fn run_wiki_extension_health(root : String) -> Unit {
  let result = @wiki.report_health(root) catch {
    error => {
      println("moonbook wiki extension health failed: \{error}")
      return
    }
  }
  print_json(result)
}

///|
struct ParsedWikiQueryArgs {
  root : String
  question : String
  save : Bool
}

///|
struct ParsedWikiExtensionGoalArgs {
  root : String
  goal : String
  task_id : String?
}

///|
struct ParsedWikiKeeperSubmitArgs {
  root : String
  packet_path : String
  confirm : Bool
  inline : Bool
  home : String?
  cwd : String
  moonclaw_root : String
}

///|
async fn parse_wiki_query_args(args : Array[String]) -> ParsedWikiQueryArgs {
  let filtered : Array[String] = []
  let mut save = false
  for arg in args {
    if arg == "--save" {
      save = true
    } else {
      filtered.push(arg)
    }
  }
  if filtered.is_empty() {
    fail(
      "usage: moonbook wiki export-pages <root> <citation>... [--json]\nmoonbook wiki compare-pages [root] <before-citation> <after-citation> [--json]\nmoonbook wiki query [root] <question> [--save]",
    )
  }
  if filtered.length() >= 2 && looks_like_wiki_root(filtered[0]) {
    { root: filtered[0], question: filtered[1:].join(" "), save, }
  } else {
    { root: ".", question: filtered.join(" "), save, }
  }
}

///|
async fn parse_wiki_extension_goal_args(
  args : Array[String],
  allow_task : Bool,
) -> ParsedWikiExtensionGoalArgs {
  let filtered : Array[String] = []
  let mut task_id : String? = None
  let mut i = 0
  while i < args.length() {
    if allow_task && args[i] == "--task" {
      if i + 1 >= args.length() {
        fail("usage requires a value after --task")
      }
      task_id = Some(args[i + 1])
      i += 2
    } else {
      filtered.push(args[i])
      i += 1
    }
  }
  if filtered.is_empty() {
    fail("usage requires a goal")
  }
  if filtered.length() >= 2 && looks_like_wiki_root(filtered[0]) {
    { root: filtered[0], goal: filtered[1:].join(" "), task_id, }
  } else {
    { root: ".", goal: filtered.join(" "), task_id, }
  }
}

///|
async fn parse_wiki_keeper_submit_args(
  args : Array[String],
) -> ParsedWikiKeeperSubmitArgs {
  let filtered : Array[String] = []
  let mut confirm = false
  let mut inline = false
  let mut latest = false
  let mut home : String? = None
  let mut cwd : String? = None
  let mut moonclaw_root : String? = None
  let mut i = 0
  while i < args.length() {
    match args[i] {
      "--confirm" => {
        confirm = true
        i += 1
      }
      "--inline" => {
        inline = true
        i += 1
      }
      "--latest" => {
        latest = true
        i += 1
      }
      "--home" => {
        if i + 1 >= args.length() {
          fail("usage requires a value after --home")
        }
        home = Some(args[i + 1])
        i += 2
      }
      "--cwd" => {
        if i + 1 >= args.length() {
          fail("usage requires a value after --cwd")
        }
        cwd = Some(args[i + 1])
        i += 2
      }
      "--moonclaw" => {
        if i + 1 >= args.length() {
          fail("usage requires a value after --moonclaw")
        }
        moonclaw_root = Some(args[i + 1])
        i += 2
      }
      arg => {
        filtered.push(arg)
        i += 1
      }
    }
  }
  if latest && filtered.length() > 1 {
    fail(
      "usage: moonbook wiki keeper submit [root] --latest [--confirm] [--inline] [--home <dir>] [--cwd <dir>] [--moonclaw <dir>]",
    )
  }
  if !latest && (filtered.is_empty() || filtered.length() > 2) {
    fail(
      "usage: moonbook wiki keeper submit [root] <packet.json> [--confirm] [--inline] [--home <dir>] [--cwd <dir>] [--moonclaw <dir>] [--latest]",
    )
  }
  let root = if latest {
    if filtered.length() == 1 {
      filtered[0]
    } else {
      "."
    }
  } else if filtered.length() == 2 {
    filtered[0]
  } else {
    "."
  }
  let resolved_packet = if latest {
    latest_keeper_packet_path(root)
  } else {
    let packet_arg = if filtered.length() == 2 {
      filtered[1]
    } else {
      filtered[0]
    }
    resolve_keeper_packet_path(root, packet_arg)
  }
  {
    root,
    packet_path: resolved_packet,
    confirm,
    inline,
    home,
    cwd: cwd.unwrap_or(root),
    moonclaw_root: moonclaw_root.unwrap_or(default_moonclaw_root(root)),
  }
}

///|
async fn looks_like_wiki_root(path : String) -> Bool {
  let summary = moonbook_cmd_path(path)
    .join(moonbook_cmd_path("wiki/SUMMARY.md"))
    .to_string()
  let wiki_dir = moonbook_cmd_path(path)
    .join(moonbook_cmd_path("wiki"))
    .to_string()
  let raw_dir = moonbook_cmd_path(path)
    .join(moonbook_cmd_path("raw"))
    .to_string()
  let agents = moonbook_cmd_path(path)
    .join(moonbook_cmd_path("AGENTS.md"))
    .to_string()
  @fsx.exists(summary) ||
  @fsx.exists(wiki_dir) ||
  @fsx.exists(raw_dir) ||
  @fsx.exists(agents)
}

///|
async fn ensure_wiki_keeper_submit_runtime(root : String) -> Unit {
  let jobs_path = moonbook_cmd_path(root)
    .join(moonbook_cmd_path("moonclaw.jobs.json"))
    .to_string()
  let provider_registry_path = moonbook_cmd_path(root)
    .join(moonbook_cmd_path(".moonsuite/resource-providers.json"))
    .to_string()
  let provider_transport_current = @fsx.exists(provider_registry_path) &&
    @fsx.read_file(provider_registry_path).contains("\"task_args_prefix\"")
  if @fsx.exists(jobs_path) && provider_transport_current {
    return
  }
  if !looks_like_wiki_root(root) {
    fail(
      "root is not a wiki workspace and moonclaw.jobs.json is missing: \{root}",
    )
  }
  let install = @wiki.enable_extension(root, "moonclaw")
  println(
    "seeded/refreshed moonclaw extension for keeper submit: \{install.manifest_path}",
  )
}

///|
async fn latest_keeper_packet_path(root : String) -> String {
  let jobs_dir = moonbook_cmd_path(root)
    .join(moonbook_cmd_path("keeper/jobs"))
    .to_string()
  if !@fsx.exists(jobs_dir) {
    fail("keeper jobs directory does not exist: \{jobs_dir}")
  }
  let mut latest_path = ""
  let mut latest_mtime = -1L
  for entry in @fsx.list_directory(jobs_dir) {
    if !entry.has_suffix(".json") {
      continue
    }
    let entry_mtime = @fsx.mtime(entry).unwrap_or(-1L)
    if entry_mtime > latest_mtime {
      latest_path = entry
      latest_mtime = entry_mtime
    }
  }
  if latest_path.is_empty() {
    fail("no keeper packet found under \{jobs_dir}")
  }
  latest_path
}

///|
fn resolve_keeper_packet_path(root : String, packet_path : String) -> String {
  if moonbook_cmd_path(packet_path).is_absolute() {
    moonbook_cmd_path(packet_path).normalize().to_string()
  } else if root == "." {
    moonbook_cmd_path(packet_path).normalize().to_string()
  } else {
    moonbook_cmd_path(root)
    .join(moonbook_cmd_path(packet_path))
    .normalize()
    .to_string()
  }
}

///|
fn default_moonclaw_root(root : String) -> String {
  match @env.get_env_var("MOONCLAW_ROOT") {
    Some(root) if !root.is_empty() => root
    _ =>
      @moonsuite.product_external_tool_home(
        @moonsuite.suite_root_for_workspace_root(root),
        "moonbook",
        "moonclaw",
      )
  }
}

///|

///|
async fn run_wiki_import_bibtex(root : String, source : String) -> Unit {
  let result = @wiki.import_bibtex(root, source) catch {
    error => {
      println("moonbook wiki import-bibtex failed: \{error}")
      @os.exit(1)
    }
  }
  println(ToJson::to_json(result).stringify(indent=2))
}

///|
async fn run_wiki_import_csl_json(root : String, source : String) -> Unit {
  let result = @wiki.import_csl_json(root, source) catch {
    error => {
      println("moonbook wiki import-csl-json failed: \{error}")
      @os.exit(1)
    }
  }
  println(ToJson::to_json(result).stringify(indent=2))
}
