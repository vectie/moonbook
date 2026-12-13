///|
pub fn[T] value(v : T) -> @js.Value {
  @js.Value::cast_from(v)
}

///|
pub fn get(target : @js.Value, key : String) -> @js.Value {
  target.get_with_string(key)
}

///|
pub fn text(target : @js.Value, key : String) -> String {
  target.get_with_string(key)
}

///|
pub fn flag(target : @js.Value, key : String) -> Bool {
  target.get_with_string(key)
}

///|
pub fn exists(v : @js.Value) -> Bool {
  !v.is_null() && !v.is_undefined()
}

///|
pub fn call(
  target : @js.Value,
  name : String,
  args : FixedArray[@js.Value],
) -> @js.Value {
  target.apply_with_string(name, args)
}

///|
pub fn invoke(
  target : @js.Value,
  name : String,
  args : FixedArray[@js.Value],
) -> Unit {
  call(target, name, args) |> ignore
}

///|
pub fn global(name : String) -> @js.Value {
  get(@js.globalThis, name)
}

///|
pub fn undef() -> @js.Value {
  global("undefined")
}

///|
pub fn opt(target : @js.Value, key : String) -> @js.Value {
  if exists(target) {
    get(target, key)
  } else {
    undef()
  }
}

///|
pub fn string_or(val : @js.Value, fallback~ : String = "") -> String {
  if val.is_string() {
    val.cast()
  } else {
    fallback
  }
}

///|
pub fn field(target : @js.Value, key : String) -> String {
  string_or(opt(target, key))
}

///|
pub fn truth(val : @js.Value) -> Bool {
  global("Boolean").apply([val])
}

///|
pub fn obj(items : Map[String, @js.Value]) -> @js.Value {
  @js.Object::from_iter2(items.iter2()).to_value()
}

///|
pub fn create(name : String, args : FixedArray[@js.Value]) -> @js.Value {
  global(name).new(args)
}

///|
pub fn attempt(op : () -> @js.Value) -> @js.Value {
  @js.Error_::wrap(op) catch {
    _ => undef()
  }
}

///|
pub fn checked(op : () -> @js.Value) -> @js.Value raise {
  @js.Error_::wrap(op)
}

///|
pub fn promise(work : async () -> @js.Value) -> @js.Promise[@js.Value] {
  @js.Promise::from_async(work)
}

///|
pub async fn wait(op : () -> @js.Value) -> @js.Value {
  let pending : @js.Promise[@js.Value] = call(global("Promise"), "resolve", [
    checked(op),
  ]).cast()
  pending.wait()
}

///|
pub fn error_message(err : Error) -> String {
  match err {
    @js.Error_(problem) if exists(opt(problem, "message")) =>
      field(problem, "message")
    _ => err.to_string()
  }
}

///|
/// Return a rejected promise when a synchronous browser operation throws.
pub fn immediate(work : () -> @js.Value) -> @js.Promise[@js.Value] {
  promise(() => checked(work))
}

///|
pub fn element(id : String) -> @js.Value {
  call(global("document"), "getElementById", [value(id)])
}
