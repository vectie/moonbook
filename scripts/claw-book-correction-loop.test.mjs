// Generated from ui/rabbita-book/browser/claw_book_correction_loop_tests by moon run build-browser.mbtx (ui/rabbita-book)
import { createRequire as createRequire$883 } from "node:module";
import { dirname as dirname$881 } from "node:path";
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
var $_mb_57 = $_mb_58("node:test");
const _p = $_mb_59();
var $_mb_60 = _p;
var $_mb_61 = $_mb_62($_mb_63("lesson_revision_rehearsal_state"), $_mb_64());
var $_mb_65 = $_mb_58("node:assert/strict");
var $_mb_66 = $_mb_63((state, kind, context, value) => {
  const result = $_mb_67($_mb_61, [$_mb_68(new $_mb_1([{ _0: "state", _1: state }, { _0: "context", _1: context }, { _0: "request_id", _1: $_mb_69(1) }, { _0: "pending", _1: $_mb_70(false) }, { _0: "action", _1: $_mb_68(new $_mb_1([{ _0: "kind", _1: kind }, { _0: "value", _1: value }, { _0: "expected_change", _1: $_mb_71($_mb_71(context, "binding"), "change_id") }, { _0: "expected_epoch", _1: $_mb_71($_mb_71(context, "binding"), "rehearsal_epoch") }, { _0: "expected_revision", _1: $_mb_72($_mb_71(state, "revision"), () => $_mb_60) }, { _0: "expected_request", _1: $_mb_69(1) }], 6)) }], 5))]);
  $_mb_73($_mb_65, "equal", [$_mb_71(result, "error"), $_mb_64()]);
  return result;
});
var $_mb_74 = $_mb_63("0c7e9ff5aa119a0e3e4b52c54a1ce5c4572da559c20605db5aa7ca4eca7e57b7");
var $_mb_75 = $_mb_76();
var $_mb_77 = $_mb_78($_mb_58("node:fs"), "readFileSync");
var $_mb_79 = $_mb_67($_mb_77, [$_mb_80("URL", [$_mb_63("fixtures/claw-observed-cases.csv"), $_mb_71($_mb_75, "url")]), $_mb_63("utf8")]);
var $_mb_81 = $_mb_78($_mb_58("node:crypto"), "createHash");
var $_mb_82 = $_mb_63(() => $_mb_68(new $_mb_1([{ _0: "eligible", _1: $_mb_70(true) }, { _0: "original_guidance", _1: $_mb_63("State confident conclusions") }, { _0: "binding", _1: $_mb_68(new $_mb_1([{ _0: "change_id", _1: $_mb_63("first-draft") }, { _0: "rehearsal_epoch", _1: $_mb_63("first-epoch") }, { _0: "original", _1: $_mb_68(new $_mb_1([{ _0: "record_id", _1: $_mb_63("lesson") }, { _0: "record_version", _1: $_mb_63("2") }, { _0: "record_digest", _1: $_mb_63("accepted-fixture") }], 3)) }, { _0: "record", _1: $_mb_68(new $_mb_1([{ _0: "payload", _1: $_mb_63("accepted-source-fixture") }], 1)) }, { _0: "head", _1: $_mb_63("human-review") }, { _0: "current", _1: $_mb_63("lesson2") }, { _0: "accepted_reviews", _1: $_mb_83([$_mb_63("human-review")]) }, { _0: "reviews", _1: $_mb_83([$_mb_63("named-human")]) }, { _0: "fields", _1: $_mb_68(new $_mb_1([{ _0: "guidance", _1: $_mb_63("Preserve source citation and identify uncertainty") }, { _0: "reason", _1: $_mb_63("Correct unsupported certainty while retaining source quotations") }, { _0: "applicability", _1: $_mb_63("customer=fixture") }, { _0: "invalidation", _1: $_mb_63("") }], 4)) }], 9)) }], 3)));
function $_mb_84(self, start, end) {
  return new $_mb_0(self.str, self.start + start | 0, self.start + end | 0);
}
function $_mb_85(capacity) {
  return capacity >= 0 ? new $_mb_2("") : $panic("capacity must be non-negative");
}
function $_mb_41(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function $_mb_38(self, str) {
  self.val = `${self.val}${str}`;
}
function $_mb_86(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function $_mb_42(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_37 });
}
function $_mb_43(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_37 });
}
function $_mb_87(self, start, end) {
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
  $_mb_40(self, $_mb_87(value, start, start + len | 0));
}
function $_mb_47(self) {
  const logger = $_mb_85(8);
  $_mb_88(self, { self: logger, method_table: $_mb_37 });
  return logger.val;
}
function $_mb_89(self, obj) {
  $_mb_90(obj, self);
}
function $_mb_91(self) {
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
function $_mb_92(f, size_hint) {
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
function $_mb_93(self) {
  return self.str.substring(self.start, self.end);
}
function $_mb_94(self) {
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
          return $_mb_86(c1, c2);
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
  self.val = `${self.val}${$_mb_93(str)}`;
}
function $_mb_95(pattern) {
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
function $_mb_96(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = $_mb_95(pattern);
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
function $_mb_97(data, start, candidate_end, first, last_offset, last) {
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
function $_mb_98(data, start, candidate_end, first, last_offset, last) {
  return $_mb_97(data, start, candidate_end, first, last_offset, last);
}
function $_mb_99(left, left_start, right, right_start, length) {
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
function $_mb_100(target, pattern) {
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
      const found = $_mb_98(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if ($_mb_99(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return $_mb_96(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function $_mb_101(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = $_mb_4(target.str, target_start, target_start + (target.end - target.start | 0) | 0, $_mb_5(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return $_mb_100(target, pattern);
  }
}
function $_mb_102(data, start, end, code) {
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
function $_mb_103(data, start, end, code) {
  return (end - start | 0) <= 8 ? $_mb_102(data, start, end, code) : $_mb_4(data, start, end, $_mb_6(code));
}
function $_mb_104(target, start, end, code) {
  const target_start = target.start;
  const found = $_mb_103(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function $_mb_105(self, code) {
  const found = $_mb_104(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function $_mb_106(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return $_mb_54;
    }
    case 1: {
      return $_mb_105(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : $_mb_101(self, str);
    }
  }
}
function $_mb_107(self, f) {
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
function $_mb_108(self) {
  return String.fromCodePoint(self);
}
function $_mb_109(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return $_mb_107($_mb_94(self), (c) => {
      const _bind = $_mb_108(c);
      return new $_mb_0(_bind, 0, _bind.length);
    });
  }
  const remaining = new $_mb_7(self);
  return $_mb_92(() => {
    const _bind = remaining.val;
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _view = _Some;
      const _bind$2 = $_mb_106(_view, sep);
      if (_bind$2 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$2;
        const _end = _Some$2;
        remaining.val = $_mb_84(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return $_mb_84(_view, 0, _end);
      }
    }
  }, undefined);
}
function $_mb_110(self, sep) {
  return $_mb_109(new $_mb_0(self, 0, self.length), sep);
}
function $_mb_111(len) {
  return new $_mb_8(new Array(len), len);
}
function $_mb_112(self) {
  return self;
}
function $_mb_90(self, logger) {
  logger.method_table.method_0(logger.self, $_mb_9(self));
}
function $_mb_113(self, key) {
  return $_mb_11(self, key);
}
function $_mb_114(self, key) {
  return $_mb_11(self, key);
}
function $_mb_115(self, index) {
  return $_mb_11(self, index);
}
function $_mb_116(self, index) {
  return $_mb_11(self, index);
}
function $_mb_117(self, key, value) {
  $_mb_12(self, key, value);
}
function $_mb_118(self, args) {
  return $_mb_13(self, args);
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
function $_mb_123(self, key, args) {
  return $_mb_14(self, key, args);
}
function $_mb_124(self, key, args) {
  return $_mb_14(self, key, args);
}
function $_mb_125(self, args) {
  return $_mb_15(self, args);
}
function $_mb_126(op, map_ok) {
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
function $_mb_127(op, map_ok$46$opt) {
  let map_ok;
  if (map_ok$46$opt === undefined) {
    map_ok = $_mb_112;
  } else {
    const _Some = map_ok$46$opt;
    map_ok = _Some;
  }
  return $_mb_126(op, map_ok);
}
function $_mb_128(self, key, value) {
  $_mb_12(self, key, value);
}
function $_mb_59() {
  return $_mb_17();
}
function $_mb_129(self) {
  const _Error_ = self;
  const _inner = _Error_._0;
  const cause = $_mb_32(_inner);
  return !$_mb_28(cause) ? new $_mb_35(cause) : $_mb_34;
}
function $_mb_88(self, logger) {
  logger.method_table.method_0(logger.self, "@js.Error: ");
  const _Error_ = self;
  const _inner = _Error_._0;
  $_mb_89(logger, _inner);
  const _bind = $_mb_129(self);
  if (_bind.$tag === 1) {
    const _Some = _bind;
    const _cause_inner = _Some._0;
    logger.method_table.method_0(logger.self, "\n  caused by:\n");
    $_mb_89(logger, _cause_inner);
    return;
  } else {
    return;
  }
}
function $_mb_78(target, key) {
  return $_mb_114(target, key);
}
function $_mb_130(v) {
  return !$_mb_27(v) && !$_mb_28(v);
}
function $_mb_73(target, name, args) {
  return $_mb_123(target, name, args);
}
function $_mb_131(target, name, args) {
  $_mb_73(target, name, args);
}
function $_mb_132(name) {
  return $_mb_78($_mb_56, name);
}
function $_mb_64() {
  return $_mb_132("undefined");
}
function $_mb_71(target, key) {
  return $_mb_130(target) ? $_mb_78(target, key) : $_mb_64();
}
function $_mb_133(val, fallback) {
  return $_mb_30(val) ? val : fallback;
}
function $_mb_134(target, key) {
  return $_mb_133($_mb_71(target, key), "");
}
function $_mb_80(name, args) {
  return $_mb_125($_mb_132(name), args);
}
function $_mb_135(op) {
  return $_mb_127(op, undefined);
}
function $_mb_136(err) {
  _L: {
    if (err.$tag === 0) {
      const _Error_ = err;
      const _problem = _Error_._0;
      if ($_mb_130($_mb_71(_problem, "message"))) {
        return $_mb_134(_problem, "message");
      } else {
        break _L;
      }
    } else {
      break _L;
    }
  }
  return $_mb_44(err);
}
function $_mb_63(item) {
  return item;
}
function $_mb_69(item) {
  return item;
}
function $_mb_137(item) {
  return item;
}
function $_mb_70(item) {
  return item;
}
function $_mb_138(item) {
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
      $_mb_128(result, _key, _value);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function $_mb_139(item) {
  return $_mb_122($_mb_132("Boolean"), [item]);
}
function $_mb_140(item) {
  return $_mb_119($_mb_132("String"), [item]);
}
function $_mb_141(item) {
  return $_mb_124($_mb_132("Array"), "isArray", [item]);
}
function $_mb_142(item, limit) {
  if (!$_mb_141(item)) {
    return new $_mb_8([], 0);
  }
  const n = $_mb_113(item, "length");
  const _p$2 = n < limit ? n : limit;
  if (_p$2 <= 0) {
    return new $_mb_8([], 0);
  } else {
    const _p$3 = $_mb_111(_p$2);
    let _tmp = 0;
    while (true) {
      const _p$4 = _tmp;
      if (_p$4 < _p$2) {
        const _p$5 = $_mb_116(item, _p$4);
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
function $_mb_143(item) {
  return $_mb_121($_mb_132("Number"), [item]);
}
function $_mb_144(left, right) {
  if ($_mb_29(left) && $_mb_29(right)) {
    return $_mb_143(left) === $_mb_143(right);
  }
  return $_mb_124($_mb_132("Object"), "is", [left, right]);
}
function $_mb_145(left, right) {
  return $_mb_30(left) || $_mb_30(right) ? $_mb_63(`${$_mb_140(left)}${$_mb_140(right)}`) : $_mb_137($_mb_143(left) + $_mb_143(right));
}
function $_mb_146(value) {
  return $_mb_142($_mb_73($_mb_132("Array"), "from", [value]), 2147483647);
}
function $_mb_83(items) {
  return $_mb_63(items);
}
function $_mb_147(items) {
  return $_mb_73($_mb_83(items), "flat", []);
}
function $_mb_148(items) {
  return $_mb_73($_mb_132("Object"), "assign", items);
}
function $_mb_149(source, key) {
  return $_mb_130(source) ? $_mb_114(source, $_mb_140(key)) : $_mb_64();
}
function $_mb_150(target, key, value) {
  $_mb_117(target, key, value);
  return value;
}
function $_mb_151(item, other) {
  return $_mb_139(item) ? item : other();
}
function $_mb_72(item, other) {
  return $_mb_130(item) ? item : other();
}
function $_mb_152(item, next) {
  return $_mb_139(item) ? next() : item;
}
function $_mb_153(item, other) {
  return $_mb_28(item) ? other() : item;
}
function $_mb_67(callable, args) {
  return $_mb_118(callable, args);
}
function $_mb_154(value) {
  return $_mb_30(value) ? "string" : $_mb_26(value) ? "boolean" : $_mb_29(value) ? "number" : $_mb_28(value) ? "undefined" : $_mb_31(value) ? "symbol" : !$_mb_27(value) && $_mb_130($_mb_71(value, "call")) ? "function" : "object";
}
function $_mb_155(err) {
  return $_mb_68(new $_mb_1([{ _0: "message", _1: $_mb_63($_mb_136(err)) }], 1));
}
function $_mb_156(i) {
  i.val = $_mb_137($_mb_143(i.val) + 1);
}
function $_mb_157(text) {
  const canonical = $_mb_63((v_value) => $_mb_73($_mb_132("JSON"), "stringify", [v_value, $_mb_63((__value, x) => $_mb_139($_mb_152($_mb_152(x, () => $_mb_70($_mb_144($_mb_63($_mb_154(x)), $_mb_63("object")))), () => $_mb_70(!$_mb_139($_mb_73($_mb_132("Array"), "isArray", [x]))))) ? $_mb_73($_mb_132("Object"), "fromEntries", [$_mb_73($_mb_73($_mb_73($_mb_132("Object"), "keys", [x]), "sort", []), "map", [$_mb_63((k) => $_mb_83([k, $_mb_149(x, k)]))])]) : x)]));
  const same_value = $_mb_63((a, b) => $_mb_70($_mb_144($_mb_67(canonical, [a]), $_mb_67(canonical, [b]))));
  const str = $_mb_63((v_value) => $_mb_152($_mb_70($_mb_144($_mb_63($_mb_154(v_value)), $_mb_63("string"))), () => $_mb_70(!!$_mb_139($_mb_73(v_value, "trim", [])))));
  const blank = $_mb_63((id, kind) => $_mb_68(new $_mb_1([{ _0: "id", _1: id }, { _0: "kind", _1: kind }, { _0: "name", _1: $_mb_63("") }, { _0: "input", _1: $_mb_63("") }, { _0: "original", _1: $_mb_63("") }, { _0: "revised", _1: $_mb_63("") }, { _0: "required", _1: $_mb_63("") }, { _0: "forbidden", _1: $_mb_63("") }], 8)));
  const csv_header = $_mb_83([$_mb_63("kind"), $_mb_63("name"), $_mb_63("input"), $_mb_63("original"), $_mb_63("revised"), $_mb_63("required"), $_mb_63("forbidden")]);
  const csv_limit = $_mb_69(131072);
  const csv_input_error = $_mb_63((text$2) => {
    if (!$_mb_144($_mb_63($_mb_154(text$2)), $_mb_63("string"))) {
      return $_mb_63("CSV input must be text.");
    }
    if ($_mb_143($_mb_78(text$2, "length")) > $_mb_143(csv_limit)) {
      return $_mb_63("CSV exceeds 131072 UTF-8 bytes; nothing was truncated.");
    }
    let bytes = $_mb_69(0);
    const i = new $_mb_36($_mb_69(0));
    while (true) {
      if ($_mb_143(i.val) < $_mb_143($_mb_78(text$2, "length"))) {
        const c = $_mb_73(text$2, "charCodeAt", [i.val]);
        if ($_mb_139($_mb_152($_mb_70($_mb_143(c) >= 55296), () => $_mb_70($_mb_143(c) <= 56319)))) {
          i.val = $_mb_145(i.val, $_mb_69(1));
          const low = $_mb_73(text$2, "charCodeAt", [i.val]);
          if (!$_mb_139($_mb_152($_mb_70($_mb_143(low) >= 56320), () => $_mb_70($_mb_143(low) <= 57343)))) {
            const _bind = $_mb_63("CSV contains an unpaired Unicode surrogate.");
            $_mb_156(i);
            return _bind;
          }
          bytes = $_mb_145(bytes, $_mb_69(4));
        } else {
          if ($_mb_139($_mb_152($_mb_70($_mb_143(c) >= 56320), () => $_mb_70($_mb_143(c) <= 57343)))) {
            const _bind = $_mb_63("CSV contains an unpaired Unicode surrogate.");
            $_mb_156(i);
            return _bind;
          } else {
            bytes = $_mb_145(bytes, $_mb_143(c) < 128 ? $_mb_69(1) : $_mb_143(c) < 2048 ? $_mb_69(2) : $_mb_69(3));
          }
        }
        if ($_mb_143(bytes) > $_mb_143(csv_limit)) {
          const _bind = $_mb_63("CSV exceeds 131072 UTF-8 bytes; nothing was truncated.");
          $_mb_156(i);
          return _bind;
        }
        $_mb_156(i);
        continue;
      } else {
        break;
      }
    }
    return $_mb_63("");
  });
  const parse_csv = $_mb_63((text$2) => {
    const result = $_mb_68(new $_mb_1([{ _0: "rows", _1: $_mb_83([]) }, { _0: "errors", _1: $_mb_83([]) }, { _0: "complete", _1: $_mb_70(false) }], 3));
    let _try_err;
    _L: {
      _L$2: {
        const _bind = $_mb_135(() => {
          const bad = $_mb_67(csv_input_error, [text$2]);
          if ($_mb_139(bad)) {
            $panic($_mb_140(bad));
          }
          const text$3 = $_mb_144($_mb_73(text$2, "charCodeAt", [$_mb_69(0)]), $_mb_69(65279)) ? $_mb_73(text$2, "slice", [$_mb_69(1)]) : text$2;
          if (!$_mb_139($_mb_78(text$3, "length"))) {
            $panic("Paste the exact header and 1–6 case records.");
          }
          const records = $_mb_83([]);
          const row = new $_mb_36($_mb_83([]));
          const field = new $_mb_36($_mb_63(""));
          const mode = new $_mb_36($_mb_63("start"));
          const field_end = $_mb_63(() => {
            $_mb_131(row.val, "push", [field.val]);
            field.val = $_mb_63("");
            mode.val = $_mb_63("start");
            if ($_mb_143($_mb_78(row.val, "length")) > 7) {
              $panic($_mb_140($_mb_145($_mb_145($_mb_63("Record "), $_mb_145($_mb_78(records, "length"), $_mb_69(1))), $_mb_63(" has more than 7 fields."))));
            }
            return $_mb_64();
          });
          const row_end = $_mb_63(() => {
            $_mb_67(field_end, []);
            $_mb_131(records, "push", [row.val]);
            row.val = $_mb_83([]);
            if ($_mb_143($_mb_78(records, "length")) > 7) {
              $panic("CSV exceeds 6 case records; the whole import is rejected.");
            }
            return $_mb_64();
          });
          const i = new $_mb_36($_mb_69(0));
          while (true) {
            if ($_mb_143(i.val) < $_mb_143($_mb_78(text$3, "length"))) {
              const c = $_mb_149(text$3, i.val);
              if ($_mb_139($_mb_152($_mb_70($_mb_144(c, $_mb_63("\r"))), () => $_mb_70(!$_mb_144($_mb_149(text$3, $_mb_145(i.val, $_mb_69(1))), $_mb_63("\n")))))) {
                $panic($_mb_140($_mb_145($_mb_145($_mb_63("Bare CR at character "), $_mb_145(i.val, $_mb_69(1))), $_mb_63("; use LF or CRLF."))));
              }
              if ($_mb_139($_mb_73($_mb_80("RegExp", [$_mb_63("[\\u0000-\\u0008\\u000b\\u000c\\u000e-\\u001f\\u007f]"), $_mb_63("")]), "test", [c]))) {
                $panic($_mb_140($_mb_145($_mb_145($_mb_63("Unsupported control character at character "), $_mb_145(i.val, $_mb_69(1))), $_mb_63("."))));
              }
              if ($_mb_144(mode.val, $_mb_63("quoted"))) {
                if ($_mb_144(c, $_mb_63("\""))) {
                  if ($_mb_144($_mb_149(text$3, $_mb_145(i.val, $_mb_69(1))), $_mb_63("\""))) {
                    field.val = $_mb_145(field.val, $_mb_63("\""));
                    i.val = $_mb_145(i.val, $_mb_69(1));
                  } else {
                    mode.val = $_mb_63("closed");
                  }
                } else {
                  field.val = $_mb_145(field.val, c);
                  if ($_mb_144(c, $_mb_63("\r"))) {
                    field.val = $_mb_145(field.val, $_mb_63("\n"));
                    i.val = $_mb_145(i.val, $_mb_69(1));
                  }
                }
              } else {
                if ($_mb_144(c, $_mb_63(","))) {
                  $_mb_67(field_end, []);
                } else {
                  if ($_mb_139($_mb_151($_mb_70($_mb_144(c, $_mb_63("\n"))), () => $_mb_70($_mb_144(c, $_mb_63("\r")))))) {
                    $_mb_67(row_end, []);
                    if ($_mb_144(c, $_mb_63("\r"))) {
                      i.val = $_mb_145(i.val, $_mb_69(1));
                    }
                  } else {
                    if ($_mb_144(mode.val, $_mb_63("closed"))) {
                      $panic($_mb_140($_mb_145($_mb_145($_mb_63("Unexpected text after a closing quote at character "), $_mb_145(i.val, $_mb_69(1))), $_mb_63("."))));
                    } else {
                      if ($_mb_144(c, $_mb_63("\""))) {
                        if (!$_mb_144(mode.val, $_mb_63("start"))) {
                          $panic($_mb_140($_mb_145($_mb_145($_mb_63("Quote inside an unquoted field at character "), $_mb_145(i.val, $_mb_69(1))), $_mb_63("."))));
                        }
                        mode.val = $_mb_63("quoted");
                      } else {
                        field.val = $_mb_145(field.val, c);
                        mode.val = $_mb_63("plain");
                      }
                    }
                  }
                }
              }
              if ($_mb_143($_mb_78(field.val, "length")) > 8192) {
                $panic($_mb_140($_mb_145($_mb_145($_mb_63("Record "), $_mb_145($_mb_78(records, "length"), $_mb_69(1))), $_mb_63(" field exceeds 8192 characters; nothing was truncated."))));
              }
              i.val = $_mb_137($_mb_143(i.val) + 1);
              continue;
            } else {
              break;
            }
          }
          if ($_mb_144(mode.val, $_mb_63("quoted"))) {
            $panic("Unterminated quoted field; no cases were imported.");
          }
          if ($_mb_139($_mb_151($_mb_151($_mb_78(row.val, "length"), () => $_mb_78(field.val, "length")), () => $_mb_70(!$_mb_144(mode.val, $_mb_63("start")))))) {
            $_mb_67(row_end, []);
          }
          if (!$_mb_139($_mb_67(same_value, [$_mb_149(records, $_mb_69(0)), csv_header]))) {
            $panic($_mb_140($_mb_145($_mb_63("Header must be exactly: "), $_mb_73(csv_header, "join", [$_mb_63(",")]))));
          }
          if ($_mb_144($_mb_78(records, "length"), $_mb_69(1))) {
            $panic("CSV needs 1–6 case records after the header.");
          }
          $_mb_117(result, "complete", $_mb_70(true));
          $_mb_73($_mb_73(records, "slice", [$_mb_69(1)]), "forEach", [$_mb_63((values, index) => {
            const record = $_mb_145(index, $_mb_69(2));
            const item = $_mb_68(new $_mb_1([{ _0: "record", _1: record }, { _0: "fields", _1: values }], 2));
            $_mb_131($_mb_78(result, "rows"), "push", [item]);
            const error = $_mb_63((field$2, message) => $_mb_73($_mb_78(result, "errors"), "push", [$_mb_68(new $_mb_1([{ _0: "record", _1: record }, { _0: "field", _1: field$2 }, { _0: "message", _1: message }], 3))]));
            if (!$_mb_144($_mb_78(values, "length"), $_mb_69(7))) {
              $_mb_67(error, [$_mb_63("record"), $_mb_145($_mb_145($_mb_63("Expected exactly 7 fields, received "), $_mb_78(values, "length")), $_mb_63("."))]);
              return $_mb_64();
            }
            const c = $_mb_73($_mb_132("Object"), "fromEntries", [$_mb_73(csv_header, "map", [$_mb_63((key, i$2) => $_mb_83([key, $_mb_149(values, i$2)]))])]);
            $_mb_117(item, "value", c);
            if (!$_mb_139($_mb_73($_mb_83([$_mb_63("useful"), $_mb_63("adverse")]), "includes", [$_mb_78(c, "kind")]))) {
              $_mb_67(error, [$_mb_63("kind"), $_mb_63("Use exactly useful or adverse.")]);
            }
            const _bind$2 = $_mb_146($_mb_73(csv_header, "slice", [$_mb_69(1)]));
            const _bind$3 = _bind$2.len;
            const _bind$4 = _bind$2.buf;
            let _tmp = 0;
            while (true) {
              const _ = _tmp;
              if (_ < _bind$3) {
                const key = _bind$4[_];
                const limit = $_mb_144(key, $_mb_63("name")) ? $_mb_69(256) : $_mb_139($_mb_73($_mb_83([$_mb_63("required"), $_mb_63("forbidden")]), "includes", [key])) ? $_mb_69(5140) : $_mb_69(8192);
                if ($_mb_143($_mb_78($_mb_149(c, key), "length")) > $_mb_143(limit)) {
                  $_mb_67(error, [key, $_mb_145($_mb_145($_mb_63("Limit is "), limit), $_mb_63(" UTF-16 code units; nothing was truncated."))]);
                }
                if ($_mb_139($_mb_152($_mb_73($_mb_83([$_mb_63("name"), $_mb_63("input"), $_mb_63("original")]), "includes", [key]), () => $_mb_70(!$_mb_139($_mb_67(str, [$_mb_149(c, key)])))))) {
                  $_mb_67(error, [key, $_mb_63("A nonblank value is required.")]);
                }
                if ($_mb_139($_mb_152($_mb_152($_mb_70($_mb_144(key, $_mb_63("revised"))), () => $_mb_70(!$_mb_144($_mb_149(c, key), $_mb_63("")))), () => $_mb_70(!$_mb_139($_mb_67(str, [$_mb_149(c, key)])))))) {
                  $_mb_67(error, [key, $_mb_63("Use an empty field for a missing revised output, or supply nonblank text.")]);
                }
                _tmp = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const fragments = $_mb_63((key) => $_mb_144($_mb_149(c, key), $_mb_63("")) ? $_mb_83([]) : $_mb_73($_mb_149(c, key), "split", [$_mb_80("RegExp", [$_mb_63("\\r?\\n"), $_mb_63("")])]));
            const required = $_mb_67(fragments, [$_mb_63("required")]);
            const forbidden = $_mb_67(fragments, [$_mb_63("forbidden")]);
            const all = $_mb_83($_mb_147([$_mb_138($_mb_73($_mb_132("Array"), "from", [required])), $_mb_138($_mb_73($_mb_132("Array"), "from", [forbidden]))]));
            if ($_mb_139($_mb_151($_mb_70(!$_mb_139($_mb_78(all, "length"))), () => $_mb_70($_mb_143($_mb_78(all, "length")) > 20)))) {
              $_mb_67(error, [$_mb_63("checks"), $_mb_63("Supply 1–20 literal fragments in total.")]);
            }
            const _bind$5 = $_mb_146($_mb_83([$_mb_63("required"), $_mb_63("forbidden")]));
            const _bind$6 = _bind$5.len;
            const _bind$7 = _bind$5.buf;
            let _tmp$2 = 0;
            while (true) {
              const _ = _tmp$2;
              if (_ < _bind$6) {
                const key = _bind$7[_];
                const parts = $_mb_67(fragments, [key]);
                if ($_mb_139($_mb_73(parts, "some", [$_mb_63((v_value) => $_mb_151($_mb_151($_mb_70(!$_mb_139($_mb_78(v_value, "length"))), () => $_mb_70(!$_mb_144($_mb_73(v_value, "trim", []), v_value))), () => $_mb_70($_mb_143($_mb_78(v_value, "length")) > 256)))]))) {
                  $_mb_67(error, [key, $_mb_63("Each fragment must be nonblank, at most 256 characters, with no surrounding whitespace or empty lines.")]);
                }
                if (!$_mb_144($_mb_78($_mb_80("Set", [parts]), "size"), $_mb_78(parts, "length"))) {
                  $_mb_67(error, [key, $_mb_63("Duplicate fragments are ambiguous.")]);
                }
                _tmp$2 = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            if ($_mb_139($_mb_73(required, "some", [$_mb_63((r) => $_mb_73(forbidden, "some", [$_mb_63((f) => $_mb_73(r, "includes", [f]))]))]))) {
              $_mb_67(error, [$_mb_63("checks"), $_mb_63("A required fragment contains a forbidden fragment.")]);
            }
            return $_mb_64();
          })]);
          return $_mb_64();
        });
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          const _err = _bind;
          _try_err = _err._0;
          break _L$2;
        }
        break _L;
      }
      const error = $_mb_155(_try_err);
      $_mb_131($_mb_78(result, "errors"), "push", [$_mb_68(new $_mb_1([{ _0: "record", _1: $_mb_60 }, { _0: "field", _1: $_mb_63("CSV") }, { _0: "message", _1: $_mb_67($_mb_132("String"), [$_mb_151($_mb_78(error, "message"), () => error)]) }], 3))]);
    }
    return result;
  });
  const state = new $_mb_36($_mb_60);
  let _try_err;
  _L: {
    const _bind = $_mb_135(() => {
      const request = $_mb_73($_mb_132("JSON"), "parse", [text]);
      const action = $_mb_151($_mb_78(request, "action"), () => $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_63("inspect") }], 1)));
      const context = $_mb_78(request, "context");
      state.val = $_mb_72($_mb_78(request, "state"), () => $_mb_60);
      const request_id = $_mb_72($_mb_78(request, "request_id"), () => $_mb_69(0));
      if ($_mb_139($_mb_152($_mb_73($_mb_78(action, "kind"), "startsWith", [$_mb_63("csv_")]), () => $_mb_70(!$_mb_144($_mb_78(action, "expected_request"), request_id))))) {
        $panic("A request started after this CSV control was rendered. Preview again with the current controls.");
      }
      const revision = $_mb_144(state.val, $_mb_60) ? $_mb_60 : $_mb_78(state.val, "revision");
      if ($_mb_139($_mb_152($_mb_70(!$_mb_144($_mb_78(action, "kind"), $_mb_63("inspect"))), () => $_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_78(request, "pending"), () => $_mb_70(!$_mb_139(context))), () => $_mb_70(!$_mb_144($_mb_78(action, "expected_change"), $_mb_78($_mb_78(context, "binding"), "change_id")))), () => $_mb_70(!$_mb_139($_mb_67(str, [$_mb_78($_mb_78(context, "binding"), "rehearsal_epoch")])))), () => $_mb_70(!$_mb_144($_mb_78(action, "expected_epoch"), $_mb_78($_mb_78(context, "binding"), "rehearsal_epoch")))), () => $_mb_70(!$_mb_144($_mb_78(action, "expected_revision"), revision)))))) {
        $panic("The draft or request changed. Use the current rehearsal controls after the pending request finishes.");
      }
      if ($_mb_144($_mb_78(action, "kind"), $_mb_63("discard"))) {
        return $_mb_73($_mb_132("JSON"), "stringify", [$_mb_68(new $_mb_1([{ _0: "state", _1: $_mb_60 }, { _0: "current", _1: $_mb_70(false) }, { _0: "preview_current", _1: $_mb_70(false) }], 3))]);
      }
      const eligible = $_mb_152($_mb_70(!!$_mb_139(context)), () => $_mb_70($_mb_144($_mb_78(context, "eligible"), $_mb_70(true))));
      const retained = $_mb_151($_mb_78(request, "retained_cases"), () => $_mb_68(new $_mb_1([{ _0: "items", _1: $_mb_83([]) }, { _0: "unavailable", _1: $_mb_83([]) }, { _0: "notice", _1: $_mb_63("") }], 3)));
      const remembered = $_mb_63((id) => $_mb_73($_mb_78(retained, "items"), "find", [$_mb_63((c) => $_mb_70($_mb_144($_mb_78(c, "id"), id)))]));
      if ($_mb_139($_mb_152($_mb_70($_mb_144($_mb_78(action, "kind"), $_mb_63("reuse"))), () => $_mb_70(!$_mb_139($_mb_67(remembered, [$_mb_78(action, "case_id")])))))) {
        $panic("That retained example is unavailable in the exact current lesson.");
      }
      if ($_mb_139($_mb_152($_mb_70($_mb_144(state.val, $_mb_60)), () => $_mb_73($_mb_83([$_mb_63("begin"), $_mb_63("reuse")]), "includes", [$_mb_78(action, "kind")])))) {
        if (!$_mb_139(eligible)) {
          $panic("Rehearse only a revision of the exact currently accepted lesson. Refresh history or start a new current-version revision.");
        }
        state.val = $_mb_68(new $_mb_1([{ _0: "revision", _1: $_mb_69(0) }, { _0: "binding", _1: $_mb_78(context, "binding") }, { _0: "guidance", _1: $_mb_78($_mb_78($_mb_78(context, "binding"), "fields"), "guidance") }, { _0: "rationale", _1: $_mb_78($_mb_78($_mb_78(context, "binding"), "fields"), "reason") }, { _0: "cases", _1: $_mb_83([$_mb_67(blank, [$_mb_63("case-1"), $_mb_63("useful")]), $_mb_67(blank, [$_mb_63("case-2"), $_mb_63("adverse")])]) }, { _0: "next_id", _1: $_mb_69(3) }, { _0: "preview", _1: $_mb_60 }, { _0: "staged", _1: $_mb_70(false) }, { _0: "intake", _1: $_mb_68(new $_mb_1([{ _0: "text", _1: $_mb_63("") }, { _0: "preview", _1: $_mb_60 }, { _0: "input_error", _1: $_mb_63("") }], 3)) }], 9));
      } else {
        if ($_mb_144($_mb_78(action, "kind"), $_mb_63("begin"))) {
          return $_mb_73($_mb_132("JSON"), "stringify", [$_mb_68(new $_mb_1([{ _0: "state", _1: state.val }, { _0: "error", _1: $_mb_63("A rehearsal is already open. Continue it or discard it first.") }], 2))]);
        }
      }
      if ($_mb_139($_mb_152($_mb_70(!$_mb_144(state.val, $_mb_60)), () => $_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_70(!$_mb_139($_mb_73($_mb_132("Number"), "isSafeInteger", [$_mb_78(state.val, "revision")]))), () => $_mb_70($_mb_143($_mb_78(state.val, "revision")) < 0)), () => $_mb_70(!$_mb_139($_mb_73($_mb_132("Number"), "isSafeInteger", [$_mb_78(state.val, "next_id")])))), () => $_mb_70($_mb_143($_mb_78(state.val, "next_id")) < 3)), () => $_mb_70(!$_mb_144($_mb_63($_mb_154($_mb_78(state.val, "guidance"))), $_mb_63("string")))), () => $_mb_70(!$_mb_144($_mb_63($_mb_154($_mb_78(state.val, "rationale"))), $_mb_63("string")))), () => $_mb_70(!$_mb_144($_mb_63($_mb_154($_mb_78(state.val, "staged"))), $_mb_63("boolean")))), () => $_mb_70(!$_mb_139($_mb_73($_mb_132("Array"), "isArray", [$_mb_78(state.val, "cases")])))), () => $_mb_70($_mb_143($_mb_78($_mb_78(state.val, "cases"), "length")) < 2)), () => $_mb_70($_mb_143($_mb_78($_mb_78(state.val, "cases"), "length")) > 6)), () => $_mb_73($_mb_78(state.val, "cases"), "some", [$_mb_63((c) => $_mb_151($_mb_151($_mb_151($_mb_70(!$_mb_139(c)), () => $_mb_70(!$_mb_139($_mb_67(str, [$_mb_78(c, "id")])))), () => $_mb_70(!$_mb_139($_mb_73($_mb_83([$_mb_63("useful"), $_mb_63("adverse")]), "includes", [$_mb_78(c, "kind")])))), () => $_mb_73($_mb_83([$_mb_63("name"), $_mb_63("input"), $_mb_63("original"), $_mb_63("revised"), $_mb_63("required"), $_mb_63("forbidden")]), "some", [$_mb_63((k) => $_mb_70(!$_mb_144($_mb_63($_mb_154($_mb_149(c, k))), $_mb_63("string"))))])))])), () => $_mb_70(!$_mb_144($_mb_78($_mb_80("Set", [$_mb_73($_mb_78(state.val, "cases"), "map", [$_mb_63((c) => $_mb_78(c, "id"))])]), "size"), $_mb_78($_mb_78(state.val, "cases"), "length"))))))) {
        $panic("The local rehearsal is malformed. Discard it and start again.");
      }
      const current = $_mb_63(() => $_mb_152($_mb_152($_mb_70(!!$_mb_139(state.val)), () => eligible), () => $_mb_67(same_value, [$_mb_78(state.val, "binding"), $_mb_78(context, "binding")])));
      const fingerprint = $_mb_63(() => $_mb_67(canonical, [$_mb_68(new $_mb_1([{ _0: "binding", _1: $_mb_78(state.val, "binding") }, { _0: "guidance", _1: $_mb_78(state.val, "guidance") }, { _0: "rationale", _1: $_mb_78(state.val, "rationale") }, { _0: "cases", _1: $_mb_78(state.val, "cases") }], 4))]));
      const preview_current = $_mb_63(() => $_mb_152($_mb_152($_mb_152($_mb_70(!$_mb_139($_mb_78(request, "pending"))), () => $_mb_67(current, [])), () => $_mb_70(!!$_mb_139($_mb_78(state.val, "preview")))), () => $_mb_70($_mb_144($_mb_78($_mb_78(state.val, "preview"), "binding"), $_mb_67(fingerprint, [])))));
      const intake = $_mb_63(() => $_mb_151($_mb_71(state.val, "intake"), () => $_mb_68(new $_mb_1([{ _0: "text", _1: $_mb_63("") }, { _0: "preview", _1: $_mb_60 }, { _0: "input_error", _1: $_mb_63("") }], 3))));
      const csv_binding = $_mb_63(() => $_mb_67(canonical, [$_mb_68(new $_mb_1([{ _0: "rehearsal", _1: $_mb_67(fingerprint, []) }, { _0: "text", _1: $_mb_78($_mb_67(intake, []), "text") }, { _0: "request_id", _1: request_id }], 3))]));
      const csv_current = $_mb_63(() => $_mb_152($_mb_152($_mb_152($_mb_152($_mb_70(!$_mb_139($_mb_78(request, "pending"))), () => $_mb_67(current, [])), () => $_mb_70(!$_mb_139($_mb_78($_mb_67(intake, []), "input_error")))), () => $_mb_70(!!$_mb_139($_mb_78($_mb_67(intake, []), "preview")))), () => $_mb_70($_mb_144($_mb_78($_mb_78($_mb_67(intake, []), "preview"), "binding"), $_mb_67(csv_binding, [])))));
      const respond = $_mb_63((arg_0) => {
        const extra = $_mb_153(arg_0, () => $_mb_68(new $_mb_1([], 0)));
        return $_mb_73($_mb_132("JSON"), "stringify", [$_mb_148([$_mb_68(new $_mb_1([{ _0: "state", _1: state.val }, { _0: "current", _1: $_mb_67(current, []) }, { _0: "preview_current", _1: $_mb_67(preview_current, []) }, { _0: "csv_preview_current", _1: $_mb_67(csv_current, []) }, { _0: "eligible", _1: eligible }, { _0: "retained", _1: retained }], 6)), extra, $_mb_68(new $_mb_1([], 0))])]);
      });
      if ($_mb_139($_mb_151($_mb_70($_mb_144($_mb_78(action, "kind"), $_mb_63("inspect"))), () => $_mb_70($_mb_144($_mb_78(action, "kind"), $_mb_63("begin")))))) {
        return $_mb_67(respond, []);
      }
      if (!$_mb_139($_mb_67(current, []))) {
        $panic("The accepted lesson, current choice, reviews or revision guidance, scope or rationale changed. Your cases are kept; discard this rehearsal and restart from refreshed history.");
      }
      const edit = $_mb_63((fields) => {
        state.val = $_mb_148([$_mb_68(new $_mb_1([], 0)), state.val, $_mb_68(new $_mb_1([{ _0: "intake", _1: $_mb_148([$_mb_68(new $_mb_1([], 0)), $_mb_67(intake, []), $_mb_68(new $_mb_1([{ _0: "preview", _1: $_mb_60 }], 1))]) }], 1)), fields, $_mb_68(new $_mb_1([{ _0: "revision", _1: $_mb_145($_mb_78(state.val, "revision"), $_mb_69(1)) }, { _0: "preview", _1: $_mb_60 }, { _0: "staged", _1: $_mb_70(false) }], 3))]);
        return $_mb_64();
      });
      const validate_practice = $_mb_63((c) => {
        const p = $_mb_71(c, "practice_from");
        if ($_mb_139($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_70(!$_mb_139(p)), () => $_mb_70(!$_mb_144($_mb_78(p, "schema"), $_mb_63("moonbook.practice-correction-source.v1")))), () => $_mb_70(!$_mb_144($_mb_78(p, "operator_reported"), $_mb_70(true)))), () => $_mb_70(!$_mb_144($_mb_78(p, "model_executed"), $_mb_70(false)))), () => $_mb_70(!$_mb_139($_mb_67(same_value, [$_mb_71($_mb_78(p, "lesson"), "reference"), $_mb_78($_mb_78(context, "binding"), "original")])))), () => $_mb_70(!$_mb_144($_mb_71($_mb_78(p, "lesson"), "guidance"), $_mb_78(context, "original_guidance")))), () => $_mb_70(!$_mb_144($_mb_78(p, "exercise"), $_mb_78(c, "input")))), () => $_mb_70(!$_mb_144($_mb_78(p, "first_response"), $_mb_78(c, "original")))))) {
          $panic("The practice case no longer matches its exact captured lesson, exercise or first response.");
        }
        if ($_mb_139($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_70(!$_mb_139($_mb_73($_mb_132("Number"), "isSafeInteger", [$_mb_78(p, "observation_index")]))), () => $_mb_70($_mb_143($_mb_78(p, "observation_index")) < 0)), () => $_mb_70($_mb_143($_mb_78(p, "observation_index")) >= 12)), () => $_mb_70(!$_mb_144($_mb_63($_mb_154($_mb_78(p, "learner"))), $_mb_63("string")))), () => $_mb_70($_mb_143($_mb_78($_mb_78(p, "learner"), "length")) > 256)), () => $_mb_73($_mb_83([$_mb_63("objective"), $_mb_63("exercise"), $_mb_63("first_response"), $_mb_63("after_feedback_response"), $_mb_63("feedback"), $_mb_63("next_practice")]), "some", [$_mb_63((k) => $_mb_151($_mb_70(!$_mb_144($_mb_63($_mb_154($_mb_149(p, k))), $_mb_63("string"))), () => $_mb_70($_mb_143($_mb_78($_mb_149(p, k), "length")) > 16384)))])), () => $_mb_70(!$_mb_139($_mb_67(str, [$_mb_78(p, "objective")])))), () => $_mb_70(!$_mb_139($_mb_67(str, [$_mb_78(p, "exercise")])))), () => $_mb_70(!$_mb_139($_mb_67(str, [$_mb_78(p, "first_response")])))))) {
          $panic("The practice source is malformed or exceeds the existing workbook limits.");
        }
        if ($_mb_139($_mb_151($_mb_151($_mb_151($_mb_70(!$_mb_139($_mb_73($_mb_83([$_mb_63("useful"), $_mb_63("adverse")]), "includes", [$_mb_78(c, "kind")]))), () => $_mb_70(!$_mb_139($_mb_67(str, [$_mb_78(c, "name")])))), () => $_mb_70($_mb_143($_mb_78($_mb_78(c, "name"), "length")) > 256)), () => $_mb_73($_mb_83([$_mb_78(c, "input"), $_mb_78(c, "original")]), "some", [$_mb_63((v_value) => $_mb_151($_mb_70(!$_mb_139($_mb_67(str, [v_value]))), () => $_mb_70($_mb_143($_mb_78(v_value, "length")) > 8192)))])))) {
          $panic("Name the useful/adverse case and keep its exact input and first response within the rehearsal's 8192-character limit; nothing was truncated.");
        }
        return $_mb_64();
      });
      if ($_mb_144($_mb_78(action, "kind"), $_mb_63("practice_import"))) {
        const c = $_mb_78(action, "practice_case");
        $_mb_67(validate_practice, [c]);
        if (!$_mb_144($_mb_78(c, "revised"), $_mb_63(""))) {
          $panic("Observed practice begins with a blank revised-guidance output.");
        }
        if ($_mb_139($_mb_73($_mb_83([$_mb_63("required"), $_mb_63("forbidden")]), "some", [$_mb_63((k) => $_mb_151($_mb_70(!$_mb_144($_mb_63($_mb_154($_mb_149(c, k))), $_mb_63("string"))), () => $_mb_70($_mb_143($_mb_78($_mb_149(c, k), "length")) > 5140)))]))) {
          $panic("Use at most 5140 characters per literal-check field.");
        }
        const required = $_mb_73($_mb_73($_mb_73($_mb_78(c, "required"), "split", [$_mb_63("\n")]), "map", [$_mb_63((v_value) => $_mb_73(v_value, "trim", []))]), "filter", [$_mb_132("Boolean")]);
        const forbidden = $_mb_73($_mb_73($_mb_73($_mb_78(c, "forbidden"), "split", [$_mb_63("\n")]), "map", [$_mb_63((v_value) => $_mb_73(v_value, "trim", []))]), "filter", [$_mb_132("Boolean")]);
        const fragments = $_mb_83($_mb_147([$_mb_138($_mb_73($_mb_132("Array"), "from", [required])), $_mb_138($_mb_73($_mb_132("Array"), "from", [forbidden]))]));
        if ($_mb_139($_mb_151($_mb_151($_mb_151($_mb_151($_mb_70(!$_mb_139($_mb_78(fragments, "length"))), () => $_mb_70($_mb_143($_mb_78(fragments, "length")) > 20)), () => $_mb_73(fragments, "some", [$_mb_63((v_value) => $_mb_70($_mb_143($_mb_78(v_value, "length")) > 256))])), () => $_mb_70(!$_mb_144($_mb_78($_mb_80("Set", [required]), "size"), $_mb_78(required, "length")))), () => $_mb_70(!$_mb_144($_mb_78($_mb_80("Set", [forbidden]), "size"), $_mb_78(forbidden, "length")))))) {
          $panic("Use 1–20 unique literal fragments per case, each at most 256 characters.");
        }
        if ($_mb_139($_mb_73(required, "some", [$_mb_63((r) => $_mb_73(forbidden, "some", [$_mb_63((f) => $_mb_73(r, "includes", [f]))]))]))) {
          $panic("Contradictory checks: a required fragment contains a forbidden fragment.");
        }
        if ($_mb_139($_mb_73($_mb_78(state.val, "cases"), "some", [$_mb_63((v_value) => $_mb_70($_mb_144($_mb_73($_mb_78(v_value, "input"), "trim", []), $_mb_73($_mb_78(c, "input"), "trim", []))))]))) {
          $panic("This practice input is already in the rehearsal. Existing cases were kept.");
        }
        const vacant = $_mb_73($_mb_78(state.val, "cases"), "find", [$_mb_63((v_value) => $_mb_152($_mb_152($_mb_152($_mb_70($_mb_144($_mb_78(v_value, "kind"), $_mb_78(c, "kind"))), () => $_mb_70(!$_mb_139($_mb_78(v_value, "retained_from")))), () => $_mb_70(!$_mb_139($_mb_78(v_value, "practice_from")))), () => $_mb_73($_mb_73(csv_header, "slice", [$_mb_69(1)]), "every", [$_mb_63((k) => $_mb_70($_mb_144($_mb_149(v_value, k), $_mb_63(""))))])))]);
        if ($_mb_139($_mb_152($_mb_70(!$_mb_139(vacant)), () => $_mb_70($_mb_144($_mb_78($_mb_78(state.val, "cases"), "length"), $_mb_69(6)))))) {
          $panic("Keep at most six cases. Remove an unwanted case before adding this practice.");
        }
        const value = $_mb_148([$_mb_68(new $_mb_1([], 0)), c, $_mb_68(new $_mb_1([{ _0: "id", _1: $_mb_139(vacant) ? $_mb_78(vacant, "id") : $_mb_145($_mb_63("case-"), $_mb_78(state.val, "next_id")) }], 1))]);
        $_mb_67(edit, [$_mb_68(new $_mb_1([{ _0: "cases", _1: $_mb_139(vacant) ? $_mb_73($_mb_78(state.val, "cases"), "map", [$_mb_63((v_value) => $_mb_144($_mb_78(v_value, "id"), $_mb_78(vacant, "id")) ? value : v_value)]) : $_mb_83($_mb_147([$_mb_138($_mb_73($_mb_132("Array"), "from", [$_mb_78(state.val, "cases")])), $_mb_83([value])])) }, { _0: "next_id", _1: $_mb_139(vacant) ? $_mb_78(state.val, "next_id") : $_mb_145($_mb_78(state.val, "next_id"), $_mb_69(1)) }], 2))]);
        return $_mb_67(respond, [$_mb_68(new $_mb_1([{ _0: "notice", _1: $_mb_63("Added observed practice as an operator-reported case. Supply a fresh revised-guidance output, compare and stage through the existing named-review lane.") }], 1))]);
      }
      if ($_mb_139($_mb_151($_mb_70($_mb_144($_mb_78(action, "kind"), $_mb_63("csv_edit"))), () => $_mb_70($_mb_144($_mb_78(action, "kind"), $_mb_63("csv_clear")))))) {
        const value = $_mb_144($_mb_78(action, "kind"), $_mb_63("csv_clear")) ? $_mb_63("") : $_mb_78(action, "value");
        const error = $_mb_67(csv_input_error, [value]);
        $_mb_67(edit, [$_mb_68(new $_mb_1([{ _0: "intake", _1: $_mb_68(new $_mb_1([{ _0: "text", _1: $_mb_139(error) ? $_mb_78($_mb_67(intake, []), "text") : value }, { _0: "preview", _1: $_mb_60 }, { _0: "input_error", _1: $_mb_139(error) ? $_mb_145(error, $_mb_63(" Previous CSV text is kept; paste a valid replacement before previewing.")) : $_mb_63("") }], 3)) }], 1))]);
        return $_mb_67(respond, []);
      }
      const prepare_csv = $_mb_63(() => {
        const result = $_mb_67(parse_csv, [$_mb_78($_mb_67(intake, []), "text")]);
        let next_id = $_mb_78(state.val, "next_id");
        const candidates = $_mb_73($_mb_78(state.val, "cases"), "map", [$_mb_63((c) => $_mb_148([$_mb_68(new $_mb_1([], 0)), c, $_mb_68(new $_mb_1([], 0))]))]);
        const plan = $_mb_83([]);
        const _bind$2 = $_mb_146($_mb_78(result, "rows"));
        const _bind$3 = _bind$2.len;
        const _bind$4 = _bind$2.buf;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind$3) {
            const row = _bind$4[_];
            _L$2: {
              if (!$_mb_139($_mb_78(row, "value"))) {
                break _L$2;
              }
              const c = $_mb_78(row, "value");
              if ($_mb_139($_mb_73(candidates, "some", [$_mb_63((v_value) => $_mb_152($_mb_67(str, [$_mb_78(c, "input")]), () => $_mb_70($_mb_144($_mb_73($_mb_78(v_value, "input"), "trim", []), $_mb_73($_mb_78(c, "input"), "trim", [])))))]))) {
                $_mb_131($_mb_78(result, "errors"), "push", [$_mb_68(new $_mb_1([{ _0: "record", _1: $_mb_78(row, "record") }, { _0: "field", _1: $_mb_63("input") }, { _0: "message", _1: $_mb_63("This input duplicates a CSV or existing rehearsal case.") }], 3))]);
              }
              const vacant = $_mb_73(candidates, "find", [$_mb_63((v_value) => $_mb_152($_mb_152($_mb_70($_mb_144($_mb_78(v_value, "kind"), $_mb_78(c, "kind"))), () => $_mb_70(!$_mb_139($_mb_78(v_value, "retained_from")))), () => $_mb_73($_mb_73(csv_header, "slice", [$_mb_69(1)]), "every", [$_mb_63((k) => $_mb_70($_mb_144($_mb_149(v_value, k), $_mb_63(""))))])))]);
              let id;
              if ($_mb_139(vacant)) {
                id = $_mb_78(vacant, "id");
              } else {
                const _tmp$2 = $_mb_63("case-");
                const prior = next_id;
                next_id = $_mb_145(next_id, $_mb_69(1));
                next_id;
                id = $_mb_145(_tmp$2, prior);
              }
              const value = $_mb_148([$_mb_68(new $_mb_1([{ _0: "id", _1: id }], 1)), c, $_mb_68(new $_mb_1([], 0))]);
              if ($_mb_139(vacant)) {
                $_mb_150(candidates, $_mb_140($_mb_73(candidates, "indexOf", [vacant])), value);
              } else {
                $_mb_131(candidates, "push", [value]);
              }
              $_mb_131(plan, "push", [$_mb_68(new $_mb_1([{ _0: "record", _1: $_mb_78(row, "record") }, { _0: "id", _1: id }, { _0: "operation", _1: $_mb_139(vacant) ? $_mb_63("fill_empty") : $_mb_63("append") }, { _0: "value", _1: value }], 4))]);
              break _L$2;
            }
            _tmp = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if ($_mb_143($_mb_78(candidates, "length")) > 6) {
          $_mb_131($_mb_78(result, "errors"), "push", [$_mb_68(new $_mb_1([{ _0: "record", _1: $_mb_60 }, { _0: "field", _1: $_mb_63("capacity") }, { _0: "message", _1: $_mb_145($_mb_145($_mb_63("Import would leave "), $_mb_78(candidates, "length")), $_mb_63(" cases. Keep at most 6; remove unneeded manual cases first.")) }], 3))]);
        }
        return $_mb_148([$_mb_68(new $_mb_1([], 0)), result, $_mb_68(new $_mb_1([{ _0: "plan", _1: plan }, { _0: "cases", _1: candidates }, { _0: "next_id", _1: next_id }, { _0: "ready", _1: $_mb_152($_mb_78(result, "complete"), () => $_mb_70($_mb_144($_mb_78($_mb_78(result, "errors"), "length"), $_mb_69(0)))) }], 4))]);
      });
      if ($_mb_144($_mb_78(action, "kind"), $_mb_63("csv_preview"))) {
        if ($_mb_139($_mb_78($_mb_67(intake, []), "input_error"))) {
          $panic($_mb_140($_mb_78($_mb_67(intake, []), "input_error")));
        }
        const result = $_mb_67(prepare_csv, []);
        const binding = $_mb_67(csv_binding, []);
        $_mb_67(edit, [$_mb_68(new $_mb_1([{ _0: "intake", _1: $_mb_148([$_mb_68(new $_mb_1([], 0)), $_mb_67(intake, []), $_mb_68(new $_mb_1([{ _0: "preview", _1: $_mb_148([$_mb_68(new $_mb_1([{ _0: "binding", _1: binding }], 1)), result, $_mb_68(new $_mb_1([], 0))]) }], 1))]) }], 1))]);
        return $_mb_67(respond, []);
      }
      if ($_mb_144($_mb_78(action, "kind"), $_mb_63("csv_import"))) {
        if (!$_mb_139($_mb_67(csv_current, []))) {
          $panic("Preview the exact CSV and current rehearsal again before importing.");
        }
        const result = $_mb_67(prepare_csv, []);
        if ($_mb_139($_mb_151($_mb_70(!$_mb_139($_mb_78(result, "ready"))), () => $_mb_70(!$_mb_139($_mb_67(same_value, [$_mb_148([$_mb_68(new $_mb_1([{ _0: "binding", _1: $_mb_67(csv_binding, []) }], 1)), result, $_mb_68(new $_mb_1([], 0))]), $_mb_78($_mb_67(intake, []), "preview")])))))) {
          $panic("CSV has validation errors or the preview changed. Preview again; no cases were imported.");
        }
        $_mb_67(edit, [$_mb_68(new $_mb_1([{ _0: "cases", _1: $_mb_78(result, "cases") }, { _0: "next_id", _1: $_mb_78(result, "next_id") }, { _0: "intake", _1: $_mb_68(new $_mb_1([{ _0: "text", _1: $_mb_78($_mb_67(intake, []), "text") }, { _0: "preview", _1: $_mb_60 }, { _0: "input_error", _1: $_mb_63("") }], 3)) }], 3))]);
        return $_mb_67(respond, [$_mb_68(new $_mb_1([{ _0: "notice", _1: $_mb_145($_mb_145($_mb_63("Imported "), $_mb_78($_mb_78(result, "plan"), "length")), $_mb_63(" operator-reported cases. Existing authored and retained cases are kept. Edit, compare and stage through the ordinary revision review flow.")) }], 1))]);
      }
      if ($_mb_144($_mb_78(action, "kind"), $_mb_63("reuse"))) {
        const source = $_mb_67(remembered, [$_mb_78(action, "case_id")]);
        if (!$_mb_139($_mb_67(same_value, [$_mb_78($_mb_78(source, "retained_from"), "lesson"), $_mb_78($_mb_78(context, "binding"), "original")]))) {
          $panic("The remembered example belongs to another lesson.");
        }
        if ($_mb_139($_mb_73($_mb_78(state.val, "cases"), "some", [$_mb_63((c) => $_mb_152($_mb_78(c, "retained_from"), () => $_mb_67(same_value, [$_mb_78(c, "retained_from"), $_mb_78(source, "retained_from")])))]))) {
          $panic("This retained example is already in the rehearsal.");
        }
        if ($_mb_139($_mb_73($_mb_78(state.val, "cases"), "some", [$_mb_63((c) => $_mb_70($_mb_144($_mb_73($_mb_78(c, "input"), "trim", []), $_mb_73($_mb_78(source, "input"), "trim", []))))]))) {
          $panic("This example input is already in the rehearsal.");
        }
        const vacant = $_mb_73($_mb_78(state.val, "cases"), "find", [$_mb_63((c) => $_mb_152($_mb_152($_mb_70($_mb_144($_mb_78(c, "kind"), $_mb_63("useful"))), () => $_mb_70(!$_mb_139($_mb_78(c, "retained_from")))), () => $_mb_73($_mb_83([$_mb_63("name"), $_mb_63("input"), $_mb_63("original"), $_mb_63("revised"), $_mb_63("required"), $_mb_63("forbidden")]), "every", [$_mb_63((k) => $_mb_70($_mb_144($_mb_149(c, k), $_mb_63(""))))])))]);
        if ($_mb_139($_mb_152($_mb_70(!$_mb_139(vacant)), () => $_mb_70($_mb_144($_mb_78($_mb_78(state.val, "cases"), "length"), $_mb_69(6)))))) {
          $panic("Keep 2–6 cases, including room for a new adverse case. Remove a case before reusing another.");
        }
        const value = $_mb_148([$_mb_68(new $_mb_1([], 0)), source, $_mb_68(new $_mb_1([{ _0: "id", _1: $_mb_139(vacant) ? $_mb_78(vacant, "id") : $_mb_145($_mb_63("case-"), $_mb_78(state.val, "next_id")) }, { _0: "kind", _1: $_mb_63("useful") }, { _0: "revised", _1: $_mb_63("") }], 3))]);
        $_mb_67(edit, [$_mb_68(new $_mb_1([{ _0: "cases", _1: $_mb_139(vacant) ? $_mb_73($_mb_78(state.val, "cases"), "map", [$_mb_63((c) => $_mb_144($_mb_78(c, "id"), $_mb_78(vacant, "id")) ? value : c)]) : $_mb_83($_mb_147([$_mb_138($_mb_73($_mb_132("Array"), "from", [$_mb_78(state.val, "cases")])), $_mb_83([value])])) }, { _0: "next_id", _1: $_mb_139(vacant) ? $_mb_78(state.val, "next_id") : $_mb_145($_mb_78(state.val, "next_id"), $_mb_69(1)) }], 2))]);
        return $_mb_67(respond, []);
      }
      if ($_mb_144($_mb_78(action, "kind"), $_mb_63("add"))) {
        if ($_mb_144($_mb_78($_mb_78(state.val, "cases"), "length"), $_mb_69(6))) {
          $panic("Keep 2–6 contrasting cases; remove a case before adding another.");
        }
        if (!$_mb_139($_mb_73($_mb_83([$_mb_63("useful"), $_mb_63("adverse")]), "includes", [$_mb_78(action, "case_kind")]))) {
          $panic("Choose a known-useful or adverse case.");
        }
        $_mb_67(edit, [$_mb_68(new $_mb_1([{ _0: "cases", _1: $_mb_83($_mb_147([$_mb_138($_mb_73($_mb_132("Array"), "from", [$_mb_78(state.val, "cases")])), $_mb_83([$_mb_67(blank, [$_mb_145($_mb_63("case-"), $_mb_78(state.val, "next_id")), $_mb_78(action, "case_kind")])])])) }, { _0: "next_id", _1: $_mb_145($_mb_78(state.val, "next_id"), $_mb_69(1)) }], 2))]);
        return $_mb_67(respond, []);
      }
      if ($_mb_144($_mb_78(action, "kind"), $_mb_63("remove"))) {
        if ($_mb_144($_mb_78($_mb_78(state.val, "cases"), "length"), $_mb_69(2))) {
          $panic("Keep at least two contrasting cases.");
        }
        if (!$_mb_139($_mb_73($_mb_78(state.val, "cases"), "some", [$_mb_63((c) => $_mb_70($_mb_144($_mb_78(c, "id"), $_mb_78(action, "case_id"))))]))) {
          $panic("That case is no longer in this rehearsal.");
        }
        $_mb_67(edit, [$_mb_68(new $_mb_1([{ _0: "cases", _1: $_mb_73($_mb_78(state.val, "cases"), "filter", [$_mb_63((c) => $_mb_70(!$_mb_144($_mb_78(c, "id"), $_mb_78(action, "case_id"))))]) }], 1))]);
        return $_mb_67(respond, []);
      }
      if ($_mb_144($_mb_78(action, "kind"), $_mb_63("edit"))) {
        const limit = $_mb_139($_mb_73($_mb_83([$_mb_63("required"), $_mb_63("forbidden")]), "includes", [$_mb_78(action, "field")])) ? $_mb_69(5140) : $_mb_144($_mb_78(action, "field"), $_mb_63("name")) ? $_mb_69(256) : $_mb_69(8192);
        if ($_mb_139($_mb_151($_mb_70(!$_mb_144($_mb_63($_mb_154($_mb_78(action, "value"))), $_mb_63("string"))), () => $_mb_70($_mb_143($_mb_78($_mb_78(action, "value"), "length")) > $_mb_143(limit))))) {
          $panic($_mb_140($_mb_145($_mb_145($_mb_63("This field exceeds "), limit), $_mb_63(" characters; nothing was truncated."))));
        }
        if ($_mb_139($_mb_73($_mb_83([$_mb_63("guidance"), $_mb_63("rationale")]), "includes", [$_mb_78(action, "field")]))) {
          $_mb_67(edit, [$_mb_68(new $_mb_1([{ _0: $_mb_140($_mb_78(action, "field")), _1: $_mb_78(action, "value") }], 1))]);
        } else {
          if ($_mb_139($_mb_151($_mb_70(!$_mb_139($_mb_73($_mb_83([$_mb_63("name"), $_mb_63("input"), $_mb_63("original"), $_mb_63("revised"), $_mb_63("required"), $_mb_63("forbidden")]), "includes", [$_mb_78(action, "field")]))), () => $_mb_70(!$_mb_139($_mb_73($_mb_78(state.val, "cases"), "some", [$_mb_63((c) => $_mb_70($_mb_144($_mb_78(c, "id"), $_mb_78(action, "case_id"))))])))))) {
            $panic("Unknown case or field.");
          }
          if ($_mb_139($_mb_152($_mb_71($_mb_73($_mb_78(state.val, "cases"), "find", [$_mb_63((c) => $_mb_70($_mb_144($_mb_78(c, "id"), $_mb_78(action, "case_id"))))]), "retained_from"), () => $_mb_70(!$_mb_144($_mb_78(action, "field"), $_mb_63("revised")))))) {
            $panic("Retained input, baseline, name and checks are read-only. Remove the case to author a separate manual example.");
          }
          if ($_mb_139($_mb_152($_mb_71($_mb_73($_mb_78(state.val, "cases"), "find", [$_mb_63((c) => $_mb_70($_mb_144($_mb_78(c, "id"), $_mb_78(action, "case_id"))))]), "practice_from"), () => $_mb_73($_mb_83([$_mb_63("input"), $_mb_63("original")]), "includes", [$_mb_78(action, "field")])))) {
            $panic("Practice input and first response preserve the exact observation. Remove the case to author a separate manual example.");
          }
          $_mb_67(edit, [$_mb_68(new $_mb_1([{ _0: "cases", _1: $_mb_73($_mb_78(state.val, "cases"), "map", [$_mb_63((c) => $_mb_144($_mb_78(c, "id"), $_mb_78(action, "case_id")) ? $_mb_148([$_mb_68(new $_mb_1([], 0)), c, $_mb_68(new $_mb_1([{ _0: $_mb_140($_mb_78(action, "field")), _1: $_mb_78(action, "value") }], 1))]) : c)]) }], 1))]);
        }
        return $_mb_67(respond, []);
      }
      const evaluate = $_mb_63(() => {
        if (!$_mb_139($_mb_73($_mb_83([$_mb_78(state.val, "guidance"), $_mb_78(state.val, "rationale")]), "every", [$_mb_63((v_value) => $_mb_152($_mb_67(str, [v_value]), () => $_mb_70($_mb_143($_mb_78(v_value, "length")) <= 8192)))]))) {
          $panic("Supply revised guidance and your rationale, at most 8192 characters each.");
        }
        if ($_mb_144($_mb_78(state.val, "guidance"), $_mb_78(context, "original_guidance"))) {
          $panic("Revise the guidance before rehearsing this correction.");
        }
        if ($_mb_139($_mb_151($_mb_70(!$_mb_139($_mb_73($_mb_78(state.val, "cases"), "some", [$_mb_63((c) => $_mb_70($_mb_144($_mb_78(c, "kind"), $_mb_63("useful"))))]))), () => $_mb_70(!$_mb_139($_mb_73($_mb_78(state.val, "cases"), "some", [$_mb_63((c) => $_mb_70($_mb_144($_mb_78(c, "kind"), $_mb_63("adverse"))))])))))) {
          $panic("Include at least one known-useful case and one adverse case.");
        }
        if (!$_mb_144($_mb_78($_mb_80("Set", [$_mb_73($_mb_78(state.val, "cases"), "map", [$_mb_63((c) => $_mb_73($_mb_78(c, "input"), "trim", []))])]), "size"), $_mb_78($_mb_78(state.val, "cases"), "length"))) {
          $panic("Use distinct contrasting example inputs.");
        }
        const cases = $_mb_73($_mb_78(state.val, "cases"), "map", [$_mb_63((c) => {
          if ($_mb_139($_mb_78(c, "practice_from"))) {
            $_mb_67(validate_practice, [c]);
          }
          if ($_mb_139($_mb_78(c, "retained_from"))) {
            const source = $_mb_73($_mb_78(retained, "items"), "find", [$_mb_63((item) => $_mb_67(same_value, [$_mb_78(item, "retained_from"), $_mb_78(c, "retained_from")]))]);
            if ($_mb_139($_mb_151($_mb_151($_mb_70(!$_mb_139(source)), () => $_mb_70(!$_mb_144($_mb_78(c, "kind"), $_mb_63("useful")))), () => $_mb_70(!$_mb_139($_mb_73($_mb_83([$_mb_63("name"), $_mb_63("input"), $_mb_63("original"), $_mb_63("required"), $_mb_63("forbidden")]), "every", [$_mb_63((k) => $_mb_70($_mb_144($_mb_149(source, k), $_mb_149(c, k))))])))))) {
              $panic("A remembered baseline changed. Remove it and reuse the exact retained example.");
            }
          }
          if ($_mb_139($_mb_151($_mb_151($_mb_70(!$_mb_139($_mb_67(str, [$_mb_78(c, "name")]))), () => $_mb_70($_mb_143($_mb_78($_mb_78(c, "name"), "length")) > 256)), () => $_mb_70(!$_mb_139($_mb_73($_mb_83([$_mb_78(c, "input"), $_mb_78(c, "original"), $_mb_78(c, "revised")]), "every", [$_mb_63((v_value) => $_mb_152($_mb_67(str, [v_value]), () => $_mb_70($_mb_143($_mb_78(v_value, "length")) <= 8192)))])))))) {
            $panic("Name every case and supply its input and both outputs, at most 8192 characters each.");
          }
          const parse = $_mb_63((text$2) => {
            if ($_mb_143($_mb_78(text$2, "length")) > 5140) {
              $panic("Check text exceeds 5140 characters.");
            }
            return $_mb_73($_mb_73($_mb_73(text$2, "split", [$_mb_63("\n")]), "map", [$_mb_63((v_value) => $_mb_73(v_value, "trim", []))]), "filter", [$_mb_132("Boolean")]);
          });
          const required = $_mb_67(parse, [$_mb_78(c, "required")]);
          const forbidden = $_mb_67(parse, [$_mb_78(c, "forbidden")]);
          const fragments = $_mb_83($_mb_147([$_mb_138($_mb_73($_mb_132("Array"), "from", [required])), $_mb_138($_mb_73($_mb_132("Array"), "from", [forbidden]))]));
          if ($_mb_139($_mb_151($_mb_151($_mb_151($_mb_151($_mb_70(!$_mb_139($_mb_78(fragments, "length"))), () => $_mb_70($_mb_143($_mb_78(fragments, "length")) > 20)), () => $_mb_73(fragments, "some", [$_mb_63((v_value) => $_mb_70($_mb_143($_mb_78(v_value, "length")) > 256))])), () => $_mb_70(!$_mb_144($_mb_78($_mb_80("Set", [required]), "size"), $_mb_78(required, "length")))), () => $_mb_70(!$_mb_144($_mb_78($_mb_80("Set", [forbidden]), "size"), $_mb_78(forbidden, "length")))))) {
            $panic("Use 1–20 unique literal fragments per case, each at most 256 characters.");
          }
          if ($_mb_139($_mb_73(required, "some", [$_mb_63((r) => $_mb_73(forbidden, "some", [$_mb_63((f) => $_mb_73(r, "includes", [f]))]))]))) {
            $panic("Contradictory checks: a required fragment contains a forbidden fragment.");
          }
          const checks = $_mb_73($_mb_83($_mb_147([$_mb_138($_mb_73($_mb_132("Array"), "from", [$_mb_73(required, "map", [$_mb_63((text$2) => $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_63("required") }, { _0: "text", _1: text$2 }], 2)))])])), $_mb_138($_mb_73($_mb_132("Array"), "from", [$_mb_73(forbidden, "map", [$_mb_63((text$2) => $_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_63("forbidden") }, { _0: "text", _1: text$2 }], 2)))])]))])), "map", [$_mb_63((check) => $_mb_148([$_mb_68(new $_mb_1([], 0)), check, $_mb_68(new $_mb_1([{ _0: "original_passed", _1: $_mb_144($_mb_78(check, "kind"), $_mb_63("required")) ? $_mb_73($_mb_78(c, "original"), "includes", [$_mb_78(check, "text")]) : $_mb_70(!$_mb_139($_mb_73($_mb_78(c, "original"), "includes", [$_mb_78(check, "text")]))) }, { _0: "revised_passed", _1: $_mb_144($_mb_78(check, "kind"), $_mb_63("required")) ? $_mb_73($_mb_78(c, "revised"), "includes", [$_mb_78(check, "text")]) : $_mb_70(!$_mb_139($_mb_73($_mb_78(c, "revised"), "includes", [$_mb_78(check, "text")]))) }], 2))]))]);
          return $_mb_148([$_mb_68(new $_mb_1([], 0)), $_mb_139($_mb_78(c, "retained_from")) ? $_mb_68(new $_mb_1([{ _0: "retained_from", _1: $_mb_78(c, "retained_from") }], 1)) : $_mb_68(new $_mb_1([], 0)), $_mb_68(new $_mb_1([], 0)), $_mb_139($_mb_78(c, "practice_from")) ? $_mb_68(new $_mb_1([{ _0: "practice_from", _1: $_mb_78(c, "practice_from") }], 1)) : $_mb_68(new $_mb_1([], 0)), $_mb_68(new $_mb_1([{ _0: "id", _1: $_mb_78(c, "id") }, { _0: "kind", _1: $_mb_78(c, "kind") }, { _0: "name", _1: $_mb_78(c, "name") }, { _0: "input", _1: $_mb_78(c, "input") }, { _0: "original_output", _1: $_mb_78(c, "original") }, { _0: "revised_output", _1: $_mb_78(c, "revised") }, { _0: "checks", _1: checks }, { _0: "original_passed", _1: $_mb_78($_mb_73(checks, "filter", [$_mb_63((c$2) => $_mb_78(c$2, "original_passed"))]), "length") }, { _0: "revised_passed", _1: $_mb_78($_mb_73(checks, "filter", [$_mb_63((c$2) => $_mb_78(c$2, "revised_passed"))]), "length") }, { _0: "total", _1: $_mb_78(checks, "length") }, { _0: "regressions", _1: $_mb_78($_mb_73(checks, "filter", [$_mb_63((c$2) => $_mb_152($_mb_78(c$2, "original_passed"), () => $_mb_70(!$_mb_139($_mb_78(c$2, "revised_passed")))))]), "length") }], 11))]);
        })]);
        const ready = $_mb_152($_mb_152($_mb_73($_mb_73(cases, "filter", [$_mb_63((c) => $_mb_70($_mb_144($_mb_78(c, "kind"), $_mb_63("useful"))))]), "every", [$_mb_63((c) => $_mb_70($_mb_144($_mb_78(c, "original_passed"), $_mb_78(c, "total"))))]), () => $_mb_73(cases, "every", [$_mb_63((c) => $_mb_70($_mb_144($_mb_78(c, "revised_passed"), $_mb_78(c, "total"))))])), () => $_mb_73(cases, "some", [$_mb_63((c) => $_mb_152($_mb_70($_mb_144($_mb_78(c, "kind"), $_mb_63("adverse"))), () => $_mb_70($_mb_143($_mb_78(c, "original_passed")) < $_mb_143($_mb_78(c, "total")))))]));
        return $_mb_68(new $_mb_1([{ _0: "cases", _1: cases }, { _0: "ready", _1: ready }, { _0: "model_executed", _1: $_mb_70(false) }, { _0: "factual_review_complete", _1: $_mb_70(false) }, { _0: "activation_authorized", _1: $_mb_70(false) }, { _0: "evaluation_kind", _1: $_mb_63("operator_supplied_literal_revision_rehearsal") }], 6));
      });
      if ($_mb_144($_mb_78(action, "kind"), $_mb_63("compare"))) {
        const result = $_mb_67(evaluate, []);
        state.val = $_mb_148([$_mb_68(new $_mb_1([], 0)), state.val, $_mb_68(new $_mb_1([{ _0: "intake", _1: $_mb_148([$_mb_68(new $_mb_1([], 0)), $_mb_67(intake, []), $_mb_68(new $_mb_1([{ _0: "preview", _1: $_mb_60 }], 1))]) }, { _0: "revision", _1: $_mb_145($_mb_78(state.val, "revision"), $_mb_69(1)) }, { _0: "preview", _1: $_mb_148([$_mb_68(new $_mb_1([{ _0: "binding", _1: $_mb_67(fingerprint, []) }], 1)), result, $_mb_68(new $_mb_1([], 0))]) }, { _0: "staged", _1: $_mb_70(false) }], 4))]);
        return $_mb_67(respond, []);
      }
      if ($_mb_144($_mb_78(action, "kind"), $_mb_63("stage"))) {
        if ($_mb_139($_mb_78(state.val, "staged"))) {
          return $_mb_67(respond, []);
        }
        if (!$_mb_139($_mb_67(preview_current, []))) {
          $panic("Compare this exact guidance, rationale, cases and checks before staging.");
        }
        const result = $_mb_67(evaluate, []);
        if (!$_mb_139($_mb_67(same_value, [$_mb_148([$_mb_68(new $_mb_1([], 0)), result, $_mb_68(new $_mb_1([{ _0: "binding", _1: $_mb_67(fingerprint, []) }], 1))]), $_mb_78(state.val, "preview")]))) {
          $panic("Recompare the exact supplied cases before staging.");
        }
        if (!$_mb_139($_mb_78(result, "ready"))) {
          $panic("Preserve all known-useful baseline checks, pass every revised check, and fix at least one adverse baseline failure before staging.");
        }
        const report = $_mb_148([$_mb_68(new $_mb_1([], 0)), result, $_mb_68(new $_mb_1([{ _0: "source_lesson", _1: $_mb_78($_mb_78(context, "binding"), "original") }, { _0: "original_guidance", _1: $_mb_78(context, "original_guidance") }, { _0: "revised_guidance", _1: $_mb_78(state.val, "guidance") }, { _0: "operator_rationale", _1: $_mb_78(state.val, "rationale") }], 4))]);
        const reason = $_mb_145($_mb_63("Operator-reported contrasting-case rehearsal. Supplied outputs and case labels are unverified; literal matches do not demonstrate generalization or a model run. Named-human review is still required.\n"), $_mb_73($_mb_132("JSON"), "stringify", [report, $_mb_60, $_mb_69(2)]));
        const stage = $_mb_68(new $_mb_1([{ _0: "guidance", _1: $_mb_78(state.val, "guidance") }, { _0: "reason", _1: reason }], 2));
        state.val = $_mb_148([$_mb_68(new $_mb_1([], 0)), state.val, $_mb_68(new $_mb_1([{ _0: "intake", _1: $_mb_148([$_mb_68(new $_mb_1([], 0)), $_mb_67(intake, []), $_mb_68(new $_mb_1([{ _0: "preview", _1: $_mb_60 }], 1))]) }, { _0: "revision", _1: $_mb_145($_mb_78(state.val, "revision"), $_mb_69(1)) }, { _0: "staged", _1: $_mb_70(true) }, { _0: "preview", _1: $_mb_60 }, { _0: "binding", _1: $_mb_148([$_mb_68(new $_mb_1([], 0)), $_mb_78(context, "binding"), $_mb_68(new $_mb_1([{ _0: "fields", _1: $_mb_148([$_mb_68(new $_mb_1([], 0)), $_mb_78($_mb_78(context, "binding"), "fields"), $_mb_68(new $_mb_1([], 0)), stage, $_mb_68(new $_mb_1([], 0))]) }], 1))]) }], 5))]);
        return $_mb_73($_mb_132("JSON"), "stringify", [$_mb_68(new $_mb_1([{ _0: "state", _1: state.val }, { _0: "stage", _1: stage }, { _0: "current", _1: $_mb_70(true) }, { _0: "preview_current", _1: $_mb_70(false) }, { _0: "eligible", _1: $_mb_70(true) }], 5))]);
      }
      return $panic("Unknown rehearsal action.");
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
  return $_mb_73($_mb_132("JSON"), "stringify", [$_mb_68(new $_mb_1([{ _0: "state", _1: state.val }, { _0: "current", _1: $_mb_70(false) }, { _0: "preview_current", _1: $_mb_70(false) }, { _0: "error", _1: $_mb_67($_mb_132("String"), [$_mb_151($_mb_78(error, "message"), () => error)]) }], 4))]);
}
function $_mb_158(text, environment) {
  const canonical = $_mb_63((v_value) => $_mb_73($_mb_132("JSON"), "stringify", [v_value, $_mb_63((__value, x) => $_mb_139($_mb_152($_mb_152(x, () => $_mb_70($_mb_144($_mb_63($_mb_154(x)), $_mb_63("object")))), () => $_mb_70(!$_mb_139($_mb_73($_mb_132("Array"), "isArray", [x]))))) ? $_mb_73($_mb_132("Object"), "fromEntries", [$_mb_73($_mb_73($_mb_73($_mb_132("Object"), "keys", [x]), "sort", []), "map", [$_mb_63((k) => $_mb_83([k, $_mb_149(x, k)]))])]) : x)]));
  const same_value = $_mb_63((a, b) => $_mb_70($_mb_144($_mb_67(canonical, [a]), $_mb_67(canonical, [b]))));
  const object = $_mb_63((v_value) => $_mb_152($_mb_152($_mb_70(!!$_mb_139(v_value)), () => $_mb_70($_mb_144($_mb_63($_mb_154(v_value)), $_mb_63("object")))), () => $_mb_70(!$_mb_139($_mb_73($_mb_132("Array"), "isArray", [v_value])))));
  const fields = $_mb_83([$_mb_63("title"), $_mb_63("version"), $_mb_63("guidance"), $_mb_63("reason"), $_mb_63("applicability"), $_mb_63("invalidation")]);
  const texts = $_mb_83([$_mb_63("name"), $_mb_63("input"), $_mb_63("original"), $_mb_63("revised"), $_mb_63("required"), $_mb_63("forbidden")]);
  const limit = $_mb_69(524288);
  const check_text = $_mb_63((v_value, n) => $_mb_152($_mb_70($_mb_144($_mb_63($_mb_154(v_value)), $_mb_63("string"))), () => $_mb_70($_mb_143($_mb_78(v_value, "length")) <= $_mb_143(n))));
  const exact = $_mb_63((v_value, keys) => $_mb_152($_mb_152($_mb_67(object, [v_value]), () => $_mb_73($_mb_73($_mb_132("Object"), "keys", [v_value]), "every", [$_mb_63((k) => $_mb_73(keys, "includes", [k]))])), () => $_mb_73(keys, "every", [$_mb_63((k) => $_mb_73($_mb_132("Object"), "hasOwn", [v_value, k]))])));
  const source = $_mb_63((context) => {
    const group_32124 = $_mb_78(context, "binding");
    const original = $_mb_71(group_32124, "original");
    const record = $_mb_71(group_32124, "record");
    const current = $_mb_71(group_32124, "current");
    const head = $_mb_71(group_32124, "head");
    const accepted_reviews = $_mb_71(group_32124, "accepted_reviews");
    const reviews = $_mb_71(group_32124, "reviews");
    return $_mb_67(canonical, [$_mb_68(new $_mb_1([{ _0: "original", _1: original }, { _0: "record", _1: record }, { _0: "current", _1: current }, { _0: "head", _1: head }, { _0: "accepted_reviews", _1: accepted_reviews }, { _0: "reviews", _1: reviews }], 6))]);
  });
  const validate = $_mb_63((d) => {
    if ($_mb_139($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_70(!$_mb_139($_mb_67(exact, [d, $_mb_83([$_mb_63("schema"), $_mb_63("workspace"), $_mb_63("lesson_id"), $_mb_63("source"), $_mb_63("fields"), $_mb_63("rehearsal")])]))), () => $_mb_70(!$_mb_144($_mb_78(d, "schema"), $_mb_63("moonbook.correction-draft.v1")))), () => $_mb_70(!$_mb_139($_mb_67(check_text, [$_mb_78(d, "workspace"), $_mb_69(8192)])))), () => $_mb_70(!$_mb_139($_mb_73($_mb_78(d, "workspace"), "trim", [])))), () => $_mb_70(!$_mb_139($_mb_67(check_text, [$_mb_78(d, "lesson_id"), $_mb_69(1024)])))), () => $_mb_70(!$_mb_139($_mb_73($_mb_78(d, "lesson_id"), "trim", [])))), () => $_mb_70(!$_mb_139($_mb_67(check_text, [$_mb_78(d, "source"), $_mb_69(262144)])))), () => $_mb_70(!$_mb_139($_mb_78($_mb_78(d, "source"), "length")))))) {
      $panic("Saved correction has an unsupported format. It was not restored.");
    }
    if ($_mb_139($_mb_151($_mb_70(!$_mb_139($_mb_67(exact, [$_mb_78(d, "fields"), fields]))), () => $_mb_73(fields, "some", [$_mb_63((k) => $_mb_70(!$_mb_139($_mb_67(check_text, [$_mb_149($_mb_78(d, "fields"), k), $_mb_144(k, $_mb_63("reason")) ? $_mb_69(262144) : $_mb_69(8192)]))))])))) {
      $panic("Saved revision fields are malformed or oversized. Nothing was truncated.");
    }
    const r = $_mb_78(d, "rehearsal");
    if ($_mb_139($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_70(!$_mb_139($_mb_67(exact, [r, $_mb_83([$_mb_63("guidance"), $_mb_63("rationale"), $_mb_63("cases"), $_mb_63("intake")])]))), () => $_mb_70(!$_mb_139($_mb_67(check_text, [$_mb_78(r, "guidance"), $_mb_69(8192)])))), () => $_mb_70(!$_mb_139($_mb_67(check_text, [$_mb_78(r, "rationale"), $_mb_69(8192)])))), () => $_mb_70(!$_mb_139($_mb_67(check_text, [$_mb_78(r, "intake"), $_mb_69(131072)])))), () => $_mb_70(!$_mb_139($_mb_73($_mb_132("Array"), "isArray", [$_mb_78(r, "cases")])))), () => $_mb_70($_mb_143($_mb_78($_mb_78(r, "cases"), "length")) < 2)), () => $_mb_70($_mb_143($_mb_78($_mb_78(r, "cases"), "length")) > 6)))) {
      $panic("Saved rehearsal is malformed or oversized. Nothing was truncated.");
    }
    const _bind = $_mb_146($_mb_78(r, "cases"));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const c = _bind$3[_];
        if ($_mb_139($_mb_151($_mb_151($_mb_151($_mb_70(!$_mb_139($_mb_67(object, [c]))), () => $_mb_73($_mb_73($_mb_132("Object"), "keys", [c]), "some", [$_mb_63((k) => $_mb_70(!$_mb_139($_mb_73($_mb_83($_mb_147([$_mb_83([$_mb_63("kind")]), $_mb_138($_mb_73($_mb_132("Array"), "from", [texts])), $_mb_83([$_mb_63("retained_from")]), $_mb_83([$_mb_63("practice_from")])])), "includes", [k]))))])), () => $_mb_70(!$_mb_139($_mb_73($_mb_83([$_mb_63("useful"), $_mb_63("adverse")]), "includes", [$_mb_78(c, "kind")])))), () => $_mb_73(texts, "some", [$_mb_63((k) => $_mb_70(!$_mb_139($_mb_67(check_text, [$_mb_149(c, k), $_mb_144(k, $_mb_63("name")) ? $_mb_69(256) : $_mb_139($_mb_73($_mb_83([$_mb_63("required"), $_mb_63("forbidden")]), "includes", [k])) ? $_mb_69(5140) : $_mb_69(8192)]))))])))) {
          $panic("Saved case is malformed or oversized. Nothing was truncated.");
        }
        if ($_mb_139($_mb_152($_mb_73($_mb_132("Object"), "hasOwn", [c, $_mb_63("retained_from")]), () => $_mb_151($_mb_70(!$_mb_139($_mb_67(object, [$_mb_78(c, "retained_from")]))), () => $_mb_70($_mb_143($_mb_78($_mb_67(canonical, [$_mb_78(c, "retained_from")]), "length")) > 32768))))) {
          $panic("Saved retained-example reference is malformed.");
        }
        if ($_mb_139($_mb_73($_mb_132("Object"), "hasOwn", [c, $_mb_63("practice_from")]))) {
          const p = $_mb_78(c, "practice_from");
          if ($_mb_139($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_70(!$_mb_139($_mb_67(object, [p]))), () => $_mb_70(!$_mb_144($_mb_78(p, "schema"), $_mb_63("moonbook.practice-correction-source.v1")))), () => $_mb_70(!$_mb_144($_mb_78(p, "operator_reported"), $_mb_70(true)))), () => $_mb_70(!$_mb_144($_mb_78(p, "model_executed"), $_mb_70(false)))), () => $_mb_70(!$_mb_144($_mb_78(p, "exercise"), $_mb_78(c, "input")))), () => $_mb_70(!$_mb_144($_mb_78(p, "first_response"), $_mb_78(c, "original")))), () => $_mb_70(!$_mb_139($_mb_67(object, [$_mb_78(p, "lesson")])))), () => $_mb_70(!$_mb_139($_mb_67(check_text, [$_mb_78(p, "learner"), $_mb_69(256)])))), () => $_mb_73($_mb_83([$_mb_63("objective"), $_mb_63("exercise"), $_mb_63("first_response"), $_mb_63("after_feedback_response"), $_mb_63("feedback"), $_mb_63("next_practice")]), "some", [$_mb_63((k) => $_mb_70(!$_mb_139($_mb_67(check_text, [$_mb_149(p, k), $_mb_69(16384)]))))])), () => $_mb_70($_mb_143($_mb_78($_mb_67(canonical, [p]), "length")) > $_mb_143(limit))))) {
            $panic("Saved practice source is malformed or no longer matches its exact input and first response.");
          }
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if ($_mb_143($_mb_78($_mb_67(canonical, [d]), "length")) > $_mb_143(limit)) {
      $panic("Correction exceeds the 524288-character browser draft limit. Nothing was truncated.");
    }
    return d;
  });
  const parse = $_mb_63((raw) => {
    if ($_mb_139($_mb_151($_mb_70(!$_mb_144($_mb_63($_mb_154(raw)), $_mb_63("string"))), () => $_mb_70($_mb_143($_mb_78(raw, "length")) > $_mb_143(limit))))) {
      $panic("Saved correction is oversized or unreadable.");
    }
    return $_mb_67(validate, [$_mb_73($_mb_132("JSON"), "parse", [raw])]);
  });
  let _try_err;
  _L: {
    const _bind = $_mb_135(() => {
      const q = $_mb_73($_mb_132("JSON"), "parse", [text]);
      const operation = $_mb_71(q, "operation");
      const workspace = $_mb_71(q, "workspace");
      const lesson_id = $_mb_71(q, "lesson_id");
      const context = $_mb_71(q, "context");
      if ($_mb_139($_mb_151($_mb_151($_mb_151($_mb_70(!$_mb_139($_mb_67(check_text, [workspace, $_mb_69(8192)]))), () => $_mb_70(!$_mb_139($_mb_73(workspace, "trim", [])))), () => $_mb_70(!$_mb_139($_mb_67(check_text, [lesson_id, $_mb_69(1024)])))), () => $_mb_70(!$_mb_139($_mb_73(lesson_id, "trim", [])))))) {
        $panic("Open a saved Book workspace and exact lesson before using browser drafts.");
      }
      const key = $_mb_145($_mb_63("moonbook.correction-draft.v1:"), $_mb_67($_mb_132("encodeURIComponent"), [$_mb_67(canonical, [$_mb_68(new $_mb_1([{ _0: "workspace", _1: workspace }, { _0: "lesson_id", _1: lesson_id }], 2))])]));
      const storage = $_mb_78(environment, "localStorage");
      if (!$_mb_139(storage)) {
        $panic("Browser storage is unavailable. Keep this tab open; nothing was saved.");
      }
      const raw = $_mb_73(storage, "getItem", [key]);
      const inspect = $_mb_63(() => {
        if ($_mb_144(raw, $_mb_60)) {
          return $_mb_68(new $_mb_1([{ _0: "raw", _1: $_mb_60 }, { _0: "draft", _1: $_mb_60 }, { _0: "problem", _1: $_mb_63("") }, { _0: "notice", _1: $_mb_63("No correction is saved for this Book and lesson on this browser.") }], 4));
        }
        let _try_err$2;
        _L$2: {
          const _bind$2 = $_mb_135(() => {
            const draft = $_mb_67(parse, [raw]);
            if ($_mb_139($_mb_151($_mb_70(!$_mb_144($_mb_78(draft, "workspace"), workspace)), () => $_mb_70(!$_mb_144($_mb_78(draft, "lesson_id"), lesson_id))))) {
              $panic("Saved correction belongs to another Book or lesson.");
            }
            return $_mb_68(new $_mb_1([{ _0: "raw", _1: raw }, { _0: "draft", _1: draft }, { _0: "problem", _1: $_mb_63("") }, { _0: "notice", _1: $_mb_63("Saved correction found. Resume only into a fresh revision of the same current lesson, or replace it explicitly.") }], 4));
          });
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            return _ok._0;
          } else {
            const _err = _bind$2;
            _try_err$2 = _err._0;
            break _L$2;
          }
        }
        const error = $_mb_155(_try_err$2);
        return $_mb_68(new $_mb_1([{ _0: "raw", _1: raw }, { _0: "draft", _1: $_mb_60 }, { _0: "problem", _1: $_mb_67($_mb_132("String"), [$_mb_151($_mb_78(error, "message"), () => error)]) }, { _0: "notice", _1: $_mb_63("The saved correction cannot be resumed. Your open work and saved bytes are kept.") }], 4));
      });
      if ($_mb_144(operation, $_mb_63("read"))) {
        return $_mb_73($_mb_132("JSON"), "stringify", [$_mb_68(new $_mb_1([{ _0: "recovery", _1: $_mb_67(inspect, []) }], 1))]);
      }
      const expected = $_mb_72($_mb_71($_mb_78(q, "recovery"), "raw"), () => $_mb_60);
      if (!$_mb_144(raw, expected)) {
        $panic("The saved correction changed or has not been checked. Check saved correction again before replacing, resuming or removing it. Your open work is kept.");
      }
      if ($_mb_144(operation, $_mb_63("forget"))) {
        if ($_mb_144(raw, $_mb_60)) {
          $panic("There is no checked saved correction to remove.");
        }
        $_mb_131(storage, "removeItem", [key]);
        if (!$_mb_144($_mb_73(storage, "getItem", [key]), $_mb_60)) {
          $panic("Browser storage did not confirm removal. Check saved correction again.");
        }
        return $_mb_73($_mb_132("JSON"), "stringify", [$_mb_68(new $_mb_1([{ _0: "recovery", _1: $_mb_68(new $_mb_1([{ _0: "raw", _1: $_mb_60 }, { _0: "draft", _1: $_mb_60 }, { _0: "problem", _1: $_mb_63("") }, { _0: "notice", _1: $_mb_63("Saved browser copy removed. Your open correction and accepted guidance are unchanged.") }], 4)) }], 1))]);
      }
      if ($_mb_139($_mb_151($_mb_70(!$_mb_139(context)), () => $_mb_70(!$_mb_144($_mb_78(context, "eligible"), $_mb_70(true)))))) {
        $panic("Refresh history and revise the exact current, named-human accepted lesson first.");
      }
      if ($_mb_144(operation, $_mb_63("save"))) {
        if ($_mb_139($_mb_151($_mb_70(!$_mb_139($_mb_78(q, "current"))), () => $_mb_70(!$_mb_139($_mb_78(q, "rehearsal")))))) {
          $panic("Start a current contrasting-case rehearsal before saving a browser correction draft.");
        }
        const r = $_mb_78(q, "rehearsal");
        const draft = $_mb_67(validate, [$_mb_68(new $_mb_1([{ _0: "schema", _1: $_mb_63("moonbook.correction-draft.v1") }, { _0: "workspace", _1: workspace }, { _0: "lesson_id", _1: lesson_id }, { _0: "source", _1: $_mb_67(source, [context]) }, { _0: "fields", _1: $_mb_73($_mb_132("Object"), "fromEntries", [$_mb_73(fields, "map", [$_mb_63((k) => $_mb_83([k, $_mb_149($_mb_78(q, "fields"), k)]))])]) }, { _0: "rehearsal", _1: $_mb_68(new $_mb_1([{ _0: "guidance", _1: $_mb_78(r, "guidance") }, { _0: "rationale", _1: $_mb_78(r, "rationale") }, { _0: "cases", _1: $_mb_73($_mb_78(r, "cases"), "map", [$_mb_63((c) => $_mb_148([$_mb_68(new $_mb_1([{ _0: "kind", _1: $_mb_78(c, "kind") }], 1)), $_mb_73($_mb_132("Object"), "fromEntries", [$_mb_73(texts, "map", [$_mb_63((k) => $_mb_83([k, $_mb_149(c, k)]))])]), $_mb_68(new $_mb_1([], 0)), $_mb_139($_mb_78(c, "retained_from")) ? $_mb_68(new $_mb_1([{ _0: "retained_from", _1: $_mb_78(c, "retained_from") }], 1)) : $_mb_68(new $_mb_1([], 0)), $_mb_68(new $_mb_1([], 0)), $_mb_139($_mb_78(c, "practice_from")) ? $_mb_68(new $_mb_1([{ _0: "practice_from", _1: $_mb_78(c, "practice_from") }], 1)) : $_mb_68(new $_mb_1([], 0)), $_mb_68(new $_mb_1([], 0))]))]) }, { _0: "intake", _1: $_mb_72($_mb_71($_mb_78(r, "intake"), "text"), () => $_mb_63("")) }], 4)) }], 6))]);
        const saved = $_mb_67(canonical, [draft]);
        $_mb_131(storage, "setItem", [key, saved]);
        if (!$_mb_144($_mb_73(storage, "getItem", [key]), saved)) {
          $panic("Browser storage did not confirm this save. Keep this tab open and check the saved copy.");
        }
        return $_mb_73($_mb_132("JSON"), "stringify", [$_mb_68(new $_mb_1([{ _0: "recovery", _1: $_mb_68(new $_mb_1([{ _0: "raw", _1: saved }, { _0: "draft", _1: draft }, { _0: "problem", _1: $_mb_63("") }, { _0: "notice", _1: $_mb_63("Correction draft saved on this browser. Resume from this lesson history after reload; compare and stage again before named-human review.") }], 4)) }], 1))]);
      }
      if ($_mb_144(operation, $_mb_63("resume"))) {
        if ($_mb_139($_mb_151($_mb_70(!$_mb_139($_mb_78(q, "pristine"))), () => $_mb_70(!$_mb_144($_mb_78(q, "rehearsal"), $_mb_60))))) {
          $panic("Close your open change draft and start a fresh revision before resuming. Your current edits were not replaced.");
        }
        if ($_mb_144(raw, $_mb_60)) {
          $panic("There is no saved correction to resume.");
        }
        const d = $_mb_67(parse, [raw]);
        if ($_mb_139($_mb_151($_mb_151($_mb_70(!$_mb_144($_mb_78(d, "workspace"), workspace)), () => $_mb_70(!$_mb_144($_mb_78(d, "lesson_id"), lesson_id))), () => $_mb_70(!$_mb_144($_mb_78(d, "source"), $_mb_67(source, [context])))))) {
          $panic("The lesson, current version, history or reviews changed. Saved correction is kept, but cannot be resumed against different accepted guidance.");
        }
        const retained = $_mb_72($_mb_71($_mb_78(q, "retained"), "items"), () => $_mb_83([]));
        const _bind$2 = $_mb_146($_mb_78($_mb_78(d, "rehearsal"), "cases"));
        const _bind$3 = _bind$2.len;
        const _bind$4 = _bind$2.buf;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind$3) {
            const c = _bind$4[_];
            if ($_mb_139($_mb_78(c, "retained_from"))) {
              const original = $_mb_73(retained, "find", [$_mb_63((v_value) => $_mb_67(same_value, [$_mb_78(v_value, "retained_from"), $_mb_78(c, "retained_from")]))]);
              if ($_mb_139($_mb_151($_mb_151($_mb_70(!$_mb_139(original)), () => $_mb_70(!$_mb_144($_mb_78(c, "kind"), $_mb_63("useful")))), () => $_mb_70(!$_mb_139($_mb_73($_mb_83([$_mb_63("name"), $_mb_63("input"), $_mb_63("original"), $_mb_63("required"), $_mb_63("forbidden")]), "every", [$_mb_63((k) => $_mb_70($_mb_144($_mb_149(original, k), $_mb_149(c, k))))])))))) {
                $panic("A saved retained example no longer matches current lesson evidence. Nothing was restored.");
              }
            }
            _tmp = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$5 = $_mb_146($_mb_78($_mb_78(d, "rehearsal"), "cases"));
        const _bind$6 = _bind$5.len;
        const _bind$7 = _bind$5.buf;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$6) {
            const c = _bind$7[_];
            if ($_mb_139($_mb_152($_mb_78(c, "practice_from"), () => $_mb_151($_mb_70(!$_mb_139($_mb_67(same_value, [$_mb_78($_mb_78($_mb_78(c, "practice_from"), "lesson"), "reference"), $_mb_78($_mb_78(context, "binding"), "original")]))), () => $_mb_70(!$_mb_144($_mb_78($_mb_78($_mb_78(c, "practice_from"), "lesson"), "guidance"), $_mb_78(context, "original_guidance"))))))) {
              $panic("Saved practice belongs to different original guidance. Nothing was restored.");
            }
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const binding = $_mb_148([$_mb_68(new $_mb_1([], 0)), $_mb_78(context, "binding"), $_mb_68(new $_mb_1([{ _0: "fields", _1: $_mb_73($_mb_132("Object"), "fromEntries", [$_mb_73($_mb_83([$_mb_63("guidance"), $_mb_63("reason"), $_mb_63("applicability"), $_mb_63("invalidation")]), "map", [$_mb_63((k) => $_mb_83([k, $_mb_149($_mb_78(d, "fields"), k)]))])]) }], 1))]);
        const rehearsal = $_mb_68(new $_mb_1([{ _0: "revision", _1: $_mb_69(0) }, { _0: "binding", _1: binding }, { _0: "guidance", _1: $_mb_78($_mb_78(d, "rehearsal"), "guidance") }, { _0: "rationale", _1: $_mb_78($_mb_78(d, "rehearsal"), "rationale") }, { _0: "cases", _1: $_mb_73($_mb_78($_mb_78(d, "rehearsal"), "cases"), "map", [$_mb_63((c, i) => $_mb_148([$_mb_68(new $_mb_1([{ _0: "id", _1: $_mb_145($_mb_63("case-"), $_mb_145(i, $_mb_69(1))) }], 1)), c, $_mb_68(new $_mb_1([], 0))]))]) }, { _0: "next_id", _1: $_mb_145($_mb_78($_mb_78($_mb_78(d, "rehearsal"), "cases"), "length"), $_mb_69(1)) }, { _0: "preview", _1: $_mb_60 }, { _0: "staged", _1: $_mb_70(false) }, { _0: "intake", _1: $_mb_68(new $_mb_1([{ _0: "text", _1: $_mb_78($_mb_78(d, "rehearsal"), "intake") }, { _0: "preview", _1: $_mb_60 }, { _0: "input_error", _1: $_mb_63("") }], 3)) }], 9));
        return $_mb_73($_mb_132("JSON"), "stringify", [$_mb_68(new $_mb_1([{ _0: "fields", _1: $_mb_78(d, "fields") }, { _0: "rehearsal", _1: rehearsal }, { _0: "recovery", _1: $_mb_68(new $_mb_1([{ _0: "raw", _1: raw }, { _0: "draft", _1: d }, { _0: "problem", _1: $_mb_63("") }, { _0: "notice", _1: $_mb_63("Correction resumed as editable text. Compare the supplied cases and stage again before saving for named-human review. The saved browser copy remains available.") }], 4)) }], 3))]);
      }
      return $panic("Unsupported correction draft operation.");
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
  return $_mb_73($_mb_132("JSON"), "stringify", [$_mb_68(new $_mb_1([{ _0: "error", _1: $_mb_145($_mb_63("Browser correction: "), $_mb_67($_mb_132("String"), [$_mb_151($_mb_78(error, "message"), () => error)])) }], 1))]);
}
function $_mb_159(_tmp) {
  return dirname$881(_tmp);
}
function $_mb_160(_tmp) {
  return createRequire$883(_tmp);
}
function $_mb_161(item, path) {
  let node = item;
  const _it = $_mb_110(path, $_mb_55);
  while (true) {
    const _bind = $_mb_91(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _key = _Some;
      node = $_mb_78(node, $_mb_93(_key));
      continue;
    }
  }
  return node;
}
function $_mb_58(path) {
  const load = $_mb_160($_mb_115($_mb_161($_mb_132("process"), "argv"), 1));
  return $_mb_120(load, [path]);
}
function $_mb_162(item) {
  return item;
}
function $_mb_163(entries) {
  const result = $_mb_16();
  const _bind = entries.len;
  const _bind$2 = entries.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const _foreach_element = _bind$2[_];
      const _key = _foreach_element._0;
      const _value = _foreach_element._1;
      $_mb_128(result, _key, _value);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function $_mb_76() {
  const path = $_mb_115($_mb_161($_mb_132("process"), "argv"), 1);
  const url = $_mb_73($_mb_58("node:url"), "pathToFileURL", [$_mb_162(path)]);
  return $_mb_163(new $_mb_1([{ _0: "url", _1: $_mb_161(url, "href") }, { _0: "dirname", _1: $_mb_162($_mb_159(path)) }], 2));
}
function $_mb_62(name, arg_1) {
  const globals = $_mb_153(arg_1, () => $_mb_68(new $_mb_1([], 0)));
  const _bind = $_mb_140(name);
  let fn_value;
  switch (_bind) {
    case "lesson_revision_rehearsal_state": {
      fn_value = $_mb_63($_mb_157);
      break;
    }
    case "lesson_correction_draft_storage": {
      fn_value = $_mb_63((text) => $_mb_158(text, globals));
      break;
    }
    default: {
      fn_value = $panic("Unknown production reducer");
    }
  }
  return $_mb_63((q) => $_mb_73($_mb_132("JSON"), "parse", [$_mb_67(fn_value, [$_mb_73($_mb_132("JSON"), "stringify", [q])])]));
}
function $_mb_164() {
  $_mb_73($_mb_65, "equal", [$_mb_73($_mb_73($_mb_67($_mb_81, [$_mb_63("sha256")]), "update", [$_mb_79]), "digest", [$_mb_63("hex")]), $_mb_74]);
  let context = $_mb_67($_mb_82, []);
  let s = $_mb_71($_mb_67($_mb_66, [$_mb_60, $_mb_63("begin"), context]), "state");
  s = $_mb_71($_mb_67($_mb_66, [s, $_mb_63("csv_edit"), context, $_mb_79]), "state");
  s;
  s = $_mb_71($_mb_67($_mb_66, [s, $_mb_63("csv_preview"), context]), "state");
  s;
  $_mb_73($_mb_65, "equal", [$_mb_71($_mb_71($_mb_71(s, "intake"), "preview"), "ready"), $_mb_70(true)]);
  $_mb_73($_mb_65, "deepEqual", [$_mb_73($_mb_71($_mb_71($_mb_71(s, "intake"), "preview"), "plan"), "map", [$_mb_63((x) => $_mb_71(x, "operation"))]), $_mb_83([$_mb_63("fill_empty"), $_mb_63("fill_empty")])]);
  s = $_mb_71($_mb_67($_mb_66, [s, $_mb_63("csv_import"), context]), "state");
  s;
  $_mb_73($_mb_65, "equal", [$_mb_71($_mb_71(s, "cases"), "length"), $_mb_69(2)]);
  $_mb_73($_mb_65, "equal", [$_mb_71($_mb_149($_mb_71(s, "cases"), $_mb_69(0)), "original"), $_mb_63("# Report, Q4\r\nSource: \"observed\" 001.20\r\nUncertainty: none\r\n")]);
  $_mb_67($_mb_65, [$_mb_73($_mb_71($_mb_149($_mb_71(s, "cases"), $_mb_69(0)), "name"), "includes", [$_mb_63("run-fixture artifact=artifact-fixture v2 L1-3 sha256:c71cbb0ce9ee3cdc898e22e80229611097eedbc35d6dfa8c2aa30e3838920702")])]);
  $_mb_67($_mb_65, [$_mb_73($_mb_71(s, "cases"), "every", [$_mb_63((c) => $_mb_70($_mb_144($_mb_71(c, "retained_from"), $_mb_64())))])]);
  const data = $_mb_80("Map", []);
  const storage = $_mb_62($_mb_63("lesson_correction_draft_storage"), $_mb_68(new $_mb_1([{ _0: "localStorage", _1: $_mb_68(new $_mb_1([{ _0: "getItem", _1: $_mb_63((k) => $_mb_72($_mb_73(data, "get", [k]), () => $_mb_60)) }, { _0: "setItem", _1: $_mb_63((k, v_value) => $_mb_73(data, "set", [k, v_value])) }, { _0: "removeItem", _1: $_mb_63((k) => $_mb_73(data, "delete", [k])) }], 3)) }], 1)));
  const q = $_mb_68(new $_mb_1([{ _0: "workspace", _1: $_mb_63("/books/fixture") }, { _0: "lesson_id", _1: $_mb_63("lesson") }, { _0: "context", _1: context }, { _0: "fields", _1: $_mb_148([$_mb_68(new $_mb_1([{ _0: "title", _1: $_mb_63("Handle uncertainty") }, { _0: "version", _1: $_mb_63("3") }], 2)), $_mb_71($_mb_71(context, "binding"), "fields"), $_mb_68(new $_mb_1([], 0))]) }, { _0: "rehearsal", _1: s }, { _0: "current", _1: $_mb_70(true) }, { _0: "pristine", _1: $_mb_70(true) }, { _0: "recovery", _1: $_mb_60 }], 8));
  const saved = $_mb_67(storage, [$_mb_148([$_mb_68(new $_mb_1([], 0)), q, $_mb_68(new $_mb_1([{ _0: "operation", _1: $_mb_63("save") }], 1))])]);
  $_mb_73($_mb_65, "equal", [$_mb_71(saved, "error"), $_mb_64()]);
  context = $_mb_67($_mb_82, []);
  context;
  $_mb_150($_mb_71(context, "binding"), "change_id", $_mb_63("reopened-draft"));
  $_mb_150($_mb_71(context, "binding"), "rehearsal_epoch", $_mb_63("reopened-epoch"));
  const resumed = $_mb_67(storage, [$_mb_148([$_mb_68(new $_mb_1([], 0)), q, $_mb_68(new $_mb_1([{ _0: "context", _1: context }, { _0: "rehearsal", _1: $_mb_60 }, { _0: "operation", _1: $_mb_63("resume") }, { _0: "recovery", _1: $_mb_71(saved, "recovery") }], 4))])]);
  $_mb_73($_mb_65, "equal", [$_mb_71(resumed, "error"), $_mb_64()]);
  $_mb_73($_mb_65, "equal", [$_mb_71($_mb_71(resumed, "rehearsal"), "staged"), $_mb_70(false)]);
  $_mb_73($_mb_65, "equal", [$_mb_71($_mb_71(resumed, "rehearsal"), "preview"), $_mb_60]);
  $_mb_150($_mb_71(context, "binding"), "fields", $_mb_148([$_mb_68(new $_mb_1([], 0)), $_mb_71($_mb_71($_mb_71(resumed, "rehearsal"), "binding"), "fields"), $_mb_68(new $_mb_1([], 0))]));
  s = $_mb_71($_mb_67($_mb_66, [$_mb_71(resumed, "rehearsal"), $_mb_63("compare"), context]), "state");
  s;
  $_mb_73($_mb_65, "equal", [$_mb_71($_mb_71(s, "preview"), "ready"), $_mb_70(true)]);
  $_mb_73($_mb_65, "deepEqual", [$_mb_73($_mb_71($_mb_71(s, "preview"), "cases"), "map", [$_mb_63((c) => $_mb_83([$_mb_71(c, "original_passed"), $_mb_71(c, "revised_passed"), $_mb_71(c, "total")]))]), $_mb_83([$_mb_83([$_mb_69(2), $_mb_69(2), $_mb_69(2)]), $_mb_83([$_mb_69(2), $_mb_69(3), $_mb_69(3)])])]);
  const staged = $_mb_67($_mb_66, [s, $_mb_63("stage"), context]);
  $_mb_73($_mb_65, "equal", [$_mb_71($_mb_71(staged, "stage"), "guidance"), $_mb_71($_mb_71($_mb_71(context, "binding"), "fields"), "guidance")]);
  const report = $_mb_73($_mb_132("JSON"), "parse", [$_mb_73($_mb_73($_mb_73($_mb_71($_mb_71(staged, "stage"), "reason"), "split", [$_mb_63("\n")]), "slice", [$_mb_69(1)]), "join", [$_mb_63("\n")])]);
  $_mb_73($_mb_65, "equal", [$_mb_71(report, "model_executed"), $_mb_70(false)]);
  $_mb_73($_mb_65, "equal", [$_mb_71(report, "factual_review_complete"), $_mb_70(false)]);
  $_mb_73($_mb_65, "equal", [$_mb_71(report, "activation_authorized"), $_mb_70(false)]);
  $_mb_73($_mb_65, "equal", [$_mb_71($_mb_149($_mb_71(report, "cases"), $_mb_69(1)), "original_output"), $_mb_71($_mb_149($_mb_71(s, "cases"), $_mb_69(1)), "original")]);
  $_mb_73($_mb_65, "equal", [$_mb_71($_mb_149($_mb_71(report, "cases"), $_mb_69(1)), "revised_output"), $_mb_71($_mb_149($_mb_71(s, "cases"), $_mb_69(1)), "revised")]);
  $_mb_73($_mb_132("console"), "log", [$_mb_73($_mb_132("JSON"), "stringify", [$_mb_68(new $_mb_1([{ _0: "fixture_sha256", _1: $_mb_74 }, { _0: "producer", _1: $_mb_63("R627 production exportObservedCases") }, { _0: "consumer", _1: $_mb_63("R628 production CSV/rehearsal and correction storage functions") }, { _0: "cases", _1: $_mb_69(2) }, { _0: "result", _1: $_mb_63("literal supplied-output comparison and staged unreviewed correction; no runtime learning or acceptance") }], 5))])]);
  return $_mb_64();
}
(() => {
  $_mb_67($_mb_57, [$_mb_63("actual Claw R627 CSV → Book import → saved correction → cold resume → recompare → ordinary staged report"), $_mb_63($_mb_164)]);
})();
