// Generated from ui/rabbita-book/browser/lesson_repair_tests by moon run build-browser.mbtx (ui/rabbita-book)
import { createRequire as createRequire$575 } from "node:module";
function $_mb_0(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function $_mb_1(param0) {
  this.val = param0;
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function $_mb_2(param0, param1) {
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
var $_mb_3 = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var $_mb_4 = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var $_mb_5 = (c) => String.fromCharCode(c);
function $_mb_6(param0) {
  this.val = param0;
}
function $_mb_7(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var $_mb_8 = (self) => self.toString();
var $_mb_9 = () => globalThis;
var $_mb_10 = (obj, key) => obj[key];
var $_mb_11 = (obj, key, value) => { obj[key] = value };
var $_mb_12 = (self, args) => self(...args);
var $_mb_13 = (self, key, args) => self[key](...args);
var $_mb_14 = (self, args) => new self(...args);
var $_mb_15 = () => new Object();
var $_mb_16 = () => null;
var $_mb_17 = (op, on_ok, on_error) => { try { on_ok(op()); } catch (e) { on_error(e); } };
var $_mb_18 = () => undefined;
function $_mb_19(param0) {
  this.val = param0;
}
function $_mb_20(param0) {
  this._0 = param0;
}
$_mb_20.prototype.$tag = 0;
function $_mb_21(param0) {
  this._0 = param0;
}
$_mb_21.prototype.$tag = 1;
function $_mb_22(param0) {
  this._0 = param0;
}
$_mb_22.prototype.$tag = 0;
function $_mb_23(param0) {
  this._0 = param0;
}
$_mb_23.prototype.$tag = 0;
function $_mb_24(param0) {
  this._0 = param0;
}
$_mb_24.prototype.$tag = 1;
var $_mb_25 = (value) => Object.is(typeof value, 'boolean');
var $_mb_26 = (n) => Object.is(n, null);
var $_mb_27 = (n) => Object.is(n, undefined);
var $_mb_28 = (n) => Object.is(typeof n, "number");
var $_mb_29 = (n) => Object.is(typeof n, "string");
var $_mb_30 = (n) => Object.is(typeof n, "symbol");
var $_mb_31 = (self) => self.cause;
function $_mb_32() {}
$_mb_32.prototype.$tag = 0;
var $_mb_33 = new $_mb_32();
function $_mb_34(param0) {
  this._0 = param0;
}
$_mb_34.prototype.$tag = 1;
function $_mb_35(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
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
var $_mb_56 = $_mb_9();
var $_mb_57 = $_mb_58("node:test");
const _p = $_mb_59();
var $_mb_60 = _p;
var $_mb_61 = $_mb_62($_mb_63);
var $_mb_64 = $_mb_62((x) => $_mb_65($_mb_66("JSON"), "parse", [$_mb_67($_mb_61, [$_mb_65($_mb_66("JSON"), "stringify", [x])])]));
var $_mb_68 = $_mb_58("node:assert/strict");
function $_mb_69(self, start, end) {
  return new $_mb_0(self.str, self.start + start | 0, self.start + end | 0);
}
function $_mb_70(capacity) {
  return capacity >= 0 ? new $_mb_1("") : $panic("capacity must be non-negative");
}
function $_mb_41(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function $_mb_38(self, str) {
  self.val = `${self.val}${str}`;
}
function $_mb_71(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function $_mb_42(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_37 });
}
function $_mb_43(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_37 });
}
function $_mb_72(self, start, end) {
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
  $_mb_40(self, $_mb_72(value, start, start + len | 0));
}
function $_mb_47(self) {
  const logger = $_mb_70(8);
  $_mb_73(self, { self: logger, method_table: $_mb_37 });
  return logger.val;
}
function $_mb_74(self, obj) {
  $_mb_75(obj, self);
}
function $_mb_76(self) {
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
function $_mb_77(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : $_mb_52;
  }
  return new $_mb_2(f, size_hint$2);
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
function $_mb_78(self) {
  return self.str.substring(self.start, self.end);
}
function $_mb_79(self) {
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
          return $_mb_71(c1, c2);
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
  self.val = `${self.val}${$_mb_78(str)}`;
}
function $_mb_80(pattern) {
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
function $_mb_81(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = $_mb_80(pattern);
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
function $_mb_82(data, start, candidate_end, first, last_offset, last) {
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
function $_mb_83(data, start, candidate_end, first, last_offset, last) {
  return $_mb_82(data, start, candidate_end, first, last_offset, last);
}
function $_mb_84(left, left_start, right, right_start, length) {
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
function $_mb_85(target, pattern) {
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
      const found = $_mb_83(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if ($_mb_84(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return $_mb_81(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function $_mb_86(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = $_mb_3(target.str, target_start, target_start + (target.end - target.start | 0) | 0, $_mb_4(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return $_mb_85(target, pattern);
  }
}
function $_mb_87(data, start, end, code) {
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
function $_mb_88(data, start, end, code) {
  return (end - start | 0) <= 8 ? $_mb_87(data, start, end, code) : $_mb_3(data, start, end, $_mb_5(code));
}
function $_mb_89(target, start, end, code) {
  const target_start = target.start;
  const found = $_mb_88(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function $_mb_90(self, code) {
  const found = $_mb_89(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function $_mb_91(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return $_mb_54;
    }
    case 1: {
      return $_mb_90(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : $_mb_86(self, str);
    }
  }
}
function $_mb_92(self, f) {
  return new $_mb_2(() => {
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
function $_mb_93(self) {
  return String.fromCodePoint(self);
}
function $_mb_94(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return $_mb_92($_mb_79(self), (c) => {
      const _bind = $_mb_93(c);
      return new $_mb_0(_bind, 0, _bind.length);
    });
  }
  const remaining = new $_mb_6(self);
  return $_mb_77(() => {
    const _bind = remaining.val;
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _view = _Some;
      const _bind$2 = $_mb_91(_view, sep);
      if (_bind$2 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$2;
        const _end = _Some$2;
        remaining.val = $_mb_69(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return $_mb_69(_view, 0, _end);
      }
    }
  }, undefined);
}
function $_mb_95(self, sep) {
  return $_mb_94(new $_mb_0(self, 0, self.length), sep);
}
function $_mb_96(len) {
  return new $_mb_7(new Array(len), len);
}
function $_mb_97(self) {
  return self;
}
function $_mb_75(self, logger) {
  logger.method_table.method_0(logger.self, $_mb_8(self));
}
function $_mb_98(self, key) {
  return $_mb_10(self, key);
}
function $_mb_99(self, key) {
  return $_mb_10(self, key);
}
function $_mb_100(self, index) {
  return $_mb_10(self, index);
}
function $_mb_101(self, index) {
  return $_mb_10(self, index);
}
function $_mb_102(self, key, value) {
  $_mb_11(self, key, value);
}
function $_mb_103(self, args) {
  return $_mb_12(self, args);
}
function $_mb_104(self, args) {
  return $_mb_12(self, args);
}
function $_mb_105(self, args) {
  return $_mb_12(self, args);
}
function $_mb_106(self, args) {
  return $_mb_12(self, args);
}
function $_mb_107(self, args) {
  return $_mb_12(self, args);
}
function $_mb_108(self, key, args) {
  return $_mb_13(self, key, args);
}
function $_mb_109(self, key, args) {
  return $_mb_13(self, key, args);
}
function $_mb_110(self, args) {
  return $_mb_14(self, args);
}
function $_mb_111(op, map_ok) {
  const res = new $_mb_19(new $_mb_21($_mb_18()));
  $_mb_17(op, (v) => {
    res.val = new $_mb_21(v);
  }, (e) => {
    res.val = new $_mb_20(new $_mb_22(e));
  });
  const _bind = res.val;
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    const _v = _Ok._0;
    return new $_mb_24(map_ok(_v));
  } else {
    const _Err = _bind;
    const _e = _Err._0;
    return new $_mb_23(_e);
  }
}
function $_mb_112(op, map_ok$46$opt) {
  let map_ok;
  if (map_ok$46$opt === undefined) {
    map_ok = $_mb_97;
  } else {
    const _Some = map_ok$46$opt;
    map_ok = _Some;
  }
  return $_mb_111(op, map_ok);
}
function $_mb_113(self, key, value) {
  $_mb_11(self, key, value);
}
function $_mb_59() {
  return $_mb_16();
}
function $_mb_114(self) {
  const _Error_ = self;
  const _inner = _Error_._0;
  const cause = $_mb_31(_inner);
  return !$_mb_27(cause) ? new $_mb_34(cause) : $_mb_33;
}
function $_mb_73(self, logger) {
  logger.method_table.method_0(logger.self, "@js.Error: ");
  const _Error_ = self;
  const _inner = _Error_._0;
  $_mb_74(logger, _inner);
  const _bind = $_mb_114(self);
  if (_bind.$tag === 1) {
    const _Some = _bind;
    const _cause_inner = _Some._0;
    logger.method_table.method_0(logger.self, "\n  caused by:\n");
    $_mb_74(logger, _cause_inner);
    return;
  } else {
    return;
  }
}
function $_mb_115(target, key) {
  return $_mb_99(target, key);
}
function $_mb_116(v) {
  return !$_mb_26(v) && !$_mb_27(v);
}
function $_mb_65(target, name, args) {
  return $_mb_108(target, name, args);
}
function $_mb_66(name) {
  return $_mb_115($_mb_56, name);
}
function $_mb_117() {
  return $_mb_66("undefined");
}
function $_mb_118(target, key) {
  return $_mb_116(target) ? $_mb_115(target, key) : $_mb_117();
}
function $_mb_119(val, fallback) {
  return $_mb_29(val) ? val : fallback;
}
function $_mb_120(target, key) {
  return $_mb_119($_mb_118(target, key), "");
}
function $_mb_121(name, args) {
  return $_mb_110($_mb_66(name), args);
}
function $_mb_122(op) {
  return $_mb_112(op, undefined);
}
function $_mb_123(err) {
  _L: {
    if (err.$tag === 0) {
      const _Error_ = err;
      const _problem = _Error_._0;
      if ($_mb_116($_mb_118(_problem, "message"))) {
        return $_mb_120(_problem, "message");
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
function $_mb_124(item) {
  return item;
}
function $_mb_125(item) {
  return item;
}
function $_mb_126(item) {
  return item;
}
function $_mb_127(item) {
  return item;
}
function $_mb_128(fields) {
  const result = $_mb_15();
  const _bind = fields.len;
  const _bind$2 = fields.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const _foreach_element = _bind$2[_];
      const _key = _foreach_element._0;
      const _value = _foreach_element._1;
      $_mb_113(result, _key, _value);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function $_mb_129(item) {
  return $_mb_107($_mb_66("Boolean"), [item]);
}
function $_mb_130(item) {
  return $_mb_105($_mb_66("String"), [item]);
}
function $_mb_131(item) {
  return $_mb_109($_mb_66("Array"), "isArray", [item]);
}
function $_mb_132(item, limit) {
  if (!$_mb_131(item)) {
    return new $_mb_7([], 0);
  }
  const n = $_mb_98(item, "length");
  const _p$2 = n < limit ? n : limit;
  if (_p$2 <= 0) {
    return new $_mb_7([], 0);
  } else {
    const _p$3 = $_mb_96(_p$2);
    let _tmp = 0;
    while (true) {
      const _p$4 = _tmp;
      if (_p$4 < _p$2) {
        const _p$5 = $_mb_101(item, _p$4);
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
function $_mb_133(item) {
  return $_mb_106($_mb_66("Number"), [item]);
}
function $_mb_134(left, right) {
  if ($_mb_28(left) && $_mb_28(right)) {
    return $_mb_133(left) === $_mb_133(right);
  }
  return $_mb_109($_mb_66("Object"), "is", [left, right]);
}
function $_mb_135(left, right) {
  return $_mb_29(left) || $_mb_29(right) ? $_mb_62(`${$_mb_130(left)}${$_mb_130(right)}`) : $_mb_125($_mb_133(left) + $_mb_133(right));
}
function $_mb_136(value) {
  return $_mb_132($_mb_65($_mb_66("Array"), "from", [value]), 2147483647);
}
function $_mb_137(items) {
  return $_mb_62(items);
}
function $_mb_138(items) {
  return $_mb_65($_mb_137(items), "flat", []);
}
function $_mb_139(source, key) {
  return $_mb_116(source) ? $_mb_99(source, $_mb_130(key)) : $_mb_117();
}
function $_mb_140(target, key, value) {
  $_mb_102(target, key, value);
  return value;
}
function $_mb_141(item, other) {
  return $_mb_129(item) ? item : other();
}
function $_mb_142(item, next) {
  return $_mb_129(item) ? next() : item;
}
function $_mb_67(callable, args) {
  return $_mb_103(callable, args);
}
function $_mb_143(value) {
  return $_mb_29(value) ? "string" : $_mb_25(value) ? "boolean" : $_mb_28(value) ? "number" : $_mb_27(value) ? "undefined" : $_mb_30(value) ? "symbol" : !$_mb_26(value) && $_mb_116($_mb_118(value, "call")) ? "function" : "object";
}
function $_mb_144(err) {
  return $_mb_128(new $_mb_35([{ _0: "message", _1: $_mb_62($_mb_123(err)) }], 1));
}
function $_mb_63(text) {
  let _try_err;
  _L: {
    const _bind = $_mb_122(() => {
      const x = $_mb_65($_mb_66("JSON"), "parse", [text]);
      const d = $_mb_115(x, "draft");
      const c = $_mb_115(x, "context");
      const canonical = new $_mb_36($_mb_117());
      canonical.val = $_mb_62((v_value) => $_mb_65($_mb_66("JSON"), "stringify", [$_mb_129($_mb_142(v_value, () => $_mb_126($_mb_134($_mb_62($_mb_143(v_value)), $_mb_62("object"))))) ? ($_mb_129($_mb_65($_mb_66("Array"), "isArray", [v_value])) ? $_mb_65(v_value, "map", [$_mb_62((z) => $_mb_65($_mb_66("JSON"), "parse", [$_mb_67(canonical.val, [z])]))]) : $_mb_65($_mb_66("Object"), "fromEntries", [$_mb_65($_mb_65($_mb_65($_mb_66("Object"), "keys", [v_value]), "sort", []), "map", [$_mb_62((k) => $_mb_137([k, $_mb_65($_mb_66("JSON"), "parse", [$_mb_67(canonical.val, [$_mb_139(v_value, k)])])]))])])) : v_value]));
      const str = $_mb_62((v_value) => $_mb_142($_mb_126($_mb_134($_mb_62($_mb_143(v_value)), $_mb_62("string"))), () => $_mb_126(!!$_mb_129($_mb_65(v_value, "trim", [])))));
      const reference_for = $_mb_62((v_value) => $_mb_142(v_value, () => $_mb_65($_mb_137([$_mb_62("record_id"), $_mb_62("record_version"), $_mb_62("record_digest")]), "every", [$_mb_62((k) => $_mb_67(str, [$_mb_139(v_value, k)]))])));
      if ($_mb_129($_mb_141($_mb_141($_mb_141($_mb_126(!$_mb_129(d)), () => $_mb_126(!$_mb_129(c))), () => $_mb_126(!$_mb_129($_mb_115(c, "eligible")))), () => $_mb_126(!$_mb_134($_mb_67(canonical.val, [$_mb_115(d, "binding")]), $_mb_67(canonical.val, [$_mb_115(c, "binding")])))))) {
        $panic("The reviewed lesson or history changed. Start a fresh failure case; original guidance is untouched.");
      }
      const f = $_mb_115(d, "fields");
      const lesson = $_mb_115(c, "lesson");
      const _bind$2 = $_mb_136($_mb_137([$_mb_62("task-id"), $_mb_62("task-version"), $_mb_62("task-digest"), $_mb_62("observation"), $_mb_62("evidence"), $_mb_62("conditions"), $_mb_62("exclude-key"), $_mb_62("exclude-value"), $_mb_62("version")]));
      const _bind$3 = _bind$2.len;
      const _bind$4 = _bind$2.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$3) {
          const k = _bind$4[_];
          if (!$_mb_129($_mb_67(str, [$_mb_139(f, k)]))) {
            $panic("Complete the exact later task, evidence, observation, conditions, exclusion and new version.");
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if ($_mb_129($_mb_65($_mb_65($_mb_66("Object"), "values", [f]), "some", [$_mb_62((v_value) => $_mb_141($_mb_126(!$_mb_134($_mb_62($_mb_143(v_value)), $_mb_62("string"))), () => $_mb_126($_mb_133($_mb_115(v_value, "length")) > 8192)))]))) {
        $panic("Each failure-case field is limited to 8192 characters; nothing was truncated.");
      }
      const conditions = $_mb_65($_mb_65($_mb_65($_mb_115(f, "conditions"), "split", [$_mb_62("\n")]), "filter", [$_mb_62((v_value) => $_mb_65(v_value, "trim", []))]), "map", [$_mb_62((line) => {
        const i = $_mb_65(line, "indexOf", [$_mb_62("=")]);
        if ($_mb_133(i) < 1) {
          $panic("Use one key=value per task condition.");
        }
        return $_mb_128(new $_mb_35([{ _0: "key", _1: $_mb_65($_mb_65(line, "slice", [$_mb_124(0), i]), "trim", []) }, { _0: "value", _1: $_mb_65($_mb_65(line, "slice", [$_mb_135(i, $_mb_124(1))]), "trim", []) }], 2));
      })]);
      const valid = $_mb_62((q) => $_mb_142($_mb_142($_mb_142($_mb_142(q, () => $_mb_67(str, [$_mb_115(q, "key")])), () => $_mb_67(str, [$_mb_115(q, "value")])), () => $_mb_126(!$_mb_129($_mb_65($_mb_121("RegExp", [$_mb_62("[=\\r\\n]"), $_mb_62("")]), "test", [$_mb_115(q, "key")])))), () => $_mb_126(!$_mb_129($_mb_65($_mb_121("RegExp", [$_mb_62("[\\r\\n]"), $_mb_62("")]), "test", [$_mb_115(q, "value")])))));
      if ($_mb_129($_mb_141($_mb_141($_mb_126($_mb_133($_mb_115(conditions, "length")) > 40), () => $_mb_126(!$_mb_129($_mb_65(conditions, "every", [valid])))), () => $_mb_126(!$_mb_134($_mb_115($_mb_121("Set", [$_mb_65(conditions, "map", [$_mb_62((q) => $_mb_115(q, "key"))])]), "size"), $_mb_115(conditions, "length")))))) {
        $panic("Use at most 40 unique, nonblank task conditions.");
      }
      if ($_mb_129($_mb_141($_mb_141($_mb_141($_mb_141($_mb_126(!$_mb_129($_mb_65($_mb_66("Array"), "isArray", [$_mb_115(lesson, "applicability")]))), () => $_mb_126(!$_mb_129($_mb_115($_mb_115(lesson, "applicability"), "length")))), () => $_mb_126(!$_mb_129($_mb_65($_mb_115(lesson, "applicability"), "every", [valid])))), () => $_mb_126(!$_mb_129($_mb_65($_mb_66("Array"), "isArray", [$_mb_115(lesson, "invalidation")])))), () => $_mb_126(!$_mb_129($_mb_65($_mb_115(lesson, "invalidation"), "every", [valid])))))) {
        $panic("The original lesson scope cannot be safely edited in this form.");
      }
      const matches = $_mb_62((q) => $_mb_65(conditions, "some", [$_mb_62((v_value) => $_mb_142($_mb_126($_mb_134($_mb_115(v_value, "key"), $_mb_115(q, "key"))), () => $_mb_126($_mb_134($_mb_115(v_value, "value"), $_mb_115(q, "value")))))]));
      if (!$_mb_129($_mb_65($_mb_115(lesson, "applicability"), "every", [matches]))) {
        $panic("This case does not meet the original lesson scope. Record it separately rather than repairing this lesson.");
      }
      if ($_mb_129($_mb_65($_mb_115(lesson, "invalidation"), "some", [matches]))) {
        $panic("The original lesson already excludes this case. No narrowing is needed.");
      }
      const exclusion = $_mb_128(new $_mb_35([{ _0: "key", _1: $_mb_65($_mb_139(f, $_mb_62("exclude-key")), "trim", []) }, { _0: "value", _1: $_mb_65($_mb_139(f, $_mb_62("exclude-value")), "trim", []) }], 2));
      if ($_mb_129($_mb_141($_mb_126(!$_mb_129($_mb_67(valid, [exclusion]))), () => $_mb_126(!$_mb_129($_mb_67(matches, [exclusion])))))) {
        $panic("Choose an exclusion condition actually present in this later task.");
      }
      if ($_mb_129($_mb_65($_mb_115(lesson, "applicability"), "some", [$_mb_62((q) => $_mb_142($_mb_126($_mb_134($_mb_115(q, "key"), $_mb_115(exclusion, "key"))), () => $_mb_126($_mb_134($_mb_115(q, "value"), $_mb_115(exclusion, "value")))))]))) {
        $panic("That exclusion would disable every applicable task. Choose a distinguishing failure condition.");
      }
      if ($_mb_129($_mb_65($_mb_115(lesson, "invalidation"), "some", [$_mb_62((q) => $_mb_126($_mb_134($_mb_115(q, "key"), $_mb_115(exclusion, "key"))))]))) {
        $panic("An exclusion already uses that condition name. Use the ordinary revision editor to review a broader change.");
      }
      if ($_mb_129($_mb_141($_mb_141($_mb_126(!$_mb_129($_mb_67(reference_for, [$_mb_115(c, "reference")]))), () => $_mb_126(!$_mb_129($_mb_65($_mb_66("Array"), "isArray", [$_mb_115(c, "versions")])))), () => $_mb_65($_mb_115(c, "versions"), "includes", [$_mb_115(f, "version")])))) {
        $panic("Choose an unused version and reload complete lesson history.");
      }
      const invalidation = $_mb_137($_mb_138([$_mb_127($_mb_65($_mb_66("Array"), "from", [$_mb_115(lesson, "invalidation")])), $_mb_137([exclusion])]));
      const evidence = $_mb_128(new $_mb_35([{ _0: "kind", _1: $_mb_62("operator_reported_counterexample") }, { _0: "task", _1: $_mb_128(new $_mb_35([{ _0: "record_id", _1: $_mb_139(f, $_mb_62("task-id")) }, { _0: "record_version", _1: $_mb_139(f, $_mb_62("task-version")) }, { _0: "record_digest", _1: $_mb_139(f, $_mb_62("task-digest")) }], 3)) }, { _0: "conditions", _1: conditions }, { _0: "observation", _1: $_mb_115(f, "observation") }, { _0: "evidence_reference", _1: $_mb_115(f, "evidence") }, { _0: "excluded_condition", _1: exclusion }, { _0: "source_lesson", _1: $_mb_115(c, "reference") }, { _0: "factual_review_complete", _1: $_mb_126(false) }, { _0: "model_executed", _1: $_mb_126(false) }], 9));
      return $_mb_65($_mb_66("JSON"), "stringify", [$_mb_128(new $_mb_35([{ _0: "invalidation", _1: $_mb_65($_mb_65(invalidation, "map", [$_mb_62((q) => $_mb_135($_mb_135($_mb_115(q, "key"), $_mb_62("=")), $_mb_115(q, "value")))]), "join", [$_mb_62("\n")]) }, { _0: "version", _1: $_mb_115(f, "version") }, { _0: "reason", _1: $_mb_135($_mb_62("Narrow scope after an operator-reported later-task failure. Evidence is unverified and requires named-human review.\n"), $_mb_65($_mb_66("JSON"), "stringify", [evidence, $_mb_60, $_mb_124(2)])) }, { _0: "exclusion", _1: exclusion }, { _0: "activation_authorized", _1: $_mb_126(false) }], 5))]);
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
  const error = $_mb_144(_try_err);
  return $_mb_65($_mb_66("JSON"), "stringify", [$_mb_128(new $_mb_35([{ _0: "error", _1: $_mb_67($_mb_66("String"), [$_mb_141($_mb_115(error, "message"), () => error)]) }], 1))]);
}
function $_mb_145(_tmp) {
  return createRequire$575(_tmp);
}
function $_mb_146(item, path) {
  let node = item;
  const _it = $_mb_95(path, $_mb_55);
  while (true) {
    const _bind = $_mb_76(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _key = _Some;
      node = $_mb_115(node, $_mb_78(_key));
      continue;
    }
  }
  return node;
}
function $_mb_58(path) {
  const load = $_mb_145($_mb_100($_mb_146($_mb_66("process"), "argv"), 1));
  return $_mb_104(load, [path]);
}
function $_mb_147() {
  return $_mb_128(new $_mb_35([{ _0: "context", _1: $_mb_128(new $_mb_35([{ _0: "eligible", _1: $_mb_126(true) }, { _0: "binding", _1: $_mb_128(new $_mb_35([{ _0: "head", _1: $_mb_62("review1") }, { _0: "current", _1: $_mb_62("lesson1") }], 2)) }, { _0: "reference", _1: $_mb_128(new $_mb_35([{ _0: "record_id", _1: $_mb_62("l") }, { _0: "record_version", _1: $_mb_62("1") }, { _0: "record_digest", _1: $_mb_62("sha256:l") }], 3)) }, { _0: "versions", _1: $_mb_137([$_mb_62("1")]) }, { _0: "lesson", _1: $_mb_128(new $_mb_35([{ _0: "guidance", _1: $_mb_62("Keep original guidance") }, { _0: "applicability", _1: $_mb_137([$_mb_128(new $_mb_35([{ _0: "key", _1: $_mb_62("customer") }, { _0: "value", _1: $_mb_62("A") }], 2))]) }, { _0: "invalidation", _1: $_mb_137([$_mb_128(new $_mb_35([{ _0: "key", _1: $_mb_62("state") }, { _0: "value", _1: $_mb_62("superseded") }], 2))]) }], 3)) }], 5)) }, { _0: "draft", _1: $_mb_128(new $_mb_35([{ _0: "binding", _1: $_mb_128(new $_mb_35([{ _0: "head", _1: $_mb_62("review1") }, { _0: "current", _1: $_mb_62("lesson1") }], 2)) }, { _0: "fields", _1: $_mb_128(new $_mb_35([{ _0: "task-id", _1: $_mb_62("task2") }, { _0: "task-version", _1: $_mb_62("3") }, { _0: "task-digest", _1: $_mb_62("sha256:t") }, { _0: "observation", _1: $_mb_62("Failed under an unusually short deadline") }, { _0: "evidence", _1: $_mb_62("artifact://run/receipt") }, { _0: "conditions", _1: $_mb_62("customer=A\ndeadline=short\nstate=current") }, { _0: "exclude-key", _1: $_mb_62("deadline") }, { _0: "exclude-value", _1: $_mb_62("short") }, { _0: "version", _1: $_mb_62("2") }], 9)) }], 2)) }], 2));
}
function $_mb_148() {
  const x = $_mb_147();
  const before = $_mb_65($_mb_66("JSON"), "stringify", [x]);
  const r = $_mb_67($_mb_64, [x]);
  $_mb_65($_mb_68, "equal", [$_mb_118(r, "error"), $_mb_117()]);
  $_mb_65($_mb_68, "equal", [$_mb_118(r, "invalidation"), $_mb_62("state=superseded\ndeadline=short")]);
  const report = $_mb_65($_mb_66("JSON"), "parse", [$_mb_65($_mb_118(r, "reason"), "slice", [$_mb_135($_mb_65($_mb_118(r, "reason"), "indexOf", [$_mb_62("\n")]), $_mb_124(1))])]);
  $_mb_65($_mb_68, "equal", [$_mb_118($_mb_118(report, "task"), "record_digest"), $_mb_62("sha256:t")]);
  $_mb_65($_mb_68, "equal", [$_mb_118(report, "factual_review_complete"), $_mb_126(false)]);
  $_mb_65($_mb_68, "equal", [$_mb_118(report, "model_executed"), $_mb_126(false)]);
  $_mb_65($_mb_68, "equal", [$_mb_118(r, "activation_authorized"), $_mb_126(false)]);
  $_mb_65($_mb_68, "equal", [$_mb_65($_mb_66("JSON"), "stringify", [x]), before]);
  return $_mb_117();
}
function $_mb_149() {
  const x = $_mb_147();
  $_mb_140($_mb_118(x, "draft"), "binding", $_mb_128(new $_mb_35([{ _0: "current", _1: $_mb_62("lesson1") }, { _0: "head", _1: $_mb_62("review1") }], 2)));
  $_mb_140($_mb_118($_mb_118(x, "draft"), "fields"), "observation", $_mb_62("東京 <script> never executed"));
  $_mb_65($_mb_68, "ok", [$_mb_65($_mb_118($_mb_67($_mb_64, [x]), "reason"), "includes", [$_mb_62("東京 <script>")])]);
  return $_mb_117();
}
(() => {
  $_mb_67($_mb_57, [$_mb_62("counterexample narrows scope and retains exact unverified task evidence"), $_mb_62($_mb_148)]);
  const _bind = $_mb_136($_mb_137([$_mb_137([$_mb_62("outside original scope"), $_mb_62((x) => $_mb_140($_mb_118($_mb_118(x, "draft"), "fields"), "conditions", $_mb_62("customer=B\ndeadline=short"))), $_mb_121("RegExp", [$_mb_62("does not meet"), $_mb_62("")])]), $_mb_137([$_mb_62("already excluded"), $_mb_62((x) => $_mb_140($_mb_118($_mb_118(x, "draft"), "fields"), "conditions", $_mb_135($_mb_118($_mb_118($_mb_118(x, "draft"), "fields"), "conditions"), $_mb_62("\nstate=superseded")))), $_mb_121("RegExp", [$_mb_62("unique"), $_mb_62("")])]), $_mb_137([$_mb_62("old invalidation matches"), $_mb_62((x) => $_mb_140($_mb_118($_mb_118(x, "draft"), "fields"), "conditions", $_mb_62("customer=A\ndeadline=short\nstate=superseded"))), $_mb_121("RegExp", [$_mb_62("already excludes"), $_mb_62("")])]), $_mb_137([$_mb_62("vacuous exclusion"), $_mb_62((x) => {
    $_mb_140($_mb_118($_mb_118(x, "draft"), "fields"), $_mb_130($_mb_62("exclude-key")), $_mb_62("customer"));
    $_mb_140($_mb_118($_mb_118(x, "draft"), "fields"), $_mb_130($_mb_62("exclude-value")), $_mb_62("A"));
    return $_mb_117();
  }), $_mb_121("RegExp", [$_mb_62("disable every"), $_mb_62("")])]), $_mb_137([$_mb_62("invented failure condition"), $_mb_62((x) => $_mb_140($_mb_118($_mb_118(x, "draft"), "fields"), $_mb_130($_mb_62("exclude-value")), $_mb_62("long"))), $_mb_121("RegExp", [$_mb_62("actually present"), $_mb_62("")])]), $_mb_137([$_mb_62("duplicate invalidation key"), $_mb_62((x) => {
    $_mb_140($_mb_118($_mb_118(x, "draft"), "fields"), $_mb_130($_mb_62("exclude-key")), $_mb_62("state"));
    $_mb_140($_mb_118($_mb_118(x, "draft"), "fields"), $_mb_130($_mb_62("exclude-value")), $_mb_62("current"));
    return $_mb_117();
  }), $_mb_121("RegExp", [$_mb_62("already uses"), $_mb_62("")])]), $_mb_137([$_mb_62("review changed"), $_mb_62((x) => $_mb_140($_mb_118($_mb_118(x, "context"), "binding"), "head", $_mb_62("review2"))), $_mb_121("RegExp", [$_mb_62("changed"), $_mb_62("")])]), $_mb_137([$_mb_62("task history request changed"), $_mb_62((x) => $_mb_140($_mb_118($_mb_118(x, "context"), "binding"), "request", $_mb_124(2))), $_mb_121("RegExp", [$_mb_62("changed"), $_mb_62("")])]), $_mb_137([$_mb_62("not eligible"), $_mb_62((x) => $_mb_140($_mb_118(x, "context"), "eligible", $_mb_126(false))), $_mb_121("RegExp", [$_mb_62("changed"), $_mb_62("")])]), $_mb_137([$_mb_62("existing version"), $_mb_62((x) => $_mb_140($_mb_118($_mb_118(x, "draft"), "fields"), "version", $_mb_62("1"))), $_mb_121("RegExp", [$_mb_62("unused version"), $_mb_62("")])]), $_mb_137([$_mb_62("blank evidence"), $_mb_62((x) => $_mb_140($_mb_118($_mb_118(x, "draft"), "fields"), "evidence", $_mb_62(" "))), $_mb_121("RegExp", [$_mb_62("Complete"), $_mb_62("")])]), $_mb_137([$_mb_62("oversized observation"), $_mb_62((x) => $_mb_140($_mb_118($_mb_118(x, "draft"), "fields"), "observation", $_mb_65($_mb_62("x"), "repeat", [$_mb_124(8193)]))), $_mb_121("RegExp", [$_mb_62("8192"), $_mb_62("")])]), $_mb_137([$_mb_62("malformed condition"), $_mb_62((x) => $_mb_140($_mb_118($_mb_118(x, "draft"), "fields"), "conditions", $_mb_62("customer=A\nbad"))), $_mb_121("RegExp", [$_mb_62("key=value"), $_mb_62("")])]), $_mb_137([$_mb_62("newline exclusion"), $_mb_62((x) => $_mb_140($_mb_118($_mb_118(x, "draft"), "fields"), $_mb_130($_mb_62("exclude-value")), $_mb_62("short\nother"))), $_mb_121("RegExp", [$_mb_62("actually present"), $_mb_62("")])]), $_mb_137([$_mb_62("unrepresentable original"), $_mb_62((x) => $_mb_140($_mb_118($_mb_118(x, "context"), "lesson"), "invalidation", $_mb_137([$_mb_128(new $_mb_35([{ _0: "key", _1: $_mb_62("a") }, { _0: "value", _1: $_mb_62("b\nc") }], 2))]))), $_mb_121("RegExp", [$_mb_62("cannot be safely"), $_mb_62("")])]), $_mb_137([$_mb_62("missing exact reference"), $_mb_62((x) => $_mb_65($_mb_66("Reflect"), "deleteProperty", [$_mb_118($_mb_118(x, "context"), "reference"), $_mb_62("record_digest")])), $_mb_121("RegExp", [$_mb_62("reload complete"), $_mb_62("")])])]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const element_1649 = _bind$3[_];
      const name = $_mb_118(element_1649, "0");
      const mutate = $_mb_118(element_1649, "1");
      const pattern = $_mb_118(element_1649, "2");
      $_mb_67($_mb_57, [name, $_mb_62(() => {
        const x = $_mb_147();
        $_mb_67(mutate, [x]);
        $_mb_65($_mb_68, "match", [$_mb_118($_mb_67($_mb_64, [x]), "error"), pattern]);
        return $_mb_117();
      })]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  $_mb_67($_mb_57, [$_mb_62("Unicode evidence is retained and equal bindings ignore object property order"), $_mb_62($_mb_149)]);
})();
