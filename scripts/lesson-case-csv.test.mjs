// Generated from ui/rabbita-book/browser/lesson_case_csv_tests by moon run build-browser.mbtx (ui/rabbita-book)
import { createRequire as createRequire$912 } from "node:module";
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
function $i64_trunc_f64(a) {
  if (Number.isNaN(a)) return 0n;
  if (a >= 9223372036854775807) return 9223372036854775807n;
  if (a <= -9223372036854775808) return 9223372036854775808n;
  return BigInt.asUintN(64, BigInt(Math.trunc(a)));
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
var $_mb_62 = $_mb_63(() => $_mb_64(new $_mb_1([{ _0: "eligible", _1: $_mb_65(true) }, { _0: "original_guidance", _1: $_mb_63("Original rule") }, { _0: "binding", _1: $_mb_64(new $_mb_1([{ _0: "change_id", _1: $_mb_63("draft-1") }, { _0: "rehearsal_epoch", _1: $_mb_63("epoch-1") }, { _0: "original", _1: $_mb_64(new $_mb_1([{ _0: "record_id", _1: $_mb_63("lesson") }, { _0: "record_version", _1: $_mb_63("2") }, { _0: "record_digest", _1: $_mb_63("exact") }], 3)) }, { _0: "head", _1: $_mb_63("review2") }, { _0: "current", _1: $_mb_63("lesson2") }, { _0: "reviews", _1: $_mb_66([$_mb_63("human2")]) }, { _0: "accepted_reviews", _1: $_mb_66([$_mb_63("human1"), $_mb_63("human2")]) }, { _0: "fields", _1: $_mb_64(new $_mb_1([{ _0: "guidance", _1: $_mb_63("Revised rule") }, { _0: "reason", _1: $_mb_63("Improve adverse behavior") }, { _0: "applicability", _1: $_mb_63("customer=A") }, { _0: "invalidation", _1: $_mb_63("state=stale") }], 4)) }], 8)) }], 3)));
var $_mb_67 = $_mb_63($_mb_68);
var $_mb_69 = $_mb_63((x) => $_mb_70($_mb_71("JSON"), "parse", [$_mb_72($_mb_67, [$_mb_70($_mb_71("JSON"), "stringify", [x])])]));
var $_mb_73 = $_mb_63((state, action, arg_2) => {
  const group_964 = $_mb_74(arg_2, () => $_mb_64(new $_mb_1([], 0)));
  const context = $_mb_74($_mb_75(group_964, "context"), () => $_mb_72($_mb_62, []));
  const pending = $_mb_74($_mb_75(group_964, "pending"), () => $_mb_65(false));
  const request_id = $_mb_74($_mb_75(group_964, "request_id"), () => $_mb_76(1));
  const retained_cases = $_mb_75(group_964, "retained_cases");
  return $_mb_72($_mb_69, [$_mb_64(new $_mb_1([{ _0: "state", _1: state }, { _0: "action", _1: $_mb_77([$_mb_64(new $_mb_1([{ _0: "expected_change", _1: $_mb_75($_mb_75(context, "binding"), "change_id") }, { _0: "expected_epoch", _1: $_mb_75($_mb_75(context, "binding"), "rehearsal_epoch") }, { _0: "expected_revision", _1: $_mb_78($_mb_75(state, "revision"), () => $_mb_61) }, { _0: "expected_request", _1: request_id }], 4)), action, $_mb_64(new $_mb_1([], 0))]) }, { _0: "context", _1: context }, { _0: "pending", _1: pending }, { _0: "request_id", _1: request_id }, { _0: "retained_cases", _1: retained_cases }], 6))]);
});
var $_mb_79 = $_mb_63((s, a, o) => {
  const r = $_mb_72($_mb_73, [s, a, o]);
  $_mb_70($_mb_58, "equal", [$_mb_75(r, "error"), $_mb_80()]);
  return $_mb_75(r, "state");
});
var $_mb_81 = $_mb_63(() => $_mb_72($_mb_79, [$_mb_61, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("begin") }], 1))]));
var $_mb_82 = $_mb_63("kind,name,input,original,revised,required,forbidden");
var $_mb_83 = $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("adverse") }, { _0: "name", _1: $_mb_63("Adverse") }, { _0: "input", _1: $_mb_63("Ambiguous task") }, { _0: "original", _1: $_mb_63("invented") }, { _0: "revised", _1: $_mb_63("Source: uncertainty") }, { _0: "required", _1: $_mb_63("Source:\nuncertainty") }, { _0: "forbidden", _1: $_mb_63("invented") }], 7));
var $_mb_84 = $_mb_63((v_value) => $_mb_85($_mb_85($_mb_63("\""), $_mb_70(v_value, "replaceAll", [$_mb_63("\""), $_mb_63("\"\"")])), $_mb_63("\"")));
var $_mb_86 = $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("useful") }, { _0: "name", _1: $_mb_63("Useful <&> 東京") }, { _0: "input", _1: $_mb_63("Known task") }, { _0: "original", _1: $_mb_63("Source: retained") }, { _0: "revised", _1: $_mb_63("Source: retained") }, { _0: "required", _1: $_mb_63("Source:") }, { _0: "forbidden", _1: $_mb_63("invented") }], 7));
var $_mb_87 = $_mb_63((arg_0, arg_1) => {
  const rows = $_mb_74(arg_0, () => $_mb_66([$_mb_86, $_mb_83]));
  const newline = $_mb_74(arg_1, () => $_mb_63("\n"));
  return $_mb_85($_mb_85($_mb_82, newline), $_mb_70($_mb_70(rows, "map", [$_mb_63((r) => $_mb_70($_mb_70($_mb_70($_mb_71("Object"), "keys", [$_mb_86]), "map", [$_mb_63((k) => $_mb_72($_mb_84, [$_mb_88(r, k)]))]), "join", [$_mb_63(",")]))]), "join", [newline]));
});
var $_mb_89 = $_mb_63((arg_0, arg_1, o) => {
  const text = $_mb_74(arg_0, () => $_mb_72($_mb_87, []));
  const state = $_mb_74(arg_1, () => $_mb_72($_mb_81, []));
  return $_mb_72($_mb_79, [$_mb_72($_mb_79, [state, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_edit") }, { _0: "value", _1: text }], 2)), o]), $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_preview") }], 1)), o]);
});
var $_mb_90 = $_mb_63((x) => $_mb_70($_mb_71("JSON"), "parse", [$_mb_70($_mb_71("JSON"), "stringify", [x])]));
var $_mb_91 = $_mb_63((s) => $_mb_70($_mb_70($_mb_75($_mb_75($_mb_75(s, "intake"), "preview"), "errors"), "map", [$_mb_63((e) => $_mb_63(`${$_mb_92($_mb_75(e, "field"))}: ${$_mb_92($_mb_75(e, "message"))}`))]), "join", [$_mb_63("\n")]));
var $_mb_93 = $_mb_59("node:test");
function $_mb_94(self, start, end) {
  return new $_mb_0(self.str, self.start + start | 0, self.start + end | 0);
}
function $_mb_95(capacity) {
  return capacity >= 0 ? new $_mb_2("") : $panic("capacity must be non-negative");
}
function $_mb_42(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function $_mb_39(self, str) {
  self.val = `${self.val}${str}`;
}
function $_mb_96(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function $_mb_43(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_38 });
}
function $_mb_44(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_38 });
}
function $_mb_97(self, start, end) {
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
  $_mb_41(self, $_mb_97(value, start, start + len | 0));
}
function $_mb_48(self) {
  const logger = $_mb_95(8);
  $_mb_98(self, { self: logger, method_table: $_mb_38 });
  return logger.val;
}
function $_mb_99(self, obj) {
  $_mb_100(obj, self);
}
function $_mb_101(self) {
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
function $_mb_102(f, size_hint) {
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
function $_mb_103(self) {
  return self.str.substring(self.start, self.end);
}
function $_mb_104(self) {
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
          return $_mb_96(c1, c2);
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
  self.val = `${self.val}${$_mb_103(str)}`;
}
function $_mb_105(pattern) {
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
function $_mb_106(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = $_mb_105(pattern);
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
function $_mb_107(data, start, candidate_end, first, last_offset, last) {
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
function $_mb_108(data, start, candidate_end, first, last_offset, last) {
  return $_mb_107(data, start, candidate_end, first, last_offset, last);
}
function $_mb_109(left, left_start, right, right_start, length) {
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
function $_mb_110(target, pattern) {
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
      const found = $_mb_108(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if ($_mb_109(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return $_mb_106(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function $_mb_111(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = $_mb_4(target.str, target_start, target_start + (target.end - target.start | 0) | 0, $_mb_5(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return $_mb_110(target, pattern);
  }
}
function $_mb_112(data, start, end, code) {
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
function $_mb_113(data, start, end, code) {
  return (end - start | 0) <= 8 ? $_mb_112(data, start, end, code) : $_mb_4(data, start, end, $_mb_6(code));
}
function $_mb_114(target, start, end, code) {
  const target_start = target.start;
  const found = $_mb_113(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function $_mb_115(self, code) {
  const found = $_mb_114(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function $_mb_116(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return $_mb_56;
    }
    case 1: {
      return $_mb_115(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : $_mb_111(self, str);
    }
  }
}
function $_mb_117(self, f) {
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
function $_mb_118(self) {
  return String.fromCodePoint(self);
}
function $_mb_119(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return $_mb_117($_mb_104(self), (c) => {
      const _bind = $_mb_118(c);
      return new $_mb_0(_bind, 0, _bind.length);
    });
  }
  const remaining = new $_mb_7(self);
  return $_mb_102(() => {
    const _bind = remaining.val;
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _view = _Some;
      const _bind$2 = $_mb_116(_view, sep);
      if (_bind$2 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$2;
        const _end = _Some$2;
        remaining.val = $_mb_94(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return $_mb_94(_view, 0, _end);
      }
    }
  }, undefined);
}
function $_mb_120(self, sep) {
  return $_mb_119(new $_mb_0(self, 0, self.length), sep);
}
function $_mb_121(len) {
  return new $_mb_8(new Array(len), len);
}
function $_mb_122(self, other) {
  return $_mb_9(self, other);
}
function $_mb_123(self) {
  return self;
}
function $_mb_100(self, logger) {
  logger.method_table.method_0(logger.self, $_mb_10(self));
}
function $_mb_124(self, key) {
  return $_mb_12(self, key);
}
function $_mb_125(self, key) {
  return $_mb_12(self, key);
}
function $_mb_126(self, index) {
  return $_mb_12(self, index);
}
function $_mb_127(self, index) {
  return $_mb_12(self, index);
}
function $_mb_128(self, key, value) {
  $_mb_13(self, key, value);
}
function $_mb_129(self, args) {
  return $_mb_14(self, args);
}
function $_mb_130(self, args) {
  return $_mb_14(self, args);
}
function $_mb_131(self, args) {
  return $_mb_14(self, args);
}
function $_mb_132(self, args) {
  return $_mb_14(self, args);
}
function $_mb_133(self, args) {
  return $_mb_14(self, args);
}
function $_mb_134(self, key, args) {
  return $_mb_15(self, key, args);
}
function $_mb_135(self, key, args) {
  return $_mb_15(self, key, args);
}
function $_mb_136(self, args) {
  return $_mb_16(self, args);
}
function $_mb_137(op, map_ok) {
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
function $_mb_138(op, map_ok$46$opt) {
  let map_ok;
  if (map_ok$46$opt === undefined) {
    map_ok = $_mb_123;
  } else {
    const _Some = map_ok$46$opt;
    map_ok = _Some;
  }
  return $_mb_137(op, map_ok);
}
function $_mb_139(self, key, value) {
  $_mb_13(self, key, value);
}
function $_mb_60() {
  return $_mb_18();
}
function $_mb_140(self) {
  const _Error_ = self;
  const _inner = _Error_._0;
  const cause = $_mb_33(_inner);
  return !$_mb_29(cause) ? new $_mb_36(cause) : $_mb_35;
}
function $_mb_98(self, logger) {
  logger.method_table.method_0(logger.self, "@js.Error: ");
  const _Error_ = self;
  const _inner = _Error_._0;
  $_mb_99(logger, _inner);
  const _bind = $_mb_140(self);
  if (_bind.$tag === 1) {
    const _Some = _bind;
    const _cause_inner = _Some._0;
    logger.method_table.method_0(logger.self, "\n  caused by:\n");
    $_mb_99(logger, _cause_inner);
    return;
  } else {
    return;
  }
}
function $_mb_141(target, key) {
  return $_mb_125(target, key);
}
function $_mb_142(v) {
  return !$_mb_28(v) && !$_mb_29(v);
}
function $_mb_70(target, name, args) {
  return $_mb_134(target, name, args);
}
function $_mb_143(target, name, args) {
  $_mb_70(target, name, args);
}
function $_mb_71(name) {
  return $_mb_141($_mb_55, name);
}
function $_mb_80() {
  return $_mb_71("undefined");
}
function $_mb_75(target, key) {
  return $_mb_142(target) ? $_mb_141(target, key) : $_mb_80();
}
function $_mb_144(val, fallback) {
  return $_mb_31(val) ? val : fallback;
}
function $_mb_145(target, key) {
  return $_mb_144($_mb_75(target, key), "");
}
function $_mb_146(name, args) {
  return $_mb_136($_mb_71(name), args);
}
function $_mb_147(op) {
  return $_mb_138(op, undefined);
}
function $_mb_148(err) {
  _L: {
    if (err.$tag === 0) {
      const _Error_ = err;
      const _problem = _Error_._0;
      if ($_mb_142($_mb_75(_problem, "message"))) {
        return $_mb_145(_problem, "message");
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
function $_mb_149(item) {
  return item;
}
function $_mb_76(item) {
  return item;
}
function $_mb_150(item) {
  return item;
}
function $_mb_65(item) {
  return item;
}
function $_mb_151(item) {
  return item;
}
function $_mb_64(fields) {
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
      $_mb_139(result, _key, _value);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function $_mb_152(item) {
  return $_mb_133($_mb_71("Boolean"), [item]);
}
function $_mb_92(item) {
  return $_mb_130($_mb_71("String"), [item]);
}
function $_mb_153(item) {
  return $_mb_135($_mb_71("Array"), "isArray", [item]);
}
function $_mb_154(item, limit) {
  if (!$_mb_153(item)) {
    return new $_mb_8([], 0);
  }
  const n = $_mb_124(item, "length");
  const _p$2 = n < limit ? n : limit;
  if (_p$2 <= 0) {
    return new $_mb_8([], 0);
  } else {
    const _p$3 = $_mb_121(_p$2);
    let _tmp = 0;
    while (true) {
      const _p$4 = _tmp;
      if (_p$4 < _p$2) {
        const _p$5 = $_mb_127(item, _p$4);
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
function $_mb_155(item) {
  return $_mb_132($_mb_71("Number"), [item]);
}
function $_mb_156(left, right) {
  if ($_mb_30(left) && $_mb_30(right)) {
    return $_mb_155(left) === $_mb_155(right);
  }
  return $_mb_135($_mb_71("Object"), "is", [left, right]);
}
function $_mb_85(left, right) {
  return $_mb_31(left) || $_mb_31(right) ? $_mb_63(`${$_mb_92(left)}${$_mb_92(right)}`) : $_mb_150($_mb_155(left) + $_mb_155(right));
}
function $_mb_157(value) {
  return $_mb_154($_mb_70($_mb_71("Array"), "from", [value]), 2147483647);
}
function $_mb_66(items) {
  return $_mb_63(items);
}
function $_mb_158(items) {
  return $_mb_70($_mb_66(items), "flat", []);
}
function $_mb_77(items) {
  return $_mb_70($_mb_71("Object"), "assign", items);
}
function $_mb_88(source, key) {
  return $_mb_142(source) ? $_mb_125(source, $_mb_92(key)) : $_mb_80();
}
function $_mb_159(target, key, value) {
  $_mb_128(target, key, value);
  return value;
}
function $_mb_160(item, other) {
  return $_mb_152(item) ? item : other();
}
function $_mb_78(item, other) {
  return $_mb_142(item) ? item : other();
}
function $_mb_161(item, next) {
  return $_mb_152(item) ? next() : item;
}
function $_mb_74(item, other) {
  return $_mb_29(item) ? other() : item;
}
function $_mb_72(callable, args) {
  return $_mb_129(callable, args);
}
function $_mb_162(value) {
  return $_mb_31(value) ? "string" : $_mb_27(value) ? "boolean" : $_mb_30(value) ? "number" : $_mb_29(value) ? "undefined" : $_mb_32(value) ? "symbol" : !$_mb_28(value) && $_mb_142($_mb_75(value, "call")) ? "function" : "object";
}
function $_mb_163(err) {
  return $_mb_64(new $_mb_1([{ _0: "message", _1: $_mb_63($_mb_148(err)) }], 1));
}
function $_mb_164(i) {
  i.val = $_mb_150($_mb_155(i.val) + 1);
}
function $_mb_68(text) {
  const canonical = $_mb_63((v_value) => $_mb_70($_mb_71("JSON"), "stringify", [v_value, $_mb_63((__value, x) => $_mb_152($_mb_161($_mb_161(x, () => $_mb_65($_mb_156($_mb_63($_mb_162(x)), $_mb_63("object")))), () => $_mb_65(!$_mb_152($_mb_70($_mb_71("Array"), "isArray", [x]))))) ? $_mb_70($_mb_71("Object"), "fromEntries", [$_mb_70($_mb_70($_mb_70($_mb_71("Object"), "keys", [x]), "sort", []), "map", [$_mb_63((k) => $_mb_66([k, $_mb_88(x, k)]))])]) : x)]));
  const same_value = $_mb_63((a, b) => $_mb_65($_mb_156($_mb_72(canonical, [a]), $_mb_72(canonical, [b]))));
  const str = $_mb_63((v_value) => $_mb_161($_mb_65($_mb_156($_mb_63($_mb_162(v_value)), $_mb_63("string"))), () => $_mb_65(!!$_mb_152($_mb_70(v_value, "trim", [])))));
  const blank = $_mb_63((id, kind) => $_mb_64(new $_mb_1([{ _0: "id", _1: id }, { _0: "kind", _1: kind }, { _0: "name", _1: $_mb_63("") }, { _0: "input", _1: $_mb_63("") }, { _0: "original", _1: $_mb_63("") }, { _0: "revised", _1: $_mb_63("") }, { _0: "required", _1: $_mb_63("") }, { _0: "forbidden", _1: $_mb_63("") }], 8)));
  const csv_header = $_mb_66([$_mb_63("kind"), $_mb_63("name"), $_mb_63("input"), $_mb_63("original"), $_mb_63("revised"), $_mb_63("required"), $_mb_63("forbidden")]);
  const csv_limit = $_mb_76(131072);
  const csv_input_error = $_mb_63((text$2) => {
    if (!$_mb_156($_mb_63($_mb_162(text$2)), $_mb_63("string"))) {
      return $_mb_63("CSV input must be text.");
    }
    if ($_mb_155($_mb_141(text$2, "length")) > $_mb_155(csv_limit)) {
      return $_mb_63("CSV exceeds 131072 UTF-8 bytes; nothing was truncated.");
    }
    let bytes = $_mb_76(0);
    const i = new $_mb_37($_mb_76(0));
    while (true) {
      if ($_mb_155(i.val) < $_mb_155($_mb_141(text$2, "length"))) {
        const c = $_mb_70(text$2, "charCodeAt", [i.val]);
        if ($_mb_152($_mb_161($_mb_65($_mb_155(c) >= 55296), () => $_mb_65($_mb_155(c) <= 56319)))) {
          i.val = $_mb_85(i.val, $_mb_76(1));
          const low = $_mb_70(text$2, "charCodeAt", [i.val]);
          if (!$_mb_152($_mb_161($_mb_65($_mb_155(low) >= 56320), () => $_mb_65($_mb_155(low) <= 57343)))) {
            const _bind = $_mb_63("CSV contains an unpaired Unicode surrogate.");
            $_mb_164(i);
            return _bind;
          }
          bytes = $_mb_85(bytes, $_mb_76(4));
        } else {
          if ($_mb_152($_mb_161($_mb_65($_mb_155(c) >= 56320), () => $_mb_65($_mb_155(c) <= 57343)))) {
            const _bind = $_mb_63("CSV contains an unpaired Unicode surrogate.");
            $_mb_164(i);
            return _bind;
          } else {
            bytes = $_mb_85(bytes, $_mb_155(c) < 128 ? $_mb_76(1) : $_mb_155(c) < 2048 ? $_mb_76(2) : $_mb_76(3));
          }
        }
        if ($_mb_155(bytes) > $_mb_155(csv_limit)) {
          const _bind = $_mb_63("CSV exceeds 131072 UTF-8 bytes; nothing was truncated.");
          $_mb_164(i);
          return _bind;
        }
        $_mb_164(i);
        continue;
      } else {
        break;
      }
    }
    return $_mb_63("");
  });
  const parse_csv = $_mb_63((text$2) => {
    const result = $_mb_64(new $_mb_1([{ _0: "rows", _1: $_mb_66([]) }, { _0: "errors", _1: $_mb_66([]) }, { _0: "complete", _1: $_mb_65(false) }], 3));
    let _try_err;
    _L: {
      _L$2: {
        const _bind = $_mb_147(() => {
          const bad = $_mb_72(csv_input_error, [text$2]);
          if ($_mb_152(bad)) {
            $panic($_mb_92(bad));
          }
          const text$3 = $_mb_156($_mb_70(text$2, "charCodeAt", [$_mb_76(0)]), $_mb_76(65279)) ? $_mb_70(text$2, "slice", [$_mb_76(1)]) : text$2;
          if (!$_mb_152($_mb_141(text$3, "length"))) {
            $panic("Paste the exact header and 1–6 case records.");
          }
          const records = $_mb_66([]);
          const row = new $_mb_37($_mb_66([]));
          const field = new $_mb_37($_mb_63(""));
          const mode = new $_mb_37($_mb_63("start"));
          const field_end = $_mb_63(() => {
            $_mb_143(row.val, "push", [field.val]);
            field.val = $_mb_63("");
            mode.val = $_mb_63("start");
            if ($_mb_155($_mb_141(row.val, "length")) > 7) {
              $panic($_mb_92($_mb_85($_mb_85($_mb_63("Record "), $_mb_85($_mb_141(records, "length"), $_mb_76(1))), $_mb_63(" has more than 7 fields."))));
            }
            return $_mb_80();
          });
          const row_end = $_mb_63(() => {
            $_mb_72(field_end, []);
            $_mb_143(records, "push", [row.val]);
            row.val = $_mb_66([]);
            if ($_mb_155($_mb_141(records, "length")) > 7) {
              $panic("CSV exceeds 6 case records; the whole import is rejected.");
            }
            return $_mb_80();
          });
          const i = new $_mb_37($_mb_76(0));
          while (true) {
            if ($_mb_155(i.val) < $_mb_155($_mb_141(text$3, "length"))) {
              const c = $_mb_88(text$3, i.val);
              if ($_mb_152($_mb_161($_mb_65($_mb_156(c, $_mb_63("\r"))), () => $_mb_65(!$_mb_156($_mb_88(text$3, $_mb_85(i.val, $_mb_76(1))), $_mb_63("\n")))))) {
                $panic($_mb_92($_mb_85($_mb_85($_mb_63("Bare CR at character "), $_mb_85(i.val, $_mb_76(1))), $_mb_63("; use LF or CRLF."))));
              }
              if ($_mb_152($_mb_70($_mb_146("RegExp", [$_mb_63("[\\u0000-\\u0008\\u000b\\u000c\\u000e-\\u001f\\u007f]"), $_mb_63("")]), "test", [c]))) {
                $panic($_mb_92($_mb_85($_mb_85($_mb_63("Unsupported control character at character "), $_mb_85(i.val, $_mb_76(1))), $_mb_63("."))));
              }
              if ($_mb_156(mode.val, $_mb_63("quoted"))) {
                if ($_mb_156(c, $_mb_63("\""))) {
                  if ($_mb_156($_mb_88(text$3, $_mb_85(i.val, $_mb_76(1))), $_mb_63("\""))) {
                    field.val = $_mb_85(field.val, $_mb_63("\""));
                    i.val = $_mb_85(i.val, $_mb_76(1));
                  } else {
                    mode.val = $_mb_63("closed");
                  }
                } else {
                  field.val = $_mb_85(field.val, c);
                  if ($_mb_156(c, $_mb_63("\r"))) {
                    field.val = $_mb_85(field.val, $_mb_63("\n"));
                    i.val = $_mb_85(i.val, $_mb_76(1));
                  }
                }
              } else {
                if ($_mb_156(c, $_mb_63(","))) {
                  $_mb_72(field_end, []);
                } else {
                  if ($_mb_152($_mb_160($_mb_65($_mb_156(c, $_mb_63("\n"))), () => $_mb_65($_mb_156(c, $_mb_63("\r")))))) {
                    $_mb_72(row_end, []);
                    if ($_mb_156(c, $_mb_63("\r"))) {
                      i.val = $_mb_85(i.val, $_mb_76(1));
                    }
                  } else {
                    if ($_mb_156(mode.val, $_mb_63("closed"))) {
                      $panic($_mb_92($_mb_85($_mb_85($_mb_63("Unexpected text after a closing quote at character "), $_mb_85(i.val, $_mb_76(1))), $_mb_63("."))));
                    } else {
                      if ($_mb_156(c, $_mb_63("\""))) {
                        if (!$_mb_156(mode.val, $_mb_63("start"))) {
                          $panic($_mb_92($_mb_85($_mb_85($_mb_63("Quote inside an unquoted field at character "), $_mb_85(i.val, $_mb_76(1))), $_mb_63("."))));
                        }
                        mode.val = $_mb_63("quoted");
                      } else {
                        field.val = $_mb_85(field.val, c);
                        mode.val = $_mb_63("plain");
                      }
                    }
                  }
                }
              }
              if ($_mb_155($_mb_141(field.val, "length")) > 8192) {
                $panic($_mb_92($_mb_85($_mb_85($_mb_63("Record "), $_mb_85($_mb_141(records, "length"), $_mb_76(1))), $_mb_63(" field exceeds 8192 characters; nothing was truncated."))));
              }
              i.val = $_mb_150($_mb_155(i.val) + 1);
              continue;
            } else {
              break;
            }
          }
          if ($_mb_156(mode.val, $_mb_63("quoted"))) {
            $panic("Unterminated quoted field; no cases were imported.");
          }
          if ($_mb_152($_mb_160($_mb_160($_mb_141(row.val, "length"), () => $_mb_141(field.val, "length")), () => $_mb_65(!$_mb_156(mode.val, $_mb_63("start")))))) {
            $_mb_72(row_end, []);
          }
          if (!$_mb_152($_mb_72(same_value, [$_mb_88(records, $_mb_76(0)), csv_header]))) {
            $panic($_mb_92($_mb_85($_mb_63("Header must be exactly: "), $_mb_70(csv_header, "join", [$_mb_63(",")]))));
          }
          if ($_mb_156($_mb_141(records, "length"), $_mb_76(1))) {
            $panic("CSV needs 1–6 case records after the header.");
          }
          $_mb_128(result, "complete", $_mb_65(true));
          $_mb_70($_mb_70(records, "slice", [$_mb_76(1)]), "forEach", [$_mb_63((values, index) => {
            const record = $_mb_85(index, $_mb_76(2));
            const item = $_mb_64(new $_mb_1([{ _0: "record", _1: record }, { _0: "fields", _1: values }], 2));
            $_mb_143($_mb_141(result, "rows"), "push", [item]);
            const error = $_mb_63((field$2, message) => $_mb_70($_mb_141(result, "errors"), "push", [$_mb_64(new $_mb_1([{ _0: "record", _1: record }, { _0: "field", _1: field$2 }, { _0: "message", _1: message }], 3))]));
            if (!$_mb_156($_mb_141(values, "length"), $_mb_76(7))) {
              $_mb_72(error, [$_mb_63("record"), $_mb_85($_mb_85($_mb_63("Expected exactly 7 fields, received "), $_mb_141(values, "length")), $_mb_63("."))]);
              return $_mb_80();
            }
            const c = $_mb_70($_mb_71("Object"), "fromEntries", [$_mb_70(csv_header, "map", [$_mb_63((key, i$2) => $_mb_66([key, $_mb_88(values, i$2)]))])]);
            $_mb_128(item, "value", c);
            if (!$_mb_152($_mb_70($_mb_66([$_mb_63("useful"), $_mb_63("adverse")]), "includes", [$_mb_141(c, "kind")]))) {
              $_mb_72(error, [$_mb_63("kind"), $_mb_63("Use exactly useful or adverse.")]);
            }
            const _bind$2 = $_mb_157($_mb_70(csv_header, "slice", [$_mb_76(1)]));
            const _bind$3 = _bind$2.len;
            const _bind$4 = _bind$2.buf;
            let _tmp = 0;
            while (true) {
              const _ = _tmp;
              if (_ < _bind$3) {
                const key = _bind$4[_];
                const limit = $_mb_156(key, $_mb_63("name")) ? $_mb_76(256) : $_mb_152($_mb_70($_mb_66([$_mb_63("required"), $_mb_63("forbidden")]), "includes", [key])) ? $_mb_76(5140) : $_mb_76(8192);
                if ($_mb_155($_mb_141($_mb_88(c, key), "length")) > $_mb_155(limit)) {
                  $_mb_72(error, [key, $_mb_85($_mb_85($_mb_63("Limit is "), limit), $_mb_63(" UTF-16 code units; nothing was truncated."))]);
                }
                if ($_mb_152($_mb_161($_mb_70($_mb_66([$_mb_63("name"), $_mb_63("input"), $_mb_63("original")]), "includes", [key]), () => $_mb_65(!$_mb_152($_mb_72(str, [$_mb_88(c, key)])))))) {
                  $_mb_72(error, [key, $_mb_63("A nonblank value is required.")]);
                }
                if ($_mb_152($_mb_161($_mb_161($_mb_65($_mb_156(key, $_mb_63("revised"))), () => $_mb_65(!$_mb_156($_mb_88(c, key), $_mb_63("")))), () => $_mb_65(!$_mb_152($_mb_72(str, [$_mb_88(c, key)])))))) {
                  $_mb_72(error, [key, $_mb_63("Use an empty field for a missing revised output, or supply nonblank text.")]);
                }
                _tmp = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const fragments = $_mb_63((key) => $_mb_156($_mb_88(c, key), $_mb_63("")) ? $_mb_66([]) : $_mb_70($_mb_88(c, key), "split", [$_mb_146("RegExp", [$_mb_63("\\r?\\n"), $_mb_63("")])]));
            const required = $_mb_72(fragments, [$_mb_63("required")]);
            const forbidden = $_mb_72(fragments, [$_mb_63("forbidden")]);
            const all = $_mb_66($_mb_158([$_mb_151($_mb_70($_mb_71("Array"), "from", [required])), $_mb_151($_mb_70($_mb_71("Array"), "from", [forbidden]))]));
            if ($_mb_152($_mb_160($_mb_65(!$_mb_152($_mb_141(all, "length"))), () => $_mb_65($_mb_155($_mb_141(all, "length")) > 20)))) {
              $_mb_72(error, [$_mb_63("checks"), $_mb_63("Supply 1–20 literal fragments in total.")]);
            }
            const _bind$5 = $_mb_157($_mb_66([$_mb_63("required"), $_mb_63("forbidden")]));
            const _bind$6 = _bind$5.len;
            const _bind$7 = _bind$5.buf;
            let _tmp$2 = 0;
            while (true) {
              const _ = _tmp$2;
              if (_ < _bind$6) {
                const key = _bind$7[_];
                const parts = $_mb_72(fragments, [key]);
                if ($_mb_152($_mb_70(parts, "some", [$_mb_63((v_value) => $_mb_160($_mb_160($_mb_65(!$_mb_152($_mb_141(v_value, "length"))), () => $_mb_65(!$_mb_156($_mb_70(v_value, "trim", []), v_value))), () => $_mb_65($_mb_155($_mb_141(v_value, "length")) > 256)))]))) {
                  $_mb_72(error, [key, $_mb_63("Each fragment must be nonblank, at most 256 characters, with no surrounding whitespace or empty lines.")]);
                }
                if (!$_mb_156($_mb_141($_mb_146("Set", [parts]), "size"), $_mb_141(parts, "length"))) {
                  $_mb_72(error, [key, $_mb_63("Duplicate fragments are ambiguous.")]);
                }
                _tmp$2 = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            if ($_mb_152($_mb_70(required, "some", [$_mb_63((r) => $_mb_70(forbidden, "some", [$_mb_63((f) => $_mb_70(r, "includes", [f]))]))]))) {
              $_mb_72(error, [$_mb_63("checks"), $_mb_63("A required fragment contains a forbidden fragment.")]);
            }
            return $_mb_80();
          })]);
          return $_mb_80();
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
      const error = $_mb_163(_try_err);
      $_mb_143($_mb_141(result, "errors"), "push", [$_mb_64(new $_mb_1([{ _0: "record", _1: $_mb_61 }, { _0: "field", _1: $_mb_63("CSV") }, { _0: "message", _1: $_mb_72($_mb_71("String"), [$_mb_160($_mb_141(error, "message"), () => error)]) }], 3))]);
    }
    return result;
  });
  const state = new $_mb_37($_mb_61);
  let _try_err;
  _L: {
    const _bind = $_mb_147(() => {
      const request = $_mb_70($_mb_71("JSON"), "parse", [text]);
      const action = $_mb_160($_mb_141(request, "action"), () => $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("inspect") }], 1)));
      const context = $_mb_141(request, "context");
      state.val = $_mb_78($_mb_141(request, "state"), () => $_mb_61);
      const request_id = $_mb_78($_mb_141(request, "request_id"), () => $_mb_76(0));
      if ($_mb_152($_mb_161($_mb_70($_mb_141(action, "kind"), "startsWith", [$_mb_63("csv_")]), () => $_mb_65(!$_mb_156($_mb_141(action, "expected_request"), request_id))))) {
        $panic("A request started after this CSV control was rendered. Preview again with the current controls.");
      }
      const revision = $_mb_156(state.val, $_mb_61) ? $_mb_61 : $_mb_141(state.val, "revision");
      if ($_mb_152($_mb_161($_mb_65(!$_mb_156($_mb_141(action, "kind"), $_mb_63("inspect"))), () => $_mb_160($_mb_160($_mb_160($_mb_160($_mb_160($_mb_141(request, "pending"), () => $_mb_65(!$_mb_152(context))), () => $_mb_65(!$_mb_156($_mb_141(action, "expected_change"), $_mb_141($_mb_141(context, "binding"), "change_id")))), () => $_mb_65(!$_mb_152($_mb_72(str, [$_mb_141($_mb_141(context, "binding"), "rehearsal_epoch")])))), () => $_mb_65(!$_mb_156($_mb_141(action, "expected_epoch"), $_mb_141($_mb_141(context, "binding"), "rehearsal_epoch")))), () => $_mb_65(!$_mb_156($_mb_141(action, "expected_revision"), revision)))))) {
        $panic("The draft or request changed. Use the current rehearsal controls after the pending request finishes.");
      }
      if ($_mb_156($_mb_141(action, "kind"), $_mb_63("discard"))) {
        return $_mb_70($_mb_71("JSON"), "stringify", [$_mb_64(new $_mb_1([{ _0: "state", _1: $_mb_61 }, { _0: "current", _1: $_mb_65(false) }, { _0: "preview_current", _1: $_mb_65(false) }], 3))]);
      }
      const eligible = $_mb_161($_mb_65(!!$_mb_152(context)), () => $_mb_65($_mb_156($_mb_141(context, "eligible"), $_mb_65(true))));
      const retained = $_mb_160($_mb_141(request, "retained_cases"), () => $_mb_64(new $_mb_1([{ _0: "items", _1: $_mb_66([]) }, { _0: "unavailable", _1: $_mb_66([]) }, { _0: "notice", _1: $_mb_63("") }], 3)));
      const remembered = $_mb_63((id) => $_mb_70($_mb_141(retained, "items"), "find", [$_mb_63((c) => $_mb_65($_mb_156($_mb_141(c, "id"), id)))]));
      if ($_mb_152($_mb_161($_mb_65($_mb_156($_mb_141(action, "kind"), $_mb_63("reuse"))), () => $_mb_65(!$_mb_152($_mb_72(remembered, [$_mb_141(action, "case_id")])))))) {
        $panic("That retained example is unavailable in the exact current lesson.");
      }
      if ($_mb_152($_mb_161($_mb_65($_mb_156(state.val, $_mb_61)), () => $_mb_70($_mb_66([$_mb_63("begin"), $_mb_63("reuse")]), "includes", [$_mb_141(action, "kind")])))) {
        if (!$_mb_152(eligible)) {
          $panic("Rehearse only a revision of the exact currently accepted lesson. Refresh history or start a new current-version revision.");
        }
        state.val = $_mb_64(new $_mb_1([{ _0: "revision", _1: $_mb_76(0) }, { _0: "binding", _1: $_mb_141(context, "binding") }, { _0: "guidance", _1: $_mb_141($_mb_141($_mb_141(context, "binding"), "fields"), "guidance") }, { _0: "rationale", _1: $_mb_141($_mb_141($_mb_141(context, "binding"), "fields"), "reason") }, { _0: "cases", _1: $_mb_66([$_mb_72(blank, [$_mb_63("case-1"), $_mb_63("useful")]), $_mb_72(blank, [$_mb_63("case-2"), $_mb_63("adverse")])]) }, { _0: "next_id", _1: $_mb_76(3) }, { _0: "preview", _1: $_mb_61 }, { _0: "staged", _1: $_mb_65(false) }, { _0: "intake", _1: $_mb_64(new $_mb_1([{ _0: "text", _1: $_mb_63("") }, { _0: "preview", _1: $_mb_61 }, { _0: "input_error", _1: $_mb_63("") }], 3)) }], 9));
      } else {
        if ($_mb_156($_mb_141(action, "kind"), $_mb_63("begin"))) {
          return $_mb_70($_mb_71("JSON"), "stringify", [$_mb_64(new $_mb_1([{ _0: "state", _1: state.val }, { _0: "error", _1: $_mb_63("A rehearsal is already open. Continue it or discard it first.") }], 2))]);
        }
      }
      if ($_mb_152($_mb_161($_mb_65(!$_mb_156(state.val, $_mb_61)), () => $_mb_160($_mb_160($_mb_160($_mb_160($_mb_160($_mb_160($_mb_160($_mb_160($_mb_160($_mb_160($_mb_160($_mb_65(!$_mb_152($_mb_70($_mb_71("Number"), "isSafeInteger", [$_mb_141(state.val, "revision")]))), () => $_mb_65($_mb_155($_mb_141(state.val, "revision")) < 0)), () => $_mb_65(!$_mb_152($_mb_70($_mb_71("Number"), "isSafeInteger", [$_mb_141(state.val, "next_id")])))), () => $_mb_65($_mb_155($_mb_141(state.val, "next_id")) < 3)), () => $_mb_65(!$_mb_156($_mb_63($_mb_162($_mb_141(state.val, "guidance"))), $_mb_63("string")))), () => $_mb_65(!$_mb_156($_mb_63($_mb_162($_mb_141(state.val, "rationale"))), $_mb_63("string")))), () => $_mb_65(!$_mb_156($_mb_63($_mb_162($_mb_141(state.val, "staged"))), $_mb_63("boolean")))), () => $_mb_65(!$_mb_152($_mb_70($_mb_71("Array"), "isArray", [$_mb_141(state.val, "cases")])))), () => $_mb_65($_mb_155($_mb_141($_mb_141(state.val, "cases"), "length")) < 2)), () => $_mb_65($_mb_155($_mb_141($_mb_141(state.val, "cases"), "length")) > 6)), () => $_mb_70($_mb_141(state.val, "cases"), "some", [$_mb_63((c) => $_mb_160($_mb_160($_mb_160($_mb_65(!$_mb_152(c)), () => $_mb_65(!$_mb_152($_mb_72(str, [$_mb_141(c, "id")])))), () => $_mb_65(!$_mb_152($_mb_70($_mb_66([$_mb_63("useful"), $_mb_63("adverse")]), "includes", [$_mb_141(c, "kind")])))), () => $_mb_70($_mb_66([$_mb_63("name"), $_mb_63("input"), $_mb_63("original"), $_mb_63("revised"), $_mb_63("required"), $_mb_63("forbidden")]), "some", [$_mb_63((k) => $_mb_65(!$_mb_156($_mb_63($_mb_162($_mb_88(c, k))), $_mb_63("string"))))])))])), () => $_mb_65(!$_mb_156($_mb_141($_mb_146("Set", [$_mb_70($_mb_141(state.val, "cases"), "map", [$_mb_63((c) => $_mb_141(c, "id"))])]), "size"), $_mb_141($_mb_141(state.val, "cases"), "length"))))))) {
        $panic("The local rehearsal is malformed. Discard it and start again.");
      }
      const current = $_mb_63(() => $_mb_161($_mb_161($_mb_65(!!$_mb_152(state.val)), () => eligible), () => $_mb_72(same_value, [$_mb_141(state.val, "binding"), $_mb_141(context, "binding")])));
      const fingerprint = $_mb_63(() => $_mb_72(canonical, [$_mb_64(new $_mb_1([{ _0: "binding", _1: $_mb_141(state.val, "binding") }, { _0: "guidance", _1: $_mb_141(state.val, "guidance") }, { _0: "rationale", _1: $_mb_141(state.val, "rationale") }, { _0: "cases", _1: $_mb_141(state.val, "cases") }], 4))]));
      const preview_current = $_mb_63(() => $_mb_161($_mb_161($_mb_161($_mb_65(!$_mb_152($_mb_141(request, "pending"))), () => $_mb_72(current, [])), () => $_mb_65(!!$_mb_152($_mb_141(state.val, "preview")))), () => $_mb_65($_mb_156($_mb_141($_mb_141(state.val, "preview"), "binding"), $_mb_72(fingerprint, [])))));
      const intake = $_mb_63(() => $_mb_160($_mb_75(state.val, "intake"), () => $_mb_64(new $_mb_1([{ _0: "text", _1: $_mb_63("") }, { _0: "preview", _1: $_mb_61 }, { _0: "input_error", _1: $_mb_63("") }], 3))));
      const csv_binding = $_mb_63(() => $_mb_72(canonical, [$_mb_64(new $_mb_1([{ _0: "rehearsal", _1: $_mb_72(fingerprint, []) }, { _0: "text", _1: $_mb_141($_mb_72(intake, []), "text") }, { _0: "request_id", _1: request_id }], 3))]));
      const csv_current = $_mb_63(() => $_mb_161($_mb_161($_mb_161($_mb_161($_mb_65(!$_mb_152($_mb_141(request, "pending"))), () => $_mb_72(current, [])), () => $_mb_65(!$_mb_152($_mb_141($_mb_72(intake, []), "input_error")))), () => $_mb_65(!!$_mb_152($_mb_141($_mb_72(intake, []), "preview")))), () => $_mb_65($_mb_156($_mb_141($_mb_141($_mb_72(intake, []), "preview"), "binding"), $_mb_72(csv_binding, [])))));
      const respond = $_mb_63((arg_0) => {
        const extra = $_mb_74(arg_0, () => $_mb_64(new $_mb_1([], 0)));
        return $_mb_70($_mb_71("JSON"), "stringify", [$_mb_77([$_mb_64(new $_mb_1([{ _0: "state", _1: state.val }, { _0: "current", _1: $_mb_72(current, []) }, { _0: "preview_current", _1: $_mb_72(preview_current, []) }, { _0: "csv_preview_current", _1: $_mb_72(csv_current, []) }, { _0: "eligible", _1: eligible }, { _0: "retained", _1: retained }], 6)), extra, $_mb_64(new $_mb_1([], 0))])]);
      });
      if ($_mb_152($_mb_160($_mb_65($_mb_156($_mb_141(action, "kind"), $_mb_63("inspect"))), () => $_mb_65($_mb_156($_mb_141(action, "kind"), $_mb_63("begin")))))) {
        return $_mb_72(respond, []);
      }
      if (!$_mb_152($_mb_72(current, []))) {
        $panic("The accepted lesson, current choice, reviews or revision guidance, scope or rationale changed. Your cases are kept; discard this rehearsal and restart from refreshed history.");
      }
      const edit = $_mb_63((fields) => {
        state.val = $_mb_77([$_mb_64(new $_mb_1([], 0)), state.val, $_mb_64(new $_mb_1([{ _0: "intake", _1: $_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_72(intake, []), $_mb_64(new $_mb_1([{ _0: "preview", _1: $_mb_61 }], 1))]) }], 1)), fields, $_mb_64(new $_mb_1([{ _0: "revision", _1: $_mb_85($_mb_141(state.val, "revision"), $_mb_76(1)) }, { _0: "preview", _1: $_mb_61 }, { _0: "staged", _1: $_mb_65(false) }], 3))]);
        return $_mb_80();
      });
      const validate_practice = $_mb_63((c) => {
        const p = $_mb_75(c, "practice_from");
        if ($_mb_152($_mb_160($_mb_160($_mb_160($_mb_160($_mb_160($_mb_160($_mb_160($_mb_65(!$_mb_152(p)), () => $_mb_65(!$_mb_156($_mb_141(p, "schema"), $_mb_63("moonbook.practice-correction-source.v1")))), () => $_mb_65(!$_mb_156($_mb_141(p, "operator_reported"), $_mb_65(true)))), () => $_mb_65(!$_mb_156($_mb_141(p, "model_executed"), $_mb_65(false)))), () => $_mb_65(!$_mb_152($_mb_72(same_value, [$_mb_75($_mb_141(p, "lesson"), "reference"), $_mb_141($_mb_141(context, "binding"), "original")])))), () => $_mb_65(!$_mb_156($_mb_75($_mb_141(p, "lesson"), "guidance"), $_mb_141(context, "original_guidance")))), () => $_mb_65(!$_mb_156($_mb_141(p, "exercise"), $_mb_141(c, "input")))), () => $_mb_65(!$_mb_156($_mb_141(p, "first_response"), $_mb_141(c, "original")))))) {
          $panic("The practice case no longer matches its exact captured lesson, exercise or first response.");
        }
        if ($_mb_152($_mb_160($_mb_160($_mb_160($_mb_160($_mb_160($_mb_160($_mb_160($_mb_160($_mb_65(!$_mb_152($_mb_70($_mb_71("Number"), "isSafeInteger", [$_mb_141(p, "observation_index")]))), () => $_mb_65($_mb_155($_mb_141(p, "observation_index")) < 0)), () => $_mb_65($_mb_155($_mb_141(p, "observation_index")) >= 12)), () => $_mb_65(!$_mb_156($_mb_63($_mb_162($_mb_141(p, "learner"))), $_mb_63("string")))), () => $_mb_65($_mb_155($_mb_141($_mb_141(p, "learner"), "length")) > 256)), () => $_mb_70($_mb_66([$_mb_63("objective"), $_mb_63("exercise"), $_mb_63("first_response"), $_mb_63("after_feedback_response"), $_mb_63("feedback"), $_mb_63("next_practice")]), "some", [$_mb_63((k) => $_mb_160($_mb_65(!$_mb_156($_mb_63($_mb_162($_mb_88(p, k))), $_mb_63("string"))), () => $_mb_65($_mb_155($_mb_141($_mb_88(p, k), "length")) > 16384)))])), () => $_mb_65(!$_mb_152($_mb_72(str, [$_mb_141(p, "objective")])))), () => $_mb_65(!$_mb_152($_mb_72(str, [$_mb_141(p, "exercise")])))), () => $_mb_65(!$_mb_152($_mb_72(str, [$_mb_141(p, "first_response")])))))) {
          $panic("The practice source is malformed or exceeds the existing workbook limits.");
        }
        if ($_mb_152($_mb_160($_mb_160($_mb_160($_mb_65(!$_mb_152($_mb_70($_mb_66([$_mb_63("useful"), $_mb_63("adverse")]), "includes", [$_mb_141(c, "kind")]))), () => $_mb_65(!$_mb_152($_mb_72(str, [$_mb_141(c, "name")])))), () => $_mb_65($_mb_155($_mb_141($_mb_141(c, "name"), "length")) > 256)), () => $_mb_70($_mb_66([$_mb_141(c, "input"), $_mb_141(c, "original")]), "some", [$_mb_63((v_value) => $_mb_160($_mb_65(!$_mb_152($_mb_72(str, [v_value]))), () => $_mb_65($_mb_155($_mb_141(v_value, "length")) > 8192)))])))) {
          $panic("Name the useful/adverse case and keep its exact input and first response within the rehearsal's 8192-character limit; nothing was truncated.");
        }
        return $_mb_80();
      });
      if ($_mb_156($_mb_141(action, "kind"), $_mb_63("practice_import"))) {
        const c = $_mb_141(action, "practice_case");
        $_mb_72(validate_practice, [c]);
        if (!$_mb_156($_mb_141(c, "revised"), $_mb_63(""))) {
          $panic("Observed practice begins with a blank revised-guidance output.");
        }
        if ($_mb_152($_mb_70($_mb_66([$_mb_63("required"), $_mb_63("forbidden")]), "some", [$_mb_63((k) => $_mb_160($_mb_65(!$_mb_156($_mb_63($_mb_162($_mb_88(c, k))), $_mb_63("string"))), () => $_mb_65($_mb_155($_mb_141($_mb_88(c, k), "length")) > 5140)))]))) {
          $panic("Use at most 5140 characters per literal-check field.");
        }
        const required = $_mb_70($_mb_70($_mb_70($_mb_141(c, "required"), "split", [$_mb_63("\n")]), "map", [$_mb_63((v_value) => $_mb_70(v_value, "trim", []))]), "filter", [$_mb_71("Boolean")]);
        const forbidden = $_mb_70($_mb_70($_mb_70($_mb_141(c, "forbidden"), "split", [$_mb_63("\n")]), "map", [$_mb_63((v_value) => $_mb_70(v_value, "trim", []))]), "filter", [$_mb_71("Boolean")]);
        const fragments = $_mb_66($_mb_158([$_mb_151($_mb_70($_mb_71("Array"), "from", [required])), $_mb_151($_mb_70($_mb_71("Array"), "from", [forbidden]))]));
        if ($_mb_152($_mb_160($_mb_160($_mb_160($_mb_160($_mb_65(!$_mb_152($_mb_141(fragments, "length"))), () => $_mb_65($_mb_155($_mb_141(fragments, "length")) > 20)), () => $_mb_70(fragments, "some", [$_mb_63((v_value) => $_mb_65($_mb_155($_mb_141(v_value, "length")) > 256))])), () => $_mb_65(!$_mb_156($_mb_141($_mb_146("Set", [required]), "size"), $_mb_141(required, "length")))), () => $_mb_65(!$_mb_156($_mb_141($_mb_146("Set", [forbidden]), "size"), $_mb_141(forbidden, "length")))))) {
          $panic("Use 1–20 unique literal fragments per case, each at most 256 characters.");
        }
        if ($_mb_152($_mb_70(required, "some", [$_mb_63((r) => $_mb_70(forbidden, "some", [$_mb_63((f) => $_mb_70(r, "includes", [f]))]))]))) {
          $panic("Contradictory checks: a required fragment contains a forbidden fragment.");
        }
        if ($_mb_152($_mb_70($_mb_141(state.val, "cases"), "some", [$_mb_63((v_value) => $_mb_65($_mb_156($_mb_70($_mb_141(v_value, "input"), "trim", []), $_mb_70($_mb_141(c, "input"), "trim", []))))]))) {
          $panic("This practice input is already in the rehearsal. Existing cases were kept.");
        }
        const vacant = $_mb_70($_mb_141(state.val, "cases"), "find", [$_mb_63((v_value) => $_mb_161($_mb_161($_mb_161($_mb_65($_mb_156($_mb_141(v_value, "kind"), $_mb_141(c, "kind"))), () => $_mb_65(!$_mb_152($_mb_141(v_value, "retained_from")))), () => $_mb_65(!$_mb_152($_mb_141(v_value, "practice_from")))), () => $_mb_70($_mb_70(csv_header, "slice", [$_mb_76(1)]), "every", [$_mb_63((k) => $_mb_65($_mb_156($_mb_88(v_value, k), $_mb_63(""))))])))]);
        if ($_mb_152($_mb_161($_mb_65(!$_mb_152(vacant)), () => $_mb_65($_mb_156($_mb_141($_mb_141(state.val, "cases"), "length"), $_mb_76(6)))))) {
          $panic("Keep at most six cases. Remove an unwanted case before adding this practice.");
        }
        const value = $_mb_77([$_mb_64(new $_mb_1([], 0)), c, $_mb_64(new $_mb_1([{ _0: "id", _1: $_mb_152(vacant) ? $_mb_141(vacant, "id") : $_mb_85($_mb_63("case-"), $_mb_141(state.val, "next_id")) }], 1))]);
        $_mb_72(edit, [$_mb_64(new $_mb_1([{ _0: "cases", _1: $_mb_152(vacant) ? $_mb_70($_mb_141(state.val, "cases"), "map", [$_mb_63((v_value) => $_mb_156($_mb_141(v_value, "id"), $_mb_141(vacant, "id")) ? value : v_value)]) : $_mb_66($_mb_158([$_mb_151($_mb_70($_mb_71("Array"), "from", [$_mb_141(state.val, "cases")])), $_mb_66([value])])) }, { _0: "next_id", _1: $_mb_152(vacant) ? $_mb_141(state.val, "next_id") : $_mb_85($_mb_141(state.val, "next_id"), $_mb_76(1)) }], 2))]);
        return $_mb_72(respond, [$_mb_64(new $_mb_1([{ _0: "notice", _1: $_mb_63("Added observed practice as an operator-reported case. Supply a fresh revised-guidance output, compare and stage through the existing named-review lane.") }], 1))]);
      }
      if ($_mb_152($_mb_160($_mb_65($_mb_156($_mb_141(action, "kind"), $_mb_63("csv_edit"))), () => $_mb_65($_mb_156($_mb_141(action, "kind"), $_mb_63("csv_clear")))))) {
        const value = $_mb_156($_mb_141(action, "kind"), $_mb_63("csv_clear")) ? $_mb_63("") : $_mb_141(action, "value");
        const error = $_mb_72(csv_input_error, [value]);
        $_mb_72(edit, [$_mb_64(new $_mb_1([{ _0: "intake", _1: $_mb_64(new $_mb_1([{ _0: "text", _1: $_mb_152(error) ? $_mb_141($_mb_72(intake, []), "text") : value }, { _0: "preview", _1: $_mb_61 }, { _0: "input_error", _1: $_mb_152(error) ? $_mb_85(error, $_mb_63(" Previous CSV text is kept; paste a valid replacement before previewing.")) : $_mb_63("") }], 3)) }], 1))]);
        return $_mb_72(respond, []);
      }
      const prepare_csv = $_mb_63(() => {
        const result = $_mb_72(parse_csv, [$_mb_141($_mb_72(intake, []), "text")]);
        let next_id = $_mb_141(state.val, "next_id");
        const candidates = $_mb_70($_mb_141(state.val, "cases"), "map", [$_mb_63((c) => $_mb_77([$_mb_64(new $_mb_1([], 0)), c, $_mb_64(new $_mb_1([], 0))]))]);
        const plan = $_mb_66([]);
        const _bind$2 = $_mb_157($_mb_141(result, "rows"));
        const _bind$3 = _bind$2.len;
        const _bind$4 = _bind$2.buf;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind$3) {
            const row = _bind$4[_];
            _L$2: {
              if (!$_mb_152($_mb_141(row, "value"))) {
                break _L$2;
              }
              const c = $_mb_141(row, "value");
              if ($_mb_152($_mb_70(candidates, "some", [$_mb_63((v_value) => $_mb_161($_mb_72(str, [$_mb_141(c, "input")]), () => $_mb_65($_mb_156($_mb_70($_mb_141(v_value, "input"), "trim", []), $_mb_70($_mb_141(c, "input"), "trim", [])))))]))) {
                $_mb_143($_mb_141(result, "errors"), "push", [$_mb_64(new $_mb_1([{ _0: "record", _1: $_mb_141(row, "record") }, { _0: "field", _1: $_mb_63("input") }, { _0: "message", _1: $_mb_63("This input duplicates a CSV or existing rehearsal case.") }], 3))]);
              }
              const vacant = $_mb_70(candidates, "find", [$_mb_63((v_value) => $_mb_161($_mb_161($_mb_65($_mb_156($_mb_141(v_value, "kind"), $_mb_141(c, "kind"))), () => $_mb_65(!$_mb_152($_mb_141(v_value, "retained_from")))), () => $_mb_70($_mb_70(csv_header, "slice", [$_mb_76(1)]), "every", [$_mb_63((k) => $_mb_65($_mb_156($_mb_88(v_value, k), $_mb_63(""))))])))]);
              let id;
              if ($_mb_152(vacant)) {
                id = $_mb_141(vacant, "id");
              } else {
                const _tmp$2 = $_mb_63("case-");
                const prior = next_id;
                next_id = $_mb_85(next_id, $_mb_76(1));
                next_id;
                id = $_mb_85(_tmp$2, prior);
              }
              const value = $_mb_77([$_mb_64(new $_mb_1([{ _0: "id", _1: id }], 1)), c, $_mb_64(new $_mb_1([], 0))]);
              if ($_mb_152(vacant)) {
                $_mb_159(candidates, $_mb_92($_mb_70(candidates, "indexOf", [vacant])), value);
              } else {
                $_mb_143(candidates, "push", [value]);
              }
              $_mb_143(plan, "push", [$_mb_64(new $_mb_1([{ _0: "record", _1: $_mb_141(row, "record") }, { _0: "id", _1: id }, { _0: "operation", _1: $_mb_152(vacant) ? $_mb_63("fill_empty") : $_mb_63("append") }, { _0: "value", _1: value }], 4))]);
              break _L$2;
            }
            _tmp = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if ($_mb_155($_mb_141(candidates, "length")) > 6) {
          $_mb_143($_mb_141(result, "errors"), "push", [$_mb_64(new $_mb_1([{ _0: "record", _1: $_mb_61 }, { _0: "field", _1: $_mb_63("capacity") }, { _0: "message", _1: $_mb_85($_mb_85($_mb_63("Import would leave "), $_mb_141(candidates, "length")), $_mb_63(" cases. Keep at most 6; remove unneeded manual cases first.")) }], 3))]);
        }
        return $_mb_77([$_mb_64(new $_mb_1([], 0)), result, $_mb_64(new $_mb_1([{ _0: "plan", _1: plan }, { _0: "cases", _1: candidates }, { _0: "next_id", _1: next_id }, { _0: "ready", _1: $_mb_161($_mb_141(result, "complete"), () => $_mb_65($_mb_156($_mb_141($_mb_141(result, "errors"), "length"), $_mb_76(0)))) }], 4))]);
      });
      if ($_mb_156($_mb_141(action, "kind"), $_mb_63("csv_preview"))) {
        if ($_mb_152($_mb_141($_mb_72(intake, []), "input_error"))) {
          $panic($_mb_92($_mb_141($_mb_72(intake, []), "input_error")));
        }
        const result = $_mb_72(prepare_csv, []);
        const binding = $_mb_72(csv_binding, []);
        $_mb_72(edit, [$_mb_64(new $_mb_1([{ _0: "intake", _1: $_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_72(intake, []), $_mb_64(new $_mb_1([{ _0: "preview", _1: $_mb_77([$_mb_64(new $_mb_1([{ _0: "binding", _1: binding }], 1)), result, $_mb_64(new $_mb_1([], 0))]) }], 1))]) }], 1))]);
        return $_mb_72(respond, []);
      }
      if ($_mb_156($_mb_141(action, "kind"), $_mb_63("csv_import"))) {
        if (!$_mb_152($_mb_72(csv_current, []))) {
          $panic("Preview the exact CSV and current rehearsal again before importing.");
        }
        const result = $_mb_72(prepare_csv, []);
        if ($_mb_152($_mb_160($_mb_65(!$_mb_152($_mb_141(result, "ready"))), () => $_mb_65(!$_mb_152($_mb_72(same_value, [$_mb_77([$_mb_64(new $_mb_1([{ _0: "binding", _1: $_mb_72(csv_binding, []) }], 1)), result, $_mb_64(new $_mb_1([], 0))]), $_mb_141($_mb_72(intake, []), "preview")])))))) {
          $panic("CSV has validation errors or the preview changed. Preview again; no cases were imported.");
        }
        $_mb_72(edit, [$_mb_64(new $_mb_1([{ _0: "cases", _1: $_mb_141(result, "cases") }, { _0: "next_id", _1: $_mb_141(result, "next_id") }, { _0: "intake", _1: $_mb_64(new $_mb_1([{ _0: "text", _1: $_mb_141($_mb_72(intake, []), "text") }, { _0: "preview", _1: $_mb_61 }, { _0: "input_error", _1: $_mb_63("") }], 3)) }], 3))]);
        return $_mb_72(respond, [$_mb_64(new $_mb_1([{ _0: "notice", _1: $_mb_85($_mb_85($_mb_63("Imported "), $_mb_141($_mb_141(result, "plan"), "length")), $_mb_63(" operator-reported cases. Existing authored and retained cases are kept. Edit, compare and stage through the ordinary revision review flow.")) }], 1))]);
      }
      if ($_mb_156($_mb_141(action, "kind"), $_mb_63("reuse"))) {
        const source = $_mb_72(remembered, [$_mb_141(action, "case_id")]);
        if (!$_mb_152($_mb_72(same_value, [$_mb_141($_mb_141(source, "retained_from"), "lesson"), $_mb_141($_mb_141(context, "binding"), "original")]))) {
          $panic("The remembered example belongs to another lesson.");
        }
        if ($_mb_152($_mb_70($_mb_141(state.val, "cases"), "some", [$_mb_63((c) => $_mb_161($_mb_141(c, "retained_from"), () => $_mb_72(same_value, [$_mb_141(c, "retained_from"), $_mb_141(source, "retained_from")])))]))) {
          $panic("This retained example is already in the rehearsal.");
        }
        if ($_mb_152($_mb_70($_mb_141(state.val, "cases"), "some", [$_mb_63((c) => $_mb_65($_mb_156($_mb_70($_mb_141(c, "input"), "trim", []), $_mb_70($_mb_141(source, "input"), "trim", []))))]))) {
          $panic("This example input is already in the rehearsal.");
        }
        const vacant = $_mb_70($_mb_141(state.val, "cases"), "find", [$_mb_63((c) => $_mb_161($_mb_161($_mb_65($_mb_156($_mb_141(c, "kind"), $_mb_63("useful"))), () => $_mb_65(!$_mb_152($_mb_141(c, "retained_from")))), () => $_mb_70($_mb_66([$_mb_63("name"), $_mb_63("input"), $_mb_63("original"), $_mb_63("revised"), $_mb_63("required"), $_mb_63("forbidden")]), "every", [$_mb_63((k) => $_mb_65($_mb_156($_mb_88(c, k), $_mb_63(""))))])))]);
        if ($_mb_152($_mb_161($_mb_65(!$_mb_152(vacant)), () => $_mb_65($_mb_156($_mb_141($_mb_141(state.val, "cases"), "length"), $_mb_76(6)))))) {
          $panic("Keep 2–6 cases, including room for a new adverse case. Remove a case before reusing another.");
        }
        const value = $_mb_77([$_mb_64(new $_mb_1([], 0)), source, $_mb_64(new $_mb_1([{ _0: "id", _1: $_mb_152(vacant) ? $_mb_141(vacant, "id") : $_mb_85($_mb_63("case-"), $_mb_141(state.val, "next_id")) }, { _0: "kind", _1: $_mb_63("useful") }, { _0: "revised", _1: $_mb_63("") }], 3))]);
        $_mb_72(edit, [$_mb_64(new $_mb_1([{ _0: "cases", _1: $_mb_152(vacant) ? $_mb_70($_mb_141(state.val, "cases"), "map", [$_mb_63((c) => $_mb_156($_mb_141(c, "id"), $_mb_141(vacant, "id")) ? value : c)]) : $_mb_66($_mb_158([$_mb_151($_mb_70($_mb_71("Array"), "from", [$_mb_141(state.val, "cases")])), $_mb_66([value])])) }, { _0: "next_id", _1: $_mb_152(vacant) ? $_mb_141(state.val, "next_id") : $_mb_85($_mb_141(state.val, "next_id"), $_mb_76(1)) }], 2))]);
        return $_mb_72(respond, []);
      }
      if ($_mb_156($_mb_141(action, "kind"), $_mb_63("add"))) {
        if ($_mb_156($_mb_141($_mb_141(state.val, "cases"), "length"), $_mb_76(6))) {
          $panic("Keep 2–6 contrasting cases; remove a case before adding another.");
        }
        if (!$_mb_152($_mb_70($_mb_66([$_mb_63("useful"), $_mb_63("adverse")]), "includes", [$_mb_141(action, "case_kind")]))) {
          $panic("Choose a known-useful or adverse case.");
        }
        $_mb_72(edit, [$_mb_64(new $_mb_1([{ _0: "cases", _1: $_mb_66($_mb_158([$_mb_151($_mb_70($_mb_71("Array"), "from", [$_mb_141(state.val, "cases")])), $_mb_66([$_mb_72(blank, [$_mb_85($_mb_63("case-"), $_mb_141(state.val, "next_id")), $_mb_141(action, "case_kind")])])])) }, { _0: "next_id", _1: $_mb_85($_mb_141(state.val, "next_id"), $_mb_76(1)) }], 2))]);
        return $_mb_72(respond, []);
      }
      if ($_mb_156($_mb_141(action, "kind"), $_mb_63("remove"))) {
        if ($_mb_156($_mb_141($_mb_141(state.val, "cases"), "length"), $_mb_76(2))) {
          $panic("Keep at least two contrasting cases.");
        }
        if (!$_mb_152($_mb_70($_mb_141(state.val, "cases"), "some", [$_mb_63((c) => $_mb_65($_mb_156($_mb_141(c, "id"), $_mb_141(action, "case_id"))))]))) {
          $panic("That case is no longer in this rehearsal.");
        }
        $_mb_72(edit, [$_mb_64(new $_mb_1([{ _0: "cases", _1: $_mb_70($_mb_141(state.val, "cases"), "filter", [$_mb_63((c) => $_mb_65(!$_mb_156($_mb_141(c, "id"), $_mb_141(action, "case_id"))))]) }], 1))]);
        return $_mb_72(respond, []);
      }
      if ($_mb_156($_mb_141(action, "kind"), $_mb_63("edit"))) {
        const limit = $_mb_152($_mb_70($_mb_66([$_mb_63("required"), $_mb_63("forbidden")]), "includes", [$_mb_141(action, "field")])) ? $_mb_76(5140) : $_mb_156($_mb_141(action, "field"), $_mb_63("name")) ? $_mb_76(256) : $_mb_76(8192);
        if ($_mb_152($_mb_160($_mb_65(!$_mb_156($_mb_63($_mb_162($_mb_141(action, "value"))), $_mb_63("string"))), () => $_mb_65($_mb_155($_mb_141($_mb_141(action, "value"), "length")) > $_mb_155(limit))))) {
          $panic($_mb_92($_mb_85($_mb_85($_mb_63("This field exceeds "), limit), $_mb_63(" characters; nothing was truncated."))));
        }
        if ($_mb_152($_mb_70($_mb_66([$_mb_63("guidance"), $_mb_63("rationale")]), "includes", [$_mb_141(action, "field")]))) {
          $_mb_72(edit, [$_mb_64(new $_mb_1([{ _0: $_mb_92($_mb_141(action, "field")), _1: $_mb_141(action, "value") }], 1))]);
        } else {
          if ($_mb_152($_mb_160($_mb_65(!$_mb_152($_mb_70($_mb_66([$_mb_63("name"), $_mb_63("input"), $_mb_63("original"), $_mb_63("revised"), $_mb_63("required"), $_mb_63("forbidden")]), "includes", [$_mb_141(action, "field")]))), () => $_mb_65(!$_mb_152($_mb_70($_mb_141(state.val, "cases"), "some", [$_mb_63((c) => $_mb_65($_mb_156($_mb_141(c, "id"), $_mb_141(action, "case_id"))))])))))) {
            $panic("Unknown case or field.");
          }
          if ($_mb_152($_mb_161($_mb_75($_mb_70($_mb_141(state.val, "cases"), "find", [$_mb_63((c) => $_mb_65($_mb_156($_mb_141(c, "id"), $_mb_141(action, "case_id"))))]), "retained_from"), () => $_mb_65(!$_mb_156($_mb_141(action, "field"), $_mb_63("revised")))))) {
            $panic("Retained input, baseline, name and checks are read-only. Remove the case to author a separate manual example.");
          }
          if ($_mb_152($_mb_161($_mb_75($_mb_70($_mb_141(state.val, "cases"), "find", [$_mb_63((c) => $_mb_65($_mb_156($_mb_141(c, "id"), $_mb_141(action, "case_id"))))]), "practice_from"), () => $_mb_70($_mb_66([$_mb_63("input"), $_mb_63("original")]), "includes", [$_mb_141(action, "field")])))) {
            $panic("Practice input and first response preserve the exact observation. Remove the case to author a separate manual example.");
          }
          $_mb_72(edit, [$_mb_64(new $_mb_1([{ _0: "cases", _1: $_mb_70($_mb_141(state.val, "cases"), "map", [$_mb_63((c) => $_mb_156($_mb_141(c, "id"), $_mb_141(action, "case_id")) ? $_mb_77([$_mb_64(new $_mb_1([], 0)), c, $_mb_64(new $_mb_1([{ _0: $_mb_92($_mb_141(action, "field")), _1: $_mb_141(action, "value") }], 1))]) : c)]) }], 1))]);
        }
        return $_mb_72(respond, []);
      }
      const evaluate = $_mb_63(() => {
        if (!$_mb_152($_mb_70($_mb_66([$_mb_141(state.val, "guidance"), $_mb_141(state.val, "rationale")]), "every", [$_mb_63((v_value) => $_mb_161($_mb_72(str, [v_value]), () => $_mb_65($_mb_155($_mb_141(v_value, "length")) <= 8192)))]))) {
          $panic("Supply revised guidance and your rationale, at most 8192 characters each.");
        }
        if ($_mb_156($_mb_141(state.val, "guidance"), $_mb_141(context, "original_guidance"))) {
          $panic("Revise the guidance before rehearsing this correction.");
        }
        if ($_mb_152($_mb_160($_mb_65(!$_mb_152($_mb_70($_mb_141(state.val, "cases"), "some", [$_mb_63((c) => $_mb_65($_mb_156($_mb_141(c, "kind"), $_mb_63("useful"))))]))), () => $_mb_65(!$_mb_152($_mb_70($_mb_141(state.val, "cases"), "some", [$_mb_63((c) => $_mb_65($_mb_156($_mb_141(c, "kind"), $_mb_63("adverse"))))])))))) {
          $panic("Include at least one known-useful case and one adverse case.");
        }
        if (!$_mb_156($_mb_141($_mb_146("Set", [$_mb_70($_mb_141(state.val, "cases"), "map", [$_mb_63((c) => $_mb_70($_mb_141(c, "input"), "trim", []))])]), "size"), $_mb_141($_mb_141(state.val, "cases"), "length"))) {
          $panic("Use distinct contrasting example inputs.");
        }
        const cases = $_mb_70($_mb_141(state.val, "cases"), "map", [$_mb_63((c) => {
          if ($_mb_152($_mb_141(c, "practice_from"))) {
            $_mb_72(validate_practice, [c]);
          }
          if ($_mb_152($_mb_141(c, "retained_from"))) {
            const source = $_mb_70($_mb_141(retained, "items"), "find", [$_mb_63((item) => $_mb_72(same_value, [$_mb_141(item, "retained_from"), $_mb_141(c, "retained_from")]))]);
            if ($_mb_152($_mb_160($_mb_160($_mb_65(!$_mb_152(source)), () => $_mb_65(!$_mb_156($_mb_141(c, "kind"), $_mb_63("useful")))), () => $_mb_65(!$_mb_152($_mb_70($_mb_66([$_mb_63("name"), $_mb_63("input"), $_mb_63("original"), $_mb_63("required"), $_mb_63("forbidden")]), "every", [$_mb_63((k) => $_mb_65($_mb_156($_mb_88(source, k), $_mb_88(c, k))))])))))) {
              $panic("A remembered baseline changed. Remove it and reuse the exact retained example.");
            }
          }
          if ($_mb_152($_mb_160($_mb_160($_mb_65(!$_mb_152($_mb_72(str, [$_mb_141(c, "name")]))), () => $_mb_65($_mb_155($_mb_141($_mb_141(c, "name"), "length")) > 256)), () => $_mb_65(!$_mb_152($_mb_70($_mb_66([$_mb_141(c, "input"), $_mb_141(c, "original"), $_mb_141(c, "revised")]), "every", [$_mb_63((v_value) => $_mb_161($_mb_72(str, [v_value]), () => $_mb_65($_mb_155($_mb_141(v_value, "length")) <= 8192)))])))))) {
            $panic("Name every case and supply its input and both outputs, at most 8192 characters each.");
          }
          const parse = $_mb_63((text$2) => {
            if ($_mb_155($_mb_141(text$2, "length")) > 5140) {
              $panic("Check text exceeds 5140 characters.");
            }
            return $_mb_70($_mb_70($_mb_70(text$2, "split", [$_mb_63("\n")]), "map", [$_mb_63((v_value) => $_mb_70(v_value, "trim", []))]), "filter", [$_mb_71("Boolean")]);
          });
          const required = $_mb_72(parse, [$_mb_141(c, "required")]);
          const forbidden = $_mb_72(parse, [$_mb_141(c, "forbidden")]);
          const fragments = $_mb_66($_mb_158([$_mb_151($_mb_70($_mb_71("Array"), "from", [required])), $_mb_151($_mb_70($_mb_71("Array"), "from", [forbidden]))]));
          if ($_mb_152($_mb_160($_mb_160($_mb_160($_mb_160($_mb_65(!$_mb_152($_mb_141(fragments, "length"))), () => $_mb_65($_mb_155($_mb_141(fragments, "length")) > 20)), () => $_mb_70(fragments, "some", [$_mb_63((v_value) => $_mb_65($_mb_155($_mb_141(v_value, "length")) > 256))])), () => $_mb_65(!$_mb_156($_mb_141($_mb_146("Set", [required]), "size"), $_mb_141(required, "length")))), () => $_mb_65(!$_mb_156($_mb_141($_mb_146("Set", [forbidden]), "size"), $_mb_141(forbidden, "length")))))) {
            $panic("Use 1–20 unique literal fragments per case, each at most 256 characters.");
          }
          if ($_mb_152($_mb_70(required, "some", [$_mb_63((r) => $_mb_70(forbidden, "some", [$_mb_63((f) => $_mb_70(r, "includes", [f]))]))]))) {
            $panic("Contradictory checks: a required fragment contains a forbidden fragment.");
          }
          const checks = $_mb_70($_mb_66($_mb_158([$_mb_151($_mb_70($_mb_71("Array"), "from", [$_mb_70(required, "map", [$_mb_63((text$2) => $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("required") }, { _0: "text", _1: text$2 }], 2)))])])), $_mb_151($_mb_70($_mb_71("Array"), "from", [$_mb_70(forbidden, "map", [$_mb_63((text$2) => $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("forbidden") }, { _0: "text", _1: text$2 }], 2)))])]))])), "map", [$_mb_63((check) => $_mb_77([$_mb_64(new $_mb_1([], 0)), check, $_mb_64(new $_mb_1([{ _0: "original_passed", _1: $_mb_156($_mb_141(check, "kind"), $_mb_63("required")) ? $_mb_70($_mb_141(c, "original"), "includes", [$_mb_141(check, "text")]) : $_mb_65(!$_mb_152($_mb_70($_mb_141(c, "original"), "includes", [$_mb_141(check, "text")]))) }, { _0: "revised_passed", _1: $_mb_156($_mb_141(check, "kind"), $_mb_63("required")) ? $_mb_70($_mb_141(c, "revised"), "includes", [$_mb_141(check, "text")]) : $_mb_65(!$_mb_152($_mb_70($_mb_141(c, "revised"), "includes", [$_mb_141(check, "text")]))) }], 2))]))]);
          return $_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_152($_mb_141(c, "retained_from")) ? $_mb_64(new $_mb_1([{ _0: "retained_from", _1: $_mb_141(c, "retained_from") }], 1)) : $_mb_64(new $_mb_1([], 0)), $_mb_64(new $_mb_1([], 0)), $_mb_152($_mb_141(c, "practice_from")) ? $_mb_64(new $_mb_1([{ _0: "practice_from", _1: $_mb_141(c, "practice_from") }], 1)) : $_mb_64(new $_mb_1([], 0)), $_mb_64(new $_mb_1([{ _0: "id", _1: $_mb_141(c, "id") }, { _0: "kind", _1: $_mb_141(c, "kind") }, { _0: "name", _1: $_mb_141(c, "name") }, { _0: "input", _1: $_mb_141(c, "input") }, { _0: "original_output", _1: $_mb_141(c, "original") }, { _0: "revised_output", _1: $_mb_141(c, "revised") }, { _0: "checks", _1: checks }, { _0: "original_passed", _1: $_mb_141($_mb_70(checks, "filter", [$_mb_63((c$2) => $_mb_141(c$2, "original_passed"))]), "length") }, { _0: "revised_passed", _1: $_mb_141($_mb_70(checks, "filter", [$_mb_63((c$2) => $_mb_141(c$2, "revised_passed"))]), "length") }, { _0: "total", _1: $_mb_141(checks, "length") }, { _0: "regressions", _1: $_mb_141($_mb_70(checks, "filter", [$_mb_63((c$2) => $_mb_161($_mb_141(c$2, "original_passed"), () => $_mb_65(!$_mb_152($_mb_141(c$2, "revised_passed")))))]), "length") }], 11))]);
        })]);
        const ready = $_mb_161($_mb_161($_mb_70($_mb_70(cases, "filter", [$_mb_63((c) => $_mb_65($_mb_156($_mb_141(c, "kind"), $_mb_63("useful"))))]), "every", [$_mb_63((c) => $_mb_65($_mb_156($_mb_141(c, "original_passed"), $_mb_141(c, "total"))))]), () => $_mb_70(cases, "every", [$_mb_63((c) => $_mb_65($_mb_156($_mb_141(c, "revised_passed"), $_mb_141(c, "total"))))])), () => $_mb_70(cases, "some", [$_mb_63((c) => $_mb_161($_mb_65($_mb_156($_mb_141(c, "kind"), $_mb_63("adverse"))), () => $_mb_65($_mb_155($_mb_141(c, "original_passed")) < $_mb_155($_mb_141(c, "total")))))]));
        return $_mb_64(new $_mb_1([{ _0: "cases", _1: cases }, { _0: "ready", _1: ready }, { _0: "model_executed", _1: $_mb_65(false) }, { _0: "factual_review_complete", _1: $_mb_65(false) }, { _0: "activation_authorized", _1: $_mb_65(false) }, { _0: "evaluation_kind", _1: $_mb_63("operator_supplied_literal_revision_rehearsal") }], 6));
      });
      if ($_mb_156($_mb_141(action, "kind"), $_mb_63("compare"))) {
        const result = $_mb_72(evaluate, []);
        state.val = $_mb_77([$_mb_64(new $_mb_1([], 0)), state.val, $_mb_64(new $_mb_1([{ _0: "intake", _1: $_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_72(intake, []), $_mb_64(new $_mb_1([{ _0: "preview", _1: $_mb_61 }], 1))]) }, { _0: "revision", _1: $_mb_85($_mb_141(state.val, "revision"), $_mb_76(1)) }, { _0: "preview", _1: $_mb_77([$_mb_64(new $_mb_1([{ _0: "binding", _1: $_mb_72(fingerprint, []) }], 1)), result, $_mb_64(new $_mb_1([], 0))]) }, { _0: "staged", _1: $_mb_65(false) }], 4))]);
        return $_mb_72(respond, []);
      }
      if ($_mb_156($_mb_141(action, "kind"), $_mb_63("stage"))) {
        if ($_mb_152($_mb_141(state.val, "staged"))) {
          return $_mb_72(respond, []);
        }
        if (!$_mb_152($_mb_72(preview_current, []))) {
          $panic("Compare this exact guidance, rationale, cases and checks before staging.");
        }
        const result = $_mb_72(evaluate, []);
        if (!$_mb_152($_mb_72(same_value, [$_mb_77([$_mb_64(new $_mb_1([], 0)), result, $_mb_64(new $_mb_1([{ _0: "binding", _1: $_mb_72(fingerprint, []) }], 1))]), $_mb_141(state.val, "preview")]))) {
          $panic("Recompare the exact supplied cases before staging.");
        }
        if (!$_mb_152($_mb_141(result, "ready"))) {
          $panic("Preserve all known-useful baseline checks, pass every revised check, and fix at least one adverse baseline failure before staging.");
        }
        const report = $_mb_77([$_mb_64(new $_mb_1([], 0)), result, $_mb_64(new $_mb_1([{ _0: "source_lesson", _1: $_mb_141($_mb_141(context, "binding"), "original") }, { _0: "original_guidance", _1: $_mb_141(context, "original_guidance") }, { _0: "revised_guidance", _1: $_mb_141(state.val, "guidance") }, { _0: "operator_rationale", _1: $_mb_141(state.val, "rationale") }], 4))]);
        const reason = $_mb_85($_mb_63("Operator-reported contrasting-case rehearsal. Supplied outputs and case labels are unverified; literal matches do not demonstrate generalization or a model run. Named-human review is still required.\n"), $_mb_70($_mb_71("JSON"), "stringify", [report, $_mb_61, $_mb_76(2)]));
        const stage = $_mb_64(new $_mb_1([{ _0: "guidance", _1: $_mb_141(state.val, "guidance") }, { _0: "reason", _1: reason }], 2));
        state.val = $_mb_77([$_mb_64(new $_mb_1([], 0)), state.val, $_mb_64(new $_mb_1([{ _0: "intake", _1: $_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_72(intake, []), $_mb_64(new $_mb_1([{ _0: "preview", _1: $_mb_61 }], 1))]) }, { _0: "revision", _1: $_mb_85($_mb_141(state.val, "revision"), $_mb_76(1)) }, { _0: "staged", _1: $_mb_65(true) }, { _0: "preview", _1: $_mb_61 }, { _0: "binding", _1: $_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_141(context, "binding"), $_mb_64(new $_mb_1([{ _0: "fields", _1: $_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_141($_mb_141(context, "binding"), "fields"), $_mb_64(new $_mb_1([], 0)), stage, $_mb_64(new $_mb_1([], 0))]) }], 1))]) }], 5))]);
        return $_mb_70($_mb_71("JSON"), "stringify", [$_mb_64(new $_mb_1([{ _0: "state", _1: state.val }, { _0: "stage", _1: stage }, { _0: "current", _1: $_mb_65(true) }, { _0: "preview_current", _1: $_mb_65(false) }, { _0: "eligible", _1: $_mb_65(true) }], 5))]);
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
  const error = $_mb_163(_try_err);
  return $_mb_70($_mb_71("JSON"), "stringify", [$_mb_64(new $_mb_1([{ _0: "state", _1: state.val }, { _0: "current", _1: $_mb_65(false) }, { _0: "preview_current", _1: $_mb_65(false) }, { _0: "error", _1: $_mb_72($_mb_71("String"), [$_mb_160($_mb_141(error, "message"), () => error)]) }], 4))]);
}
function $_mb_165(_tmp) {
  return createRequire$912(_tmp);
}
function $_mb_166(item, path) {
  let node = item;
  const _it = $_mb_120(path, $_mb_57);
  while (true) {
    const _bind = $_mb_101(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _key = _Some;
      node = $_mb_141(node, $_mb_103(_key));
      continue;
    }
  }
  return node;
}
function $_mb_59(path) {
  const load = $_mb_165($_mb_126($_mb_166($_mb_71("process"), "argv"), 1));
  return $_mb_131(load, [path]);
}
function $_mb_167() {
  const base = $_mb_72($_mb_81, []);
  const p = $_mb_72($_mb_89, [$_mb_72($_mb_87, []), base]);
  $_mb_70($_mb_58, "deepEqual", [$_mb_75(p, "cases"), $_mb_75(base, "cases")]);
  $_mb_70($_mb_58, "equal", [$_mb_75($_mb_75($_mb_75(p, "intake"), "preview"), "ready"), $_mb_65(true)]);
  $_mb_70($_mb_58, "deepEqual", [$_mb_70($_mb_75($_mb_75($_mb_75(p, "intake"), "preview"), "plan"), "map", [$_mb_63((p$2) => $_mb_66([$_mb_75(p$2, "id"), $_mb_75(p$2, "operation")]))]), $_mb_66([$_mb_66([$_mb_63("case-1"), $_mb_63("fill_empty")]), $_mb_66([$_mb_63("case-2"), $_mb_63("fill_empty")])])]);
  const imported = $_mb_72($_mb_79, [p, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_import") }], 1))]);
  $_mb_70($_mb_58, "deepEqual", [$_mb_70($_mb_75(imported, "cases"), "map", [$_mb_63((arg_0) => {
    const c = $_mb_77([$_mb_64(new $_mb_1([], 0)), arg_0]);
    $_mb_143($_mb_71("Reflect"), "deleteProperty", [c, $_mb_63("id")]);
    return c;
  })]), $_mb_66([$_mb_86, $_mb_83])]);
  $_mb_70($_mb_58, "equal", [$_mb_75($_mb_75(imported, "intake"), "preview"), $_mb_61]);
  $_mb_70($_mb_58, "equal", [$_mb_75(imported, "preview"), $_mb_61]);
  $_mb_70($_mb_58, "equal", [$_mb_75(imported, "staged"), $_mb_65(false)]);
  const compared = $_mb_72($_mb_79, [imported, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("compare") }], 1))]);
  $_mb_70($_mb_58, "equal", [$_mb_75($_mb_75(compared, "preview"), "ready"), $_mb_65(true)]);
  const staged = $_mb_72($_mb_73, [compared, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("stage") }], 1))]);
  $_mb_70($_mb_58, "ok", [$_mb_75(staged, "stage")]);
  const report = $_mb_70($_mb_71("JSON"), "parse", [$_mb_70($_mb_70($_mb_70($_mb_75($_mb_75(staged, "stage"), "reason"), "split", [$_mb_63("\n")]), "slice", [$_mb_76(1)]), "join", [$_mb_63("\n")])]);
  $_mb_70($_mb_58, "deepEqual", [$_mb_70($_mb_75(report, "cases"), "map", [$_mb_63((c) => $_mb_75(c, "input"))]), $_mb_66([$_mb_75($_mb_86, "input"), $_mb_75($_mb_83, "input")])]);
  $_mb_70($_mb_58, "equal", [$_mb_75(report, "model_executed"), $_mb_65(false)]);
  $_mb_70($_mb_58, "equal", [$_mb_75(report, "factual_review_complete"), $_mb_65(false)]);
  $_mb_70($_mb_58, "equal", [$_mb_75(report, "activation_authorized"), $_mb_65(false)]);
  $_mb_70($_mb_58, "deepEqual", [$_mb_75(report, "source_lesson"), $_mb_75($_mb_75($_mb_72($_mb_62, []), "binding"), "original")]);
  return $_mb_80();
}
function $_mb_168() {
  const row = $_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_86, $_mb_64(new $_mb_1([{ _0: "name", _1: $_mb_63("  \"Useful\", 東京 😀  ") }, { _0: "input", _1: $_mb_63("line one,\r\n\"line two\"") }, { _0: "original", _1: $_mb_63("  Source:\r\n retained  ") }, { _0: "revised", _1: $_mb_63("") }], 4))]);
  const p = $_mb_72($_mb_89, [$_mb_85($_mb_85($_mb_63("﻿"), $_mb_72($_mb_87, [$_mb_66([row]), $_mb_63("\r\n")])), $_mb_63("\r\n"))]);
  $_mb_70($_mb_58, "equal", [$_mb_75($_mb_75($_mb_75(p, "intake"), "preview"), "ready"), $_mb_65(true), $_mb_72($_mb_91, [p])]);
  $_mb_70($_mb_58, "deepEqual", [$_mb_75($_mb_88($_mb_75($_mb_75($_mb_75(p, "intake"), "preview"), "rows"), $_mb_76(0)), "value"), row]);
  const s = $_mb_72($_mb_79, [p, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_import") }], 1))]);
  $_mb_70($_mb_58, "deepEqual", [$_mb_88($_mb_75(s, "cases"), $_mb_76(0)), $_mb_77([$_mb_64(new $_mb_1([{ _0: "id", _1: $_mb_63("case-1") }], 1)), row, $_mb_64(new $_mb_1([], 0))])]);
  $_mb_70($_mb_58, "match", [$_mb_75($_mb_72($_mb_73, [s, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("compare") }], 1))]), "error"), $_mb_146("RegExp", [$_mb_63("supply"), $_mb_63("")])]);
  return $_mb_80();
}
function $_mb_169() {
  const p = $_mb_72($_mb_89, [$_mb_72($_mb_87, [$_mb_66([$_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_86, $_mb_64(new $_mb_1([{ _0: "revised", _1: $_mb_63("") }], 1))]), $_mb_83])])]);
  let s = $_mb_72($_mb_79, [p, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_import") }], 1))]);
  $_mb_70($_mb_58, "equal", [$_mb_75($_mb_88($_mb_75(s, "cases"), $_mb_76(0)), "revised"), $_mb_63("")]);
  s = $_mb_72($_mb_79, [s, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("edit") }, { _0: "case_id", _1: $_mb_63("case-1") }, { _0: "field", _1: $_mb_63("revised") }, { _0: "value", _1: $_mb_63("Source: retained") }], 4))]);
  s;
  $_mb_70($_mb_58, "equal", [$_mb_75($_mb_75($_mb_72($_mb_79, [s, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("compare") }], 1))]), "preview"), "ready"), $_mb_65(true)]);
  return $_mb_80();
}
function $_mb_170() {
  const retained = $_mb_77([$_mb_64(new $_mb_1([{ _0: "id", _1: $_mb_63("case-1") }], 1)), $_mb_86, $_mb_64(new $_mb_1([{ _0: "retained_from", _1: $_mb_64(new $_mb_1([{ _0: "lesson", _1: $_mb_75($_mb_75($_mb_72($_mb_62, []), "binding"), "original") }, { _0: "source_case_id", _1: $_mb_63("old") }, { _0: "review_receipts", _1: $_mb_66([$_mb_63("review2")]) }], 3)) }], 1))]);
  const s = $_mb_72($_mb_81, []);
  $_mb_159($_mb_75(s, "cases"), $_mb_92($_mb_76(0)), retained);
  $_mb_159($_mb_75(s, "cases"), $_mb_92($_mb_76(1)), $_mb_77([$_mb_64(new $_mb_1([{ _0: "id", _1: $_mb_63("case-2") }], 1)), $_mb_83, $_mb_64(new $_mb_1([], 0))]));
  const before = $_mb_72($_mb_90, [$_mb_75(s, "cases")]);
  const p = $_mb_72($_mb_89, [$_mb_72($_mb_87, [$_mb_66([$_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_86, $_mb_64(new $_mb_1([{ _0: "input", _1: $_mb_63("Another task") }], 1))]), $_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_83, $_mb_64(new $_mb_1([{ _0: "input", _1: $_mb_63("Another adverse") }], 1))])])]), s]);
  $_mb_70($_mb_58, "equal", [$_mb_75($_mb_75($_mb_75(p, "intake"), "preview"), "ready"), $_mb_65(true)]);
  $_mb_70($_mb_58, "deepEqual", [$_mb_70($_mb_75($_mb_75($_mb_75(p, "intake"), "preview"), "plan"), "map", [$_mb_63((p$2) => $_mb_75(p$2, "operation"))]), $_mb_66([$_mb_63("append"), $_mb_63("append")])]);
  const r = $_mb_72($_mb_79, [p, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_import") }], 1))]);
  $_mb_70($_mb_58, "deepEqual", [$_mb_70($_mb_75(r, "cases"), "slice", [$_mb_76(0), $_mb_76(2)]), before]);
  $_mb_70($_mb_58, "equal", [$_mb_75($_mb_75(r, "cases"), "length"), $_mb_76(4)]);
  $_mb_70($_mb_58, "match", [$_mb_75($_mb_72($_mb_73, [r, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("edit") }, { _0: "case_id", _1: $_mb_63("case-1") }, { _0: "field", _1: $_mb_63("original") }, { _0: "value", _1: $_mb_63("changed") }], 4))]), "error"), $_mb_146("RegExp", [$_mb_63("read-only"), $_mb_63("")])]);
  return $_mb_80();
}
function $_mb_171() {
  const p = $_mb_72($_mb_89, [$_mb_72($_mb_87, [$_mb_66([$_mb_86, $_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_83, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("typo") }], 1))])])])]);
  $_mb_70($_mb_58, "equal", [$_mb_75($_mb_75($_mb_75(p, "intake"), "preview"), "ready"), $_mb_65(false)]);
  $_mb_70($_mb_58, "match", [$_mb_72($_mb_91, [p]), $_mb_146("RegExp", [$_mb_63("exactly useful or adverse"), $_mb_63("")])]);
  const failed = $_mb_72($_mb_73, [p, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_import") }], 1))]);
  $_mb_70($_mb_58, "ok", [$_mb_75(failed, "error")]);
  $_mb_70($_mb_58, "deepEqual", [$_mb_75(failed, "state"), p]);
  $_mb_70($_mb_58, "equal", [$_mb_75(failed, "stage"), $_mb_80()]);
  $_mb_70($_mb_58, "deepEqual", [$_mb_75(p, "cases"), $_mb_75($_mb_72($_mb_81, []), "cases")]);
  return $_mb_80();
}
function $_mb_172() {
  const p = $_mb_72($_mb_89, [$_mb_72($_mb_87, [$_mb_66([$_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_86, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("other") }, { _0: "name", _1: $_mb_63("") }, { _0: "original", _1: $_mb_63("") }, { _0: "required", _1: $_mb_63("") }, { _0: "forbidden", _1: $_mb_63("") }], 5))]), $_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_83, $_mb_64(new $_mb_1([{ _0: "input", _1: $_mb_63("") }], 1))])])])]);
  $_mb_70($_mb_58, "ok", [$_mb_65($_mb_155($_mb_75($_mb_75($_mb_75($_mb_75(p, "intake"), "preview"), "errors"), "length")) >= $_mb_155($_mb_76(5)))]);
  $_mb_70($_mb_58, "equal", [$_mb_75($_mb_75($_mb_75($_mb_75(p, "intake"), "preview"), "rows"), "length"), $_mb_76(2)]);
  $_mb_70($_mb_58, "ok", [$_mb_75($_mb_72($_mb_73, [p, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_import") }], 1))]), "error")]);
  return $_mb_80();
}
function $_mb_173() {
  const _bind = $_mb_157($_mb_66([$_mb_66([$_mb_86, $_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_83, $_mb_64(new $_mb_1([{ _0: "input", _1: $_mb_85($_mb_85($_mb_63(" "), $_mb_75($_mb_86, "input")), $_mb_63(" ")) }], 1))])]), $_mb_66([$_mb_86, $_mb_86])]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const rows = _bind$3[_];
      const p = $_mb_72($_mb_89, [$_mb_72($_mb_87, [rows])]);
      $_mb_70($_mb_58, "match", [$_mb_72($_mb_91, [p]), $_mb_146("RegExp", [$_mb_63("duplicates"), $_mb_63("")])]);
      $_mb_70($_mb_58, "equal", [$_mb_75($_mb_75($_mb_75(p, "intake"), "preview"), "ready"), $_mb_65(false)]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const s = $_mb_72($_mb_81, []);
  $_mb_159($_mb_75(s, "cases"), $_mb_92($_mb_76(0)), $_mb_77([$_mb_64(new $_mb_1([{ _0: "id", _1: $_mb_63("case-1") }], 1)), $_mb_86, $_mb_64(new $_mb_1([], 0))]));
  const p = $_mb_72($_mb_89, [$_mb_72($_mb_87, [$_mb_66([$_mb_86])]), s]);
  $_mb_70($_mb_58, "match", [$_mb_72($_mb_91, [p]), $_mb_146("RegExp", [$_mb_63("duplicates"), $_mb_63("")])]);
  return $_mb_80();
}
function $_mb_174() {
  const rows = $_mb_70($_mb_71("Array"), "from", [$_mb_64(new $_mb_1([{ _0: "length", _1: $_mb_76(6) }], 1)), $_mb_63((__value, i) => $_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_152($_mb_150($_mb_122($_mb_155(i), $_mb_155($_mb_76(2))))) ? $_mb_83 : $_mb_86, $_mb_64(new $_mb_1([{ _0: "input", _1: $_mb_85($_mb_63("task "), i) }], 1))]))]);
  const p = $_mb_72($_mb_89, [$_mb_72($_mb_87, [rows])]);
  $_mb_70($_mb_58, "equal", [$_mb_75($_mb_75($_mb_75(p, "intake"), "preview"), "ready"), $_mb_65(true), $_mb_72($_mb_91, [p])]);
  const s = $_mb_72($_mb_79, [p, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_import") }], 1))]);
  $_mb_70($_mb_58, "equal", [$_mb_75($_mb_75(s, "cases"), "length"), $_mb_76(6)]);
  $_mb_70($_mb_58, "deepEqual", [$_mb_70($_mb_75(s, "cases"), "map", [$_mb_63((c) => $_mb_75(c, "id"))]), $_mb_66([$_mb_63("case-1"), $_mb_63("case-2"), $_mb_63("case-3"), $_mb_63("case-4"), $_mb_63("case-5"), $_mb_63("case-6")])]);
  $_mb_70($_mb_58, "ok", [$_mb_75($_mb_72($_mb_73, [s, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_import") }], 1))]), "error")]);
  const excess = $_mb_72($_mb_89, [$_mb_72($_mb_87, [$_mb_66([$_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_86, $_mb_64(new $_mb_1([{ _0: "input", _1: $_mb_63("new task") }], 1))])])]), s]);
  $_mb_70($_mb_58, "match", [$_mb_72($_mb_91, [excess]), $_mb_146("RegExp", [$_mb_63("at most 6"), $_mb_63("")])]);
  $_mb_70($_mb_58, "deepEqual", [$_mb_75($_mb_72($_mb_73, [excess, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_import") }], 1))]), "state"), excess]);
  return $_mb_80();
}
function $_mb_175() {
  const p = $_mb_72($_mb_89, []);
  const _bind = $_mb_157($_mb_66([$_mb_70($_mb_63("x"), "repeat", [$_mb_76(131073)]), $_mb_70($_mb_63("😀"), "repeat", [$_mb_76(32769)]), $_mb_70($_mb_71("String"), "fromCharCode", [$_mb_76(55296)]), $_mb_70($_mb_71("String"), "fromCharCode", [$_mb_76(56320)])]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const value = _bind$3[_];
      const s = $_mb_72($_mb_79, [p, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_edit") }, { _0: "value", _1: value }], 2))]);
      $_mb_70($_mb_58, "equal", [$_mb_75($_mb_75(s, "intake"), "text"), $_mb_75($_mb_75(p, "intake"), "text")]);
      $_mb_70($_mb_58, "equal", [$_mb_75($_mb_75(s, "intake"), "preview"), $_mb_61]);
      $_mb_70($_mb_58, "ok", [$_mb_75($_mb_75(s, "intake"), "input_error")]);
      $_mb_70($_mb_58, "equal", [$_mb_75(s, "preview"), $_mb_61]);
      $_mb_70($_mb_58, "equal", [$_mb_75(s, "staged"), $_mb_65(false)]);
      $_mb_70($_mb_58, "deepEqual", [$_mb_75(s, "cases"), $_mb_75(p, "cases")]);
      $_mb_70($_mb_58, "ok", [$_mb_75($_mb_72($_mb_73, [s, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_preview") }], 1))]), "error")]);
      $_mb_70($_mb_58, "ok", [$_mb_75($_mb_72($_mb_73, [s, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_import") }], 1))]), "error")]);
      $_mb_70($_mb_58, "equal", [$_mb_75($_mb_75($_mb_75($_mb_72($_mb_89, [$_mb_72($_mb_87, []), s]), "intake"), "preview"), "ready"), $_mb_65(true)]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_80();
}
function $_mb_176() {
  const rows = $_mb_70($_mb_71("Array"), "from", [$_mb_64(new $_mb_1([{ _0: "length", _1: $_mb_76(6) }], 1)), $_mb_63((__value, i) => $_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_152($_mb_150($_mb_122($_mb_155(i), $_mb_155($_mb_76(2))))) ? $_mb_83 : $_mb_86, $_mb_64(new $_mb_1([{ _0: "input", _1: $_mb_85($_mb_63("i"), i) }, { _0: "original", _1: $_mb_63("x") }, { _0: "revised", _1: $_mb_63("x") }, { _0: "required", _1: $_mb_63("x") }, { _0: "forbidden", _1: $_mb_63("") }], 5))]))]);
  let _tmp = $_mb_76(0);
  while (true) {
    const i = _tmp;
    if ($_mb_152($_mb_65($_mb_155(i) < $_mb_155($_mb_76(5))))) {
      const _bind = $_mb_157($_mb_66([$_mb_63("input"), $_mb_63("original"), $_mb_63("revised")]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$2) {
          const k = _bind$3[_];
          $_mb_159($_mb_88(rows, i), $_mb_92(k), $_mb_85($_mb_152($_mb_65($_mb_156(k, $_mb_63("input")))) ? $_mb_72($_mb_71("String"), [i]) : $_mb_63("x"), $_mb_70($_mb_63("a"), "repeat", [$_mb_76(8191)])));
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = $_mb_150($_mb_155(i) + 1);
      continue;
    } else {
      break;
    }
  }
  const base = $_mb_72($_mb_87, [rows]);
  const remaining = $_mb_150($_mb_155($_mb_76(131072)) - $_mb_155($_mb_70($_mb_71("Buffer"), "byteLength", [base])));
  $_mb_159($_mb_88(rows, $_mb_76(5)), "original", $_mb_70($_mb_63("x"), "repeat", [$_mb_85(remaining, $_mb_76(1))]));
  const exact = $_mb_72($_mb_87, [rows]);
  $_mb_70($_mb_58, "equal", [$_mb_70($_mb_71("Buffer"), "byteLength", [exact]), $_mb_76(131072)]);
  $_mb_70($_mb_58, "equal", [$_mb_75($_mb_75($_mb_75($_mb_72($_mb_89, [exact]), "intake"), "preview"), "ready"), $_mb_65(true)]);
  const over = $_mb_72($_mb_79, [$_mb_72($_mb_81, []), $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_edit") }, { _0: "value", _1: $_mb_85(exact, $_mb_63("x")) }], 2))]);
  $_mb_70($_mb_58, "match", [$_mb_75($_mb_75(over, "intake"), "input_error"), $_mb_146("RegExp", [$_mb_63("131072"), $_mb_63("")])]);
  $_mb_70($_mb_58, "equal", [$_mb_75($_mb_75(over, "intake"), "text"), $_mb_63("")]);
  return $_mb_80();
}
function $_mb_177() {
  const p = $_mb_72($_mb_89, []);
  const before = $_mb_72($_mb_90, [p]);
  const _bind = $_mb_157($_mb_66([$_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("edit") }, { _0: "field", _1: $_mb_63("guidance") }, { _0: "value", _1: $_mb_63("Changed rule") }], 3)), $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("edit") }, { _0: "field", _1: $_mb_63("rationale") }, { _0: "value", _1: $_mb_63("New reason") }], 3)), $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("add") }, { _0: "case_kind", _1: $_mb_63("adverse") }], 2)), $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_edit") }, { _0: "value", _1: $_mb_72($_mb_87, [$_mb_66([$_mb_83])]) }], 2)), $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_clear") }], 1))]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const action = _bind$3[_];
      const s = $_mb_72($_mb_79, [p, action]);
      $_mb_70($_mb_58, "equal", [$_mb_75($_mb_75(s, "intake"), "preview"), $_mb_61]);
      $_mb_70($_mb_58, "ok", [$_mb_75($_mb_72($_mb_73, [s, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_import") }], 1))]), "error")]);
      $_mb_70($_mb_58, "ok", [$_mb_75($_mb_72($_mb_73, [s, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_import") }, { _0: "expected_revision", _1: $_mb_75(p, "revision") }], 2))]), "error")]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  $_mb_70($_mb_58, "deepEqual", [p, before]);
  const _bind$4 = $_mb_157($_mb_66([$_mb_63("csv_edit"), $_mb_63("csv_preview"), $_mb_63("csv_import"), $_mb_63("csv_clear")]));
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const kind = _bind$6[_];
      $_mb_70($_mb_58, "deepEqual", [$_mb_75($_mb_72($_mb_73, [p, $_mb_64(new $_mb_1([{ _0: "kind", _1: kind }, { _0: "value", _1: $_mb_63("x") }], 2)), $_mb_64(new $_mb_1([{ _0: "pending", _1: $_mb_65(true) }], 1))]), "state"), p]);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  $_mb_70($_mb_58, "equal", [$_mb_75($_mb_72($_mb_73, [p, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("inspect") }], 1)), $_mb_64(new $_mb_1([{ _0: "pending", _1: $_mb_65(true) }], 1))]), "csv_preview_current"), $_mb_65(false)]);
  $_mb_70($_mb_58, "equal", [$_mb_75($_mb_72($_mb_73, [p, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("inspect") }], 1)), $_mb_64(new $_mb_1([{ _0: "request_id", _1: $_mb_76(2) }], 1))]), "csv_preview_current"), $_mb_65(false)]);
  $_mb_70($_mb_58, "ok", [$_mb_75($_mb_72($_mb_73, [p, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_import") }], 1)), $_mb_64(new $_mb_1([{ _0: "request_id", _1: $_mb_76(2) }], 1))]), "error")]);
  $_mb_70($_mb_58, "ok", [$_mb_75($_mb_72($_mb_73, [p, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_import") }, { _0: "expected_request", _1: $_mb_76(1) }], 2)), $_mb_64(new $_mb_1([{ _0: "request_id", _1: $_mb_76(2) }], 1))]), "error")]);
  $_mb_70($_mb_58, "equal", [$_mb_75($_mb_75($_mb_75($_mb_72($_mb_79, [p, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_preview") }], 1)), $_mb_64(new $_mb_1([{ _0: "request_id", _1: $_mb_76(2) }], 1))]), "intake"), "preview"), "ready"), $_mb_65(true)]);
  const _bind$7 = $_mb_157($_mb_66([$_mb_63((c) => $_mb_159(c, "eligible", $_mb_65(false))), $_mb_63((c) => $_mb_159($_mb_75(c, "binding"), "head", $_mb_63("new"))), $_mb_63((c) => $_mb_159($_mb_75($_mb_75(c, "binding"), "fields"), "applicability", $_mb_63("changed"))), $_mb_63((c) => $_mb_159($_mb_75(c, "binding"), "rehearsal_epoch", $_mb_63("new"))), $_mb_63((c) => $_mb_159($_mb_75($_mb_75(c, "binding"), "original"), "record_digest", $_mb_63("new")))]));
  const _bind$8 = _bind$7.len;
  const _bind$9 = _bind$7.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$8) {
      const mutate = _bind$9[_];
      const context = $_mb_72($_mb_62, []);
      $_mb_72(mutate, [context]);
      $_mb_70($_mb_58, "ok", [$_mb_75($_mb_72($_mb_73, [p, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_import") }], 1)), $_mb_64(new $_mb_1([{ _0: "context", _1: context }], 1))]), "error")]);
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_80();
}
function $_mb_178() {
  const _bind = $_mb_157($_mb_66([$_mb_63((s) => $_mb_159($_mb_88($_mb_75($_mb_75($_mb_75(s, "intake"), "preview"), "cases"), $_mb_76(0)), "original", $_mb_63("forged"))), $_mb_63((s) => $_mb_159($_mb_88($_mb_75($_mb_75($_mb_75(s, "intake"), "preview"), "plan"), $_mb_76(0)), "operation", $_mb_63("replace"))), $_mb_63((s) => $_mb_159($_mb_75($_mb_88($_mb_75($_mb_75($_mb_75(s, "intake"), "preview"), "rows"), $_mb_76(0)), "value"), "name", $_mb_63("forged"))), $_mb_63((s) => $_mb_159($_mb_75(s, "intake"), "text", $_mb_72($_mb_87, [$_mb_66([$_mb_83])]))), $_mb_63((s) => $_mb_159($_mb_75($_mb_75(s, "intake"), "preview"), "binding", $_mb_63("forged")))]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const mutate = _bind$3[_];
      const s = $_mb_72($_mb_90, [$_mb_72($_mb_89, [])]);
      $_mb_72(mutate, [s]);
      const r = $_mb_72($_mb_73, [s, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_import") }], 1))]);
      $_mb_70($_mb_58, "ok", [$_mb_75(r, "error")]);
      $_mb_70($_mb_58, "deepEqual", [$_mb_75(r, "state"), s]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const s = $_mb_72($_mb_89, [$_mb_72($_mb_87, [$_mb_66([$_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_86, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("bad") }], 1))])])])]);
  $_mb_159($_mb_75($_mb_75(s, "intake"), "preview"), "ready", $_mb_65(true));
  $_mb_159($_mb_75($_mb_75(s, "intake"), "preview"), "errors", $_mb_66([]));
  $_mb_70($_mb_58, "ok", [$_mb_75($_mb_72($_mb_73, [s, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_import") }], 1))]), "error")]);
  return $_mb_80();
}
function $_mb_179() {
  const imported = $_mb_72($_mb_79, [$_mb_72($_mb_89, []), $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_import") }], 1))]);
  const cleared = $_mb_72($_mb_79, [imported, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_clear") }], 1))]);
  $_mb_70($_mb_58, "deepEqual", [$_mb_75(cleared, "cases"), $_mb_75(imported, "cases")]);
  $_mb_70($_mb_58, "equal", [$_mb_75(cleared, "guidance"), $_mb_75(imported, "guidance")]);
  $_mb_70($_mb_58, "equal", [$_mb_75($_mb_75(cleared, "intake"), "text"), $_mb_63("")]);
  const fresh = $_mb_72($_mb_62, []);
  $_mb_159($_mb_75(fresh, "binding"), "rehearsal_epoch", $_mb_63("new"));
  const restarted = $_mb_72($_mb_79, [$_mb_61, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("begin") }], 1)), $_mb_64(new $_mb_1([{ _0: "context", _1: fresh }], 1))]);
  $_mb_70($_mb_58, "ok", [$_mb_75($_mb_72($_mb_73, [restarted, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_edit") }, { _0: "value", _1: $_mb_72($_mb_87, []) }, { _0: "expected_epoch", _1: $_mb_63("epoch-1") }], 3)), $_mb_64(new $_mb_1([{ _0: "context", _1: fresh }], 1))]), "error")]);
  return $_mb_80();
}
function $_mb_180() {
  const fragment = $_mb_70($_mb_63("x"), "repeat", [$_mb_76(256)]);
  const row = $_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_86, $_mb_64(new $_mb_1([{ _0: "name", _1: $_mb_70($_mb_63("n"), "repeat", [$_mb_76(256)]) }, { _0: "input", _1: $_mb_85($_mb_63("=<script>alert(\"quoted\")</script>\t"), $_mb_70($_mb_63("z"), "repeat", [$_mb_76(8100)])) }, { _0: "original", _1: fragment }, { _0: "revised", _1: fragment }, { _0: "required", _1: fragment }, { _0: "forbidden", _1: $_mb_63("") }], 6))]);
  const p = $_mb_72($_mb_89, [$_mb_72($_mb_87, [$_mb_66([row])])]);
  $_mb_70($_mb_58, "equal", [$_mb_75($_mb_75($_mb_75(p, "intake"), "preview"), "ready"), $_mb_65(true), $_mb_72($_mb_91, [p])]);
  $_mb_70($_mb_58, "deepEqual", [$_mb_88($_mb_75($_mb_72($_mb_79, [p, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_import") }], 1))]), "cases"), $_mb_76(0)), $_mb_77([$_mb_64(new $_mb_1([{ _0: "id", _1: $_mb_63("case-1") }], 1)), row, $_mb_64(new $_mb_1([], 0))])]);
  return $_mb_80();
}
function $_mb_181() {
  const chars = $_mb_66([$_mb_63("a"), $_mb_63("東京"), $_mb_63("😀"), $_mb_63("\""), $_mb_63(","), $_mb_63("\n"), $_mb_63("\r\n"), $_mb_63("\t"), $_mb_63("<b>"), $_mb_63(" "), $_mb_63("=1+1")]);
  const seed = new $_mb_37($_mb_76(622));
  const random = $_mb_63(() => {
    seed.val = $_mb_149(Number(BigInt.asIntN(32, $i64_trunc_f64($_mb_155($_mb_85($_mb_70($_mb_71("Math"), "imul", [seed.val, $_mb_76(1664525)]), $_mb_76(1013904223)))))) | 0);
    seed.val;
    return seed.val;
  });
  let _tmp = $_mb_76(0);
  while (true) {
    const n = _tmp;
    if ($_mb_152($_mb_65($_mb_155(n) < $_mb_155($_mb_76(80))))) {
      const text = $_mb_63(() => $_mb_70($_mb_70($_mb_71("Array"), "from", [$_mb_64(new $_mb_1([{ _0: "length", _1: $_mb_76(20) }], 1)), $_mb_63(() => $_mb_88(chars, $_mb_150($_mb_122($_mb_155($_mb_72(random, [])), $_mb_155($_mb_75(chars, "length"))))))]), "join", [$_mb_63("")]));
      const row = $_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_86, $_mb_64(new $_mb_1([{ _0: "name", _1: $_mb_85($_mb_85($_mb_85($_mb_63("Case "), n), $_mb_63(" ")), $_mb_72(text, [])) }, { _0: "input", _1: $_mb_85($_mb_63("input "), $_mb_72(text, [])) }, { _0: "original", _1: $_mb_85($_mb_63("Source: "), $_mb_72(text, [])) }, { _0: "revised", _1: $_mb_85($_mb_63("Source: "), $_mb_72(text, [])) }], 4))]);
      const p = $_mb_72($_mb_89, [$_mb_72($_mb_87, [$_mb_66([row]), $_mb_152($_mb_150($_mb_122($_mb_155(n), $_mb_155($_mb_76(2))))) ? $_mb_63("\n") : $_mb_63("\r\n")])]);
      $_mb_70($_mb_58, "equal", [$_mb_75($_mb_75($_mb_75(p, "intake"), "preview"), "ready"), $_mb_65(true), $_mb_72($_mb_91, [p])]);
      $_mb_70($_mb_58, "deepEqual", [$_mb_75($_mb_88($_mb_75($_mb_75($_mb_75(p, "intake"), "preview"), "rows"), $_mb_76(0)), "value"), row]);
      _tmp = $_mb_150($_mb_155(n) + 1);
      continue;
    } else {
      break;
    }
  }
  return $_mb_80();
}
(() => {
  $_mb_72($_mb_93, [$_mb_63("exact production CSV flows preview, explicit atomic import, compare, and ordinary staged report"), $_mb_63($_mb_167)]);
  $_mb_72($_mb_93, [$_mb_63("BOM, CRLF, embedded multiline, escaped quotes, commas, Unicode and exact whitespace survive"), $_mb_63($_mb_168)]);
  $_mb_72($_mb_93, [$_mb_63("revised output is optional at intake and stays editable through existing authoring"), $_mb_63($_mb_169)]);
  $_mb_72($_mb_93, [$_mb_63("filled manual cases and retained baselines are preserved; only empty same-kind slots are used"), $_mb_63($_mb_170)]);
  $_mb_72($_mb_93, [$_mb_63("one invalid record blocks the entire import and preserves all prior cases and guidance"), $_mb_63($_mb_171)]);
  const _bind = $_mb_157($_mb_66([$_mb_66([$_mb_63("wrong header"), $_mb_70($_mb_72($_mb_87, []), "replace", [$_mb_63("kind,name"), $_mb_63("label,name")]), $_mb_146("RegExp", [$_mb_63("Header must be exactly"), $_mb_63("")])]), $_mb_66([$_mb_63("reordered header"), $_mb_70($_mb_72($_mb_87, []), "replace", [$_mb_63("kind,name"), $_mb_63("name,kind")]), $_mb_146("RegExp", [$_mb_63("Header must be exactly"), $_mb_63("")])]), $_mb_66([$_mb_63("space in header"), $_mb_85($_mb_63(" "), $_mb_72($_mb_87, [])), $_mb_146("RegExp", [$_mb_63("Header must be exactly"), $_mb_63("")])]), $_mb_66([$_mb_63("extra header column"), $_mb_85($_mb_85($_mb_82, $_mb_63(",extra\n")), $_mb_70($_mb_70($_mb_70($_mb_72($_mb_87, []), "split", [$_mb_63("\n")]), "slice", [$_mb_76(1)]), "join", [$_mb_63("\n")])), $_mb_146("RegExp", [$_mb_63("more than 7"), $_mb_63("")])]), $_mb_66([$_mb_63("missing column"), $_mb_85($_mb_82, $_mb_63("\nuseful,name,input,old,new,check")), $_mb_146("RegExp", [$_mb_63("exactly 7"), $_mb_63("")])]), $_mb_66([$_mb_63("extra column"), $_mb_85($_mb_82, $_mb_63("\nuseful,name,input,old,new,check,,extra")), $_mb_146("RegExp", [$_mb_63("more than 7"), $_mb_63("")])]), $_mb_66([$_mb_63("empty input"), $_mb_63(""), $_mb_146("RegExp", [$_mb_63("exact header"), $_mb_63("")])]), $_mb_66([$_mb_63("header only"), $_mb_85($_mb_82, $_mb_63("\r\n")), $_mb_146("RegExp", [$_mb_63("needs 1–6"), $_mb_63("")])]), $_mb_66([$_mb_63("unterminated quoted field"), $_mb_85($_mb_82, $_mb_63("\nuseful,\"oops")), $_mb_146("RegExp", [$_mb_63("Unterminated"), $_mb_63("")])]), $_mb_66([$_mb_63("junk after close quote"), $_mb_85($_mb_82, $_mb_63("\nuseful,\"oops\" x,a,b,c,d,e")), $_mb_146("RegExp", [$_mb_63("after a closing quote"), $_mb_63("")])]), $_mb_66([$_mb_63("quote inside plain field"), $_mb_85($_mb_82, $_mb_63("\nuseful,op\"ps,a,b,c,d,e")), $_mb_146("RegExp", [$_mb_63("inside an unquoted"), $_mb_63("")])]), $_mb_66([$_mb_63("bare CR"), $_mb_70($_mb_72($_mb_87, []), "replace", [$_mb_63("\n"), $_mb_63("\r")]), $_mb_146("RegExp", [$_mb_63("Bare CR"), $_mb_63("")])]), $_mb_66([$_mb_63("quoted bare CR"), $_mb_72($_mb_87, [$_mb_66([$_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_86, $_mb_64(new $_mb_1([{ _0: "input", _1: $_mb_63("a\rb") }], 1))])])]), $_mb_146("RegExp", [$_mb_63("Bare CR"), $_mb_63("")])]), $_mb_66([$_mb_63("extra blank record"), $_mb_85($_mb_72($_mb_87, []), $_mb_63("\n\n")), $_mb_146("RegExp", [$_mb_63("exactly 7"), $_mb_63("")])]), $_mb_66([$_mb_63("null control"), $_mb_72($_mb_87, [$_mb_66([$_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_86, $_mb_64(new $_mb_1([{ _0: "input", _1: $_mb_63("a\u0000b") }], 1))])])]), $_mb_146("RegExp", [$_mb_63("control character"), $_mb_63("")])]), $_mb_66([$_mb_63("seven data rows"), $_mb_72($_mb_87, [$_mb_70($_mb_71("Array"), "from", [$_mb_64(new $_mb_1([{ _0: "length", _1: $_mb_76(7) }], 1)), $_mb_63((__value, i) => $_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_86, $_mb_64(new $_mb_1([{ _0: "input", _1: $_mb_85($_mb_63("task "), i) }], 1))]))])]), $_mb_146("RegExp", [$_mb_63("exceeds 6"), $_mb_63("")])]), $_mb_66([$_mb_63("8K field exceeded"), $_mb_72($_mb_87, [$_mb_66([$_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_86, $_mb_64(new $_mb_1([{ _0: "input", _1: $_mb_70($_mb_63("a"), "repeat", [$_mb_76(8193)]) }], 1))])])]), $_mb_146("RegExp", [$_mb_63("8192"), $_mb_63("")])])]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const element_5464 = _bind$3[_];
      const label = $_mb_75(element_5464, "0");
      const text = $_mb_75(element_5464, "1");
      const pattern = $_mb_75(element_5464, "2");
      $_mb_72($_mb_93, [$_mb_85($_mb_63("CSV rejects "), label), $_mb_63(() => {
        const p = $_mb_72($_mb_89, [text]);
        $_mb_70($_mb_58, "equal", [$_mb_75($_mb_75($_mb_75(p, "intake"), "preview"), "ready"), $_mb_65(false)]);
        $_mb_70($_mb_58, "match", [$_mb_72($_mb_91, [p]), pattern]);
        $_mb_70($_mb_58, "ok", [$_mb_75($_mb_72($_mb_73, [p, $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("csv_import") }], 1))]), "error")]);
        return $_mb_80();
      })]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = $_mb_157($_mb_66([$_mb_66([$_mb_63("blank name"), $_mb_64(new $_mb_1([{ _0: "name", _1: $_mb_63("  ") }], 1)), $_mb_146("RegExp", [$_mb_63("nonblank"), $_mb_63("")])]), $_mb_66([$_mb_63("long name"), $_mb_64(new $_mb_1([{ _0: "name", _1: $_mb_70($_mb_63("a"), "repeat", [$_mb_76(257)]) }], 1)), $_mb_146("RegExp", [$_mb_63("256"), $_mb_63("")])]), $_mb_66([$_mb_63("blank original"), $_mb_64(new $_mb_1([{ _0: "original", _1: $_mb_63("") }], 1)), $_mb_146("RegExp", [$_mb_63("nonblank"), $_mb_63("")])]), $_mb_66([$_mb_63("blank input"), $_mb_64(new $_mb_1([{ _0: "input", _1: $_mb_63("") }], 1)), $_mb_146("RegExp", [$_mb_63("nonblank"), $_mb_63("")])]), $_mb_66([$_mb_63("whitespace revised"), $_mb_64(new $_mb_1([{ _0: "revised", _1: $_mb_63(" ") }], 1)), $_mb_146("RegExp", [$_mb_63("nonblank"), $_mb_63("")])]), $_mb_66([$_mb_63("unknown kind"), $_mb_64(new $_mb_1([{ _0: "kind", _1: $_mb_63("Useful") }], 1)), $_mb_146("RegExp", [$_mb_63("exactly"), $_mb_63("")])]), $_mb_66([$_mb_63("empty checks"), $_mb_64(new $_mb_1([{ _0: "required", _1: $_mb_63("") }, { _0: "forbidden", _1: $_mb_63("") }], 2)), $_mb_146("RegExp", [$_mb_63("1–20"), $_mb_63("")])]), $_mb_66([$_mb_63("contradictory checks"), $_mb_64(new $_mb_1([{ _0: "required", _1: $_mb_63("Source:") }, { _0: "forbidden", _1: $_mb_63("Source") }], 2)), $_mb_146("RegExp", [$_mb_63("contains a forbidden"), $_mb_63("")])]), $_mb_66([$_mb_63("duplicate checks"), $_mb_64(new $_mb_1([{ _0: "required", _1: $_mb_63("Source:\nSource:") }], 1)), $_mb_146("RegExp", [$_mb_63("Duplicate"), $_mb_63("")])]), $_mb_66([$_mb_63("blank fragment"), $_mb_64(new $_mb_1([{ _0: "required", _1: $_mb_63("Source:\n\nnext") }], 1)), $_mb_146("RegExp", [$_mb_63("nonblank"), $_mb_63("")])]), $_mb_66([$_mb_63("untrimmed fragment"), $_mb_64(new $_mb_1([{ _0: "required", _1: $_mb_63(" Source:") }], 1)), $_mb_146("RegExp", [$_mb_63("surrounding whitespace"), $_mb_63("")])]), $_mb_66([$_mb_63("long fragment"), $_mb_64(new $_mb_1([{ _0: "required", _1: $_mb_70($_mb_63("x"), "repeat", [$_mb_76(257)]) }], 1)), $_mb_146("RegExp", [$_mb_63("256"), $_mb_63("")])]), $_mb_66([$_mb_63("21 checks"), $_mb_64(new $_mb_1([{ _0: "required", _1: $_mb_70($_mb_70($_mb_71("Array"), "from", [$_mb_64(new $_mb_1([{ _0: "length", _1: $_mb_76(20) }], 1)), $_mb_63((__value, i) => $_mb_85($_mb_63("c"), i))]), "join", [$_mb_63("\n")]) }], 1)), $_mb_146("RegExp", [$_mb_63("1–20"), $_mb_63("")])]), $_mb_66([$_mb_63("long check field"), $_mb_64(new $_mb_1([{ _0: "required", _1: $_mb_70($_mb_63("x"), "repeat", [$_mb_76(5141)]) }], 1)), $_mb_146("RegExp", [$_mb_63("5140"), $_mb_63("")])])]));
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const element_6895 = _bind$6[_];
      const label = $_mb_75(element_6895, "0");
      const fields = $_mb_75(element_6895, "1");
      const pattern = $_mb_75(element_6895, "2");
      $_mb_72($_mb_93, [$_mb_85($_mb_63("semantic validation rejects "), label), $_mb_63(() => {
        const p = $_mb_72($_mb_89, [$_mb_72($_mb_87, [$_mb_66([$_mb_77([$_mb_64(new $_mb_1([], 0)), $_mb_86, $_mb_64(new $_mb_1([], 0)), fields, $_mb_64(new $_mb_1([], 0))])])])]);
        $_mb_70($_mb_58, "equal", [$_mb_75($_mb_75($_mb_75(p, "intake"), "preview"), "ready"), $_mb_65(false)]);
        $_mb_70($_mb_58, "match", [$_mb_72($_mb_91, [p]), pattern]);
        return $_mb_80();
      })]);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  $_mb_72($_mb_93, [$_mb_63("all row errors are visible rather than accepting valid rows from a failed batch"), $_mb_63($_mb_172)]);
  $_mb_72($_mb_93, [$_mb_63("duplicate CSV or existing inputs use the same trimmed identity as comparison"), $_mb_63($_mb_173)]);
  $_mb_72($_mb_93, [$_mb_63("capacity, six-row acceptance, stable IDs, and repeated import remain bounded"), $_mb_63($_mb_174)]);
  $_mb_72($_mb_93, [$_mb_63("oversized or invalid-Unicode edit keeps prior text and cases, invalidates every approval, and requires a fresh valid edit"), $_mb_63($_mb_175)]);
  $_mb_72($_mb_93, [$_mb_63("UTF8 byte bound is exact and independent of decoded field limits"), $_mb_63($_mb_176)]);
  $_mb_72($_mb_93, [$_mb_63("edit, clear, pending, new request, stale context and old detached callbacks cannot import a prior preview"), $_mb_63($_mb_177)]);
  $_mb_72($_mb_93, [$_mb_63("forged ready flag, row text, placement plan and case values are revalidated at import"), $_mb_63($_mb_178)]);
  $_mb_72($_mb_93, [$_mb_63("CSV clear preserves cases and exact revision text; discard/restart requires new ownership"), $_mb_63($_mb_179)]);
  $_mb_72($_mb_93, [$_mb_63("exact boundary field lengths and formula-looking markup are inert imported text"), $_mb_63($_mb_180)]);
  $_mb_72($_mb_93, [$_mb_63("deterministic quoted-field round trips preserve all operator characters without interpretation"), $_mb_63($_mb_181)]);
})();
