///|
async fn replace_local_text(path : String, content : String) -> Unit {
  let tmp = path + ".tmp-" + @async.now().to_string()
  @fs.write_file(
    tmp,
    @utf8.encode(content),
    create_mode=@fs.CreateNew,
    permission=0o600,
  )
  defer @fs.remove(tmp, allow_missing=true)
  @fsx.atomic_replace(tmp, path)
}

///|
fn decimal_in_range(value : String, maximum : Int64) -> Bool {
  if value.is_empty() || value.length() > 10 {
    return false
  }
  let mut n = 0L
  for c in value {
    if c < '0' || c > '9' {
      return false
    }
    n = n * 10L + (c.to_int() - 48).to_int64()
  }
  n <= maximum
}
