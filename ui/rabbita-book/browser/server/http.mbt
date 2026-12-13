///|
fn write(response : V, status : Int32, headers : V) -> Unit {
  @web.invoke(response, "writeHead", [v(status), headers])
}

///|
fn finish(response : V, body : String) -> Unit {
  @web.invoke(response, "end", [v(body)])
}

///|
fn plain(response : V, status : Int32, body : String) -> Unit {
  write(
    response,
    status,
    obj([("Content-Type", v("text/plain; charset=utf-8"))]),
  )
  finish(response, body)
}

///|
fn respond(response : V, status : Int32, value : V) -> Unit {
  let body = json(value)
  write(
    response,
    status,
    obj([
      ("Content-Type", v("application/json; charset=utf-8")),
      ("Content-Length", v(bytes(body))),
      ("Cache-Control", v("no-store")),
      ("X-Content-Type-Options", v("nosniff")),
      ("Referrer-Policy", v("no-referrer")),
    ]),
  )
  finish(response, body)
}

///|
fn respond_error(response : V, status : Int32, message : String) -> Unit {
  respond(response, status, obj([("ok", v(false)), ("error", v(message))]))
}

///|
fn allowed(request : V, port : Int32) -> Bool {
  let host = text(request, "headers.host").to_lower()
  let configured = env("COURSEBOOK_ALLOWED_HOSTS")
    .split(",")
    .map(item => item.trim().to_owned().to_lower())
    .filter(item => item != "")
    .to_array()
  let hosts = if configured.is_empty() {
    ["127.0.0.1:\{port}", "localhost:\{port}", "[::1]:\{port}"]
  } else {
    configured
  }
  guard hosts.contains(host) else { return false }
  let origin = text(request, "headers.origin")
  if origin == "" {
    return true
  }
  let url : V = @js.Error_::wrap(() => @web.global("URL").new([origin])) catch {
    _ => return false
  }
  text(url, "host").to_lower() == host
}

///|
fn mime(suffix : String) -> String {
  match suffix {
    ".html" => "text/html; charset=utf-8"
    ".css" => "text/css; charset=utf-8"
    ".js" => "text/javascript; charset=utf-8"
    ".json" => "application/json; charset=utf-8"
    ".svg" => "image/svg+xml"
    ".png" => "image/png"
    ".jpg" | ".jpeg" => "image/jpeg"
    ".webp" => "image/webp"
    ".woff2" => "font/woff2"
    ".mjs" => "text/javascript; charset=utf-8"
    _ => "application/octet-stream"
  }
}

///|
async fn static_asset(pathname : String, response : V) -> Unit {
  let decoded : V = @js.Error_::wrap(() => {
    @web.call(@js.globalThis, "decodeURIComponent", [v(pathname)])
  }) catch {
    _ => return plain(response, 400, "Bad request")
  }
  let key = if string(decoded) == "/" {
    "index.html"
  } else {
    string(decoded).trim_start(chars="/").to_owned()
  }
  let path = join(site_root, key)
  guard under(site_root, path) else { return plain(response, 403, "Forbidden") }
  let suffix = extension(path)
  if path == script ||
    key.has_suffix(".example.json") ||
    path == join(site_root, "README.md") ||
    key.has_suffix(".test.mjs") {
    return plain(response, 404, "Not found")
  }
  let info = wait(stat(path))
  guard truthy(@web.call(info, "isFile", [])) else {
    return plain(response, 404, "Not found")
  }
  let size = get(info, "size")
  write(
    response,
    200,
    obj([
      ("Content-Type", v(mime(suffix))),
      ("Content-Length", size),
      (
        "Cache-Control",
        v(
          if suffix == ".html" || suffix == ".json" {
            "no-cache"
          } else {
            "public, max-age=300"
          },
        ),
      ),
      (
        "Content-Security-Policy",
        v(
          "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
        ),
      ),
      ("X-Content-Type-Options", v("nosniff")),
      ("Referrer-Policy", v("no-referrer")),
      ("X-Frame-Options", v("DENY")),
    ]),
  )
  let stream = stream_file(path)
  @web.invoke(stream, "on", [
    v("error"),
    v((_ : V) => @web.invoke(response, "destroy", [])),
  ])
  @web.invoke(stream, "pipe", [response])
}

///|
async fn assistant_healthy() -> Bool {
  if !enabled() {
    return false
  }
  let response = wait(
    @web.call(@js.globalThis, "fetch", [
      v(gateway() + "/health"),
      obj([("signal", time_limit(1500.0)), ("redirect", v("error"))]),
    ]),
  ) catch {
    _ => return false
  }
  truthy(get(response, "ok"))
}

///|
async fn health(response : V) -> Unit {
  let book = try {
    load_book() |> ignore
    true
  } catch {
    _ => false
  }
  let assistant = assistant_healthy()
  let dependencies = obj([
    ("coursebook", obj([("ok", v(book))])),
    (
      "assistant",
      obj([
        ("ok", v(assistant)),
        ("enabled", v(enabled())),
        ("optional", v(true)),
      ]),
    ),
  ])
  respond(
    response,
    if book {
      200
    } else {
      503
    },
    obj([
      ("ok", v(book)),
      ("service", v("moonbook-coursebook")),
      ("dependencies", dependencies),
    ]),
  )
}

///|
async fn ask(request : V, response : V) -> Unit {
  if text(request, "method") != "POST" {
    return respond_error(response, 405, "POST required")
  }
  if runtime.active >= 4 {
    return respond_error(response, 429, "The guide is busy. Try again shortly.")
  }
  runtime.active += 1
  defer {
    runtime.active -= 1
  }
  let answer = answer_question(read_body(request)) catch {
    err =>
      match err {
        RequestError(status, message) =>
          return respond_error(response, status, clean(v(message), 500))
        _ => return respond_error(response, 503, "The guide is unavailable.")
      }
  }
  answer.set_with_string("ok", true)
  respond(response, 200, answer)
}

///|
async fn dispatch(request : V, response : V, port : Int32) -> Unit {
  if !allowed(request, port) {
    return respond_error(
      response, 403, "same-origin coursebook request required",
    )
  }
  let url : V = @js.Error_::wrap(() => {
    @web.global("URL").new([
      text(request, "url", fallback="/"),
      "http://" + text(request, "headers.host"),
    ])
  })
  let verb = text(request, "method")
  let path = text(url, "pathname")
  match path {
    "/health" if verb == "GET" => health(response)
    "/api/coursebook/ask" => ask(request, response)
    _ if verb != "GET" && verb != "HEAD" =>
      plain(response, 405, "Method not allowed")
    _ =>
      static_asset(path, response) catch {
        _ => plain(response, 404, "Not found")
      }
  }
}

///|
#export_name("createCoursebookServer")
pub fn server(value : V) -> V {
  guard under(site_root, knowledge_root) || under(knowledge_root, site_root) else {
    abort(
      "The coursebook knowledge root must be the site root or one of its parents/children.",
    )
  }
  if enabled() && knowledge_root == site_root {
    abort(
      "An enabled coursebook pet requires a dedicated public knowledge directory.",
    )
  }
  let port = if value.is_undefined() { 4390 } else { number(value).to_int() }
  create_server((request, response) => {
    @js.Promise::from_async(() => {
      dispatch(request, response, port) catch {
        _ =>
          respond_error(
            response, 500, "The coursebook service could not complete this request.",
          )
      }
    })
    |> ignore
  })
}

///|
fn init {
  if script == resolve(text(process, "argv.1")) {
    let configured_port = number(v(env("COURSEBOOK_PORT")))
    let port = if safe_number(v(configured_port)) &&
      configured_port > 0.0 &&
      configured_port <= 65535.0 {
      configured_port.to_int()
    } else {
      4390
    }
    let host = env("COURSEBOOK_HOST", fallback="127.0.0.1")
    if !["localhost", "127.0.0.1", "::1"].contains(host) &&
      env("COURSEBOOK_ALLOW_REMOTE_BIND") != "1" {
      abort(
        "Remote bind requires COURSEBOOK_ALLOW_REMOTE_BIND=1 and authenticated TLS in front of this server.",
      )
    }
    @web.invoke(server(v(port)), "listen", [
      v(port),
      v(host),
      v(() => {
        @web.invoke(get(process, "stdout"), "write", [
          v("MoonBook coursebook is ready at http://\{host}:\{port}\n"),
        ])
      }),
    ])
  }
}
