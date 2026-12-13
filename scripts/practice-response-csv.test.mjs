// Generated from ui/rabbita-book/browser/practice_response_csv_tests by moon run build-browser.mbtx (ui/rabbita-book)
import { createRequire as createRequire$578 } from "node:module";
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
var $_mb_25 = (n) => Object.is(n, null);
var $_mb_26 = (n) => Object.is(n, undefined);
var $_mb_27 = (n) => Object.is(typeof n, "number");
var $_mb_28 = (n) => Object.is(typeof n, "string");
var $_mb_29 = (self) => self.cause;
function $_mb_30() {}
$_mb_30.prototype.$tag = 0;
var $_mb_31 = new $_mb_30();
function $_mb_32(param0) {
  this._0 = param0;
}
$_mb_32.prototype.$tag = 1;
function $_mb_33(param0) {
  this.val = param0;
}
var $_mb_34 = { method_0: $_mb_35, method_1: $_mb_36, method_2: $_mb_37, method_3: $_mb_38, method_4: $_mb_39, method_5: $_mb_40 };
function $_mb_41(_e) {
  const _f = $_mb_42[_e.$tag]._1;
  return _f(_e);
}
var $_mb_43 = { _0: "", _1: $_mb_44 };
var $_mb_42 = [$_mb_43];
var $_mb_45 = 0;
var $_mb_46 = 0;
var $_mb_47 = 0;
var $_mb_48 = 0;
var $_mb_49 = 0;
var $_mb_50 = 0;
var $_mb_51 = $_mb_10();
var $_mb_52 = $_mb_53($_mb_54);
var $_mb_55 = $_mb_53((s, csv) => $_mb_56($_mb_57("JSON"), "parse", [$_mb_58($_mb_52, [$_mb_56($_mb_57("JSON"), "stringify", [s]), csv, $_mb_59(false)])]));
var $_mb_60 = 0;
var $_mb_61 = new $_mb_0(".", 0, 1);
var $_mb_62 = $_mb_63("node:assert/strict");
var $_mb_64 = $_mb_53(() => $_mb_65(new $_mb_1([{ _0: "previous_rounds", _1: $_mb_66([$_mb_65(new $_mb_1([{ _0: "learner", _1: $_mb_53("older") }, { _0: "observations", _1: $_mb_66([$_mb_65(new $_mb_1([{ _0: "before", _1: $_mb_53("kept") }], 1))]) }], 2))]) }, { _0: "teaching", _1: $_mb_65(new $_mb_1([{ _0: "items", _1: $_mb_56($_mb_66([$_mb_67(1), $_mb_67(2)]), "map", [$_mb_53((i) => $_mb_65(new $_mb_1([{ _0: "snapshot", _1: $_mb_65(new $_mb_1([{ _0: "reference", _1: $_mb_65(new $_mb_1([{ _0: "record_id", _1: $_mb_68($_mb_53("lesson"), i) }, { _0: "record_version", _1: $_mb_53("2") }, { _0: "record_digest", _1: $_mb_68($_mb_53("sha256:"), i) }], 3)) }], 1)) }, { _0: "exercise", _1: $_mb_68($_mb_68($_mb_53("Task "), i), $_mb_53("\n\"東京\", source")) }], 2)))]) }], 1)) }, { _0: "observations", _1: $_mb_56($_mb_66([$_mb_67(1), $_mb_67(2)]), "map", [$_mb_53(() => $_mb_65(new $_mb_1([{ _0: "before", _1: $_mb_53("") }, { _0: "after", _1: $_mb_53("") }, { _0: "feedback", _1: $_mb_53("") }, { _0: "next_practice", _1: $_mb_53("") }], 4)))]) }], 3)));
var $_mb_69 = $_mb_53((s) => $_mb_58($_mb_52, [$_mb_56($_mb_57("JSON"), "stringify", [s]), $_mb_53(""), $_mb_59(true)]));
var $_mb_70 = $_mb_53((s) => $_mb_56($_mb_58($_mb_69, [s]), "replaceAll", [$_mb_53("\"\",\"\",\"\",\"\""), $_mb_53("\"A,\n\"\"quoted\"\" response\",\"After\",\"Check source\",\"Try again\"")]));
var $_mb_71 = $_mb_63("node:test");
function $_mb_72(self, start, end) {
  return new $_mb_0(self.str, self.start + start | 0, self.start + end | 0);
}
function $_mb_73(capacity) {
  return capacity >= 0 ? new $_mb_2("") : $panic("capacity must be non-negative");
}
function $_mb_38(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function $_mb_35(self, str) {
  self.val = `${self.val}${str}`;
}
function $_mb_74(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function $_mb_39(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_34 });
}
function $_mb_40(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_34 });
}
function $_mb_75(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp;
      const _p = self.charCodeAt(start);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(start - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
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
        const _p = self.charCodeAt(_e);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(_e - 1 | 0);
          _tmp = _p$2 >= 55296 && _p$2 <= 56319;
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
function $_mb_36(self, value, start, len) {
  $_mb_37(self, $_mb_75(value, start, start + len | 0));
}
function $_mb_44(self) {
  const logger = $_mb_73(8);
  $_mb_76(self, { self: logger, method_table: $_mb_34 });
  return logger.val;
}
function $_mb_77(self, obj) {
  $_mb_78(obj, self);
}
function $_mb_79(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = $_mb_46;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : $_mb_45;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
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
function $_mb_80(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : $_mb_49;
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
    size_hint$2 = _n > 0 ? _n : $_mb_50;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function $_mb_81(self) {
  return self.str.substring(self.start, self.end);
}
function $_mb_82(self) {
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
          return $_mb_74(c1, c2);
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function $_mb_37(self, str) {
  self.val = `${self.val}${$_mb_81(str)}`;
}
function $_mb_83(pattern) {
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
function $_mb_84(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = $_mb_83(pattern);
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
function $_mb_85(data, start, candidate_end, first, last_offset, last) {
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
function $_mb_86(data, start, candidate_end, first, last_offset, last) {
  return $_mb_85(data, start, candidate_end, first, last_offset, last);
}
function $_mb_87(left, left_start, right, right_start, length) {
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
function $_mb_88(target, pattern) {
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
      const found = $_mb_86(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if ($_mb_87(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return $_mb_84(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function $_mb_89(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = $_mb_4(target.str, target_start, target_start + (target.end - target.start | 0) | 0, $_mb_5(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return $_mb_88(target, pattern);
  }
}
function $_mb_90(data, start, end, code) {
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
function $_mb_91(data, start, end, code) {
  return (end - start | 0) <= 8 ? $_mb_90(data, start, end, code) : $_mb_4(data, start, end, $_mb_6(code));
}
function $_mb_92(target, start, end, code) {
  const target_start = target.start;
  const found = $_mb_91(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function $_mb_93(self, code) {
  const found = $_mb_92(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function $_mb_94(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return $_mb_60;
    }
    case 1: {
      return $_mb_93(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : $_mb_89(self, str);
    }
  }
}
function $_mb_95(self, f) {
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
function $_mb_96(self) {
  return String.fromCodePoint(self);
}
function $_mb_97(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return $_mb_95($_mb_82(self), (c) => {
      const _bind = $_mb_96(c);
      return new $_mb_0(_bind, 0, _bind.length);
    });
  }
  const remaining = new $_mb_7(self);
  return $_mb_80(() => {
    const _bind = remaining.val;
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _view = _Some;
      const _bind$2 = $_mb_94(_view, sep);
      if (_bind$2 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$2;
        const _end = _Some$2;
        remaining.val = $_mb_72(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return $_mb_72(_view, 0, _end);
      }
    }
  }, undefined);
}
function $_mb_98(self, sep) {
  return $_mb_97(new $_mb_0(self, 0, self.length), sep);
}
function $_mb_99(len) {
  return new $_mb_8(new Array(len), len);
}
function $_mb_100(self) {
  return self;
}
function $_mb_78(self, logger) {
  logger.method_table.method_0(logger.self, $_mb_9(self));
}
function $_mb_101(self, key) {
  return $_mb_11(self, key);
}
function $_mb_102(self, key) {
  return $_mb_11(self, key);
}
function $_mb_103(self, index) {
  return $_mb_11(self, index);
}
function $_mb_104(self, index) {
  return $_mb_11(self, index);
}
function $_mb_105(self, key, value) {
  $_mb_12(self, key, value);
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
function $_mb_109(self, args) {
  return $_mb_13(self, args);
}
function $_mb_110(self, args) {
  return $_mb_13(self, args);
}
function $_mb_111(self, key, args) {
  return $_mb_14(self, key, args);
}
function $_mb_112(self, key, args) {
  return $_mb_14(self, key, args);
}
function $_mb_113(self, args) {
  return $_mb_15(self, args);
}
function $_mb_114(op, map_ok) {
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
function $_mb_115(op, map_ok$46$opt) {
  let map_ok;
  if (map_ok$46$opt === undefined) {
    map_ok = $_mb_100;
  } else {
    const _Some = map_ok$46$opt;
    map_ok = _Some;
  }
  return $_mb_114(op, map_ok);
}
function $_mb_116(self, key, value) {
  $_mb_12(self, key, value);
}
function $_mb_117(self) {
  const _Error_ = self;
  const _inner = _Error_._0;
  const cause = $_mb_29(_inner);
  return !$_mb_26(cause) ? new $_mb_32(cause) : $_mb_31;
}
function $_mb_76(self, logger) {
  logger.method_table.method_0(logger.self, "@js.Error: ");
  const _Error_ = self;
  const _inner = _Error_._0;
  $_mb_77(logger, _inner);
  const _bind = $_mb_117(self);
  if (_bind.$tag === 1) {
    const _Some = _bind;
    const _cause_inner = _Some._0;
    logger.method_table.method_0(logger.self, "\n  caused by:\n");
    $_mb_77(logger, _cause_inner);
    return;
  } else {
    return;
  }
}
function $_mb_118(target, key) {
  return $_mb_102(target, key);
}
function $_mb_119(v) {
  return !$_mb_25(v) && !$_mb_26(v);
}
function $_mb_56(target, name, args) {
  return $_mb_111(target, name, args);
}
function $_mb_120(target, name, args) {
  $_mb_56(target, name, args);
}
function $_mb_57(name) {
  return $_mb_118($_mb_51, name);
}
function $_mb_121() {
  return $_mb_57("undefined");
}
function $_mb_122(target, key) {
  return $_mb_119(target) ? $_mb_118(target, key) : $_mb_121();
}
function $_mb_123(val, fallback) {
  return $_mb_28(val) ? val : fallback;
}
function $_mb_124(target, key) {
  return $_mb_123($_mb_122(target, key), "");
}
function $_mb_125(name, args) {
  return $_mb_113($_mb_57(name), args);
}
function $_mb_126(op) {
  return $_mb_115(op, undefined);
}
function $_mb_127(err) {
  _L: {
    if (err.$tag === 0) {
      const _Error_ = err;
      const _problem = _Error_._0;
      if ($_mb_119($_mb_122(_problem, "message"))) {
        return $_mb_124(_problem, "message");
      } else {
        break _L;
      }
    } else {
      break _L;
    }
  }
  return $_mb_41(err);
}
function $_mb_53(item) {
  return item;
}
function $_mb_67(item) {
  return item;
}
function $_mb_128(item) {
  return item;
}
function $_mb_59(item) {
  return item;
}
function $_mb_129(item) {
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
      $_mb_116(result, _key, _value);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function $_mb_130(item) {
  return $_mb_110($_mb_57("Boolean"), [item]);
}
function $_mb_131(item) {
  return $_mb_107($_mb_57("String"), [item]);
}
function $_mb_132(item) {
  return $_mb_112($_mb_57("Array"), "isArray", [item]);
}
function $_mb_133(item, limit) {
  if (!$_mb_132(item)) {
    return new $_mb_8([], 0);
  }
  const n = $_mb_101(item, "length");
  const _p = n < limit ? n : limit;
  if (_p <= 0) {
    return new $_mb_8([], 0);
  } else {
    const _p$2 = $_mb_99(_p);
    let _tmp = 0;
    while (true) {
      const _p$3 = _tmp;
      if (_p$3 < _p) {
        const _p$4 = $_mb_104(item, _p$3);
        _p$2.buf[_p$3] = _p$4;
        _tmp = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p$2;
  }
}
function $_mb_134(item) {
  return $_mb_109($_mb_57("Number"), [item]);
}
function $_mb_135(left, right) {
  if ($_mb_27(left) && $_mb_27(right)) {
    return $_mb_134(left) === $_mb_134(right);
  }
  return $_mb_112($_mb_57("Object"), "is", [left, right]);
}
function $_mb_68(left, right) {
  return $_mb_28(left) || $_mb_28(right) ? $_mb_53(`${$_mb_131(left)}${$_mb_131(right)}`) : $_mb_128($_mb_134(left) + $_mb_134(right));
}
function $_mb_136(value) {
  return $_mb_133($_mb_56($_mb_57("Array"), "from", [value]), 2147483647);
}
function $_mb_66(items) {
  return $_mb_53(items);
}
function $_mb_137(items) {
  return $_mb_56($_mb_66(items), "flat", []);
}
function $_mb_138(source, key) {
  return $_mb_119(source) ? $_mb_102(source, $_mb_131(key)) : $_mb_121();
}
function $_mb_139(target, key, value) {
  $_mb_105(target, key, value);
  return value;
}
function $_mb_140(item, other) {
  return $_mb_130(item) ? item : other();
}
function $_mb_141(item, next) {
  return $_mb_130(item) ? next() : item;
}
function $_mb_58(callable, args) {
  return $_mb_106(callable, args);
}
function $_mb_142(err) {
  return $_mb_65(new $_mb_1([{ _0: "message", _1: $_mb_53($_mb_127(err)) }], 1));
}
function $_mb_143(i) {
  i.val = $_mb_128($_mb_134(i.val) + 1);
}
function $_mb_54(session, input, template) {
  let _try_err;
  _L: {
    const _bind = $_mb_126(() => {
      const s = $_mb_56($_mb_57("JSON"), "parse", [session]);
      const columns = $_mb_66([$_mb_53("round"), $_mb_53("practice"), $_mb_53("record_id"), $_mb_53("record_version"), $_mb_53("record_digest"), $_mb_53("exercise"), $_mb_53("before"), $_mb_53("after"), $_mb_53("feedback"), $_mb_53("next_practice")]);
      const quote = $_mb_53((v_value) => $_mb_68($_mb_68($_mb_53("\""), $_mb_56($_mb_53($_mb_131(v_value)), "replaceAll", [$_mb_53("\""), $_mb_53("\"\"")])), $_mb_53("\"")));
      const identity = $_mb_53((item, i) => $_mb_66([$_mb_58($_mb_57("String"), [$_mb_68($_mb_118($_mb_118(s, "previous_rounds"), "length"), $_mb_67(1))]), $_mb_58($_mb_57("String"), [$_mb_68(i, $_mb_67(1))]), $_mb_118($_mb_118($_mb_118(item, "snapshot"), "reference"), "record_id"), $_mb_118($_mb_118($_mb_118(item, "snapshot"), "reference"), "record_version"), $_mb_118($_mb_118($_mb_118(item, "snapshot"), "reference"), "record_digest"), $_mb_118(item, "exercise")]));
      if ($_mb_130(template)) {
        return $_mb_68($_mb_56($_mb_66($_mb_137([$_mb_66([$_mb_56(columns, "join", [$_mb_53(",")])]), $_mb_129($_mb_56($_mb_57("Array"), "from", [$_mb_56($_mb_118($_mb_118(s, "teaching"), "items"), "map", [$_mb_53((item, i) => $_mb_56($_mb_56($_mb_66($_mb_137([$_mb_129($_mb_56($_mb_57("Array"), "from", [$_mb_58(identity, [item, i])])), $_mb_66([$_mb_53("")]), $_mb_66([$_mb_53("")]), $_mb_66([$_mb_53("")]), $_mb_66([$_mb_53("")])])), "map", [quote]), "join", [$_mb_53(",")]))])]))])), "join", [$_mb_53("\r\n")]), $_mb_53("\r\n"));
      }
      if ($_mb_134($_mb_118($_mb_56($_mb_125("TextEncoder", []), "encode", [input]), "length")) > 1048576) {
        $panic("Use at most 1 MiB of CSV.");
      }
      const rows = $_mb_66([]);
      let row = $_mb_66([]);
      const field = new $_mb_33($_mb_53(""));
      const mode = new $_mb_33($_mb_53("start"));
      const input$2 = $_mb_135($_mb_56(input, "charCodeAt", [$_mb_67(0)]), $_mb_67(65279)) ? $_mb_56(input, "slice", [$_mb_67(1)]) : input;
      const i = new $_mb_33($_mb_67(0));
      while (true) {
        if ($_mb_134(i.val) < $_mb_134($_mb_118(input$2, "length"))) {
          const c = $_mb_138(input$2, i.val);
          if ($_mb_135(mode.val, $_mb_53("quoted"))) {
            if ($_mb_135(c, $_mb_53("\""))) {
              if ($_mb_135($_mb_138(input$2, $_mb_68(i.val, $_mb_67(1))), $_mb_53("\""))) {
                field.val = $_mb_68(field.val, $_mb_53("\""));
                i.val = $_mb_68(i.val, $_mb_67(1));
              } else {
                mode.val = $_mb_53("closed");
              }
            } else {
              field.val = $_mb_68(field.val, c);
            }
            $_mb_143(i);
            continue;
          }
          if ($_mb_130($_mb_140($_mb_140($_mb_59($_mb_135(c, $_mb_53(","))), () => $_mb_59($_mb_135(c, $_mb_53("\n")))), () => $_mb_59($_mb_135(c, $_mb_53("\r")))))) {
            $_mb_120(row, "push", [field.val]);
            field.val = $_mb_53("");
            mode.val = $_mb_53("start");
            if (!$_mb_135(c, $_mb_53(","))) {
              if ($_mb_130($_mb_141($_mb_59($_mb_135(c, $_mb_53("\r"))), () => $_mb_59($_mb_135($_mb_138(input$2, $_mb_68(i.val, $_mb_67(1))), $_mb_53("\n")))))) {
                i.val = $_mb_68(i.val, $_mb_67(1));
              }
              $_mb_120(rows, "push", [row]);
              row = $_mb_66([]);
            }
            $_mb_143(i);
            continue;
          }
          if ($_mb_135(mode.val, $_mb_53("closed"))) {
            $panic("Unexpected text after a closing CSV quote.");
          }
          if ($_mb_135(c, $_mb_53("\""))) {
            if (!$_mb_135(mode.val, $_mb_53("start"))) {
              $panic("Quote the complete CSV field.");
            }
            mode.val = $_mb_53("quoted");
          } else {
            field.val = $_mb_68(field.val, c);
            mode.val = $_mb_53("plain");
          }
          $_mb_143(i);
          continue;
        } else {
          break;
        }
      }
      if ($_mb_135(mode.val, $_mb_53("quoted"))) {
        $panic("Unclosed CSV quote.");
      }
      if ($_mb_130($_mb_140($_mb_140($_mb_118(row, "length"), () => $_mb_59(!$_mb_135(field.val, $_mb_53("")))), () => $_mb_59(!$_mb_135(mode.val, $_mb_53("start")))))) {
        $_mb_120(row, "push", [field.val]);
        $_mb_120(rows, "push", [row]);
      }
      if (!$_mb_135($_mb_56($_mb_57("JSON"), "stringify", [$_mb_56(rows, "shift", [])]), $_mb_56($_mb_57("JSON"), "stringify", [columns]))) {
        $panic("Use the exact response-template header.");
      }
      if ($_mb_130($_mb_140($_mb_59(!$_mb_130($_mb_118(rows, "length"))), () => $_mb_59($_mb_134($_mb_118(rows, "length")) > $_mb_134($_mb_118($_mb_118($_mb_118(s, "teaching"), "items"), "length")))))) {
        $panic("Include one or more current practice rows, each at most once.");
      }
      const seen = $_mb_125("Set", []);
      const _bind$2 = $_mb_136(rows);
      const _bind$3 = _bind$2.len;
      const _bind$4 = _bind$2.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$3) {
          const r = _bind$4[_];
          if (!$_mb_135($_mb_118(r, "length"), $_mb_118(columns, "length"))) {
            $panic("Every CSV row needs all ten columns.");
          }
          const i$2 = $_mb_128($_mb_134($_mb_58($_mb_57("Number"), [$_mb_138(r, $_mb_67(1))])) - 1);
          if ($_mb_130($_mb_140($_mb_140($_mb_140($_mb_59(!$_mb_130($_mb_56($_mb_57("Number"), "isInteger", [i$2]))), () => $_mb_59($_mb_134(i$2) < 0)), () => $_mb_59($_mb_134(i$2) >= $_mb_134($_mb_118($_mb_118($_mb_118(s, "teaching"), "items"), "length")))), () => $_mb_56(seen, "has", [i$2])))) {
            $panic("Unknown or duplicate practice row.");
          }
          if (!$_mb_135($_mb_56($_mb_57("JSON"), "stringify", [$_mb_56(r, "slice", [$_mb_67(0), $_mb_67(6)])]), $_mb_56($_mb_57("JSON"), "stringify", [$_mb_58(identity, [$_mb_138($_mb_118($_mb_118(s, "teaching"), "items"), i$2), i$2])]))) {
            $panic("Round, task or exact lesson identity changed; use the current template.");
          }
          $_mb_120(seen, "add", [i$2]);
          let _tmp$2 = $_mb_67(6);
          while (true) {
            const j = _tmp$2;
            if ($_mb_134(j) < 10) {
              _L$2: {
                const key = $_mb_138(columns, j);
                const value = $_mb_138(r, j);
                const old = $_mb_138($_mb_138($_mb_118(s, "observations"), i$2), key);
                if ($_mb_134($_mb_118(value, "length")) > 16384) {
                  $panic("Observation fields support at most 16384 characters.");
                }
                if ($_mb_135(value, $_mb_53(""))) {
                  break _L$2;
                }
                if ($_mb_130($_mb_141($_mb_59(!$_mb_135(old, $_mb_53(""))), () => $_mb_59(!$_mb_135(old, value))))) {
                  $panic("An existing response differs. Edit it explicitly in the workbook; CSV does not overwrite it.");
                }
                $_mb_139($_mb_138($_mb_118(s, "observations"), i$2), $_mb_131(key), value);
                break _L$2;
              }
              _tmp$2 = $_mb_128($_mb_134(j) + 1);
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
      return $_mb_56($_mb_57("JSON"), "stringify", [$_mb_65(new $_mb_1([{ _0: "workbook", _1: s }], 1))]);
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
  const e = $_mb_142(_try_err);
  return $_mb_56($_mb_57("JSON"), "stringify", [$_mb_65(new $_mb_1([{ _0: "error", _1: $_mb_118(e, "message") }], 1))]);
}
function $_mb_144(_tmp) {
  return createRequire$578(_tmp);
}
function $_mb_145(item, path) {
  let node = item;
  const _it = $_mb_98(path, $_mb_61);
  while (true) {
    const _bind = $_mb_79(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _key = _Some;
      node = $_mb_118(node, $_mb_81(_key));
      continue;
    }
  }
  return node;
}
function $_mb_63(path) {
  const load = $_mb_144($_mb_103($_mb_145($_mb_57("process"), "argv"), 1));
  return $_mb_108(load, [path]);
}
function $_mb_146() {
  const s = $_mb_58($_mb_64, []);
  const before = $_mb_56($_mb_57("JSON"), "stringify", [s]);
  const r = $_mb_58($_mb_55, [s, $_mb_58($_mb_70, [s])]);
  $_mb_56($_mb_62, "equal", [$_mb_122($_mb_138($_mb_122($_mb_122(r, "workbook"), "observations"), $_mb_67(0)), "before"), $_mb_53("A,\n\"quoted\" response")]);
  $_mb_56($_mb_62, "deepEqual", [$_mb_122($_mb_122(r, "workbook"), "teaching"), $_mb_122(s, "teaching")]);
  $_mb_56($_mb_62, "deepEqual", [$_mb_122($_mb_122(r, "workbook"), "previous_rounds"), $_mb_122(s, "previous_rounds")]);
  $_mb_56($_mb_62, "equal", [$_mb_56($_mb_57("JSON"), "stringify", [s]), before]);
  return $_mb_121();
}
function $_mb_147() {
  const s = $_mb_58($_mb_64, []);
  $_mb_139($_mb_138($_mb_122($_mb_122(s, "teaching"), "items"), $_mb_67(0)), "exercise", $_mb_53("simple"));
  $_mb_139($_mb_138($_mb_122($_mb_122(s, "teaching"), "items"), $_mb_67(1)), "exercise", $_mb_53("other"));
  $_mb_139($_mb_138($_mb_122(s, "observations"), $_mb_67(1)), "before", $_mb_53("existing"));
  const csv = $_mb_56($_mb_56($_mb_56($_mb_56($_mb_58($_mb_69, [s]), "split", [$_mb_53("\r\n")]), "slice", [$_mb_67(0), $_mb_67(2)]), "join", [$_mb_53("\r\n")]), "replace", [$_mb_53("\"\",\"\",\"\",\"\""), $_mb_53("\"new\",\"\",\"\",\"\"")]);
  const r = $_mb_58($_mb_55, [s, csv]);
  $_mb_56($_mb_62, "equal", [$_mb_122($_mb_138($_mb_122($_mb_122(r, "workbook"), "observations"), $_mb_67(0)), "before"), $_mb_53("new")]);
  $_mb_56($_mb_62, "equal", [$_mb_122($_mb_138($_mb_122($_mb_122(r, "workbook"), "observations"), $_mb_67(1)), "before"), $_mb_53("existing")]);
  $_mb_56($_mb_62, "deepEqual", [$_mb_122($_mb_58($_mb_55, [$_mb_122(r, "workbook"), csv]), "workbook"), $_mb_122(r, "workbook")]);
  return $_mb_121();
}
function $_mb_148() {
  const s = $_mb_58($_mb_64, []);
  $_mb_139($_mb_138($_mb_122(s, "observations"), $_mb_67(1)), "after", $_mb_53("already authored"));
  const before = $_mb_56($_mb_57("JSON"), "stringify", [s]);
  $_mb_56($_mb_62, "match", [$_mb_122($_mb_58($_mb_55, [s, $_mb_58($_mb_70, [s])]), "error"), $_mb_125("RegExp", [$_mb_53("existing response"), $_mb_53("")])]);
  $_mb_56($_mb_62, "equal", [$_mb_56($_mb_57("JSON"), "stringify", [s]), before]);
  return $_mb_121();
}
function $_mb_149() {
  const _bind = $_mb_136($_mb_66([$_mb_66([$_mb_53("\"2\",\"1\""), $_mb_53("\"1\",\"1\"")]), $_mb_66([$_mb_53("lesson1"), $_mb_53("different")]), $_mb_66([$_mb_53("sha256:1"), $_mb_53("wrong")]), $_mb_66([$_mb_53("Task 1"), $_mb_53("Different task")])]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const element_2255 = _bind$3[_];
      const old = $_mb_122(element_2255, "0");
      const value = $_mb_122(element_2255, "1");
      const s = $_mb_58($_mb_64, []);
      $_mb_56($_mb_62, "match", [$_mb_122($_mb_58($_mb_55, [s, $_mb_56($_mb_58($_mb_70, [s]), "replace", [old, value])]), "error"), $_mb_125("RegExp", [$_mb_53("identity changed"), $_mb_53("")])]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_121();
}
function $_mb_150() {
  const s = $_mb_58($_mb_64, []);
  $_mb_139($_mb_122(s, "teaching"), "items", $_mb_56($_mb_122($_mb_122(s, "teaching"), "items"), "slice", [$_mb_67(0), $_mb_67(1)]));
  $_mb_139(s, "observations", $_mb_56($_mb_122(s, "observations"), "slice", [$_mb_67(0), $_mb_67(1)]));
  $_mb_139($_mb_138($_mb_122($_mb_122(s, "teaching"), "items"), $_mb_67(0)), "exercise", $_mb_53("simple"));
  const _bind = $_mb_136($_mb_66([$_mb_68($_mb_58($_mb_69, [s]), $_mb_53("\"")), $_mb_56($_mb_58($_mb_69, [s]), "replace", [$_mb_53("\"simple\""), $_mb_53("\"simple\"oops")]), $_mb_68($_mb_58($_mb_69, [s]), $_mb_138($_mb_56($_mb_58($_mb_69, [s]), "split", [$_mb_53("\r\n")]), $_mb_67(1))), $_mb_56($_mb_58($_mb_69, [s]), "replace", [$_mb_53("\"\",\"\",\"\",\"\""), $_mb_68($_mb_68($_mb_53("\""), $_mb_56($_mb_53("a"), "repeat", [$_mb_67(16385)])), $_mb_53("\",\"\",\"\",\"\""))])]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const csv = _bind$3[_];
      $_mb_56($_mb_62, "ok", [$_mb_122($_mb_58($_mb_55, [s, csv]), "error")]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_121();
}
function $_mb_151() {
  const s = $_mb_58($_mb_64, []);
  $_mb_56($_mb_62, "ok", [$_mb_122($_mb_58($_mb_55, [s, $_mb_68($_mb_53("﻿"), $_mb_58($_mb_70, [s]))]), "workbook")]);
  $_mb_56($_mb_62, "ok", [$_mb_122($_mb_58($_mb_55, [s, $_mb_138($_mb_56($_mb_58($_mb_69, [s]), "split", [$_mb_53("\r\n")]), $_mb_67(0))]), "error")]);
  return $_mb_121();
}
(() => {
  $_mb_58($_mb_71, [$_mb_53("template round trip preserves identity, quoted multiline Unicode and history"), $_mb_53($_mb_146)]);
  $_mb_58($_mb_71, [$_mb_53("partial rows fill selected observations; blank cells and exact repeats preserve authored work"), $_mb_53($_mb_147)]);
  $_mb_58($_mb_71, [$_mb_53("conflicting values refuse entire preview, without modifying original"), $_mb_53($_mb_148)]);
  $_mb_58($_mb_71, [$_mb_53("round, exact lesson reference and task mismatches refuse"), $_mb_53($_mb_149)]);
  $_mb_58($_mb_71, [$_mb_53("malformed CSV, duplicate rows and oversize observation refuse"), $_mb_53($_mb_150)]);
  $_mb_58($_mb_71, [$_mb_53("BOM input accepted; header-only import is explicit refusal"), $_mb_53($_mb_151)]);
})();
