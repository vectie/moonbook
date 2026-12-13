// Generated from ui/rabbita-book/browser/lesson_rehearsal_tests by moon run build-browser.mbtx (ui/rabbita-book)
import { createRequire as createRequire$544 } from "node:module";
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
var $_mb_36 = { method_0: $_mb_37, method_1: $_mb_38, method_2: $_mb_39, method_3: $_mb_40, method_4: $_mb_41, method_5: $_mb_42 };
function $_mb_43(_e) {
  const _f = $_mb_44[_e.$tag]._1;
  return _f(_e);
}
var $_mb_45 = { _0: "", _1: $_mb_46 };
var $_mb_44 = [$_mb_45];
var $_mb_47 = 0;
var $_mb_48 = 0;
var $_mb_49 = 0;
var $_mb_50 = 0;
var $_mb_51 = 0;
var $_mb_52 = 0;
var $_mb_53 = 0;
var $_mb_54 = new $_mb_0(".", 0, 1);
var $_mb_55 = $_mb_10();
var $_mb_56 = $_mb_57("node:test");
var $_mb_58 = $_mb_59($_mb_60);
var $_mb_61 = $_mb_59((value) => $_mb_62($_mb_63("JSON"), "parse", [$_mb_64($_mb_58, [$_mb_62($_mb_63("JSON"), "stringify", [value])])]));
var $_mb_65 = $_mb_57("node:assert/strict");
var $_mb_66 = $_mb_59(() => $_mb_67(new $_mb_1([{ _0: "contract_version", _1: $_mb_59("moonbook.outcome-lesson-rehearsal.v1") }, { _0: "lesson", _1: $_mb_67(new $_mb_1([{ _0: "lesson_id", _1: $_mb_59("source-comparison") }, { _0: "lesson_version", _1: $_mb_59("1") }, { _0: "guidance", _1: $_mb_59("Quote a contradiction and state acceptance separately.") }], 3)) }, { _0: "example_input", _1: $_mb_59("Compare the suppliers using the same retained source.") }, { _0: "baseline_output", _1: $_mb_59("Source: retained. Supplier A is best.") }, { _0: "corrected_output", _1: $_mb_59("Source: retained. Contradiction: capacities differ. Customer acceptance: not asserted.") }, { _0: "required_text", _1: $_mb_68([$_mb_59("Source:"), $_mb_59("Contradiction:"), $_mb_59("Customer acceptance: not asserted.")]) }], 6)));
const _p = $_mb_69();
var $_mb_70 = _p;
function $_mb_71(self, start, end) {
  return new $_mb_0(self.str, self.start + start | 0, self.start + end | 0);
}
function $_mb_72(capacity) {
  return capacity >= 0 ? new $_mb_2("") : $panic("capacity must be non-negative");
}
function $_mb_40(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function $_mb_37(self, str) {
  self.val = `${self.val}${str}`;
}
function $_mb_73(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function $_mb_41(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_36 });
}
function $_mb_42(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_36 });
}
function $_mb_74(self, start, end) {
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
function $_mb_38(self, value, start, len) {
  $_mb_39(self, $_mb_74(value, start, start + len | 0));
}
function $_mb_46(self) {
  const logger = $_mb_72(8);
  $_mb_75(self, { self: logger, method_table: $_mb_36 });
  return logger.val;
}
function $_mb_76(self, obj) {
  $_mb_77(obj, self);
}
function $_mb_78(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = $_mb_48;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : $_mb_47;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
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
function $_mb_79(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : $_mb_51;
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
    size_hint$2 = _n > 0 ? _n : $_mb_52;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function $_mb_80(self) {
  return self.str.substring(self.start, self.end);
}
function $_mb_81(self) {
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
          return $_mb_73(c1, c2);
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function $_mb_39(self, str) {
  self.val = `${self.val}${$_mb_80(str)}`;
}
function $_mb_82(pattern) {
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
function $_mb_83(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = $_mb_82(pattern);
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
function $_mb_84(data, start, candidate_end, first, last_offset, last) {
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
function $_mb_85(data, start, candidate_end, first, last_offset, last) {
  return $_mb_84(data, start, candidate_end, first, last_offset, last);
}
function $_mb_86(left, left_start, right, right_start, length) {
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
function $_mb_87(target, pattern) {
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
      const found = $_mb_85(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if ($_mb_86(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return $_mb_83(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function $_mb_88(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = $_mb_4(target.str, target_start, target_start + (target.end - target.start | 0) | 0, $_mb_5(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return $_mb_87(target, pattern);
  }
}
function $_mb_89(data, start, end, code) {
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
function $_mb_90(data, start, end, code) {
  return (end - start | 0) <= 8 ? $_mb_89(data, start, end, code) : $_mb_4(data, start, end, $_mb_6(code));
}
function $_mb_91(target, start, end, code) {
  const target_start = target.start;
  const found = $_mb_90(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function $_mb_92(self, code) {
  const found = $_mb_91(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function $_mb_93(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return $_mb_53;
    }
    case 1: {
      return $_mb_92(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : $_mb_88(self, str);
    }
  }
}
function $_mb_94(self, f) {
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
function $_mb_95(self) {
  return String.fromCodePoint(self);
}
function $_mb_96(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return $_mb_94($_mb_81(self), (c) => {
      const _bind = $_mb_95(c);
      return new $_mb_0(_bind, 0, _bind.length);
    });
  }
  const remaining = new $_mb_7(self);
  return $_mb_79(() => {
    const _bind = remaining.val;
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _view = _Some;
      const _bind$2 = $_mb_93(_view, sep);
      if (_bind$2 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$2;
        const _end = _Some$2;
        remaining.val = $_mb_71(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return $_mb_71(_view, 0, _end);
      }
    }
  }, undefined);
}
function $_mb_97(self, sep) {
  return $_mb_96(new $_mb_0(self, 0, self.length), sep);
}
function $_mb_98(len) {
  return new $_mb_8(new Array(len), len);
}
function $_mb_99(self) {
  return self;
}
function $_mb_77(self, logger) {
  logger.method_table.method_0(logger.self, $_mb_9(self));
}
function $_mb_100(self, key) {
  return $_mb_11(self, key);
}
function $_mb_101(self, key) {
  return $_mb_11(self, key);
}
function $_mb_102(self, index) {
  return $_mb_11(self, index);
}
function $_mb_103(self, index) {
  return $_mb_11(self, index);
}
function $_mb_104(self, args) {
  return $_mb_13(self, args);
}
function $_mb_105(self, args) {
  return $_mb_13(self, args);
}
function $_mb_106(self, args) {
  return $_mb_13(self, args);
}
function $_mb_107(self, args) {
  return $_mb_13(self, args);
}
function $_mb_108(self, args) {
  return $_mb_13(self, args);
}
function $_mb_109(self, key, args) {
  return $_mb_14(self, key, args);
}
function $_mb_110(self, key, args) {
  return $_mb_14(self, key, args);
}
function $_mb_111(self, args) {
  return $_mb_15(self, args);
}
function $_mb_112(op, map_ok) {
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
function $_mb_113(op, map_ok$46$opt) {
  let map_ok;
  if (map_ok$46$opt === undefined) {
    map_ok = $_mb_99;
  } else {
    const _Some = map_ok$46$opt;
    map_ok = _Some;
  }
  return $_mb_112(op, map_ok);
}
function $_mb_114(self, key, value) {
  $_mb_12(self, key, value);
}
function $_mb_69() {
  return $_mb_17();
}
function $_mb_115(self) {
  const _Error_ = self;
  const _inner = _Error_._0;
  const cause = $_mb_32(_inner);
  return !$_mb_28(cause) ? new $_mb_35(cause) : $_mb_34;
}
function $_mb_75(self, logger) {
  logger.method_table.method_0(logger.self, "@js.Error: ");
  const _Error_ = self;
  const _inner = _Error_._0;
  $_mb_76(logger, _inner);
  const _bind = $_mb_115(self);
  if (_bind.$tag === 1) {
    const _Some = _bind;
    const _cause_inner = _Some._0;
    logger.method_table.method_0(logger.self, "\n  caused by:\n");
    $_mb_76(logger, _cause_inner);
    return;
  } else {
    return;
  }
}
function $_mb_116(target, key) {
  return $_mb_101(target, key);
}
function $_mb_117(v) {
  return !$_mb_27(v) && !$_mb_28(v);
}
function $_mb_62(target, name, args) {
  return $_mb_109(target, name, args);
}
function $_mb_63(name) {
  return $_mb_116($_mb_55, name);
}
function $_mb_118() {
  return $_mb_63("undefined");
}
function $_mb_119(target, key) {
  return $_mb_117(target) ? $_mb_116(target, key) : $_mb_118();
}
function $_mb_120(val, fallback) {
  return $_mb_30(val) ? val : fallback;
}
function $_mb_121(target, key) {
  return $_mb_120($_mb_119(target, key), "");
}
function $_mb_122(name, args) {
  return $_mb_111($_mb_63(name), args);
}
function $_mb_123(op) {
  return $_mb_113(op, undefined);
}
function $_mb_124(err) {
  _L: {
    if (err.$tag === 0) {
      const _Error_ = err;
      const _problem = _Error_._0;
      if ($_mb_117($_mb_119(_problem, "message"))) {
        return $_mb_121(_problem, "message");
      } else {
        break _L;
      }
    } else {
      break _L;
    }
  }
  return $_mb_43(err);
}
function $_mb_59(item) {
  return item;
}
function $_mb_125(item) {
  return item;
}
function $_mb_126(item) {
  return item;
}
function $_mb_67(fields) {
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
      $_mb_114(result, _key, _value);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function $_mb_127(item) {
  return $_mb_108($_mb_63("Boolean"), [item]);
}
function $_mb_128(item) {
  return $_mb_105($_mb_63("String"), [item]);
}
function $_mb_129(item) {
  return $_mb_110($_mb_63("Array"), "isArray", [item]);
}
function $_mb_130(item, limit) {
  if (!$_mb_129(item)) {
    return new $_mb_8([], 0);
  }
  const n = $_mb_100(item, "length");
  const _p$2 = n < limit ? n : limit;
  if (_p$2 <= 0) {
    return new $_mb_8([], 0);
  } else {
    const _p$3 = $_mb_98(_p$2);
    let _tmp = 0;
    while (true) {
      const _p$4 = _tmp;
      if (_p$4 < _p$2) {
        const _p$5 = $_mb_103(item, _p$4);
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
function $_mb_131(item) {
  return $_mb_107($_mb_63("Number"), [item]);
}
function $_mb_132(left, right) {
  if ($_mb_29(left) && $_mb_29(right)) {
    return $_mb_131(left) === $_mb_131(right);
  }
  return $_mb_110($_mb_63("Object"), "is", [left, right]);
}
function $_mb_133(value) {
  return $_mb_130($_mb_62($_mb_63("Array"), "from", [value]), 2147483647);
}
function $_mb_68(items) {
  return $_mb_59(items);
}
function $_mb_134(items) {
  return $_mb_62($_mb_63("Object"), "assign", items);
}
function $_mb_135(source, key) {
  return $_mb_117(source) ? $_mb_101(source, $_mb_128(key)) : $_mb_118();
}
function $_mb_136(item, other) {
  return $_mb_127(item) ? item : other();
}
function $_mb_137(item, next) {
  return $_mb_127(item) ? next() : item;
}
function $_mb_64(callable, args) {
  return $_mb_104(callable, args);
}
function $_mb_138(value) {
  return $_mb_30(value) ? "string" : $_mb_26(value) ? "boolean" : $_mb_29(value) ? "number" : $_mb_28(value) ? "undefined" : $_mb_31(value) ? "symbol" : !$_mb_27(value) && $_mb_117($_mb_119(value, "call")) ? "function" : "object";
}
function $_mb_139(err) {
  return $_mb_67(new $_mb_1([{ _0: "message", _1: $_mb_59($_mb_124(err)) }], 1));
}
function $_mb_60(text) {
  let _try_err;
  _L: {
    const _bind = $_mb_123(() => {
      const value = $_mb_62($_mb_63("JSON"), "parse", [text]);
      const strings = $_mb_68([$_mb_116(value, "example_input"), $_mb_116(value, "baseline_output"), $_mb_116(value, "corrected_output")]);
      const required = $_mb_116(value, "required_text");
      if ($_mb_127($_mb_136($_mb_136($_mb_136($_mb_136($_mb_126(!$_mb_132($_mb_116(value, "contract_version"), $_mb_59("moonbook.outcome-lesson-rehearsal.v1"))), () => $_mb_62(strings, "some", [$_mb_59((s) => $_mb_136($_mb_126(!$_mb_132($_mb_59($_mb_138(s)), $_mb_59("string"))), () => $_mb_126(!$_mb_127($_mb_62(s, "trim", [])))))])), () => $_mb_126(!$_mb_127($_mb_62($_mb_63("Array"), "isArray", [required])))), () => $_mb_126($_mb_131($_mb_116(required, "length")) < 1)), () => $_mb_126($_mb_131($_mb_116(required, "length")) > 20)))) {
        $panic("Rehearsal needs one example, two supplied outputs, and 1 to 20 literal checks");
      }
      if ($_mb_127($_mb_62(strings, "some", [$_mb_59((s) => $_mb_126($_mb_131($_mb_116(s, "length")) > 16384))]))) {
        $panic("Rehearsal text exceeds 16384 characters; no content was truncated");
      }
      if ($_mb_127($_mb_136($_mb_62(required, "some", [$_mb_59((s) => $_mb_136($_mb_136($_mb_126(!$_mb_132($_mb_59($_mb_138(s)), $_mb_59("string"))), () => $_mb_126(!$_mb_127($_mb_62(s, "trim", [])))), () => $_mb_126($_mb_131($_mb_116(s, "length")) > 512)))]), () => $_mb_126(!$_mb_132($_mb_116($_mb_122("Set", [required]), "size"), $_mb_116(required, "length")))))) {
        $panic("Literal checks must be non-blank, unique, and at most 512 characters");
      }
      const checks = $_mb_62(required, "map", [$_mb_59((text$2) => $_mb_67(new $_mb_1([{ _0: "text", _1: text$2 }, { _0: "baseline_passed", _1: $_mb_62($_mb_116(value, "baseline_output"), "includes", [text$2]) }, { _0: "corrected_passed", _1: $_mb_62($_mb_116(value, "corrected_output"), "includes", [text$2]) }], 3)))]);
      const before = $_mb_116($_mb_62(checks, "filter", [$_mb_59((c) => $_mb_116(c, "baseline_passed"))]), "length");
      const after = $_mb_116($_mb_62(checks, "filter", [$_mb_59((c) => $_mb_116(c, "corrected_passed"))]), "length");
      return $_mb_62($_mb_63("JSON"), "stringify", [$_mb_67(new $_mb_1([{ _0: "contract_version", _1: $_mb_59("moonbook.outcome-lesson-rehearsal-result.v1") }, { _0: "evaluation_kind", _1: $_mb_59("operator_supplied_literal_rehearsal") }, { _0: "checks", _1: checks }, { _0: "baseline_passed", _1: before }, { _0: "corrected_passed", _1: after }, { _0: "total", _1: $_mb_116(checks, "length") }, { _0: "improved", _1: $_mb_137($_mb_126($_mb_132(after, $_mb_116(checks, "length"))), () => $_mb_126($_mb_131(before) < $_mb_131(after))) }, { _0: "model_executed", _1: $_mb_126(false) }, { _0: "activation_authorized", _1: $_mb_126(false) }], 9))]);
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
  const error = $_mb_139(_try_err);
  return $_mb_62($_mb_63("JSON"), "stringify", [$_mb_67(new $_mb_1([{ _0: "error", _1: $_mb_64($_mb_63("String"), [$_mb_136($_mb_116(error, "message"), () => error)]) }], 1))]);
}
function $_mb_140(_tmp) {
  return createRequire$544(_tmp);
}
function $_mb_141(item, path) {
  let node = item;
  const _it = $_mb_97(path, $_mb_54);
  while (true) {
    const _bind = $_mb_78(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _key = _Some;
      node = $_mb_116(node, $_mb_80(_key));
      continue;
    }
  }
  return node;
}
function $_mb_57(path) {
  const load = $_mb_140($_mb_102($_mb_141($_mb_63("process"), "argv"), 1));
  return $_mb_106(load, [path]);
}
function $_mb_142() {
  const value = $_mb_64($_mb_66, []);
  const before = $_mb_62($_mb_63("JSON"), "stringify", [value]);
  const result = $_mb_64($_mb_61, [value]);
  $_mb_62($_mb_65, "deepEqual", [result, $_mb_67(new $_mb_1([{ _0: "contract_version", _1: $_mb_59("moonbook.outcome-lesson-rehearsal-result.v1") }, { _0: "evaluation_kind", _1: $_mb_59("operator_supplied_literal_rehearsal") }, { _0: "checks", _1: $_mb_68([$_mb_67(new $_mb_1([{ _0: "text", _1: $_mb_59("Source:") }, { _0: "baseline_passed", _1: $_mb_126(true) }, { _0: "corrected_passed", _1: $_mb_126(true) }], 3)), $_mb_67(new $_mb_1([{ _0: "text", _1: $_mb_59("Contradiction:") }, { _0: "baseline_passed", _1: $_mb_126(false) }, { _0: "corrected_passed", _1: $_mb_126(true) }], 3)), $_mb_67(new $_mb_1([{ _0: "text", _1: $_mb_59("Customer acceptance: not asserted.") }, { _0: "baseline_passed", _1: $_mb_126(false) }, { _0: "corrected_passed", _1: $_mb_126(true) }], 3))]) }, { _0: "baseline_passed", _1: $_mb_125(1) }, { _0: "corrected_passed", _1: $_mb_125(3) }, { _0: "total", _1: $_mb_125(3) }, { _0: "improved", _1: $_mb_126(true) }, { _0: "model_executed", _1: $_mb_126(false) }, { _0: "activation_authorized", _1: $_mb_126(false) }], 9))]);
  $_mb_62($_mb_65, "equal", [$_mb_62($_mb_63("JSON"), "stringify", [value]), before]);
  $_mb_62($_mb_65, "deepEqual", [$_mb_64($_mb_61, [value]), result]);
  return $_mb_118();
}
function $_mb_143() {
  const value = $_mb_64($_mb_66, []);
  $_mb_62($_mb_65, "equal", [$_mb_119($_mb_64($_mb_61, [$_mb_134([$_mb_67(new $_mb_1([], 0)), value, $_mb_67(new $_mb_1([{ _0: "corrected_output", _1: $_mb_119(value, "baseline_output") }], 1))])]), "improved"), $_mb_126(false)]);
  $_mb_62($_mb_65, "equal", [$_mb_119($_mb_64($_mb_61, [$_mb_134([$_mb_67(new $_mb_1([], 0)), value, $_mb_67(new $_mb_1([{ _0: "baseline_output", _1: $_mb_119(value, "corrected_output") }], 1))])]), "improved"), $_mb_126(false)]);
  return $_mb_118();
}
function $_mb_144() {
  const value = $_mb_64($_mb_66, []);
  const partial = $_mb_64($_mb_61, [$_mb_134([$_mb_67(new $_mb_1([], 0)), value, $_mb_67(new $_mb_1([{ _0: "corrected_output", _1: $_mb_59("Source: retained. Contradiction: found.") }], 1))])]);
  $_mb_62($_mb_65, "equal", [$_mb_119(partial, "corrected_passed"), $_mb_125(2)]);
  $_mb_62($_mb_65, "equal", [$_mb_119(partial, "improved"), $_mb_126(false)]);
  const regression = $_mb_64($_mb_61, [$_mb_134([$_mb_67(new $_mb_1([], 0)), value, $_mb_67(new $_mb_1([{ _0: "corrected_output", _1: $_mb_59("Contradiction: found. Customer acceptance: not asserted.") }], 1))])]);
  $_mb_62($_mb_65, "equal", [$_mb_119($_mb_135($_mb_119(regression, "checks"), $_mb_125(0)), "corrected_passed"), $_mb_126(false)]);
  $_mb_62($_mb_65, "equal", [$_mb_119(regression, "improved"), $_mb_126(false)]);
  return $_mb_118();
}
function $_mb_145() {
  const value = $_mb_134([$_mb_67(new $_mb_1([], 0)), $_mb_64($_mb_66, []), $_mb_67(new $_mb_1([{ _0: "required_text", _1: $_mb_68([$_mb_59("東京 😀"), $_mb_59("<script>throw Error(\"no\")</script>")]) }, { _0: "baseline_output", _1: $_mb_59("東京") }, { _0: "corrected_output", _1: $_mb_59("東京 😀 <script>throw Error(\"no\")</script>") }], 3))]);
  $_mb_62($_mb_65, "equal", [$_mb_119($_mb_64($_mb_61, [value]), "improved"), $_mb_126(true)]);
  $_mb_62($_mb_65, "equal", [$_mb_119($_mb_64($_mb_61, [$_mb_134([$_mb_67(new $_mb_1([], 0)), $_mb_64($_mb_66, []), $_mb_67(new $_mb_1([{ _0: "corrected_output", _1: $_mb_62($_mb_119($_mb_64($_mb_66, []), "corrected_output"), "toLowerCase", []) }], 1))])]), "improved"), $_mb_126(false)]);
  return $_mb_118();
}
function $_mb_146() {
  const _bind = $_mb_133($_mb_68([$_mb_59("example_input"), $_mb_59("baseline_output"), $_mb_59("corrected_output")]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const field = _bind$3[_];
      const _bind$4 = $_mb_133($_mb_68([$_mb_59(""), $_mb_59("  \n"), $_mb_70, $_mb_125(4)]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$5) {
          const value = _bind$6[_$2];
          $_mb_62($_mb_65, "match", [$_mb_119($_mb_64($_mb_61, [$_mb_134([$_mb_67(new $_mb_1([], 0)), $_mb_64($_mb_66, []), $_mb_67(new $_mb_1([{ _0: $_mb_128(field), _1: value }], 1))])]), "error"), $_mb_122("RegExp", [$_mb_59("needs one example"), $_mb_59("")])]);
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
  $_mb_62($_mb_65, "equal", [$_mb_59($_mb_138($_mb_119($_mb_62($_mb_63("JSON"), "parse", [$_mb_64($_mb_58, [$_mb_59("{")])]), "error"))), $_mb_59("string")]);
  $_mb_62($_mb_65, "equal", [$_mb_59($_mb_138($_mb_119($_mb_62($_mb_63("JSON"), "parse", [$_mb_64($_mb_58, [$_mb_59("null")])]), "error"))), $_mb_59("string")]);
  return $_mb_118();
}
function $_mb_147() {
  const _bind = $_mb_133($_mb_68([$_mb_68([]), $_mb_62($_mb_64($_mb_63("Array"), [$_mb_125(21)]), "fill", [$_mb_59("x")])]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const checks = _bind$3[_];
      $_mb_62($_mb_65, "match", [$_mb_119($_mb_64($_mb_61, [$_mb_134([$_mb_67(new $_mb_1([], 0)), $_mb_64($_mb_66, []), $_mb_67(new $_mb_1([{ _0: "required_text", _1: checks }], 1))])]), "error"), $_mb_122("RegExp", [$_mb_59("1 to 20"), $_mb_59("")])]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = $_mb_133($_mb_68([$_mb_68([$_mb_59("Source:"), $_mb_59("Source:")]), $_mb_68([$_mb_59(" ")]), $_mb_68([$_mb_62($_mb_59("x"), "repeat", [$_mb_125(513)])]), $_mb_68([$_mb_126(false)])]));
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const checks = _bind$6[_];
      $_mb_62($_mb_65, "match", [$_mb_119($_mb_64($_mb_61, [$_mb_134([$_mb_67(new $_mb_1([], 0)), $_mb_64($_mb_66, []), $_mb_67(new $_mb_1([{ _0: "required_text", _1: checks }], 1))])]), "error"), $_mb_122("RegExp", [$_mb_59("non-blank, unique"), $_mb_59("")])]);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_118();
}
function $_mb_148() {
  const value = $_mb_134([$_mb_67(new $_mb_1([], 0)), $_mb_64($_mb_66, []), $_mb_67(new $_mb_1([{ _0: "corrected_output", _1: $_mb_62($_mb_59("x"), "repeat", [$_mb_125(16384)]) }, { _0: "required_text", _1: $_mb_68([$_mb_59("x")]) }], 2))]);
  $_mb_62($_mb_65, "equal", [$_mb_119($_mb_64($_mb_61, [value]), "improved"), $_mb_126(true)]);
  const _bind = $_mb_133($_mb_68([$_mb_59("example_input"), $_mb_59("baseline_output"), $_mb_59("corrected_output")]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const field = _bind$3[_];
      $_mb_62($_mb_65, "match", [$_mb_119($_mb_64($_mb_61, [$_mb_134([$_mb_67(new $_mb_1([], 0)), value, $_mb_67(new $_mb_1([{ _0: $_mb_128(field), _1: $_mb_62($_mb_59("x"), "repeat", [$_mb_125(16385)]) }], 1))])]), "error"), $_mb_122("RegExp", [$_mb_59("exceeds 16384"), $_mb_59("")])]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_118();
}
function $_mb_149() {
  const value = $_mb_64($_mb_66, []);
  const result = $_mb_64($_mb_61, [$_mb_134([$_mb_67(new $_mb_1([], 0)), value, $_mb_67(new $_mb_1([{ _0: "corrected_output", _1: $_mb_119(value, "baseline_output") }, { _0: "improved", _1: $_mb_126(true) }, { _0: "model_executed", _1: $_mb_126(true) }, { _0: "activation_authorized", _1: $_mb_126(true) }], 4))])]);
  $_mb_62($_mb_65, "equal", [$_mb_119(result, "improved"), $_mb_126(false)]);
  $_mb_62($_mb_65, "equal", [$_mb_119(result, "model_executed"), $_mb_126(false)]);
  $_mb_62($_mb_65, "equal", [$_mb_119(result, "activation_authorized"), $_mb_126(false)]);
  return $_mb_118();
}
function $_mb_150() {
  const value = $_mb_64($_mb_66, []);
  $_mb_62($_mb_65, "equal", [$_mb_119($_mb_64($_mb_61, [value]), "improved"), $_mb_126(true)]);
  $_mb_62($_mb_65, "equal", [$_mb_119($_mb_64($_mb_61, [$_mb_134([$_mb_67(new $_mb_1([], 0)), value, $_mb_67(new $_mb_1([{ _0: "corrected_output", _1: $_mb_59("Changed after rehearsal.") }], 1))])]), "improved"), $_mb_126(false)]);
  $_mb_62($_mb_65, "equal", [$_mb_119($_mb_64($_mb_61, [value]), "improved"), $_mb_126(true)]);
  return $_mb_118();
}
(() => {
  $_mb_64($_mb_56, [$_mb_59("one fixed example reports the exact check delta and no model or activation"), $_mb_59($_mb_142)]);
  $_mb_64($_mb_56, [$_mb_59("same outputs or an already passing baseline never count as improvement"), $_mb_59($_mb_143)]);
  $_mb_64($_mb_56, [$_mb_59("partial improvement and a regression both keep the save gate closed"), $_mb_59($_mb_144)]);
  $_mb_64($_mb_56, [$_mb_59("case-sensitive exact Unicode fragments remain data"), $_mb_59($_mb_145)]);
  $_mb_64($_mb_56, [$_mb_59("missing text and malformed JSON are repairable errors"), $_mb_59($_mb_146)]);
  $_mb_64($_mb_56, [$_mb_59("empty duplicate blank and excessive check lists are rejected without truncation"), $_mb_59($_mb_147)]);
  $_mb_64($_mb_56, [$_mb_59("exact output limit is accepted while over-limit text is rejected"), $_mb_59($_mb_148)]);
  $_mb_64($_mb_56, [$_mb_59("a supplied pass claim cannot replace recomputed results"), $_mb_59($_mb_149)]);
  $_mb_64($_mb_56, [$_mb_59("changed output is evaluated independently instead of reusing an old pass"), $_mb_59($_mb_150)]);
})();
