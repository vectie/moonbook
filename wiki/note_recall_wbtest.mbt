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
