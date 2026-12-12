///|
/// Only a reviewer can carry an independent source onto new wording.
/// The default is a visible open question, excluded from active support.
async fn passage_peers(
  root : String,
  entries : Array[PassageUse],
  body : Json,
  prior : PassageUse?,
  entry : PassageUse,
  versions : Map[String, String],
) -> Array[PassageUse] {
  let peers = []
  guard prior is Some(old) &&
    ["revise", "confirmed", "propose"].contains(entry.action) else {
    return []
  }
  let base = if entry.action == "confirmed" { old.target } else { entry.target }
  let text = query_page_text(root, base.page)
  let next = if entry.action == "confirmed" {
    entry.target
  } else {
    passage_anchor(
      base.page,
      replace_selected(text, base, entry.replacement),
      entry.replacement,
      offset=base.offset,
    )
  }
  for peer in entries {
    if peer.id == entry.id ||
      peer.target.page != base.page ||
      peer.target.excerpt != base.excerpt ||
      ["retired", "unresolved"].contains(peer.action) {
      continue
    }
    if peer.target.offset is Some(_) &&
      base.offset is Some(_) &&
      peer.target.offset != base.offset &&
      (
        peer.target.revision == base.revision ||
        (
          entry.action != "confirmed" &&
          text.find(base.excerpt) != text.rev_find(base.excerpt)
        )
      ) {
      continue
    }
    if peer.expected_return != "" {
      passage_problem(
        "Resolve the other open proposal for this sentence first.",
      )
    }
    let choice = review_operator_text(body, "peer_" + peer.id)
    let action = match choice {
      "" | "unresolved" => "unresolved"
      "retire" => "retired"
      "retain" => "retained"
      _ =>
        raise ReviewOperatorFailure::Rejected(
          400, "Unknown shared citation choice",
        )
    }
    if action == "retained" {
      let revision = executable_sha256(query_page_text(root, peer.source.page))
      if revision != peer.source.revision {
        passage_problem(
          "The other source changed. Leave it unresolved and review it separately.",
        )
      }
      versions[peer.source.page] = revision
    }
    let target = if action == "retained" { next } else { peer.target }
    peers.push({ ..peer, action, target, reason: entry.reason, })
  }
  peers
}

///|
fn claim_source_index(register : String) -> Map[String, Array[String]] {
  let index : Map[String, Array[String]] = Map([])
  let mut heading = ""
  for line in register.split("\n") {
    if line.has_prefix("### ") {
      heading = line[4:].to_owned()
    }
    if heading == "" || !line.has_prefix("  - [") || !line.has_suffix(")") {
      continue
    }
    guard line.find("](../sources/") is Some(at) else { continue }
    let page = "wiki/" + line[at + 5:line.length() - 1].to_owned()
    let claims = index.get(page).unwrap_or([])
    claims.push(heading)
    index[page] = claims
  }
  index
}
