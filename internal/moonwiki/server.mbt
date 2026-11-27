///|
#derive(Debug, ToJson)
pub struct ServeOptions {
  root : String
  hostname : String
  port : Int32
  dest_dir : String?
  open_browser : Bool
  watcher_kind : String
}

///|
pub let live_reload_token_file : String = "state/moonbook-livereload.token"

///|
pub fn default_options(root : String) -> ServeOptions {
  {
    root,
    hostname: "localhost",
    port: 3000,
    dest_dir: None,
    open_browser: false,
    watcher_kind: "poll",
  }
}

///|
pub fn parse_serve_args(args : Array[String]) -> ServeOptions? {
  let mut root = "."
  let mut hostname = "localhost"
  let mut port = 3000
  let mut dest_dir : String? = None
  let mut open_browser = false
  let mut watcher_kind = "poll"
  let mut index = 0
  let mut seen_root = false
  while index < args.length() {
    match args[index] {
      "-o" | "--open" => {
        open_browser = true
        index += 1
      }
      "-n" | "--hostname" =>
        if index + 1 < args.length() {
          hostname = args[index + 1]
          index += 2
        } else {
          return None
        }
      "-p" | "--port" =>
        if index + 1 < args.length() {
          port = @string.parse_int(args[index + 1][:], radix=10) catch {
            _ => return None
          }
          index += 2
        } else {
          return None
        }
      "--watcher" =>
        if index + 1 < args.length() {
          match @watcher.parse_watcher_kind(args[index + 1]) {
            Some(_) => {
              watcher_kind = args[index + 1]
              index += 2
            }
            None => return None
          }
        } else {
          return None
        }
      "-d" | "--dest-dir" =>
        if index + 1 < args.length() {
          dest_dir = Some(args[index + 1])
          index += 2
        } else {
          return None
        }
      value =>
        if !seen_root && !value.has_prefix("-") {
          root = value
          seen_root = true
          index += 1
        } else {
          return None
        }
    }
  }
  Some({ root, hostname, port, dest_dir, open_browser, watcher_kind, })
}

///|
pub struct Server {
  server : @http.Server
  port : Int32
}

///|
pub fn Server::port(self : Server) -> Int32 {
  self.port
}

///|
pub fn Server::close(self : Server) -> Unit {
  self.server.close()
}

///|
pub async fn Server::new(
  host : String,
  port : Int32,
  dual_stack~ : Bool = true,
  reuse_addr~ : Bool = false,
) -> Server {
  let host = normalize_bind_host(host)
  let server = @http.Server::Server(
    @socket.Addr::parse("\{host}:\{port}"),
    dual_stack~,
    reuse_addr~,
  )
  { server, port: server.addr.port(), }
}

///|
fn normalize_bind_host(host : String) -> String {
  if host == "localhost" {
    "127.0.0.1"
  } else {
    host
  }
}

///|
async fn handle_file_request(
  root : String,
  method_ : @http.RequestMethod,
  path : StringView,
  conn : @http.ServerConnection,
  live_reload_endpoint~ : String? = None,
) -> Unit {
  let root = @pathx.normalize(root)
  guard method_ is Get || method_ is Head else {
    send_status(conn, 405, "Method Not Allowed", "Method Not Allowed\n")
    return
  }
  match live_reload_endpoint {
    Some(endpoint) =>
      if is_live_reload_path(path, endpoint) {
        send_live_reload(conn, method_, root)
        return
      }
    None => ()
  }
  let resolved = resolve_request_path(root, path)
  match resolved {
    Some(file_path) =>
      if @fs.exists(file_path) {
        send_file(conn, method_, file_path, 200, "OK")
      } else {
        send_not_found(root, conn, method_)
      }
    None => send_status(conn, 400, "Bad Request", "Bad Request\n")
  }
}

///|
fn request_path_without_query(path : String) -> String {
  match path.find("?") {
    Some(index) => path[:index].to_owned()
    None => path
  }
}

///|
async fn[T : @json.FromJson] parse_json_body(body : &@io.Reader) -> T {
  let text = body.read_all().text()
  @json.from_json(@json.parse(text)) catch {
    error => fail("invalid JSON request: \{error}")
  }
}

///|
async fn send_json_status(
  conn : @http.ServerConnection,
  code : Int32,
  reason : String,
  value : Json,
) -> Unit {
  conn.send_response(code, reason, extra_headers={
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
  })
  conn.write(value.stringify(indent=2))
  conn.end_response()
}

///|
fn route_rejection(
  workspace_root : String,
  issue : String,
) -> @bookkeeper_store.BookkeeperMutationResult {
  {
    accepted: false,
    idempotent: false,
    event: None,
    review: None,
    issues: [issue],
    ui_state_path: @bookkeeper_store.bookkeeper_ui_state_path(workspace_root),
  }
}

///|
async fn handle_bookkeeper_request(
  static_root : String,
  workspace_root : String,
  request : @http.Request,
  body : &@io.Reader,
  conn : @http.ServerConnection,
) -> Bool {
  let path = request_path_without_query(request.path)
  match (request.meth, path) {
    (Post, "/api/bookkeeper/lessons/prepare")
    | (Post, "/api/bookkeeper/lessons/prepare-rehearsal")
    | (Post, "/api/bookkeeper/lessons/task-handoff")
    | (Post, "/api/bookkeeper/lessons/outcome-import")
    | (Post, "/api/bookkeeper/lessons/outcome-continue")
    | (Post, "/api/bookkeeper/lessons/product-import")
    | (Post, "/api/bookkeeper/lessons/product-list")
    | (Post, "/api/bookkeeper/lessons/product-read")
    | (Post, "/api/bookkeeper/lessons/product-continue")
    | (Post, "/api/bookkeeper/lessons/history")
    | (Post, "/api/bookkeeper/lessons/revise")
    | (Post, "/api/bookkeeper/lessons/select")
    | (Post, "/api/bookkeeper/lessons/retrieve")
    | (Post, "/api/bookkeeper/lessons/browse")
    | (Post, "/api/bookkeeper/lessons/guidance-query")
    | (Post, "/api/bookkeeper/lessons/guidance-select") => {
      let payload : Json = parse_json_body(body) catch {
        error => {
          send_json_status(conn, 400, "Bad Request", {
            "ok": false,
            "error": error.to_string(),
          })
          return true
        }
      }
      let (status, response) = @bookkeeper_store.outcome_lesson_request(
        workspace_root, path, payload,
      )
      if status == 200 &&
        [
          "/api/bookkeeper/lessons/prepare", "/api/bookkeeper/lessons/prepare-rehearsal",
          "/api/bookkeeper/lessons/revise", "/api/bookkeeper/lessons/select", "/api/bookkeeper/lessons/outcome-import",
          "/api/bookkeeper/lessons/outcome-continue", "/api/bookkeeper/lessons/product-import",
          "/api/bookkeeper/lessons/product-continue",
        ].contains(path) {
        sync_bookkeeper_projection_to_served_ui(static_root, workspace_root)
      }
      send_json_status(
        conn,
        status,
        if status == 200 {
          "OK"
        } else {
          "Lesson Request Rejected"
        },
        response,
      )
      true
    }
    (Get, "/api/bookkeeper/state") => {
      let snapshot = @bookkeeper_store.replay_bookkeeper_store(workspace_root)
      send_json_status(conn, 200, "OK", ToJson::to_json(snapshot))
      true
    }
    (Get, "/api/bookkeeper/ui-state") => {
      let snapshot = @bookkeeper_store.replay_bookkeeper_store(workspace_root)
      let state = @bookkeeper_store.project_bookkeeper_ui_state(
        workspace_root, snapshot,
      )
      send_json_status(conn, 200, "OK", ToJson::to_json(state))
      true
    }
    (Get, "/api/bookkeeper/authorities") => {
      let registry = @bookkeeper_store.bookkeeper_authority_registry(
        workspace_root,
      )
      send_json_status(conn, 200, "OK", ToJson::to_json(registry))
      true
    }
    (Post, "/api/bookkeeper/replay") => {
      let snapshot = @bookkeeper_store.rebuild_bookkeeper_projection(
        workspace_root,
      )
      sync_bookkeeper_projection_to_served_ui(static_root, workspace_root)
      send_json_status(conn, 200, "OK", ToJson::to_json(snapshot))
      true
    }
    (Post, "/api/bookkeeper/records") => {
      let payload : @bookkeeper_store.DurableBookkeeperRecord = parse_json_body(
        body,
      ) catch {
        error => {
          send_json_status(
            conn,
            400,
            "Bad Request",
            ToJson::to_json(route_rejection(workspace_root, "\{error}")),
          )
          return true
        }
      }
      let result = @bookkeeper_store.persist_bookkeeper_record(
        workspace_root, payload,
      )
      if result.accepted {
        sync_bookkeeper_projection_to_served_ui(static_root, workspace_root)
      }
      send_json_status(
        conn,
        if result.accepted {
          200
        } else {
          422
        },
        if result.accepted {
          "OK"
        } else {
          "Unprocessable Content"
        },
        ToJson::to_json(result),
      )
      true
    }
    (Post, "/api/bookkeeper/reviews") => {
      let payload : @bookkeeper_store.GovernedReviewMutation = parse_json_body(
        body,
      ) catch {
        error => {
          send_json_status(
            conn,
            400,
            "Bad Request",
            ToJson::to_json(route_rejection(workspace_root, "\{error}")),
          )
          return true
        }
      }
      let result = @bookkeeper_store.apply_governed_review(
        workspace_root, payload,
      )
      if result.accepted {
        sync_bookkeeper_projection_to_served_ui(static_root, workspace_root)
      }
      send_json_status(
        conn,
        if result.accepted {
          200
        } else {
          422
        },
        if result.accepted {
          "OK"
        } else {
          "Unprocessable Content"
        },
        ToJson::to_json(result),
      )
      true
    }
    (Post, "/api/bookkeeper/work-orders/project") => {
      let payload : @bookkeeper_store.GovernedWorkOrderBridgeRequest = parse_json_body(
        body,
      ) catch {
        error => {
          send_json_status(
            conn,
            400,
            "Bad Request",
            ToJson::to_json(route_rejection(workspace_root, "\{error}")),
          )
          return true
        }
      }
      let result = @bookkeeper_store.project_governed_mooncode_work_order(
        workspace_root, payload,
      )
      if result.accepted {
        sync_bookkeeper_projection_to_served_ui(static_root, workspace_root)
      }
      send_json_status(
        conn,
        if result.accepted {
          200
        } else {
          422
        },
        if result.accepted {
          "OK"
        } else {
          "Unprocessable Content"
        },
        ToJson::to_json(result),
      )
      true
    }
    (Post, "/api/bookkeeper/work-orders/egress") => {
      let payload : @bookkeeper_store.GovernedWorkOrderEgressRequest = parse_json_body(
        body,
      ) catch {
        error => {
          send_json_status(
            conn,
            400,
            "Bad Request",
            ToJson::to_json(route_rejection(workspace_root, "\{error}")),
          )
          return true
        }
      }
      let result = @bookkeeper_store.emit_governed_mooncode_work_order(
        workspace_root, payload,
      )
      if result.accepted {
        sync_bookkeeper_projection_to_served_ui(static_root, workspace_root)
      }
      send_json_status(
        conn,
        if result.accepted {
          200
        } else {
          422
        },
        if result.accepted {
          "OK"
        } else {
          "Unprocessable Content"
        },
        ToJson::to_json(result),
      )
      true
    }
    (Post, "/api/bookkeeper/envelopes/ingress")
    | (Post, "/api/bookkeeper/envelopes/egress") => {
      let payload : @bookkeeper_store.BookkeeperTransportEnvelope = parse_json_body(
        body,
      ) catch {
        error => {
          send_json_status(
            conn,
            400,
            "Bad Request",
            ToJson::to_json(route_rejection(workspace_root, "\{error}")),
          )
          return true
        }
      }
      let expected_direction = if path.has_suffix("/ingress") {
        @bookkeeper_store.Ingress
      } else {
        @bookkeeper_store.Egress
      }
      let result = if payload.direction != expected_direction {
        route_rejection(
          workspace_root, "envelope direction does not match the requested route",
        )
      } else {
        @bookkeeper_store.persist_transport_envelope(workspace_root, payload)
      }
      if result.accepted {
        sync_bookkeeper_projection_to_served_ui(static_root, workspace_root)
      }
      send_json_status(
        conn,
        if result.accepted {
          200
        } else {
          422
        },
        if result.accepted {
          "OK"
        } else {
          "Unprocessable Content"
        },
        ToJson::to_json(result),
      )
      true
    }
    _ => false
  }
}

///|
/// Keep the already-served Rabbita state synchronized without spawning another
/// build host. Both the state file and reload token use same-directory atomic
/// replacement, so clients never observe a partial JSON snapshot.
async fn sync_bookkeeper_projection_to_served_ui(
  static_root : String,
  workspace_root : String,
) -> Unit {
  let root_state_path = @pathx.join(static_root, "moonbook-ui-state.json")
  if !@fsx.exists(root_state_path) {
    return
  }
  let snapshot = @bookkeeper_store.replay_bookkeeper_store(workspace_root)
  let projection = @bookkeeper_store.project_bookkeeper_ui_state(
    workspace_root, snapshot,
  )
  let state_json = @json.parse(@fsx.read_file(root_state_path))
  guard state_json is Object(fields) else {
    fail("served MoonBook UI state must be a JSON object")
  }
  fields.set("bookkeeper", ToJson::to_json(projection))
  let suffix = @async.now().to_int().to_string()
  let state = Json::object(fields).stringify(indent=2)
  for
    target in [
      @pathx.join(static_root, "moonbook-ui-state.json"),
      @pathx.join(static_root, "apps/moonbook/moonbook-ui-state.json"),
    ] {
    let parent = @pathx.dirname(target)
    @fsx.make_directory(parent, recursive=true, exists_ok=true)
    let temporary = target + ".tmp-" + suffix
    @fsx.write_to_file(temporary, state, create=0o644)
    @fsx.atomic_replace(temporary, target)
  }
  let token = @pathx.join(static_root, live_reload_token_file)
  let token_temporary = token + ".tmp-" + suffix
  @fsx.write_to_file(token_temporary, suffix, create=0o644)
  @fsx.atomic_replace(token_temporary, token)
}

///|
async fn handle_application_request(
  static_root : String,
  workspace_root : String?,
  request : @http.Request,
  body : &@io.Reader,
  conn : @http.ServerConnection,
  live_reload_endpoint : String?,
) -> Unit {
  match workspace_root {
    Some(root) => {
      if book_search_route(request.path) {
        handle_book_search_request(root, request, body, conn)
        return
      }
      if request.path.has_prefix("/api/bookkeeper/") &&
        handle_bookkeeper_request(static_root, root, request, body, conn) {
        return
      }
      if wiki_review_http_route(request.path) {
        handle_wiki_review_request(root, request, body, conn)
        return
      }
    }
    None => ()
  }
  handle_file_request(
    static_root,
    request.meth,
    request.path,
    conn,
    live_reload_endpoint~,
  )
}

///|
fn resolve_request_path(root : String, request_path : StringView) -> String? {
  let path = request_path_without_query(request_path.to_owned())
  let relative = match path {
    "/" => "index.html"
    ['/', .. path] =>
      if path.has_suffix("/") {
        path.to_owned() + "index.html"
      } else {
        path.to_owned()
      }
    _ => return None
  }
  let normalized = @pathx.normalize(relative)
  if normalized == "." {
    return Some(@pathx.join(root, "index.html"))
  }
  if normalized == ".." || normalized.has_prefix("../") {
    return None
  }
  let resolved = @pathx.join(root, normalized)
  let expected_prefix = root + "/"
  if resolved == root || resolved.has_prefix(expected_prefix) {
    Some(resolved)
  } else {
    None
  }
}

///|
fn is_live_reload_path(path : StringView, endpoint : String) -> Bool {
  let normalized = if endpoint.has_prefix("/") {
    endpoint
  } else {
    "/" + endpoint
  }
  path == normalized
}

///|
async fn send_not_found(
  root : String,
  conn : @http.ServerConnection,
  method_ : @http.RequestMethod,
) -> Unit {
  let not_found_path = @pathx.join(root, "404.html")
  if @fs.exists(not_found_path) {
    send_file(conn, method_, not_found_path, 404, "Not Found")
  } else {
    send_status(conn, 404, "Not Found", "Not Found\n")
  }
}

///|
pub async fn Server::serve_directory(
  self : Server,
  root : String,
  live_reload_endpoint~ : String? = None,
  workspace_root~ : String? = None,
) -> Unit {
  self.server.run_forever(
    (request, body, conn) => {
      handle_application_request(
        root, workspace_root, request, body, conn, live_reload_endpoint,
      )
    },
    allow_failure=true,
  )
}

///|
async fn send_live_reload(
  conn : @http.ServerConnection,
  method_ : @http.RequestMethod,
  root : String,
) -> Unit {
  conn.send_response(200, "OK", extra_headers={
    "content-type": "text/event-stream; charset=utf-8",
    "cache-control": "no-store, no-cache, must-revalidate",
    "connection": "keep-alive",
    "x-accel-buffering": "no",
  })
  if method_ is Head {
    conn.end_response()
    return
  }
  let mut token = read_live_reload_token(root)
  let mut heartbeat_ticks = 0
  conn.write("retry: 1000\n")
  conn.write(live_reload_event("ready", token))
  while true {
    @async.sleep(1000)
    let next = read_live_reload_token(root)
    if next != token {
      token = next
      conn.write(live_reload_event("reload", token))
      heartbeat_ticks = 0
    } else if heartbeat_ticks >= 14 {
      conn.write(": keepalive\n\n")
      heartbeat_ticks = 0
    } else {
      heartbeat_ticks += 1
    }
  }
}

///|
async fn read_live_reload_token(root : String) -> String {
  let token_path = @pathx.join(root, live_reload_token_file)
  if @fs.exists(token_path) {
    @fs.read_file(token_path).text()
  } else {
    "0"
  }
}

///|
fn live_reload_event(event_name : String, token : String) -> String {
  "event: \{event_name}\ndata: \{token}\n\n"
}

///|
async fn send_file(
  conn : @http.ServerConnection,
  method_ : @http.RequestMethod,
  path : String,
  code : Int32,
  reason : String,
) -> Unit {
  conn.send_response(code, reason, extra_headers={
    "content-type": content_type(path),
  })
  if method_ is Head {
    conn.end_response()
    return
  }
  conn.write(@fs.read_file(path).binary())
  conn.end_response()
}

///|
async fn send_status(
  conn : @http.ServerConnection,
  code : Int32,
  reason : String,
  body : String,
) -> Unit {
  conn.send_response(code, reason, extra_headers={
    "content-type": "text/plain; charset=utf-8",
  })
  conn.write(body)
  conn.end_response()
}

///|
fn content_type(path : String) -> String {
  match @pathx.ext(path) {
    ".html" => "text/html; charset=utf-8"
    ".css" => "text/css; charset=utf-8"
    ".js" => "application/javascript"
    ".json" => "application/json"
    ".svg" => "image/svg+xml"
    ".png" => "image/png"
    ".jpg" | ".jpeg" => "image/jpeg"
    ".gif" => "image/gif"
    ".webp" => "image/webp"
    ".ico" => "image/x-icon"
    ".txt" | ".md" => "text/plain; charset=utf-8"
    _ => "application/octet-stream"
  }
}

///|
test "serve args parser handles defaults and flags" {
  let defaults = parse_serve_args(["./book"]).unwrap()
  assert_true(defaults.root == "./book")
  assert_true(defaults.hostname == "localhost")
  assert_true(defaults.port == 3000)
  assert_true(defaults.dest_dir == None)
  assert_false(defaults.open_browser)
  assert_true(defaults.watcher_kind == "poll")
  let explicit = parse_serve_args(["./book", "-n", "127.0.0.1", "-p", "8001"]).unwrap()
  assert_true(explicit.root == "./book")
  assert_true(explicit.hostname == "127.0.0.1")
  assert_true(explicit.port == 8001)
  let with_dest = parse_serve_args(["./book", "-d", "dist"]).unwrap()
  assert_true(with_dest.dest_dir == Some("dist"))
  let with_open = parse_serve_args(["./book", "--open"]).unwrap()
  assert_true(with_open.open_browser)
  let with_native = parse_serve_args(["./book", "--watcher", "native"]).unwrap()
  assert_true(with_native.watcher_kind == "native")
  assert_true(parse_serve_args(["./book", "--watcher", "other"]) is None)
  assert_true(parse_serve_args(["-p"]) is None)
  assert_true(parse_serve_args(["./book", "--port", "bad"]) is None)
}

///|
test "normalize localhost bind host" {
  assert_true(normalize_bind_host("localhost") == "127.0.0.1")
  assert_true(normalize_bind_host("127.0.0.1") == "127.0.0.1")
}

///|
test "resolve request path normalizes and rejects traversal" {
  assert_true(
    resolve_request_path("/tmp/moonbook-serve", "/") ==
    Some("/tmp/moonbook-serve/index.html"),
  )
  assert_true(
    resolve_request_path("/tmp/moonbook-serve", "/nested/page.html") ==
    Some("/tmp/moonbook-serve/nested/page.html"),
  )
  assert_true(
    resolve_request_path("/tmp/moonbook-serve", "/apps/moonbook/") ==
    Some("/tmp/moonbook-serve/apps/moonbook/index.html"),
  )
  assert_true(
    resolve_request_path("/tmp/moonbook-serve", "/apps/moonbook/main.js?v=1") ==
    Some("/tmp/moonbook-serve/apps/moonbook/main.js"),
  )
  assert_true(resolve_request_path("/tmp/moonbook-serve", "/../secret") == None)
}

///|
test "live reload token uses visible state path" {
  assert_eq(live_reload_token_file, "state/moonbook-livereload.token")
  assert_false(live_reload_token_file.has_prefix(".moonbook"))
}

///|
test "live reload path matching accepts relative and absolute endpoint values" {
  assert_true(is_live_reload_path("/__livereload", "__livereload"))
  assert_true(is_live_reload_path("/__livereload", "/__livereload"))
  assert_false(is_live_reload_path("/chapter.html", "__livereload"))
}

///|
test "live reload events use sse framing" {
  assert_true(
    live_reload_event("reload", "42") == "event: reload\ndata: 42\n\n",
  )
}

///|
async test "Bookkeeper projection sync atomically refreshes served UI state" {
  let suffix = @async.now().to_int().to_string()
  let workspace = "/tmp/moonbook-bookkeeper-host-workspace-" + suffix
  let static_root = "/tmp/moonbook-bookkeeper-host-static-" + suffix
  @fsx.make_directory(
    @pathx.join(static_root, "state"),
    recursive=true,
    exists_ok=true,
  )
  ignore(@bookkeeper_store.rebuild_bookkeeper_projection(workspace))
  let fixture_state : Json = {
    "title": "Fixture book",
    "bookkeeper": Json::object({}),
  }
  @fsx.write_to_file(
    @pathx.join(static_root, "moonbook-ui-state.json"),
    fixture_state.stringify(indent=2),
    create=0o644,
  )
  sync_bookkeeper_projection_to_served_ui(static_root, workspace)
  let served_state = @pathx.join(static_root, "moonbook-ui-state.json")
  let served_app_state = @pathx.join(
    static_root, "apps/moonbook/moonbook-ui-state.json",
  )
  let token = @pathx.join(static_root, live_reload_token_file)
  assert_true(@fsx.exists(served_state))
  assert_true(@fsx.exists(served_app_state))
  assert_true(@fsx.exists(token))
  assert_true(
    @fsx.read_file(served_state).contains("moonbook.bookkeeper.ui.v1"),
  )
  assert_true(@fsx.read_file(served_state).contains("Fixture book"))
  assert_eq(@fsx.read_file(served_app_state), @fsx.read_file(served_state))
}
