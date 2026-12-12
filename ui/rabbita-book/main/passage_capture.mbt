///|
fn passage_excerpt_field(key : String) -> String {
  match key {
    "source" => "excerpt"
    "target" => "sentence"
    "edition" => "new_excerpt"
    _ => key
  }
}

///|
/// Textarea offsets count UTF-16 units after newline normalization. Translate
/// back into the exact captured Markdown before slicing or comparing snapshots.
extern "js" fn passage_selection(
  id : String,
  content : String,
  end : Bool,
) -> Int32 =
  #| (id, text, end) => {
  #|   const node = document.getElementById(id);
  #|   if (!node || node.value !== text.replace(/\r\n?/g, '\n')) return -1;
  #|   const n = end ? node.selectionEnd : node.selectionStart;
  #|   let p = 0;
  #|   for (let i = 0; i < n; i++,p++) if (text[p]==='\r' && text[p+1]==='\n') p++;
  #|   return p;
  #| }

///|
fn passage_capture(
  emit : @rabbita.Emit[Msg],
  id : String,
  page : BookSearchPage,
  label : String,
) -> @rabbita.Html {
  @html.section(style=["display:grid", "gap:8px"], [
    @html.label(for_=id, label),
    @html.textarea(
      id~,
      value=page.content,
      read_only=true,
      rows=10,
      style=[
        "width:100%", "box-sizing:border-box", "font:inherit", "padding:10px", "line-height:1.5",
      ],
      page.content,
    ),
    @html.small(
      "Select exact wording above. The Book checks the snapshot before saving.",
    ),
    @html.div(
      style=["display:flex", "flex-wrap:wrap", "gap:6px"],
      [
        ..["source", "target", "edition", "replacement"].map(key => {
          @html.button(
            class="moonbook-secondary-action",
            on_click=@cmd.custom_cmd(scheduler => {
              let start = passage_selection(id, page.content, false)
              let end = passage_selection(id, page.content, true)
              scheduler.add(
                emit(WikiReview(Passage(Capture(key, page, start, end)))),
              )
            }),
            if key == "replacement" {
              "Use selection for repair"
            } else {
              "Use selection as " + key
            },
          )
        }),
        @html.a(href="#reviews", "Open passage review"),
      ],
    ),
  ])
}
