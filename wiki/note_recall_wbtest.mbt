///|
test "recall ranks Chinese titles, deduplicates pages and preserves recency on ties" {
  let request : Json = {
    "question": "成交量 turnover_20",
    "notes": [
      { "id": "unrelated", "title": "新公告", "text": "年度报告" },
      { "id": "new", "title": "换手", "text": "turnover_20" },
      { "id": "duplicate", "title": "换手", "text": "turnover_20" },
      { "id": "older", "title": "周报", "text": "turnover_20" },
      { "id": "match", "title": "成交量变化", "text": "记录" },
    ],
  }
  assert_eq(recall_notes(request), ["match", "new", "older"])
}

///|
test "visible receipts and repeated IDs leave room for distinct evidence" {
  let request : Json = {
    "question": "价格反转",
    "visible": ["on-board"],
    "notes": [
      { "id": "on-board", "title": "价格反转", "text": "已知" },
      { "id": "first", "title": "价格反转", "text": "旧证据" },
      { "id": "again", "title": " 价格反转 ", "text": "旧证据 " },
      { "id": "first", "title": "价格反转", "text": "重放" },
      { "id": "revised", "title": "价格反转", "text": "修正" },
    ],
  }
  assert_eq(recall_notes(request), ["first", "revised"])
}
