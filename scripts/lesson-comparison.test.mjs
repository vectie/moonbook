// Generated from ui/rabbita-book/browser/lesson_comparison_tests by moon run build-browser.mbtx (ui/rabbita-book)
import { createRequire as createRequire$768 } from "node:module";
function $_mb_0(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function $_mb_1(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $_mb_2(param0) {
  this.val = param0;
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function $_mb_3(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGcE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $oob() {
  throw new Error("Index out of bounds");
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
var $_mb_4 = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var $_mb_5 = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var $_mb_6 = (c) => String.fromCharCode(c);
function $_mb_7(param0) {
  this.val = param0;
}
function $_mb_8(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var $_mb_9 = (self) => self.toString();
var $_mb_10 = () => globalThis;
var $_mb_11 = (obj, key) => obj[key];
var $_mb_12 = (obj, key, value) => { obj[key] = value };
var $_mb_13 = (self, args) => self(...args);
var $_mb_14 = (self, key, args) => self[key](...args);
var $_mb_15 = (self, args) => new self(...args);
var $_mb_16 = () => new Object();
var $_mb_17 = () => null;
var $_mb_18 = (op, on_ok, on_error) => { try { on_ok(op()); } catch (e) { on_error(e); } };
var $_mb_19 = () => undefined;
function $_mb_20(param0) {
  this.val = param0;
}
function $_mb_21(param0) {
  this._0 = param0;
}
$_mb_21.prototype.$tag = 0;
function $_mb_22(param0) {
  this._0 = param0;
}
$_mb_22.prototype.$tag = 1;
function $_mb_23(param0) {
  this._0 = param0;
}
$_mb_23.prototype.$tag = 0;
function $_mb_24(param0) {
  this._0 = param0;
}
$_mb_24.prototype.$tag = 0;
function $_mb_25(param0) {
  this._0 = param0;
}
$_mb_25.prototype.$tag = 1;
var $_mb_26 = (value) => Object.is(typeof value, 'boolean');
var $_mb_27 = (n) => Object.is(n, null);
var $_mb_28 = (n) => Object.is(n, undefined);
var $_mb_29 = (n) => Object.is(typeof n, "number");
var $_mb_30 = (n) => Object.is(typeof n, "string");
var $_mb_31 = (n) => Object.is(typeof n, "symbol");
var $_mb_32 = (self) => self.cause;
function $_mb_33() {}
$_mb_33.prototype.$tag = 0;
var $_mb_34 = new $_mb_33();
function $_mb_35(param0) {
  this._0 = param0;
}
$_mb_35.prototype.$tag = 1;
function $_mb_36(param0) {
  this.val = param0;
}
var $_mb_37 = { method_0: $_mb_38, method_1: $_mb_39, method_2: $_mb_40, method_3: $_mb_41, method_4: $_mb_42, method_5: $_mb_43 };
function $_mb_44(_e) {
  const _f = $_mb_45[_e.$tag]._1;
  return _f(_e);
}
var $_mb_46 = { _0: "", _1: $_mb_47 };
var $_mb_45 = [$_mb_46];
var $_mb_48 = 0;
var $_mb_49 = 0;
var $_mb_50 = 0;
var $_mb_51 = 0;
var $_mb_52 = 0;
var $_mb_53 = 0;
var $_mb_54 = 0;
var $_mb_55 = new $_mb_0(".", 0, 1);
var $_mb_56 = $_mb_10();
var $_mb_57 = $_mb_58("node:assert/strict");
const _p = $_mb_59();
var $_mb_60 = _p;
var $_mb_61 = $_mb_62($_mb_63);
var $_mb_64 = $_mb_62((v_value) => $_mb_65($_mb_66("JSON"), "parse", [$_mb_65($_mb_66("JSON"), "stringify", [v_value])]));
var $_mb_67 = $_mb_68(new $_mb_1([{ _0: "key", _1: $_mb_62("customer_id") }, { _0: "value", _1: $_mb_62("customer-a") }], 2));
var $_mb_69 = $_mb_62((id) => $_mb_68(new $_mb_1([{ _0: "record_id", _1: id }, { _0: "record_version", _1: $_mb_62("1") }, { _0: "record_digest", _1: $_mb_62(`sha256:${$_mb_70(id)}`) }], 3)));
var $_mb_71 = $_mb_62((id) => $_mb_68(new $_mb_1([{ _0: "lesson", _1: $_mb_68(new $_mb_1([{ _0: "record", _1: $_mb_72($_mb_69, [id]) }, { _0: "title", _1: $_mb_62(`Approach ${$_mb_70(id)}`) }, { _0: "stage", _1: $_mb_62("DeliverableAcceptance") }, { _0: "payload", _1: $_mb_68(new $_mb_1([{ _0: "candidate_schema", _1: $_mb_62("outcome_lesson.v1") }, { _0: "outcome_lesson", _1: $_mb_68(new $_mb_1([{ _0: "lesson_id", _1: id }, { _0: "guidance", _1: $_mb_62(`Use ${$_mb_70(id)} then check sources.`) }, { _0: "applicability", _1: $_mb_73([$_mb_67]) }, { _0: "invalidation", _1: $_mb_73([$_mb_68(new $_mb_1([{ _0: "key", _1: $_mb_62("evidence_state") }, { _0: "value", _1: $_mb_62("superseded") }], 2))]) }, { _0: "outcome", _1: $_mb_72($_mb_69, [$_mb_62("outcome")]) }, { _0: "assessment", _1: $_mb_72($_mb_69, [$_mb_62("assessment")]) }, { _0: "assessment_review", _1: $_mb_72($_mb_69, [$_mb_62("source-review")]) }], 7)) }], 2)) }], 4)) }, { _0: "review", _1: $_mb_68(new $_mb_1([{ _0: "subject", _1: $_mb_72($_mb_69, [id]) }, { _0: "receipt", _1: $_mb_72($_mb_69, [$_mb_62(`review-${$_mb_70(id)}`)]) }, { _0: "stage", _1: $_mb_62("DeliverableAcceptance") }, { _0: "disposition", _1: $_mb_62("Accept") }, { _0: "requested", _1: $_mb_62("Accept") }, { _0: "review_complete", _1: $_mb_74(true) }, { _0: "reviewer_kind", _1: $_mb_62("Human") }, { _0: "reviewer", _1: $_mb_68(new $_mb_1([{ _0: "authorized", _1: $_mb_74(true) }, { _0: "reviewer_id", _1: $_mb_62("named-reviewer") }], 2)) }, { _0: "side_effects_applied", _1: $_mb_74(false) }, { _0: "issues", _1: $_mb_73([]) }], 10)) }, { _0: "selection_review", _1: $_mb_60 }], 3)));
var $_mb_75 = $_mb_62(() => {
  const query = $_mb_68(new $_mb_1([{ _0: "contract_version", _1: $_mb_62("moonbook.outcome-lesson-query.v1") }, { _0: "target_task", _1: $_mb_72($_mb_69, [$_mb_62("task")]) }, { _0: "conditions", _1: $_mb_73([$_mb_67]) }], 3));
  return $_mb_68(new $_mb_1([{ _0: "query", _1: query }, { _0: "retrieval", _1: $_mb_68(new $_mb_1([{ _0: "contract_version", _1: $_mb_62("moonbook.outcome-lesson-retrieval.v1") }, { _0: "query", _1: $_mb_72($_mb_64, [query]) }, { _0: "matches", _1: $_mb_65($_mb_73([$_mb_62("a"), $_mb_62("b"), $_mb_62("c"), $_mb_62("d"), $_mb_62("e")]), "map", [$_mb_71]) }, { _0: "exclusions", _1: $_mb_73([]) }, { _0: "activation_authorized", _1: $_mb_74(false) }, { _0: "external_side_effects_applied", _1: $_mb_74(false) }], 6)) }], 2));
});
var $_mb_76 = $_mb_62((request) => $_mb_65($_mb_66("JSON"), "parse", [$_mb_72($_mb_61, [$_mb_65($_mb_66("JSON"), "stringify", [request])])]));
var $_mb_77 = $_mb_62(() => $_mb_78($_mb_72($_mb_76, [$_mb_68(new $_mb_1([{ _0: "action", _1: $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("inspect") }], 1)) }, { _0: "context", _1: $_mb_72($_mb_75, []) }], 2))]), "state"));
var $_mb_79 = $_mb_62((state, action, arg_2, arg_3) => {
  const ctx = $_mb_80(arg_2, () => $_mb_72($_mb_75, []));
  const extra = $_mb_80(arg_3, () => $_mb_68(new $_mb_1([], 0)));
  return $_mb_72($_mb_76, [$_mb_81([$_mb_68(new $_mb_1([{ _0: "state", _1: state }, { _0: "context", _1: ctx }, { _0: "action", _1: $_mb_81([$_mb_68(new $_mb_1([{ _0: "expected_revision", _1: $_mb_78(state, "revision") }], 1)), action, $_mb_68(new $_mb_1([], 0))]) }], 3)), extra, $_mb_68(new $_mb_1([], 0))])]);
});
var $_mb_82 = $_mb_62((state, action, ctx) => {
  const result = $_mb_72($_mb_79, [state, action, ctx]);
  $_mb_65($_mb_57, "equal", [$_mb_78(result, "error"), $_mb_83()]);
  return $_mb_78(result, "state");
});
var $_mb_84 = $_mb_58("node:test");
function $_mb_85(self, start, end) {
  return new $_mb_0(self.str, self.start + start | 0, self.start + end | 0);
}
function $_mb_86(capacity) {
  return capacity >= 0 ? new $_mb_2("") : $panic("capacity must be non-negative");
}
function $_mb_41(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function $_mb_38(self, str) {
  self.val = `${self.val}${str}`;
}
function $_mb_87(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function $_mb_42(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_37 });
}
function $_mb_43(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_37 });
}
function $_mb_88(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp;
      const _p$2 = self.charCodeAt(start);
      if (_p$2 >= 56320 && _p$2 <= 57343) {
        const _p$3 = self.charCodeAt(start - 1 | 0);
        _tmp = _p$3 >= 55296 && _p$3 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp;
        const _p$2 = self.charCodeAt(_e);
        if (_p$2 >= 56320 && _p$2 <= 57343) {
          const _p$3 = self.charCodeAt(_e - 1 | 0);
          _tmp = _p$3 >= 55296 && _p$3 <= 56319;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new $_mb_0(self, lo, lo) : new $_mb_0(self, lo, hi);
}
function $_mb_39(self, value, start, len) {
  $_mb_40(self, $_mb_88(value, start, start + len | 0));
}
function $_mb_47(self) {
  const logger = $_mb_86(8);
  $_mb_89(self, { self: logger, method_table: $_mb_37 });
  return logger.val;
}
function $_mb_90(self, obj) {
  $_mb_91(obj, self);
}
function $_mb_92(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = $_mb_49;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : $_mb_48;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = $_mb_51;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : $_mb_50;
    }
  }
  return result;
}
function $_mb_93(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : $_mb_52;
  }
  return new $_mb_3(f, size_hint$2);
}
function _M0MPB4Iter4IterGcE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : $_mb_53;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function $_mb_94(self) {
  return self.str.substring(self.start, self.end);
}
function $_mb_95(self) {
  const start = self.start;
  const end = self.end;
  const index = new _M0TPB8MutLocalGiE(start);
  return _M0MPB4Iter4IterGcE(() => {
    if (index.val < end) {
      const c1 = self.str.charCodeAt(index.val);
      if (c1 >= 55296 && c1 <= 56319 && (index.val + 1 | 0) < self.end) {
        const c2 = self.str.charCodeAt(index.val + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          index.val = index.val + 2 | 0;
          return $_mb_87(c1, c2);
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function $_mb_40(self, str) {
  self.val = `${self.val}${$_mb_94(str)}`;
}
function $_mb_96(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function $_mb_97(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = $_mb_96(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function $_mb_98(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function $_mb_99(data, start, candidate_end, first, last_offset, last) {
  return $_mb_98(data, start, candidate_end, first, last_offset, last);
}
function $_mb_100(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function $_mb_101(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = $_mb_99(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if ($_mb_100(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return $_mb_97(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function $_mb_102(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = $_mb_4(target.str, target_start, target_start + (target.end - target.start | 0) | 0, $_mb_5(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return $_mb_101(target, pattern);
  }
}
function $_mb_103(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function $_mb_104(data, start, end, code) {
  return (end - start | 0) <= 8 ? $_mb_103(data, start, end, code) : $_mb_4(data, start, end, $_mb_6(code));
}
function $_mb_105(target, start, end, code) {
  const target_start = target.start;
  const found = $_mb_104(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function $_mb_106(self, code) {
  const found = $_mb_105(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function $_mb_107(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return $_mb_54;
    }
    case 1: {
      return $_mb_106(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : $_mb_102(self, str);
    }
  }
}
function $_mb_108(self, f) {
  return new $_mb_3(() => {
    const _bind = _M0MPB4Iter4nextGcE(self);
    if (_bind === -1) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      return f(_x);
    }
  }, self.size_hint);
}
function $_mb_109(self) {
  return String.fromCodePoint(self);
}
function $_mb_110(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return $_mb_108($_mb_95(self), (c) => {
      const _bind = $_mb_109(c);
      return new $_mb_0(_bind, 0, _bind.length);
    });
  }
  const remaining = new $_mb_7(self);
  return $_mb_93(() => {
    const _bind = remaining.val;
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _view = _Some;
      const _bind$2 = $_mb_107(_view, sep);
      if (_bind$2 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$2;
        const _end = _Some$2;
        remaining.val = $_mb_85(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return $_mb_85(_view, 0, _end);
      }
    }
  }, undefined);
}
function $_mb_111(self, sep) {
  return $_mb_110(new $_mb_0(self, 0, self.length), sep);
}
function $_mb_112(len) {
  return new $_mb_8(new Array(len), len);
}
function $_mb_113(self) {
  return self;
}
function $_mb_91(self, logger) {
  logger.method_table.method_0(logger.self, $_mb_9(self));
}
function $_mb_114(self, key) {
  return $_mb_11(self, key);
}
function $_mb_115(self, key) {
  return $_mb_11(self, key);
}
function $_mb_116(self, index) {
  return $_mb_11(self, index);
}
function $_mb_117(self, index) {
  return $_mb_11(self, index);
}
function $_mb_118(self, key, value) {
  $_mb_12(self, key, value);
}
function $_mb_119(self, args) {
  return $_mb_13(self, args);
}
function $_mb_120(self, args) {
  return $_mb_13(self, args);
}
function $_mb_121(self, args) {
  return $_mb_13(self, args);
}
function $_mb_122(self, args) {
  return $_mb_13(self, args);
}
function $_mb_123(self, args) {
  return $_mb_13(self, args);
}
function $_mb_124(self, key, args) {
  return $_mb_14(self, key, args);
}
function $_mb_125(self, key, args) {
  return $_mb_14(self, key, args);
}
function $_mb_126(self, args) {
  return $_mb_15(self, args);
}
function $_mb_127(op, map_ok) {
  const res = new $_mb_20(new $_mb_22($_mb_19()));
  $_mb_18(op, (v) => {
    res.val = new $_mb_22(v);
  }, (e) => {
    res.val = new $_mb_21(new $_mb_23(e));
  });
  const _bind = res.val;
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    const _v = _Ok._0;
    return new $_mb_25(map_ok(_v));
  } else {
    const _Err = _bind;
    const _e = _Err._0;
    return new $_mb_24(_e);
  }
}
function $_mb_128(op, map_ok$46$opt) {
  let map_ok;
  if (map_ok$46$opt === undefined) {
    map_ok = $_mb_113;
  } else {
    const _Some = map_ok$46$opt;
    map_ok = _Some;
  }
  return $_mb_127(op, map_ok);
}
function $_mb_129(self, key, value) {
  $_mb_12(self, key, value);
}
function $_mb_59() {
  return $_mb_17();
}
function $_mb_130(self) {
  const _Error_ = self;
  const _inner = _Error_._0;
  const cause = $_mb_32(_inner);
  return !$_mb_28(cause) ? new $_mb_35(cause) : $_mb_34;
}
function $_mb_89(self, logger) {
  logger.method_table.method_0(logger.self, "@js.Error: ");
  const _Error_ = self;
  const _inner = _Error_._0;
  $_mb_90(logger, _inner);
  const _bind = $_mb_130(self);
  if (_bind.$tag === 1) {
    const _Some = _bind;
    const _cause_inner = _Some._0;
    logger.method_table.method_0(logger.self, "\n  caused by:\n");
    $_mb_90(logger, _cause_inner);
    return;
  } else {
    return;
  }
}
function $_mb_131(target, key) {
  return $_mb_115(target, key);
}
function $_mb_132(v) {
  return !$_mb_27(v) && !$_mb_28(v);
}
function $_mb_65(target, name, args) {
  return $_mb_124(target, name, args);
}
function $_mb_133(target, name, args) {
  $_mb_65(target, name, args);
}
function $_mb_66(name) {
  return $_mb_131($_mb_56, name);
}
function $_mb_83() {
  return $_mb_66("undefined");
}
function $_mb_78(target, key) {
  return $_mb_132(target) ? $_mb_131(target, key) : $_mb_83();
}
function $_mb_134(val, fallback) {
  return $_mb_30(val) ? val : fallback;
}
function $_mb_135(target, key) {
  return $_mb_134($_mb_78(target, key), "");
}
function $_mb_136(name, args) {
  return $_mb_126($_mb_66(name), args);
}
function $_mb_137(op) {
  return $_mb_128(op, undefined);
}
function $_mb_138(err) {
  _L: {
    if (err.$tag === 0) {
      const _Error_ = err;
      const _problem = _Error_._0;
      if ($_mb_132($_mb_78(_problem, "message"))) {
        return $_mb_135(_problem, "message");
      } else {
        break _L;
      }
    } else {
      break _L;
    }
  }
  return $_mb_44(err);
}
function $_mb_62(item) {
  return item;
}
function $_mb_139(item) {
  return item;
}
function $_mb_140(item) {
  return item;
}
function $_mb_74(item) {
  return item;
}
function $_mb_141(item) {
  return item;
}
function $_mb_68(fields) {
  const result = $_mb_16();
  const _bind = fields.len;
  const _bind$2 = fields.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const _foreach_element = _bind$2[_];
      const _key = _foreach_element._0;
      const _value = _foreach_element._1;
      $_mb_129(result, _key, _value);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function $_mb_142(item) {
  return $_mb_123($_mb_66("Boolean"), [item]);
}
function $_mb_70(item) {
  return $_mb_120($_mb_66("String"), [item]);
}
function $_mb_143(item) {
  return $_mb_125($_mb_66("Array"), "isArray", [item]);
}
function $_mb_144(item, limit) {
  if (!$_mb_143(item)) {
    return new $_mb_8([], 0);
  }
  const n = $_mb_114(item, "length");
  const _p$2 = n < limit ? n : limit;
  if (_p$2 <= 0) {
    return new $_mb_8([], 0);
  } else {
    const _p$3 = $_mb_112(_p$2);
    let _tmp = 0;
    while (true) {
      const _p$4 = _tmp;
      if (_p$4 < _p$2) {
        const _p$5 = $_mb_117(item, _p$4);
        _p$3.buf[_p$4] = _p$5;
        _tmp = _p$4 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p$3;
  }
}
function $_mb_145(item) {
  return $_mb_122($_mb_66("Number"), [item]);
}
function $_mb_146(left, right) {
  if ($_mb_29(left) && $_mb_29(right)) {
    return $_mb_145(left) === $_mb_145(right);
  }
  return $_mb_125($_mb_66("Object"), "is", [left, right]);
}
function $_mb_147(left, right) {
  return $_mb_30(left) || $_mb_30(right) ? $_mb_62(`${$_mb_70(left)}${$_mb_70(right)}`) : $_mb_140($_mb_145(left) + $_mb_145(right));
}
function $_mb_148(value) {
  return $_mb_144($_mb_65($_mb_66("Array"), "from", [value]), 2147483647);
}
function $_mb_73(items) {
  return $_mb_62(items);
}
function $_mb_149(items) {
  return $_mb_65($_mb_73(items), "flat", []);
}
function $_mb_81(items) {
  return $_mb_65($_mb_66("Object"), "assign", items);
}
function $_mb_150(source, key) {
  return $_mb_132(source) ? $_mb_115(source, $_mb_70(key)) : $_mb_83();
}
function $_mb_151(target, key, value) {
  $_mb_118(target, key, value);
  return value;
}
function $_mb_152(item, other) {
  return $_mb_142(item) ? item : other();
}
function $_mb_153(item, next) {
  return $_mb_142(item) ? next() : item;
}
function $_mb_80(item, other) {
  return $_mb_28(item) ? other() : item;
}
function $_mb_72(callable, args) {
  return $_mb_119(callable, args);
}
function $_mb_154(value) {
  return $_mb_30(value) ? "string" : $_mb_26(value) ? "boolean" : $_mb_29(value) ? "number" : $_mb_28(value) ? "undefined" : $_mb_31(value) ? "symbol" : !$_mb_27(value) && $_mb_132($_mb_78(value, "call")) ? "function" : "object";
}
function $_mb_155(err) {
  return $_mb_68(new $_mb_1([{ _0: "message", _1: $_mb_62($_mb_138(err)) }], 1));
}
function $_mb_63(text) {
  const empty = $_mb_62(() => $_mb_68(new $_mb_1([{ _0: "revision", _1: $_mb_139(0) }, { _0: "query", _1: $_mb_60 }, { _0: "input", _1: $_mb_62("") }, { _0: "checks", _1: $_mb_62("") }, { _0: "entries", _1: $_mb_73([]) }, { _0: "preview", _1: $_mb_60 }], 6)));
  const canonical = $_mb_62((value) => $_mb_65($_mb_66("JSON"), "stringify", [value, $_mb_62((_key, v_value) => $_mb_142($_mb_153($_mb_153(v_value, () => $_mb_74($_mb_146($_mb_62($_mb_154(v_value)), $_mb_62("object")))), () => $_mb_74(!$_mb_142($_mb_65($_mb_66("Array"), "isArray", [v_value]))))) ? $_mb_65($_mb_66("Object"), "fromEntries", [$_mb_65($_mb_65($_mb_65($_mb_66("Object"), "keys", [v_value]), "sort", []), "map", [$_mb_62((k) => $_mb_73([k, $_mb_150(v_value, k)]))])]) : v_value)]));
  const same_value = $_mb_62((a, b) => $_mb_74($_mb_146($_mb_72(canonical, [a]), $_mb_72(canonical, [b]))));
  const string_value = $_mb_62((v_value) => $_mb_153($_mb_74($_mb_146($_mb_62($_mb_154(v_value)), $_mb_62("string"))), () => $_mb_74(!!$_mb_142($_mb_65(v_value, "trim", [])))));
  const reference = $_mb_62((r) => $_mb_153(r, () => $_mb_65($_mb_73([$_mb_62("record_id"), $_mb_62("record_version"), $_mb_62("record_digest")]), "every", [$_mb_62((k) => $_mb_72(string_value, [$_mb_150(r, k)]))])));
  const condition = $_mb_62((c) => $_mb_153($_mb_153(c, () => $_mb_72(string_value, [$_mb_131(c, "key")])), () => $_mb_72(string_value, [$_mb_131(c, "value")])));
  const label = $_mb_62((v_value) => $_mb_146($_mb_62($_mb_154(v_value)), $_mb_62("string")) ? v_value : $_mb_60);
  const state = new $_mb_36($_mb_72(empty, []));
  let _try_err;
  _L: {
    const _bind = $_mb_137(() => {
      const request = $_mb_65($_mb_66("JSON"), "parse", [text]);
      state.val = $_mb_152($_mb_131(request, "state"), () => $_mb_72(empty, []));
      if ($_mb_142($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_74(!$_mb_142($_mb_65($_mb_66("Number"), "isSafeInteger", [$_mb_131(state.val, "revision")]))), () => $_mb_74($_mb_145($_mb_131(state.val, "revision")) < 0)), () => $_mb_74(!$_mb_142($_mb_65($_mb_66("Array"), "isArray", [$_mb_131(state.val, "entries")])))), () => $_mb_74($_mb_145($_mb_131($_mb_131(state.val, "entries"), "length")) > 4)), () => $_mb_74(!$_mb_146($_mb_62($_mb_154($_mb_131(state.val, "input"))), $_mb_62("string")))), () => $_mb_74(!$_mb_146($_mb_62($_mb_154($_mb_131(state.val, "checks"))), $_mb_62("string")))))) {
        $panic("Comparison draft is unreadable. Clear it and start again.");
      }
      const action = $_mb_152($_mb_131(request, "action"), () => $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("inspect") }], 1)));
      const context = $_mb_131(request, "context");
      if ($_mb_142($_mb_153($_mb_74(!$_mb_146($_mb_131(action, "kind"), $_mb_62("inspect"))), () => $_mb_74(!$_mb_146($_mb_131(action, "expected_revision"), $_mb_131(state.val, "revision")))))) {
        return $_mb_65($_mb_66("JSON"), "stringify", [$_mb_68(new $_mb_1([{ _0: "state", _1: state.val }, { _0: "error", _1: $_mb_62("This comparison changed. Use its current controls.") }], 2))]);
      }
      if ($_mb_142($_mb_153($_mb_74(!$_mb_146($_mb_131(action, "kind"), $_mb_62("inspect"))), () => $_mb_131(request, "pending")))) {
        return $_mb_65($_mb_66("JSON"), "stringify", [$_mb_68(new $_mb_1([{ _0: "state", _1: state.val }, { _0: "error", _1: $_mb_62("Wait for the current lesson request before changing the comparison.") }], 2))]);
      }
      if ($_mb_146($_mb_131(action, "kind"), $_mb_62("clear"))) {
        return $_mb_65($_mb_66("JSON"), "stringify", [$_mb_68(new $_mb_1([{ _0: "state", _1: $_mb_81([$_mb_68(new $_mb_1([], 0)), $_mb_72(empty, []), $_mb_68(new $_mb_1([{ _0: "revision", _1: $_mb_147($_mb_131(state.val, "revision"), $_mb_139(1)) }], 1))]) }, { _0: "available", _1: $_mb_73([]) }, { _0: "current", _1: $_mb_74(false) }, { _0: "preview_current", _1: $_mb_74(false) }], 4))]);
      }
      if ($_mb_146($_mb_131(action, "kind"), $_mb_62("remove"))) {
        return $_mb_65($_mb_66("JSON"), "stringify", [$_mb_68(new $_mb_1([{ _0: "state", _1: $_mb_81([$_mb_68(new $_mb_1([], 0)), state.val, $_mb_68(new $_mb_1([{ _0: "entries", _1: $_mb_65($_mb_131(state.val, "entries"), "filter", [$_mb_62((v_value) => $_mb_74(!$_mb_142($_mb_72(same_value, [$_mb_131($_mb_131(v_value, "lesson"), "reference"), $_mb_131(action, "reference")]))))]) }, { _0: "revision", _1: $_mb_147($_mb_131(state.val, "revision"), $_mb_139(1)) }, { _0: "preview", _1: $_mb_60 }], 3))]) }, { _0: "available", _1: $_mb_73([]) }, { _0: "current", _1: $_mb_74(false) }, { _0: "preview_current", _1: $_mb_74(false) }], 4))]);
      }
      const available = $_mb_73([]);
      if ($_mb_142(context)) {
        const query = $_mb_78(context, "query");
        const retrieval = $_mb_78(context, "retrieval");
        if ($_mb_142($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_74(!$_mb_142(query)), () => $_mb_74(!$_mb_146($_mb_131(query, "contract_version"), $_mb_62("moonbook.outcome-lesson-query.v1")))), () => $_mb_74(!$_mb_142($_mb_72(reference, [$_mb_131(query, "target_task")])))), () => $_mb_74(!$_mb_142($_mb_65($_mb_66("Array"), "isArray", [$_mb_131(query, "conditions")])))), () => $_mb_74(!$_mb_142($_mb_65($_mb_131(query, "conditions"), "every", [condition])))), () => $_mb_74(!$_mb_146($_mb_131($_mb_136("Set", [$_mb_65($_mb_131(query, "conditions"), "map", [$_mb_62((c) => $_mb_131(c, "key"))])]), "size"), $_mb_131($_mb_131(query, "conditions"), "length")))), () => $_mb_74(!$_mb_142(retrieval))), () => $_mb_74(!$_mb_146($_mb_131(retrieval, "contract_version"), $_mb_62("moonbook.outcome-lesson-retrieval.v1")))), () => $_mb_74(!$_mb_142($_mb_72(same_value, [query, $_mb_131(retrieval, "query")])))), () => $_mb_74(!$_mb_146($_mb_131(retrieval, "activation_authorized"), $_mb_74(false)))), () => $_mb_74(!$_mb_146($_mb_131(retrieval, "external_side_effects_applied"), $_mb_74(false)))), () => $_mb_74(!$_mb_142($_mb_65($_mb_66("Array"), "isArray", [$_mb_131(retrieval, "matches")])))))) {
          $panic("Find reviewed lessons again for this exact task and conditions.");
        }
        const _bind$2 = $_mb_148($_mb_131(retrieval, "matches"));
        const _bind$3 = _bind$2.len;
        const _bind$4 = _bind$2.buf;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind$3) {
            const item = _bind$4[_];
            const record = $_mb_131(item, "lesson");
            const review = $_mb_131(item, "review");
            const lesson = $_mb_153($_mb_153(record, () => $_mb_131(record, "payload")), () => $_mb_131($_mb_131(record, "payload"), "outcome_lesson"));
            if ($_mb_142($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_74(!$_mb_142(record)), () => $_mb_74(!$_mb_142(lesson))), () => $_mb_74(!$_mb_142($_mb_65($_mb_73([$_mb_62("outcome_lesson.v1"), $_mb_62("outcome_lesson.v2"), $_mb_62("outcome_lesson.rehearsed.v1")]), "includes", [$_mb_131($_mb_131(record, "payload"), "candidate_schema")])))), () => $_mb_74(!$_mb_142($_mb_72(reference, [$_mb_131(record, "record")])))), () => $_mb_74(!$_mb_142($_mb_72(string_value, [$_mb_131(record, "title")])))), () => $_mb_74(!$_mb_142($_mb_72(string_value, [$_mb_131(lesson, "guidance")])))), () => $_mb_74(!$_mb_142($_mb_72(string_value, [$_mb_131(lesson, "lesson_id")])))), () => $_mb_74(!$_mb_146($_mb_72(label, [$_mb_131(record, "stage")]), $_mb_62("DeliverableAcceptance")))), () => $_mb_74(!$_mb_142(review))), () => $_mb_74(!$_mb_146($_mb_72(label, [$_mb_131(review, "stage")]), $_mb_62("DeliverableAcceptance")))), () => $_mb_74(!$_mb_142($_mb_72(same_value, [$_mb_131(review, "subject"), $_mb_131(record, "record")])))), () => $_mb_74(!$_mb_146($_mb_131(review, "disposition"), $_mb_62("Accept")))), () => $_mb_74(!$_mb_146($_mb_131(review, "requested"), $_mb_62("Accept")))), () => $_mb_74(!$_mb_146($_mb_131(review, "review_complete"), $_mb_74(true)))), () => $_mb_74(!$_mb_146($_mb_72(label, [$_mb_131(review, "reviewer_kind")]), $_mb_62("Human")))), () => $_mb_74(!$_mb_142($_mb_131(review, "reviewer")))), () => $_mb_74(!$_mb_146($_mb_131($_mb_131(review, "reviewer"), "authorized"), $_mb_74(true)))), () => $_mb_74(!$_mb_142($_mb_72(string_value, [$_mb_131($_mb_131(review, "reviewer"), "reviewer_id")])))), () => $_mb_74(!$_mb_146($_mb_131(review, "side_effects_applied"), $_mb_74(false)))), () => $_mb_74(!$_mb_142($_mb_65($_mb_66("Array"), "isArray", [$_mb_131(review, "issues")])))), () => $_mb_131($_mb_131(review, "issues"), "length")), () => $_mb_74(!$_mb_142($_mb_72(reference, [$_mb_131(review, "receipt")])))), () => $_mb_153($_mb_74(!$_mb_146($_mb_131(item, "selection_review"), $_mb_60)), () => $_mb_74(!$_mb_142($_mb_72(reference, [$_mb_131(item, "selection_review")]))))))) {
              $panic("A comparison candidate has no complete named-human acceptance. Reload lessons.");
            }
            if ($_mb_142($_mb_152($_mb_152($_mb_152($_mb_152($_mb_152($_mb_74(!$_mb_142($_mb_65($_mb_66("Array"), "isArray", [$_mb_131(lesson, "applicability")]))), () => $_mb_74(!$_mb_142($_mb_131($_mb_131(lesson, "applicability"), "length")))), () => $_mb_74(!$_mb_142($_mb_65($_mb_66("Array"), "isArray", [$_mb_131(lesson, "invalidation")])))), () => $_mb_74(!$_mb_142($_mb_65($_mb_73($_mb_149([$_mb_141($_mb_65($_mb_66("Array"), "from", [$_mb_131(lesson, "applicability")])), $_mb_141($_mb_65($_mb_66("Array"), "from", [$_mb_131(lesson, "invalidation")]))])), "every", [condition])))), () => $_mb_74(!$_mb_142($_mb_65($_mb_131(lesson, "applicability"), "every", [$_mb_62((c) => $_mb_65($_mb_131(query, "conditions"), "some", [$_mb_62((q) => $_mb_72(same_value, [c, q]))]))])))), () => $_mb_65($_mb_131(lesson, "invalidation"), "some", [$_mb_62((c) => $_mb_65($_mb_131(query, "conditions"), "some", [$_mb_62((q) => $_mb_72(same_value, [c, q]))]))])))) {
              $panic("A comparison candidate is outside this task scope or is invalidated. Reload lessons.");
            }
            if (!$_mb_142($_mb_65($_mb_73([$_mb_131(lesson, "outcome"), $_mb_131(lesson, "assessment"), $_mb_131(lesson, "assessment_review")]), "every", [reference]))) {
              $panic("A comparison candidate has incomplete source references. Reload lessons.");
            }
            const entry = $_mb_68(new $_mb_1([{ _0: "reference", _1: $_mb_131(record, "record") }, { _0: "lesson_id", _1: $_mb_131(lesson, "lesson_id") }, { _0: "title", _1: $_mb_131(record, "title") }, { _0: "guidance", _1: $_mb_131(lesson, "guidance") }, { _0: "applicability", _1: $_mb_131(lesson, "applicability") }, { _0: "invalidation", _1: $_mb_131(lesson, "invalidation") }, { _0: "reviewer", _1: $_mb_131($_mb_131(review, "reviewer"), "reviewer_id") }, { _0: "review", _1: $_mb_131(review, "receipt") }, { _0: "selection_review", _1: $_mb_131(item, "selection_review") }, { _0: "source", _1: $_mb_68(new $_mb_1([{ _0: "outcome", _1: $_mb_131(lesson, "outcome") }, { _0: "assessment", _1: $_mb_131(lesson, "assessment") }, { _0: "assessment_review", _1: $_mb_131(lesson, "assessment_review") }], 3)) }], 10));
            if ($_mb_142($_mb_65(available, "some", [$_mb_62((v_value) => $_mb_72(same_value, [$_mb_131(v_value, "reference"), $_mb_131(entry, "reference")]))]))) {
              $panic("Duplicate exact lesson result. Reload lessons.");
            }
            $_mb_133(available, "push", [entry]);
            _tmp = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      const current = $_mb_153($_mb_153($_mb_74(!!$_mb_142(context)), () => $_mb_72(same_value, [$_mb_131(state.val, "query"), $_mb_131(context, "query")])), () => $_mb_65($_mb_131(state.val, "entries"), "every", [$_mb_62((entry) => $_mb_65(available, "some", [$_mb_62((v_value) => $_mb_72(same_value, [v_value, $_mb_131(entry, "lesson")]))]))]));
      const fingerprint = $_mb_62(() => $_mb_72(canonical, [$_mb_68(new $_mb_1([{ _0: "query", _1: $_mb_131(state.val, "query") }, { _0: "input", _1: $_mb_131(state.val, "input") }, { _0: "checks", _1: $_mb_131(state.val, "checks") }, { _0: "entries", _1: $_mb_131(state.val, "entries") }], 4))]));
      const preview_current = $_mb_153($_mb_153(current, () => $_mb_131(state.val, "preview")), () => $_mb_74($_mb_146($_mb_131($_mb_131(state.val, "preview"), "binding"), $_mb_72(fingerprint, []))));
      const respond = $_mb_62((arg_0) => {
        const extra = $_mb_80(arg_0, () => $_mb_68(new $_mb_1([], 0)));
        const fresh = $_mb_153($_mb_153($_mb_74(!!$_mb_142(context)), () => $_mb_72(same_value, [$_mb_131(state.val, "query"), $_mb_131(context, "query")])), () => $_mb_65($_mb_131(state.val, "entries"), "every", [$_mb_62((entry) => $_mb_65(available, "some", [$_mb_62((v_value) => $_mb_72(same_value, [v_value, $_mb_131(entry, "lesson")]))]))]));
        return $_mb_65($_mb_66("JSON"), "stringify", [$_mb_81([$_mb_68(new $_mb_1([{ _0: "state", _1: state.val }, { _0: "available", _1: available }, { _0: "current", _1: fresh }, { _0: "preview_current", _1: $_mb_74(!!$_mb_142($_mb_153($_mb_153(fresh, () => $_mb_131(state.val, "preview")), () => $_mb_74($_mb_146($_mb_131($_mb_131(state.val, "preview"), "binding"), $_mb_72(fingerprint, [])))))) }], 4)), extra, $_mb_68(new $_mb_1([], 0))])]);
      });
      if ($_mb_146($_mb_131(action, "kind"), $_mb_62("inspect"))) {
        return $_mb_72(respond, []);
      }
      const change = $_mb_62((fields) => {
        state.val = $_mb_81([$_mb_68(new $_mb_1([], 0)), state.val, $_mb_68(new $_mb_1([], 0)), fields, $_mb_68(new $_mb_1([{ _0: "revision", _1: $_mb_147($_mb_131(state.val, "revision"), $_mb_139(1)) }, { _0: "preview", _1: $_mb_60 }], 2))]);
        return $_mb_83();
      });
      if ($_mb_146($_mb_131(action, "kind"), $_mb_62("add"))) {
        const candidate = $_mb_65(available, "find", [$_mb_62((v_value) => $_mb_72(same_value, [$_mb_131(v_value, "reference"), $_mb_131(action, "reference")]))]);
        if (!$_mb_142(candidate)) {
          $panic("Choose an exact reviewed lesson in the current task results.");
        }
        if ($_mb_142($_mb_153($_mb_131($_mb_131(state.val, "entries"), "length"), () => $_mb_74(!$_mb_142(current))))) {
          $panic("The task or reviewed lessons changed. Clear this comparison before choosing fresh versions.");
        }
        if ($_mb_142($_mb_65($_mb_131(state.val, "entries"), "some", [$_mb_62((v_value) => $_mb_72(same_value, [$_mb_131($_mb_131(v_value, "lesson"), "reference"), $_mb_131(action, "reference")]))]))) {
          return $_mb_72(respond, []);
        }
        if ($_mb_146($_mb_131($_mb_131(state.val, "entries"), "length"), $_mb_139(4))) {
          $panic("Compare at most four reviewed approaches at once. Remove one first.");
        }
        $_mb_72(change, [$_mb_68(new $_mb_1([{ _0: "query", _1: $_mb_131(context, "query") }, { _0: "entries", _1: $_mb_73($_mb_149([$_mb_141($_mb_65($_mb_66("Array"), "from", [$_mb_131(state.val, "entries")])), $_mb_73([$_mb_68(new $_mb_1([{ _0: "lesson", _1: candidate }, { _0: "output", _1: $_mb_62("") }], 2))])])) }], 2))]);
        return $_mb_72(respond, []);
      }
      if (!$_mb_142(current)) {
        $panic("This comparison is stale. Find lessons for the current task, then clear and rebuild the shortlist if its versions changed.");
      }
      if ($_mb_146($_mb_131(action, "kind"), $_mb_62("edit"))) {
        if ($_mb_142($_mb_152($_mb_74(!$_mb_146($_mb_62($_mb_154($_mb_131(action, "value"))), $_mb_62("string"))), () => $_mb_74($_mb_145($_mb_131($_mb_131(action, "value"), "length")) > $_mb_145($_mb_146($_mb_131(action, "field"), $_mb_62("checks")) ? $_mb_139(10260) : $_mb_139(16384)))))) {
          $panic("Comparison text exceeds its limit; nothing was truncated.");
        }
        if ($_mb_142($_mb_152($_mb_74($_mb_146($_mb_131(action, "field"), $_mb_62("input"))), () => $_mb_74($_mb_146($_mb_131(action, "field"), $_mb_62("checks")))))) {
          $_mb_72(change, [$_mb_68(new $_mb_1([{ _0: $_mb_70($_mb_131(action, "field")), _1: $_mb_131(action, "value") }], 1))]);
        } else {
          if ($_mb_146($_mb_131(action, "field"), $_mb_62("output"))) {
            if (!$_mb_142($_mb_65($_mb_131(state.val, "entries"), "some", [$_mb_62((v_value) => $_mb_72(same_value, [$_mb_131($_mb_131(v_value, "lesson"), "reference"), $_mb_131(action, "reference")]))]))) {
              $panic("That lesson is no longer in this comparison.");
            }
            $_mb_72(change, [$_mb_68(new $_mb_1([{ _0: "entries", _1: $_mb_65($_mb_131(state.val, "entries"), "map", [$_mb_62((v_value) => $_mb_142($_mb_72(same_value, [$_mb_131($_mb_131(v_value, "lesson"), "reference"), $_mb_131(action, "reference")])) ? $_mb_81([$_mb_68(new $_mb_1([], 0)), v_value, $_mb_68(new $_mb_1([{ _0: "output", _1: $_mb_131(action, "value") }], 1))]) : v_value)]) }], 1))]);
          } else {
            $panic("Unknown comparison field.");
          }
        }
        return $_mb_72(respond, []);
      }
      if ($_mb_146($_mb_131(action, "kind"), $_mb_62("compare"))) {
        if ($_mb_142($_mb_152($_mb_74($_mb_145($_mb_131($_mb_131(state.val, "entries"), "length")) < 2), () => $_mb_74($_mb_145($_mb_131($_mb_131(state.val, "entries"), "length")) > 4)))) {
          $panic("Shortlist two to four reviewed lessons before comparing.");
        }
        if ($_mb_142($_mb_152($_mb_152($_mb_74(!$_mb_142($_mb_72(string_value, [$_mb_131(state.val, "input")]))), () => $_mb_74($_mb_145($_mb_131($_mb_131(state.val, "input"), "length")) > 16384)), () => $_mb_65($_mb_131(state.val, "entries"), "some", [$_mb_62((v_value) => $_mb_152($_mb_74(!$_mb_142($_mb_72(string_value, [$_mb_131(v_value, "output")]))), () => $_mb_74($_mb_145($_mb_131($_mb_131(v_value, "output"), "length")) > 16384)))])))) {
          $panic("Supply one fixed task/example and an output for every shortlisted lesson, at most 16384 characters each.");
        }
        const checks = $_mb_65($_mb_65($_mb_65($_mb_131(state.val, "checks"), "split", [$_mb_62("\n")]), "map", [$_mb_62((v_value) => $_mb_65(v_value, "trim", []))]), "filter", [$_mb_66("Boolean")]);
        if ($_mb_142($_mb_152($_mb_152($_mb_152($_mb_74($_mb_145($_mb_131(checks, "length")) < 1), () => $_mb_74($_mb_145($_mb_131(checks, "length")) > 20)), () => $_mb_65(checks, "some", [$_mb_62((v_value) => $_mb_74($_mb_145($_mb_131(v_value, "length")) > 512))])), () => $_mb_74(!$_mb_146($_mb_131($_mb_136("Set", [checks]), "size"), $_mb_131(checks, "length")))))) {
          $panic("Use 1–20 distinct nonblank literal checks, at most 512 characters each.");
        }
        const rows = $_mb_65(checks, "map", [$_mb_62((text$2) => $_mb_68(new $_mb_1([{ _0: "text", _1: text$2 }, { _0: "passed", _1: $_mb_65($_mb_131(state.val, "entries"), "map", [$_mb_62((v_value) => $_mb_65($_mb_131(v_value, "output"), "includes", [text$2]))]) }], 2)))]);
        const scores = $_mb_65($_mb_131(state.val, "entries"), "map", [$_mb_62((entry, i) => $_mb_68(new $_mb_1([{ _0: "reference", _1: $_mb_131($_mb_131(entry, "lesson"), "reference") }, { _0: "passed", _1: $_mb_131($_mb_65(rows, "filter", [$_mb_62((row) => $_mb_150($_mb_131(row, "passed"), i))]), "length") }, { _0: "total", _1: $_mb_131(checks, "length") }], 3)))]);
        const all_pass = $_mb_131($_mb_65(scores, "filter", [$_mb_62((v_value) => $_mb_74($_mb_146($_mb_131(v_value, "passed"), $_mb_131(v_value, "total"))))]), "length");
        state.val = $_mb_81([$_mb_68(new $_mb_1([], 0)), state.val, $_mb_68(new $_mb_1([{ _0: "revision", _1: $_mb_147($_mb_131(state.val, "revision"), $_mb_139(1)) }, { _0: "preview", _1: $_mb_68(new $_mb_1([{ _0: "binding", _1: $_mb_72(fingerprint, []) }, { _0: "rows", _1: rows }, { _0: "scores", _1: scores }, { _0: "all_pass_count", _1: all_pass }, { _0: "evaluation_kind", _1: $_mb_62("operator_supplied_comparative_reuse") }, { _0: "model_executed", _1: $_mb_74(false) }, { _0: "activation_authorized", _1: $_mb_74(false) }], 7)) }], 2))]);
        return $_mb_65($_mb_66("JSON"), "stringify", [$_mb_68(new $_mb_1([{ _0: "state", _1: state.val }, { _0: "available", _1: available }, { _0: "current", _1: $_mb_74(true) }, { _0: "preview_current", _1: $_mb_74(true) }], 4))]);
      }
      if ($_mb_146($_mb_131(action, "kind"), $_mb_62("use"))) {
        if (!$_mb_142(preview_current)) {
          $panic("Compare these exact outputs and checks again before choosing.");
        }
        const score = $_mb_65($_mb_131($_mb_131(state.val, "preview"), "scores"), "find", [$_mb_62((v_value) => $_mb_72(same_value, [$_mb_131(v_value, "reference"), $_mb_131(action, "reference")]))]);
        const selected = $_mb_65($_mb_131(state.val, "entries"), "find", [$_mb_62((v_value) => $_mb_72(same_value, [$_mb_131($_mb_131(v_value, "lesson"), "reference"), $_mb_131(action, "reference")]))]);
        const checks = $_mb_65($_mb_65($_mb_65($_mb_131(state.val, "checks"), "split", [$_mb_62("\n")]), "map", [$_mb_62((v_value) => $_mb_65(v_value, "trim", []))]), "filter", [$_mb_66("Boolean")]);
        if ($_mb_142($_mb_152($_mb_152($_mb_152($_mb_152($_mb_74(!$_mb_142(score)), () => $_mb_74(!$_mb_146($_mb_131(score, "passed"), $_mb_131(score, "total")))), () => $_mb_74(!$_mb_142(selected))), () => $_mb_74(!$_mb_142($_mb_131(checks, "length")))), () => $_mb_74(!$_mb_142($_mb_65(checks, "every", [$_mb_62((text$2) => $_mb_65($_mb_131(selected, "output"), "includes", [text$2]))])))))) {
          $panic("This supplied output does not pass every check. Revise it and compare again, or leave the comparison to reconsider the task.");
        }
        return $_mb_72(respond, [$_mb_68(new $_mb_1([{ _0: "selection", _1: $_mb_131(action, "reference") }], 1))]);
      }
      return $panic("Unknown comparison action.");
    });
    if (_bind.$tag === 1) {
      const _ok = _bind;
      return _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
  }
  const error = $_mb_155(_try_err);
  return $_mb_65($_mb_66("JSON"), "stringify", [$_mb_68(new $_mb_1([{ _0: "state", _1: state.val }, { _0: "available", _1: $_mb_73([]) }, { _0: "current", _1: $_mb_74(false) }, { _0: "preview_current", _1: $_mb_74(false) }, { _0: "error", _1: $_mb_72($_mb_66("String"), [$_mb_152($_mb_131(error, "message"), () => error)]) }], 5))]);
}
function $_mb_156(_tmp) {
  return createRequire$768(_tmp);
}
function $_mb_157(item, path) {
  let node = item;
  const _it = $_mb_111(path, $_mb_55);
  while (true) {
    const _bind = $_mb_92(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _key = _Some;
      node = $_mb_131(node, $_mb_94(_key));
      continue;
    }
  }
  return node;
}
function $_mb_58(path) {
  const load = $_mb_156($_mb_116($_mb_157($_mb_66("process"), "argv"), 1));
  return $_mb_121(load, [path]);
}
function $_mb_158(arg_0) {
  const outputs = $_mb_80(arg_0, () => $_mb_73([$_mb_62("Source: A"), $_mb_62("Source: B. Counterexample: retained.")]));
  let s = $_mb_72($_mb_77, []);
  const _bind = $_mb_148($_mb_73([$_mb_62("a"), $_mb_62("b")]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const id = _bind$3[_];
      s = $_mb_72($_mb_82, [s, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("add") }, { _0: "reference", _1: $_mb_72($_mb_69, [id]) }], 2))]);
      s;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  s = $_mb_72($_mb_82, [s, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("edit") }, { _0: "field", _1: $_mb_62("input") }, { _0: "value", _1: $_mb_62("Compare this fresh task, same input for both.") }], 3))]);
  s;
  s = $_mb_72($_mb_82, [s, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("edit") }, { _0: "field", _1: $_mb_62("checks") }, { _0: "value", _1: $_mb_62(" Source: \nCounterexample: retained.\n") }], 3))]);
  s;
  const _bind$4 = $_mb_148($_mb_65($_mb_73([$_mb_62("a"), $_mb_62("b")]), "entries", []));
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const element_2577 = _bind$6[_];
      const i = $_mb_78(element_2577, "0");
      const id = $_mb_78(element_2577, "1");
      s = $_mb_72($_mb_82, [s, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("edit") }, { _0: "field", _1: $_mb_62("output") }, { _0: "reference", _1: $_mb_72($_mb_69, [id]) }, { _0: "value", _1: $_mb_150(outputs, i) }], 4))]);
      s;
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return s;
}
function $_mb_159() {
  const input = $_mb_158($_mb_83());
  const before = $_mb_65($_mb_66("JSON"), "stringify", [input]);
  const result = $_mb_72($_mb_79, [input, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("compare") }], 1))]);
  $_mb_65($_mb_57, "equal", [$_mb_78(result, "error"), $_mb_83()]);
  $_mb_65($_mb_57, "equal", [$_mb_78(result, "preview_current"), $_mb_74(true)]);
  $_mb_65($_mb_57, "deepEqual", [$_mb_78($_mb_78($_mb_78(result, "state"), "preview"), "rows"), $_mb_73([$_mb_68(new $_mb_1([{ _0: "text", _1: $_mb_62("Source:") }, { _0: "passed", _1: $_mb_73([$_mb_74(true), $_mb_74(true)]) }], 2)), $_mb_68(new $_mb_1([{ _0: "text", _1: $_mb_62("Counterexample: retained.") }, { _0: "passed", _1: $_mb_73([$_mb_74(false), $_mb_74(true)]) }], 2))])]);
  $_mb_65($_mb_57, "deepEqual", [$_mb_78($_mb_78($_mb_78(result, "state"), "preview"), "scores"), $_mb_73([$_mb_68(new $_mb_1([{ _0: "reference", _1: $_mb_72($_mb_69, [$_mb_62("a")]) }, { _0: "passed", _1: $_mb_139(1) }, { _0: "total", _1: $_mb_139(2) }], 3)), $_mb_68(new $_mb_1([{ _0: "reference", _1: $_mb_72($_mb_69, [$_mb_62("b")]) }, { _0: "passed", _1: $_mb_139(2) }, { _0: "total", _1: $_mb_139(2) }], 3))])]);
  $_mb_65($_mb_57, "equal", [$_mb_78($_mb_78($_mb_78(result, "state"), "preview"), "all_pass_count"), $_mb_139(1)]);
  $_mb_65($_mb_57, "equal", [$_mb_78($_mb_78($_mb_78(result, "state"), "preview"), "model_executed"), $_mb_74(false)]);
  $_mb_65($_mb_57, "equal", [$_mb_78($_mb_78($_mb_78(result, "state"), "preview"), "activation_authorized"), $_mb_74(false)]);
  $_mb_65($_mb_57, "equal", [$_mb_78(result, "selection"), $_mb_83()]);
  $_mb_65($_mb_57, "equal", [$_mb_65($_mb_66("JSON"), "stringify", [input]), before]);
  return $_mb_83();
}
function $_mb_160() {
  const state = $_mb_72($_mb_82, [$_mb_158($_mb_83()), $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("compare") }], 1))]);
  $_mb_65($_mb_57, "match", [$_mb_78($_mb_72($_mb_79, [state, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("use") }, { _0: "reference", _1: $_mb_72($_mb_69, [$_mb_62("a")]) }], 2))]), "error"), $_mb_136("RegExp", [$_mb_62("does not pass"), $_mb_62("")])]);
  const result = $_mb_72($_mb_79, [state, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("use") }, { _0: "reference", _1: $_mb_72($_mb_69, [$_mb_62("b")]) }], 2))]);
  $_mb_65($_mb_57, "deepEqual", [$_mb_78(result, "selection"), $_mb_72($_mb_69, [$_mb_62("b")])]);
  $_mb_65($_mb_57, "deepEqual", [$_mb_78(result, "state"), state]);
  $_mb_65($_mb_57, "equal", [$_mb_78($_mb_78(result, "selection"), "guidance"), $_mb_83()]);
  $_mb_65($_mb_57, "equal", [$_mb_78($_mb_78(result, "selection"), "output"), $_mb_83()]);
  return $_mb_83();
}
function $_mb_161() {
  const same_value = $_mb_62("Source: B. Counterexample: retained.");
  const tied = $_mb_72($_mb_82, [$_mb_158($_mb_73([same_value, same_value])), $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("compare") }], 1))]);
  $_mb_65($_mb_57, "equal", [$_mb_78($_mb_78(tied, "preview"), "all_pass_count"), $_mb_139(2)]);
  const _bind = $_mb_148($_mb_73([$_mb_62("a"), $_mb_62("b")]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const id = _bind$3[_];
      $_mb_65($_mb_57, "deepEqual", [$_mb_78($_mb_72($_mb_79, [tied, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("use") }, { _0: "reference", _1: $_mb_72($_mb_69, [id]) }], 2))]), "selection"), $_mb_72($_mb_69, [id])]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const failed = $_mb_72($_mb_82, [$_mb_158($_mb_73([$_mb_62("Source: A"), $_mb_62("Source: B")])), $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("compare") }], 1))]);
  $_mb_65($_mb_57, "equal", [$_mb_78($_mb_78(failed, "preview"), "all_pass_count"), $_mb_139(0)]);
  $_mb_65($_mb_57, "equal", [$_mb_78($_mb_72($_mb_79, [failed, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("use") }, { _0: "reference", _1: $_mb_72($_mb_69, [$_mb_62("b")]) }], 2))]), "selection"), $_mb_83()]);
  return $_mb_83();
}
function $_mb_162() {
  let state = $_mb_158($_mb_83());
  $_mb_65($_mb_57, "deepEqual", [$_mb_72($_mb_82, [state, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("add") }, { _0: "reference", _1: $_mb_72($_mb_69, [$_mb_62("a")]) }], 2))]), state]);
  const _bind = $_mb_148($_mb_73([$_mb_62("c"), $_mb_62("d")]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const id = _bind$3[_];
      state = $_mb_72($_mb_82, [state, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("add") }, { _0: "reference", _1: $_mb_72($_mb_69, [id]) }], 2))]);
      state;
      state = $_mb_72($_mb_82, [state, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("edit") }, { _0: "field", _1: $_mb_62("output") }, { _0: "reference", _1: $_mb_72($_mb_69, [id]) }, { _0: "value", _1: $_mb_62("Source: retained. Counterexample: retained.") }], 4))]);
      state;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  $_mb_65($_mb_57, "match", [$_mb_78($_mb_72($_mb_79, [state, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("add") }, { _0: "reference", _1: $_mb_72($_mb_69, [$_mb_62("e")]) }], 2))]), "error"), $_mb_136("RegExp", [$_mb_62("at most four"), $_mb_62("")])]);
  state = $_mb_72($_mb_82, [state, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("compare") }], 1))]);
  state;
  $_mb_65($_mb_57, "equal", [$_mb_78($_mb_78($_mb_150($_mb_78($_mb_78(state, "preview"), "rows"), $_mb_139(0)), "passed"), "length"), $_mb_139(4)]);
  $_mb_65($_mb_57, "equal", [$_mb_78($_mb_78(state, "preview"), "all_pass_count"), $_mb_139(3)]);
  return $_mb_83();
}
function $_mb_163() {
  const state = $_mb_72($_mb_82, [$_mb_158($_mb_83()), $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("compare") }], 1))]);
  const _bind = $_mb_148($_mb_73([$_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("add") }, { _0: "reference", _1: $_mb_72($_mb_69, [$_mb_62("c")]) }], 2)), $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("remove") }, { _0: "reference", _1: $_mb_72($_mb_69, [$_mb_62("a")]) }], 2)), $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("edit") }, { _0: "field", _1: $_mb_62("input") }, { _0: "value", _1: $_mb_62("changed") }], 3)), $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("edit") }, { _0: "field", _1: $_mb_62("checks") }, { _0: "value", _1: $_mb_62("Source:") }], 3)), $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("edit") }, { _0: "field", _1: $_mb_62("output") }, { _0: "reference", _1: $_mb_72($_mb_69, [$_mb_62("b")]) }, { _0: "value", _1: $_mb_62("changed") }], 4))]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const action = _bind$3[_];
      const edited = $_mb_72($_mb_82, [state, action]);
      $_mb_65($_mb_57, "equal", [$_mb_78(edited, "preview"), $_mb_60]);
      $_mb_65($_mb_57, "equal", [$_mb_78($_mb_72($_mb_79, [edited, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("use") }, { _0: "reference", _1: $_mb_72($_mb_69, [$_mb_62("b")]) }], 2))]), "selection"), $_mb_83()]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_83();
}
function $_mb_164() {
  const state = $_mb_72($_mb_82, [$_mb_158($_mb_83()), $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("compare") }], 1))]);
  const changes = $_mb_73([$_mb_62((c) => {
    $_mb_151($_mb_78($_mb_78(c, "query"), "target_task"), "record_digest", $_mb_62("changed"));
    $_mb_151($_mb_78(c, "retrieval"), "query", $_mb_72($_mb_64, [$_mb_78(c, "query")]));
    return $_mb_83();
  }), $_mb_62((c) => {
    $_mb_65($_mb_78($_mb_78(c, "query"), "conditions"), "push", [$_mb_68(new $_mb_1([{ _0: "key", _1: $_mb_62("new") }, { _0: "value", _1: $_mb_62("scope") }], 2))]);
    $_mb_151($_mb_78(c, "retrieval"), "query", $_mb_72($_mb_64, [$_mb_78(c, "query")]));
    return $_mb_83();
  }), $_mb_62((c) => {
    $_mb_151($_mb_78($_mb_78($_mb_78($_mb_150($_mb_78($_mb_78(c, "retrieval"), "matches"), $_mb_139(1)), "lesson"), "payload"), "outcome_lesson"), "guidance", $_mb_62("changed"));
    return $_mb_83();
  }), $_mb_62((c) => {
    $_mb_151($_mb_78($_mb_150($_mb_78($_mb_78(c, "retrieval"), "matches"), $_mb_139(1)), "review"), "receipt", $_mb_72($_mb_69, [$_mb_62("new-review")]));
    return $_mb_83();
  }), $_mb_62((c) => {
    $_mb_151($_mb_150($_mb_78($_mb_78(c, "retrieval"), "matches"), $_mb_139(1)), "selection_review", $_mb_72($_mb_69, [$_mb_62("new-head")]));
    return $_mb_83();
  }), $_mb_62((c) => {
    $_mb_65($_mb_78($_mb_78(c, "retrieval"), "matches"), "splice", [$_mb_139(1), $_mb_139(1)]);
    return $_mb_83();
  })]);
  const _bind = $_mb_148(changes);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const alter = _bind$3[_];
      const ctx = $_mb_72($_mb_75, []);
      $_mb_72(alter, [ctx]);
      const result = $_mb_72($_mb_79, [state, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("use") }, { _0: "reference", _1: $_mb_72($_mb_69, [$_mb_62("b")]) }], 2)), ctx]);
      $_mb_65($_mb_57, "equal", [$_mb_78(result, "selection"), $_mb_83()]);
      $_mb_65($_mb_57, "deepEqual", [$_mb_78(result, "state"), state]);
      $_mb_65($_mb_57, "equal", [$_mb_78($_mb_72($_mb_79, [state, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("inspect") }], 1)), ctx]), "preview_current"), $_mb_74(false)]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_83();
}
function $_mb_165() {
  const state = $_mb_72($_mb_77, []);
  const _bind = $_mb_148($_mb_73([$_mb_62((c) => {
    $_mb_151($_mb_78(c, "retrieval"), "activation_authorized", $_mb_74(true));
    return $_mb_83();
  }), $_mb_62((c) => {
    $_mb_151($_mb_78(c, "retrieval"), "external_side_effects_applied", $_mb_74(true));
    return $_mb_83();
  }), $_mb_62((c) => {
    $_mb_151($_mb_78($_mb_78(c, "retrieval"), "query"), "target_task", $_mb_72($_mb_69, [$_mb_62("other")]));
    return $_mb_83();
  }), $_mb_62((c) => {
    $_mb_65($_mb_78($_mb_78(c, "retrieval"), "matches"), "push", [$_mb_72($_mb_64, [$_mb_150($_mb_78($_mb_78(c, "retrieval"), "matches"), $_mb_139(0))])]);
    return $_mb_83();
  }), $_mb_62((c) => {
    $_mb_65($_mb_78($_mb_78(c, "query"), "conditions"), "push", [$_mb_67]);
    $_mb_151($_mb_78(c, "retrieval"), "query", $_mb_72($_mb_64, [$_mb_78(c, "query")]));
    return $_mb_83();
  })]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const alter = _bind$3[_];
      const ctx = $_mb_72($_mb_75, []);
      $_mb_72(alter, [ctx]);
      $_mb_65($_mb_57, "ok", [$_mb_78($_mb_72($_mb_79, [state, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("add") }, { _0: "reference", _1: $_mb_72($_mb_69, [$_mb_62("a")]) }], 2)), ctx]), "error")]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  $_mb_65($_mb_57, "ok", [$_mb_78($_mb_72($_mb_79, [state, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("add") }, { _0: "reference", _1: $_mb_72($_mb_69, [$_mb_62("a")]) }], 2)), $_mb_60]), "error")]);
  $_mb_65($_mb_57, "ok", [$_mb_78($_mb_72($_mb_79, [state, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("add") }, { _0: "reference", _1: $_mb_72($_mb_69, [$_mb_62("not-returned")]) }], 2))]), "error")]);
  return $_mb_83();
}
function $_mb_166() {
  const _bind = $_mb_148($_mb_73([$_mb_62((r) => $_mb_151($_mb_78($_mb_78(r, "lesson"), "payload"), "candidate_schema", $_mb_62("ordinary-artifact"))), $_mb_62((r) => $_mb_151(r, "review", $_mb_60)), $_mb_62((r) => $_mb_151($_mb_78(r, "review"), "disposition", $_mb_62("Reject"))), $_mb_62((r) => $_mb_151($_mb_78(r, "review"), "review_complete", $_mb_74(false))), $_mb_62((r) => $_mb_151($_mb_78(r, "review"), "review_complete", $_mb_62("true"))), $_mb_62((r) => $_mb_151($_mb_78(r, "review"), "requested", $_mb_62("Reject"))), $_mb_62((r) => $_mb_151($_mb_78(r, "review"), "reviewer_kind", $_mb_62("Agent"))), $_mb_62((r) => $_mb_151($_mb_78($_mb_78(r, "review"), "reviewer"), "authorized", $_mb_74(false))), $_mb_62((r) => $_mb_151($_mb_78(r, "review"), "subject", $_mb_72($_mb_69, [$_mb_62("other")]))), $_mb_62((r) => $_mb_151($_mb_78(r, "review"), "issues", $_mb_73([$_mb_62("unresolved")]))), $_mb_62((r) => $_mb_151($_mb_78(r, "review"), "side_effects_applied", $_mb_74(true))), $_mb_62((r) => $_mb_151($_mb_78(r, "review"), "receipt", $_mb_60)), $_mb_62((r) => $_mb_151($_mb_78($_mb_78($_mb_78(r, "lesson"), "payload"), "outcome_lesson"), "outcome", $_mb_60))]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const change = _bind$3[_];
      const ctx = $_mb_72($_mb_75, []);
      $_mb_72(change, [$_mb_150($_mb_78($_mb_78(ctx, "retrieval"), "matches"), $_mb_139(0))]);
      const result = $_mb_72($_mb_79, [$_mb_72($_mb_77, []), $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("add") }, { _0: "reference", _1: $_mb_72($_mb_69, [$_mb_62("a")]) }], 2)), ctx]);
      $_mb_65($_mb_57, "ok", [$_mb_78(result, "error")]);
      $_mb_65($_mb_57, "equal", [$_mb_78($_mb_78($_mb_78(result, "state"), "entries"), "length"), $_mb_139(0)]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_83();
}
function $_mb_167() {
  const _bind = $_mb_148($_mb_73([$_mb_62((c) => {
    $_mb_151($_mb_78($_mb_78($_mb_78($_mb_150($_mb_78($_mb_78(c, "retrieval"), "matches"), $_mb_139(0)), "lesson"), "payload"), "outcome_lesson"), "applicability", $_mb_73([$_mb_68(new $_mb_1([{ _0: "key", _1: $_mb_62("customer_id") }, { _0: "value", _1: $_mb_62("other") }], 2))]));
    return $_mb_83();
  }), $_mb_62((c) => {
    $_mb_65($_mb_78($_mb_78(c, "query"), "conditions"), "push", [$_mb_68(new $_mb_1([{ _0: "key", _1: $_mb_62("evidence_state") }, { _0: "value", _1: $_mb_62("superseded") }], 2))]);
    $_mb_151($_mb_78(c, "retrieval"), "query", $_mb_72($_mb_64, [$_mb_78(c, "query")]));
    return $_mb_83();
  })]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const alter = _bind$3[_];
      const ctx = $_mb_72($_mb_75, []);
      $_mb_72(alter, [ctx]);
      $_mb_65($_mb_57, "match", [$_mb_78($_mb_72($_mb_79, [$_mb_72($_mb_77, []), $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("add") }, { _0: "reference", _1: $_mb_72($_mb_69, [$_mb_62("a")]) }], 2)), ctx]), "error"), $_mb_136("RegExp", [$_mb_62("outside this task scope"), $_mb_62("")])]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_83();
}
function $_mb_168() {
  const original = $_mb_158($_mb_83());
  const stale = $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("clear") }, { _0: "expected_revision", _1: $_mb_78(original, "revision") }], 2));
  const newer = $_mb_72($_mb_82, [original, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("edit") }, { _0: "field", _1: $_mb_62("input") }, { _0: "value", _1: $_mb_62("newer") }], 3))]);
  $_mb_65($_mb_57, "deepEqual", [$_mb_78($_mb_72($_mb_79, [newer, stale]), "state"), newer]);
  $_mb_65($_mb_57, "match", [$_mb_78($_mb_72($_mb_79, [newer, stale]), "error"), $_mb_136("RegExp", [$_mb_62("changed"), $_mb_62("")])]);
  const compared = $_mb_72($_mb_82, [newer, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("compare") }], 1))]);
  $_mb_65($_mb_57, "equal", [$_mb_78($_mb_72($_mb_79, [compared, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("use") }, { _0: "reference", _1: $_mb_72($_mb_69, [$_mb_62("b")]) }, { _0: "expected_revision", _1: $_mb_78(newer, "revision") }], 3))]), "selection"), $_mb_83()]);
  return $_mb_83();
}
function $_mb_169() {
  const state = $_mb_72($_mb_82, [$_mb_158($_mb_83()), $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("compare") }], 1))]);
  const _bind = $_mb_148($_mb_73([$_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("clear") }], 1)), $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("remove") }, { _0: "reference", _1: $_mb_72($_mb_69, [$_mb_62("a")]) }], 2)), $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("compare") }], 1)), $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("use") }, { _0: "reference", _1: $_mb_72($_mb_69, [$_mb_62("b")]) }], 2)), $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("edit") }, { _0: "field", _1: $_mb_62("input") }, { _0: "value", _1: $_mb_62("new") }], 3))]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const action = _bind$3[_];
      const result = $_mb_72($_mb_79, [state, action, $_mb_72($_mb_75, []), $_mb_68(new $_mb_1([{ _0: "pending", _1: $_mb_74(true) }], 1))]);
      $_mb_65($_mb_57, "deepEqual", [$_mb_78(result, "state"), state]);
      $_mb_65($_mb_57, "equal", [$_mb_78(result, "selection"), $_mb_83()]);
      $_mb_65($_mb_57, "match", [$_mb_78(result, "error"), $_mb_136("RegExp", [$_mb_62("Wait"), $_mb_62("")])]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_83();
}
function $_mb_170() {
  const state = $_mb_72($_mb_82, [$_mb_158($_mb_83()), $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("compare") }], 1))]);
  const _bind = $_mb_148($_mb_73([$_mb_60, $_mb_68(new $_mb_1([{ _0: "bad", _1: $_mb_74(true) }], 1))]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const ctx = _bind$3[_];
      const cleared = $_mb_72($_mb_82, [state, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("clear") }], 1)), ctx]);
      $_mb_65($_mb_57, "equal", [$_mb_78($_mb_78(cleared, "entries"), "length"), $_mb_139(0)]);
      $_mb_65($_mb_57, "equal", [$_mb_78(cleared, "input"), $_mb_62("")]);
      $_mb_65($_mb_57, "equal", [$_mb_78(cleared, "preview"), $_mb_60]);
      $_mb_65($_mb_57, "equal", [$_mb_78($_mb_78($_mb_72($_mb_82, [state, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("remove") }, { _0: "reference", _1: $_mb_72($_mb_69, [$_mb_62("a")]) }], 2)), ctx]), "entries"), "length"), $_mb_139(1)]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_83();
}
function $_mb_171() {
  const _bind = $_mb_148($_mb_73([$_mb_62(""), $_mb_62("  \n"), $_mb_62("Source:\nSource:"), $_mb_65($_mb_65($_mb_66("Array"), "from", [$_mb_68(new $_mb_1([{ _0: "length", _1: $_mb_139(21) }], 1)), $_mb_62((__value, i) => $_mb_72($_mb_66("String"), [i]))]), "join", [$_mb_62("\n")]), $_mb_65($_mb_62("x"), "repeat", [$_mb_139(513)])]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const checks = _bind$3[_];
      const draft = $_mb_72($_mb_82, [$_mb_158($_mb_83()), $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("edit") }, { _0: "field", _1: $_mb_62("checks") }, { _0: "value", _1: checks }], 3))]);
      $_mb_65($_mb_57, "match", [$_mb_78($_mb_72($_mb_79, [draft, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("compare") }], 1))]), "error"), $_mb_136("RegExp", [$_mb_62("1–20"), $_mb_62("")])]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = $_mb_148($_mb_73([$_mb_62("input"), $_mb_62("output")]));
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const field = _bind$6[_];
      const draft = $_mb_72($_mb_82, [$_mb_158($_mb_83()), $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("edit") }, { _0: "field", _1: field }, { _0: "reference", _1: $_mb_72($_mb_69, [$_mb_62("a")]) }, { _0: "value", _1: $_mb_62(" ") }], 4))]);
      const result = $_mb_72($_mb_79, [draft, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("compare") }], 1))]);
      $_mb_65($_mb_57, "match", [$_mb_78(result, "error"), $_mb_136("RegExp", [$_mb_62("Supply one fixed"), $_mb_62("")])]);
      $_mb_65($_mb_57, "deepEqual", [$_mb_78(result, "state"), draft]);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const one = $_mb_72($_mb_82, [$_mb_158($_mb_83()), $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("remove") }, { _0: "reference", _1: $_mb_72($_mb_69, [$_mb_62("a")]) }], 2))]);
  $_mb_65($_mb_57, "match", [$_mb_78($_mb_72($_mb_79, [one, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("compare") }], 1))]), "error"), $_mb_136("RegExp", [$_mb_62("two to four"), $_mb_62("")])]);
  return $_mb_83();
}
function $_mb_172() {
  let state = $_mb_158($_mb_83());
  state = $_mb_72($_mb_82, [state, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("edit") }, { _0: "field", _1: $_mb_62("input") }, { _0: "value", _1: $_mb_65($_mb_62("x"), "repeat", [$_mb_139(16384)]) }], 3))]);
  state;
  $_mb_65($_mb_57, "equal", [$_mb_78($_mb_78(state, "input"), "length"), $_mb_139(16384)]);
  const too_long = $_mb_72($_mb_79, [state, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("edit") }, { _0: "field", _1: $_mb_62("input") }, { _0: "value", _1: $_mb_65($_mb_62("x"), "repeat", [$_mb_139(16385)]) }], 3))]);
  $_mb_65($_mb_57, "match", [$_mb_78(too_long, "error"), $_mb_136("RegExp", [$_mb_62("nothing was truncated"), $_mb_62("")])]);
  $_mb_65($_mb_57, "deepEqual", [$_mb_78(too_long, "state"), state]);
  return $_mb_83();
}
function $_mb_173() {
  let state = $_mb_158($_mb_73([$_mb_62("東京 😀 <script>bad()</script>"), $_mb_62("東京 😀 <SCRIPT>bad()</SCRIPT>")]));
  state = $_mb_72($_mb_82, [state, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("edit") }, { _0: "field", _1: $_mb_62("checks") }, { _0: "value", _1: $_mb_62("東京 😀\n<script>bad()</script>") }], 3))]);
  state;
  state = $_mb_72($_mb_82, [state, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("compare") }], 1))]);
  state;
  $_mb_65($_mb_57, "deepEqual", [$_mb_78($_mb_150($_mb_78($_mb_78(state, "preview"), "rows"), $_mb_139(1)), "passed"), $_mb_73([$_mb_74(true), $_mb_74(false)])]);
  $_mb_65($_mb_57, "equal", [$_mb_78($_mb_78(state, "preview"), "model_executed"), $_mb_74(false)]);
  return $_mb_83();
}
function $_mb_174() {
  const state = $_mb_72($_mb_82, [$_mb_158($_mb_83()), $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("compare") }], 1))]);
  $_mb_151($_mb_150($_mb_78($_mb_78(state, "preview"), "scores"), $_mb_139(0)), "passed", $_mb_139(2));
  $_mb_65($_mb_57, "equal", [$_mb_78($_mb_72($_mb_79, [state, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("use") }, { _0: "reference", _1: $_mb_72($_mb_69, [$_mb_62("a")]) }], 2))]), "selection"), $_mb_83()]);
  return $_mb_83();
}
function $_mb_175() {
  const state = $_mb_72($_mb_82, [$_mb_158($_mb_83()), $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("compare") }], 1))]);
  const ctx = $_mb_72($_mb_75, []);
  $_mb_151($_mb_78(ctx, "query"), "target_task", $_mb_68(new $_mb_1([{ _0: "record_digest", _1: $_mb_62("sha256:task") }, { _0: "record_version", _1: $_mb_62("1") }, { _0: "record_id", _1: $_mb_62("task") }], 3)));
  $_mb_65($_mb_57, "equal", [$_mb_78($_mb_72($_mb_79, [state, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("inspect") }], 1)), ctx]), "preview_current"), $_mb_74(true)]);
  $_mb_65($_mb_57, "deepEqual", [$_mb_78($_mb_72($_mb_79, [state, $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_62("use") }, { _0: "reference", _1: $_mb_72($_mb_69, [$_mb_62("b")]) }], 2)), ctx]), "selection"), $_mb_72($_mb_69, [$_mb_62("b")])]);
  return $_mb_83();
}
function $_mb_176() {
  $_mb_65($_mb_57, "ok", [$_mb_78($_mb_65($_mb_66("JSON"), "parse", [$_mb_72($_mb_61, [$_mb_62("{")])]), "error")]);
  $_mb_65($_mb_57, "ok", [$_mb_78($_mb_65($_mb_66("JSON"), "parse", [$_mb_72($_mb_61, [$_mb_62("null")])]), "error")]);
  return $_mb_83();
}
(() => {
  $_mb_72($_mb_84, [$_mb_62("two accepted approaches compare exact shared checks without selecting a winner"), $_mb_62($_mb_159)]);
  $_mb_72($_mb_84, [$_mb_62("explicit choice returns only exact selected reference; failing output cannot be chosen"), $_mb_62($_mb_160)]);
  $_mb_72($_mb_84, [$_mb_62("ties remain explicit choices; equal failure is not a winner"), $_mb_62($_mb_161)]);
  $_mb_72($_mb_84, [$_mb_62("all four candidates are compared; duplicate addition is idempotent and a fifth is rejected"), $_mb_62($_mb_162)]);
  $_mb_72($_mb_84, [$_mb_62("shortlist, input, check and output edits invalidate the exact preview"), $_mb_62($_mb_163)]);
  $_mb_72($_mb_84, [$_mb_62("changed exact task, conditions, guidance, review or current-selection reference blocks reuse and preserves outputs"), $_mb_62($_mb_164)]);
  $_mb_72($_mb_84, [$_mb_62("missing or untrusted retrieval cannot seed a shortlist"), $_mb_62($_mb_165)]);
  $_mb_72($_mb_84, [$_mb_62("incomplete, rejected, automated, unauthorized and wrong-subject reviews never enter comparison"), $_mb_62($_mb_166)]);
  $_mb_72($_mb_84, [$_mb_62("scope and invalidation conditions are rechecked without topic broadening"), $_mb_62($_mb_167)]);
  $_mb_72($_mb_84, [$_mb_62("repeat or stale rendered callbacks cannot remove, compare, clear or choose newer work"), $_mb_62($_mb_168)]);
  $_mb_72($_mb_84, [$_mb_62("pending host request blocks edits and duplicate use, clear, remove and compare"), $_mb_62($_mb_169)]);
  $_mb_72($_mb_84, [$_mb_62("clear and removal remain possible when context is missing or malformed"), $_mb_62($_mb_170)]);
  $_mb_72($_mb_84, [$_mb_62("malformed checks and missing outputs fail without destroying the draft"), $_mb_62($_mb_171)]);
  $_mb_72($_mb_84, [$_mb_62("boundary-sized text works; oversized edits fail without truncation"), $_mb_62($_mb_172)]);
  $_mb_72($_mb_84, [$_mb_62("Unicode, inert markup and case-sensitive checks remain exact supplied data"), $_mb_62($_mb_173)]);
  $_mb_72($_mb_84, [$_mb_62("forged score cannot make a failing supplied output selectable"), $_mb_62($_mb_174)]);
  $_mb_72($_mb_84, [$_mb_62("identical exact retrieval reload preserves the work; key order is irrelevant"), $_mb_62($_mb_175)]);
  $_mb_72($_mb_84, [$_mb_62("bad JSON and null requests return repairable data errors"), $_mb_62($_mb_176)]);
})();
