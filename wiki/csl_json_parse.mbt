///|
priv struct CslJsonRecord {
  id : String
  title : String
  metadata : Json
}

///|
// CSL-JSON exports are arrays of reference objects. Keep the full object,
// including nested dates, name particles and unfamiliar fields, as inert data.
fn parse_csl_json(content : String) -> Array[CslJsonRecord] raise {
  guard @json.parse(content) is Array(items) else {
    fail("CSL-JSON export must be an array of reference objects")
  }
  if items.is_empty() || items.length() > 500 {
    fail("CSL-JSON import supports 1–500 references; split larger exports")
  }
  let records : Array[CslJsonRecord] = []
  for index, item in items {
    let ordinal = index + 1
    guard item is Object(fields) else {
      fail("CSL-JSON record \{ordinal}: expected a reference object")
    }
    let title = match fields.get("title") {
      Some(String(title)) => title.trim().to_owned()
      _ => fail("CSL-JSON record \{ordinal}: provide a title string")
    }
    if title.is_empty() || title.length() > 400 {
      fail("CSL-JSON record \{ordinal}: title must contain 1–400 code units")
    }
    let id = match fields.get("id") {
      Some(String(id)) if !id.trim().is_empty() => id
      Some(Number(number, ..)) => Json::number(number).stringify()
      _ => fail("CSL-JSON record \{ordinal}: provide a string or numeric id")
    }
    guard fields.get("type") is Some(String(kind)) && !kind.trim().is_empty() else {
      fail("CSL-JSON record \{ordinal}: provide a type string")
    }
    records.push({ id, title, metadata: item, })
  }
  records
}

///|
fn csl_json_record_text(record : CslJsonRecord) -> String {
  // JSON keeps every author's structured name, complete date-parts and all
  // supplied metadata. No CSL styles, rich text or attachment links execute.
  record.metadata.stringify(indent=2)
}
