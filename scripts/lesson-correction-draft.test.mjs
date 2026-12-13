// Generated from ui/rabbita-book/browser/lesson_correction_draft_tests by moon run build-browser.mbtx (ui/rabbita-book)
import { createRequire as createRequire$725 } from "node:module";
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
var $_mb_59 = $_mb_60(() => $_mb_61(new $_mb_1([{ _0: "eligible", _1: $_mb_62(true) }, { _0: "binding", _1: $_mb_61(new $_mb_1([{ _0: "change_id", _1: $_mb_60("first-change") }, { _0: "rehearsal_epoch", _1: $_mb_60("first-epoch") }, { _0: "original", _1: $_mb_61(new $_mb_1([{ _0: "record_id", _1: $_mb_60("lesson") }, { _0: "record_version", _1: $_mb_60("2") }, { _0: "record_digest", _1: $_mb_60("digest") }], 3)) }, { _0: "record", _1: $_mb_61(new $_mb_1([{ _0: "payload", _1: $_mb_60("exact accepted guidance") }], 1)) }, { _0: "current", _1: $_mb_60("current") }, { _0: "head", _1: $_mb_60("head") }, { _0: "accepted_reviews", _1: $_mb_63([$_mb_60("review")]) }, { _0: "reviews", _1: $_mb_63([$_mb_60("named human")]) }, { _0: "fields", _1: $_mb_61(new $_mb_1([{ _0: "guidance", _1: $_mb_60("Original guidance") }, { _0: "reason", _1: $_mb_60("") }, { _0: "applicability", _1: $_mb_60("customer=A") }, { _0: "invalidation", _1: $_mb_60("") }], 4)) }], 9)) }], 2)));
var $_mb_64 = $_mb_60(() => $_mb_61(new $_mb_1([{ _0: "title", _1: $_mb_60("Correction 東京 <&>") }, { _0: "version", _1: $_mb_60("3") }, { _0: "guidance", _1: $_mb_60("Original guidance") }, { _0: "reason", _1: $_mb_60("") }, { _0: "applicability", _1: $_mb_60("customer=A") }, { _0: "invalidation", _1: $_mb_60("") }], 6)));
const _p = $_mb_65();
var $_mb_66 = _p;
var $_mb_67 = $_mb_60(() => $_mb_61(new $_mb_1([{ _0: "revision", _1: $_mb_68(12) }, { _0: "staged", _1: $_mb_62(true) }, { _0: "preview", _1: $_mb_61(new $_mb_1([{ _0: "ready", _1: $_mb_62(true) }, { _0: "activation_authorized", _1: $_mb_62(true) }], 2)) }, { _0: "guidance", _1: $_mb_60("Revised exact rule\n") }, { _0: "rationale", _1: $_mb_60("Keep known case and fix adverse case") }, { _0: "cases", _1: $_mb_63([$_mb_61(new $_mb_1([{ _0: "id", _1: $_mb_60("case-1") }, { _0: "kind", _1: $_mb_60("useful") }, { _0: "name", _1: $_mb_60("Known case") }, { _0: "input", _1: $_mb_60("Known task") }, { _0: "original", _1: $_mb_60("Source: useful") }, { _0: "revised", _1: $_mb_60("Source: useful") }, { _0: "required", _1: $_mb_60("Source:") }, { _0: "forbidden", _1: $_mb_60("invented") }], 8)), $_mb_61(new $_mb_1([{ _0: "id", _1: $_mb_60("case-8") }, { _0: "kind", _1: $_mb_60("adverse") }, { _0: "name", _1: $_mb_60("Adverse") }, { _0: "input", _1: $_mb_60("Uncertain task") }, { _0: "original", _1: $_mb_60("invented") }, { _0: "revised", _1: $_mb_60("Source: uncertain") }, { _0: "required", _1: $_mb_60("Source:") }, { _0: "forbidden", _1: $_mb_60("invented") }], 8))]) }, { _0: "intake", _1: $_mb_61(new $_mb_1([{ _0: "text", _1: $_mb_60("CSV not imported yet") }, { _0: "preview", _1: $_mb_61(new $_mb_1([{ _0: "ready", _1: $_mb_62(true) }], 1)) }], 2)) }], 7)));
var $_mb_69 = $_mb_58("node:assert/strict");
var $_mb_70 = $_mb_60((v_value) => $_mb_71($_mb_72("JSON"), "parse", [$_mb_71($_mb_72("JSON"), "stringify", [v_value])]));
function $_mb_73(self, start, end) {
  return new $_mb_0(self.str, self.start + start | 0, self.start + end | 0);
}
function $_mb_74(capacity) {
  return capacity >= 0 ? new $_mb_2("") : $panic("capacity must be non-negative");
}
function $_mb_41(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function $_mb_38(self, str) {
  self.val = `${self.val}${str}`;
}
function $_mb_75(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function $_mb_42(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_37 });
}
function $_mb_43(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_37 });
}
function $_mb_76(self, start, end) {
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
  $_mb_40(self, $_mb_76(value, start, start + len | 0));
}
function $_mb_47(self) {
  const logger = $_mb_74(8);
  $_mb_77(self, { self: logger, method_table: $_mb_37 });
  return logger.val;
}
function $_mb_78(self, obj) {
  $_mb_79(obj, self);
}
function $_mb_80(self) {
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
function $_mb_81(f, size_hint) {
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
function $_mb_82(self) {
  return self.str.substring(self.start, self.end);
}
function $_mb_83(self) {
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
          return $_mb_75(c1, c2);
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
  self.val = `${self.val}${$_mb_82(str)}`;
}
function $_mb_84(pattern) {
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
function $_mb_85(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = $_mb_84(pattern);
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
function $_mb_86(data, start, candidate_end, first, last_offset, last) {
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
function $_mb_87(data, start, candidate_end, first, last_offset, last) {
  return $_mb_86(data, start, candidate_end, first, last_offset, last);
}
function $_mb_88(left, left_start, right, right_start, length) {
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
function $_mb_89(target, pattern) {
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
      const found = $_mb_87(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if ($_mb_88(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return $_mb_85(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function $_mb_90(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = $_mb_4(target.str, target_start, target_start + (target.end - target.start | 0) | 0, $_mb_5(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return $_mb_89(target, pattern);
  }
}
function $_mb_91(data, start, end, code) {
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
function $_mb_92(data, start, end, code) {
  return (end - start | 0) <= 8 ? $_mb_91(data, start, end, code) : $_mb_4(data, start, end, $_mb_6(code));
}
function $_mb_93(target, start, end, code) {
  const target_start = target.start;
  const found = $_mb_92(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function $_mb_94(self, code) {
  const found = $_mb_93(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function $_mb_95(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return $_mb_54;
    }
    case 1: {
      return $_mb_94(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : $_mb_90(self, str);
    }
  }
}
function $_mb_96(self, f) {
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
function $_mb_97(self) {
  return String.fromCodePoint(self);
}
function $_mb_98(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return $_mb_96($_mb_83(self), (c) => {
      const _bind = $_mb_97(c);
      return new $_mb_0(_bind, 0, _bind.length);
    });
  }
  const remaining = new $_mb_7(self);
  return $_mb_81(() => {
    const _bind = remaining.val;
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _view = _Some;
      const _bind$2 = $_mb_95(_view, sep);
      if (_bind$2 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$2;
        const _end = _Some$2;
        remaining.val = $_mb_73(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return $_mb_73(_view, 0, _end);
      }
    }
  }, undefined);
}
function $_mb_99(self, sep) {
  return $_mb_98(new $_mb_0(self, 0, self.length), sep);
}
function $_mb_100(len) {
  return new $_mb_8(new Array(len), len);
}
function $_mb_101(self) {
  return self;
}
function $_mb_79(self, logger) {
  logger.method_table.method_0(logger.self, $_mb_9(self));
}
function $_mb_102(self, key) {
  return $_mb_11(self, key);
}
function $_mb_103(self, key) {
  return $_mb_11(self, key);
}
function $_mb_104(self, index) {
  return $_mb_11(self, index);
}
function $_mb_105(self, index) {
  return $_mb_11(self, index);
}
function $_mb_106(self, key, value) {
  $_mb_12(self, key, value);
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
function $_mb_111(self, args) {
  return $_mb_13(self, args);
}
function $_mb_112(self, key, args) {
  return $_mb_14(self, key, args);
}
function $_mb_113(self, key, args) {
  return $_mb_14(self, key, args);
}
function $_mb_114(self, args) {
  return $_mb_15(self, args);
}
function $_mb_115(op, map_ok) {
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
function $_mb_116(op, map_ok$46$opt) {
  let map_ok;
  if (map_ok$46$opt === undefined) {
    map_ok = $_mb_101;
  } else {
    const _Some = map_ok$46$opt;
    map_ok = _Some;
  }
  return $_mb_115(op, map_ok);
}
function $_mb_117(self, key, value) {
  $_mb_12(self, key, value);
}
function $_mb_65() {
  return $_mb_17();
}
function $_mb_118(self) {
  const _Error_ = self;
  const _inner = _Error_._0;
  const cause = $_mb_32(_inner);
  return !$_mb_28(cause) ? new $_mb_35(cause) : $_mb_34;
}
function $_mb_77(self, logger) {
  logger.method_table.method_0(logger.self, "@js.Error: ");
  const _Error_ = self;
  const _inner = _Error_._0;
  $_mb_78(logger, _inner);
  const _bind = $_mb_118(self);
  if (_bind.$tag === 1) {
    const _Some = _bind;
    const _cause_inner = _Some._0;
    logger.method_table.method_0(logger.self, "\n  caused by:\n");
    $_mb_78(logger, _cause_inner);
    return;
  } else {
    return;
  }
}
function $_mb_119(target, key) {
  return $_mb_103(target, key);
}
function $_mb_120(v) {
  return !$_mb_27(v) && !$_mb_28(v);
}
function $_mb_71(target, name, args) {
  return $_mb_112(target, name, args);
}
function $_mb_121(target, name, args) {
  $_mb_71(target, name, args);
}
function $_mb_72(name) {
  return $_mb_119($_mb_56, name);
}
function $_mb_122() {
  return $_mb_72("undefined");
}
function $_mb_123(target, key) {
  return $_mb_120(target) ? $_mb_119(target, key) : $_mb_122();
}
function $_mb_124(val, fallback) {
  return $_mb_30(val) ? val : fallback;
}
function $_mb_125(target, key) {
  return $_mb_124($_mb_123(target, key), "");
}
function $_mb_126(name, args) {
  return $_mb_114($_mb_72(name), args);
}
function $_mb_127(op) {
  return $_mb_116(op, undefined);
}
function $_mb_128(err) {
  _L: {
    if (err.$tag === 0) {
      const _Error_ = err;
      const _problem = _Error_._0;
      if ($_mb_120($_mb_123(_problem, "message"))) {
        return $_mb_125(_problem, "message");
      } else {
        break _L;
      }
    } else {
      break _L;
    }
  }
  return $_mb_44(err);
}
function $_mb_60(item) {
  return item;
}
function $_mb_68(item) {
  return item;
}
function $_mb_129(item) {
  return item;
}
function $_mb_62(item) {
  return item;
}
function $_mb_130(item) {
  return item;
}
function $_mb_61(fields) {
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
      $_mb_117(result, _key, _value);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function $_mb_131(item) {
  return $_mb_111($_mb_72("Boolean"), [item]);
}
function $_mb_132(item) {
  return $_mb_108($_mb_72("String"), [item]);
}
function $_mb_133(item) {
  return $_mb_113($_mb_72("Array"), "isArray", [item]);
}
function $_mb_134(item, limit) {
  if (!$_mb_133(item)) {
    return new $_mb_8([], 0);
  }
  const n = $_mb_102(item, "length");
  const _p$2 = n < limit ? n : limit;
  if (_p$2 <= 0) {
    return new $_mb_8([], 0);
  } else {
    const _p$3 = $_mb_100(_p$2);
    let _tmp = 0;
    while (true) {
      const _p$4 = _tmp;
      if (_p$4 < _p$2) {
        const _p$5 = $_mb_105(item, _p$4);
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
function $_mb_135(item) {
  return $_mb_110($_mb_72("Number"), [item]);
}
function $_mb_136(left, right) {
  if ($_mb_29(left) && $_mb_29(right)) {
    return $_mb_135(left) === $_mb_135(right);
  }
  return $_mb_113($_mb_72("Object"), "is", [left, right]);
}
function $_mb_137(left, right) {
  return $_mb_30(left) || $_mb_30(right) ? $_mb_60(`${$_mb_132(left)}${$_mb_132(right)}`) : $_mb_129($_mb_135(left) + $_mb_135(right));
}
function $_mb_138(value) {
  return $_mb_134($_mb_71($_mb_72("Array"), "from", [value]), 2147483647);
}
function $_mb_63(items) {
  return $_mb_60(items);
}
function $_mb_139(items) {
  return $_mb_71($_mb_63(items), "flat", []);
}
function $_mb_140(items) {
  return $_mb_71($_mb_72("Object"), "assign", items);
}
function $_mb_141(source, key) {
  return $_mb_120(source) ? $_mb_103(source, $_mb_132(key)) : $_mb_122();
}
function $_mb_142(target, key, value) {
  $_mb_106(target, key, value);
  return value;
}
function $_mb_143(item, other) {
  return $_mb_131(item) ? item : other();
}
function $_mb_144(item, other) {
  return $_mb_120(item) ? item : other();
}
function $_mb_145(item, next) {
  return $_mb_131(item) ? next() : item;
}
function $_mb_146(item, other) {
  return $_mb_28(item) ? other() : item;
}
function $_mb_147(callable, args) {
  return $_mb_107(callable, args);
}
function $_mb_148(value) {
  return $_mb_30(value) ? "string" : $_mb_26(value) ? "boolean" : $_mb_29(value) ? "number" : $_mb_28(value) ? "undefined" : $_mb_31(value) ? "symbol" : !$_mb_27(value) && $_mb_120($_mb_123(value, "call")) ? "function" : "object";
}
function $_mb_149(err) {
  return $_mb_61(new $_mb_1([{ _0: "message", _1: $_mb_60($_mb_128(err)) }], 1));
}
function $_mb_150(text, environment) {
  const canonical = $_mb_60((v_value) => $_mb_71($_mb_72("JSON"), "stringify", [v_value, $_mb_60((__value, x) => $_mb_131($_mb_145($_mb_145(x, () => $_mb_62($_mb_136($_mb_60($_mb_148(x)), $_mb_60("object")))), () => $_mb_62(!$_mb_131($_mb_71($_mb_72("Array"), "isArray", [x]))))) ? $_mb_71($_mb_72("Object"), "fromEntries", [$_mb_71($_mb_71($_mb_71($_mb_72("Object"), "keys", [x]), "sort", []), "map", [$_mb_60((k) => $_mb_63([k, $_mb_141(x, k)]))])]) : x)]));
  const same_value = $_mb_60((a, b) => $_mb_62($_mb_136($_mb_147(canonical, [a]), $_mb_147(canonical, [b]))));
  const object = $_mb_60((v_value) => $_mb_145($_mb_145($_mb_62(!!$_mb_131(v_value)), () => $_mb_62($_mb_136($_mb_60($_mb_148(v_value)), $_mb_60("object")))), () => $_mb_62(!$_mb_131($_mb_71($_mb_72("Array"), "isArray", [v_value])))));
  const fields = $_mb_63([$_mb_60("title"), $_mb_60("version"), $_mb_60("guidance"), $_mb_60("reason"), $_mb_60("applicability"), $_mb_60("invalidation")]);
  const texts = $_mb_63([$_mb_60("name"), $_mb_60("input"), $_mb_60("original"), $_mb_60("revised"), $_mb_60("required"), $_mb_60("forbidden")]);
  const limit = $_mb_68(524288);
  const check_text = $_mb_60((v_value, n) => $_mb_145($_mb_62($_mb_136($_mb_60($_mb_148(v_value)), $_mb_60("string"))), () => $_mb_62($_mb_135($_mb_119(v_value, "length")) <= $_mb_135(n))));
  const exact = $_mb_60((v_value, keys) => $_mb_145($_mb_145($_mb_147(object, [v_value]), () => $_mb_71($_mb_71($_mb_72("Object"), "keys", [v_value]), "every", [$_mb_60((k) => $_mb_71(keys, "includes", [k]))])), () => $_mb_71(keys, "every", [$_mb_60((k) => $_mb_71($_mb_72("Object"), "hasOwn", [v_value, k]))])));
  const source = $_mb_60((context) => {
    const group_32124 = $_mb_119(context, "binding");
    const original = $_mb_123(group_32124, "original");
    const record = $_mb_123(group_32124, "record");
    const current = $_mb_123(group_32124, "current");
    const head = $_mb_123(group_32124, "head");
    const accepted_reviews = $_mb_123(group_32124, "accepted_reviews");
    const reviews = $_mb_123(group_32124, "reviews");
    return $_mb_147(canonical, [$_mb_61(new $_mb_1([{ _0: "original", _1: original }, { _0: "record", _1: record }, { _0: "current", _1: current }, { _0: "head", _1: head }, { _0: "accepted_reviews", _1: accepted_reviews }, { _0: "reviews", _1: reviews }], 6))]);
  });
  const validate = $_mb_60((d) => {
    if ($_mb_131($_mb_143($_mb_143($_mb_143($_mb_143($_mb_143($_mb_143($_mb_143($_mb_62(!$_mb_131($_mb_147(exact, [d, $_mb_63([$_mb_60("schema"), $_mb_60("workspace"), $_mb_60("lesson_id"), $_mb_60("source"), $_mb_60("fields"), $_mb_60("rehearsal")])]))), () => $_mb_62(!$_mb_136($_mb_119(d, "schema"), $_mb_60("moonbook.correction-draft.v1")))), () => $_mb_62(!$_mb_131($_mb_147(check_text, [$_mb_119(d, "workspace"), $_mb_68(8192)])))), () => $_mb_62(!$_mb_131($_mb_71($_mb_119(d, "workspace"), "trim", [])))), () => $_mb_62(!$_mb_131($_mb_147(check_text, [$_mb_119(d, "lesson_id"), $_mb_68(1024)])))), () => $_mb_62(!$_mb_131($_mb_71($_mb_119(d, "lesson_id"), "trim", [])))), () => $_mb_62(!$_mb_131($_mb_147(check_text, [$_mb_119(d, "source"), $_mb_68(262144)])))), () => $_mb_62(!$_mb_131($_mb_119($_mb_119(d, "source"), "length")))))) {
      $panic("Saved correction has an unsupported format. It was not restored.");
    }
    if ($_mb_131($_mb_143($_mb_62(!$_mb_131($_mb_147(exact, [$_mb_119(d, "fields"), fields]))), () => $_mb_71(fields, "some", [$_mb_60((k) => $_mb_62(!$_mb_131($_mb_147(check_text, [$_mb_141($_mb_119(d, "fields"), k), $_mb_136(k, $_mb_60("reason")) ? $_mb_68(262144) : $_mb_68(8192)]))))])))) {
      $panic("Saved revision fields are malformed or oversized. Nothing was truncated.");
    }
    const r = $_mb_119(d, "rehearsal");
    if ($_mb_131($_mb_143($_mb_143($_mb_143($_mb_143($_mb_143($_mb_143($_mb_62(!$_mb_131($_mb_147(exact, [r, $_mb_63([$_mb_60("guidance"), $_mb_60("rationale"), $_mb_60("cases"), $_mb_60("intake")])]))), () => $_mb_62(!$_mb_131($_mb_147(check_text, [$_mb_119(r, "guidance"), $_mb_68(8192)])))), () => $_mb_62(!$_mb_131($_mb_147(check_text, [$_mb_119(r, "rationale"), $_mb_68(8192)])))), () => $_mb_62(!$_mb_131($_mb_147(check_text, [$_mb_119(r, "intake"), $_mb_68(131072)])))), () => $_mb_62(!$_mb_131($_mb_71($_mb_72("Array"), "isArray", [$_mb_119(r, "cases")])))), () => $_mb_62($_mb_135($_mb_119($_mb_119(r, "cases"), "length")) < 2)), () => $_mb_62($_mb_135($_mb_119($_mb_119(r, "cases"), "length")) > 6)))) {
      $panic("Saved rehearsal is malformed or oversized. Nothing was truncated.");
    }
    const _bind = $_mb_138($_mb_119(r, "cases"));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const c = _bind$3[_];
        if ($_mb_131($_mb_143($_mb_143($_mb_143($_mb_62(!$_mb_131($_mb_147(object, [c]))), () => $_mb_71($_mb_71($_mb_72("Object"), "keys", [c]), "some", [$_mb_60((k) => $_mb_62(!$_mb_131($_mb_71($_mb_63($_mb_139([$_mb_63([$_mb_60("kind")]), $_mb_130($_mb_71($_mb_72("Array"), "from", [texts])), $_mb_63([$_mb_60("retained_from")]), $_mb_63([$_mb_60("practice_from")])])), "includes", [k]))))])), () => $_mb_62(!$_mb_131($_mb_71($_mb_63([$_mb_60("useful"), $_mb_60("adverse")]), "includes", [$_mb_119(c, "kind")])))), () => $_mb_71(texts, "some", [$_mb_60((k) => $_mb_62(!$_mb_131($_mb_147(check_text, [$_mb_141(c, k), $_mb_136(k, $_mb_60("name")) ? $_mb_68(256) : $_mb_131($_mb_71($_mb_63([$_mb_60("required"), $_mb_60("forbidden")]), "includes", [k])) ? $_mb_68(5140) : $_mb_68(8192)]))))])))) {
          $panic("Saved case is malformed or oversized. Nothing was truncated.");
        }
        if ($_mb_131($_mb_145($_mb_71($_mb_72("Object"), "hasOwn", [c, $_mb_60("retained_from")]), () => $_mb_143($_mb_62(!$_mb_131($_mb_147(object, [$_mb_119(c, "retained_from")]))), () => $_mb_62($_mb_135($_mb_119($_mb_147(canonical, [$_mb_119(c, "retained_from")]), "length")) > 32768))))) {
          $panic("Saved retained-example reference is malformed.");
        }
        if ($_mb_131($_mb_71($_mb_72("Object"), "hasOwn", [c, $_mb_60("practice_from")]))) {
          const p = $_mb_119(c, "practice_from");
          if ($_mb_131($_mb_143($_mb_143($_mb_143($_mb_143($_mb_143($_mb_143($_mb_143($_mb_143($_mb_143($_mb_62(!$_mb_131($_mb_147(object, [p]))), () => $_mb_62(!$_mb_136($_mb_119(p, "schema"), $_mb_60("moonbook.practice-correction-source.v1")))), () => $_mb_62(!$_mb_136($_mb_119(p, "operator_reported"), $_mb_62(true)))), () => $_mb_62(!$_mb_136($_mb_119(p, "model_executed"), $_mb_62(false)))), () => $_mb_62(!$_mb_136($_mb_119(p, "exercise"), $_mb_119(c, "input")))), () => $_mb_62(!$_mb_136($_mb_119(p, "first_response"), $_mb_119(c, "original")))), () => $_mb_62(!$_mb_131($_mb_147(object, [$_mb_119(p, "lesson")])))), () => $_mb_62(!$_mb_131($_mb_147(check_text, [$_mb_119(p, "learner"), $_mb_68(256)])))), () => $_mb_71($_mb_63([$_mb_60("objective"), $_mb_60("exercise"), $_mb_60("first_response"), $_mb_60("after_feedback_response"), $_mb_60("feedback"), $_mb_60("next_practice")]), "some", [$_mb_60((k) => $_mb_62(!$_mb_131($_mb_147(check_text, [$_mb_141(p, k), $_mb_68(16384)]))))])), () => $_mb_62($_mb_135($_mb_119($_mb_147(canonical, [p]), "length")) > $_mb_135(limit))))) {
            $panic("Saved practice source is malformed or no longer matches its exact input and first response.");
          }
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if ($_mb_135($_mb_119($_mb_147(canonical, [d]), "length")) > $_mb_135(limit)) {
      $panic("Correction exceeds the 524288-character browser draft limit. Nothing was truncated.");
    }
    return d;
  });
  const parse = $_mb_60((raw) => {
    if ($_mb_131($_mb_143($_mb_62(!$_mb_136($_mb_60($_mb_148(raw)), $_mb_60("string"))), () => $_mb_62($_mb_135($_mb_119(raw, "length")) > $_mb_135(limit))))) {
      $panic("Saved correction is oversized or unreadable.");
    }
    return $_mb_147(validate, [$_mb_71($_mb_72("JSON"), "parse", [raw])]);
  });
  let _try_err;
  _L: {
    const _bind = $_mb_127(() => {
      const q = $_mb_71($_mb_72("JSON"), "parse", [text]);
      const operation = $_mb_123(q, "operation");
      const workspace = $_mb_123(q, "workspace");
      const lesson_id = $_mb_123(q, "lesson_id");
      const context = $_mb_123(q, "context");
      if ($_mb_131($_mb_143($_mb_143($_mb_143($_mb_62(!$_mb_131($_mb_147(check_text, [workspace, $_mb_68(8192)]))), () => $_mb_62(!$_mb_131($_mb_71(workspace, "trim", [])))), () => $_mb_62(!$_mb_131($_mb_147(check_text, [lesson_id, $_mb_68(1024)])))), () => $_mb_62(!$_mb_131($_mb_71(lesson_id, "trim", [])))))) {
        $panic("Open a saved Book workspace and exact lesson before using browser drafts.");
      }
      const key = $_mb_137($_mb_60("moonbook.correction-draft.v1:"), $_mb_147($_mb_72("encodeURIComponent"), [$_mb_147(canonical, [$_mb_61(new $_mb_1([{ _0: "workspace", _1: workspace }, { _0: "lesson_id", _1: lesson_id }], 2))])]));
      const storage = $_mb_119(environment, "localStorage");
      if (!$_mb_131(storage)) {
        $panic("Browser storage is unavailable. Keep this tab open; nothing was saved.");
      }
      const raw = $_mb_71(storage, "getItem", [key]);
      const inspect = $_mb_60(() => {
        if ($_mb_136(raw, $_mb_66)) {
          return $_mb_61(new $_mb_1([{ _0: "raw", _1: $_mb_66 }, { _0: "draft", _1: $_mb_66 }, { _0: "problem", _1: $_mb_60("") }, { _0: "notice", _1: $_mb_60("No correction is saved for this Book and lesson on this browser.") }], 4));
        }
        let _try_err$2;
        _L$2: {
          const _bind$2 = $_mb_127(() => {
            const draft = $_mb_147(parse, [raw]);
            if ($_mb_131($_mb_143($_mb_62(!$_mb_136($_mb_119(draft, "workspace"), workspace)), () => $_mb_62(!$_mb_136($_mb_119(draft, "lesson_id"), lesson_id))))) {
              $panic("Saved correction belongs to another Book or lesson.");
            }
            return $_mb_61(new $_mb_1([{ _0: "raw", _1: raw }, { _0: "draft", _1: draft }, { _0: "problem", _1: $_mb_60("") }, { _0: "notice", _1: $_mb_60("Saved correction found. Resume only into a fresh revision of the same current lesson, or replace it explicitly.") }], 4));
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
        const error = $_mb_149(_try_err$2);
        return $_mb_61(new $_mb_1([{ _0: "raw", _1: raw }, { _0: "draft", _1: $_mb_66 }, { _0: "problem", _1: $_mb_147($_mb_72("String"), [$_mb_143($_mb_119(error, "message"), () => error)]) }, { _0: "notice", _1: $_mb_60("The saved correction cannot be resumed. Your open work and saved bytes are kept.") }], 4));
      });
      if ($_mb_136(operation, $_mb_60("read"))) {
        return $_mb_71($_mb_72("JSON"), "stringify", [$_mb_61(new $_mb_1([{ _0: "recovery", _1: $_mb_147(inspect, []) }], 1))]);
      }
      const expected = $_mb_144($_mb_123($_mb_119(q, "recovery"), "raw"), () => $_mb_66);
      if (!$_mb_136(raw, expected)) {
        $panic("The saved correction changed or has not been checked. Check saved correction again before replacing, resuming or removing it. Your open work is kept.");
      }
      if ($_mb_136(operation, $_mb_60("forget"))) {
        if ($_mb_136(raw, $_mb_66)) {
          $panic("There is no checked saved correction to remove.");
        }
        $_mb_121(storage, "removeItem", [key]);
        if (!$_mb_136($_mb_71(storage, "getItem", [key]), $_mb_66)) {
          $panic("Browser storage did not confirm removal. Check saved correction again.");
        }
        return $_mb_71($_mb_72("JSON"), "stringify", [$_mb_61(new $_mb_1([{ _0: "recovery", _1: $_mb_61(new $_mb_1([{ _0: "raw", _1: $_mb_66 }, { _0: "draft", _1: $_mb_66 }, { _0: "problem", _1: $_mb_60("") }, { _0: "notice", _1: $_mb_60("Saved browser copy removed. Your open correction and accepted guidance are unchanged.") }], 4)) }], 1))]);
      }
      if ($_mb_131($_mb_143($_mb_62(!$_mb_131(context)), () => $_mb_62(!$_mb_136($_mb_119(context, "eligible"), $_mb_62(true)))))) {
        $panic("Refresh history and revise the exact current, named-human accepted lesson first.");
      }
      if ($_mb_136(operation, $_mb_60("save"))) {
        if ($_mb_131($_mb_143($_mb_62(!$_mb_131($_mb_119(q, "current"))), () => $_mb_62(!$_mb_131($_mb_119(q, "rehearsal")))))) {
          $panic("Start a current contrasting-case rehearsal before saving a browser correction draft.");
        }
        const r = $_mb_119(q, "rehearsal");
        const draft = $_mb_147(validate, [$_mb_61(new $_mb_1([{ _0: "schema", _1: $_mb_60("moonbook.correction-draft.v1") }, { _0: "workspace", _1: workspace }, { _0: "lesson_id", _1: lesson_id }, { _0: "source", _1: $_mb_147(source, [context]) }, { _0: "fields", _1: $_mb_71($_mb_72("Object"), "fromEntries", [$_mb_71(fields, "map", [$_mb_60((k) => $_mb_63([k, $_mb_141($_mb_119(q, "fields"), k)]))])]) }, { _0: "rehearsal", _1: $_mb_61(new $_mb_1([{ _0: "guidance", _1: $_mb_119(r, "guidance") }, { _0: "rationale", _1: $_mb_119(r, "rationale") }, { _0: "cases", _1: $_mb_71($_mb_119(r, "cases"), "map", [$_mb_60((c) => $_mb_140([$_mb_61(new $_mb_1([{ _0: "kind", _1: $_mb_119(c, "kind") }], 1)), $_mb_71($_mb_72("Object"), "fromEntries", [$_mb_71(texts, "map", [$_mb_60((k) => $_mb_63([k, $_mb_141(c, k)]))])]), $_mb_61(new $_mb_1([], 0)), $_mb_131($_mb_119(c, "retained_from")) ? $_mb_61(new $_mb_1([{ _0: "retained_from", _1: $_mb_119(c, "retained_from") }], 1)) : $_mb_61(new $_mb_1([], 0)), $_mb_61(new $_mb_1([], 0)), $_mb_131($_mb_119(c, "practice_from")) ? $_mb_61(new $_mb_1([{ _0: "practice_from", _1: $_mb_119(c, "practice_from") }], 1)) : $_mb_61(new $_mb_1([], 0)), $_mb_61(new $_mb_1([], 0))]))]) }, { _0: "intake", _1: $_mb_144($_mb_123($_mb_119(r, "intake"), "text"), () => $_mb_60("")) }], 4)) }], 6))]);
        const saved = $_mb_147(canonical, [draft]);
        $_mb_121(storage, "setItem", [key, saved]);
        if (!$_mb_136($_mb_71(storage, "getItem", [key]), saved)) {
          $panic("Browser storage did not confirm this save. Keep this tab open and check the saved copy.");
        }
        return $_mb_71($_mb_72("JSON"), "stringify", [$_mb_61(new $_mb_1([{ _0: "recovery", _1: $_mb_61(new $_mb_1([{ _0: "raw", _1: saved }, { _0: "draft", _1: draft }, { _0: "problem", _1: $_mb_60("") }, { _0: "notice", _1: $_mb_60("Correction draft saved on this browser. Resume from this lesson history after reload; compare and stage again before named-human review.") }], 4)) }], 1))]);
      }
      if ($_mb_136(operation, $_mb_60("resume"))) {
        if ($_mb_131($_mb_143($_mb_62(!$_mb_131($_mb_119(q, "pristine"))), () => $_mb_62(!$_mb_136($_mb_119(q, "rehearsal"), $_mb_66))))) {
          $panic("Close your open change draft and start a fresh revision before resuming. Your current edits were not replaced.");
        }
        if ($_mb_136(raw, $_mb_66)) {
          $panic("There is no saved correction to resume.");
        }
        const d = $_mb_147(parse, [raw]);
        if ($_mb_131($_mb_143($_mb_143($_mb_62(!$_mb_136($_mb_119(d, "workspace"), workspace)), () => $_mb_62(!$_mb_136($_mb_119(d, "lesson_id"), lesson_id))), () => $_mb_62(!$_mb_136($_mb_119(d, "source"), $_mb_147(source, [context])))))) {
          $panic("The lesson, current version, history or reviews changed. Saved correction is kept, but cannot be resumed against different accepted guidance.");
        }
        const retained = $_mb_144($_mb_123($_mb_119(q, "retained"), "items"), () => $_mb_63([]));
        const _bind$2 = $_mb_138($_mb_119($_mb_119(d, "rehearsal"), "cases"));
        const _bind$3 = _bind$2.len;
        const _bind$4 = _bind$2.buf;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind$3) {
            const c = _bind$4[_];
            if ($_mb_131($_mb_119(c, "retained_from"))) {
              const original = $_mb_71(retained, "find", [$_mb_60((v_value) => $_mb_147(same_value, [$_mb_119(v_value, "retained_from"), $_mb_119(c, "retained_from")]))]);
              if ($_mb_131($_mb_143($_mb_143($_mb_62(!$_mb_131(original)), () => $_mb_62(!$_mb_136($_mb_119(c, "kind"), $_mb_60("useful")))), () => $_mb_62(!$_mb_131($_mb_71($_mb_63([$_mb_60("name"), $_mb_60("input"), $_mb_60("original"), $_mb_60("required"), $_mb_60("forbidden")]), "every", [$_mb_60((k) => $_mb_62($_mb_136($_mb_141(original, k), $_mb_141(c, k))))])))))) {
                $panic("A saved retained example no longer matches current lesson evidence. Nothing was restored.");
              }
            }
            _tmp = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$5 = $_mb_138($_mb_119($_mb_119(d, "rehearsal"), "cases"));
        const _bind$6 = _bind$5.len;
        const _bind$7 = _bind$5.buf;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$6) {
            const c = _bind$7[_];
            if ($_mb_131($_mb_145($_mb_119(c, "practice_from"), () => $_mb_143($_mb_62(!$_mb_131($_mb_147(same_value, [$_mb_119($_mb_119($_mb_119(c, "practice_from"), "lesson"), "reference"), $_mb_119($_mb_119(context, "binding"), "original")]))), () => $_mb_62(!$_mb_136($_mb_119($_mb_119($_mb_119(c, "practice_from"), "lesson"), "guidance"), $_mb_119(context, "original_guidance"))))))) {
              $panic("Saved practice belongs to different original guidance. Nothing was restored.");
            }
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const binding = $_mb_140([$_mb_61(new $_mb_1([], 0)), $_mb_119(context, "binding"), $_mb_61(new $_mb_1([{ _0: "fields", _1: $_mb_71($_mb_72("Object"), "fromEntries", [$_mb_71($_mb_63([$_mb_60("guidance"), $_mb_60("reason"), $_mb_60("applicability"), $_mb_60("invalidation")]), "map", [$_mb_60((k) => $_mb_63([k, $_mb_141($_mb_119(d, "fields"), k)]))])]) }], 1))]);
        const rehearsal = $_mb_61(new $_mb_1([{ _0: "revision", _1: $_mb_68(0) }, { _0: "binding", _1: binding }, { _0: "guidance", _1: $_mb_119($_mb_119(d, "rehearsal"), "guidance") }, { _0: "rationale", _1: $_mb_119($_mb_119(d, "rehearsal"), "rationale") }, { _0: "cases", _1: $_mb_71($_mb_119($_mb_119(d, "rehearsal"), "cases"), "map", [$_mb_60((c, i) => $_mb_140([$_mb_61(new $_mb_1([{ _0: "id", _1: $_mb_137($_mb_60("case-"), $_mb_137(i, $_mb_68(1))) }], 1)), c, $_mb_61(new $_mb_1([], 0))]))]) }, { _0: "next_id", _1: $_mb_137($_mb_119($_mb_119($_mb_119(d, "rehearsal"), "cases"), "length"), $_mb_68(1)) }, { _0: "preview", _1: $_mb_66 }, { _0: "staged", _1: $_mb_62(false) }, { _0: "intake", _1: $_mb_61(new $_mb_1([{ _0: "text", _1: $_mb_119($_mb_119(d, "rehearsal"), "intake") }, { _0: "preview", _1: $_mb_66 }, { _0: "input_error", _1: $_mb_60("") }], 3)) }], 9));
        return $_mb_71($_mb_72("JSON"), "stringify", [$_mb_61(new $_mb_1([{ _0: "fields", _1: $_mb_119(d, "fields") }, { _0: "rehearsal", _1: rehearsal }, { _0: "recovery", _1: $_mb_61(new $_mb_1([{ _0: "raw", _1: raw }, { _0: "draft", _1: d }, { _0: "problem", _1: $_mb_60("") }, { _0: "notice", _1: $_mb_60("Correction resumed as editable text. Compare the supplied cases and stage again before saving for named-human review. The saved browser copy remains available.") }], 4)) }], 3))]);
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
  const error = $_mb_149(_try_err);
  return $_mb_71($_mb_72("JSON"), "stringify", [$_mb_61(new $_mb_1([{ _0: "error", _1: $_mb_137($_mb_60("Browser correction: "), $_mb_147($_mb_72("String"), [$_mb_143($_mb_119(error, "message"), () => error)])) }], 1))]);
}
function $_mb_151(_tmp) {
  return createRequire$725(_tmp);
}
function $_mb_152(item, path) {
  let node = item;
  const _it = $_mb_99(path, $_mb_55);
  while (true) {
    const _bind = $_mb_80(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _key = _Some;
      node = $_mb_119(node, $_mb_82(_key));
      continue;
    }
  }
  return node;
}
function $_mb_58(path) {
  const load = $_mb_151($_mb_104($_mb_152($_mb_72("process"), "argv"), 1));
  return $_mb_109(load, [path]);
}
function $_mb_153() {
  const data = $_mb_126("Map", []);
  const blocked = new $_mb_36($_mb_62(false));
  const writes = new $_mb_36($_mb_68(0));
  const storage = $_mb_61(new $_mb_1([{ _0: "getItem", _1: $_mb_60((k) => {
    if ($_mb_131(blocked.val)) {
      $panic($_mb_132($_mb_147($_mb_72("Error"), [$_mb_60("Storage denied")])));
    }
    return $_mb_144($_mb_71(data, "get", [k]), () => $_mb_66);
  }) }, { _0: "setItem", _1: $_mb_60((k, v_value) => {
    if ($_mb_131(blocked.val)) {
      $panic($_mb_132($_mb_147($_mb_72("Error"), [$_mb_60("Quota exceeded")])));
    }
    writes.val = $_mb_137(writes.val, $_mb_68(1));
    writes.val;
    $_mb_71(data, "set", [k, v_value]);
    return $_mb_122();
  }) }, { _0: "removeItem", _1: $_mb_60((k) => {
    if ($_mb_131(blocked.val)) {
      $panic($_mb_132($_mb_147($_mb_72("Error"), [$_mb_60("Storage denied")])));
    }
    $_mb_71(data, "delete", [k]);
    return $_mb_122();
  }) }], 3));
  const fn_value = $_mb_60((text) => $_mb_150(text, $_mb_61(new $_mb_1([{ _0: "localStorage", _1: storage }], 1))));
  const call = $_mb_60((operation, arg_1) => {
    const extra = $_mb_146(arg_1, () => $_mb_61(new $_mb_1([], 0)));
    return $_mb_71($_mb_72("JSON"), "parse", [$_mb_147(fn_value, [$_mb_71($_mb_72("JSON"), "stringify", [$_mb_140([$_mb_61(new $_mb_1([{ _0: "operation", _1: operation }, { _0: "workspace", _1: $_mb_60("/books/a") }, { _0: "lesson_id", _1: $_mb_60("lesson") }, { _0: "context", _1: $_mb_147($_mb_59, []) }, { _0: "fields", _1: $_mb_147($_mb_64, []) }, { _0: "current", _1: $_mb_62(true) }, { _0: "pristine", _1: $_mb_62(true) }, { _0: "rehearsal", _1: $_mb_147($_mb_67, []) }, { _0: "recovery", _1: $_mb_66 }, { _0: "retained", _1: $_mb_61(new $_mb_1([{ _0: "items", _1: $_mb_63([]) }], 1)) }], 10)), extra, $_mb_61(new $_mb_1([], 0))])])])]);
  });
  return $_mb_61(new $_mb_1([{ _0: "call", _1: call }, { _0: "data", _1: data }, { _0: "block", _1: $_mb_60((v_value) => {
    blocked.val = v_value;
    blocked.val;
    return $_mb_122();
  }) }, { _0: "writes", _1: $_mb_60(() => writes.val) }], 4));
}
function $_mb_154() {
  const f = $_mb_153();
  const saved = $_mb_71(f, "call", [$_mb_60("save")]);
  $_mb_71($_mb_69, "equal", [$_mb_123(saved, "error"), $_mb_122()]);
  $_mb_71($_mb_69, "equal", [$_mb_71(f, "writes", []), $_mb_68(1)]);
  const checked = $_mb_71(f, "call", [$_mb_60("read")]);
  $_mb_71($_mb_69, "equal", [$_mb_123($_mb_123($_mb_123($_mb_123(checked, "recovery"), "draft"), "fields"), "title"), $_mb_60("Correction 東京 <&>")]);
  const ctx = $_mb_147($_mb_59, []);
  $_mb_142($_mb_123(ctx, "binding"), "change_id", $_mb_60("new-change"));
  $_mb_142($_mb_123(ctx, "binding"), "rehearsal_epoch", $_mb_60("new-epoch"));
  const resumed = $_mb_71(f, "call", [$_mb_60("resume"), $_mb_61(new $_mb_1([{ _0: "rehearsal", _1: $_mb_66 }, { _0: "recovery", _1: $_mb_123(checked, "recovery") }, { _0: "context", _1: ctx }], 3))]);
  $_mb_71($_mb_69, "equal", [$_mb_123(resumed, "error"), $_mb_122()]);
  $_mb_71($_mb_69, "deepEqual", [$_mb_123(resumed, "fields"), $_mb_147($_mb_64, [])]);
  $_mb_71($_mb_69, "equal", [$_mb_123($_mb_123(resumed, "rehearsal"), "guidance"), $_mb_123($_mb_147($_mb_67, []), "guidance")]);
  $_mb_71($_mb_69, "equal", [$_mb_123($_mb_141($_mb_123($_mb_123(resumed, "rehearsal"), "cases"), $_mb_68(1)), "id"), $_mb_60("case-2")]);
  $_mb_71($_mb_69, "equal", [$_mb_123($_mb_123($_mb_123(resumed, "rehearsal"), "binding"), "change_id"), $_mb_60("new-change")]);
  $_mb_71($_mb_69, "equal", [$_mb_123($_mb_123($_mb_123(resumed, "rehearsal"), "binding"), "rehearsal_epoch"), $_mb_60("new-epoch")]);
  $_mb_71($_mb_69, "equal", [$_mb_123($_mb_123(resumed, "rehearsal"), "preview"), $_mb_66]);
  $_mb_71($_mb_69, "equal", [$_mb_123($_mb_123(resumed, "rehearsal"), "staged"), $_mb_62(false)]);
  $_mb_71($_mb_69, "equal", [$_mb_123($_mb_123($_mb_123(resumed, "rehearsal"), "intake"), "preview"), $_mb_66]);
  $_mb_71($_mb_69, "equal", [$_mb_123($_mb_123($_mb_123(resumed, "rehearsal"), "intake"), "text"), $_mb_60("CSV not imported yet")]);
  $_mb_71($_mb_69, "equal", [$_mb_71(f, "writes", []), $_mb_68(1)]);
  const raw = $_mb_141($_mb_63($_mb_139([$_mb_130($_mb_71($_mb_72("Array"), "from", [$_mb_71($_mb_123(f, "data"), "values", [])]))])), $_mb_68(0));
  $_mb_147($_mb_69, [$_mb_62(!$_mb_131($_mb_71(raw, "includes", [$_mb_60("activation_authorized")])))]);
  $_mb_147($_mb_69, [$_mb_62(!$_mb_131($_mb_71(raw, "includes", [$_mb_60("first-change")])))]);
  $_mb_147($_mb_69, [$_mb_62(!$_mb_131($_mb_71(raw, "includes", [$_mb_60("first-epoch")])))]);
  return $_mb_122();
}
function $_mb_155() {
  const f = $_mb_153();
  const r = $_mb_147($_mb_67, []);
  $_mb_142($_mb_141($_mb_123(r, "cases"), $_mb_68(1)), "revised", $_mb_60(""));
  $_mb_142($_mb_141($_mb_123(r, "cases"), $_mb_68(1)), "required", $_mb_60(""));
  $_mb_142(r, "guidance", $_mb_60("  Draft 東京\n<&>  "));
  const saved = $_mb_71(f, "call", [$_mb_60("save"), $_mb_61(new $_mb_1([{ _0: "rehearsal", _1: r }], 1))]);
  const resumed = $_mb_71(f, "call", [$_mb_60("resume"), $_mb_61(new $_mb_1([{ _0: "rehearsal", _1: $_mb_66 }, { _0: "recovery", _1: $_mb_123(saved, "recovery") }], 2))]);
  $_mb_71($_mb_69, "equal", [$_mb_123($_mb_141($_mb_123($_mb_123(resumed, "rehearsal"), "cases"), $_mb_68(1)), "revised"), $_mb_60("")]);
  $_mb_71($_mb_69, "equal", [$_mb_123($_mb_123(resumed, "rehearsal"), "guidance"), $_mb_123(r, "guidance")]);
  return $_mb_122();
}
function $_mb_156() {
  const f = $_mb_153();
  $_mb_71(f, "call", [$_mb_60("save")]);
  $_mb_71($_mb_69, "equal", [$_mb_123($_mb_123($_mb_71(f, "call", [$_mb_60("read"), $_mb_61(new $_mb_1([{ _0: "workspace", _1: $_mb_60("/books/b") }], 1))]), "recovery"), "raw"), $_mb_66]);
  $_mb_71($_mb_69, "equal", [$_mb_123($_mb_123($_mb_71(f, "call", [$_mb_60("read"), $_mb_61(new $_mb_1([{ _0: "lesson_id", _1: $_mb_60("other") }], 1))]), "recovery"), "raw"), $_mb_66]);
  return $_mb_122();
}
function $_mb_157() {
  const f = $_mb_153();
  const saved = $_mb_71(f, "call", [$_mb_60("save")]);
  const before = $_mb_141($_mb_63($_mb_139([$_mb_130($_mb_71($_mb_72("Array"), "from", [$_mb_71($_mb_123(f, "data"), "values", [])]))])), $_mb_68(0));
  $_mb_71($_mb_69, "match", [$_mb_123($_mb_71(f, "call", [$_mb_60("save")]), "error"), $_mb_126("RegExp", [$_mb_60("has not been checked"), $_mb_60("")])]);
  $_mb_71($_mb_69, "equal", [$_mb_141($_mb_63($_mb_139([$_mb_130($_mb_71($_mb_72("Array"), "from", [$_mb_71($_mb_123(f, "data"), "values", [])]))])), $_mb_68(0)), before]);
  const r = $_mb_147($_mb_67, []);
  $_mb_142(r, "rationale", $_mb_60("new rationale"));
  const next = $_mb_71(f, "call", [$_mb_60("save"), $_mb_61(new $_mb_1([{ _0: "recovery", _1: $_mb_123(saved, "recovery") }, { _0: "rehearsal", _1: r }], 2))]);
  $_mb_71($_mb_69, "equal", [$_mb_123($_mb_123($_mb_123($_mb_123(next, "recovery"), "draft"), "rehearsal"), "rationale"), $_mb_60("new rationale")]);
  $_mb_71($_mb_69, "equal", [$_mb_71(f, "writes", []), $_mb_68(2)]);
  return $_mb_122();
}
function $_mb_158() {
  const f = $_mb_153();
  const saved = $_mb_71(f, "call", [$_mb_60("save")]);
  const r = $_mb_147($_mb_67, []);
  $_mb_142(r, "guidance", $_mb_60("another tab"));
  const newer = $_mb_71(f, "call", [$_mb_60("save"), $_mb_61(new $_mb_1([{ _0: "recovery", _1: $_mb_123(saved, "recovery") }, { _0: "rehearsal", _1: r }], 2))]);
  const _bind = $_mb_138($_mb_63([$_mb_60("save"), $_mb_60("resume"), $_mb_60("forget")]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const operation = _bind$3[_];
      $_mb_71($_mb_69, "match", [$_mb_123($_mb_71(f, "call", [operation, $_mb_61(new $_mb_1([{ _0: "recovery", _1: $_mb_123(saved, "recovery") }, { _0: "rehearsal", _1: $_mb_131($_mb_62($_mb_136(operation, $_mb_60("resume")))) ? $_mb_66 : $_mb_147($_mb_67, []) }], 2))]), "error"), $_mb_126("RegExp", [$_mb_60("changed"), $_mb_60("")])]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  $_mb_71($_mb_69, "equal", [$_mb_141($_mb_63($_mb_139([$_mb_130($_mb_71($_mb_72("Array"), "from", [$_mb_71($_mb_123(f, "data"), "values", [])]))])), $_mb_68(0)), $_mb_123($_mb_123(newer, "recovery"), "raw")]);
  return $_mb_122();
}
function $_mb_159() {
  const f = $_mb_153();
  const saved = $_mb_71(f, "call", [$_mb_60("save")]);
  $_mb_71($_mb_69, "equal", [$_mb_123($_mb_123($_mb_71(f, "call", [$_mb_60("save"), $_mb_61(new $_mb_1([{ _0: "recovery", _1: $_mb_123(saved, "recovery") }], 1))]), "recovery"), "raw"), $_mb_123($_mb_123(saved, "recovery"), "raw")]);
  const before = $_mb_147($_mb_67, []);
  const result = $_mb_71(f, "call", [$_mb_60("forget"), $_mb_61(new $_mb_1([{ _0: "recovery", _1: $_mb_123(saved, "recovery") }, { _0: "rehearsal", _1: before }], 2))]);
  $_mb_71($_mb_69, "equal", [$_mb_123($_mb_123(result, "recovery"), "raw"), $_mb_66]);
  $_mb_71($_mb_69, "deepEqual", [before, $_mb_147($_mb_67, [])]);
  $_mb_71($_mb_69, "equal", [$_mb_123($_mb_123(f, "data"), "size"), $_mb_68(0)]);
  $_mb_71($_mb_69, "match", [$_mb_123($_mb_71(f, "call", [$_mb_60("forget"), $_mb_61(new $_mb_1([{ _0: "recovery", _1: $_mb_123(saved, "recovery") }], 1))]), "error"), $_mb_126("RegExp", [$_mb_60("changed"), $_mb_60("")])]);
  return $_mb_122();
}
function $_mb_160() {
  const f = $_mb_153();
  const saved = $_mb_71(f, "call", [$_mb_60("save")]);
  const _bind = $_mb_138($_mb_63([$_mb_61(new $_mb_1([{ _0: "rehearsal", _1: $_mb_147($_mb_67, []) }], 1)), $_mb_61(new $_mb_1([{ _0: "rehearsal", _1: $_mb_66 }, { _0: "pristine", _1: $_mb_62(false) }], 2))]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const extra = _bind$3[_];
      $_mb_71($_mb_69, "match", [$_mb_123($_mb_71(f, "call", [$_mb_60("resume"), $_mb_140([$_mb_61(new $_mb_1([{ _0: "recovery", _1: $_mb_123(saved, "recovery") }], 1)), extra, $_mb_61(new $_mb_1([], 0))])]), "error"), $_mb_126("RegExp", [$_mb_60("current edits were not replaced"), $_mb_60("")])]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_122();
}
function $_mb_161() {
  const _bind = $_mb_138($_mb_63([$_mb_60("record"), $_mb_60("original"), $_mb_60("current"), $_mb_60("head"), $_mb_60("accepted_reviews"), $_mb_60("reviews")]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const key = _bind$3[_];
      const f = $_mb_153();
      const saved = $_mb_71(f, "call", [$_mb_60("save")]);
      const ctx = $_mb_147($_mb_59, []);
      $_mb_142($_mb_123(ctx, "binding"), $_mb_132(key), $_mb_60("changed"));
      const result = $_mb_71(f, "call", [$_mb_60("resume"), $_mb_61(new $_mb_1([{ _0: "context", _1: ctx }, { _0: "rehearsal", _1: $_mb_66 }, { _0: "recovery", _1: $_mb_123(saved, "recovery") }], 3))]);
      $_mb_71($_mb_69, "match", [$_mb_123(result, "error"), $_mb_126("RegExp", [$_mb_60("changed"), $_mb_60("")])]);
      $_mb_71($_mb_69, "equal", [$_mb_123(result, "rehearsal"), $_mb_122()]);
      $_mb_71($_mb_69, "equal", [$_mb_123($_mb_123(f, "data"), "size"), $_mb_68(1)]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_122();
}
function $_mb_162() {
  const f = $_mb_153();
  const ctx = $_mb_147($_mb_59, []);
  $_mb_142(ctx, "eligible", $_mb_62(false));
  $_mb_71($_mb_69, "match", [$_mb_123($_mb_71(f, "call", [$_mb_60("save"), $_mb_61(new $_mb_1([{ _0: "context", _1: ctx }], 1))]), "error"), $_mb_126("RegExp", [$_mb_60("named-human"), $_mb_60("")])]);
  $_mb_71($_mb_69, "match", [$_mb_123($_mb_71(f, "call", [$_mb_60("save"), $_mb_61(new $_mb_1([{ _0: "current", _1: $_mb_62(false) }], 1))]), "error"), $_mb_126("RegExp", [$_mb_60("current contrasting"), $_mb_60("")])]);
  $_mb_71($_mb_69, "equal", [$_mb_123($_mb_123(f, "data"), "size"), $_mb_68(0)]);
  return $_mb_122();
}
function $_mb_163() {
  const _bind = $_mb_138($_mb_63([$_mb_60(() => $_mb_60("{")), $_mb_60((d) => $_mb_71($_mb_72("JSON"), "stringify", [$_mb_140([$_mb_61(new $_mb_1([], 0)), d, $_mb_61(new $_mb_1([{ _0: "schema", _1: $_mb_60("v9") }], 1))])])), $_mb_60((d) => $_mb_71($_mb_72("JSON"), "stringify", [$_mb_140([$_mb_61(new $_mb_1([], 0)), d, $_mb_61(new $_mb_1([{ _0: "accepted", _1: $_mb_62(true) }], 1))])])), $_mb_60((d) => {
    $_mb_142($_mb_123(d, "rehearsal"), "preview", $_mb_61(new $_mb_1([{ _0: "ready", _1: $_mb_62(true) }], 1)));
    return $_mb_71($_mb_72("JSON"), "stringify", [d]);
  }), $_mb_60((d) => {
    $_mb_142($_mb_141($_mb_123($_mb_123(d, "rehearsal"), "cases"), $_mb_68(0)), "input", $_mb_71($_mb_60("x"), "repeat", [$_mb_68(8193)]));
    return $_mb_71($_mb_72("JSON"), "stringify", [d]);
  }), $_mb_60(() => $_mb_71($_mb_60("x"), "repeat", [$_mb_68(524289)]))]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const mutate = _bind$3[_];
      const f = $_mb_153();
      const saved = $_mb_71(f, "call", [$_mb_60("save")]);
      const key = $_mb_141($_mb_63($_mb_139([$_mb_130($_mb_71($_mb_72("Array"), "from", [$_mb_71($_mb_123(f, "data"), "keys", [])]))])), $_mb_68(0));
      const raw = $_mb_147(mutate, [$_mb_147($_mb_70, [$_mb_123($_mb_123(saved, "recovery"), "draft")])]);
      $_mb_71($_mb_123(f, "data"), "set", [key, raw]);
      const checked = $_mb_71(f, "call", [$_mb_60("read")]);
      $_mb_71($_mb_69, "equal", [$_mb_123($_mb_123(checked, "recovery"), "draft"), $_mb_66]);
      $_mb_147($_mb_69, [$_mb_123($_mb_123(checked, "recovery"), "problem")]);
      $_mb_71($_mb_69, "equal", [$_mb_123($_mb_71(f, "call", [$_mb_60("resume"), $_mb_61(new $_mb_1([{ _0: "rehearsal", _1: $_mb_66 }, { _0: "recovery", _1: $_mb_123(checked, "recovery") }], 2))]), "rehearsal"), $_mb_122()]);
      $_mb_71($_mb_69, "equal", [$_mb_71($_mb_123(f, "data"), "get", [key]), raw]);
      $_mb_71($_mb_69, "equal", [$_mb_123($_mb_123($_mb_71(f, "call", [$_mb_60("forget"), $_mb_61(new $_mb_1([{ _0: "recovery", _1: $_mb_123(checked, "recovery") }], 1))]), "recovery"), "raw"), $_mb_66]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_122();
}
function $_mb_164() {
  const f = $_mb_153();
  const saved = $_mb_71(f, "call", [$_mb_60("save")]);
  const key = $_mb_141($_mb_63($_mb_139([$_mb_130($_mb_71($_mb_72("Array"), "from", [$_mb_71($_mb_123(f, "data"), "keys", [])]))])), $_mb_68(0));
  const d = $_mb_147($_mb_70, [$_mb_123($_mb_123(saved, "recovery"), "draft")]);
  $_mb_142(d, "workspace", $_mb_60("/books/other"));
  $_mb_71($_mb_123(f, "data"), "set", [key, $_mb_71($_mb_72("JSON"), "stringify", [d])]);
  const checked = $_mb_71(f, "call", [$_mb_60("read")]);
  $_mb_71($_mb_69, "equal", [$_mb_123($_mb_123(checked, "recovery"), "draft"), $_mb_66]);
  $_mb_71($_mb_69, "match", [$_mb_123($_mb_123(checked, "recovery"), "problem"), $_mb_126("RegExp", [$_mb_60("another Book"), $_mb_60("")])]);
  return $_mb_122();
}
function $_mb_165() {
  const f = $_mb_153();
  $_mb_71(f, "block", [$_mb_62(true)]);
  const _bind = $_mb_138($_mb_63([$_mb_60("save"), $_mb_60("read"), $_mb_60("resume"), $_mb_60("forget")]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const op = _bind$3[_];
      $_mb_147($_mb_69, [$_mb_123($_mb_71(f, "call", [op]), "error")]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  $_mb_71($_mb_69, "equal", [$_mb_123($_mb_123(f, "data"), "size"), $_mb_68(0)]);
  $_mb_71($_mb_69, "equal", [$_mb_71(f, "writes", []), $_mb_68(0)]);
  return $_mb_122();
}
function $_mb_166() {
  const f = $_mb_153();
  const r = $_mb_147($_mb_67, []);
  $_mb_142($_mb_141($_mb_123(r, "cases"), $_mb_68(0)), "retained_from", $_mb_61(new $_mb_1([{ _0: "lesson", _1: $_mb_61(new $_mb_1([{ _0: "record_digest", _1: $_mb_60("exact") }], 1)) }, { _0: "source_kind", _1: $_mb_60("single_example") }], 2)));
  const saved = $_mb_71(f, "call", [$_mb_60("save"), $_mb_61(new $_mb_1([{ _0: "rehearsal", _1: r }], 1))]);
  $_mb_71($_mb_69, "match", [$_mb_123($_mb_71(f, "call", [$_mb_60("resume"), $_mb_61(new $_mb_1([{ _0: "recovery", _1: $_mb_123(saved, "recovery") }, { _0: "rehearsal", _1: $_mb_66 }], 2))]), "error"), $_mb_126("RegExp", [$_mb_60("retained example"), $_mb_60("")])]);
  const original = $_mb_147($_mb_70, [$_mb_141($_mb_123(r, "cases"), $_mb_68(0))]);
  $_mb_71($_mb_72("Reflect"), "deleteProperty", [original, $_mb_60("revised")]);
  const ok = $_mb_71(f, "call", [$_mb_60("resume"), $_mb_61(new $_mb_1([{ _0: "recovery", _1: $_mb_123(saved, "recovery") }, { _0: "rehearsal", _1: $_mb_66 }, { _0: "retained", _1: $_mb_61(new $_mb_1([{ _0: "items", _1: $_mb_63([original]) }], 1)) }], 3))]);
  $_mb_71($_mb_69, "equal", [$_mb_123(ok, "error"), $_mb_122()]);
  $_mb_142(original, "original", $_mb_60("tampered"));
  $_mb_71($_mb_69, "match", [$_mb_123($_mb_71(f, "call", [$_mb_60("resume"), $_mb_61(new $_mb_1([{ _0: "recovery", _1: $_mb_123(saved, "recovery") }, { _0: "rehearsal", _1: $_mb_66 }, { _0: "retained", _1: $_mb_61(new $_mb_1([{ _0: "items", _1: $_mb_63([original]) }], 1)) }], 3))]), "error"), $_mb_126("RegExp", [$_mb_60("retained example"), $_mb_60("")])]);
  return $_mb_122();
}
function $_mb_167() {
  const _bind = $_mb_138($_mb_63([$_mb_60((r) => $_mb_142(r, "guidance", $_mb_71($_mb_60("x"), "repeat", [$_mb_68(8193)]))), $_mb_60((r) => $_mb_142($_mb_141($_mb_123(r, "cases"), $_mb_68(0)), "name", $_mb_71($_mb_60("x"), "repeat", [$_mb_68(257)]))), $_mb_60((r) => $_mb_142($_mb_141($_mb_123(r, "cases"), $_mb_68(0)), "kind", $_mb_60("accepted"))), $_mb_60((r) => $_mb_71($_mb_123(r, "cases"), "pop", [])), $_mb_60((r) => $_mb_142($_mb_123(r, "intake"), "text", $_mb_71($_mb_60("x"), "repeat", [$_mb_68(131073)])))]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const mutate = _bind$3[_];
      const f = $_mb_153();
      const r = $_mb_147($_mb_67, []);
      $_mb_147(mutate, [r]);
      $_mb_147($_mb_69, [$_mb_123($_mb_71(f, "call", [$_mb_60("save"), $_mb_61(new $_mb_1([{ _0: "rehearsal", _1: r }], 1))]), "error")]);
      $_mb_71($_mb_69, "equal", [$_mb_123($_mb_123(f, "data"), "size"), $_mb_68(0)]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_122();
}
(() => {
  $_mb_147($_mb_57, [$_mb_60("explicit save and reload resume exact authoring, with fresh ownership and no carried authority"), $_mb_60($_mb_154)]);
  $_mb_147($_mb_57, [$_mb_60("incomplete case and Unicode remain exact and can be completed later"), $_mb_60($_mb_155)]);
  $_mb_147($_mb_57, [$_mb_60("separate Book workspaces and lesson identities have separate slots"), $_mb_60($_mb_156)]);
  $_mb_147($_mb_57, [$_mb_60("save will not overwrite an unchecked copy; checked explicit replace works"), $_mb_60($_mb_157)]);
  $_mb_147($_mb_57, [$_mb_60("another tab save invalidates old resume, replace, and forget; bytes and live draft stay intact"), $_mb_60($_mb_158)]);
  $_mb_147($_mb_57, [$_mb_60("repeat checked save is idempotent and remove preserves the caller draft"), $_mb_60($_mb_159)]);
  $_mb_147($_mb_57, [$_mb_60("active or independently edited fresh revisions cannot be clobbered by resume"), $_mb_60($_mb_160)]);
  $_mb_147($_mb_57, [$_mb_60("changed accepted record, current selection, history or review prevents restored learning"), $_mb_60($_mb_161)]);
  $_mb_147($_mb_57, [$_mb_60("unaccepted and stale rehearsals never save"), $_mb_60($_mb_162)]);
  $_mb_147($_mb_57, [$_mb_60("malformed, unknown-version, extra authority and oversized saved drafts are kept but not resumed"), $_mb_60($_mb_163)]);
  $_mb_147($_mb_57, [$_mb_60("mismatched workspace envelope cannot be resumed from a copied storage slot"), $_mb_60($_mb_164)]);
  $_mb_147($_mb_57, [$_mb_60("storage refusal and quota failures never claim save or alter text"), $_mb_60($_mb_165)]);
  $_mb_147($_mb_57, [$_mb_60("retained example provenance and immutable baseline are rechecked against current evidence"), $_mb_60($_mb_166)]);
  $_mb_147($_mb_57, [$_mb_60("invalid and oversize open data rejects atomically with no silent truncation"), $_mb_60($_mb_167)]);
})();
