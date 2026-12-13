// Generated from ui/rabbita-book/browser/lesson_revision_rehearsal_tests by moon run build-browser.mbtx (ui/rabbita-book)
import { createRequire as createRequire$882 } from "node:module";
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
var $_mb_9 = (a, b) => (a % b);
var $_mb_10 = (self) => self.toString();
var $_mb_11 = () => globalThis;
var $_mb_12 = (obj, key) => obj[key];
var $_mb_13 = (obj, key, value) => { obj[key] = value };
var $_mb_14 = (self, args) => self(...args);
var $_mb_15 = (self, key, args) => self[key](...args);
var $_mb_16 = (self, args) => new self(...args);
var $_mb_17 = () => new Object();
var $_mb_18 = () => null;
var $_mb_19 = (op, on_ok, on_error) => { try { on_ok(op()); } catch (e) { on_error(e); } };
var $_mb_20 = () => undefined;
function $_mb_21(param0) {
  this.val = param0;
}
function $_mb_22(param0) {
  this._0 = param0;
}
$_mb_22.prototype.$tag = 0;
function $_mb_23(param0) {
  this._0 = param0;
}
$_mb_23.prototype.$tag = 1;
function $_mb_24(param0) {
  this._0 = param0;
}
$_mb_24.prototype.$tag = 0;
function $_mb_25(param0) {
  this._0 = param0;
}
$_mb_25.prototype.$tag = 0;
function $_mb_26(param0) {
  this._0 = param0;
}
$_mb_26.prototype.$tag = 1;
var $_mb_27 = (value) => Object.is(typeof value, 'boolean');
var $_mb_28 = (n) => Object.is(n, null);
var $_mb_29 = (n) => Object.is(n, undefined);
var $_mb_30 = (n) => Object.is(typeof n, "number");
var $_mb_31 = (n) => Object.is(typeof n, "string");
var $_mb_32 = (n) => Object.is(typeof n, "symbol");
var $_mb_33 = (self) => self.cause;
function $_mb_34() {}
$_mb_34.prototype.$tag = 0;
var $_mb_35 = new $_mb_34();
function $_mb_36(param0) {
  this._0 = param0;
}
$_mb_36.prototype.$tag = 1;
function $_mb_37(param0) {
  this.val = param0;
}
var $_mb_38 = { method_0: $_mb_39, method_1: $_mb_40, method_2: $_mb_41, method_3: $_mb_42, method_4: $_mb_43, method_5: $_mb_44 };
function $_mb_45(_e) {
  const _f = $_mb_46[_e.$tag]._1;
  return _f(_e);
}
var $_mb_47 = { _0: "", _1: $_mb_48 };
var $_mb_46 = [$_mb_47];
var $_mb_49 = 0;
var $_mb_50 = 0;
var $_mb_51 = 0;
var $_mb_52 = 0;
var $_mb_53 = 0;
var $_mb_54 = 0;
var $_mb_55 = $_mb_11();
var $_mb_56 = 0;
var $_mb_57 = new $_mb_0(".", 0, 1);
var $_mb_58 = $_mb_59("node:assert/strict");
const _p = $_mb_60();
var $_mb_61 = _p;
var $_mb_62 = $_mb_63($_mb_64);
var $_mb_65 = $_mb_63((x) => $_mb_66($_mb_67("JSON"), "parse", [$_mb_68($_mb_62, [$_mb_66($_mb_67("JSON"), "stringify", [x])])]));
var $_mb_69 = $_mb_63(() => $_mb_70(new $_mb_1([{ _0: "eligible", _1: $_mb_71(true) }, { _0: "original_guidance", _1: $_mb_63("Original rule") }, { _0: "binding", _1: $_mb_70(new $_mb_1([{ _0: "change_id", _1: $_mb_63("draft-1") }, { _0: "rehearsal_epoch", _1: $_mb_63("epoch-1") }, { _0: "original", _1: $_mb_70(new $_mb_1([{ _0: "record_id", _1: $_mb_63("lesson") }, { _0: "record_version", _1: $_mb_63("2") }, { _0: "record_digest", _1: $_mb_63("exact") }], 3)) }, { _0: "head", _1: $_mb_63("review2") }, { _0: "current", _1: $_mb_63("lesson2") }, { _0: "reviews", _1: $_mb_72([$_mb_63("human2")]) }, { _0: "accepted_reviews", _1: $_mb_72([$_mb_63("human1"), $_mb_63("human2")]) }, { _0: "fields", _1: $_mb_70(new $_mb_1([{ _0: "title", _1: $_mb_63("Title") }, { _0: "version", _1: $_mb_63("3") }, { _0: "guidance", _1: $_mb_63("Revised rule") }, { _0: "reason", _1: $_mb_63("Improve the adverse case") }, { _0: "applicability", _1: $_mb_63("customer=A") }, { _0: "invalidation", _1: $_mb_63("state=stale") }], 6)) }], 8)) }], 3)));
var $_mb_73 = $_mb_63((state, action, arg_2, arg_3) => {
  const context = $_mb_74(arg_2, () => $_mb_68($_mb_69, []));
  const pending = $_mb_74(arg_3, () => $_mb_71(false));
  return $_mb_68($_mb_65, [$_mb_70(new $_mb_1([{ _0: "state", _1: state }, { _0: "action", _1: $_mb_75([$_mb_70(new $_mb_1([{ _0: "expected_change", _1: $_mb_76($_mb_76(context, "binding"), "change_id") }, { _0: "expected_epoch", _1: $_mb_76($_mb_76(context, "binding"), "rehearsal_epoch") }, { _0: "expected_revision", _1: $_mb_77($_mb_76(state, "revision"), () => $_mb_61) }], 3)), action, $_mb_70(new $_mb_1([], 0))]) }, { _0: "context", _1: context }, { _0: "pending", _1: pending }], 4))]);
});
var $_mb_78 = $_mb_63((s, a, c) => {
  const r = $_mb_68($_mb_73, [s, a, c]);
  $_mb_66($_mb_58, "equal", [$_mb_76(r, "error"), $_mb_79()]);
  return $_mb_76(r, "state");
});
var $_mb_80 = $_mb_59("node:test");
function $_mb_81(self, start, end) {
  return new $_mb_0(self.str, self.start + start | 0, self.start + end | 0);
}
function $_mb_82(capacity) {
  return capacity >= 0 ? new $_mb_2("") : $panic("capacity must be non-negative");
}
function $_mb_42(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function $_mb_39(self, str) {
  self.val = `${self.val}${str}`;
}
function $_mb_83(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function $_mb_43(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_38 });
}
function $_mb_44(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_38 });
}
function $_mb_84(self, start, end) {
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
function $_mb_40(self, value, start, len) {
  $_mb_41(self, $_mb_84(value, start, start + len | 0));
}
function $_mb_48(self) {
  const logger = $_mb_82(8);
  $_mb_85(self, { self: logger, method_table: $_mb_38 });
  return logger.val;
}
function $_mb_86(self, obj) {
  $_mb_87(obj, self);
}
function $_mb_88(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = $_mb_50;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : $_mb_49;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = $_mb_52;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : $_mb_51;
    }
  }
  return result;
}
function $_mb_89(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : $_mb_53;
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
    size_hint$2 = _n > 0 ? _n : $_mb_54;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function $_mb_90(self) {
  return self.str.substring(self.start, self.end);
}
function $_mb_91(self) {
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
          return $_mb_83(c1, c2);
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function $_mb_41(self, str) {
  self.val = `${self.val}${$_mb_90(str)}`;
}
function $_mb_92(pattern) {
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
function $_mb_93(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = $_mb_92(pattern);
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
function $_mb_94(data, start, candidate_end, first, last_offset, last) {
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
function $_mb_95(data, start, candidate_end, first, last_offset, last) {
  return $_mb_94(data, start, candidate_end, first, last_offset, last);
}
function $_mb_96(left, left_start, right, right_start, length) {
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
function $_mb_97(target, pattern) {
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
      const found = $_mb_95(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if ($_mb_96(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return $_mb_93(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function $_mb_98(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = $_mb_4(target.str, target_start, target_start + (target.end - target.start | 0) | 0, $_mb_5(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return $_mb_97(target, pattern);
  }
}
function $_mb_99(data, start, end, code) {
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
function $_mb_100(data, start, end, code) {
  return (end - start | 0) <= 8 ? $_mb_99(data, start, end, code) : $_mb_4(data, start, end, $_mb_6(code));
}
function $_mb_101(target, start, end, code) {
  const target_start = target.start;
  const found = $_mb_100(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function $_mb_102(self, code) {
  const found = $_mb_101(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function $_mb_103(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return $_mb_56;
    }
    case 1: {
      return $_mb_102(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : $_mb_98(self, str);
    }
  }
}
function $_mb_104(self, f) {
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
function $_mb_105(self) {
  return String.fromCodePoint(self);
}
function $_mb_106(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return $_mb_104($_mb_91(self), (c) => {
      const _bind = $_mb_105(c);
      return new $_mb_0(_bind, 0, _bind.length);
    });
  }
  const remaining = new $_mb_7(self);
  return $_mb_89(() => {
    const _bind = remaining.val;
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _view = _Some;
      const _bind$2 = $_mb_103(_view, sep);
      if (_bind$2 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$2;
        const _end = _Some$2;
        remaining.val = $_mb_81(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return $_mb_81(_view, 0, _end);
      }
    }
  }, undefined);
}
function $_mb_107(self, sep) {
  return $_mb_106(new $_mb_0(self, 0, self.length), sep);
}
function $_mb_108(len) {
  return new $_mb_8(new Array(len), len);
}
function $_mb_109(self, other) {
  return $_mb_9(self, other);
}
function $_mb_110(self) {
  return self;
}
function $_mb_87(self, logger) {
  logger.method_table.method_0(logger.self, $_mb_10(self));
}
function $_mb_111(self, key) {
  return $_mb_12(self, key);
}
function $_mb_112(self, key) {
  return $_mb_12(self, key);
}
function $_mb_113(self, index) {
  return $_mb_12(self, index);
}
function $_mb_114(self, index) {
  return $_mb_12(self, index);
}
function $_mb_115(self, key, value) {
  $_mb_13(self, key, value);
}
function $_mb_116(self, args) {
  return $_mb_14(self, args);
}
function $_mb_117(self, args) {
  return $_mb_14(self, args);
}
function $_mb_118(self, args) {
  return $_mb_14(self, args);
}
function $_mb_119(self, args) {
  return $_mb_14(self, args);
}
function $_mb_120(self, args) {
  return $_mb_14(self, args);
}
function $_mb_121(self, key, args) {
  return $_mb_15(self, key, args);
}
function $_mb_122(self, key, args) {
  return $_mb_15(self, key, args);
}
function $_mb_123(self, args) {
  return $_mb_16(self, args);
}
function $_mb_124(op, map_ok) {
  const res = new $_mb_21(new $_mb_23($_mb_20()));
  $_mb_19(op, (v) => {
    res.val = new $_mb_23(v);
  }, (e) => {
    res.val = new $_mb_22(new $_mb_24(e));
  });
  const _bind = res.val;
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    const _v = _Ok._0;
    return new $_mb_26(map_ok(_v));
  } else {
    const _Err = _bind;
    const _e = _Err._0;
    return new $_mb_25(_e);
  }
}
function $_mb_125(op, map_ok$46$opt) {
  let map_ok;
  if (map_ok$46$opt === undefined) {
    map_ok = $_mb_110;
  } else {
    const _Some = map_ok$46$opt;
    map_ok = _Some;
  }
  return $_mb_124(op, map_ok);
}
function $_mb_126(self, key, value) {
  $_mb_13(self, key, value);
}
function $_mb_60() {
  return $_mb_18();
}
function $_mb_127(self) {
  const _Error_ = self;
  const _inner = _Error_._0;
  const cause = $_mb_33(_inner);
  return !$_mb_29(cause) ? new $_mb_36(cause) : $_mb_35;
}
function $_mb_85(self, logger) {
  logger.method_table.method_0(logger.self, "@js.Error: ");
  const _Error_ = self;
  const _inner = _Error_._0;
  $_mb_86(logger, _inner);
  const _bind = $_mb_127(self);
  if (_bind.$tag === 1) {
    const _Some = _bind;
    const _cause_inner = _Some._0;
    logger.method_table.method_0(logger.self, "\n  caused by:\n");
    $_mb_86(logger, _cause_inner);
    return;
  } else {
    return;
  }
}
function $_mb_128(target, key) {
  return $_mb_112(target, key);
}
function $_mb_129(v) {
  return !$_mb_28(v) && !$_mb_29(v);
}
function $_mb_66(target, name, args) {
  return $_mb_121(target, name, args);
}
function $_mb_130(target, name, args) {
  $_mb_66(target, name, args);
}
function $_mb_67(name) {
  return $_mb_128($_mb_55, name);
}
function $_mb_79() {
  return $_mb_67("undefined");
}
function $_mb_76(target, key) {
  return $_mb_129(target) ? $_mb_128(target, key) : $_mb_79();
}
function $_mb_131(val, fallback) {
  return $_mb_31(val) ? val : fallback;
}
function $_mb_132(target, key) {
  return $_mb_131($_mb_76(target, key), "");
}
function $_mb_133(name, args) {
  return $_mb_123($_mb_67(name), args);
}
function $_mb_134(op) {
  return $_mb_125(op, undefined);
}
function $_mb_135(err) {
  _L: {
    if (err.$tag === 0) {
      const _Error_ = err;
      const _problem = _Error_._0;
      if ($_mb_129($_mb_76(_problem, "message"))) {
        return $_mb_132(_problem, "message");
      } else {
        break _L;
      }
    } else {
      break _L;
    }
  }
  return $_mb_45(err);
}
function $_mb_63(item) {
  return item;
}
function $_mb_136(item) {
  return item;
}
function $_mb_137(item) {
  return item;
}
function $_mb_71(item) {
  return item;
}
function $_mb_138(item) {
  return item;
}
function $_mb_70(fields) {
  const result = $_mb_17();
  const _bind = fields.len;
  const _bind$2 = fields.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const _foreach_element = _bind$2[_];
      const _key = _foreach_element._0;
      const _value = _foreach_element._1;
      $_mb_126(result, _key, _value);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function $_mb_139(item) {
  return $_mb_120($_mb_67("Boolean"), [item]);
}
function $_mb_140(item) {
  return $_mb_117($_mb_67("String"), [item]);
}
function $_mb_141(item) {
  return $_mb_122($_mb_67("Array"), "isArray", [item]);
}
function $_mb_142(item, limit) {
  if (!$_mb_141(item)) {
    return new $_mb_8([], 0);
  }
  const n = $_mb_111(item, "length");
  const _p$2 = n < limit ? n : limit;
  if (_p$2 <= 0) {
    return new $_mb_8([], 0);
  } else {
    const _p$3 = $_mb_108(_p$2);
    let _tmp = 0;
    while (true) {
      const _p$4 = _tmp;
      if (_p$4 < _p$2) {
        const _p$5 = $_mb_114(item, _p$4);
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
  return $_mb_119($_mb_67("Number"), [item]);
}
function $_mb_144(left, right) {
  if ($_mb_30(left) && $_mb_30(right)) {
    return $_mb_143(left) === $_mb_143(right);
  }
  return $_mb_122($_mb_67("Object"), "is", [left, right]);
}
function $_mb_145(left, right) {
  return $_mb_31(left) || $_mb_31(right) ? $_mb_63(`${$_mb_140(left)}${$_mb_140(right)}`) : $_mb_137($_mb_143(left) + $_mb_143(right));
}
function $_mb_146(value) {
  return $_mb_142($_mb_66($_mb_67("Array"), "from", [value]), 2147483647);
}
function $_mb_72(items) {
  return $_mb_63(items);
}
function $_mb_147(items) {
  return $_mb_66($_mb_72(items), "flat", []);
}
function $_mb_75(items) {
  return $_mb_66($_mb_67("Object"), "assign", items);
}
function $_mb_148(source, key) {
  return $_mb_129(source) ? $_mb_112(source, $_mb_140(key)) : $_mb_79();
}
function $_mb_149(target, key, value) {
  $_mb_115(target, key, value);
  return value;
}
function $_mb_150(item, other) {
  return $_mb_139(item) ? item : other();
}
function $_mb_77(item, other) {
  return $_mb_129(item) ? item : other();
}
function $_mb_151(item, next) {
  return $_mb_139(item) ? next() : item;
}
function $_mb_74(item, other) {
  return $_mb_29(item) ? other() : item;
}
function $_mb_68(callable, args) {
  return $_mb_116(callable, args);
}
function $_mb_152(value) {
  return $_mb_31(value) ? "string" : $_mb_27(value) ? "boolean" : $_mb_30(value) ? "number" : $_mb_29(value) ? "undefined" : $_mb_32(value) ? "symbol" : !$_mb_28(value) && $_mb_129($_mb_76(value, "call")) ? "function" : "object";
}
function $_mb_153(err) {
  return $_mb_70(new $_mb_1([{ _0: "message", _1: $_mb_63($_mb_135(err)) }], 1));
}
function $_mb_154(i) {
  i.val = $_mb_137($_mb_143(i.val) + 1);
}
function $_mb_64(text) {
  const canonical = $_mb_63((v_value) => $_mb_66($_mb_67("JSON"), "stringify", [v_value, $_mb_63((__value, x) => $_mb_139($_mb_151($_mb_151(x, () => $_mb_71($_mb_144($_mb_63($_mb_152(x)), $_mb_63("object")))), () => $_mb_71(!$_mb_139($_mb_66($_mb_67("Array"), "isArray", [x]))))) ? $_mb_66($_mb_67("Object"), "fromEntries", [$_mb_66($_mb_66($_mb_66($_mb_67("Object"), "keys", [x]), "sort", []), "map", [$_mb_63((k) => $_mb_72([k, $_mb_148(x, k)]))])]) : x)]));
  const same_value = $_mb_63((a, b) => $_mb_71($_mb_144($_mb_68(canonical, [a]), $_mb_68(canonical, [b]))));
  const str = $_mb_63((v_value) => $_mb_151($_mb_71($_mb_144($_mb_63($_mb_152(v_value)), $_mb_63("string"))), () => $_mb_71(!!$_mb_139($_mb_66(v_value, "trim", [])))));
  const blank = $_mb_63((id, kind) => $_mb_70(new $_mb_1([{ _0: "id", _1: id }, { _0: "kind", _1: kind }, { _0: "name", _1: $_mb_63("") }, { _0: "input", _1: $_mb_63("") }, { _0: "original", _1: $_mb_63("") }, { _0: "revised", _1: $_mb_63("") }, { _0: "required", _1: $_mb_63("") }, { _0: "forbidden", _1: $_mb_63("") }], 8)));
  const csv_header = $_mb_72([$_mb_63("kind"), $_mb_63("name"), $_mb_63("input"), $_mb_63("original"), $_mb_63("revised"), $_mb_63("required"), $_mb_63("forbidden")]);
  const csv_limit = $_mb_136(131072);
  const csv_input_error = $_mb_63((text$2) => {
    if (!$_mb_144($_mb_63($_mb_152(text$2)), $_mb_63("string"))) {
      return $_mb_63("CSV input must be text.");
    }
    if ($_mb_143($_mb_128(text$2, "length")) > $_mb_143(csv_limit)) {
      return $_mb_63("CSV exceeds 131072 UTF-8 bytes; nothing was truncated.");
    }
    let bytes = $_mb_136(0);
    const i = new $_mb_37($_mb_136(0));
    while (true) {
      if ($_mb_143(i.val) < $_mb_143($_mb_128(text$2, "length"))) {
        const c = $_mb_66(text$2, "charCodeAt", [i.val]);
        if ($_mb_139($_mb_151($_mb_71($_mb_143(c) >= 55296), () => $_mb_71($_mb_143(c) <= 56319)))) {
          i.val = $_mb_145(i.val, $_mb_136(1));
          const low = $_mb_66(text$2, "charCodeAt", [i.val]);
          if (!$_mb_139($_mb_151($_mb_71($_mb_143(low) >= 56320), () => $_mb_71($_mb_143(low) <= 57343)))) {
            const _bind = $_mb_63("CSV contains an unpaired Unicode surrogate.");
            $_mb_154(i);
            return _bind;
          }
          bytes = $_mb_145(bytes, $_mb_136(4));
        } else {
          if ($_mb_139($_mb_151($_mb_71($_mb_143(c) >= 56320), () => $_mb_71($_mb_143(c) <= 57343)))) {
            const _bind = $_mb_63("CSV contains an unpaired Unicode surrogate.");
            $_mb_154(i);
            return _bind;
          } else {
            bytes = $_mb_145(bytes, $_mb_143(c) < 128 ? $_mb_136(1) : $_mb_143(c) < 2048 ? $_mb_136(2) : $_mb_136(3));
          }
        }
        if ($_mb_143(bytes) > $_mb_143(csv_limit)) {
          const _bind = $_mb_63("CSV exceeds 131072 UTF-8 bytes; nothing was truncated.");
          $_mb_154(i);
          return _bind;
        }
        $_mb_154(i);
        continue;
      } else {
        break;
      }
    }
    return $_mb_63("");
  });
  const parse_csv = $_mb_63((text$2) => {
    const result = $_mb_70(new $_mb_1([{ _0: "rows", _1: $_mb_72([]) }, { _0: "errors", _1: $_mb_72([]) }, { _0: "complete", _1: $_mb_71(false) }], 3));
    let _try_err;
    _L: {
      _L$2: {
        const _bind = $_mb_134(() => {
          const bad = $_mb_68(csv_input_error, [text$2]);
          if ($_mb_139(bad)) {
            $panic($_mb_140(bad));
          }
          const text$3 = $_mb_144($_mb_66(text$2, "charCodeAt", [$_mb_136(0)]), $_mb_136(65279)) ? $_mb_66(text$2, "slice", [$_mb_136(1)]) : text$2;
          if (!$_mb_139($_mb_128(text$3, "length"))) {
            $panic("Paste the exact header and 1–6 case records.");
          }
          const records = $_mb_72([]);
          const row = new $_mb_37($_mb_72([]));
          const field = new $_mb_37($_mb_63(""));
          const mode = new $_mb_37($_mb_63("start"));
          const field_end = $_mb_63(() => {
            $_mb_130(row.val, "push", [field.val]);
            field.val = $_mb_63("");
            mode.val = $_mb_63("start");
            if ($_mb_143($_mb_128(row.val, "length")) > 7) {
              $panic($_mb_140($_mb_145($_mb_145($_mb_63("Record "), $_mb_145($_mb_128(records, "length"), $_mb_136(1))), $_mb_63(" has more than 7 fields."))));
            }
            return $_mb_79();
          });
          const row_end = $_mb_63(() => {
            $_mb_68(field_end, []);
            $_mb_130(records, "push", [row.val]);
            row.val = $_mb_72([]);
            if ($_mb_143($_mb_128(records, "length")) > 7) {
              $panic("CSV exceeds 6 case records; the whole import is rejected.");
            }
            return $_mb_79();
          });
          const i = new $_mb_37($_mb_136(0));
          while (true) {
            if ($_mb_143(i.val) < $_mb_143($_mb_128(text$3, "length"))) {
              const c = $_mb_148(text$3, i.val);
              if ($_mb_139($_mb_151($_mb_71($_mb_144(c, $_mb_63("\r"))), () => $_mb_71(!$_mb_144($_mb_148(text$3, $_mb_145(i.val, $_mb_136(1))), $_mb_63("\n")))))) {
                $panic($_mb_140($_mb_145($_mb_145($_mb_63("Bare CR at character "), $_mb_145(i.val, $_mb_136(1))), $_mb_63("; use LF or CRLF."))));
              }
              if ($_mb_139($_mb_66($_mb_133("RegExp", [$_mb_63("[\\u0000-\\u0008\\u000b\\u000c\\u000e-\\u001f\\u007f]"), $_mb_63("")]), "test", [c]))) {
                $panic($_mb_140($_mb_145($_mb_145($_mb_63("Unsupported control character at character "), $_mb_145(i.val, $_mb_136(1))), $_mb_63("."))));
              }
              if ($_mb_144(mode.val, $_mb_63("quoted"))) {
                if ($_mb_144(c, $_mb_63("\""))) {
                  if ($_mb_144($_mb_148(text$3, $_mb_145(i.val, $_mb_136(1))), $_mb_63("\""))) {
                    field.val = $_mb_145(field.val, $_mb_63("\""));
                    i.val = $_mb_145(i.val, $_mb_136(1));
                  } else {
                    mode.val = $_mb_63("closed");
                  }
                } else {
                  field.val = $_mb_145(field.val, c);
                  if ($_mb_144(c, $_mb_63("\r"))) {
                    field.val = $_mb_145(field.val, $_mb_63("\n"));
                    i.val = $_mb_145(i.val, $_mb_136(1));
                  }
                }
              } else {
                if ($_mb_144(c, $_mb_63(","))) {
                  $_mb_68(field_end, []);
                } else {
                  if ($_mb_139($_mb_150($_mb_71($_mb_144(c, $_mb_63("\n"))), () => $_mb_71($_mb_144(c, $_mb_63("\r")))))) {
                    $_mb_68(row_end, []);
                    if ($_mb_144(c, $_mb_63("\r"))) {
                      i.val = $_mb_145(i.val, $_mb_136(1));
                    }
                  } else {
                    if ($_mb_144(mode.val, $_mb_63("closed"))) {
                      $panic($_mb_140($_mb_145($_mb_145($_mb_63("Unexpected text after a closing quote at character "), $_mb_145(i.val, $_mb_136(1))), $_mb_63("."))));
                    } else {
                      if ($_mb_144(c, $_mb_63("\""))) {
                        if (!$_mb_144(mode.val, $_mb_63("start"))) {
                          $panic($_mb_140($_mb_145($_mb_145($_mb_63("Quote inside an unquoted field at character "), $_mb_145(i.val, $_mb_136(1))), $_mb_63("."))));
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
              if ($_mb_143($_mb_128(field.val, "length")) > 8192) {
                $panic($_mb_140($_mb_145($_mb_145($_mb_63("Record "), $_mb_145($_mb_128(records, "length"), $_mb_136(1))), $_mb_63(" field exceeds 8192 characters; nothing was truncated."))));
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
          if ($_mb_139($_mb_150($_mb_150($_mb_128(row.val, "length"), () => $_mb_128(field.val, "length")), () => $_mb_71(!$_mb_144(mode.val, $_mb_63("start")))))) {
            $_mb_68(row_end, []);
          }
          if (!$_mb_139($_mb_68(same_value, [$_mb_148(records, $_mb_136(0)), csv_header]))) {
            $panic($_mb_140($_mb_145($_mb_63("Header must be exactly: "), $_mb_66(csv_header, "join", [$_mb_63(",")]))));
          }
          if ($_mb_144($_mb_128(records, "length"), $_mb_136(1))) {
            $panic("CSV needs 1–6 case records after the header.");
          }
          $_mb_115(result, "complete", $_mb_71(true));
          $_mb_66($_mb_66(records, "slice", [$_mb_136(1)]), "forEach", [$_mb_63((values, index) => {
            const record = $_mb_145(index, $_mb_136(2));
            const item = $_mb_70(new $_mb_1([{ _0: "record", _1: record }, { _0: "fields", _1: values }], 2));
            $_mb_130($_mb_128(result, "rows"), "push", [item]);
            const error = $_mb_63((field$2, message) => $_mb_66($_mb_128(result, "errors"), "push", [$_mb_70(new $_mb_1([{ _0: "record", _1: record }, { _0: "field", _1: field$2 }, { _0: "message", _1: message }], 3))]));
            if (!$_mb_144($_mb_128(values, "length"), $_mb_136(7))) {
              $_mb_68(error, [$_mb_63("record"), $_mb_145($_mb_145($_mb_63("Expected exactly 7 fields, received "), $_mb_128(values, "length")), $_mb_63("."))]);
              return $_mb_79();
            }
            const c = $_mb_66($_mb_67("Object"), "fromEntries", [$_mb_66(csv_header, "map", [$_mb_63((key, i$2) => $_mb_72([key, $_mb_148(values, i$2)]))])]);
            $_mb_115(item, "value", c);
            if (!$_mb_139($_mb_66($_mb_72([$_mb_63("useful"), $_mb_63("adverse")]), "includes", [$_mb_128(c, "kind")]))) {
              $_mb_68(error, [$_mb_63("kind"), $_mb_63("Use exactly useful or adverse.")]);
            }
            const _bind$2 = $_mb_146($_mb_66(csv_header, "slice", [$_mb_136(1)]));
            const _bind$3 = _bind$2.len;
            const _bind$4 = _bind$2.buf;
            let _tmp = 0;
            while (true) {
              const _ = _tmp;
              if (_ < _bind$3) {
                const key = _bind$4[_];
                const limit = $_mb_144(key, $_mb_63("name")) ? $_mb_136(256) : $_mb_139($_mb_66($_mb_72([$_mb_63("required"), $_mb_63("forbidden")]), "includes", [key])) ? $_mb_136(5140) : $_mb_136(8192);
                if ($_mb_143($_mb_128($_mb_148(c, key), "length")) > $_mb_143(limit)) {
                  $_mb_68(error, [key, $_mb_145($_mb_145($_mb_63("Limit is "), limit), $_mb_63(" UTF-16 code units; nothing was truncated."))]);
                }
                if ($_mb_139($_mb_151($_mb_66($_mb_72([$_mb_63("name"), $_mb_63("input"), $_mb_63("original")]), "includes", [key]), () => $_mb_71(!$_mb_139($_mb_68(str, [$_mb_148(c, key)])))))) {
                  $_mb_68(error, [key, $_mb_63("A nonblank value is required.")]);
                }
                if ($_mb_139($_mb_151($_mb_151($_mb_71($_mb_144(key, $_mb_63("revised"))), () => $_mb_71(!$_mb_144($_mb_148(c, key), $_mb_63("")))), () => $_mb_71(!$_mb_139($_mb_68(str, [$_mb_148(c, key)])))))) {
                  $_mb_68(error, [key, $_mb_63("Use an empty field for a missing revised output, or supply nonblank text.")]);
                }
                _tmp = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const fragments = $_mb_63((key) => $_mb_144($_mb_148(c, key), $_mb_63("")) ? $_mb_72([]) : $_mb_66($_mb_148(c, key), "split", [$_mb_133("RegExp", [$_mb_63("\\r?\\n"), $_mb_63("")])]));
            const required = $_mb_68(fragments, [$_mb_63("required")]);
            const forbidden = $_mb_68(fragments, [$_mb_63("forbidden")]);
            const all = $_mb_72($_mb_147([$_mb_138($_mb_66($_mb_67("Array"), "from", [required])), $_mb_138($_mb_66($_mb_67("Array"), "from", [forbidden]))]));
            if ($_mb_139($_mb_150($_mb_71(!$_mb_139($_mb_128(all, "length"))), () => $_mb_71($_mb_143($_mb_128(all, "length")) > 20)))) {
              $_mb_68(error, [$_mb_63("checks"), $_mb_63("Supply 1–20 literal fragments in total.")]);
            }
            const _bind$5 = $_mb_146($_mb_72([$_mb_63("required"), $_mb_63("forbidden")]));
            const _bind$6 = _bind$5.len;
            const _bind$7 = _bind$5.buf;
            let _tmp$2 = 0;
            while (true) {
              const _ = _tmp$2;
              if (_ < _bind$6) {
                const key = _bind$7[_];
                const parts = $_mb_68(fragments, [key]);
                if ($_mb_139($_mb_66(parts, "some", [$_mb_63((v_value) => $_mb_150($_mb_150($_mb_71(!$_mb_139($_mb_128(v_value, "length"))), () => $_mb_71(!$_mb_144($_mb_66(v_value, "trim", []), v_value))), () => $_mb_71($_mb_143($_mb_128(v_value, "length")) > 256)))]))) {
                  $_mb_68(error, [key, $_mb_63("Each fragment must be nonblank, at most 256 characters, with no surrounding whitespace or empty lines.")]);
                }
                if (!$_mb_144($_mb_128($_mb_133("Set", [parts]), "size"), $_mb_128(parts, "length"))) {
                  $_mb_68(error, [key, $_mb_63("Duplicate fragments are ambiguous.")]);
                }
                _tmp$2 = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            if ($_mb_139($_mb_66(required, "some", [$_mb_63((r) => $_mb_66(forbidden, "some", [$_mb_63((f) => $_mb_66(r, "includes", [f]))]))]))) {
              $_mb_68(error, [$_mb_63("checks"), $_mb_63("A required fragment contains a forbidden fragment.")]);
            }
            return $_mb_79();
          })]);
          return $_mb_79();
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
      const error = $_mb_153(_try_err);
      $_mb_130($_mb_128(result, "errors"), "push", [$_mb_70(new $_mb_1([{ _0: "record", _1: $_mb_61 }, { _0: "field", _1: $_mb_63("CSV") }, { _0: "message", _1: $_mb_68($_mb_67("String"), [$_mb_150($_mb_128(error, "message"), () => error)]) }], 3))]);
    }
    return result;
  });
  const state = new $_mb_37($_mb_61);
  let _try_err;
  _L: {
    const _bind = $_mb_134(() => {
      const request = $_mb_66($_mb_67("JSON"), "parse", [text]);
      const action = $_mb_150($_mb_128(request, "action"), () => $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("inspect") }], 1)));
      const context = $_mb_128(request, "context");
      state.val = $_mb_77($_mb_128(request, "state"), () => $_mb_61);
      const request_id = $_mb_77($_mb_128(request, "request_id"), () => $_mb_136(0));
      if ($_mb_139($_mb_151($_mb_66($_mb_128(action, "kind"), "startsWith", [$_mb_63("csv_")]), () => $_mb_71(!$_mb_144($_mb_128(action, "expected_request"), request_id))))) {
        $panic("A request started after this CSV control was rendered. Preview again with the current controls.");
      }
      const revision = $_mb_144(state.val, $_mb_61) ? $_mb_61 : $_mb_128(state.val, "revision");
      if ($_mb_139($_mb_151($_mb_71(!$_mb_144($_mb_128(action, "kind"), $_mb_63("inspect"))), () => $_mb_150($_mb_150($_mb_150($_mb_150($_mb_150($_mb_128(request, "pending"), () => $_mb_71(!$_mb_139(context))), () => $_mb_71(!$_mb_144($_mb_128(action, "expected_change"), $_mb_128($_mb_128(context, "binding"), "change_id")))), () => $_mb_71(!$_mb_139($_mb_68(str, [$_mb_128($_mb_128(context, "binding"), "rehearsal_epoch")])))), () => $_mb_71(!$_mb_144($_mb_128(action, "expected_epoch"), $_mb_128($_mb_128(context, "binding"), "rehearsal_epoch")))), () => $_mb_71(!$_mb_144($_mb_128(action, "expected_revision"), revision)))))) {
        $panic("The draft or request changed. Use the current rehearsal controls after the pending request finishes.");
      }
      if ($_mb_144($_mb_128(action, "kind"), $_mb_63("discard"))) {
        return $_mb_66($_mb_67("JSON"), "stringify", [$_mb_70(new $_mb_1([{ _0: "state", _1: $_mb_61 }, { _0: "current", _1: $_mb_71(false) }, { _0: "preview_current", _1: $_mb_71(false) }], 3))]);
      }
      const eligible = $_mb_151($_mb_71(!!$_mb_139(context)), () => $_mb_71($_mb_144($_mb_128(context, "eligible"), $_mb_71(true))));
      const retained = $_mb_150($_mb_128(request, "retained_cases"), () => $_mb_70(new $_mb_1([{ _0: "items", _1: $_mb_72([]) }, { _0: "unavailable", _1: $_mb_72([]) }, { _0: "notice", _1: $_mb_63("") }], 3)));
      const remembered = $_mb_63((id) => $_mb_66($_mb_128(retained, "items"), "find", [$_mb_63((c) => $_mb_71($_mb_144($_mb_128(c, "id"), id)))]));
      if ($_mb_139($_mb_151($_mb_71($_mb_144($_mb_128(action, "kind"), $_mb_63("reuse"))), () => $_mb_71(!$_mb_139($_mb_68(remembered, [$_mb_128(action, "case_id")])))))) {
        $panic("That retained example is unavailable in the exact current lesson.");
      }
      if ($_mb_139($_mb_151($_mb_71($_mb_144(state.val, $_mb_61)), () => $_mb_66($_mb_72([$_mb_63("begin"), $_mb_63("reuse")]), "includes", [$_mb_128(action, "kind")])))) {
        if (!$_mb_139(eligible)) {
          $panic("Rehearse only a revision of the exact currently accepted lesson. Refresh history or start a new current-version revision.");
        }
        state.val = $_mb_70(new $_mb_1([{ _0: "revision", _1: $_mb_136(0) }, { _0: "binding", _1: $_mb_128(context, "binding") }, { _0: "guidance", _1: $_mb_128($_mb_128($_mb_128(context, "binding"), "fields"), "guidance") }, { _0: "rationale", _1: $_mb_128($_mb_128($_mb_128(context, "binding"), "fields"), "reason") }, { _0: "cases", _1: $_mb_72([$_mb_68(blank, [$_mb_63("case-1"), $_mb_63("useful")]), $_mb_68(blank, [$_mb_63("case-2"), $_mb_63("adverse")])]) }, { _0: "next_id", _1: $_mb_136(3) }, { _0: "preview", _1: $_mb_61 }, { _0: "staged", _1: $_mb_71(false) }, { _0: "intake", _1: $_mb_70(new $_mb_1([{ _0: "text", _1: $_mb_63("") }, { _0: "preview", _1: $_mb_61 }, { _0: "input_error", _1: $_mb_63("") }], 3)) }], 9));
      } else {
        if ($_mb_144($_mb_128(action, "kind"), $_mb_63("begin"))) {
          return $_mb_66($_mb_67("JSON"), "stringify", [$_mb_70(new $_mb_1([{ _0: "state", _1: state.val }, { _0: "error", _1: $_mb_63("A rehearsal is already open. Continue it or discard it first.") }], 2))]);
        }
      }
      if ($_mb_139($_mb_151($_mb_71(!$_mb_144(state.val, $_mb_61)), () => $_mb_150($_mb_150($_mb_150($_mb_150($_mb_150($_mb_150($_mb_150($_mb_150($_mb_150($_mb_150($_mb_150($_mb_71(!$_mb_139($_mb_66($_mb_67("Number"), "isSafeInteger", [$_mb_128(state.val, "revision")]))), () => $_mb_71($_mb_143($_mb_128(state.val, "revision")) < 0)), () => $_mb_71(!$_mb_139($_mb_66($_mb_67("Number"), "isSafeInteger", [$_mb_128(state.val, "next_id")])))), () => $_mb_71($_mb_143($_mb_128(state.val, "next_id")) < 3)), () => $_mb_71(!$_mb_144($_mb_63($_mb_152($_mb_128(state.val, "guidance"))), $_mb_63("string")))), () => $_mb_71(!$_mb_144($_mb_63($_mb_152($_mb_128(state.val, "rationale"))), $_mb_63("string")))), () => $_mb_71(!$_mb_144($_mb_63($_mb_152($_mb_128(state.val, "staged"))), $_mb_63("boolean")))), () => $_mb_71(!$_mb_139($_mb_66($_mb_67("Array"), "isArray", [$_mb_128(state.val, "cases")])))), () => $_mb_71($_mb_143($_mb_128($_mb_128(state.val, "cases"), "length")) < 2)), () => $_mb_71($_mb_143($_mb_128($_mb_128(state.val, "cases"), "length")) > 6)), () => $_mb_66($_mb_128(state.val, "cases"), "some", [$_mb_63((c) => $_mb_150($_mb_150($_mb_150($_mb_71(!$_mb_139(c)), () => $_mb_71(!$_mb_139($_mb_68(str, [$_mb_128(c, "id")])))), () => $_mb_71(!$_mb_139($_mb_66($_mb_72([$_mb_63("useful"), $_mb_63("adverse")]), "includes", [$_mb_128(c, "kind")])))), () => $_mb_66($_mb_72([$_mb_63("name"), $_mb_63("input"), $_mb_63("original"), $_mb_63("revised"), $_mb_63("required"), $_mb_63("forbidden")]), "some", [$_mb_63((k) => $_mb_71(!$_mb_144($_mb_63($_mb_152($_mb_148(c, k))), $_mb_63("string"))))])))])), () => $_mb_71(!$_mb_144($_mb_128($_mb_133("Set", [$_mb_66($_mb_128(state.val, "cases"), "map", [$_mb_63((c) => $_mb_128(c, "id"))])]), "size"), $_mb_128($_mb_128(state.val, "cases"), "length"))))))) {
        $panic("The local rehearsal is malformed. Discard it and start again.");
      }
      const current = $_mb_63(() => $_mb_151($_mb_151($_mb_71(!!$_mb_139(state.val)), () => eligible), () => $_mb_68(same_value, [$_mb_128(state.val, "binding"), $_mb_128(context, "binding")])));
      const fingerprint = $_mb_63(() => $_mb_68(canonical, [$_mb_70(new $_mb_1([{ _0: "binding", _1: $_mb_128(state.val, "binding") }, { _0: "guidance", _1: $_mb_128(state.val, "guidance") }, { _0: "rationale", _1: $_mb_128(state.val, "rationale") }, { _0: "cases", _1: $_mb_128(state.val, "cases") }], 4))]));
      const preview_current = $_mb_63(() => $_mb_151($_mb_151($_mb_151($_mb_71(!$_mb_139($_mb_128(request, "pending"))), () => $_mb_68(current, [])), () => $_mb_71(!!$_mb_139($_mb_128(state.val, "preview")))), () => $_mb_71($_mb_144($_mb_128($_mb_128(state.val, "preview"), "binding"), $_mb_68(fingerprint, [])))));
      const intake = $_mb_63(() => $_mb_150($_mb_76(state.val, "intake"), () => $_mb_70(new $_mb_1([{ _0: "text", _1: $_mb_63("") }, { _0: "preview", _1: $_mb_61 }, { _0: "input_error", _1: $_mb_63("") }], 3))));
      const csv_binding = $_mb_63(() => $_mb_68(canonical, [$_mb_70(new $_mb_1([{ _0: "rehearsal", _1: $_mb_68(fingerprint, []) }, { _0: "text", _1: $_mb_128($_mb_68(intake, []), "text") }, { _0: "request_id", _1: request_id }], 3))]));
      const csv_current = $_mb_63(() => $_mb_151($_mb_151($_mb_151($_mb_151($_mb_71(!$_mb_139($_mb_128(request, "pending"))), () => $_mb_68(current, [])), () => $_mb_71(!$_mb_139($_mb_128($_mb_68(intake, []), "input_error")))), () => $_mb_71(!!$_mb_139($_mb_128($_mb_68(intake, []), "preview")))), () => $_mb_71($_mb_144($_mb_128($_mb_128($_mb_68(intake, []), "preview"), "binding"), $_mb_68(csv_binding, [])))));
      const respond = $_mb_63((arg_0) => {
        const extra = $_mb_74(arg_0, () => $_mb_70(new $_mb_1([], 0)));
        return $_mb_66($_mb_67("JSON"), "stringify", [$_mb_75([$_mb_70(new $_mb_1([{ _0: "state", _1: state.val }, { _0: "current", _1: $_mb_68(current, []) }, { _0: "preview_current", _1: $_mb_68(preview_current, []) }, { _0: "csv_preview_current", _1: $_mb_68(csv_current, []) }, { _0: "eligible", _1: eligible }, { _0: "retained", _1: retained }], 6)), extra, $_mb_70(new $_mb_1([], 0))])]);
      });
      if ($_mb_139($_mb_150($_mb_71($_mb_144($_mb_128(action, "kind"), $_mb_63("inspect"))), () => $_mb_71($_mb_144($_mb_128(action, "kind"), $_mb_63("begin")))))) {
        return $_mb_68(respond, []);
      }
      if (!$_mb_139($_mb_68(current, []))) {
        $panic("The accepted lesson, current choice, reviews or revision guidance, scope or rationale changed. Your cases are kept; discard this rehearsal and restart from refreshed history.");
      }
      const edit = $_mb_63((fields) => {
        state.val = $_mb_75([$_mb_70(new $_mb_1([], 0)), state.val, $_mb_70(new $_mb_1([{ _0: "intake", _1: $_mb_75([$_mb_70(new $_mb_1([], 0)), $_mb_68(intake, []), $_mb_70(new $_mb_1([{ _0: "preview", _1: $_mb_61 }], 1))]) }], 1)), fields, $_mb_70(new $_mb_1([{ _0: "revision", _1: $_mb_145($_mb_128(state.val, "revision"), $_mb_136(1)) }, { _0: "preview", _1: $_mb_61 }, { _0: "staged", _1: $_mb_71(false) }], 3))]);
        return $_mb_79();
      });
      const validate_practice = $_mb_63((c) => {
        const p = $_mb_76(c, "practice_from");
        if ($_mb_139($_mb_150($_mb_150($_mb_150($_mb_150($_mb_150($_mb_150($_mb_150($_mb_71(!$_mb_139(p)), () => $_mb_71(!$_mb_144($_mb_128(p, "schema"), $_mb_63("moonbook.practice-correction-source.v1")))), () => $_mb_71(!$_mb_144($_mb_128(p, "operator_reported"), $_mb_71(true)))), () => $_mb_71(!$_mb_144($_mb_128(p, "model_executed"), $_mb_71(false)))), () => $_mb_71(!$_mb_139($_mb_68(same_value, [$_mb_76($_mb_128(p, "lesson"), "reference"), $_mb_128($_mb_128(context, "binding"), "original")])))), () => $_mb_71(!$_mb_144($_mb_76($_mb_128(p, "lesson"), "guidance"), $_mb_128(context, "original_guidance")))), () => $_mb_71(!$_mb_144($_mb_128(p, "exercise"), $_mb_128(c, "input")))), () => $_mb_71(!$_mb_144($_mb_128(p, "first_response"), $_mb_128(c, "original")))))) {
          $panic("The practice case no longer matches its exact captured lesson, exercise or first response.");
        }
        if ($_mb_139($_mb_150($_mb_150($_mb_150($_mb_150($_mb_150($_mb_150($_mb_150($_mb_150($_mb_71(!$_mb_139($_mb_66($_mb_67("Number"), "isSafeInteger", [$_mb_128(p, "observation_index")]))), () => $_mb_71($_mb_143($_mb_128(p, "observation_index")) < 0)), () => $_mb_71($_mb_143($_mb_128(p, "observation_index")) >= 12)), () => $_mb_71(!$_mb_144($_mb_63($_mb_152($_mb_128(p, "learner"))), $_mb_63("string")))), () => $_mb_71($_mb_143($_mb_128($_mb_128(p, "learner"), "length")) > 256)), () => $_mb_66($_mb_72([$_mb_63("objective"), $_mb_63("exercise"), $_mb_63("first_response"), $_mb_63("after_feedback_response"), $_mb_63("feedback"), $_mb_63("next_practice")]), "some", [$_mb_63((k) => $_mb_150($_mb_71(!$_mb_144($_mb_63($_mb_152($_mb_148(p, k))), $_mb_63("string"))), () => $_mb_71($_mb_143($_mb_128($_mb_148(p, k), "length")) > 16384)))])), () => $_mb_71(!$_mb_139($_mb_68(str, [$_mb_128(p, "objective")])))), () => $_mb_71(!$_mb_139($_mb_68(str, [$_mb_128(p, "exercise")])))), () => $_mb_71(!$_mb_139($_mb_68(str, [$_mb_128(p, "first_response")])))))) {
          $panic("The practice source is malformed or exceeds the existing workbook limits.");
        }
        if ($_mb_139($_mb_150($_mb_150($_mb_150($_mb_71(!$_mb_139($_mb_66($_mb_72([$_mb_63("useful"), $_mb_63("adverse")]), "includes", [$_mb_128(c, "kind")]))), () => $_mb_71(!$_mb_139($_mb_68(str, [$_mb_128(c, "name")])))), () => $_mb_71($_mb_143($_mb_128($_mb_128(c, "name"), "length")) > 256)), () => $_mb_66($_mb_72([$_mb_128(c, "input"), $_mb_128(c, "original")]), "some", [$_mb_63((v_value) => $_mb_150($_mb_71(!$_mb_139($_mb_68(str, [v_value]))), () => $_mb_71($_mb_143($_mb_128(v_value, "length")) > 8192)))])))) {
          $panic("Name the useful/adverse case and keep its exact input and first response within the rehearsal's 8192-character limit; nothing was truncated.");
        }
        return $_mb_79();
      });
      if ($_mb_144($_mb_128(action, "kind"), $_mb_63("practice_import"))) {
        const c = $_mb_128(action, "practice_case");
        $_mb_68(validate_practice, [c]);
        if (!$_mb_144($_mb_128(c, "revised"), $_mb_63(""))) {
          $panic("Observed practice begins with a blank revised-guidance output.");
        }
        if ($_mb_139($_mb_66($_mb_72([$_mb_63("required"), $_mb_63("forbidden")]), "some", [$_mb_63((k) => $_mb_150($_mb_71(!$_mb_144($_mb_63($_mb_152($_mb_148(c, k))), $_mb_63("string"))), () => $_mb_71($_mb_143($_mb_128($_mb_148(c, k), "length")) > 5140)))]))) {
          $panic("Use at most 5140 characters per literal-check field.");
        }
        const required = $_mb_66($_mb_66($_mb_66($_mb_128(c, "required"), "split", [$_mb_63("\n")]), "map", [$_mb_63((v_value) => $_mb_66(v_value, "trim", []))]), "filter", [$_mb_67("Boolean")]);
        const forbidden = $_mb_66($_mb_66($_mb_66($_mb_128(c, "forbidden"), "split", [$_mb_63("\n")]), "map", [$_mb_63((v_value) => $_mb_66(v_value, "trim", []))]), "filter", [$_mb_67("Boolean")]);
        const fragments = $_mb_72($_mb_147([$_mb_138($_mb_66($_mb_67("Array"), "from", [required])), $_mb_138($_mb_66($_mb_67("Array"), "from", [forbidden]))]));
        if ($_mb_139($_mb_150($_mb_150($_mb_150($_mb_150($_mb_71(!$_mb_139($_mb_128(fragments, "length"))), () => $_mb_71($_mb_143($_mb_128(fragments, "length")) > 20)), () => $_mb_66(fragments, "some", [$_mb_63((v_value) => $_mb_71($_mb_143($_mb_128(v_value, "length")) > 256))])), () => $_mb_71(!$_mb_144($_mb_128($_mb_133("Set", [required]), "size"), $_mb_128(required, "length")))), () => $_mb_71(!$_mb_144($_mb_128($_mb_133("Set", [forbidden]), "size"), $_mb_128(forbidden, "length")))))) {
          $panic("Use 1–20 unique literal fragments per case, each at most 256 characters.");
        }
        if ($_mb_139($_mb_66(required, "some", [$_mb_63((r) => $_mb_66(forbidden, "some", [$_mb_63((f) => $_mb_66(r, "includes", [f]))]))]))) {
          $panic("Contradictory checks: a required fragment contains a forbidden fragment.");
        }
        if ($_mb_139($_mb_66($_mb_128(state.val, "cases"), "some", [$_mb_63((v_value) => $_mb_71($_mb_144($_mb_66($_mb_128(v_value, "input"), "trim", []), $_mb_66($_mb_128(c, "input"), "trim", []))))]))) {
          $panic("This practice input is already in the rehearsal. Existing cases were kept.");
        }
        const vacant = $_mb_66($_mb_128(state.val, "cases"), "find", [$_mb_63((v_value) => $_mb_151($_mb_151($_mb_151($_mb_71($_mb_144($_mb_128(v_value, "kind"), $_mb_128(c, "kind"))), () => $_mb_71(!$_mb_139($_mb_128(v_value, "retained_from")))), () => $_mb_71(!$_mb_139($_mb_128(v_value, "practice_from")))), () => $_mb_66($_mb_66(csv_header, "slice", [$_mb_136(1)]), "every", [$_mb_63((k) => $_mb_71($_mb_144($_mb_148(v_value, k), $_mb_63(""))))])))]);
        if ($_mb_139($_mb_151($_mb_71(!$_mb_139(vacant)), () => $_mb_71($_mb_144($_mb_128($_mb_128(state.val, "cases"), "length"), $_mb_136(6)))))) {
          $panic("Keep at most six cases. Remove an unwanted case before adding this practice.");
        }
        const value = $_mb_75([$_mb_70(new $_mb_1([], 0)), c, $_mb_70(new $_mb_1([{ _0: "id", _1: $_mb_139(vacant) ? $_mb_128(vacant, "id") : $_mb_145($_mb_63("case-"), $_mb_128(state.val, "next_id")) }], 1))]);
        $_mb_68(edit, [$_mb_70(new $_mb_1([{ _0: "cases", _1: $_mb_139(vacant) ? $_mb_66($_mb_128(state.val, "cases"), "map", [$_mb_63((v_value) => $_mb_144($_mb_128(v_value, "id"), $_mb_128(vacant, "id")) ? value : v_value)]) : $_mb_72($_mb_147([$_mb_138($_mb_66($_mb_67("Array"), "from", [$_mb_128(state.val, "cases")])), $_mb_72([value])])) }, { _0: "next_id", _1: $_mb_139(vacant) ? $_mb_128(state.val, "next_id") : $_mb_145($_mb_128(state.val, "next_id"), $_mb_136(1)) }], 2))]);
        return $_mb_68(respond, [$_mb_70(new $_mb_1([{ _0: "notice", _1: $_mb_63("Added observed practice as an operator-reported case. Supply a fresh revised-guidance output, compare and stage through the existing named-review lane.") }], 1))]);
      }
      if ($_mb_139($_mb_150($_mb_71($_mb_144($_mb_128(action, "kind"), $_mb_63("csv_edit"))), () => $_mb_71($_mb_144($_mb_128(action, "kind"), $_mb_63("csv_clear")))))) {
        const value = $_mb_144($_mb_128(action, "kind"), $_mb_63("csv_clear")) ? $_mb_63("") : $_mb_128(action, "value");
        const error = $_mb_68(csv_input_error, [value]);
        $_mb_68(edit, [$_mb_70(new $_mb_1([{ _0: "intake", _1: $_mb_70(new $_mb_1([{ _0: "text", _1: $_mb_139(error) ? $_mb_128($_mb_68(intake, []), "text") : value }, { _0: "preview", _1: $_mb_61 }, { _0: "input_error", _1: $_mb_139(error) ? $_mb_145(error, $_mb_63(" Previous CSV text is kept; paste a valid replacement before previewing.")) : $_mb_63("") }], 3)) }], 1))]);
        return $_mb_68(respond, []);
      }
      const prepare_csv = $_mb_63(() => {
        const result = $_mb_68(parse_csv, [$_mb_128($_mb_68(intake, []), "text")]);
        let next_id = $_mb_128(state.val, "next_id");
        const candidates = $_mb_66($_mb_128(state.val, "cases"), "map", [$_mb_63((c) => $_mb_75([$_mb_70(new $_mb_1([], 0)), c, $_mb_70(new $_mb_1([], 0))]))]);
        const plan = $_mb_72([]);
        const _bind$2 = $_mb_146($_mb_128(result, "rows"));
        const _bind$3 = _bind$2.len;
        const _bind$4 = _bind$2.buf;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind$3) {
            const row = _bind$4[_];
            _L$2: {
              if (!$_mb_139($_mb_128(row, "value"))) {
                break _L$2;
              }
              const c = $_mb_128(row, "value");
              if ($_mb_139($_mb_66(candidates, "some", [$_mb_63((v_value) => $_mb_151($_mb_68(str, [$_mb_128(c, "input")]), () => $_mb_71($_mb_144($_mb_66($_mb_128(v_value, "input"), "trim", []), $_mb_66($_mb_128(c, "input"), "trim", [])))))]))) {
                $_mb_130($_mb_128(result, "errors"), "push", [$_mb_70(new $_mb_1([{ _0: "record", _1: $_mb_128(row, "record") }, { _0: "field", _1: $_mb_63("input") }, { _0: "message", _1: $_mb_63("This input duplicates a CSV or existing rehearsal case.") }], 3))]);
              }
              const vacant = $_mb_66(candidates, "find", [$_mb_63((v_value) => $_mb_151($_mb_151($_mb_71($_mb_144($_mb_128(v_value, "kind"), $_mb_128(c, "kind"))), () => $_mb_71(!$_mb_139($_mb_128(v_value, "retained_from")))), () => $_mb_66($_mb_66(csv_header, "slice", [$_mb_136(1)]), "every", [$_mb_63((k) => $_mb_71($_mb_144($_mb_148(v_value, k), $_mb_63(""))))])))]);
              let id;
              if ($_mb_139(vacant)) {
                id = $_mb_128(vacant, "id");
              } else {
                const _tmp$2 = $_mb_63("case-");
                const prior = next_id;
                next_id = $_mb_145(next_id, $_mb_136(1));
                next_id;
                id = $_mb_145(_tmp$2, prior);
              }
              const value = $_mb_75([$_mb_70(new $_mb_1([{ _0: "id", _1: id }], 1)), c, $_mb_70(new $_mb_1([], 0))]);
              if ($_mb_139(vacant)) {
                $_mb_149(candidates, $_mb_140($_mb_66(candidates, "indexOf", [vacant])), value);
              } else {
                $_mb_130(candidates, "push", [value]);
              }
              $_mb_130(plan, "push", [$_mb_70(new $_mb_1([{ _0: "record", _1: $_mb_128(row, "record") }, { _0: "id", _1: id }, { _0: "operation", _1: $_mb_139(vacant) ? $_mb_63("fill_empty") : $_mb_63("append") }, { _0: "value", _1: value }], 4))]);
              break _L$2;
            }
            _tmp = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if ($_mb_143($_mb_128(candidates, "length")) > 6) {
          $_mb_130($_mb_128(result, "errors"), "push", [$_mb_70(new $_mb_1([{ _0: "record", _1: $_mb_61 }, { _0: "field", _1: $_mb_63("capacity") }, { _0: "message", _1: $_mb_145($_mb_145($_mb_63("Import would leave "), $_mb_128(candidates, "length")), $_mb_63(" cases. Keep at most 6; remove unneeded manual cases first.")) }], 3))]);
        }
        return $_mb_75([$_mb_70(new $_mb_1([], 0)), result, $_mb_70(new $_mb_1([{ _0: "plan", _1: plan }, { _0: "cases", _1: candidates }, { _0: "next_id", _1: next_id }, { _0: "ready", _1: $_mb_151($_mb_128(result, "complete"), () => $_mb_71($_mb_144($_mb_128($_mb_128(result, "errors"), "length"), $_mb_136(0)))) }], 4))]);
      });
      if ($_mb_144($_mb_128(action, "kind"), $_mb_63("csv_preview"))) {
        if ($_mb_139($_mb_128($_mb_68(intake, []), "input_error"))) {
          $panic($_mb_140($_mb_128($_mb_68(intake, []), "input_error")));
        }
        const result = $_mb_68(prepare_csv, []);
        const binding = $_mb_68(csv_binding, []);
        $_mb_68(edit, [$_mb_70(new $_mb_1([{ _0: "intake", _1: $_mb_75([$_mb_70(new $_mb_1([], 0)), $_mb_68(intake, []), $_mb_70(new $_mb_1([{ _0: "preview", _1: $_mb_75([$_mb_70(new $_mb_1([{ _0: "binding", _1: binding }], 1)), result, $_mb_70(new $_mb_1([], 0))]) }], 1))]) }], 1))]);
        return $_mb_68(respond, []);
      }
      if ($_mb_144($_mb_128(action, "kind"), $_mb_63("csv_import"))) {
        if (!$_mb_139($_mb_68(csv_current, []))) {
          $panic("Preview the exact CSV and current rehearsal again before importing.");
        }
        const result = $_mb_68(prepare_csv, []);
        if ($_mb_139($_mb_150($_mb_71(!$_mb_139($_mb_128(result, "ready"))), () => $_mb_71(!$_mb_139($_mb_68(same_value, [$_mb_75([$_mb_70(new $_mb_1([{ _0: "binding", _1: $_mb_68(csv_binding, []) }], 1)), result, $_mb_70(new $_mb_1([], 0))]), $_mb_128($_mb_68(intake, []), "preview")])))))) {
          $panic("CSV has validation errors or the preview changed. Preview again; no cases were imported.");
        }
        $_mb_68(edit, [$_mb_70(new $_mb_1([{ _0: "cases", _1: $_mb_128(result, "cases") }, { _0: "next_id", _1: $_mb_128(result, "next_id") }, { _0: "intake", _1: $_mb_70(new $_mb_1([{ _0: "text", _1: $_mb_128($_mb_68(intake, []), "text") }, { _0: "preview", _1: $_mb_61 }, { _0: "input_error", _1: $_mb_63("") }], 3)) }], 3))]);
        return $_mb_68(respond, [$_mb_70(new $_mb_1([{ _0: "notice", _1: $_mb_145($_mb_145($_mb_63("Imported "), $_mb_128($_mb_128(result, "plan"), "length")), $_mb_63(" operator-reported cases. Existing authored and retained cases are kept. Edit, compare and stage through the ordinary revision review flow.")) }], 1))]);
      }
      if ($_mb_144($_mb_128(action, "kind"), $_mb_63("reuse"))) {
        const source = $_mb_68(remembered, [$_mb_128(action, "case_id")]);
        if (!$_mb_139($_mb_68(same_value, [$_mb_128($_mb_128(source, "retained_from"), "lesson"), $_mb_128($_mb_128(context, "binding"), "original")]))) {
          $panic("The remembered example belongs to another lesson.");
        }
        if ($_mb_139($_mb_66($_mb_128(state.val, "cases"), "some", [$_mb_63((c) => $_mb_151($_mb_128(c, "retained_from"), () => $_mb_68(same_value, [$_mb_128(c, "retained_from"), $_mb_128(source, "retained_from")])))]))) {
          $panic("This retained example is already in the rehearsal.");
        }
        if ($_mb_139($_mb_66($_mb_128(state.val, "cases"), "some", [$_mb_63((c) => $_mb_71($_mb_144($_mb_66($_mb_128(c, "input"), "trim", []), $_mb_66($_mb_128(source, "input"), "trim", []))))]))) {
          $panic("This example input is already in the rehearsal.");
        }
        const vacant = $_mb_66($_mb_128(state.val, "cases"), "find", [$_mb_63((c) => $_mb_151($_mb_151($_mb_71($_mb_144($_mb_128(c, "kind"), $_mb_63("useful"))), () => $_mb_71(!$_mb_139($_mb_128(c, "retained_from")))), () => $_mb_66($_mb_72([$_mb_63("name"), $_mb_63("input"), $_mb_63("original"), $_mb_63("revised"), $_mb_63("required"), $_mb_63("forbidden")]), "every", [$_mb_63((k) => $_mb_71($_mb_144($_mb_148(c, k), $_mb_63(""))))])))]);
        if ($_mb_139($_mb_151($_mb_71(!$_mb_139(vacant)), () => $_mb_71($_mb_144($_mb_128($_mb_128(state.val, "cases"), "length"), $_mb_136(6)))))) {
          $panic("Keep 2–6 cases, including room for a new adverse case. Remove a case before reusing another.");
        }
        const value = $_mb_75([$_mb_70(new $_mb_1([], 0)), source, $_mb_70(new $_mb_1([{ _0: "id", _1: $_mb_139(vacant) ? $_mb_128(vacant, "id") : $_mb_145($_mb_63("case-"), $_mb_128(state.val, "next_id")) }, { _0: "kind", _1: $_mb_63("useful") }, { _0: "revised", _1: $_mb_63("") }], 3))]);
        $_mb_68(edit, [$_mb_70(new $_mb_1([{ _0: "cases", _1: $_mb_139(vacant) ? $_mb_66($_mb_128(state.val, "cases"), "map", [$_mb_63((c) => $_mb_144($_mb_128(c, "id"), $_mb_128(vacant, "id")) ? value : c)]) : $_mb_72($_mb_147([$_mb_138($_mb_66($_mb_67("Array"), "from", [$_mb_128(state.val, "cases")])), $_mb_72([value])])) }, { _0: "next_id", _1: $_mb_139(vacant) ? $_mb_128(state.val, "next_id") : $_mb_145($_mb_128(state.val, "next_id"), $_mb_136(1)) }], 2))]);
        return $_mb_68(respond, []);
      }
      if ($_mb_144($_mb_128(action, "kind"), $_mb_63("add"))) {
        if ($_mb_144($_mb_128($_mb_128(state.val, "cases"), "length"), $_mb_136(6))) {
          $panic("Keep 2–6 contrasting cases; remove a case before adding another.");
        }
        if (!$_mb_139($_mb_66($_mb_72([$_mb_63("useful"), $_mb_63("adverse")]), "includes", [$_mb_128(action, "case_kind")]))) {
          $panic("Choose a known-useful or adverse case.");
        }
        $_mb_68(edit, [$_mb_70(new $_mb_1([{ _0: "cases", _1: $_mb_72($_mb_147([$_mb_138($_mb_66($_mb_67("Array"), "from", [$_mb_128(state.val, "cases")])), $_mb_72([$_mb_68(blank, [$_mb_145($_mb_63("case-"), $_mb_128(state.val, "next_id")), $_mb_128(action, "case_kind")])])])) }, { _0: "next_id", _1: $_mb_145($_mb_128(state.val, "next_id"), $_mb_136(1)) }], 2))]);
        return $_mb_68(respond, []);
      }
      if ($_mb_144($_mb_128(action, "kind"), $_mb_63("remove"))) {
        if ($_mb_144($_mb_128($_mb_128(state.val, "cases"), "length"), $_mb_136(2))) {
          $panic("Keep at least two contrasting cases.");
        }
        if (!$_mb_139($_mb_66($_mb_128(state.val, "cases"), "some", [$_mb_63((c) => $_mb_71($_mb_144($_mb_128(c, "id"), $_mb_128(action, "case_id"))))]))) {
          $panic("That case is no longer in this rehearsal.");
        }
        $_mb_68(edit, [$_mb_70(new $_mb_1([{ _0: "cases", _1: $_mb_66($_mb_128(state.val, "cases"), "filter", [$_mb_63((c) => $_mb_71(!$_mb_144($_mb_128(c, "id"), $_mb_128(action, "case_id"))))]) }], 1))]);
        return $_mb_68(respond, []);
      }
      if ($_mb_144($_mb_128(action, "kind"), $_mb_63("edit"))) {
        const limit = $_mb_139($_mb_66($_mb_72([$_mb_63("required"), $_mb_63("forbidden")]), "includes", [$_mb_128(action, "field")])) ? $_mb_136(5140) : $_mb_144($_mb_128(action, "field"), $_mb_63("name")) ? $_mb_136(256) : $_mb_136(8192);
        if ($_mb_139($_mb_150($_mb_71(!$_mb_144($_mb_63($_mb_152($_mb_128(action, "value"))), $_mb_63("string"))), () => $_mb_71($_mb_143($_mb_128($_mb_128(action, "value"), "length")) > $_mb_143(limit))))) {
          $panic($_mb_140($_mb_145($_mb_145($_mb_63("This field exceeds "), limit), $_mb_63(" characters; nothing was truncated."))));
        }
        if ($_mb_139($_mb_66($_mb_72([$_mb_63("guidance"), $_mb_63("rationale")]), "includes", [$_mb_128(action, "field")]))) {
          $_mb_68(edit, [$_mb_70(new $_mb_1([{ _0: $_mb_140($_mb_128(action, "field")), _1: $_mb_128(action, "value") }], 1))]);
        } else {
          if ($_mb_139($_mb_150($_mb_71(!$_mb_139($_mb_66($_mb_72([$_mb_63("name"), $_mb_63("input"), $_mb_63("original"), $_mb_63("revised"), $_mb_63("required"), $_mb_63("forbidden")]), "includes", [$_mb_128(action, "field")]))), () => $_mb_71(!$_mb_139($_mb_66($_mb_128(state.val, "cases"), "some", [$_mb_63((c) => $_mb_71($_mb_144($_mb_128(c, "id"), $_mb_128(action, "case_id"))))])))))) {
            $panic("Unknown case or field.");
          }
          if ($_mb_139($_mb_151($_mb_76($_mb_66($_mb_128(state.val, "cases"), "find", [$_mb_63((c) => $_mb_71($_mb_144($_mb_128(c, "id"), $_mb_128(action, "case_id"))))]), "retained_from"), () => $_mb_71(!$_mb_144($_mb_128(action, "field"), $_mb_63("revised")))))) {
            $panic("Retained input, baseline, name and checks are read-only. Remove the case to author a separate manual example.");
          }
          if ($_mb_139($_mb_151($_mb_76($_mb_66($_mb_128(state.val, "cases"), "find", [$_mb_63((c) => $_mb_71($_mb_144($_mb_128(c, "id"), $_mb_128(action, "case_id"))))]), "practice_from"), () => $_mb_66($_mb_72([$_mb_63("input"), $_mb_63("original")]), "includes", [$_mb_128(action, "field")])))) {
            $panic("Practice input and first response preserve the exact observation. Remove the case to author a separate manual example.");
          }
          $_mb_68(edit, [$_mb_70(new $_mb_1([{ _0: "cases", _1: $_mb_66($_mb_128(state.val, "cases"), "map", [$_mb_63((c) => $_mb_144($_mb_128(c, "id"), $_mb_128(action, "case_id")) ? $_mb_75([$_mb_70(new $_mb_1([], 0)), c, $_mb_70(new $_mb_1([{ _0: $_mb_140($_mb_128(action, "field")), _1: $_mb_128(action, "value") }], 1))]) : c)]) }], 1))]);
        }
        return $_mb_68(respond, []);
      }
      const evaluate = $_mb_63(() => {
        if (!$_mb_139($_mb_66($_mb_72([$_mb_128(state.val, "guidance"), $_mb_128(state.val, "rationale")]), "every", [$_mb_63((v_value) => $_mb_151($_mb_68(str, [v_value]), () => $_mb_71($_mb_143($_mb_128(v_value, "length")) <= 8192)))]))) {
          $panic("Supply revised guidance and your rationale, at most 8192 characters each.");
        }
        if ($_mb_144($_mb_128(state.val, "guidance"), $_mb_128(context, "original_guidance"))) {
          $panic("Revise the guidance before rehearsing this correction.");
        }
        if ($_mb_139($_mb_150($_mb_71(!$_mb_139($_mb_66($_mb_128(state.val, "cases"), "some", [$_mb_63((c) => $_mb_71($_mb_144($_mb_128(c, "kind"), $_mb_63("useful"))))]))), () => $_mb_71(!$_mb_139($_mb_66($_mb_128(state.val, "cases"), "some", [$_mb_63((c) => $_mb_71($_mb_144($_mb_128(c, "kind"), $_mb_63("adverse"))))])))))) {
          $panic("Include at least one known-useful case and one adverse case.");
        }
        if (!$_mb_144($_mb_128($_mb_133("Set", [$_mb_66($_mb_128(state.val, "cases"), "map", [$_mb_63((c) => $_mb_66($_mb_128(c, "input"), "trim", []))])]), "size"), $_mb_128($_mb_128(state.val, "cases"), "length"))) {
          $panic("Use distinct contrasting example inputs.");
        }
        const cases = $_mb_66($_mb_128(state.val, "cases"), "map", [$_mb_63((c) => {
          if ($_mb_139($_mb_128(c, "practice_from"))) {
            $_mb_68(validate_practice, [c]);
          }
          if ($_mb_139($_mb_128(c, "retained_from"))) {
            const source = $_mb_66($_mb_128(retained, "items"), "find", [$_mb_63((item) => $_mb_68(same_value, [$_mb_128(item, "retained_from"), $_mb_128(c, "retained_from")]))]);
            if ($_mb_139($_mb_150($_mb_150($_mb_71(!$_mb_139(source)), () => $_mb_71(!$_mb_144($_mb_128(c, "kind"), $_mb_63("useful")))), () => $_mb_71(!$_mb_139($_mb_66($_mb_72([$_mb_63("name"), $_mb_63("input"), $_mb_63("original"), $_mb_63("required"), $_mb_63("forbidden")]), "every", [$_mb_63((k) => $_mb_71($_mb_144($_mb_148(source, k), $_mb_148(c, k))))])))))) {
              $panic("A remembered baseline changed. Remove it and reuse the exact retained example.");
            }
          }
          if ($_mb_139($_mb_150($_mb_150($_mb_71(!$_mb_139($_mb_68(str, [$_mb_128(c, "name")]))), () => $_mb_71($_mb_143($_mb_128($_mb_128(c, "name"), "length")) > 256)), () => $_mb_71(!$_mb_139($_mb_66($_mb_72([$_mb_128(c, "input"), $_mb_128(c, "original"), $_mb_128(c, "revised")]), "every", [$_mb_63((v_value) => $_mb_151($_mb_68(str, [v_value]), () => $_mb_71($_mb_143($_mb_128(v_value, "length")) <= 8192)))])))))) {
            $panic("Name every case and supply its input and both outputs, at most 8192 characters each.");
          }
          const parse = $_mb_63((text$2) => {
            if ($_mb_143($_mb_128(text$2, "length")) > 5140) {
              $panic("Check text exceeds 5140 characters.");
            }
            return $_mb_66($_mb_66($_mb_66(text$2, "split", [$_mb_63("\n")]), "map", [$_mb_63((v_value) => $_mb_66(v_value, "trim", []))]), "filter", [$_mb_67("Boolean")]);
          });
          const required = $_mb_68(parse, [$_mb_128(c, "required")]);
          const forbidden = $_mb_68(parse, [$_mb_128(c, "forbidden")]);
          const fragments = $_mb_72($_mb_147([$_mb_138($_mb_66($_mb_67("Array"), "from", [required])), $_mb_138($_mb_66($_mb_67("Array"), "from", [forbidden]))]));
          if ($_mb_139($_mb_150($_mb_150($_mb_150($_mb_150($_mb_71(!$_mb_139($_mb_128(fragments, "length"))), () => $_mb_71($_mb_143($_mb_128(fragments, "length")) > 20)), () => $_mb_66(fragments, "some", [$_mb_63((v_value) => $_mb_71($_mb_143($_mb_128(v_value, "length")) > 256))])), () => $_mb_71(!$_mb_144($_mb_128($_mb_133("Set", [required]), "size"), $_mb_128(required, "length")))), () => $_mb_71(!$_mb_144($_mb_128($_mb_133("Set", [forbidden]), "size"), $_mb_128(forbidden, "length")))))) {
            $panic("Use 1–20 unique literal fragments per case, each at most 256 characters.");
          }
          if ($_mb_139($_mb_66(required, "some", [$_mb_63((r) => $_mb_66(forbidden, "some", [$_mb_63((f) => $_mb_66(r, "includes", [f]))]))]))) {
            $panic("Contradictory checks: a required fragment contains a forbidden fragment.");
          }
          const checks = $_mb_66($_mb_72($_mb_147([$_mb_138($_mb_66($_mb_67("Array"), "from", [$_mb_66(required, "map", [$_mb_63((text$2) => $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("required") }, { _0: "text", _1: text$2 }], 2)))])])), $_mb_138($_mb_66($_mb_67("Array"), "from", [$_mb_66(forbidden, "map", [$_mb_63((text$2) => $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("forbidden") }, { _0: "text", _1: text$2 }], 2)))])]))])), "map", [$_mb_63((check) => $_mb_75([$_mb_70(new $_mb_1([], 0)), check, $_mb_70(new $_mb_1([{ _0: "original_passed", _1: $_mb_144($_mb_128(check, "kind"), $_mb_63("required")) ? $_mb_66($_mb_128(c, "original"), "includes", [$_mb_128(check, "text")]) : $_mb_71(!$_mb_139($_mb_66($_mb_128(c, "original"), "includes", [$_mb_128(check, "text")]))) }, { _0: "revised_passed", _1: $_mb_144($_mb_128(check, "kind"), $_mb_63("required")) ? $_mb_66($_mb_128(c, "revised"), "includes", [$_mb_128(check, "text")]) : $_mb_71(!$_mb_139($_mb_66($_mb_128(c, "revised"), "includes", [$_mb_128(check, "text")]))) }], 2))]))]);
          return $_mb_75([$_mb_70(new $_mb_1([], 0)), $_mb_139($_mb_128(c, "retained_from")) ? $_mb_70(new $_mb_1([{ _0: "retained_from", _1: $_mb_128(c, "retained_from") }], 1)) : $_mb_70(new $_mb_1([], 0)), $_mb_70(new $_mb_1([], 0)), $_mb_139($_mb_128(c, "practice_from")) ? $_mb_70(new $_mb_1([{ _0: "practice_from", _1: $_mb_128(c, "practice_from") }], 1)) : $_mb_70(new $_mb_1([], 0)), $_mb_70(new $_mb_1([{ _0: "id", _1: $_mb_128(c, "id") }, { _0: "kind", _1: $_mb_128(c, "kind") }, { _0: "name", _1: $_mb_128(c, "name") }, { _0: "input", _1: $_mb_128(c, "input") }, { _0: "original_output", _1: $_mb_128(c, "original") }, { _0: "revised_output", _1: $_mb_128(c, "revised") }, { _0: "checks", _1: checks }, { _0: "original_passed", _1: $_mb_128($_mb_66(checks, "filter", [$_mb_63((c$2) => $_mb_128(c$2, "original_passed"))]), "length") }, { _0: "revised_passed", _1: $_mb_128($_mb_66(checks, "filter", [$_mb_63((c$2) => $_mb_128(c$2, "revised_passed"))]), "length") }, { _0: "total", _1: $_mb_128(checks, "length") }, { _0: "regressions", _1: $_mb_128($_mb_66(checks, "filter", [$_mb_63((c$2) => $_mb_151($_mb_128(c$2, "original_passed"), () => $_mb_71(!$_mb_139($_mb_128(c$2, "revised_passed")))))]), "length") }], 11))]);
        })]);
        const ready = $_mb_151($_mb_151($_mb_66($_mb_66(cases, "filter", [$_mb_63((c) => $_mb_71($_mb_144($_mb_128(c, "kind"), $_mb_63("useful"))))]), "every", [$_mb_63((c) => $_mb_71($_mb_144($_mb_128(c, "original_passed"), $_mb_128(c, "total"))))]), () => $_mb_66(cases, "every", [$_mb_63((c) => $_mb_71($_mb_144($_mb_128(c, "revised_passed"), $_mb_128(c, "total"))))])), () => $_mb_66(cases, "some", [$_mb_63((c) => $_mb_151($_mb_71($_mb_144($_mb_128(c, "kind"), $_mb_63("adverse"))), () => $_mb_71($_mb_143($_mb_128(c, "original_passed")) < $_mb_143($_mb_128(c, "total")))))]));
        return $_mb_70(new $_mb_1([{ _0: "cases", _1: cases }, { _0: "ready", _1: ready }, { _0: "model_executed", _1: $_mb_71(false) }, { _0: "factual_review_complete", _1: $_mb_71(false) }, { _0: "activation_authorized", _1: $_mb_71(false) }, { _0: "evaluation_kind", _1: $_mb_63("operator_supplied_literal_revision_rehearsal") }], 6));
      });
      if ($_mb_144($_mb_128(action, "kind"), $_mb_63("compare"))) {
        const result = $_mb_68(evaluate, []);
        state.val = $_mb_75([$_mb_70(new $_mb_1([], 0)), state.val, $_mb_70(new $_mb_1([{ _0: "intake", _1: $_mb_75([$_mb_70(new $_mb_1([], 0)), $_mb_68(intake, []), $_mb_70(new $_mb_1([{ _0: "preview", _1: $_mb_61 }], 1))]) }, { _0: "revision", _1: $_mb_145($_mb_128(state.val, "revision"), $_mb_136(1)) }, { _0: "preview", _1: $_mb_75([$_mb_70(new $_mb_1([{ _0: "binding", _1: $_mb_68(fingerprint, []) }], 1)), result, $_mb_70(new $_mb_1([], 0))]) }, { _0: "staged", _1: $_mb_71(false) }], 4))]);
        return $_mb_68(respond, []);
      }
      if ($_mb_144($_mb_128(action, "kind"), $_mb_63("stage"))) {
        if ($_mb_139($_mb_128(state.val, "staged"))) {
          return $_mb_68(respond, []);
        }
        if (!$_mb_139($_mb_68(preview_current, []))) {
          $panic("Compare this exact guidance, rationale, cases and checks before staging.");
        }
        const result = $_mb_68(evaluate, []);
        if (!$_mb_139($_mb_68(same_value, [$_mb_75([$_mb_70(new $_mb_1([], 0)), result, $_mb_70(new $_mb_1([{ _0: "binding", _1: $_mb_68(fingerprint, []) }], 1))]), $_mb_128(state.val, "preview")]))) {
          $panic("Recompare the exact supplied cases before staging.");
        }
        if (!$_mb_139($_mb_128(result, "ready"))) {
          $panic("Preserve all known-useful baseline checks, pass every revised check, and fix at least one adverse baseline failure before staging.");
        }
        const report = $_mb_75([$_mb_70(new $_mb_1([], 0)), result, $_mb_70(new $_mb_1([{ _0: "source_lesson", _1: $_mb_128($_mb_128(context, "binding"), "original") }, { _0: "original_guidance", _1: $_mb_128(context, "original_guidance") }, { _0: "revised_guidance", _1: $_mb_128(state.val, "guidance") }, { _0: "operator_rationale", _1: $_mb_128(state.val, "rationale") }], 4))]);
        const reason = $_mb_145($_mb_63("Operator-reported contrasting-case rehearsal. Supplied outputs and case labels are unverified; literal matches do not demonstrate generalization or a model run. Named-human review is still required.\n"), $_mb_66($_mb_67("JSON"), "stringify", [report, $_mb_61, $_mb_136(2)]));
        const stage = $_mb_70(new $_mb_1([{ _0: "guidance", _1: $_mb_128(state.val, "guidance") }, { _0: "reason", _1: reason }], 2));
        state.val = $_mb_75([$_mb_70(new $_mb_1([], 0)), state.val, $_mb_70(new $_mb_1([{ _0: "intake", _1: $_mb_75([$_mb_70(new $_mb_1([], 0)), $_mb_68(intake, []), $_mb_70(new $_mb_1([{ _0: "preview", _1: $_mb_61 }], 1))]) }, { _0: "revision", _1: $_mb_145($_mb_128(state.val, "revision"), $_mb_136(1)) }, { _0: "staged", _1: $_mb_71(true) }, { _0: "preview", _1: $_mb_61 }, { _0: "binding", _1: $_mb_75([$_mb_70(new $_mb_1([], 0)), $_mb_128(context, "binding"), $_mb_70(new $_mb_1([{ _0: "fields", _1: $_mb_75([$_mb_70(new $_mb_1([], 0)), $_mb_128($_mb_128(context, "binding"), "fields"), $_mb_70(new $_mb_1([], 0)), stage, $_mb_70(new $_mb_1([], 0))]) }], 1))]) }], 5))]);
        return $_mb_66($_mb_67("JSON"), "stringify", [$_mb_70(new $_mb_1([{ _0: "state", _1: state.val }, { _0: "stage", _1: stage }, { _0: "current", _1: $_mb_71(true) }, { _0: "preview_current", _1: $_mb_71(false) }, { _0: "eligible", _1: $_mb_71(true) }], 5))]);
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
  const error = $_mb_153(_try_err);
  return $_mb_66($_mb_67("JSON"), "stringify", [$_mb_70(new $_mb_1([{ _0: "state", _1: state.val }, { _0: "current", _1: $_mb_71(false) }, { _0: "preview_current", _1: $_mb_71(false) }, { _0: "error", _1: $_mb_68($_mb_67("String"), [$_mb_150($_mb_128(error, "message"), () => error)]) }], 4))]);
}
function $_mb_155(_tmp) {
  return createRequire$882(_tmp);
}
function $_mb_156(item, path) {
  let node = item;
  const _it = $_mb_107(path, $_mb_57);
  while (true) {
    const _bind = $_mb_88(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _key = _Some;
      node = $_mb_128(node, $_mb_90(_key));
      continue;
    }
  }
  return node;
}
function $_mb_59(path) {
  const load = $_mb_155($_mb_113($_mb_156($_mb_67("process"), "argv"), 1));
  return $_mb_118(load, [path]);
}
function $_mb_157() {
  let s = $_mb_68($_mb_78, [$_mb_61, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("begin") }], 1))]);
  const _bind = $_mb_146($_mb_72([$_mb_72([$_mb_63("case-1"), $_mb_70(new $_mb_1([{ _0: "name", _1: $_mb_63("Useful <&> 東京") }, { _0: "input", _1: $_mb_63("Routine task") }, { _0: "original", _1: $_mb_63("Source: correct") }, { _0: "revised", _1: $_mb_63("Source: correct") }, { _0: "required", _1: $_mb_63("Source:") }, { _0: "forbidden", _1: $_mb_63("invented") }], 6))]), $_mb_72([$_mb_63("case-2"), $_mb_70(new $_mb_1([{ _0: "name", _1: $_mb_63("Adverse") }, { _0: "input", _1: $_mb_63("Ambiguous task") }, { _0: "original", _1: $_mb_63("invented") }, { _0: "revised", _1: $_mb_63("Source: uncertainty") }, { _0: "required", _1: $_mb_63("Source:\nuncertainty") }, { _0: "forbidden", _1: $_mb_63("invented") }], 6))])]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const element_1360 = _bind$3[_];
      const id = $_mb_76(element_1360, "0");
      const fields = $_mb_76(element_1360, "1");
      const _bind$4 = $_mb_146($_mb_66($_mb_67("Object"), "entries", [fields]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$5) {
          const element_1690 = _bind$6[_$2];
          const field = $_mb_76(element_1690, "0");
          const value = $_mb_76(element_1690, "1");
          s = $_mb_68($_mb_78, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("edit") }, { _0: "case_id", _1: id }, { _0: "field", _1: field }, { _0: "value", _1: value }], 4))]);
          s;
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return s;
}
function $_mb_158() {
  const input = $_mb_157();
  const before = $_mb_66($_mb_67("JSON"), "stringify", [input]);
  const preview = $_mb_68($_mb_78, [input, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("compare") }], 1))]);
  $_mb_66($_mb_58, "equal", [$_mb_66($_mb_67("JSON"), "stringify", [input]), before]);
  $_mb_66($_mb_58, "equal", [$_mb_76($_mb_76(preview, "preview"), "ready"), $_mb_71(true)]);
  $_mb_66($_mb_58, "deepEqual", [$_mb_66($_mb_76($_mb_76(preview, "preview"), "cases"), "map", [$_mb_63((c) => $_mb_72([$_mb_76(c, "original_passed"), $_mb_76(c, "revised_passed"), $_mb_76(c, "total")]))]), $_mb_72([$_mb_72([$_mb_136(2), $_mb_136(2), $_mb_136(2)]), $_mb_72([$_mb_136(0), $_mb_136(3), $_mb_136(3)])])]);
  $_mb_66($_mb_58, "equal", [$_mb_76($_mb_76(preview, "preview"), "model_executed"), $_mb_71(false)]);
  $_mb_66($_mb_58, "equal", [$_mb_76($_mb_76(preview, "preview"), "activation_authorized"), $_mb_71(false)]);
  const result = $_mb_68($_mb_73, [preview, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("stage") }], 1))]);
  $_mb_66($_mb_58, "equal", [$_mb_76($_mb_76(result, "stage"), "guidance"), $_mb_63("Revised rule")]);
  const report = $_mb_66($_mb_67("JSON"), "parse", [$_mb_66($_mb_66($_mb_66($_mb_76($_mb_76(result, "stage"), "reason"), "split", [$_mb_63("\n")]), "slice", [$_mb_136(1)]), "join", [$_mb_63("\n")])]);
  $_mb_66($_mb_58, "equal", [$_mb_76(report, "operator_rationale"), $_mb_63("Improve the adverse case")]);
  $_mb_66($_mb_58, "equal", [$_mb_76(report, "factual_review_complete"), $_mb_71(false)]);
  $_mb_66($_mb_58, "equal", [$_mb_76($_mb_148($_mb_76(report, "cases"), $_mb_136(0)), "input"), $_mb_63("Routine task")]);
  $_mb_66($_mb_58, "equal", [$_mb_76($_mb_148($_mb_76(report, "cases"), $_mb_136(1)), "original_output"), $_mb_63("invented")]);
  $_mb_66($_mb_58, "deepEqual", [$_mb_76(report, "source_lesson"), $_mb_76($_mb_76($_mb_68($_mb_69, []), "binding"), "original")]);
  const c = $_mb_68($_mb_69, []);
  $_mb_149($_mb_76(c, "binding"), "fields", $_mb_75([$_mb_70(new $_mb_1([], 0)), $_mb_76($_mb_76(c, "binding"), "fields"), $_mb_70(new $_mb_1([], 0)), $_mb_76(result, "stage"), $_mb_70(new $_mb_1([], 0))]));
  $_mb_66($_mb_58, "equal", [$_mb_76($_mb_68($_mb_73, [$_mb_76(result, "state"), $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("inspect") }], 1)), c]), "current"), $_mb_71(true)]);
  $_mb_66($_mb_58, "equal", [$_mb_76($_mb_68($_mb_73, [$_mb_76(result, "state"), $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("stage") }], 1)), c]), "stage"), $_mb_79()]);
  return $_mb_79();
}
function $_mb_159() {
  const _bind = $_mb_146($_mb_72([$_mb_70(new $_mb_1([{ _0: "field", _1: $_mb_63("guidance") }, { _0: "value", _1: $_mb_63("  Exact new <&> 東京\n ") }], 2)), $_mb_70(new $_mb_1([{ _0: "field", _1: $_mb_63("rationale") }, { _0: "value", _1: $_mb_63("More context") }], 2)), $_mb_70(new $_mb_1([{ _0: "case_id", _1: $_mb_63("case-1") }, { _0: "field", _1: $_mb_63("input") }, { _0: "value", _1: $_mb_63("New task") }], 3)), $_mb_70(new $_mb_1([{ _0: "case_id", _1: $_mb_63("case-1") }, { _0: "field", _1: $_mb_63("revised") }, { _0: "value", _1: $_mb_63("Source: retained") }], 3)), $_mb_70(new $_mb_1([{ _0: "case_id", _1: $_mb_63("case-1") }, { _0: "field", _1: $_mb_63("required") }, { _0: "value", _1: $_mb_63("Source:") }], 3))]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const a = _bind$3[_];
      const s = $_mb_68($_mb_78, [$_mb_68($_mb_78, [$_mb_157(), $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("compare") }], 1))]), $_mb_75([$_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("edit") }], 1)), a, $_mb_70(new $_mb_1([], 0))])]);
      $_mb_66($_mb_58, "equal", [$_mb_76(s, "preview"), $_mb_61]);
      $_mb_66($_mb_58, "match", [$_mb_76($_mb_68($_mb_73, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("stage") }], 1))]), "error"), $_mb_133("RegExp", [$_mb_63("Compare this exact"), $_mb_63("")])]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_79();
}
function $_mb_160() {
  let s = $_mb_68($_mb_78, [$_mb_157(), $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("edit") }, { _0: "case_id", _1: $_mb_63("case-1") }, { _0: "field", _1: $_mb_63("revised") }, { _0: "value", _1: $_mb_63("invented") }], 4))]);
  s = $_mb_68($_mb_78, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("compare") }], 1))]);
  s;
  $_mb_66($_mb_58, "equal", [$_mb_76($_mb_76(s, "preview"), "ready"), $_mb_71(false)]);
  $_mb_66($_mb_58, "equal", [$_mb_76($_mb_148($_mb_76($_mb_76(s, "preview"), "cases"), $_mb_136(0)), "regressions"), $_mb_136(2)]);
  $_mb_66($_mb_58, "match", [$_mb_76($_mb_68($_mb_73, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("stage") }], 1))]), "error"), $_mb_133("RegExp", [$_mb_63("Preserve all"), $_mb_63("")])]);
  s = $_mb_68($_mb_78, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("edit") }, { _0: "case_id", _1: $_mb_63("case-1") }, { _0: "field", _1: $_mb_63("revised") }, { _0: "value", _1: $_mb_63("Source: correct") }], 4))]);
  s;
  s = $_mb_68($_mb_78, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("edit") }, { _0: "field", _1: $_mb_63("guidance") }, { _0: "value", _1: $_mb_63("  Exact revised\n東京 <&>  ") }], 3))]);
  s;
  s = $_mb_68($_mb_78, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("compare") }], 1))]);
  s;
  $_mb_66($_mb_58, "equal", [$_mb_76($_mb_76($_mb_68($_mb_73, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("stage") }], 1))]), "stage"), "guidance"), $_mb_63("  Exact revised\n東京 <&>  ")]);
  return $_mb_79();
}
function $_mb_161() {
  const _bind = $_mb_146($_mb_72([$_mb_72([$_mb_63("case-1"), $_mb_63("invented")]), $_mb_72([$_mb_63("case-2"), $_mb_63("Source: uncertainty")])]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const element_4237 = _bind$3[_];
      const id = $_mb_76(element_4237, "0");
      const value = $_mb_76(element_4237, "1");
      let s = $_mb_68($_mb_78, [$_mb_157(), $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("edit") }, { _0: "case_id", _1: id }, { _0: "field", _1: $_mb_63("original") }, { _0: "value", _1: value }], 4))]);
      s = $_mb_68($_mb_78, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("compare") }], 1))]);
      s;
      $_mb_66($_mb_58, "equal", [$_mb_76($_mb_76(s, "preview"), "ready"), $_mb_71(false)]);
      $_mb_66($_mb_58, "equal", [$_mb_76($_mb_68($_mb_73, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("stage") }], 1))]), "stage"), $_mb_79()]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_79();
}
function $_mb_162() {
  const s = $_mb_68($_mb_78, [$_mb_157(), $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("compare") }], 1))]);
  const _bind = $_mb_146($_mb_72([$_mb_63((c) => $_mb_149(c, "eligible", $_mb_71(false))), $_mb_63((c) => $_mb_149($_mb_76($_mb_76(c, "binding"), "original"), "record_digest", $_mb_63("changed"))), $_mb_63((c) => $_mb_149($_mb_76(c, "binding"), "current", $_mb_63("old"))), $_mb_63((c) => $_mb_149($_mb_76(c, "binding"), "head", $_mb_63("head3"))), $_mb_63((c) => $_mb_149($_mb_76(c, "binding"), "reviews", $_mb_72([$_mb_63("other")]))), $_mb_63((c) => $_mb_149($_mb_76($_mb_76(c, "binding"), "fields"), "version", $_mb_63("4"))), $_mb_63((c) => $_mb_149($_mb_76(c, "binding"), "change_id", $_mb_63("new")))]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const mutate = _bind$3[_];
      const c = $_mb_68($_mb_69, []);
      $_mb_68(mutate, [c]);
      const r = $_mb_68($_mb_73, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("stage") }], 1)), c]);
      $_mb_66($_mb_58, "ok", [$_mb_76(r, "error")]);
      $_mb_66($_mb_58, "deepEqual", [$_mb_76(r, "state"), s]);
      $_mb_66($_mb_58, "equal", [$_mb_76(r, "stage"), $_mb_79()]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_79();
}
function $_mb_163() {
  const s = $_mb_157();
  $_mb_66($_mb_58, "deepEqual", [$_mb_76($_mb_68($_mb_73, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("begin") }], 1))]), "state"), s]);
  $_mb_66($_mb_58, "match", [$_mb_76($_mb_68($_mb_73, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("edit") }, { _0: "expected_revision", _1: $_mb_136(0) }, { _0: "field", _1: $_mb_63("guidance") }, { _0: "value", _1: $_mb_63("stale") }], 4))]), "error"), $_mb_133("RegExp", [$_mb_63("draft or request changed"), $_mb_63("")])]);
  const _bind = $_mb_146($_mb_72([$_mb_63("edit"), $_mb_63("compare"), $_mb_63("stage"), $_mb_63("discard")]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const kind = _bind$3[_];
      $_mb_66($_mb_58, "deepEqual", [$_mb_76($_mb_68($_mb_73, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: kind }], 1)), $_mb_68($_mb_69, []), $_mb_71(true)]), "state"), s]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  $_mb_66($_mb_58, "equal", [$_mb_76($_mb_68($_mb_73, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("discard") }], 1)), $_mb_68($_mb_69, [])]), "state"), $_mb_61]);
  $_mb_66($_mb_58, "equal", [$_mb_76($_mb_68($_mb_73, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("discard") }], 1)), $_mb_70(new $_mb_1([{ _0: "eligible", _1: $_mb_71(false) }, { _0: "binding", _1: $_mb_70(new $_mb_1([{ _0: "change_id", _1: $_mb_63("draft-1") }, { _0: "rehearsal_epoch", _1: $_mb_63("epoch-1") }], 2)) }], 2))]), "state"), $_mb_61]);
  $_mb_66($_mb_58, "equal", [$_mb_76($_mb_68($_mb_73, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("stage") }, { _0: "expected_change", _1: $_mb_63("closed-draft") }], 2))]), "stage"), $_mb_79()]);
  return $_mb_79();
}
function $_mb_164() {
  let s = $_mb_157();
  $_mb_66($_mb_58, "match", [$_mb_76($_mb_68($_mb_73, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("remove") }, { _0: "case_id", _1: $_mb_63("case-1") }], 2))]), "error"), $_mb_133("RegExp", [$_mb_63("at least two"), $_mb_63("")])]);
  let _tmp = $_mb_136(0);
  while (true) {
    const n = _tmp;
    if ($_mb_139($_mb_71($_mb_143(n) < $_mb_143($_mb_136(4))))) {
      s = $_mb_68($_mb_78, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("add") }, { _0: "case_kind", _1: $_mb_139($_mb_137($_mb_109($_mb_143(n), $_mb_143($_mb_136(2))))) ? $_mb_63("useful") : $_mb_63("adverse") }], 2))]);
      s;
      _tmp = $_mb_137($_mb_143(n) + 1);
      continue;
    } else {
      break;
    }
  }
  $_mb_66($_mb_58, "equal", [$_mb_76($_mb_76(s, "cases"), "length"), $_mb_136(6)]);
  $_mb_66($_mb_58, "match", [$_mb_76($_mb_68($_mb_73, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("add") }, { _0: "case_kind", _1: $_mb_63("useful") }], 2))]), "error"), $_mb_133("RegExp", [$_mb_63("2–6"), $_mb_63("")])]);
  s = $_mb_68($_mb_78, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("remove") }, { _0: "case_id", _1: $_mb_63("case-3") }], 2))]);
  s;
  s = $_mb_68($_mb_78, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("add") }, { _0: "case_kind", _1: $_mb_63("adverse") }], 2))]);
  s;
  $_mb_66($_mb_58, "equal", [$_mb_76($_mb_148($_mb_76(s, "cases"), $_mb_136(5)), "id"), $_mb_63("case-7")]);
  $_mb_66($_mb_58, "match", [$_mb_76($_mb_68($_mb_73, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("remove") }, { _0: "case_id", _1: $_mb_63("case-3") }], 2))]), "error"), $_mb_133("RegExp", [$_mb_63("no longer"), $_mb_63("")])]);
  return $_mb_79();
}
function $_mb_165() {
  const s = $_mb_157();
  const _bind = $_mb_146($_mb_72([$_mb_70(new $_mb_1([{ _0: "field", _1: $_mb_63("guidance") }, { _0: "value", _1: $_mb_66($_mb_63("x"), "repeat", [$_mb_136(8193)]) }], 2)), $_mb_70(new $_mb_1([{ _0: "case_id", _1: $_mb_63("case-1") }, { _0: "field", _1: $_mb_63("required") }, { _0: "value", _1: $_mb_66($_mb_63("x"), "repeat", [$_mb_136(5141)]) }], 3)), $_mb_70(new $_mb_1([{ _0: "case_id", _1: $_mb_63("case-1") }, { _0: "field", _1: $_mb_63("name") }, { _0: "value", _1: $_mb_66($_mb_63("x"), "repeat", [$_mb_136(257)]) }], 3)), $_mb_70(new $_mb_1([{ _0: "field", _1: $_mb_63("invented") }, { _0: "value", _1: $_mb_63("x") }], 2)), $_mb_70(new $_mb_1([{ _0: "case_id", _1: $_mb_63("missing") }, { _0: "field", _1: $_mb_63("input") }, { _0: "value", _1: $_mb_63("x") }], 3))]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const a = _bind$3[_];
      const r = $_mb_68($_mb_73, [s, $_mb_75([$_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("edit") }], 1)), a, $_mb_70(new $_mb_1([], 0))])]);
      $_mb_66($_mb_58, "ok", [$_mb_76(r, "error")]);
      $_mb_66($_mb_58, "deepEqual", [$_mb_76(r, "state"), s]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_79();
}
function $_mb_166() {
  $_mb_66($_mb_58, "ok", [$_mb_76($_mb_66($_mb_67("JSON"), "parse", [$_mb_68($_mb_62, [$_mb_63("{")])]), "error")]);
  const s = $_mb_68($_mb_78, [$_mb_157(), $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("compare") }], 1))]);
  $_mb_149($_mb_148($_mb_76($_mb_76(s, "preview"), "cases"), $_mb_136(0)), "original_passed", $_mb_136(0));
  $_mb_66($_mb_58, "match", [$_mb_76($_mb_68($_mb_73, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("stage") }], 1))]), "error"), $_mb_133("RegExp", [$_mb_63("Recompare"), $_mb_63("")])]);
  const malformed = $_mb_75([$_mb_70(new $_mb_1([], 0)), $_mb_157(), $_mb_70(new $_mb_1([{ _0: "cases", _1: $_mb_61 }], 1))]);
  $_mb_66($_mb_58, "equal", [$_mb_76($_mb_68($_mb_73, [malformed, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("discard") }], 1))]), "state"), $_mb_61]);
  return $_mb_79();
}
function $_mb_167() {
  const s = $_mb_157();
  const c = $_mb_68($_mb_69, []);
  $_mb_149($_mb_76(c, "binding"), "fields", $_mb_66($_mb_67("Object"), "fromEntries", [$_mb_66($_mb_66($_mb_67("Object"), "entries", [$_mb_76($_mb_76(c, "binding"), "fields")]), "reverse", [])]));
  $_mb_66($_mb_58, "equal", [$_mb_76($_mb_76($_mb_76($_mb_68($_mb_73, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("compare") }], 1)), c]), "state"), "preview"), "ready"), $_mb_71(true)]);
  return $_mb_79();
}
function $_mb_168() {
  let s = $_mb_157();
  let _tmp = $_mb_136(3);
  while (true) {
    const i = _tmp;
    if ($_mb_139($_mb_71($_mb_143(i) <= $_mb_143($_mb_136(6))))) {
      s = $_mb_68($_mb_78, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("add") }, { _0: "case_kind", _1: $_mb_63("adverse") }], 2))]);
      s;
      const _bind = $_mb_146($_mb_66($_mb_67("Object"), "entries", [$_mb_70(new $_mb_1([{ _0: "name", _1: $_mb_145($_mb_63("Extra "), i) }, { _0: "input", _1: $_mb_145($_mb_63("Input "), i) }, { _0: "original", _1: $_mb_63("invented") }, { _0: "revised", _1: $_mb_63("Source: fixed") }, { _0: "required", _1: $_mb_63("Source:") }, { _0: "forbidden", _1: $_mb_63("invented") }], 6))]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$2) {
          const element_8661 = _bind$3[_];
          const field = $_mb_76(element_8661, "0");
          const value = $_mb_76(element_8661, "1");
          s = $_mb_68($_mb_78, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("edit") }, { _0: "case_id", _1: $_mb_145($_mb_63("case-"), i) }, { _0: "field", _1: field }, { _0: "value", _1: value }], 4))]);
          s;
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = $_mb_137($_mb_143(i) + 1);
      continue;
    } else {
      break;
    }
  }
  s = $_mb_68($_mb_78, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("edit") }, { _0: "case_id", _1: $_mb_63("case-6") }, { _0: "field", _1: $_mb_63("revised") }, { _0: "value", _1: $_mb_145($_mb_63("Source: "), $_mb_66($_mb_63("x"), "repeat", [$_mb_136(8184)])) }], 4))]);
  s;
  s = $_mb_68($_mb_78, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("compare") }], 1))]);
  s;
  $_mb_66($_mb_58, "equal", [$_mb_76($_mb_76($_mb_76(s, "preview"), "cases"), "length"), $_mb_136(6)]);
  $_mb_66($_mb_58, "equal", [$_mb_76($_mb_76(s, "preview"), "ready"), $_mb_71(true)]);
  const result = $_mb_68($_mb_73, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("stage") }], 1))]);
  $_mb_66($_mb_58, "ok", [$_mb_76(result, "stage")]);
  $_mb_66($_mb_58, "equal", [$_mb_76($_mb_76($_mb_148($_mb_76($_mb_66($_mb_67("JSON"), "parse", [$_mb_66($_mb_66($_mb_66($_mb_76($_mb_76(result, "stage"), "reason"), "split", [$_mb_63("\n")]), "slice", [$_mb_136(1)]), "join", [$_mb_63("\n")])]), "cases"), $_mb_136(5)), "revised_output"), "length"), $_mb_136(8192)]);
  return $_mb_79();
}
function $_mb_169() {
  const old = $_mb_68($_mb_69, []);
  const first = $_mb_68($_mb_78, [$_mb_61, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("begin") }], 1)), old]);
  const fresh = $_mb_68($_mb_69, []);
  $_mb_149($_mb_76(fresh, "binding"), "rehearsal_epoch", $_mb_63("epoch-2"));
  const next = $_mb_68($_mb_78, [$_mb_61, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("begin") }], 1)), fresh]);
  $_mb_66($_mb_58, "equal", [$_mb_76(first, "revision"), $_mb_76(next, "revision")]);
  const _bind = $_mb_146($_mb_72([$_mb_63("edit"), $_mb_63("discard"), $_mb_63("stage"), $_mb_63("compare"), $_mb_63("add"), $_mb_63("remove"), $_mb_63("begin")]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const kind = _bind$3[_];
      const result = $_mb_68($_mb_73, [next, $_mb_70(new $_mb_1([{ _0: "kind", _1: kind }, { _0: "expected_epoch", _1: $_mb_76($_mb_76(old, "binding"), "rehearsal_epoch") }, { _0: "field", _1: $_mb_63("guidance") }, { _0: "value", _1: $_mb_63("detached") }], 4)), fresh]);
      $_mb_66($_mb_58, "match", [$_mb_76(result, "error"), $_mb_133("RegExp", [$_mb_63("draft or request changed"), $_mb_63("")])]);
      $_mb_66($_mb_58, "deepEqual", [$_mb_76(result, "state"), next]);
      $_mb_66($_mb_58, "equal", [$_mb_76(result, "stage"), $_mb_79()]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const delayed_start = $_mb_68($_mb_73, [$_mb_61, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("begin") }, { _0: "expected_epoch", _1: $_mb_76($_mb_76(old, "binding"), "rehearsal_epoch") }], 2)), fresh]);
  $_mb_66($_mb_58, "ok", [$_mb_76(delayed_start, "error")]);
  $_mb_66($_mb_58, "equal", [$_mb_76(delayed_start, "state"), $_mb_61]);
  return $_mb_79();
}
(() => {
  $_mb_68($_mb_80, [$_mb_63("real production reducer compares contrasting outputs and stages exact ordinary fields"), $_mb_63($_mb_158)]);
  $_mb_68($_mb_80, [$_mb_63("guidance, checks, outputs, case edits and rationale invalidate prior preview"), $_mb_63($_mb_159)]);
  $_mb_68($_mb_80, [$_mb_63("iterative correction shows regression, blocks stage, then accepts exact corrected guidance"), $_mb_63($_mb_160)]);
  $_mb_68($_mb_80, [$_mb_63("unknown-useful baseline and no adverse improvement cannot be staged"), $_mb_63($_mb_161)]);
  $_mb_68($_mb_80, [$_mb_63("stale lesson, history, current, review, fields and reopened draft block stage without losing edits"), $_mb_63($_mb_162)]);
  $_mb_68($_mb_80, [$_mb_63("old controls, duplicate starts, pending actions and interruptions preserve ownership"), $_mb_63($_mb_163)]);
  $_mb_68($_mb_80, [$_mb_63("six-case bound and remove permit continued work with stable identities"), $_mb_63($_mb_164)]);
  const _bind = $_mb_146($_mb_72([$_mb_72([$_mb_63("contradictory exact"), $_mb_63((s) => $_mb_149($_mb_148($_mb_76(s, "cases"), $_mb_136(0)), "forbidden", $_mb_63("Source:"))), $_mb_133("RegExp", [$_mb_63("Contradictory"), $_mb_63("")])]), $_mb_72([$_mb_63("contradictory substring"), $_mb_63((s) => $_mb_149($_mb_148($_mb_76(s, "cases"), $_mb_136(0)), "forbidden", $_mb_63("Source"))), $_mb_133("RegExp", [$_mb_63("Contradictory"), $_mb_63("")])]), $_mb_72([$_mb_63("duplicate checks"), $_mb_63((s) => $_mb_149($_mb_148($_mb_76(s, "cases"), $_mb_136(0)), "required", $_mb_63("Source:\nSource:"))), $_mb_133("RegExp", [$_mb_63("unique"), $_mb_63("")])]), $_mb_72([$_mb_63("no checks"), $_mb_63((s) => {
    $_mb_149($_mb_148($_mb_76(s, "cases"), $_mb_136(0)), "required", $_mb_63(""));
    $_mb_149($_mb_148($_mb_76(s, "cases"), $_mb_136(0)), "forbidden", $_mb_63(""));
    return $_mb_79();
  }), $_mb_133("RegExp", [$_mb_63("1–20"), $_mb_63("")])]), $_mb_72([$_mb_63("too many checks"), $_mb_63((s) => $_mb_149($_mb_148($_mb_76(s, "cases"), $_mb_136(0)), "required", $_mb_66($_mb_66($_mb_67("Array"), "from", [$_mb_70(new $_mb_1([{ _0: "length", _1: $_mb_136(21) }], 1)), $_mb_63((__value, i) => $_mb_145($_mb_63("check"), i))]), "join", [$_mb_63("\n")]))), $_mb_133("RegExp", [$_mb_63("1–20"), $_mb_63("")])]), $_mb_72([$_mb_63("long fragment"), $_mb_63((s) => $_mb_149($_mb_148($_mb_76(s, "cases"), $_mb_136(0)), "required", $_mb_66($_mb_63("x"), "repeat", [$_mb_136(257)]))), $_mb_133("RegExp", [$_mb_63("256"), $_mb_63("")])]), $_mb_72([$_mb_63("oversized stored output"), $_mb_63((s) => $_mb_149($_mb_148($_mb_76(s, "cases"), $_mb_136(0)), "original", $_mb_66($_mb_63("x"), "repeat", [$_mb_136(8193)]))), $_mb_133("RegExp", [$_mb_63("8192"), $_mb_63("")])]), $_mb_72([$_mb_63("blank input"), $_mb_63((s) => $_mb_149($_mb_148($_mb_76(s, "cases"), $_mb_136(0)), "input", $_mb_63(" "))), $_mb_133("RegExp", [$_mb_63("supply"), $_mb_63("")])]), $_mb_72([$_mb_63("duplicate inputs"), $_mb_63((s) => $_mb_149($_mb_148($_mb_76(s, "cases"), $_mb_136(1)), "input", $_mb_76($_mb_148($_mb_76(s, "cases"), $_mb_136(0)), "input"))), $_mb_133("RegExp", [$_mb_63("distinct"), $_mb_63("")])]), $_mb_72([$_mb_63("no useful case"), $_mb_63((s) => $_mb_149($_mb_148($_mb_76(s, "cases"), $_mb_136(0)), "kind", $_mb_63("adverse"))), $_mb_133("RegExp", [$_mb_63("known-useful"), $_mb_63("")])]), $_mb_72([$_mb_63("no adverse case"), $_mb_63((s) => $_mb_149($_mb_148($_mb_76(s, "cases"), $_mb_136(1)), "kind", $_mb_63("useful"))), $_mb_133("RegExp", [$_mb_63("known-useful"), $_mb_63("")])]), $_mb_72([$_mb_63("unchanged guidance"), $_mb_63((s) => $_mb_149(s, "guidance", $_mb_63("Original rule"))), $_mb_133("RegExp", [$_mb_63("Revise the guidance"), $_mb_63("")])]), $_mb_72([$_mb_63("blank rationale"), $_mb_63((s) => $_mb_149(s, "rationale", $_mb_63(" "))), $_mb_133("RegExp", [$_mb_63("rationale"), $_mb_63("")])]), $_mb_72([$_mb_63("bad shape"), $_mb_63((s) => $_mb_149($_mb_148($_mb_76(s, "cases"), $_mb_136(0)), "input", $_mb_61)), $_mb_133("RegExp", [$_mb_63("malformed"), $_mb_63("")])]), $_mb_72([$_mb_63("too few cases"), $_mb_63((s) => $_mb_66($_mb_76(s, "cases"), "pop", [])), $_mb_133("RegExp", [$_mb_63("malformed"), $_mb_63("")])])]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const element_6286 = _bind$3[_];
      const name = $_mb_76(element_6286, "0");
      const mutate = $_mb_76(element_6286, "1");
      const pattern = $_mb_76(element_6286, "2");
      $_mb_68($_mb_80, [name, $_mb_63(() => {
        const s = $_mb_157();
        $_mb_68(mutate, [s]);
        $_mb_66($_mb_58, "match", [$_mb_76($_mb_68($_mb_73, [s, $_mb_70(new $_mb_1([{ _0: "kind", _1: $_mb_63("compare") }], 1))]), "error"), pattern]);
        return $_mb_79();
      })]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  $_mb_68($_mb_80, [$_mb_63("edits reject oversize without truncation and unknown fields or cases"), $_mb_63($_mb_165)]);
  $_mb_68($_mb_80, [$_mb_63("malformed JSON and forged previews fail closed"), $_mb_63($_mb_166)]);
  $_mb_68($_mb_80, [$_mb_63("object key order is immaterial and original input remains immutable"), $_mb_63($_mb_167)]);
  $_mb_68($_mb_80, [$_mb_63("all six cases are evaluated and exact boundary text is retained"), $_mb_63($_mb_168)]);
  $_mb_68($_mb_80, [$_mb_63("rehearsal owner epoch rejects old input, discard, stage and begin despite matching ordinary revision and reset counter"), $_mb_63($_mb_169)]);
})();
