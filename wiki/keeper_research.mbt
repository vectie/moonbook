///|
/// Only the owner's committed prediction, allocated counts and method
/// receipt cross the boundary. No peer questions or hidden panel rows.
#derive(FromJson, ToJson)
priv struct ResearchRecord {
  result : String
  evidence : String
  forecast : String
  contrast : String
  pairs : Int32
  control : Int32
  variant : Int32
  discovery : String
  check : ResearchCheck?
}

///|
#derive(FromJson, ToJson)
priv struct ResearchCheck {
  ticket : String
  baseline : String
  correct : Bool
  loss : Int32
}

///|
#derive(FromJson, ToJson)
priv struct ResearchBatch {
  contract : String
  book_id : String
  study : String
  route : String
  source : String
  extent : Int32
  prefix : String
  records : Array[ResearchRecord]
}

///|
fn research_path(root : String, source : String) -> String {
  inquiry_path(root, source) + ".research"
}

///|
fn ResearchBatch::matches(
  self : ResearchBatch,
  root : String,
  source : String,
  text : String,
) -> Bool {
  self.contract == "moonbook.research.v1" &&
  self.source == source &&
  self.book_id == book_identity(root) &&
  self.extent >= 0 &&
  self.extent <= text.length() &&
  inquiry_digest(text[:self.extent].to_owned()) == self.prefix
}

///|
async fn research_history(
  root : String,
  source : String,
  text : String,
) -> Array[ResearchBatch] {
  let path = research_path(root, source)
  if !@fs.exists(path) {
    return []
  }
  guard @fs.realpath(path) == path && @fs.kind(path) == Regular else {
    fail("Non-local history")
  }
  let stored : Array[ResearchBatch] = @json.from_json(
    @json.parse(@fsx.read_file(path)),
  )
  stored.filter(b => b.matches(root, source, text))
}

///|
fn research_summary(history : Array[ResearchBatch]) -> Json {
  guard history.last() is Some(last) else { return Json::null() }
  let mut loss = 0
  let mut checks = 0
  let discoveries : Set[String] = Set([])
  for batch in history {
    for r in batch.records {
      if !r.discovery.is_empty() {
        discoveries.insert(r.discovery)
      }
      if r.check is Some(test_result) {
        checks += 1
        loss += test_result.loss
      }
    }
  }
  {
    "studies": history.length(),
    "route": last.route,
    "reward": discoveries.length(),
    "loss": loss,
    "checks": checks,
  }
}

///|
fn research_comparisons(history : Array[ResearchBatch]) -> Json {
  let rows : Array[Json] = []
  for i, b in history {
    if i + 3 < history.length() {
      continue
    }
    for r in b.records {
      if r.pairs > 0 {
        rows.push({
          "对照": r.contrast,
          "个案对数": r.pairs,
          "关": r.control,
          "开": r.variant,
        })
      }
    }
  }
  Json::array(rows)
}

///|
fn research_experience(history : Array[ResearchBatch]) -> Json {
  let discoveries : Array[String] = []
  let seen : Set[String] = Set([])
  let mut loss = 0
  let mut checks = 0
  for i, b in history {
    if i + 3 < history.length() {
      continue
    }
    for r in b.records {
      if !r.discovery.is_empty() && !seen.contains(r.discovery) {
        seen.insert(r.discovery)
        discoveries.push(r.contrast)
      }
      if r.check is Some(c) {
        checks += 1
        loss += c.loss
      }
    }
  }
  {
    "近期参与的新发现": discoveries,
    "曾做对后又出错的次数": loss,
    "复核次数": checks,
    "复核方法": "引用前次实测时，核对同批次开减关的命中数。与选题价值无关。",
  }
}

///|
/// Append a private, event-bound batch. Replaying the same study is idempotent.
/// Example CLI invocation: moonbook wiki keeper research ./book batch.json
pub async fn remember_research(root : String, raw : String) -> Json {
  let root = @fs.realpath(root)
  let b : ResearchBatch = @json.from_json(
    @json.parse(raw, reject_duplicate_keys=true),
  )
  let lock = inquiry_write_lock(root)
  defer lock.close()
  defer lock.unlock()
  let text = inquiry_page(root, b.source)
  guard b.matches(root, b.source, text) &&
    !b.study.is_empty() &&
    b.route.length() == 64 &&
    b.records.length() >= 1 &&
    b.records.length() <= 9 else {
    fail("Unbound study")
  }
  let history = research_history(root, b.source, text)
  let used : Set[String] = Set([])
  for previous in history {
    guard previous.route == b.route else { fail("Research route changed") }
    if previous.study == b.study {
      guard ToJson::to_json(previous) == ToJson::to_json(b) else {
        fail("Conflicting study replay")
      }
      return research_summary(history)
    }
    for r in previous.records {
      used.insert(r.result)
    }
  }
  if inquiry_memory(root, b.source, text).episodes.last() is Some(p) &&
    p.input.basis.route != b.route {
    fail("Private history uses another route")
  }
  for r in b.records {
    guard !used.contains(r.result) &&
      !r.result.is_empty() &&
      r.forecast.length() == 64 &&
      r.control >= 0 &&
      r.variant >= 0 &&
      r.control <= r.pairs &&
      r.variant <= r.pairs &&
      r.pairs <= 64 &&
      r.contrast.length() <= 1536 &&
      (r.pairs > 0 || r.check is Some(_)) &&
      (
        r.discovery.is_empty() ||
        (r.discovery.length() == 64 && r.control != r.variant)
      ) else {
      fail("Invalid research observation")
    }
    if r.check is Some(c) {
      guard c.ticket.length() == 64 &&
        (c.loss == 0 || (c.loss == 1 && !c.correct && !c.baseline.is_empty())) else {
        fail("Invalid method receipt")
      }
    }
    let event = pending_inquiry(root, b.book_id, r.result, r.evidence)
    guard event.artifacts.contains("forecast:" + r.forecast) else {
      fail("Missing owned forecast")
    }
    used.insert(r.result)
  }
  history.push(b)
  write_inquiry_state(research_path(root, b.source), ToJson::to_json(history))
  research_summary(history)
}
