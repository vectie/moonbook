// Generated from ui/rabbita-book/browser/lesson_retained_cases_tests by moon run build-browser.mbtx (ui/rabbita-book)
import { createRequire as createRequire$954 } from "node:module";
function $_mb_0(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $_mb_1(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
var $_mb_54 = $_mb_10();
const _p = $_mb_55();
var $_mb_56 = _p;
var $_mb_57 = $_mb_58($_mb_59);
var $_mb_60 = $_mb_58((c) => $_mb_61($_mb_62("JSON"), "parse", [$_mb_63($_mb_57, [$_mb_61($_mb_62("JSON"), "stringify", [c])])]));
var $_mb_64 = $_mb_58((n) => $_mb_65(new $_mb_0([{ _0: "record_id", _1: $_mb_58("lesson") }, { _0: "record_version", _1: $_mb_63($_mb_62("String"), [n]) }, { _0: "record_digest", _1: $_mb_66($_mb_58("exact-"), n) }], 3)));
var $_mb_67 = 0;
var $_mb_68 = new $_mb_1(".", 0, 1);
var $_mb_69 = $_mb_70("node:assert/strict");
var $_mb_71 = $_mb_58($_mb_72);
var $_mb_73 = $_mb_58((s, a, arg_2, arg_3) => {
  const c = $_mb_74(arg_2, () => $_mb_75());
  const pending = $_mb_74(arg_3, () => $_mb_76(false));
  return $_mb_61($_mb_62("JSON"), "parse", [$_mb_63($_mb_71, [$_mb_61($_mb_62("JSON"), "stringify", [$_mb_65(new $_mb_0([{ _0: "state", _1: s }, { _0: "context", _1: c }, { _0: "retained_cases", _1: $_mb_63($_mb_60, [c]) }, { _0: "pending", _1: pending }, { _0: "action", _1: $_mb_77([$_mb_65(new $_mb_0([{ _0: "expected_change", _1: $_mb_78($_mb_78(c, "binding"), "change_id") }, { _0: "expected_epoch", _1: $_mb_78($_mb_78(c, "binding"), "rehearsal_epoch") }, { _0: "expected_revision", _1: $_mb_79($_mb_78(s, "revision"), () => $_mb_56) }], 3)), a, $_mb_65(new $_mb_0([], 0))]) }], 5))])])]);
});
var $_mb_80 = $_mb_58((x) => $_mb_61($_mb_62("JSON"), "parse", [$_mb_61($_mb_62("JSON"), "stringify", [x])]));
var $_mb_81 = $_mb_70("node:test");
function $_mb_82(self, start, end) {
  return new $_mb_1(self.str, self.start + start | 0, self.start + end | 0);
}
function $_mb_83(capacity) {
  return capacity >= 0 ? new $_mb_2("") : $panic("capacity must be non-negative");
}
function $_mb_41(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function $_mb_38(self, str) {
  self.val = `${self.val}${str}`;
}
function $_mb_84(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function $_mb_42(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_37 });
}
function $_mb_43(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_37 });
}
function $_mb_85(self, start, end) {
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
  return lo >= hi ? new $_mb_1(self, lo, lo) : new $_mb_1(self, lo, hi);
}
function $_mb_39(self, value, start, len) {
  $_mb_40(self, $_mb_85(value, start, start + len | 0));
}
function $_mb_47(self) {
  const logger = $_mb_83(8);
  $_mb_86(self, { self: logger, method_table: $_mb_37 });
  return logger.val;
}
function $_mb_87(self, obj) {
  $_mb_88(obj, self);
}
function $_mb_89(self) {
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
function $_mb_90(f, size_hint) {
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
function $_mb_91(self) {
  return self.str.substring(self.start, self.end);
}
function $_mb_92(self) {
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
          return $_mb_84(c1, c2);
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
  self.val = `${self.val}${$_mb_91(str)}`;
}
function $_mb_93(pattern) {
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
function $_mb_94(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = $_mb_93(pattern);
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
function $_mb_95(data, start, candidate_end, first, last_offset, last) {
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
function $_mb_96(data, start, candidate_end, first, last_offset, last) {
  return $_mb_95(data, start, candidate_end, first, last_offset, last);
}
function $_mb_97(left, left_start, right, right_start, length) {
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
function $_mb_98(target, pattern) {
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
      const found = $_mb_96(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if ($_mb_97(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return $_mb_94(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function $_mb_99(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = $_mb_4(target.str, target_start, target_start + (target.end - target.start | 0) | 0, $_mb_5(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return $_mb_98(target, pattern);
  }
}
function $_mb_100(data, start, end, code) {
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
function $_mb_101(data, start, end, code) {
  return (end - start | 0) <= 8 ? $_mb_100(data, start, end, code) : $_mb_4(data, start, end, $_mb_6(code));
}
function $_mb_102(target, start, end, code) {
  const target_start = target.start;
  const found = $_mb_101(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function $_mb_103(self, code) {
  const found = $_mb_102(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function $_mb_104(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return $_mb_67;
    }
    case 1: {
      return $_mb_103(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : $_mb_99(self, str);
    }
  }
}
function $_mb_105(self, f) {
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
function $_mb_106(self) {
  return String.fromCodePoint(self);
}
function $_mb_107(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return $_mb_105($_mb_92(self), (c) => {
      const _bind = $_mb_106(c);
      return new $_mb_1(_bind, 0, _bind.length);
    });
  }
  const remaining = new $_mb_7(self);
  return $_mb_90(() => {
    const _bind = remaining.val;
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _view = _Some;
      const _bind$2 = $_mb_104(_view, sep);
      if (_bind$2 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$2;
        const _end = _Some$2;
        remaining.val = $_mb_82(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return $_mb_82(_view, 0, _end);
      }
    }
  }, undefined);
}
function $_mb_108(self, sep) {
  return $_mb_107(new $_mb_1(self, 0, self.length), sep);
}
function $_mb_109(len) {
  return new $_mb_8(new Array(len), len);
}
function $_mb_110(self) {
  return self;
}
function $_mb_88(self, logger) {
  logger.method_table.method_0(logger.self, $_mb_9(self));
}
function $_mb_111(self, key) {
  return $_mb_11(self, key);
}
function $_mb_112(self, key) {
  return $_mb_11(self, key);
}
function $_mb_113(self, index) {
  return $_mb_11(self, index);
}
function $_mb_114(self, index) {
  return $_mb_11(self, index);
}
function $_mb_115(self, key, value) {
  $_mb_12(self, key, value);
}
function $_mb_116(self, args) {
  return $_mb_13(self, args);
}
function $_mb_117(self, args) {
  return $_mb_13(self, args);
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
function $_mb_121(self, key, args) {
  return $_mb_14(self, key, args);
}
function $_mb_122(self, key, args) {
  return $_mb_14(self, key, args);
}
function $_mb_123(self, args) {
  return $_mb_15(self, args);
}
function $_mb_124(op, map_ok) {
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
  $_mb_12(self, key, value);
}
function $_mb_55() {
  return $_mb_17();
}
function $_mb_127(self) {
  const _Error_ = self;
  const _inner = _Error_._0;
  const cause = $_mb_32(_inner);
  return !$_mb_28(cause) ? new $_mb_35(cause) : $_mb_34;
}
function $_mb_86(self, logger) {
  logger.method_table.method_0(logger.self, "@js.Error: ");
  const _Error_ = self;
  const _inner = _Error_._0;
  $_mb_87(logger, _inner);
  const _bind = $_mb_127(self);
  if (_bind.$tag === 1) {
    const _Some = _bind;
    const _cause_inner = _Some._0;
    logger.method_table.method_0(logger.self, "\n  caused by:\n");
    $_mb_87(logger, _cause_inner);
    return;
  } else {
    return;
  }
}
function $_mb_128(target, key) {
  return $_mb_112(target, key);
}
function $_mb_129(v) {
  return !$_mb_27(v) && !$_mb_28(v);
}
function $_mb_61(target, name, args) {
  return $_mb_121(target, name, args);
}
function $_mb_130(target, name, args) {
  $_mb_61(target, name, args);
}
function $_mb_62(name) {
  return $_mb_128($_mb_54, name);
}
function $_mb_131() {
  return $_mb_62("undefined");
}
function $_mb_78(target, key) {
  return $_mb_129(target) ? $_mb_128(target, key) : $_mb_131();
}
function $_mb_132(val, fallback) {
  return $_mb_30(val) ? val : fallback;
}
function $_mb_133(target, key) {
  return $_mb_132($_mb_78(target, key), "");
}
function $_mb_134(name, args) {
  return $_mb_123($_mb_62(name), args);
}
function $_mb_135(op) {
  return $_mb_125(op, undefined);
}
function $_mb_136(err) {
  _L: {
    if (err.$tag === 0) {
      const _Error_ = err;
      const _problem = _Error_._0;
      if ($_mb_129($_mb_78(_problem, "message"))) {
        return $_mb_133(_problem, "message");
      } else {
        break _L;
      }
    } else {
      break _L;
    }
  }
  return $_mb_44(err);
}
function $_mb_58(item) {
  return item;
}
function $_mb_137(item) {
  return item;
}
function $_mb_138(item) {
  return item;
}
function $_mb_76(item) {
  return item;
}
function $_mb_139(item) {
  return item;
}
function $_mb_65(fields) {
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
      $_mb_126(result, _key, _value);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function $_mb_140(item) {
  return $_mb_120($_mb_62("Boolean"), [item]);
}
function $_mb_141(item) {
  return $_mb_117($_mb_62("String"), [item]);
}
function $_mb_142(item) {
  return $_mb_122($_mb_62("Array"), "isArray", [item]);
}
function $_mb_143(item, limit) {
  if (!$_mb_142(item)) {
    return new $_mb_8([], 0);
  }
  const n = $_mb_111(item, "length");
  const _p$2 = n < limit ? n : limit;
  if (_p$2 <= 0) {
    return new $_mb_8([], 0);
  } else {
    const _p$3 = $_mb_109(_p$2);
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
function $_mb_144(item) {
  return $_mb_119($_mb_62("Number"), [item]);
}
function $_mb_145(left, right) {
  if ($_mb_29(left) && $_mb_29(right)) {
    return $_mb_144(left) === $_mb_144(right);
  }
  return $_mb_122($_mb_62("Object"), "is", [left, right]);
}
function $_mb_66(left, right) {
  return $_mb_30(left) || $_mb_30(right) ? $_mb_58(`${$_mb_141(left)}${$_mb_141(right)}`) : $_mb_138($_mb_144(left) + $_mb_144(right));
}
function $_mb_146(value) {
  return $_mb_143($_mb_61($_mb_62("Array"), "from", [value]), 2147483647);
}
function $_mb_147(items) {
  return $_mb_58(items);
}
function $_mb_148(items) {
  return $_mb_61($_mb_147(items), "flat", []);
}
function $_mb_77(items) {
  return $_mb_61($_mb_62("Object"), "assign", items);
}
function $_mb_149(source, key) {
  return $_mb_129(source) ? $_mb_112(source, $_mb_141(key)) : $_mb_131();
}
function $_mb_150(target, key, value) {
  $_mb_115(target, key, value);
  return value;
}
function $_mb_151(item, other) {
  return $_mb_140(item) ? item : other();
}
function $_mb_79(item, other) {
  return $_mb_129(item) ? item : other();
}
function $_mb_152(item, next) {
  return $_mb_140(item) ? next() : item;
}
function $_mb_74(item, other) {
  return $_mb_28(item) ? other() : item;
}
function $_mb_63(callable, args) {
  return $_mb_116(callable, args);
}
function $_mb_153(value) {
  return $_mb_30(value) ? "string" : $_mb_26(value) ? "boolean" : $_mb_29(value) ? "number" : $_mb_28(value) ? "undefined" : $_mb_31(value) ? "symbol" : !$_mb_27(value) && $_mb_129($_mb_78(value, "call")) ? "function" : "object";
}
function $_mb_154(err) {
  return $_mb_65(new $_mb_0([{ _0: "message", _1: $_mb_58($_mb_136(err)) }], 1));
}
function $_mb_155(i) {
  i.val = $_mb_138($_mb_144(i.val) + 1);
}
function $_mb_72(text) {
  const canonical = $_mb_58((v_value) => $_mb_61($_mb_62("JSON"), "stringify", [v_value, $_mb_58((__value, x) => $_mb_140($_mb_152($_mb_152(x, () => $_mb_76($_mb_145($_mb_58($_mb_153(x)), $_mb_58("object")))), () => $_mb_76(!$_mb_140($_mb_61($_mb_62("Array"), "isArray", [x]))))) ? $_mb_61($_mb_62("Object"), "fromEntries", [$_mb_61($_mb_61($_mb_61($_mb_62("Object"), "keys", [x]), "sort", []), "map", [$_mb_58((k) => $_mb_147([k, $_mb_149(x, k)]))])]) : x)]));
  const same_value = $_mb_58((a, b) => $_mb_76($_mb_145($_mb_63(canonical, [a]), $_mb_63(canonical, [b]))));
  const str = $_mb_58((v_value) => $_mb_152($_mb_76($_mb_145($_mb_58($_mb_153(v_value)), $_mb_58("string"))), () => $_mb_76(!!$_mb_140($_mb_61(v_value, "trim", [])))));
  const blank = $_mb_58((id, kind) => $_mb_65(new $_mb_0([{ _0: "id", _1: id }, { _0: "kind", _1: kind }, { _0: "name", _1: $_mb_58("") }, { _0: "input", _1: $_mb_58("") }, { _0: "original", _1: $_mb_58("") }, { _0: "revised", _1: $_mb_58("") }, { _0: "required", _1: $_mb_58("") }, { _0: "forbidden", _1: $_mb_58("") }], 8)));
  const csv_header = $_mb_147([$_mb_58("kind"), $_mb_58("name"), $_mb_58("input"), $_mb_58("original"), $_mb_58("revised"), $_mb_58("required"), $_mb_58("forbidden")]);
  const csv_limit = $_mb_137(131072);
  const csv_input_error = $_mb_58((text$2) => {
    if (!$_mb_145($_mb_58($_mb_153(text$2)), $_mb_58("string"))) {
      return $_mb_58("CSV input must be text.");
    }
    if ($_mb_144($_mb_128(text$2, "length")) > $_mb_144(csv_limit)) {
      return $_mb_58("CSV exceeds 131072 UTF-8 bytes; nothing was truncated.");
    }
    let bytes = $_mb_137(0);
    const i = new $_mb_36($_mb_137(0));
    while (true) {
      if ($_mb_144(i.val) < $_mb_144($_mb_128(text$2, "length"))) {
        const c = $_mb_61(text$2, "charCodeAt", [i.val]);
        if ($_mb_140($_mb_152($_mb_76($_mb_144(c) >= 55296), () => $_mb_76($_mb_144(c) <= 56319)))) {
          i.val = $_mb_66(i.val, $_mb_137(1));
          const low = $_mb_61(text$2, "charCodeAt", [i.val]);
          if (!$_mb_140($_mb_152($_mb_76($_mb_144(low) >= 56320), () => $_mb_76($_mb_144(low) <= 57343)))) {
            const _bind = $_mb_58("CSV contains an unpaired Unicode surrogate.");
            $_mb_155(i);
            return _bind;
          }
          bytes = $_mb_66(bytes, $_mb_137(4));
        } else {
          if ($_mb_140($_mb_152($_mb_76($_mb_144(c) >= 56320), () => $_mb_76($_mb_144(c) <= 57343)))) {
            const _bind = $_mb_58("CSV contains an unpaired Unicode surrogate.");
            $_mb_155(i);
            return _bind;
          } else {
            bytes = $_mb_66(bytes, $_mb_144(c) < 128 ? $_mb_137(1) : $_mb_144(c) < 2048 ? $_mb_137(2) : $_mb_137(3));
          }
        }
        if ($_mb_144(bytes) > $_mb_144(csv_limit)) {
          const _bind = $_mb_58("CSV exceeds 131072 UTF-8 bytes; nothing was truncated.");
          $_mb_155(i);
          return _bind;
        }
        $_mb_155(i);
        continue;
      } else {
        break;
      }
    }
    return $_mb_58("");
  });
  const parse_csv = $_mb_58((text$2) => {
    const result = $_mb_65(new $_mb_0([{ _0: "rows", _1: $_mb_147([]) }, { _0: "errors", _1: $_mb_147([]) }, { _0: "complete", _1: $_mb_76(false) }], 3));
    let _try_err;
    _L: {
      _L$2: {
        const _bind = $_mb_135(() => {
          const bad = $_mb_63(csv_input_error, [text$2]);
          if ($_mb_140(bad)) {
            $panic($_mb_141(bad));
          }
          const text$3 = $_mb_145($_mb_61(text$2, "charCodeAt", [$_mb_137(0)]), $_mb_137(65279)) ? $_mb_61(text$2, "slice", [$_mb_137(1)]) : text$2;
          if (!$_mb_140($_mb_128(text$3, "length"))) {
            $panic("Paste the exact header and 1–6 case records.");
          }
          const records = $_mb_147([]);
          const row = new $_mb_36($_mb_147([]));
          const field = new $_mb_36($_mb_58(""));
          const mode = new $_mb_36($_mb_58("start"));
          const field_end = $_mb_58(() => {
            $_mb_130(row.val, "push", [field.val]);
            field.val = $_mb_58("");
            mode.val = $_mb_58("start");
            if ($_mb_144($_mb_128(row.val, "length")) > 7) {
              $panic($_mb_141($_mb_66($_mb_66($_mb_58("Record "), $_mb_66($_mb_128(records, "length"), $_mb_137(1))), $_mb_58(" has more than 7 fields."))));
            }
            return $_mb_131();
          });
          const row_end = $_mb_58(() => {
            $_mb_63(field_end, []);
            $_mb_130(records, "push", [row.val]);
            row.val = $_mb_147([]);
            if ($_mb_144($_mb_128(records, "length")) > 7) {
              $panic("CSV exceeds 6 case records; the whole import is rejected.");
            }
            return $_mb_131();
          });
          const i = new $_mb_36($_mb_137(0));
          while (true) {
            if ($_mb_144(i.val) < $_mb_144($_mb_128(text$3, "length"))) {
              const c = $_mb_149(text$3, i.val);
              if ($_mb_140($_mb_152($_mb_76($_mb_145(c, $_mb_58("\r"))), () => $_mb_76(!$_mb_145($_mb_149(text$3, $_mb_66(i.val, $_mb_137(1))), $_mb_58("\n")))))) {
                $panic($_mb_141($_mb_66($_mb_66($_mb_58("Bare CR at character "), $_mb_66(i.val, $_mb_137(1))), $_mb_58("; use LF or CRLF."))));
              }
              if ($_mb_140($_mb_61($_mb_134("RegExp", [$_mb_58("[\\u0000-\\u0008\\u000b\\u000c\\u000e-\\u001f\\u007f]"), $_mb_58("")]), "test", [c]))) {
                $panic($_mb_141($_mb_66($_mb_66($_mb_58("Unsupported control character at character "), $_mb_66(i.val, $_mb_137(1))), $_mb_58("."))));
              }
              if ($_mb_145(mode.val, $_mb_58("quoted"))) {
                if ($_mb_145(c, $_mb_58("\""))) {
                  if ($_mb_145($_mb_149(text$3, $_mb_66(i.val, $_mb_137(1))), $_mb_58("\""))) {
                    field.val = $_mb_66(field.val, $_mb_58("\""));
                    i.val = $_mb_66(i.val, $_mb_137(1));
                  } else {
                    mode.val = $_mb_58("closed");
                  }
                } else {
                  field.val = $_mb_66(field.val, c);
                  if ($_mb_145(c, $_mb_58("\r"))) {
                    field.val = $_mb_66(field.val, $_mb_58("\n"));
                    i.val = $_mb_66(i.val, $_mb_137(1));
                  }
                }
              } else {
                if ($_mb_145(c, $_mb_58(","))) {
                  $_mb_63(field_end, []);
                } else {
                  if ($_mb_140($_mb_151($_mb_76($_mb_145(c, $_mb_58("\n"))), () => $_mb_76($_mb_145(c, $_mb_58("\r")))))) {
                    $_mb_63(row_end, []);
                    if ($_mb_145(c, $_mb_58("\r"))) {
                      i.val = $_mb_66(i.val, $_mb_137(1));
                    }
                  } else {
                    if ($_mb_145(mode.val, $_mb_58("closed"))) {
                      $panic($_mb_141($_mb_66($_mb_66($_mb_58("Unexpected text after a closing quote at character "), $_mb_66(i.val, $_mb_137(1))), $_mb_58("."))));
                    } else {
                      if ($_mb_145(c, $_mb_58("\""))) {
                        if (!$_mb_145(mode.val, $_mb_58("start"))) {
                          $panic($_mb_141($_mb_66($_mb_66($_mb_58("Quote inside an unquoted field at character "), $_mb_66(i.val, $_mb_137(1))), $_mb_58("."))));
                        }
                        mode.val = $_mb_58("quoted");
                      } else {
                        field.val = $_mb_66(field.val, c);
                        mode.val = $_mb_58("plain");
                      }
                    }
                  }
                }
              }
              if ($_mb_144($_mb_128(field.val, "length")) > 8192) {
                $panic($_mb_141($_mb_66($_mb_66($_mb_58("Record "), $_mb_66($_mb_128(records, "length"), $_mb_137(1))), $_mb_58(" field exceeds 8192 characters; nothing was truncated."))));
              }
              i.val = $_mb_138($_mb_144(i.val) + 1);
              continue;
            } else {
              break;
            }
          }
          if ($_mb_145(mode.val, $_mb_58("quoted"))) {
            $panic("Unterminated quoted field; no cases were imported.");
          }
          if ($_mb_140($_mb_151($_mb_151($_mb_128(row.val, "length"), () => $_mb_128(field.val, "length")), () => $_mb_76(!$_mb_145(mode.val, $_mb_58("start")))))) {
            $_mb_63(row_end, []);
          }
          if (!$_mb_140($_mb_63(same_value, [$_mb_149(records, $_mb_137(0)), csv_header]))) {
            $panic($_mb_141($_mb_66($_mb_58("Header must be exactly: "), $_mb_61(csv_header, "join", [$_mb_58(",")]))));
          }
          if ($_mb_145($_mb_128(records, "length"), $_mb_137(1))) {
            $panic("CSV needs 1–6 case records after the header.");
          }
          $_mb_115(result, "complete", $_mb_76(true));
          $_mb_61($_mb_61(records, "slice", [$_mb_137(1)]), "forEach", [$_mb_58((values, index) => {
            const record = $_mb_66(index, $_mb_137(2));
            const item = $_mb_65(new $_mb_0([{ _0: "record", _1: record }, { _0: "fields", _1: values }], 2));
            $_mb_130($_mb_128(result, "rows"), "push", [item]);
            const error = $_mb_58((field$2, message) => $_mb_61($_mb_128(result, "errors"), "push", [$_mb_65(new $_mb_0([{ _0: "record", _1: record }, { _0: "field", _1: field$2 }, { _0: "message", _1: message }], 3))]));
            if (!$_mb_145($_mb_128(values, "length"), $_mb_137(7))) {
              $_mb_63(error, [$_mb_58("record"), $_mb_66($_mb_66($_mb_58("Expected exactly 7 fields, received "), $_mb_128(values, "length")), $_mb_58("."))]);
              return $_mb_131();
            }
            const c = $_mb_61($_mb_62("Object"), "fromEntries", [$_mb_61(csv_header, "map", [$_mb_58((key, i$2) => $_mb_147([key, $_mb_149(values, i$2)]))])]);
            $_mb_115(item, "value", c);
            if (!$_mb_140($_mb_61($_mb_147([$_mb_58("useful"), $_mb_58("adverse")]), "includes", [$_mb_128(c, "kind")]))) {
              $_mb_63(error, [$_mb_58("kind"), $_mb_58("Use exactly useful or adverse.")]);
            }
            const _bind$2 = $_mb_146($_mb_61(csv_header, "slice", [$_mb_137(1)]));
            const _bind$3 = _bind$2.len;
            const _bind$4 = _bind$2.buf;
            let _tmp = 0;
            while (true) {
              const _ = _tmp;
              if (_ < _bind$3) {
                const key = _bind$4[_];
                const limit = $_mb_145(key, $_mb_58("name")) ? $_mb_137(256) : $_mb_140($_mb_61($_mb_147([$_mb_58("required"), $_mb_58("forbidden")]), "includes", [key])) ? $_mb_137(5140) : $_mb_137(8192);
                if ($_mb_144($_mb_128($_mb_149(c, key), "length")) > $_mb_144(limit)) {
                  $_mb_63(error, [key, $_mb_66($_mb_66($_mb_58("Limit is "), limit), $_mb_58(" UTF-16 code units; nothing was truncated."))]);
                }
                if ($_mb_140($_mb_152($_mb_61($_mb_147([$_mb_58("name"), $_mb_58("input"), $_mb_58("original")]), "includes", [key]), () => $_mb_76(!$_mb_140($_mb_63(str, [$_mb_149(c, key)])))))) {
                  $_mb_63(error, [key, $_mb_58("A nonblank value is required.")]);
                }
                if ($_mb_140($_mb_152($_mb_152($_mb_76($_mb_145(key, $_mb_58("revised"))), () => $_mb_76(!$_mb_145($_mb_149(c, key), $_mb_58("")))), () => $_mb_76(!$_mb_140($_mb_63(str, [$_mb_149(c, key)])))))) {
                  $_mb_63(error, [key, $_mb_58("Use an empty field for a missing revised output, or supply nonblank text.")]);
                }
                _tmp = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const fragments = $_mb_58((key) => $_mb_145($_mb_149(c, key), $_mb_58("")) ? $_mb_147([]) : $_mb_61($_mb_149(c, key), "split", [$_mb_134("RegExp", [$_mb_58("\\r?\\n"), $_mb_58("")])]));
            const required = $_mb_63(fragments, [$_mb_58("required")]);
            const forbidden = $_mb_63(fragments, [$_mb_58("forbidden")]);
            const all = $_mb_147($_mb_148([$_mb_139($_mb_61($_mb_62("Array"), "from", [required])), $_mb_139($_mb_61($_mb_62("Array"), "from", [forbidden]))]));
            if ($_mb_140($_mb_151($_mb_76(!$_mb_140($_mb_128(all, "length"))), () => $_mb_76($_mb_144($_mb_128(all, "length")) > 20)))) {
              $_mb_63(error, [$_mb_58("checks"), $_mb_58("Supply 1–20 literal fragments in total.")]);
            }
            const _bind$5 = $_mb_146($_mb_147([$_mb_58("required"), $_mb_58("forbidden")]));
            const _bind$6 = _bind$5.len;
            const _bind$7 = _bind$5.buf;
            let _tmp$2 = 0;
            while (true) {
              const _ = _tmp$2;
              if (_ < _bind$6) {
                const key = _bind$7[_];
                const parts = $_mb_63(fragments, [key]);
                if ($_mb_140($_mb_61(parts, "some", [$_mb_58((v_value) => $_mb_151($_mb_151($_mb_76(!$_mb_140($_mb_128(v_value, "length"))), () => $_mb_76(!$_mb_145($_mb_61(v_value, "trim", []), v_value))), () => $_mb_76($_mb_144($_mb_128(v_value, "length")) > 256)))]))) {
                  $_mb_63(error, [key, $_mb_58("Each fragment must be nonblank, at most 256 characters, with no surrounding whitespace or empty lines.")]);
                }
                if (!$_mb_145($_mb_128($_mb_134("Set", [parts]), "size"), $_mb_128(parts, "length"))) {
                  $_mb_63(error, [key, $_mb_58("Duplicate fragments are ambiguous.")]);
                }
                _tmp$2 = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            if ($_mb_140($_mb_61(required, "some", [$_mb_58((r) => $_mb_61(forbidden, "some", [$_mb_58((f) => $_mb_61(r, "includes", [f]))]))]))) {
              $_mb_63(error, [$_mb_58("checks"), $_mb_58("A required fragment contains a forbidden fragment.")]);
            }
            return $_mb_131();
          })]);
          return $_mb_131();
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
      const error = $_mb_154(_try_err);
      $_mb_130($_mb_128(result, "errors"), "push", [$_mb_65(new $_mb_0([{ _0: "record", _1: $_mb_56 }, { _0: "field", _1: $_mb_58("CSV") }, { _0: "message", _1: $_mb_63($_mb_62("String"), [$_mb_151($_mb_128(error, "message"), () => error)]) }], 3))]);
    }
    return result;
  });
  const state = new $_mb_36($_mb_56);
  let _try_err;
  _L: {
    const _bind = $_mb_135(() => {
      const request = $_mb_61($_mb_62("JSON"), "parse", [text]);
      const action = $_mb_151($_mb_128(request, "action"), () => $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("inspect") }], 1)));
      const context = $_mb_128(request, "context");
      state.val = $_mb_79($_mb_128(request, "state"), () => $_mb_56);
      const request_id = $_mb_79($_mb_128(request, "request_id"), () => $_mb_137(0));
      if ($_mb_140($_mb_152($_mb_61($_mb_128(action, "kind"), "startsWith", [$_mb_58("csv_")]), () => $_mb_76(!$_mb_145($_mb_128(action, "expected_request"), request_id))))) {
        $panic("A request started after this CSV control was rendered. Preview again with the current controls.");
      }
      const revision = $_mb_145(state.val, $_mb_56) ? $_mb_56 : $_mb_128(state.val, "revision");
      if ($_mb_140($_mb_152($_mb_76(!$_mb_145($_mb_128(action, "kind"), $_mb_58("inspect"))), () => $_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_128(request, "pending"), () => $_mb_76(!$_mb_140(context))), () => $_mb_76(!$_mb_145($_mb_128(action, "expected_change"), $_mb_128($_mb_128(context, "binding"), "change_id")))), () => $_mb_76(!$_mb_140($_mb_63(str, [$_mb_128($_mb_128(context, "binding"), "rehearsal_epoch")])))), () => $_mb_76(!$_mb_145($_mb_128(action, "expected_epoch"), $_mb_128($_mb_128(context, "binding"), "rehearsal_epoch")))), () => $_mb_76(!$_mb_145($_mb_128(action, "expected_revision"), revision)))))) {
        $panic("The draft or request changed. Use the current rehearsal controls after the pending request finishes.");
      }
      if ($_mb_145($_mb_128(action, "kind"), $_mb_58("discard"))) {
        return $_mb_61($_mb_62("JSON"), "stringify", [$_mb_65(new $_mb_0([{ _0: "state", _1: $_mb_56 }, { _0: "current", _1: $_mb_76(false) }, { _0: "preview_current", _1: $_mb_76(false) }], 3))]);
      }
      const eligible = $_mb_152($_mb_76(!!$_mb_140(context)), () => $_mb_76($_mb_145($_mb_128(context, "eligible"), $_mb_76(true))));
      const retained = $_mb_151($_mb_128(request, "retained_cases"), () => $_mb_65(new $_mb_0([{ _0: "items", _1: $_mb_147([]) }, { _0: "unavailable", _1: $_mb_147([]) }, { _0: "notice", _1: $_mb_58("") }], 3)));
      const remembered = $_mb_58((id) => $_mb_61($_mb_128(retained, "items"), "find", [$_mb_58((c) => $_mb_76($_mb_145($_mb_128(c, "id"), id)))]));
      if ($_mb_140($_mb_152($_mb_76($_mb_145($_mb_128(action, "kind"), $_mb_58("reuse"))), () => $_mb_76(!$_mb_140($_mb_63(remembered, [$_mb_128(action, "case_id")])))))) {
        $panic("That retained example is unavailable in the exact current lesson.");
      }
      if ($_mb_140($_mb_152($_mb_76($_mb_145(state.val, $_mb_56)), () => $_mb_61($_mb_147([$_mb_58("begin"), $_mb_58("reuse")]), "includes", [$_mb_128(action, "kind")])))) {
        if (!$_mb_140(eligible)) {
          $panic("Rehearse only a revision of the exact currently accepted lesson. Refresh history or start a new current-version revision.");
        }
        state.val = $_mb_65(new $_mb_0([{ _0: "revision", _1: $_mb_137(0) }, { _0: "binding", _1: $_mb_128(context, "binding") }, { _0: "guidance", _1: $_mb_128($_mb_128($_mb_128(context, "binding"), "fields"), "guidance") }, { _0: "rationale", _1: $_mb_128($_mb_128($_mb_128(context, "binding"), "fields"), "reason") }, { _0: "cases", _1: $_mb_147([$_mb_63(blank, [$_mb_58("case-1"), $_mb_58("useful")]), $_mb_63(blank, [$_mb_58("case-2"), $_mb_58("adverse")])]) }, { _0: "next_id", _1: $_mb_137(3) }, { _0: "preview", _1: $_mb_56 }, { _0: "staged", _1: $_mb_76(false) }, { _0: "intake", _1: $_mb_65(new $_mb_0([{ _0: "text", _1: $_mb_58("") }, { _0: "preview", _1: $_mb_56 }, { _0: "input_error", _1: $_mb_58("") }], 3)) }], 9));
      } else {
        if ($_mb_145($_mb_128(action, "kind"), $_mb_58("begin"))) {
          return $_mb_61($_mb_62("JSON"), "stringify", [$_mb_65(new $_mb_0([{ _0: "state", _1: state.val }, { _0: "error", _1: $_mb_58("A rehearsal is already open. Continue it or discard it first.") }], 2))]);
        }
      }
      if ($_mb_140($_mb_152($_mb_76(!$_mb_145(state.val, $_mb_56)), () => $_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_76(!$_mb_140($_mb_61($_mb_62("Number"), "isSafeInteger", [$_mb_128(state.val, "revision")]))), () => $_mb_76($_mb_144($_mb_128(state.val, "revision")) < 0)), () => $_mb_76(!$_mb_140($_mb_61($_mb_62("Number"), "isSafeInteger", [$_mb_128(state.val, "next_id")])))), () => $_mb_76($_mb_144($_mb_128(state.val, "next_id")) < 3)), () => $_mb_76(!$_mb_145($_mb_58($_mb_153($_mb_128(state.val, "guidance"))), $_mb_58("string")))), () => $_mb_76(!$_mb_145($_mb_58($_mb_153($_mb_128(state.val, "rationale"))), $_mb_58("string")))), () => $_mb_76(!$_mb_145($_mb_58($_mb_153($_mb_128(state.val, "staged"))), $_mb_58("boolean")))), () => $_mb_76(!$_mb_140($_mb_61($_mb_62("Array"), "isArray", [$_mb_128(state.val, "cases")])))), () => $_mb_76($_mb_144($_mb_128($_mb_128(state.val, "cases"), "length")) < 2)), () => $_mb_76($_mb_144($_mb_128($_mb_128(state.val, "cases"), "length")) > 6)), () => $_mb_61($_mb_128(state.val, "cases"), "some", [$_mb_58((c) => $_mb_151($_mb_151($_mb_151($_mb_76(!$_mb_140(c)), () => $_mb_76(!$_mb_140($_mb_63(str, [$_mb_128(c, "id")])))), () => $_mb_76(!$_mb_140($_mb_61($_mb_147([$_mb_58("useful"), $_mb_58("adverse")]), "includes", [$_mb_128(c, "kind")])))), () => $_mb_61($_mb_147([$_mb_58("name"), $_mb_58("input"), $_mb_58("original"), $_mb_58("revised"), $_mb_58("required"), $_mb_58("forbidden")]), "some", [$_mb_58((k) => $_mb_76(!$_mb_145($_mb_58($_mb_153($_mb_149(c, k))), $_mb_58("string"))))])))])), () => $_mb_76(!$_mb_145($_mb_128($_mb_134("Set", [$_mb_61($_mb_128(state.val, "cases"), "map", [$_mb_58((c) => $_mb_128(c, "id"))])]), "size"), $_mb_128($_mb_128(state.val, "cases"), "length"))))))) {
        $panic("The local rehearsal is malformed. Discard it and start again.");
      }
      const current = $_mb_58(() => $_mb_152($_mb_152($_mb_76(!!$_mb_140(state.val)), () => eligible), () => $_mb_63(same_value, [$_mb_128(state.val, "binding"), $_mb_128(context, "binding")])));
      const fingerprint = $_mb_58(() => $_mb_63(canonical, [$_mb_65(new $_mb_0([{ _0: "binding", _1: $_mb_128(state.val, "binding") }, { _0: "guidance", _1: $_mb_128(state.val, "guidance") }, { _0: "rationale", _1: $_mb_128(state.val, "rationale") }, { _0: "cases", _1: $_mb_128(state.val, "cases") }], 4))]));
      const preview_current = $_mb_58(() => $_mb_152($_mb_152($_mb_152($_mb_76(!$_mb_140($_mb_128(request, "pending"))), () => $_mb_63(current, [])), () => $_mb_76(!!$_mb_140($_mb_128(state.val, "preview")))), () => $_mb_76($_mb_145($_mb_128($_mb_128(state.val, "preview"), "binding"), $_mb_63(fingerprint, [])))));
      const intake = $_mb_58(() => $_mb_151($_mb_78(state.val, "intake"), () => $_mb_65(new $_mb_0([{ _0: "text", _1: $_mb_58("") }, { _0: "preview", _1: $_mb_56 }, { _0: "input_error", _1: $_mb_58("") }], 3))));
      const csv_binding = $_mb_58(() => $_mb_63(canonical, [$_mb_65(new $_mb_0([{ _0: "rehearsal", _1: $_mb_63(fingerprint, []) }, { _0: "text", _1: $_mb_128($_mb_63(intake, []), "text") }, { _0: "request_id", _1: request_id }], 3))]));
      const csv_current = $_mb_58(() => $_mb_152($_mb_152($_mb_152($_mb_152($_mb_76(!$_mb_140($_mb_128(request, "pending"))), () => $_mb_63(current, [])), () => $_mb_76(!$_mb_140($_mb_128($_mb_63(intake, []), "input_error")))), () => $_mb_76(!!$_mb_140($_mb_128($_mb_63(intake, []), "preview")))), () => $_mb_76($_mb_145($_mb_128($_mb_128($_mb_63(intake, []), "preview"), "binding"), $_mb_63(csv_binding, [])))));
      const respond = $_mb_58((arg_0) => {
        const extra = $_mb_74(arg_0, () => $_mb_65(new $_mb_0([], 0)));
        return $_mb_61($_mb_62("JSON"), "stringify", [$_mb_77([$_mb_65(new $_mb_0([{ _0: "state", _1: state.val }, { _0: "current", _1: $_mb_63(current, []) }, { _0: "preview_current", _1: $_mb_63(preview_current, []) }, { _0: "csv_preview_current", _1: $_mb_63(csv_current, []) }, { _0: "eligible", _1: eligible }, { _0: "retained", _1: retained }], 6)), extra, $_mb_65(new $_mb_0([], 0))])]);
      });
      if ($_mb_140($_mb_151($_mb_76($_mb_145($_mb_128(action, "kind"), $_mb_58("inspect"))), () => $_mb_76($_mb_145($_mb_128(action, "kind"), $_mb_58("begin")))))) {
        return $_mb_63(respond, []);
      }
      if (!$_mb_140($_mb_63(current, []))) {
        $panic("The accepted lesson, current choice, reviews or revision guidance, scope or rationale changed. Your cases are kept; discard this rehearsal and restart from refreshed history.");
      }
      const edit = $_mb_58((fields) => {
        state.val = $_mb_77([$_mb_65(new $_mb_0([], 0)), state.val, $_mb_65(new $_mb_0([{ _0: "intake", _1: $_mb_77([$_mb_65(new $_mb_0([], 0)), $_mb_63(intake, []), $_mb_65(new $_mb_0([{ _0: "preview", _1: $_mb_56 }], 1))]) }], 1)), fields, $_mb_65(new $_mb_0([{ _0: "revision", _1: $_mb_66($_mb_128(state.val, "revision"), $_mb_137(1)) }, { _0: "preview", _1: $_mb_56 }, { _0: "staged", _1: $_mb_76(false) }], 3))]);
        return $_mb_131();
      });
      const validate_practice = $_mb_58((c) => {
        const p = $_mb_78(c, "practice_from");
        if ($_mb_140($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_76(!$_mb_140(p)), () => $_mb_76(!$_mb_145($_mb_128(p, "schema"), $_mb_58("moonbook.practice-correction-source.v1")))), () => $_mb_76(!$_mb_145($_mb_128(p, "operator_reported"), $_mb_76(true)))), () => $_mb_76(!$_mb_145($_mb_128(p, "model_executed"), $_mb_76(false)))), () => $_mb_76(!$_mb_140($_mb_63(same_value, [$_mb_78($_mb_128(p, "lesson"), "reference"), $_mb_128($_mb_128(context, "binding"), "original")])))), () => $_mb_76(!$_mb_145($_mb_78($_mb_128(p, "lesson"), "guidance"), $_mb_128(context, "original_guidance")))), () => $_mb_76(!$_mb_145($_mb_128(p, "exercise"), $_mb_128(c, "input")))), () => $_mb_76(!$_mb_145($_mb_128(p, "first_response"), $_mb_128(c, "original")))))) {
          $panic("The practice case no longer matches its exact captured lesson, exercise or first response.");
        }
        if ($_mb_140($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_76(!$_mb_140($_mb_61($_mb_62("Number"), "isSafeInteger", [$_mb_128(p, "observation_index")]))), () => $_mb_76($_mb_144($_mb_128(p, "observation_index")) < 0)), () => $_mb_76($_mb_144($_mb_128(p, "observation_index")) >= 12)), () => $_mb_76(!$_mb_145($_mb_58($_mb_153($_mb_128(p, "learner"))), $_mb_58("string")))), () => $_mb_76($_mb_144($_mb_128($_mb_128(p, "learner"), "length")) > 256)), () => $_mb_61($_mb_147([$_mb_58("objective"), $_mb_58("exercise"), $_mb_58("first_response"), $_mb_58("after_feedback_response"), $_mb_58("feedback"), $_mb_58("next_practice")]), "some", [$_mb_58((k) => $_mb_151($_mb_76(!$_mb_145($_mb_58($_mb_153($_mb_149(p, k))), $_mb_58("string"))), () => $_mb_76($_mb_144($_mb_128($_mb_149(p, k), "length")) > 16384)))])), () => $_mb_76(!$_mb_140($_mb_63(str, [$_mb_128(p, "objective")])))), () => $_mb_76(!$_mb_140($_mb_63(str, [$_mb_128(p, "exercise")])))), () => $_mb_76(!$_mb_140($_mb_63(str, [$_mb_128(p, "first_response")])))))) {
          $panic("The practice source is malformed or exceeds the existing workbook limits.");
        }
        if ($_mb_140($_mb_151($_mb_151($_mb_151($_mb_76(!$_mb_140($_mb_61($_mb_147([$_mb_58("useful"), $_mb_58("adverse")]), "includes", [$_mb_128(c, "kind")]))), () => $_mb_76(!$_mb_140($_mb_63(str, [$_mb_128(c, "name")])))), () => $_mb_76($_mb_144($_mb_128($_mb_128(c, "name"), "length")) > 256)), () => $_mb_61($_mb_147([$_mb_128(c, "input"), $_mb_128(c, "original")]), "some", [$_mb_58((v_value) => $_mb_151($_mb_76(!$_mb_140($_mb_63(str, [v_value]))), () => $_mb_76($_mb_144($_mb_128(v_value, "length")) > 8192)))])))) {
          $panic("Name the useful/adverse case and keep its exact input and first response within the rehearsal's 8192-character limit; nothing was truncated.");
        }
        return $_mb_131();
      });
      if ($_mb_145($_mb_128(action, "kind"), $_mb_58("practice_import"))) {
        const c = $_mb_128(action, "practice_case");
        $_mb_63(validate_practice, [c]);
        if (!$_mb_145($_mb_128(c, "revised"), $_mb_58(""))) {
          $panic("Observed practice begins with a blank revised-guidance output.");
        }
        if ($_mb_140($_mb_61($_mb_147([$_mb_58("required"), $_mb_58("forbidden")]), "some", [$_mb_58((k) => $_mb_151($_mb_76(!$_mb_145($_mb_58($_mb_153($_mb_149(c, k))), $_mb_58("string"))), () => $_mb_76($_mb_144($_mb_128($_mb_149(c, k), "length")) > 5140)))]))) {
          $panic("Use at most 5140 characters per literal-check field.");
        }
        const required = $_mb_61($_mb_61($_mb_61($_mb_128(c, "required"), "split", [$_mb_58("\n")]), "map", [$_mb_58((v_value) => $_mb_61(v_value, "trim", []))]), "filter", [$_mb_62("Boolean")]);
        const forbidden = $_mb_61($_mb_61($_mb_61($_mb_128(c, "forbidden"), "split", [$_mb_58("\n")]), "map", [$_mb_58((v_value) => $_mb_61(v_value, "trim", []))]), "filter", [$_mb_62("Boolean")]);
        const fragments = $_mb_147($_mb_148([$_mb_139($_mb_61($_mb_62("Array"), "from", [required])), $_mb_139($_mb_61($_mb_62("Array"), "from", [forbidden]))]));
        if ($_mb_140($_mb_151($_mb_151($_mb_151($_mb_151($_mb_76(!$_mb_140($_mb_128(fragments, "length"))), () => $_mb_76($_mb_144($_mb_128(fragments, "length")) > 20)), () => $_mb_61(fragments, "some", [$_mb_58((v_value) => $_mb_76($_mb_144($_mb_128(v_value, "length")) > 256))])), () => $_mb_76(!$_mb_145($_mb_128($_mb_134("Set", [required]), "size"), $_mb_128(required, "length")))), () => $_mb_76(!$_mb_145($_mb_128($_mb_134("Set", [forbidden]), "size"), $_mb_128(forbidden, "length")))))) {
          $panic("Use 1–20 unique literal fragments per case, each at most 256 characters.");
        }
        if ($_mb_140($_mb_61(required, "some", [$_mb_58((r) => $_mb_61(forbidden, "some", [$_mb_58((f) => $_mb_61(r, "includes", [f]))]))]))) {
          $panic("Contradictory checks: a required fragment contains a forbidden fragment.");
        }
        if ($_mb_140($_mb_61($_mb_128(state.val, "cases"), "some", [$_mb_58((v_value) => $_mb_76($_mb_145($_mb_61($_mb_128(v_value, "input"), "trim", []), $_mb_61($_mb_128(c, "input"), "trim", []))))]))) {
          $panic("This practice input is already in the rehearsal. Existing cases were kept.");
        }
        const vacant = $_mb_61($_mb_128(state.val, "cases"), "find", [$_mb_58((v_value) => $_mb_152($_mb_152($_mb_152($_mb_76($_mb_145($_mb_128(v_value, "kind"), $_mb_128(c, "kind"))), () => $_mb_76(!$_mb_140($_mb_128(v_value, "retained_from")))), () => $_mb_76(!$_mb_140($_mb_128(v_value, "practice_from")))), () => $_mb_61($_mb_61(csv_header, "slice", [$_mb_137(1)]), "every", [$_mb_58((k) => $_mb_76($_mb_145($_mb_149(v_value, k), $_mb_58(""))))])))]);
        if ($_mb_140($_mb_152($_mb_76(!$_mb_140(vacant)), () => $_mb_76($_mb_145($_mb_128($_mb_128(state.val, "cases"), "length"), $_mb_137(6)))))) {
          $panic("Keep at most six cases. Remove an unwanted case before adding this practice.");
        }
        const value = $_mb_77([$_mb_65(new $_mb_0([], 0)), c, $_mb_65(new $_mb_0([{ _0: "id", _1: $_mb_140(vacant) ? $_mb_128(vacant, "id") : $_mb_66($_mb_58("case-"), $_mb_128(state.val, "next_id")) }], 1))]);
        $_mb_63(edit, [$_mb_65(new $_mb_0([{ _0: "cases", _1: $_mb_140(vacant) ? $_mb_61($_mb_128(state.val, "cases"), "map", [$_mb_58((v_value) => $_mb_145($_mb_128(v_value, "id"), $_mb_128(vacant, "id")) ? value : v_value)]) : $_mb_147($_mb_148([$_mb_139($_mb_61($_mb_62("Array"), "from", [$_mb_128(state.val, "cases")])), $_mb_147([value])])) }, { _0: "next_id", _1: $_mb_140(vacant) ? $_mb_128(state.val, "next_id") : $_mb_66($_mb_128(state.val, "next_id"), $_mb_137(1)) }], 2))]);
        return $_mb_63(respond, [$_mb_65(new $_mb_0([{ _0: "notice", _1: $_mb_58("Added observed practice as an operator-reported case. Supply a fresh revised-guidance output, compare and stage through the existing named-review lane.") }], 1))]);
      }
      if ($_mb_140($_mb_151($_mb_76($_mb_145($_mb_128(action, "kind"), $_mb_58("csv_edit"))), () => $_mb_76($_mb_145($_mb_128(action, "kind"), $_mb_58("csv_clear")))))) {
        const value = $_mb_145($_mb_128(action, "kind"), $_mb_58("csv_clear")) ? $_mb_58("") : $_mb_128(action, "value");
        const error = $_mb_63(csv_input_error, [value]);
        $_mb_63(edit, [$_mb_65(new $_mb_0([{ _0: "intake", _1: $_mb_65(new $_mb_0([{ _0: "text", _1: $_mb_140(error) ? $_mb_128($_mb_63(intake, []), "text") : value }, { _0: "preview", _1: $_mb_56 }, { _0: "input_error", _1: $_mb_140(error) ? $_mb_66(error, $_mb_58(" Previous CSV text is kept; paste a valid replacement before previewing.")) : $_mb_58("") }], 3)) }], 1))]);
        return $_mb_63(respond, []);
      }
      const prepare_csv = $_mb_58(() => {
        const result = $_mb_63(parse_csv, [$_mb_128($_mb_63(intake, []), "text")]);
        let next_id = $_mb_128(state.val, "next_id");
        const candidates = $_mb_61($_mb_128(state.val, "cases"), "map", [$_mb_58((c) => $_mb_77([$_mb_65(new $_mb_0([], 0)), c, $_mb_65(new $_mb_0([], 0))]))]);
        const plan = $_mb_147([]);
        const _bind$2 = $_mb_146($_mb_128(result, "rows"));
        const _bind$3 = _bind$2.len;
        const _bind$4 = _bind$2.buf;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind$3) {
            const row = _bind$4[_];
            _L$2: {
              if (!$_mb_140($_mb_128(row, "value"))) {
                break _L$2;
              }
              const c = $_mb_128(row, "value");
              if ($_mb_140($_mb_61(candidates, "some", [$_mb_58((v_value) => $_mb_152($_mb_63(str, [$_mb_128(c, "input")]), () => $_mb_76($_mb_145($_mb_61($_mb_128(v_value, "input"), "trim", []), $_mb_61($_mb_128(c, "input"), "trim", [])))))]))) {
                $_mb_130($_mb_128(result, "errors"), "push", [$_mb_65(new $_mb_0([{ _0: "record", _1: $_mb_128(row, "record") }, { _0: "field", _1: $_mb_58("input") }, { _0: "message", _1: $_mb_58("This input duplicates a CSV or existing rehearsal case.") }], 3))]);
              }
              const vacant = $_mb_61(candidates, "find", [$_mb_58((v_value) => $_mb_152($_mb_152($_mb_76($_mb_145($_mb_128(v_value, "kind"), $_mb_128(c, "kind"))), () => $_mb_76(!$_mb_140($_mb_128(v_value, "retained_from")))), () => $_mb_61($_mb_61(csv_header, "slice", [$_mb_137(1)]), "every", [$_mb_58((k) => $_mb_76($_mb_145($_mb_149(v_value, k), $_mb_58(""))))])))]);
              let id;
              if ($_mb_140(vacant)) {
                id = $_mb_128(vacant, "id");
              } else {
                const _tmp$2 = $_mb_58("case-");
                const prior = next_id;
                next_id = $_mb_66(next_id, $_mb_137(1));
                next_id;
                id = $_mb_66(_tmp$2, prior);
              }
              const value = $_mb_77([$_mb_65(new $_mb_0([{ _0: "id", _1: id }], 1)), c, $_mb_65(new $_mb_0([], 0))]);
              if ($_mb_140(vacant)) {
                $_mb_150(candidates, $_mb_141($_mb_61(candidates, "indexOf", [vacant])), value);
              } else {
                $_mb_130(candidates, "push", [value]);
              }
              $_mb_130(plan, "push", [$_mb_65(new $_mb_0([{ _0: "record", _1: $_mb_128(row, "record") }, { _0: "id", _1: id }, { _0: "operation", _1: $_mb_140(vacant) ? $_mb_58("fill_empty") : $_mb_58("append") }, { _0: "value", _1: value }], 4))]);
              break _L$2;
            }
            _tmp = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if ($_mb_144($_mb_128(candidates, "length")) > 6) {
          $_mb_130($_mb_128(result, "errors"), "push", [$_mb_65(new $_mb_0([{ _0: "record", _1: $_mb_56 }, { _0: "field", _1: $_mb_58("capacity") }, { _0: "message", _1: $_mb_66($_mb_66($_mb_58("Import would leave "), $_mb_128(candidates, "length")), $_mb_58(" cases. Keep at most 6; remove unneeded manual cases first.")) }], 3))]);
        }
        return $_mb_77([$_mb_65(new $_mb_0([], 0)), result, $_mb_65(new $_mb_0([{ _0: "plan", _1: plan }, { _0: "cases", _1: candidates }, { _0: "next_id", _1: next_id }, { _0: "ready", _1: $_mb_152($_mb_128(result, "complete"), () => $_mb_76($_mb_145($_mb_128($_mb_128(result, "errors"), "length"), $_mb_137(0)))) }], 4))]);
      });
      if ($_mb_145($_mb_128(action, "kind"), $_mb_58("csv_preview"))) {
        if ($_mb_140($_mb_128($_mb_63(intake, []), "input_error"))) {
          $panic($_mb_141($_mb_128($_mb_63(intake, []), "input_error")));
        }
        const result = $_mb_63(prepare_csv, []);
        const binding = $_mb_63(csv_binding, []);
        $_mb_63(edit, [$_mb_65(new $_mb_0([{ _0: "intake", _1: $_mb_77([$_mb_65(new $_mb_0([], 0)), $_mb_63(intake, []), $_mb_65(new $_mb_0([{ _0: "preview", _1: $_mb_77([$_mb_65(new $_mb_0([{ _0: "binding", _1: binding }], 1)), result, $_mb_65(new $_mb_0([], 0))]) }], 1))]) }], 1))]);
        return $_mb_63(respond, []);
      }
      if ($_mb_145($_mb_128(action, "kind"), $_mb_58("csv_import"))) {
        if (!$_mb_140($_mb_63(csv_current, []))) {
          $panic("Preview the exact CSV and current rehearsal again before importing.");
        }
        const result = $_mb_63(prepare_csv, []);
        if ($_mb_140($_mb_151($_mb_76(!$_mb_140($_mb_128(result, "ready"))), () => $_mb_76(!$_mb_140($_mb_63(same_value, [$_mb_77([$_mb_65(new $_mb_0([{ _0: "binding", _1: $_mb_63(csv_binding, []) }], 1)), result, $_mb_65(new $_mb_0([], 0))]), $_mb_128($_mb_63(intake, []), "preview")])))))) {
          $panic("CSV has validation errors or the preview changed. Preview again; no cases were imported.");
        }
        $_mb_63(edit, [$_mb_65(new $_mb_0([{ _0: "cases", _1: $_mb_128(result, "cases") }, { _0: "next_id", _1: $_mb_128(result, "next_id") }, { _0: "intake", _1: $_mb_65(new $_mb_0([{ _0: "text", _1: $_mb_128($_mb_63(intake, []), "text") }, { _0: "preview", _1: $_mb_56 }, { _0: "input_error", _1: $_mb_58("") }], 3)) }], 3))]);
        return $_mb_63(respond, [$_mb_65(new $_mb_0([{ _0: "notice", _1: $_mb_66($_mb_66($_mb_58("Imported "), $_mb_128($_mb_128(result, "plan"), "length")), $_mb_58(" operator-reported cases. Existing authored and retained cases are kept. Edit, compare and stage through the ordinary revision review flow.")) }], 1))]);
      }
      if ($_mb_145($_mb_128(action, "kind"), $_mb_58("reuse"))) {
        const source = $_mb_63(remembered, [$_mb_128(action, "case_id")]);
        if (!$_mb_140($_mb_63(same_value, [$_mb_128($_mb_128(source, "retained_from"), "lesson"), $_mb_128($_mb_128(context, "binding"), "original")]))) {
          $panic("The remembered example belongs to another lesson.");
        }
        if ($_mb_140($_mb_61($_mb_128(state.val, "cases"), "some", [$_mb_58((c) => $_mb_152($_mb_128(c, "retained_from"), () => $_mb_63(same_value, [$_mb_128(c, "retained_from"), $_mb_128(source, "retained_from")])))]))) {
          $panic("This retained example is already in the rehearsal.");
        }
        if ($_mb_140($_mb_61($_mb_128(state.val, "cases"), "some", [$_mb_58((c) => $_mb_76($_mb_145($_mb_61($_mb_128(c, "input"), "trim", []), $_mb_61($_mb_128(source, "input"), "trim", []))))]))) {
          $panic("This example input is already in the rehearsal.");
        }
        const vacant = $_mb_61($_mb_128(state.val, "cases"), "find", [$_mb_58((c) => $_mb_152($_mb_152($_mb_76($_mb_145($_mb_128(c, "kind"), $_mb_58("useful"))), () => $_mb_76(!$_mb_140($_mb_128(c, "retained_from")))), () => $_mb_61($_mb_147([$_mb_58("name"), $_mb_58("input"), $_mb_58("original"), $_mb_58("revised"), $_mb_58("required"), $_mb_58("forbidden")]), "every", [$_mb_58((k) => $_mb_76($_mb_145($_mb_149(c, k), $_mb_58(""))))])))]);
        if ($_mb_140($_mb_152($_mb_76(!$_mb_140(vacant)), () => $_mb_76($_mb_145($_mb_128($_mb_128(state.val, "cases"), "length"), $_mb_137(6)))))) {
          $panic("Keep 2–6 cases, including room for a new adverse case. Remove a case before reusing another.");
        }
        const value = $_mb_77([$_mb_65(new $_mb_0([], 0)), source, $_mb_65(new $_mb_0([{ _0: "id", _1: $_mb_140(vacant) ? $_mb_128(vacant, "id") : $_mb_66($_mb_58("case-"), $_mb_128(state.val, "next_id")) }, { _0: "kind", _1: $_mb_58("useful") }, { _0: "revised", _1: $_mb_58("") }], 3))]);
        $_mb_63(edit, [$_mb_65(new $_mb_0([{ _0: "cases", _1: $_mb_140(vacant) ? $_mb_61($_mb_128(state.val, "cases"), "map", [$_mb_58((c) => $_mb_145($_mb_128(c, "id"), $_mb_128(vacant, "id")) ? value : c)]) : $_mb_147($_mb_148([$_mb_139($_mb_61($_mb_62("Array"), "from", [$_mb_128(state.val, "cases")])), $_mb_147([value])])) }, { _0: "next_id", _1: $_mb_140(vacant) ? $_mb_128(state.val, "next_id") : $_mb_66($_mb_128(state.val, "next_id"), $_mb_137(1)) }], 2))]);
        return $_mb_63(respond, []);
      }
      if ($_mb_145($_mb_128(action, "kind"), $_mb_58("add"))) {
        if ($_mb_145($_mb_128($_mb_128(state.val, "cases"), "length"), $_mb_137(6))) {
          $panic("Keep 2–6 contrasting cases; remove a case before adding another.");
        }
        if (!$_mb_140($_mb_61($_mb_147([$_mb_58("useful"), $_mb_58("adverse")]), "includes", [$_mb_128(action, "case_kind")]))) {
          $panic("Choose a known-useful or adverse case.");
        }
        $_mb_63(edit, [$_mb_65(new $_mb_0([{ _0: "cases", _1: $_mb_147($_mb_148([$_mb_139($_mb_61($_mb_62("Array"), "from", [$_mb_128(state.val, "cases")])), $_mb_147([$_mb_63(blank, [$_mb_66($_mb_58("case-"), $_mb_128(state.val, "next_id")), $_mb_128(action, "case_kind")])])])) }, { _0: "next_id", _1: $_mb_66($_mb_128(state.val, "next_id"), $_mb_137(1)) }], 2))]);
        return $_mb_63(respond, []);
      }
      if ($_mb_145($_mb_128(action, "kind"), $_mb_58("remove"))) {
        if ($_mb_145($_mb_128($_mb_128(state.val, "cases"), "length"), $_mb_137(2))) {
          $panic("Keep at least two contrasting cases.");
        }
        if (!$_mb_140($_mb_61($_mb_128(state.val, "cases"), "some", [$_mb_58((c) => $_mb_76($_mb_145($_mb_128(c, "id"), $_mb_128(action, "case_id"))))]))) {
          $panic("That case is no longer in this rehearsal.");
        }
        $_mb_63(edit, [$_mb_65(new $_mb_0([{ _0: "cases", _1: $_mb_61($_mb_128(state.val, "cases"), "filter", [$_mb_58((c) => $_mb_76(!$_mb_145($_mb_128(c, "id"), $_mb_128(action, "case_id"))))]) }], 1))]);
        return $_mb_63(respond, []);
      }
      if ($_mb_145($_mb_128(action, "kind"), $_mb_58("edit"))) {
        const limit = $_mb_140($_mb_61($_mb_147([$_mb_58("required"), $_mb_58("forbidden")]), "includes", [$_mb_128(action, "field")])) ? $_mb_137(5140) : $_mb_145($_mb_128(action, "field"), $_mb_58("name")) ? $_mb_137(256) : $_mb_137(8192);
        if ($_mb_140($_mb_151($_mb_76(!$_mb_145($_mb_58($_mb_153($_mb_128(action, "value"))), $_mb_58("string"))), () => $_mb_76($_mb_144($_mb_128($_mb_128(action, "value"), "length")) > $_mb_144(limit))))) {
          $panic($_mb_141($_mb_66($_mb_66($_mb_58("This field exceeds "), limit), $_mb_58(" characters; nothing was truncated."))));
        }
        if ($_mb_140($_mb_61($_mb_147([$_mb_58("guidance"), $_mb_58("rationale")]), "includes", [$_mb_128(action, "field")]))) {
          $_mb_63(edit, [$_mb_65(new $_mb_0([{ _0: $_mb_141($_mb_128(action, "field")), _1: $_mb_128(action, "value") }], 1))]);
        } else {
          if ($_mb_140($_mb_151($_mb_76(!$_mb_140($_mb_61($_mb_147([$_mb_58("name"), $_mb_58("input"), $_mb_58("original"), $_mb_58("revised"), $_mb_58("required"), $_mb_58("forbidden")]), "includes", [$_mb_128(action, "field")]))), () => $_mb_76(!$_mb_140($_mb_61($_mb_128(state.val, "cases"), "some", [$_mb_58((c) => $_mb_76($_mb_145($_mb_128(c, "id"), $_mb_128(action, "case_id"))))])))))) {
            $panic("Unknown case or field.");
          }
          if ($_mb_140($_mb_152($_mb_78($_mb_61($_mb_128(state.val, "cases"), "find", [$_mb_58((c) => $_mb_76($_mb_145($_mb_128(c, "id"), $_mb_128(action, "case_id"))))]), "retained_from"), () => $_mb_76(!$_mb_145($_mb_128(action, "field"), $_mb_58("revised")))))) {
            $panic("Retained input, baseline, name and checks are read-only. Remove the case to author a separate manual example.");
          }
          if ($_mb_140($_mb_152($_mb_78($_mb_61($_mb_128(state.val, "cases"), "find", [$_mb_58((c) => $_mb_76($_mb_145($_mb_128(c, "id"), $_mb_128(action, "case_id"))))]), "practice_from"), () => $_mb_61($_mb_147([$_mb_58("input"), $_mb_58("original")]), "includes", [$_mb_128(action, "field")])))) {
            $panic("Practice input and first response preserve the exact observation. Remove the case to author a separate manual example.");
          }
          $_mb_63(edit, [$_mb_65(new $_mb_0([{ _0: "cases", _1: $_mb_61($_mb_128(state.val, "cases"), "map", [$_mb_58((c) => $_mb_145($_mb_128(c, "id"), $_mb_128(action, "case_id")) ? $_mb_77([$_mb_65(new $_mb_0([], 0)), c, $_mb_65(new $_mb_0([{ _0: $_mb_141($_mb_128(action, "field")), _1: $_mb_128(action, "value") }], 1))]) : c)]) }], 1))]);
        }
        return $_mb_63(respond, []);
      }
      const evaluate = $_mb_58(() => {
        if (!$_mb_140($_mb_61($_mb_147([$_mb_128(state.val, "guidance"), $_mb_128(state.val, "rationale")]), "every", [$_mb_58((v_value) => $_mb_152($_mb_63(str, [v_value]), () => $_mb_76($_mb_144($_mb_128(v_value, "length")) <= 8192)))]))) {
          $panic("Supply revised guidance and your rationale, at most 8192 characters each.");
        }
        if ($_mb_145($_mb_128(state.val, "guidance"), $_mb_128(context, "original_guidance"))) {
          $panic("Revise the guidance before rehearsing this correction.");
        }
        if ($_mb_140($_mb_151($_mb_76(!$_mb_140($_mb_61($_mb_128(state.val, "cases"), "some", [$_mb_58((c) => $_mb_76($_mb_145($_mb_128(c, "kind"), $_mb_58("useful"))))]))), () => $_mb_76(!$_mb_140($_mb_61($_mb_128(state.val, "cases"), "some", [$_mb_58((c) => $_mb_76($_mb_145($_mb_128(c, "kind"), $_mb_58("adverse"))))])))))) {
          $panic("Include at least one known-useful case and one adverse case.");
        }
        if (!$_mb_145($_mb_128($_mb_134("Set", [$_mb_61($_mb_128(state.val, "cases"), "map", [$_mb_58((c) => $_mb_61($_mb_128(c, "input"), "trim", []))])]), "size"), $_mb_128($_mb_128(state.val, "cases"), "length"))) {
          $panic("Use distinct contrasting example inputs.");
        }
        const cases = $_mb_61($_mb_128(state.val, "cases"), "map", [$_mb_58((c) => {
          if ($_mb_140($_mb_128(c, "practice_from"))) {
            $_mb_63(validate_practice, [c]);
          }
          if ($_mb_140($_mb_128(c, "retained_from"))) {
            const source = $_mb_61($_mb_128(retained, "items"), "find", [$_mb_58((item) => $_mb_63(same_value, [$_mb_128(item, "retained_from"), $_mb_128(c, "retained_from")]))]);
            if ($_mb_140($_mb_151($_mb_151($_mb_76(!$_mb_140(source)), () => $_mb_76(!$_mb_145($_mb_128(c, "kind"), $_mb_58("useful")))), () => $_mb_76(!$_mb_140($_mb_61($_mb_147([$_mb_58("name"), $_mb_58("input"), $_mb_58("original"), $_mb_58("required"), $_mb_58("forbidden")]), "every", [$_mb_58((k) => $_mb_76($_mb_145($_mb_149(source, k), $_mb_149(c, k))))])))))) {
              $panic("A remembered baseline changed. Remove it and reuse the exact retained example.");
            }
          }
          if ($_mb_140($_mb_151($_mb_151($_mb_76(!$_mb_140($_mb_63(str, [$_mb_128(c, "name")]))), () => $_mb_76($_mb_144($_mb_128($_mb_128(c, "name"), "length")) > 256)), () => $_mb_76(!$_mb_140($_mb_61($_mb_147([$_mb_128(c, "input"), $_mb_128(c, "original"), $_mb_128(c, "revised")]), "every", [$_mb_58((v_value) => $_mb_152($_mb_63(str, [v_value]), () => $_mb_76($_mb_144($_mb_128(v_value, "length")) <= 8192)))])))))) {
            $panic("Name every case and supply its input and both outputs, at most 8192 characters each.");
          }
          const parse = $_mb_58((text$2) => {
            if ($_mb_144($_mb_128(text$2, "length")) > 5140) {
              $panic("Check text exceeds 5140 characters.");
            }
            return $_mb_61($_mb_61($_mb_61(text$2, "split", [$_mb_58("\n")]), "map", [$_mb_58((v_value) => $_mb_61(v_value, "trim", []))]), "filter", [$_mb_62("Boolean")]);
          });
          const required = $_mb_63(parse, [$_mb_128(c, "required")]);
          const forbidden = $_mb_63(parse, [$_mb_128(c, "forbidden")]);
          const fragments = $_mb_147($_mb_148([$_mb_139($_mb_61($_mb_62("Array"), "from", [required])), $_mb_139($_mb_61($_mb_62("Array"), "from", [forbidden]))]));
          if ($_mb_140($_mb_151($_mb_151($_mb_151($_mb_151($_mb_76(!$_mb_140($_mb_128(fragments, "length"))), () => $_mb_76($_mb_144($_mb_128(fragments, "length")) > 20)), () => $_mb_61(fragments, "some", [$_mb_58((v_value) => $_mb_76($_mb_144($_mb_128(v_value, "length")) > 256))])), () => $_mb_76(!$_mb_145($_mb_128($_mb_134("Set", [required]), "size"), $_mb_128(required, "length")))), () => $_mb_76(!$_mb_145($_mb_128($_mb_134("Set", [forbidden]), "size"), $_mb_128(forbidden, "length")))))) {
            $panic("Use 1–20 unique literal fragments per case, each at most 256 characters.");
          }
          if ($_mb_140($_mb_61(required, "some", [$_mb_58((r) => $_mb_61(forbidden, "some", [$_mb_58((f) => $_mb_61(r, "includes", [f]))]))]))) {
            $panic("Contradictory checks: a required fragment contains a forbidden fragment.");
          }
          const checks = $_mb_61($_mb_147($_mb_148([$_mb_139($_mb_61($_mb_62("Array"), "from", [$_mb_61(required, "map", [$_mb_58((text$2) => $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("required") }, { _0: "text", _1: text$2 }], 2)))])])), $_mb_139($_mb_61($_mb_62("Array"), "from", [$_mb_61(forbidden, "map", [$_mb_58((text$2) => $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("forbidden") }, { _0: "text", _1: text$2 }], 2)))])]))])), "map", [$_mb_58((check) => $_mb_77([$_mb_65(new $_mb_0([], 0)), check, $_mb_65(new $_mb_0([{ _0: "original_passed", _1: $_mb_145($_mb_128(check, "kind"), $_mb_58("required")) ? $_mb_61($_mb_128(c, "original"), "includes", [$_mb_128(check, "text")]) : $_mb_76(!$_mb_140($_mb_61($_mb_128(c, "original"), "includes", [$_mb_128(check, "text")]))) }, { _0: "revised_passed", _1: $_mb_145($_mb_128(check, "kind"), $_mb_58("required")) ? $_mb_61($_mb_128(c, "revised"), "includes", [$_mb_128(check, "text")]) : $_mb_76(!$_mb_140($_mb_61($_mb_128(c, "revised"), "includes", [$_mb_128(check, "text")]))) }], 2))]))]);
          return $_mb_77([$_mb_65(new $_mb_0([], 0)), $_mb_140($_mb_128(c, "retained_from")) ? $_mb_65(new $_mb_0([{ _0: "retained_from", _1: $_mb_128(c, "retained_from") }], 1)) : $_mb_65(new $_mb_0([], 0)), $_mb_65(new $_mb_0([], 0)), $_mb_140($_mb_128(c, "practice_from")) ? $_mb_65(new $_mb_0([{ _0: "practice_from", _1: $_mb_128(c, "practice_from") }], 1)) : $_mb_65(new $_mb_0([], 0)), $_mb_65(new $_mb_0([{ _0: "id", _1: $_mb_128(c, "id") }, { _0: "kind", _1: $_mb_128(c, "kind") }, { _0: "name", _1: $_mb_128(c, "name") }, { _0: "input", _1: $_mb_128(c, "input") }, { _0: "original_output", _1: $_mb_128(c, "original") }, { _0: "revised_output", _1: $_mb_128(c, "revised") }, { _0: "checks", _1: checks }, { _0: "original_passed", _1: $_mb_128($_mb_61(checks, "filter", [$_mb_58((c$2) => $_mb_128(c$2, "original_passed"))]), "length") }, { _0: "revised_passed", _1: $_mb_128($_mb_61(checks, "filter", [$_mb_58((c$2) => $_mb_128(c$2, "revised_passed"))]), "length") }, { _0: "total", _1: $_mb_128(checks, "length") }, { _0: "regressions", _1: $_mb_128($_mb_61(checks, "filter", [$_mb_58((c$2) => $_mb_152($_mb_128(c$2, "original_passed"), () => $_mb_76(!$_mb_140($_mb_128(c$2, "revised_passed")))))]), "length") }], 11))]);
        })]);
        const ready = $_mb_152($_mb_152($_mb_61($_mb_61(cases, "filter", [$_mb_58((c) => $_mb_76($_mb_145($_mb_128(c, "kind"), $_mb_58("useful"))))]), "every", [$_mb_58((c) => $_mb_76($_mb_145($_mb_128(c, "original_passed"), $_mb_128(c, "total"))))]), () => $_mb_61(cases, "every", [$_mb_58((c) => $_mb_76($_mb_145($_mb_128(c, "revised_passed"), $_mb_128(c, "total"))))])), () => $_mb_61(cases, "some", [$_mb_58((c) => $_mb_152($_mb_76($_mb_145($_mb_128(c, "kind"), $_mb_58("adverse"))), () => $_mb_76($_mb_144($_mb_128(c, "original_passed")) < $_mb_144($_mb_128(c, "total")))))]));
        return $_mb_65(new $_mb_0([{ _0: "cases", _1: cases }, { _0: "ready", _1: ready }, { _0: "model_executed", _1: $_mb_76(false) }, { _0: "factual_review_complete", _1: $_mb_76(false) }, { _0: "activation_authorized", _1: $_mb_76(false) }, { _0: "evaluation_kind", _1: $_mb_58("operator_supplied_literal_revision_rehearsal") }], 6));
      });
      if ($_mb_145($_mb_128(action, "kind"), $_mb_58("compare"))) {
        const result = $_mb_63(evaluate, []);
        state.val = $_mb_77([$_mb_65(new $_mb_0([], 0)), state.val, $_mb_65(new $_mb_0([{ _0: "intake", _1: $_mb_77([$_mb_65(new $_mb_0([], 0)), $_mb_63(intake, []), $_mb_65(new $_mb_0([{ _0: "preview", _1: $_mb_56 }], 1))]) }, { _0: "revision", _1: $_mb_66($_mb_128(state.val, "revision"), $_mb_137(1)) }, { _0: "preview", _1: $_mb_77([$_mb_65(new $_mb_0([{ _0: "binding", _1: $_mb_63(fingerprint, []) }], 1)), result, $_mb_65(new $_mb_0([], 0))]) }, { _0: "staged", _1: $_mb_76(false) }], 4))]);
        return $_mb_63(respond, []);
      }
      if ($_mb_145($_mb_128(action, "kind"), $_mb_58("stage"))) {
        if ($_mb_140($_mb_128(state.val, "staged"))) {
          return $_mb_63(respond, []);
        }
        if (!$_mb_140($_mb_63(preview_current, []))) {
          $panic("Compare this exact guidance, rationale, cases and checks before staging.");
        }
        const result = $_mb_63(evaluate, []);
        if (!$_mb_140($_mb_63(same_value, [$_mb_77([$_mb_65(new $_mb_0([], 0)), result, $_mb_65(new $_mb_0([{ _0: "binding", _1: $_mb_63(fingerprint, []) }], 1))]), $_mb_128(state.val, "preview")]))) {
          $panic("Recompare the exact supplied cases before staging.");
        }
        if (!$_mb_140($_mb_128(result, "ready"))) {
          $panic("Preserve all known-useful baseline checks, pass every revised check, and fix at least one adverse baseline failure before staging.");
        }
        const report = $_mb_77([$_mb_65(new $_mb_0([], 0)), result, $_mb_65(new $_mb_0([{ _0: "source_lesson", _1: $_mb_128($_mb_128(context, "binding"), "original") }, { _0: "original_guidance", _1: $_mb_128(context, "original_guidance") }, { _0: "revised_guidance", _1: $_mb_128(state.val, "guidance") }, { _0: "operator_rationale", _1: $_mb_128(state.val, "rationale") }], 4))]);
        const reason = $_mb_66($_mb_58("Operator-reported contrasting-case rehearsal. Supplied outputs and case labels are unverified; literal matches do not demonstrate generalization or a model run. Named-human review is still required.\n"), $_mb_61($_mb_62("JSON"), "stringify", [report, $_mb_56, $_mb_137(2)]));
        const stage = $_mb_65(new $_mb_0([{ _0: "guidance", _1: $_mb_128(state.val, "guidance") }, { _0: "reason", _1: reason }], 2));
        state.val = $_mb_77([$_mb_65(new $_mb_0([], 0)), state.val, $_mb_65(new $_mb_0([{ _0: "intake", _1: $_mb_77([$_mb_65(new $_mb_0([], 0)), $_mb_63(intake, []), $_mb_65(new $_mb_0([{ _0: "preview", _1: $_mb_56 }], 1))]) }, { _0: "revision", _1: $_mb_66($_mb_128(state.val, "revision"), $_mb_137(1)) }, { _0: "staged", _1: $_mb_76(true) }, { _0: "preview", _1: $_mb_56 }, { _0: "binding", _1: $_mb_77([$_mb_65(new $_mb_0([], 0)), $_mb_128(context, "binding"), $_mb_65(new $_mb_0([{ _0: "fields", _1: $_mb_77([$_mb_65(new $_mb_0([], 0)), $_mb_128($_mb_128(context, "binding"), "fields"), $_mb_65(new $_mb_0([], 0)), stage, $_mb_65(new $_mb_0([], 0))]) }], 1))]) }], 5))]);
        return $_mb_61($_mb_62("JSON"), "stringify", [$_mb_65(new $_mb_0([{ _0: "state", _1: state.val }, { _0: "stage", _1: stage }, { _0: "current", _1: $_mb_76(true) }, { _0: "preview_current", _1: $_mb_76(false) }, { _0: "eligible", _1: $_mb_76(true) }], 5))]);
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
  const error = $_mb_154(_try_err);
  return $_mb_61($_mb_62("JSON"), "stringify", [$_mb_65(new $_mb_0([{ _0: "state", _1: state.val }, { _0: "current", _1: $_mb_76(false) }, { _0: "preview_current", _1: $_mb_76(false) }, { _0: "error", _1: $_mb_63($_mb_62("String"), [$_mb_151($_mb_128(error, "message"), () => error)]) }], 4))]);
}
function $_mb_59(text) {
  const canonical = $_mb_58((v_value) => $_mb_61($_mb_62("JSON"), "stringify", [v_value, $_mb_58((__value, x) => $_mb_140($_mb_152($_mb_152(x, () => $_mb_76($_mb_145($_mb_58($_mb_153(x)), $_mb_58("object")))), () => $_mb_76(!$_mb_140($_mb_61($_mb_62("Array"), "isArray", [x]))))) ? $_mb_61($_mb_62("Object"), "fromEntries", [$_mb_61($_mb_61($_mb_61($_mb_62("Object"), "keys", [x]), "sort", []), "map", [$_mb_58((k) => $_mb_147([k, $_mb_149(x, k)]))])]) : x)]));
  const same_value = $_mb_58((a, b) => $_mb_76($_mb_145($_mb_63(canonical, [a]), $_mb_63(canonical, [b]))));
  const str = $_mb_58((v_value) => $_mb_152($_mb_76($_mb_145($_mb_58($_mb_153(v_value)), $_mb_58("string"))), () => $_mb_76(!!$_mb_140($_mb_61(v_value, "trim", [])))));
  const empty = $_mb_58((notice) => $_mb_61($_mb_62("JSON"), "stringify", [$_mb_65(new $_mb_0([{ _0: "items", _1: $_mb_147([]) }, { _0: "unavailable", _1: $_mb_147([]) }, { _0: "notice", _1: notice }], 3))]));
  let _try_err;
  _L: {
    const _bind = $_mb_135(() => {
      const context = $_mb_61($_mb_62("JSON"), "parse", [text]);
      if ($_mb_140($_mb_151($_mb_76(!$_mb_140(context)), () => $_mb_76(!$_mb_145($_mb_128(context, "eligible"), $_mb_76(true)))))) {
        return $_mb_63(empty, [$_mb_58("Open a revision of the exact accepted-current lesson to reuse its teaching examples.")]);
      }
      const binding = $_mb_128(context, "binding");
      const record = $_mb_78(binding, "record");
      const payload = $_mb_78(record, "payload");
      const lesson = $_mb_78(payload, "outcome_lesson");
      if ($_mb_140($_mb_151($_mb_151($_mb_151($_mb_76(!$_mb_140(record)), () => $_mb_76(!$_mb_140($_mb_63(same_value, [$_mb_128(record, "record"), $_mb_128(binding, "original")])))), () => $_mb_76(!$_mb_140(lesson))), () => $_mb_76(!$_mb_145($_mb_128(lesson, "guidance"), $_mb_128(context, "original_guidance")))))) {
        $panic("The retained lesson identity or guidance does not match current history.");
      }
      const reviews = $_mb_61($_mb_61($_mb_151($_mb_128(binding, "reviews"), () => $_mb_147([])), "flat", []), "map", [$_mb_58((r) => $_mb_128(r, "receipt"))]);
      if (!$_mb_140($_mb_128(reviews, "length"))) {
        $panic("The retained lesson has no captured named-review receipt.");
      }
      const candidates = $_mb_147([]);
      if ($_mb_145($_mb_128(payload, "candidate_schema"), $_mb_58("outcome_lesson.rehearsed.v1"))) {
        const r = $_mb_128(payload, "rehearsal");
        if ($_mb_140($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_76(!$_mb_140(r)), () => $_mb_76(!$_mb_145($_mb_128(r, "contract_version"), $_mb_58("moonbook.outcome-lesson-rehearsal.v1")))), () => $_mb_76(!$_mb_140($_mb_63(same_value, [$_mb_128(r, "lesson"), lesson])))), () => $_mb_76(!$_mb_140($_mb_61($_mb_147([$_mb_128(r, "example_input"), $_mb_128(r, "baseline_output"), $_mb_128(r, "corrected_output")]), "every", [$_mb_58((v_value) => $_mb_152($_mb_63(str, [v_value]), () => $_mb_76($_mb_144($_mb_128(v_value, "length")) <= 16384)))])))), () => $_mb_76(!$_mb_140($_mb_61($_mb_62("Array"), "isArray", [$_mb_128(r, "required_text")])))), () => $_mb_76(!$_mb_140($_mb_128($_mb_128(r, "required_text"), "length")))), () => $_mb_76($_mb_144($_mb_128($_mb_128(r, "required_text"), "length")) > 20)), () => $_mb_61($_mb_128(r, "required_text"), "some", [$_mb_58((v_value) => $_mb_151($_mb_76(!$_mb_140($_mb_63(str, [v_value]))), () => $_mb_76($_mb_144($_mb_128(v_value, "length")) > 512)))])), () => $_mb_76(!$_mb_145($_mb_128($_mb_134("Set", [$_mb_128(r, "required_text")]), "size"), $_mb_128($_mb_128(r, "required_text"), "length")))))) {
          $panic("The retained single-example rehearsal is incomplete or incompatible.");
        }
        if ($_mb_140($_mb_151($_mb_76(!$_mb_140($_mb_61($_mb_128(r, "required_text"), "every", [$_mb_58((v_value) => $_mb_61($_mb_128(r, "corrected_output"), "includes", [v_value]))]))), () => $_mb_61($_mb_128(r, "required_text"), "every", [$_mb_58((v_value) => $_mb_61($_mb_128(r, "baseline_output"), "includes", [v_value]))])))) {
          $panic("The retained corrected output does not recompute as an improvement.");
        }
        $_mb_130(candidates, "push", [$_mb_65(new $_mb_0([{ _0: "id", _1: $_mb_58("retained-1") }, { _0: "name", _1: $_mb_58("Original teaching example") }, { _0: "input", _1: $_mb_128(r, "example_input") }, { _0: "original", _1: $_mb_128(r, "corrected_output") }, { _0: "required", _1: $_mb_128(r, "required_text") }, { _0: "forbidden", _1: $_mb_147([]) }, { _0: "source_case_id", _1: $_mb_58("single-example") }, { _0: "source_kind", _1: $_mb_58("single_example") }], 8))]);
      } else {
        if ($_mb_145($_mb_128(payload, "candidate_schema"), $_mb_58("outcome_lesson.v2"))) {
          const revision = $_mb_128(payload, "revision");
          const marker = $_mb_58("Operator-reported contrasting-case rehearsal. Supplied outputs and case labels are unverified; literal matches do not demonstrate generalization or a model run. Named-human review is still required.\n");
          if ($_mb_140($_mb_151($_mb_151($_mb_76(!$_mb_140(revision)), () => $_mb_76(!$_mb_145($_mb_58($_mb_153($_mb_128(revision, "reason"))), $_mb_58("string")))), () => $_mb_76(!$_mb_140($_mb_61($_mb_128(revision, "reason"), "startsWith", [marker])))))) {
            return $_mb_63(empty, [$_mb_58("This accepted revision has no supported retained contrasting-case report.")]);
          }
          if ($_mb_140($_mb_151($_mb_151($_mb_76(!$_mb_145($_mb_128(revision, "contract_version"), $_mb_58("moonbook.outcome-lesson-revision.v1"))), () => $_mb_76(!$_mb_140($_mb_63(same_value, [$_mb_128(revision, "lesson"), lesson])))), () => $_mb_76($_mb_144($_mb_128($_mb_128(revision, "reason"), "length")) > 250000)))) {
            $panic("The retained revision report is incompatible.");
          }
          const r = $_mb_61($_mb_62("JSON"), "parse", [$_mb_61($_mb_128(revision, "reason"), "slice", [$_mb_128(marker, "length")])]);
          if ($_mb_140($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_76(!$_mb_145($_mb_128(r, "evaluation_kind"), $_mb_58("operator_supplied_literal_revision_rehearsal"))), () => $_mb_76(!$_mb_145($_mb_128(r, "model_executed"), $_mb_76(false)))), () => $_mb_76(!$_mb_145($_mb_128(r, "factual_review_complete"), $_mb_76(false)))), () => $_mb_76(!$_mb_145($_mb_128(r, "activation_authorized"), $_mb_76(false)))), () => $_mb_76(!$_mb_145($_mb_128(r, "ready"), $_mb_76(true)))), () => $_mb_76(!$_mb_145($_mb_128(r, "revised_guidance"), $_mb_128(lesson, "guidance")))), () => $_mb_76(!$_mb_140($_mb_63(same_value, [$_mb_128(r, "source_lesson"), $_mb_128(revision, "supersedes")])))), () => $_mb_76(!$_mb_140($_mb_61($_mb_62("Array"), "isArray", [$_mb_128(r, "cases")])))), () => $_mb_76($_mb_144($_mb_128($_mb_128(r, "cases"), "length")) < 2)), () => $_mb_76($_mb_144($_mb_128($_mb_128(r, "cases"), "length")) > 6)), () => $_mb_76(!$_mb_140($_mb_61($_mb_128(r, "cases"), "some", [$_mb_58((c) => $_mb_76($_mb_145($_mb_128(c, "kind"), $_mb_58("useful"))))])))), () => $_mb_76(!$_mb_140($_mb_61($_mb_128(r, "cases"), "some", [$_mb_58((c) => $_mb_76($_mb_145($_mb_128(c, "kind"), $_mb_58("adverse"))))])))), () => $_mb_76(!$_mb_145($_mb_128($_mb_134("Set", [$_mb_61($_mb_128(r, "cases"), "map", [$_mb_58((c) => $_mb_128(c, "id"))])]), "size"), $_mb_128($_mb_128(r, "cases"), "length")))), () => $_mb_76(!$_mb_145($_mb_128($_mb_134("Set", [$_mb_61($_mb_128(r, "cases"), "map", [$_mb_58((c) => $_mb_145($_mb_58($_mb_153($_mb_128(c, "input"))), $_mb_58("string")) ? $_mb_61($_mb_128(c, "input"), "trim", []) : $_mb_56)])]), "size"), $_mb_128($_mb_128(r, "cases"), "length")))))) {
            $panic("The retained report does not describe this accepted guidance and its exact predecessor.");
          }
          const improved = new $_mb_36($_mb_76(false));
          $_mb_61($_mb_128(r, "cases"), "forEach", [$_mb_58((c, i) => {
            if ($_mb_140($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_76(!$_mb_140($_mb_63(str, [$_mb_128(c, "id")]))), () => $_mb_76(!$_mb_140($_mb_61($_mb_147([$_mb_58("useful"), $_mb_58("adverse")]), "includes", [$_mb_128(c, "kind")])))), () => $_mb_76(!$_mb_140($_mb_63(str, [$_mb_128(c, "name")])))), () => $_mb_76(!$_mb_140($_mb_61($_mb_147([$_mb_128(c, "input"), $_mb_128(c, "original_output"), $_mb_128(c, "revised_output")]), "every", [str])))), () => $_mb_76(!$_mb_140($_mb_61($_mb_62("Array"), "isArray", [$_mb_128(c, "checks")])))), () => $_mb_76(!$_mb_140($_mb_128($_mb_128(c, "checks"), "length")))), () => $_mb_76($_mb_144($_mb_128($_mb_128(c, "checks"), "length")) > 20)), () => $_mb_61($_mb_128(c, "checks"), "some", [$_mb_58((k) => $_mb_151($_mb_76(!$_mb_140($_mb_61($_mb_147([$_mb_58("required"), $_mb_58("forbidden")]), "includes", [$_mb_128(k, "kind")]))), () => $_mb_76(!$_mb_140($_mb_63(str, [$_mb_128(k, "text")])))))])))) {
              $panic("A retained case or its checks is unreadable.");
            }
            const required = $_mb_61($_mb_61($_mb_128(c, "checks"), "filter", [$_mb_58((k) => $_mb_76($_mb_145($_mb_128(k, "kind"), $_mb_58("required"))))]), "map", [$_mb_58((k) => $_mb_128(k, "text"))]);
            const forbidden = $_mb_61($_mb_61($_mb_128(c, "checks"), "filter", [$_mb_58((k) => $_mb_76($_mb_145($_mb_128(k, "kind"), $_mb_58("forbidden"))))]), "map", [$_mb_58((k) => $_mb_128(k, "text"))]);
            if ($_mb_140($_mb_151($_mb_151($_mb_76(!$_mb_145($_mb_128($_mb_134("Set", [required]), "size"), $_mb_128(required, "length"))), () => $_mb_76(!$_mb_145($_mb_128($_mb_134("Set", [forbidden]), "size"), $_mb_128(forbidden, "length")))), () => $_mb_61(required, "some", [$_mb_58((r$2) => $_mb_61(forbidden, "some", [$_mb_58((f) => $_mb_61(r$2, "includes", [f]))]))])))) {
              $panic("Retained checks are duplicated or contradictory.");
            }
            const before = new $_mb_36($_mb_137(0));
            const after = new $_mb_36($_mb_137(0));
            const regressions = new $_mb_36($_mb_137(0));
            const _bind$2 = $_mb_146($_mb_128(c, "checks"));
            const _bind$3 = _bind$2.len;
            const _bind$4 = _bind$2.buf;
            let _tmp = 0;
            while (true) {
              const _ = _tmp;
              if (_ < _bind$3) {
                const k = _bind$4[_];
                const a = $_mb_145($_mb_128(k, "kind"), $_mb_58("required")) ? $_mb_61($_mb_128(c, "original_output"), "includes", [$_mb_128(k, "text")]) : $_mb_76(!$_mb_140($_mb_61($_mb_128(c, "original_output"), "includes", [$_mb_128(k, "text")])));
                const b = $_mb_145($_mb_128(k, "kind"), $_mb_58("required")) ? $_mb_61($_mb_128(c, "revised_output"), "includes", [$_mb_128(k, "text")]) : $_mb_76(!$_mb_140($_mb_61($_mb_128(c, "revised_output"), "includes", [$_mb_128(k, "text")])));
                if ($_mb_140($_mb_151($_mb_76(!$_mb_145($_mb_128(k, "original_passed"), a)), () => $_mb_76(!$_mb_145($_mb_128(k, "revised_passed"), b))))) {
                  $panic("Stored case results do not match the retained output.");
                }
                before.val = $_mb_66(before.val, $_mb_63($_mb_62("Number"), [a]));
                after.val = $_mb_66(after.val, $_mb_63($_mb_62("Number"), [b]));
                regressions.val = $_mb_66(regressions.val, $_mb_63($_mb_62("Number"), [$_mb_152(a, () => $_mb_76(!$_mb_140(b)))]));
                _tmp = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            if ($_mb_140($_mb_151($_mb_151($_mb_151($_mb_151($_mb_151($_mb_76(!$_mb_145($_mb_128(c, "original_passed"), before.val)), () => $_mb_76(!$_mb_145($_mb_128(c, "revised_passed"), after.val))), () => $_mb_76(!$_mb_145($_mb_128(c, "total"), $_mb_128($_mb_128(c, "checks"), "length")))), () => $_mb_76(!$_mb_145($_mb_128(c, "regressions"), regressions.val))), () => $_mb_76(!$_mb_145(after.val, $_mb_128($_mb_128(c, "checks"), "length")))), () => $_mb_152($_mb_76($_mb_145($_mb_128(c, "kind"), $_mb_58("useful"))), () => $_mb_76(!$_mb_145(before.val, $_mb_128($_mb_128(c, "checks"), "length"))))))) {
              $panic("The retained case totals do not recompute as a passing correction.");
            }
            if ($_mb_140($_mb_152($_mb_76($_mb_145($_mb_128(c, "kind"), $_mb_58("adverse"))), () => $_mb_76($_mb_144(before.val) < $_mb_144($_mb_128($_mb_128(c, "checks"), "length")))))) {
              improved.val = $_mb_76(true);
            }
            $_mb_130(candidates, "push", [$_mb_65(new $_mb_0([{ _0: "id", _1: $_mb_66($_mb_58("retained-"), $_mb_66(i, $_mb_137(1))) }, { _0: "name", _1: $_mb_128(c, "name") }, { _0: "input", _1: $_mb_128(c, "input") }, { _0: "original", _1: $_mb_128(c, "revised_output") }, { _0: "required", _1: required }, { _0: "forbidden", _1: forbidden }, { _0: "source_case_id", _1: $_mb_128(c, "id") }, { _0: "source_kind", _1: $_mb_58("contrasting_revision") }], 8))]);
            return $_mb_131();
          })]);
          if (!$_mb_140(improved.val)) {
            $panic("The retained report has no improved adverse case.");
          }
        } else {
          return $_mb_63(empty, [$_mb_58("This accepted lesson has no retained teaching examples. Manual rehearsal is available.")]);
        }
      }
      const items = $_mb_147([]);
      const unavailable = $_mb_147([]);
      const _bind$2 = $_mb_146(candidates);
      const _bind$3 = _bind$2.len;
      const _bind$4 = _bind$2.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$3) {
          const c = _bind$4[_];
          _L$2: {
            const fragments = $_mb_147($_mb_148([$_mb_139($_mb_61($_mb_62("Array"), "from", [$_mb_128(c, "required")])), $_mb_139($_mb_61($_mb_62("Array"), "from", [$_mb_128(c, "forbidden")]))]));
            if ($_mb_140($_mb_151($_mb_151($_mb_151($_mb_76($_mb_144($_mb_128($_mb_128(c, "name"), "length")) > 256), () => $_mb_76($_mb_144($_mb_128($_mb_128(c, "input"), "length")) > 8192)), () => $_mb_76($_mb_144($_mb_128($_mb_128(c, "original"), "length")) > 8192)), () => $_mb_61(fragments, "some", [$_mb_58((v_value) => $_mb_151($_mb_151($_mb_151($_mb_76($_mb_144($_mb_128(v_value, "length")) > 256), () => $_mb_76(!$_mb_145($_mb_61(v_value, "trim", []), v_value))), () => $_mb_61(v_value, "includes", [$_mb_58("\n")])), () => $_mb_61(v_value, "includes", [$_mb_58("\r")])))])))) {
              $_mb_130(unavailable, "push", [$_mb_65(new $_mb_0([{ _0: "id", _1: $_mb_128(c, "id") }, { _0: "name", _1: $_mb_128(c, "name") }, { _0: "reason", _1: $_mb_58("The retained text or literal fragments do not fit this revision workbench without alteration. The original is kept unchanged; use manual cases if appropriate.") }], 3))]);
              break _L$2;
            }
            $_mb_130(items, "push", [$_mb_65(new $_mb_0([{ _0: "id", _1: $_mb_128(c, "id") }, { _0: "name", _1: $_mb_128(c, "name") }, { _0: "input", _1: $_mb_128(c, "input") }, { _0: "original", _1: $_mb_128(c, "original") }, { _0: "required", _1: $_mb_61($_mb_128(c, "required"), "join", [$_mb_58("\n")]) }, { _0: "forbidden", _1: $_mb_61($_mb_128(c, "forbidden"), "join", [$_mb_58("\n")]) }, { _0: "retained_from", _1: $_mb_65(new $_mb_0([{ _0: "lesson", _1: $_mb_128(binding, "original") }, { _0: "review_receipts", _1: reviews }, { _0: "source_case_id", _1: $_mb_128(c, "source_case_id") }, { _0: "source_kind", _1: $_mb_128(c, "source_kind") }], 4)) }], 7))]);
            break _L$2;
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return $_mb_61($_mb_62("JSON"), "stringify", [$_mb_65(new $_mb_0([{ _0: "items", _1: items }, { _0: "unavailable", _1: unavailable }, { _0: "notice", _1: $_mb_58("Remembered outputs are operator reports, not fresh execution. Supply a new revised output and an adverse case before comparing.") }], 3))]);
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
  const error = $_mb_154(_try_err);
  return $_mb_63(empty, [$_mb_66($_mb_58("Retained examples unavailable: "), $_mb_63($_mb_62("String"), [$_mb_151($_mb_128(error, "message"), () => error)]))]);
}
function $_mb_156(_tmp) {
  return createRequire$954(_tmp);
}
function $_mb_157(item, path) {
  let node = item;
  const _it = $_mb_108(path, $_mb_68);
  while (true) {
    const _bind = $_mb_89(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _key = _Some;
      node = $_mb_128(node, $_mb_91(_key));
      continue;
    }
  }
  return node;
}
function $_mb_70(path) {
  const load = $_mb_156($_mb_113($_mb_157($_mb_62("process"), "argv"), 1));
  return $_mb_118(load, [path]);
}
function $_mb_75() {
  const lesson = $_mb_65(new $_mb_0([{ _0: "guidance", _1: $_mb_58("Current guidance") }, { _0: "lesson_id", _1: $_mb_58("family") }], 2));
  const r = $_mb_65(new $_mb_0([{ _0: "contract_version", _1: $_mb_58("moonbook.outcome-lesson-rehearsal.v1") }, { _0: "lesson", _1: lesson }, { _0: "example_input", _1: $_mb_58("Example <&> 東京\n original ") }, { _0: "baseline_output", _1: $_mb_58("unsupported") }, { _0: "corrected_output", _1: $_mb_58("  Source: known 東京\n exact  ") }, { _0: "required_text", _1: $_mb_147([$_mb_58("Source:"), $_mb_58("known")]) }], 6));
  return $_mb_65(new $_mb_0([{ _0: "eligible", _1: $_mb_76(true) }, { _0: "original_guidance", _1: $_mb_78(lesson, "guidance") }, { _0: "binding", _1: $_mb_65(new $_mb_0([{ _0: "change_id", _1: $_mb_58("draft1") }, { _0: "rehearsal_epoch", _1: $_mb_58("owner1") }, { _0: "original", _1: $_mb_63($_mb_64, [$_mb_137(1)]) }, { _0: "record", _1: $_mb_65(new $_mb_0([{ _0: "record", _1: $_mb_63($_mb_64, [$_mb_137(1)]) }, { _0: "payload", _1: $_mb_65(new $_mb_0([{ _0: "candidate_schema", _1: $_mb_58("outcome_lesson.rehearsed.v1") }, { _0: "outcome_lesson", _1: lesson }, { _0: "rehearsal", _1: r }], 3)) }], 2)) }, { _0: "current", _1: $_mb_63($_mb_64, [$_mb_137(1)]) }, { _0: "head", _1: $_mb_63($_mb_64, [$_mb_58("review")]) }, { _0: "accepted_reviews", _1: $_mb_147([$_mb_63($_mb_64, [$_mb_58("review")])]) }, { _0: "reviews", _1: $_mb_147([$_mb_147([$_mb_65(new $_mb_0([{ _0: "receipt", _1: $_mb_63($_mb_64, [$_mb_58("review")]) }, { _0: "reviewer", _1: $_mb_58("Named person") }, { _0: "summary", _1: $_mb_58("Accepted") }], 3))])]) }, { _0: "fields", _1: $_mb_65(new $_mb_0([{ _0: "guidance", _1: $_mb_58("New guidance") }, { _0: "reason", _1: $_mb_58("Improve adverse behavior") }, { _0: "applicability", _1: $_mb_58("scope=A") }, { _0: "invalidation", _1: $_mb_58("") }], 4)) }], 9)) }], 3));
}
function $_mb_158(s, a, c) {
  const r = $_mb_63($_mb_73, [s, a, c]);
  $_mb_61($_mb_69, "equal", [$_mb_78(r, "error"), $_mb_131()]);
  return $_mb_78(r, "state");
}
function $_mb_159(arg_0) {
  const c = $_mb_74(arg_0, () => $_mb_75());
  let s = $_mb_158($_mb_56, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("reuse") }, { _0: "case_id", _1: $_mb_58("retained-1") }], 2)), c);
  s = $_mb_158(s, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("edit") }, { _0: "case_id", _1: $_mb_58("case-1") }, { _0: "field", _1: $_mb_58("revised") }, { _0: "value", _1: $_mb_58("Source: known new output") }], 4)), c);
  s;
  const _bind = $_mb_146($_mb_61($_mb_62("Object"), "entries", [$_mb_65(new $_mb_0([{ _0: "name", _1: $_mb_58("New adverse example") }, { _0: "input", _1: $_mb_58("A new task") }, { _0: "original", _1: $_mb_58("unsupported") }, { _0: "revised", _1: $_mb_58("Source: uncertainty") }, { _0: "required", _1: $_mb_58("Source:\nuncertainty") }, { _0: "forbidden", _1: $_mb_58("invented") }], 6))]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const element_2083 = _bind$3[_];
      const field = $_mb_78(element_2083, "0");
      const value = $_mb_78(element_2083, "1");
      s = $_mb_158(s, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("edit") }, { _0: "case_id", _1: $_mb_58("case-2") }, { _0: "field", _1: field }, { _0: "value", _1: value }], 4)), c);
      s;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return s;
}
function $_mb_160() {
  const c = $_mb_75();
  const staged = $_mb_63($_mb_73, [$_mb_158($_mb_159(c), $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("compare") }], 1)), c), $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("stage") }], 1)), c]);
  const next = $_mb_63($_mb_80, [c]);
  const lesson = $_mb_77([$_mb_65(new $_mb_0([], 0)), $_mb_78($_mb_78($_mb_78($_mb_78(c, "binding"), "record"), "payload"), "outcome_lesson"), $_mb_65(new $_mb_0([{ _0: "guidance", _1: $_mb_78($_mb_78(staged, "stage"), "guidance") }], 1))]);
  $_mb_150(next, "original_guidance", $_mb_78(lesson, "guidance"));
  $_mb_150($_mb_78(next, "binding"), "original", $_mb_63($_mb_64, [$_mb_137(2)]));
  $_mb_150($_mb_78(next, "binding"), "record", $_mb_65(new $_mb_0([{ _0: "record", _1: $_mb_63($_mb_64, [$_mb_137(2)]) }, { _0: "payload", _1: $_mb_65(new $_mb_0([{ _0: "candidate_schema", _1: $_mb_58("outcome_lesson.v2") }, { _0: "outcome_lesson", _1: lesson }, { _0: "revision", _1: $_mb_65(new $_mb_0([{ _0: "contract_version", _1: $_mb_58("moonbook.outcome-lesson-revision.v1") }, { _0: "lesson", _1: lesson }, { _0: "supersedes", _1: $_mb_78($_mb_78(c, "binding"), "original") }, { _0: "reason", _1: $_mb_78($_mb_78(staged, "stage"), "reason") }], 4)) }], 3)) }], 2)));
  $_mb_150($_mb_78(next, "binding"), "current", $_mb_63($_mb_64, [$_mb_137(2)]));
  $_mb_150($_mb_78(next, "binding"), "change_id", $_mb_58("draft2"));
  $_mb_150($_mb_78($_mb_78(next, "binding"), "fields"), "guidance", $_mb_58("Third guidance"));
  return next;
}
function $_mb_161() {
  const c = $_mb_75();
  const before = $_mb_61($_mb_62("JSON"), "stringify", [c]);
  const r = $_mb_63($_mb_73, [$_mb_56, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("reuse") }, { _0: "case_id", _1: $_mb_58("retained-1") }], 2)), c]);
  $_mb_61($_mb_69, "equal", [$_mb_78(r, "error"), $_mb_131()]);
  $_mb_61($_mb_69, "equal", [$_mb_78($_mb_78($_mb_78(r, "state"), "cases"), "length"), $_mb_137(2)]);
  const first = $_mb_149($_mb_78($_mb_78(r, "state"), "cases"), $_mb_137(0));
  $_mb_61($_mb_69, "equal", [$_mb_78(first, "input"), $_mb_78($_mb_78($_mb_78($_mb_78($_mb_78(c, "binding"), "record"), "payload"), "rehearsal"), "example_input")]);
  $_mb_61($_mb_69, "equal", [$_mb_78(first, "original"), $_mb_78($_mb_78($_mb_78($_mb_78($_mb_78(c, "binding"), "record"), "payload"), "rehearsal"), "corrected_output")]);
  $_mb_61($_mb_69, "equal", [$_mb_78(first, "revised"), $_mb_58("")]);
  $_mb_61($_mb_69, "deepEqual", [$_mb_78($_mb_78(first, "retained_from"), "lesson"), $_mb_78($_mb_78(c, "binding"), "original")]);
  $_mb_61($_mb_69, "deepEqual", [$_mb_78($_mb_78(first, "retained_from"), "review_receipts"), $_mb_147([$_mb_63($_mb_64, [$_mb_58("review")])])]);
  $_mb_61($_mb_69, "equal", [$_mb_78(first, "kind"), $_mb_58("useful")]);
  $_mb_61($_mb_69, "equal", [$_mb_78($_mb_149($_mb_78($_mb_78(r, "state"), "cases"), $_mb_137(1)), "kind"), $_mb_58("adverse")]);
  $_mb_61($_mb_69, "equal", [$_mb_61($_mb_62("JSON"), "stringify", [c]), before]);
  $_mb_61($_mb_69, "ok", [$_mb_78($_mb_63($_mb_73, [$_mb_78(r, "state"), $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("compare") }], 1)), c]), "error")]);
  $_mb_61($_mb_69, "equal", [$_mb_78($_mb_63($_mb_73, [$_mb_78(r, "state"), $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("stage") }], 1)), c]), "stage"), $_mb_131()]);
  return $_mb_131();
}
function $_mb_162() {
  const c = $_mb_75();
  const s = $_mb_159(c);
  const r = $_mb_63($_mb_73, [$_mb_158(s, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("compare") }], 1)), c), $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("stage") }], 1)), c]);
  $_mb_61($_mb_69, "equal", [$_mb_78(r, "error"), $_mb_131()]);
  const report = $_mb_61($_mb_62("JSON"), "parse", [$_mb_61($_mb_78($_mb_78(r, "stage"), "reason"), "slice", [$_mb_66($_mb_61($_mb_78($_mb_78(r, "stage"), "reason"), "indexOf", [$_mb_58("\n")]), $_mb_137(1))])]);
  $_mb_61($_mb_69, "deepEqual", [$_mb_78($_mb_149($_mb_78(report, "cases"), $_mb_137(0)), "retained_from"), $_mb_78($_mb_149($_mb_78($_mb_63($_mb_60, [c]), "items"), $_mb_137(0)), "retained_from")]);
  $_mb_61($_mb_69, "equal", [$_mb_78($_mb_149($_mb_78(report, "cases"), $_mb_137(0)), "original_output"), $_mb_78($_mb_78($_mb_78($_mb_78($_mb_78(c, "binding"), "record"), "payload"), "rehearsal"), "corrected_output")]);
  $_mb_61($_mb_69, "equal", [$_mb_78($_mb_149($_mb_78(report, "cases"), $_mb_137(0)), "revised_output"), $_mb_58("Source: known new output")]);
  $_mb_61($_mb_69, "equal", [$_mb_78(report, "model_executed"), $_mb_76(false)]);
  $_mb_61($_mb_69, "equal", [$_mb_78(report, "factual_review_complete"), $_mb_76(false)]);
  $_mb_61($_mb_69, "equal", [$_mb_78(report, "activation_authorized"), $_mb_76(false)]);
  return $_mb_131();
}
function $_mb_163() {
  const c = $_mb_160();
  const before = $_mb_61($_mb_62("JSON"), "stringify", [c]);
  const items = $_mb_78($_mb_63($_mb_60, [c]), "items");
  $_mb_61($_mb_69, "equal", [$_mb_78(items, "length"), $_mb_137(2)]);
  $_mb_61($_mb_69, "equal", [$_mb_78($_mb_149(items, $_mb_137(0)), "original"), $_mb_58("Source: known new output")]);
  $_mb_61($_mb_69, "equal", [$_mb_78($_mb_149(items, $_mb_137(1)), "original"), $_mb_58("Source: uncertainty")]);
  $_mb_61($_mb_69, "deepEqual", [$_mb_78($_mb_78($_mb_149(items, $_mb_137(0)), "retained_from"), "lesson"), $_mb_63($_mb_64, [$_mb_137(2)])]);
  $_mb_61($_mb_69, "equal", [$_mb_78($_mb_78($_mb_149(items, $_mb_137(0)), "retained_from"), "source_kind"), $_mb_58("contrasting_revision")]);
  $_mb_61($_mb_69, "equal", [$_mb_78($_mb_78($_mb_149(items, $_mb_137(0)), "retained_from"), "source_case_id"), $_mb_58("case-1")]);
  $_mb_61($_mb_69, "equal", [$_mb_78($_mb_78($_mb_149(items, $_mb_137(0)), "retained_from"), "prior_retained_from"), $_mb_131()]);
  $_mb_61($_mb_69, "equal", [$_mb_78($_mb_149($_mb_78($_mb_158($_mb_56, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("reuse") }, { _0: "case_id", _1: $_mb_58("retained-2") }], 2)), c), "cases"), $_mb_137(0)), "revised"), $_mb_58("")]);
  $_mb_61($_mb_69, "equal", [$_mb_61($_mb_62("JSON"), "stringify", [c]), before]);
  return $_mb_131();
}
function $_mb_164() {
  const c = $_mb_75();
  const s = $_mb_159(c);
  const _bind = $_mb_146($_mb_147([$_mb_58("name"), $_mb_58("input"), $_mb_58("original"), $_mb_58("required"), $_mb_58("forbidden")]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const field = _bind$3[_];
      const r = $_mb_63($_mb_73, [s, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("edit") }, { _0: "case_id", _1: $_mb_58("case-1") }, { _0: "field", _1: field }, { _0: "value", _1: $_mb_58("changed") }], 4)), c]);
      $_mb_61($_mb_69, "match", [$_mb_78(r, "error"), $_mb_134("RegExp", [$_mb_58("read-only"), $_mb_58("")])]);
      $_mb_61($_mb_69, "deepEqual", [$_mb_78(r, "state"), s]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  $_mb_61($_mb_69, "match", [$_mb_78($_mb_63($_mb_73, [s, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("reuse") }, { _0: "case_id", _1: $_mb_58("retained-1") }], 2)), c]), "error"), $_mb_134("RegExp", [$_mb_58("already"), $_mb_58("")])]);
  let more = $_mb_158(s, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("add") }, { _0: "case_kind", _1: $_mb_58("useful") }], 2)), c);
  more = $_mb_158(more, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("remove") }, { _0: "case_id", _1: $_mb_58("case-1") }], 2)), c);
  more;
  $_mb_61($_mb_69, "equal", [$_mb_61($_mb_78(more, "cases"), "some", [$_mb_58((x) => $_mb_78(x, "retained_from"))]), $_mb_76(false)]);
  more = $_mb_158(more, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("reuse") }, { _0: "case_id", _1: $_mb_58("retained-1") }], 2)), c);
  more;
  $_mb_61($_mb_69, "equal", [$_mb_78($_mb_61($_mb_78(more, "cases"), "filter", [$_mb_58((x) => $_mb_78(x, "retained_from"))]), "length"), $_mb_137(1)]);
  return $_mb_131();
}
function $_mb_165() {
  const c = $_mb_75();
  const _bind = $_mb_146($_mb_147([$_mb_58("name"), $_mb_58("input"), $_mb_58("original"), $_mb_58("required"), $_mb_58("forbidden"), $_mb_58("kind")]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const field = _bind$3[_];
      const s = $_mb_159(c);
      $_mb_150($_mb_149($_mb_78(s, "cases"), $_mb_137(0)), $_mb_141(field), $_mb_58("forged"));
      $_mb_61($_mb_69, "match", [$_mb_78($_mb_63($_mb_73, [s, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("compare") }], 1)), c]), "error"), $_mb_134("RegExp", [$_mb_58("remembered baseline|malformed"), $_mb_58("")])]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const s = $_mb_159(c);
  $_mb_150($_mb_78($_mb_78($_mb_149($_mb_78(s, "cases"), $_mb_137(0)), "retained_from"), "lesson"), "record_digest", $_mb_58("changed"));
  $_mb_61($_mb_69, "match", [$_mb_78($_mb_63($_mb_73, [s, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("compare") }], 1)), c]), "error"), $_mb_134("RegExp", [$_mb_58("remembered baseline"), $_mb_58("")])]);
  return $_mb_131();
}
function $_mb_166() {
  const c = $_mb_75();
  let s = $_mb_158($_mb_159(c), $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("compare") }], 1)), c);
  s = $_mb_158(s, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("edit") }, { _0: "case_id", _1: $_mb_58("case-1") }, { _0: "field", _1: $_mb_58("revised") }, { _0: "value", _1: $_mb_58("forgot prior behavior") }], 4)), c);
  s;
  $_mb_61($_mb_69, "equal", [$_mb_78(s, "preview"), $_mb_56]);
  s = $_mb_158(s, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("compare") }], 1)), c);
  s;
  $_mb_61($_mb_69, "equal", [$_mb_78($_mb_78(s, "preview"), "ready"), $_mb_76(false)]);
  $_mb_61($_mb_69, "ok", [$_mb_78($_mb_63($_mb_73, [s, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("stage") }], 1)), c]), "error")]);
  s = $_mb_158(s, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("edit") }, { _0: "case_id", _1: $_mb_58("case-1") }, { _0: "field", _1: $_mb_58("revised") }, { _0: "value", _1: $_mb_58("Source: known fixed") }], 4)), c);
  s;
  $_mb_61($_mb_69, "ok", [$_mb_78($_mb_63($_mb_73, [$_mb_158(s, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("compare") }], 1)), c), $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("stage") }], 1)), c]), "stage")]);
  return $_mb_131();
}
function $_mb_167() {
  const c = $_mb_160();
  const s = $_mb_158($_mb_56, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("reuse") }, { _0: "case_id", _1: $_mb_58("retained-1") }], 2)), c);
  const _bind = $_mb_146($_mb_147([$_mb_58((x) => $_mb_150(x, "eligible", $_mb_76(false))), $_mb_58((x) => $_mb_150($_mb_78($_mb_78(x, "binding"), "original"), "record_digest", $_mb_58("changed"))), $_mb_58((x) => $_mb_150($_mb_78(x, "binding"), "current", $_mb_63($_mb_64, [$_mb_137(0)]))), $_mb_58((x) => $_mb_150($_mb_149($_mb_149($_mb_78($_mb_78(x, "binding"), "reviews"), $_mb_137(0)), $_mb_137(0)), "receipt", $_mb_63($_mb_64, [$_mb_58("other")]))), $_mb_58((x) => $_mb_150($_mb_78(x, "binding"), "rehearsal_epoch", $_mb_58("other")))]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const mutate = _bind$3[_];
      const newer = $_mb_63($_mb_80, [c]);
      $_mb_63(mutate, [newer]);
      const r = $_mb_63($_mb_73, [s, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("reuse") }, { _0: "case_id", _1: $_mb_58("retained-2") }], 2)), newer]);
      $_mb_61($_mb_69, "ok", [$_mb_78(r, "error")]);
      $_mb_61($_mb_69, "deepEqual", [$_mb_78(r, "state"), s]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  $_mb_61($_mb_69, "ok", [$_mb_78($_mb_63($_mb_73, [s, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("reuse") }, { _0: "case_id", _1: $_mb_58("retained-2") }], 2)), c, $_mb_76(true)]), "error")]);
  $_mb_61($_mb_69, "ok", [$_mb_78($_mb_63($_mb_73, [s, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("reuse") }, { _0: "case_id", _1: $_mb_58("retained-2") }, { _0: "expected_revision", _1: $_mb_138(-$_mb_144($_mb_137(1))) }], 3)), c]), "error")]);
  return $_mb_131();
}
function $_mb_168() {
  const c = $_mb_75();
  let s = $_mb_158($_mb_56, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("begin") }], 1)), c);
  s = $_mb_158(s, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("edit") }, { _0: "case_id", _1: $_mb_58("case-1") }, { _0: "field", _1: $_mb_58("input") }, { _0: "value", _1: $_mb_78($_mb_78($_mb_78($_mb_78($_mb_78(c, "binding"), "record"), "payload"), "rehearsal"), "example_input") }], 4)), c);
  s;
  $_mb_61($_mb_69, "match", [$_mb_78($_mb_63($_mb_73, [s, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("reuse") }, { _0: "case_id", _1: $_mb_58("retained-1") }], 2)), c]), "error"), $_mb_134("RegExp", [$_mb_58("already"), $_mb_58("")])]);
  return $_mb_131();
}
function $_mb_169() {
  const c = $_mb_160();
  const revision = $_mb_78($_mb_78($_mb_78($_mb_78(c, "binding"), "record"), "payload"), "revision");
  const report = $_mb_61($_mb_62("JSON"), "parse", [$_mb_61($_mb_61($_mb_61($_mb_78(revision, "reason"), "split", [$_mb_58("\n")]), "slice", [$_mb_137(1)]), "join", [$_mb_58("\n")])]);
  let _tmp = $_mb_137(2);
  while (true) {
    const i = _tmp;
    if ($_mb_140($_mb_76($_mb_144(i) < $_mb_144($_mb_137(6))))) {
      $_mb_61($_mb_78(report, "cases"), "push", [$_mb_77([$_mb_65(new $_mb_0([], 0)), $_mb_63($_mb_80, [$_mb_149($_mb_78(report, "cases"), $_mb_137(0))]), $_mb_65(new $_mb_0([{ _0: "id", _1: $_mb_66($_mb_58("case-"), $_mb_66(i, $_mb_137(1))) }, { _0: "name", _1: $_mb_66($_mb_58("Old "), i) }, { _0: "input", _1: $_mb_66($_mb_58("Retained example "), i) }], 3))])]);
      _tmp = $_mb_138($_mb_144(i) + 1);
      continue;
    } else {
      break;
    }
  }
  $_mb_150(revision, "reason", $_mb_66($_mb_66($_mb_149($_mb_61($_mb_78(revision, "reason"), "split", [$_mb_58("\n")]), $_mb_137(0)), $_mb_58("\n")), $_mb_61($_mb_62("JSON"), "stringify", [report])));
  $_mb_61($_mb_69, "equal", [$_mb_78($_mb_78($_mb_63($_mb_60, [c]), "items"), "length"), $_mb_137(6)]);
  let s = $_mb_56;
  let _tmp$2 = $_mb_137(1);
  while (true) {
    const i = _tmp$2;
    if ($_mb_140($_mb_76($_mb_144(i) <= $_mb_144($_mb_137(5))))) {
      s = $_mb_158(s, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("reuse") }, { _0: "case_id", _1: $_mb_66($_mb_58("retained-"), i) }], 2)), c);
      s;
      _tmp$2 = $_mb_138($_mb_144(i) + 1);
      continue;
    } else {
      break;
    }
  }
  $_mb_61($_mb_69, "equal", [$_mb_78($_mb_78(s, "cases"), "length"), $_mb_137(6)]);
  $_mb_61($_mb_69, "equal", [$_mb_78($_mb_61($_mb_78(s, "cases"), "filter", [$_mb_58((v_value) => $_mb_78(v_value, "retained_from"))]), "length"), $_mb_137(5)]);
  const r = $_mb_63($_mb_73, [s, $_mb_65(new $_mb_0([{ _0: "kind", _1: $_mb_58("reuse") }, { _0: "case_id", _1: $_mb_58("retained-6") }], 2)), c]);
  $_mb_61($_mb_69, "ok", [$_mb_78(r, "error")]);
  $_mb_61($_mb_69, "deepEqual", [$_mb_78(r, "state"), s]);
  return $_mb_131();
}
function $_mb_170() {
  const _bind = $_mb_146($_mb_147([$_mb_58((r) => $_mb_150(r, "example_input", $_mb_61($_mb_58("x"), "repeat", [$_mb_137(8193)]))), $_mb_58((r) => $_mb_150(r, "corrected_output", $_mb_66($_mb_58("Source: known"), $_mb_61($_mb_58("x"), "repeat", [$_mb_137(8193)])))), $_mb_58((r) => {
    $_mb_150(r, "required_text", $_mb_147([$_mb_61($_mb_58("x"), "repeat", [$_mb_137(257)])]));
    $_mb_150(r, "corrected_output", $_mb_149($_mb_78(r, "required_text"), $_mb_137(0)));
    return $_mb_131();
  }), $_mb_58((r) => {
    $_mb_150(r, "required_text", $_mb_147([$_mb_58(" a ")]));
    $_mb_150(r, "corrected_output", $_mb_58(" a "));
    return $_mb_131();
  }), $_mb_58((r) => {
    $_mb_150(r, "required_text", $_mb_147([$_mb_58("a\nb")]));
    $_mb_150(r, "corrected_output", $_mb_58("a\nb"));
    return $_mb_131();
  })]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const mutate = _bind$3[_];
      const c = $_mb_75();
      $_mb_63(mutate, [$_mb_78($_mb_78($_mb_78($_mb_78(c, "binding"), "record"), "payload"), "rehearsal")]);
      const before = $_mb_61($_mb_62("JSON"), "stringify", [c]);
      const r = $_mb_63($_mb_60, [c]);
      $_mb_61($_mb_69, "equal", [$_mb_78($_mb_78(r, "items"), "length"), $_mb_137(0)]);
      $_mb_61($_mb_69, "equal", [$_mb_78($_mb_78(r, "unavailable"), "length"), $_mb_137(1)]);
      $_mb_61($_mb_69, "equal", [$_mb_61($_mb_62("JSON"), "stringify", [c]), before]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_131();
}
function $_mb_171() {
  const mutators = $_mb_147([$_mb_58((c) => $_mb_150(c, "eligible", $_mb_76(false))), $_mb_58((c) => $_mb_150($_mb_78($_mb_78(c, "binding"), "record"), "record", $_mb_63($_mb_64, [$_mb_137(9)]))), $_mb_58((c) => $_mb_150($_mb_78(c, "binding"), "reviews", $_mb_147([]))), $_mb_58((c) => $_mb_150(c, "original_guidance", $_mb_58("different"))), $_mb_58((c) => $_mb_150($_mb_78($_mb_78($_mb_78($_mb_78(c, "binding"), "record"), "payload"), "rehearsal"), "lesson", $_mb_65(new $_mb_0([{ _0: "guidance", _1: $_mb_58("wrong") }], 1)))), $_mb_58((c) => $_mb_150($_mb_78($_mb_78($_mb_78($_mb_78(c, "binding"), "record"), "payload"), "rehearsal"), "corrected_output", $_mb_58("failed"))), $_mb_58((c) => $_mb_150($_mb_78($_mb_78($_mb_78($_mb_78(c, "binding"), "record"), "payload"), "rehearsal"), "baseline_output", $_mb_58("Source: known"))), $_mb_58((c) => $_mb_150($_mb_78($_mb_78($_mb_78($_mb_78(c, "binding"), "record"), "payload"), "rehearsal"), "required_text", $_mb_147([$_mb_58("Source:"), $_mb_58("Source:")]))), $_mb_58((c) => $_mb_150($_mb_78($_mb_78($_mb_78(c, "binding"), "record"), "payload"), "candidate_schema", $_mb_58("outcome_lesson.v1")))]);
  const _bind = $_mb_146(mutators);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const mutate = _bind$3[_];
      const c = $_mb_75();
      $_mb_63(mutate, [c]);
      $_mb_61($_mb_69, "equal", [$_mb_78($_mb_78($_mb_63($_mb_60, [c]), "items"), "length"), $_mb_137(0)]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  $_mb_61($_mb_69, "equal", [$_mb_78($_mb_78($_mb_61($_mb_62("JSON"), "parse", [$_mb_63($_mb_57, [$_mb_58("{")])]), "items"), "length"), $_mb_137(0)]);
  return $_mb_131();
}
function $_mb_172() {
  const _bind = $_mb_146($_mb_147([$_mb_58((r) => $_mb_150(r, "ready", $_mb_76(false))), $_mb_58((r) => $_mb_150(r, "model_executed", $_mb_76(true))), $_mb_58((r) => $_mb_150(r, "factual_review_complete", $_mb_76(true))), $_mb_58((r) => $_mb_150(r, "activation_authorized", $_mb_76(true))), $_mb_58((r) => $_mb_150(r, "revised_guidance", $_mb_58("other"))), $_mb_58((r) => $_mb_150(r, "source_lesson", $_mb_63($_mb_64, [$_mb_137(9)]))), $_mb_58((r) => $_mb_150($_mb_149($_mb_78($_mb_149($_mb_78(r, "cases"), $_mb_137(0)), "checks"), $_mb_137(0)), "revised_passed", $_mb_76(false))), $_mb_58((r) => $_mb_150($_mb_149($_mb_78(r, "cases"), $_mb_137(0)), "total", $_mb_137(99))), $_mb_58((r) => $_mb_150($_mb_149($_mb_78(r, "cases"), $_mb_137(0)), "revised_output", $_mb_58("failed"))), $_mb_58((r) => $_mb_150($_mb_149($_mb_78(r, "cases"), $_mb_137(1)), "input", $_mb_78($_mb_149($_mb_78(r, "cases"), $_mb_137(0)), "input"))), $_mb_58((r) => $_mb_150($_mb_149($_mb_78(r, "cases"), $_mb_137(1)), "kind", $_mb_58("useful")))]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const mutate = _bind$3[_];
      const c = $_mb_160();
      const v_value = $_mb_78($_mb_78($_mb_78($_mb_78(c, "binding"), "record"), "payload"), "revision");
      const lines = $_mb_61($_mb_78(v_value, "reason"), "split", [$_mb_58("\n")]);
      const r = $_mb_61($_mb_62("JSON"), "parse", [$_mb_61($_mb_61(lines, "slice", [$_mb_137(1)]), "join", [$_mb_58("\n")])]);
      $_mb_63(mutate, [r]);
      $_mb_150(v_value, "reason", $_mb_66($_mb_66($_mb_149(lines, $_mb_137(0)), $_mb_58("\n")), $_mb_61($_mb_62("JSON"), "stringify", [r])));
      $_mb_61($_mb_69, "equal", [$_mb_78($_mb_78($_mb_63($_mb_60, [c]), "items"), "length"), $_mb_137(0)]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const c = $_mb_160();
  $_mb_150($_mb_78($_mb_78($_mb_78($_mb_78(c, "binding"), "record"), "payload"), "revision"), "reason", $_mb_58("Ordinary authored reason"));
  $_mb_61($_mb_69, "equal", [$_mb_78($_mb_78($_mb_63($_mb_60, [c]), "items"), "length"), $_mb_137(0)]);
  return $_mb_131();
}
(() => {
  $_mb_63($_mb_81, [$_mb_58("reuse accepted v1 example preserves exact source/output, leaves fresh output blank and requires compare"), $_mb_58($_mb_161)]);
  $_mb_63($_mb_81, [$_mb_58("connected comparison and stage persist attribution through normal revision rationale"), $_mb_58($_mb_162)]);
  $_mb_63($_mb_81, [$_mb_58("reopened accepted v2 revision supplies newly successful outputs, preserving prior record and avoiding recursive report copying"), $_mb_58($_mb_163)]);
  $_mb_63($_mb_81, [$_mb_58("remembered old fields cannot be edited, duplicate import rejected, explicit removal permits manual work"), $_mb_58($_mb_164)]);
  $_mb_63($_mb_81, [$_mb_58("tampered remembered state cannot be compared or staged as retained experience"), $_mb_58($_mb_165)]);
  $_mb_63($_mb_81, [$_mb_58("editing a fresh revised output invalidates preview and a regression must be repaired"), $_mb_58($_mb_166)]);
  $_mb_63($_mb_81, [$_mb_58("stale source, current, reviews, epoch and pending controls retain cases but refuse reuse"), $_mb_58($_mb_167)]);
  $_mb_63($_mb_81, [$_mb_58("same-input manual example prevents accidental duplicate retained baseline"), $_mb_58($_mb_168)]);
  $_mb_63($_mb_81, [$_mb_58("five remembered cases and one new adverse case fit; a sixth remembered case cannot evict work"), $_mb_58($_mb_169)]);
  $_mb_63($_mb_81, [$_mb_58("v1 larger legacy limits or line-changing checks are visibly unavailable, never truncated"), $_mb_58($_mb_170)]);
  $_mb_63($_mb_81, [$_mb_58("malformed, rejected, unlinked, unsupported and incompatible retained records have no reusable cases"), $_mb_58($_mb_171)]);
  $_mb_63($_mb_81, [$_mb_58("v2 report recomputation rejects forged results, different guidance, missing predecessor and absent marker"), $_mb_58($_mb_172)]);
})();
