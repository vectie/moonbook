///|
/// A textarea normalizes CRLF to LF. Return an offset into the original text.
pub fn passage_selection(id : String, text : String, end : Bool) -> Int32 {
  let node = @web.element(id)
  guard @web.exists(node) else { return -1 }
  let normalized = text
    .replace_all(old="\r\n", new="\n")
    .replace_all(old="\r", new="\n")
  guard @web.field(node, "value") == normalized else { return -1 }
  let index : Int32 = node.get_with_string(
    if end {
      "selectionEnd"
    } else {
      "selectionStart"
    },
  )
  guard index >= 0 && index <= normalized.length() else { return -1 }
  let mut offset = 0
  for _ in 0..<index {
    if text[offset] == 13 &&
      offset + 1 < text.length() &&
      text[offset + 1] == 10 {
      offset += 1
    }
    offset += 1
  }
  offset
}
