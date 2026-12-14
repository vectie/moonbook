///|
/// Reconstruct slow preferences from decisions already made. No identity, seed,
/// self-description or requested profile. A verdict belongs to the *previous*
/// question, not to the action being considered when that verdict arrived.
fn inquiry_tendencies(episodes : Array[InquiryEpisode]) -> Json {
  let n = episodes.length()
  let mut acts = 0
  let mut waits = 0
  let mut redirects = 0
  let mut confirmed = 0
  let mut challenged = 0
  let mut tested_redirects = 0
  let mut confirmed_redirects = 0
  for i, e in episodes {
    let r = e.input.reading
    if r.disposition == "act" {
      acts += 1
    }
    if r.disposition == "wait" {
      waits += 1
    }
    let vars = e.input.basis.analysis.variables
    let redirected = vars
      .iter()
      .any(v => v.importance > vars[r.choice - 1].importance)
    if redirected {
      redirects += 1
    }
    guard episodes.get(i + 1) is Some(next) &&
      next.input.basis.parent == e.input.basis.result_id else {
      continue
    }
    let verdict = next.input.basis.analysis.verdict
    match verdict {
      "support" => confirmed += 1
      "weaken" | "reject" => challenged += 1
      _ => continue
    }
    if redirected {
      tested_redirects += 1
      if verdict == "support" {
        confirmed_redirects += 1
      }
    }
  }
  {
    "observations": n,
    "act": acts,
    "wait": waits,
    "decline": n - acts - waits,
    "explored_lower_weight": redirects,
    "supported": confirmed,
    "challenged": challenged,
    "explorations_checked": tested_redirects,
    "explorations_supported": confirmed_redirects,
  }
}

///|
/// A short, event-time trace. No clock tick or restart can amplify a mood.
/// Use the new comparison once, then the preceding three, with half-life one
/// comparison. An unresolved question is neither a success nor a failure.
fn inquiry_mood(episodes : Array[InquiryEpisode], current : String) -> Json {
  let mut confidence = 0
  let mut excitement = 0
  let mut frustration = 0
  let mut curiosity = 0
  let mut stalled = 0
  for lag, strength in [8, 4, 2, 1] {
    if lag > episodes.length() {
      break
    }
    let result = if lag == 0 {
      current
    } else {
      episodes[episodes.length() - lag].input.basis.analysis.verdict
    }
    match result {
      "support" => {
        confidence += strength
        excitement += strength
      }
      "weaken" => {
        confidence -= strength / 2
        frustration += strength / 2
        curiosity += strength / 2
      }
      "reject" => {
        confidence -= strength
        frustration += strength
        curiosity += strength
      }
      "open" => if stalled == lag { stalled += 1 }
      _ => ()
    }
  }
  {
    "confidence": confidence,
    "excitement": excitement,
    "frustration": frustration,
    "curiosity": curiosity,
    "fatigue": if stalled > 1 {
      (stalled - 1) * 4
    } else {
      0
    },
  }
}

///|
/// The archived mood is exactly the one available before this choice.
/// The behavior counts include this choice for the next decision.
fn inquiry_state(memory : InquiryMemory) -> Json {
  let episodes = memory.episodes
  let recent = episodes.copy()
  let verdict = match recent.pop() {
    Some(e) => e.input.basis.analysis.verdict
    None => "first"
  }
  {
    "tendencies": inquiry_tendencies(episodes),
    "mood": inquiry_mood(recent, verdict),
  }
}
