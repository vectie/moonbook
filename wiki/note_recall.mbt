///|
/// Keep identifiers and numbers intact. Chinese questions need overlapping
/// word fragments because the ordinary wiki query splits on spaces.
fn recall_terms(question : String) -> Array[String] {
  let terms : Set[String] = Set([])
  let word = StringBuilder()
  let mut previous : Char? = None
  for c in question.to_lower() + " " {
    if c.is_ascii_alphabetic() || c.is_ascii_digit() || c == '_' {
      word.write_char(c)
      previous = None
      continue
    }
    if !word.is_empty() {
      let term = word.to_string()
      if term.length() > 1 {
        terms.insert(term)
      }
      word.reset()
    }
    if c is ('\u3400'..<='\u9fff') {
      if previous is Some(first) {
        terms.insert("\{first}\{c}")
      }
      previous = Some(c)
    } else {
      previous = None
    }
  }
  terms.iter().to_array()
}

///|
/// Rank an owner's already-visible index, newest first on ties. Return
/// references only. The caller opens the selected originals by receipt.
pub fn recall_notes(request : Json) -> Array[String] raise {
  guard request is { "question": String(question), "notes": Array(notes), .. } else {
    fail("Expected a question and note index")
  }
  let terms = recall_terms(question)
  let excluded : Set[String] = Set([])
  if request is { "visible": Array(ids), .. } {
    for item in ids {
      if item is String(id) {
        excluded.insert(id)
      }
    }
  }
  let seen : Set[(String, String)] = Set([])
  let returned : Set[String] = Set([])
  let ranked : Array[(Int32, Int32, String)] = []
  for i, note in notes {
    guard note
      is { "id": String(id), "title": String(title), "text": String(text), .. } else {
      fail("Missing note reference")
    }
    if excluded.contains(id) || returned.contains(id) {
      continue
    }
    let signature = (title.trim().to_owned(), text.trim().to_owned())
    if seen.contains(signature) {
      continue
    }
    seen.insert(signature)
    let score = 2 * memory_entry_score(title, terms) +
      memory_entry_score(text, terms)
    if score > 0 {
      returned.insert(id)
      ranked.push((score, i, id))
    }
  }
  ranked.sort_by((a, b) => {
    if a.0 == b.0 {
      a.1.compare(b.1)
    } else {
      b.0.compare(a.0)
    }
  })
  ranked.map(item => item.2)
}
