// Generated from ui/rabbita-book/browser/lesson_revision_rehearsal_callbacks_tests by moon run build-browser.mbtx (ui/rabbita-book)
const { createRequire: createRequire$858 } = require("node:module");
const { dirname: dirname$856 } = require("node:path");
function $_mb_0(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function $_mb_1(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function $_mb_2(param0) {
  this.val = param0;
}
var $_mb_3 = (x, radix) => {
  return x.toString(radix);
};
function $_mb_4(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGcE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
var $_mb_5 = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var $_mb_6 = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var $_mb_7 = (c) => String.fromCharCode(c);
function $_mb_8(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $_mb_9(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGsE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
var $_mb_10 = () => globalThis;
var $_mb_11 = (obj, key) => obj[key];
var $_mb_12 = (obj, key, value) => { obj[key] = value };
var $_mb_13 = (self, args) => self(...args);
var $_mb_14 = (self, key, args) => self[key](...args);
var $_mb_15 = (self, args) => new self(...args);
var $_mb_16 = () => new Object();
var $_mb_17 = () => null;
var $_mb_18 = (n) => Object.is(n, null);
var $_mb_19 = (n) => Object.is(n, undefined);
var $_mb_20 = (n) => Object.is(typeof n, "number");
var $_mb_21 = (n) => Object.is(typeof n, "string");
var $_mb_22 = { method_0: $_mb_23, method_1: $_mb_24, method_2: $_mb_25, method_3: $_mb_26, method_4: $_mb_27, method_5: $_mb_28 };
var $_mb_29 = 0;
var $_mb_30 = 0;
var $_mb_31 = 0;
var $_mb_32 = 0;
var $_mb_33 = 0;
var $_mb_34 = 0;
var $_mb_35 = $_mb_10();
var $_mb_36 = new $_mb_0("", 0, 0);
var $_mb_37 = $_mb_38($_mb_39);
var $_mb_40 = 0;
var $_mb_41 = new $_mb_0(".", 0, 1);
var $_mb_42 = $_mb_43("node:assert/strict");
var $_mb_44 = $_mb_43("vm");
var $_mb_45 = $_mb_46($_mb_46($_mb_47("process"), "env"), "BOOK_BUNDLE");
var $_mb_48 = $_mb_43("crypto");
var $_mb_49 = $_mb_50(new $_mb_1([], 0));
var $_mb_51 = $_mb_52();
var $_mb_53 = $_mb_43("fs");
var $_mb_54 = $_mb_55($_mb_53, "readFileSync", [$_mb_45, $_mb_38("utf8")]);
var $_mb_56 = $_mb_57();
var $_mb_58 = new $_mb_0("7browser8fixtures", 0, 17);
var $_mb_59 = new $_mb_0("7browser8fixtures", 0, 17);
var $_mb_60 = $_mb_38((suffix) => {
  const keys = $_mb_55($_mb_55($_mb_47("Object"), "keys", [$_mb_56]), "filter", [$_mb_38((k) => {
    let _tmp;
    if (!$_mb_61($_mb_62(k), $_mb_58)) {
      const _tmp$2 = $_mb_62(k);
      const _bind = $_mb_62(suffix);
      _tmp = $_mb_63(_tmp$2, new $_mb_0(_bind, 0, _bind.length));
    } else {
      _tmp = false;
    }
    return $_mb_64(_tmp);
  })]);
  if ($_mb_65($_mb_46(keys, "length"))) {
    $_mb_55($_mb_42, "equal", [$_mb_46(keys, "length"), $_mb_66(1), suffix]);
    return $_mb_67($_mb_56, $_mb_67(keys, $_mb_66(0)));
  }
  const lexical = $_mb_68($_mb_69([$_mb_70($_mb_55($_mb_47("Array"), "from", [$_mb_71("Set", [$_mb_55($_mb_55($_mb_68($_mb_69([$_mb_70($_mb_55($_mb_47("Array"), "from", [$_mb_55($_mb_54, "matchAll", [$_mb_71("RegExp", [$_mb_38("(?:const|function)\\s+([A-Za-z_$][\\w$]*)"), $_mb_38("g")])])]))])), "map", [$_mb_38((m) => $_mb_67(m, $_mb_66(1)))]), "filter", [$_mb_38((k) => {
    let _tmp;
    if (!$_mb_61($_mb_62(k), $_mb_59)) {
      const _tmp$2 = $_mb_62(k);
      const _bind = $_mb_62(suffix);
      _tmp = $_mb_63(_tmp$2, new $_mb_0(_bind, 0, _bind.length));
    } else {
      _tmp = false;
    }
    return $_mb_64(_tmp);
  })])])]))]));
  $_mb_55($_mb_42, "equal", [$_mb_46(lexical, "length"), $_mb_66(1), suffix]);
  return $_mb_55($_mb_44, "runInContext", [$_mb_67(lexical, $_mb_66(0)), $_mb_56]);
});
var $_mb_72 = $_mb_38($_mb_73);
const _p = $_mb_74();
var $_mb_75 = _p;
var $_mb_76 = $_mb_38((m, key) => $_mb_46($_mb_55($_mb_46(m, "entries"), "find", [$_mb_38((e) => $_mb_64($_mb_77($_mb_46(e, "key"), key)))]), "value"));
var $_mb_78 = $_mb_38((m) => $_mb_55($_mb_79(m), "input", [$_mb_38("CSV case set · exact pasted text")]));
var $_mb_80 = $_mb_81($_mb_60, [$_mb_38("snapshot__test__step")]);
var $_mb_82 = $_mb_38((x) => $_mb_55($_mb_47("JSON"), "parse", [$_mb_81($_mb_81($_mb_60, [$_mb_38("json4Json17stringify_2einner")]), [x, $_mb_64(false), $_mb_66(0), $_mb_83()])]));
var $_mb_84 = $_mb_38((m) => $_mb_81($_mb_82, [$_mb_46($_mb_46($_mb_46($_mb_46(m, "outcome_lessons"), "history"), "change"), "revision_rehearsal")]));
var $_mb_85 = $_mb_38(() => $_mb_81($_mb_81($_mb_60, [$_mb_38("case__csv__test__preview")]), []));
var $_mb_86 = $_mb_38((m, k, arg_2, arg_3, arg_4) => {
  const f = $_mb_87(arg_2, () => $_mb_38(""));
  const v_value = $_mb_87(arg_3, () => $_mb_38(""));
  const id = $_mb_87(arg_4, () => $_mb_38(""));
  return $_mb_81($_mb_81($_mb_60, [$_mb_38("revision__rehearsal__test__step_2einner")]), [m, k, f, v_value, id]);
});
var $_mb_88 = $_mb_38((m) => {
  const r = $_mb_81($_mb_81($_mb_60, [$_mb_38("lesson__history__payload")]), [$_mb_46($_mb_46(m, "outcome_lessons"), "history")]);
  $_mb_55($_mb_42, "equal", [$_mb_46(r, "$tag"), $_mb_66(1)]);
  return $_mb_81($_mb_82, [$_mb_46(r, "_0")]);
});
var $_mb_89 = $_mb_81($_mb_60, [$_mb_38("revision__rehearsal__test__ready")]);
var $_mb_90 = $_mb_38(() => $_mb_81($_mb_81($_mb_60, [$_mb_38("case__csv__test__text")]), []));
var $_mb_91 = $_mb_43("node:test");
function $_mb_92(self, start, end) {
  return new $_mb_0(self.str, self.start + start | 0, self.start + end | 0);
}
function $_mb_93(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function $_mb_94(dst, dst_offset, src, src_offset, len) {
  $_mb_93(dst, dst_offset, src, src_offset, len);
}
function $_mb_95(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  $_mb_94(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function $_mb_96(self, obj) {
  $_mb_97(obj, { self: self, method_table: $_mb_22 });
}
function $_mb_98(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p$2 = src.length;
      if (src_offset >= 0 && src_offset <= (_p$2 - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return $_mb_95(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = $_mb_99(8);
    const _p$2 = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    $_mb_96(_string_builder, allocate_len);
    const _p$3 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    $_mb_96(_string_builder, src_offset);
    const _p$4 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    $_mb_96(_string_builder, dst_offset);
    const _p$5 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    $_mb_96(_string_builder, len);
    const _p$6 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    $_mb_96(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function $_mb_99(capacity) {
  return capacity >= 0 ? new $_mb_2("") : $panic("capacity must be non-negative");
}
function $_mb_26(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function $_mb_23(self, str) {
  self.val = `${self.val}${str}`;
}
function $_mb_100(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function $_mb_27(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_22 });
}
function $_mb_28(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_22 });
}
function $_mb_101(self, start, end) {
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
function $_mb_24(self, value, start, len) {
  $_mb_25(self, $_mb_101(value, start, start + len | 0));
}
function $_mb_97(self, logger) {
  logger.method_table.method_0(logger.self, $_mb_102(self));
}
function $_mb_103(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = $_mb_30;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : $_mb_29;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = $_mb_32;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : $_mb_31;
    }
  }
  return result;
}
function $_mb_104(self, radix) {
  return $_mb_3(self, radix);
}
function $_mb_105(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : $_mb_33;
  }
  return new $_mb_4(f, size_hint$2);
}
function _M0MPB4Iter4IterGcE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : $_mb_34;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function $_mb_106(length, value) {
  if (length <= 0) {
    return [];
  } else {
    const array = $make_array_len_and_init(length, value(0));
    let _tmp = 1;
    while (true) {
      const i = _tmp;
      if (i < length) {
        if (i >>> 0 < array.length) {
          array[i] = value(i);
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return array;
  }
}
function $_mb_107(self) {
  return self.str.substring(self.start, self.end);
}
function $_mb_108(self) {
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
          return $_mb_100(c1, c2);
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function $_mb_109(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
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
function $_mb_25(self, str) {
  self.val = `${self.val}${$_mb_107(str)}`;
}
function $_mb_110(pattern) {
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
function $_mb_111(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = $_mb_110(pattern);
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
function $_mb_112(data, start, candidate_end, first, last_offset, last) {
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
function $_mb_113(data, start, candidate_end, first, last_offset, last) {
  return $_mb_112(data, start, candidate_end, first, last_offset, last);
}
function $_mb_114(left, left_start, right, right_start, length) {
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
function $_mb_115(target, pattern) {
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
      const found = $_mb_113(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if ($_mb_114(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return $_mb_111(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function $_mb_116(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = $_mb_5(target.str, target_start, target_start + (target.end - target.start | 0) | 0, $_mb_6(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return $_mb_115(target, pattern);
  }
}
function $_mb_117(data, start, end, code) {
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
function $_mb_118(data, start, end, code) {
  return (end - start | 0) <= 8 ? $_mb_117(data, start, end, code) : $_mb_5(data, start, end, $_mb_7(code));
}
function $_mb_119(target, start, end, code) {
  const target_start = target.start;
  const found = $_mb_118(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function $_mb_120(self, code) {
  const found = $_mb_119(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function $_mb_121(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return $_mb_40;
    }
    case 1: {
      return $_mb_120(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : $_mb_116(self, str);
    }
  }
}
function $_mb_122(self, str) {
  const self_len = self.end - self.start | 0;
  const str_len = str.end - str.start | 0;
  if (str_len <= self_len) {
    const start = self_len - str_len | 0;
    return str_len === 0 || self.str.charCodeAt(self.start + start | 0) === str.str.charCodeAt(str.start) ? $_mb_109(self.str, self.start + start | 0, str.str, str.start, str_len) : false;
  } else {
    return false;
  }
}
function $_mb_63(self, str) {
  return $_mb_122(new $_mb_0(self, 0, self.length), str);
}
function $_mb_123(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function $_mb_124(self) {
  return self.buf.length;
}
function $_mb_125(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = $_mb_98(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function $_mb_126(self, required) {
  const old_cap = $_mb_124(self);
  const new_cap = $_mb_123(old_cap, self.len, required);
  $_mb_125(self, new_cap);
}
function $_mb_127(self, value) {
  if (self.len === self.buf.length) {
    $_mb_126(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function $_mb_128(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function $_mb_129(str, start, end, code) {
  return $_mb_128(str, start, end, code);
}
function $_mb_130(self, code) {
  return $_mb_129(self.str, self.start, self.end, code);
}
function $_mb_131(self, str) {
  const _bind = str.end - str.start | 0;
  switch (_bind) {
    case 0: {
      return true;
    }
    case 1: {
      return $_mb_130(self, str.str.charCodeAt(str.start));
    }
    default: {
      const _bind$2 = $_mb_121(self, str);
      return !(_bind$2 === undefined);
    }
  }
}
function $_mb_61(self, str) {
  return $_mb_131(new $_mb_0(self, 0, self.length), str);
}
function $_mb_132(self, f) {
  return new $_mb_4(() => {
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
function $_mb_133(self) {
  return String.fromCodePoint(self);
}
function $_mb_134(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return $_mb_132($_mb_108(self), (c) => {
      const _bind = $_mb_133(c);
      return new $_mb_0(_bind, 0, _bind.length);
    });
  }
  const remaining = new $_mb_8(self);
  return $_mb_105(() => {
    const _bind = remaining.val;
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _view = _Some;
      const _bind$2 = $_mb_121(_view, sep);
      if (_bind$2 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$2;
        const _end = _Some$2;
        remaining.val = $_mb_92(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return $_mb_92(_view, 0, _end);
      }
    }
  }, undefined);
}
function $_mb_135(self, sep) {
  return $_mb_134(new $_mb_0(self, 0, self.length), sep);
}
function $_mb_136(self) {
  return new $_mb_0(self, 0, self.length);
}
function $_mb_137(parts, separator) {
  if ((parts.end - parts.start | 0) === 0) {
    return "";
  } else {
    if ((parts.end - parts.start | 0) === 1) {
      const _one = parts.buf[parts.start];
      return $_mb_107($_mb_136(_one));
    } else {
      const _first = parts.buf[parts.start];
      const _x_buf = parts.buf;
      const _x_start = 1 + parts.start | 0;
      const _x_end = parts.end;
      const separator$2 = $_mb_107(separator);
      let result = $_mb_107($_mb_136(_first));
      const _bind = _x_end - _x_start | 0;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const part = _x_buf[_x_start + _ | 0];
          result = `${result}${separator$2}`;
          result = `${result}${$_mb_107($_mb_136(part))}`;
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return result;
    }
  }
}
function $_mb_102(self) {
  return $_mb_104(self, 10);
}
function $_mb_138(len) {
  return new _M0TPB5ArrayGsE(new Array(len), len);
}
function $_mb_139(len) {
  return new $_mb_9(new Array(len), len);
}
function $_mb_140(self, separator) {
  return $_mb_137(self, separator);
}
function $_mb_141(self, separator) {
  return $_mb_140(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len), separator);
}
function $_mb_142(self, key) {
  return $_mb_11(self, key);
}
function $_mb_143(self, key) {
  return $_mb_11(self, key);
}
function $_mb_144(self, index) {
  return $_mb_11(self, index);
}
function $_mb_145(self, index) {
  return $_mb_11(self, index);
}
function $_mb_146(self, key, value) {
  $_mb_12(self, key, value);
}
function $_mb_147(self, args) {
  return $_mb_13(self, args);
}
function $_mb_148(self, args) {
  return $_mb_13(self, args);
}
function $_mb_149(self, args) {
  return $_mb_13(self, args);
}
function $_mb_150(self, args) {
  return $_mb_13(self, args);
}
function $_mb_151(self, args) {
  return $_mb_13(self, args);
}
function $_mb_152(self, key, args) {
  return $_mb_14(self, key, args);
}
function $_mb_153(self, key, args) {
  return $_mb_14(self, key, args);
}
function $_mb_154(self, args) {
  return $_mb_15(self, args);
}
function $_mb_155(self, args) {
  return $_mb_15(self, args);
}
function $_mb_156(self, key, value) {
  $_mb_12(self, key, value);
}
function $_mb_74() {
  return $_mb_17();
}
function $_mb_157(target, key) {
  return $_mb_143(target, key);
}
function $_mb_158(v) {
  return !$_mb_18(v) && !$_mb_19(v);
}
function $_mb_55(target, name, args) {
  return $_mb_152(target, name, args);
}
function $_mb_159(target, name, args) {
  $_mb_55(target, name, args);
}
function $_mb_47(name) {
  return $_mb_157($_mb_35, name);
}
function $_mb_83() {
  return $_mb_47("undefined");
}
function $_mb_46(target, key) {
  return $_mb_158(target) ? $_mb_157(target, key) : $_mb_83();
}
function $_mb_160(val, fallback) {
  return $_mb_21(val) ? val : fallback;
}
function $_mb_161(target, key) {
  return $_mb_160($_mb_46(target, key), "");
}
function $_mb_71(name, args) {
  return $_mb_154($_mb_47(name), args);
}
function $_mb_38(item) {
  return item;
}
function $_mb_66(item) {
  return item;
}
function $_mb_64(item) {
  return item;
}
function $_mb_70(item) {
  return item;
}
function $_mb_50(fields) {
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
      $_mb_156(result, _key, _value);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function $_mb_65(item) {
  return $_mb_151($_mb_47("Boolean"), [item]);
}
function $_mb_62(item) {
  return $_mb_148($_mb_47("String"), [item]);
}
function $_mb_162(item) {
  return $_mb_153($_mb_47("Array"), "isArray", [item]);
}
function $_mb_163(item, limit) {
  if (!$_mb_162(item)) {
    return new $_mb_9([], 0);
  }
  const n = $_mb_142(item, "length");
  const _p$2 = n < limit ? n : limit;
  if (_p$2 <= 0) {
    return new $_mb_9([], 0);
  } else {
    const _p$3 = $_mb_139(_p$2);
    let _tmp = 0;
    while (true) {
      const _p$4 = _tmp;
      if (_p$4 < _p$2) {
        const _p$5 = $_mb_145(item, _p$4);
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
function $_mb_164(items) {
  return $_mb_38($_mb_106(items.len, (i) => {
    if (i < 0 || i >= items.len) {
      $panic();
    }
    return items.buf[i];
  }));
}
function $_mb_165(item) {
  return $_mb_150($_mb_47("Number"), [item]);
}
function $_mb_77(left, right) {
  if ($_mb_20(left) && $_mb_20(right)) {
    return $_mb_165(left) === $_mb_165(right);
  }
  return $_mb_153($_mb_47("Object"), "is", [left, right]);
}
function $_mb_166(value) {
  return $_mb_163($_mb_55($_mb_47("Array"), "from", [value]), 2147483647);
}
function $_mb_68(items) {
  return $_mb_38(items);
}
function $_mb_69(items) {
  return $_mb_55($_mb_68(items), "flat", []);
}
function $_mb_67(source, key) {
  return $_mb_158(source) ? $_mb_143(source, $_mb_62(key)) : $_mb_83();
}
function $_mb_167(item, next) {
  return $_mb_65(item) ? next() : item;
}
function $_mb_87(item, other) {
  return $_mb_19(item) ? other() : item;
}
function $_mb_81(callable, args) {
  return $_mb_147(callable, args);
}
function $_mb_168(_tmp) {
  return dirname$856(_tmp);
}
function $_mb_169(_tmp) {
  return createRequire$858(_tmp);
}
function $_mb_170(item, path) {
  let node = item;
  const _it = $_mb_135(path, $_mb_41);
  while (true) {
    const _bind = $_mb_103(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _key = _Some;
      node = $_mb_157(node, $_mb_107(_key));
      continue;
    }
  }
  return node;
}
function $_mb_43(path) {
  const load = $_mb_169($_mb_144($_mb_170($_mb_47("process"), "argv"), 1));
  return $_mb_149(load, [path]);
}
function $_mb_171(item) {
  return item;
}
function $_mb_172(entries) {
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
      $_mb_156(result, _key, _value);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function $_mb_173() {
  const path = $_mb_144($_mb_170($_mb_47("process"), "argv"), 1);
  const url = $_mb_55($_mb_43("node:url"), "pathToFileURL", [$_mb_171(path)]);
  return $_mb_172(new $_mb_1([{ _0: "url", _1: $_mb_170(url, "href") }, { _0: "dirname", _1: $_mb_171($_mb_168(path)) }], 2));
}
function $_mb_52() {
  const jsdom = $_mb_43("../ui/rabbita-book/node_modules/jsdom");
  const doc = $_mb_155($_mb_157(jsdom, "JSDOM"), ["<!doctype html>"]);
  return $_mb_157(doc, "window");
}
function $_mb_174(value) {
  const node = $_mb_55($_mb_157($_mb_51, "document"), "createElement", [$_mb_38("textarea")]);
  $_mb_146(node, "value", value);
  return node;
}
function $_mb_175(key) {
  const _p$2 = "#test-dom";
  if (!(key === _p$2)) {
    $panic(`Unexpected fixture import ${key}`);
  }
  const harness = $_mb_43("../ui/rabbita-book/test-dom-harness.mjs");
  return $_mb_50(new $_mb_1([{ _0: "renderWithDOM", _1: $_mb_38((mount, normalize) => $_mb_55(harness, "renderWithDOM", [mount, normalize, $_mb_157($_mb_49, "context")])) }], 1));
}
function $_mb_176(name) {
  const _p$2 = "node:module";
  if (!(name === _p$2)) {
    $panic(`Unexpected whitebox import ${name}`);
  }
  return $_mb_50(new $_mb_1([{ _0: "createRequire", _1: $_mb_38((_discard_) => $_mb_38($_mb_175)) }], 1));
}
function $_mb_57() {
  const context = $_mb_55($_mb_44, "createContext", [$_mb_50(new $_mb_1([{ _0: "require", _1: $_mb_38($_mb_176) }, { _0: "setTimeout", _1: $_mb_47("setTimeout") }, { _0: "clearTimeout", _1: $_mb_47("clearTimeout") }, { _0: "queueMicrotask", _1: $_mb_47("queueMicrotask") }, { _0: "MouseEvent", _1: $_mb_157($_mb_51, "MouseEvent") }, { _0: "Element", _1: $_mb_157($_mb_51, "Element") }, { _0: "HTMLInputElement", _1: $_mb_157($_mb_51, "HTMLInputElement") }, { _0: "HTMLSelectElement", _1: $_mb_157($_mb_51, "HTMLSelectElement") }, { _0: "exports", _1: $_mb_50(new $_mb_1([], 0)) }, { _0: "process", _1: $_mb_50(new $_mb_1([{ _0: "cwd", _1: $_mb_38(() => $_mb_55($_mb_43("node:path"), "resolve", [$_mb_157($_mb_173(), "dirname"), $_mb_38("../ui/rabbita-book")])) }, { _0: "argv", _1: $_mb_68([$_mb_38("node"), $_mb_38("review"), $_mb_55($_mb_47("JSON"), "stringify", [$_mb_50(new $_mb_1([{ _0: "file_and_index", _1: $_mb_68([]) }], 1))])]) }, { _0: "stdout", _1: $_mb_50(new $_mb_1([{ _0: "write", _1: $_mb_38(() => $_mb_83()) }], 1)) }, { _0: "stderr", _1: $_mb_50(new $_mb_1([{ _0: "write", _1: $_mb_38(() => $_mb_83()) }], 1)) }, { _0: "exit", _1: $_mb_38((code) => $panic(`exit ${$_mb_62(code)}`)) }], 5)) }, { _0: "console", _1: $_mb_47("console") }, { _0: "TextEncoder", _1: $_mb_47("TextEncoder") }, { _0: "TextDecoder", _1: $_mb_47("TextDecoder") }, { _0: "URL", _1: $_mb_47("URL") }, { _0: "URLSearchParams", _1: $_mb_47("URLSearchParams") }, { _0: "Uint8Array", _1: $_mb_47("Uint8Array") }, { _0: "ArrayBuffer", _1: $_mb_47("ArrayBuffer") }, { _0: "crypto", _1: $_mb_46($_mb_48, "webcrypto") }], 18))]);
  $_mb_146($_mb_49, "context", context);
  $_mb_159($_mb_44, "runInContext", [$_mb_54, context, $_mb_50(new $_mb_1([{ _0: "filename", _1: $_mb_45 }, { _0: "timeout", _1: $_mb_66(5000) }], 2))]);
  return context;
}
function $_mb_177(node) {
  const items = $_mb_46($_mb_46(node, "_2"), "_0");
  if (!$_mb_158(items)) {
    return new $_mb_9([], 0);
  }
  const buf = $_mb_157(items, "buf");
  const count = $_mb_142(items, "len");
  if (count <= 0) {
    return new $_mb_9([], 0);
  } else {
    const _p$2 = $_mb_139(count);
    let _tmp = 0;
    while (true) {
      const _p$3 = _tmp;
      if (_p$3 < count) {
        const _p$4 = $_mb_145(buf, _p$3);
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
function $_mb_178(nodes, node) {
  $_mb_127(nodes, node);
  const _bind = $_mb_177(node);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const child = _bind$3[_];
      $_mb_178(nodes, child);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function $_mb_73(n) {
  const nodes = new $_mb_9([], 0);
  $_mb_178(nodes, n);
  return $_mb_164(nodes);
}
function $_mb_39(n) {
  if ($_mb_65($_mb_46(n, "_1"))) {
    const _p$2 = $_mb_177(n);
    const _p$3 = $_mb_138(_p$2.len);
    const _p$4 = _p$2.len;
    const _p$5 = _p$2.buf;
    let _tmp = 0;
    while (true) {
      const _p$6 = _tmp;
      if (_p$6 < _p$4) {
        const _p$7 = _p$5[_p$6];
        const _p$8 = $_mb_39(_p$7);
        _p$3.buf[_p$6] = _p$8;
        _tmp = _p$6 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return $_mb_141(_p$3, $_mb_36);
  } else {
    return $_mb_161(n, "_0");
  }
}
function $_mb_79(model) {
  const messages = $_mb_68([]);
  const tree = $_mb_81($_mb_81($_mb_60, [$_mb_38("lesson__revision__rehearsal__view")]), [$_mb_38((message) => $_mb_50(new $_mb_1([{ _0: "message", _1: message }], 1))), model]);
  const nodes = $_mb_81($_mb_72, [tree]);
  const invoke = $_mb_38((node, kind, arg_2) => {
    const event = $_mb_87(arg_2, () => $_mb_155($_mb_157($_mb_51, "MouseEvent"), ["click"]));
    $_mb_81($_mb_81($_mb_76, [$_mb_46($_mb_46(node, "_1"), "handlers"), kind]), [event, $_mb_50(new $_mb_1([{ _0: "self", _1: $_mb_75 }, { _0: "method_table", _1: $_mb_50(new $_mb_1([{ _0: "method_0", _1: $_mb_38((__value, cmd) => $_mb_55(messages, "push", [$_mb_46(cmd, "message")])) }], 1)) }], 2))]);
    $_mb_55($_mb_42, "equal", [$_mb_46(messages, "length"), $_mb_66(1)]);
    return $_mb_55(messages, "shift", []);
  });
  return $_mb_50(new $_mb_1([{ _0: "nodes", _1: nodes }, { _0: "button", _1: $_mb_38((label) => {
    const node = $_mb_55(nodes, "find", [$_mb_38((n) => $_mb_167($_mb_64($_mb_77($_mb_46(n, "_0"), $_mb_38("button"))), () => $_mb_55($_mb_81($_mb_37, [n]), "startsWith", [label])))]);
    $_mb_81($_mb_42, [node, label]);
    return $_mb_38(() => $_mb_81(invoke, [node, $_mb_38("click")]));
  }) }, { _0: "input", _1: $_mb_38((label) => {
    const node = $_mb_55(nodes, "find", [$_mb_38((n) => $_mb_167($_mb_64($_mb_77($_mb_46(n, "_0"), $_mb_38("textarea"))), () => $_mb_64($_mb_77($_mb_81($_mb_76, [$_mb_46($_mb_46(n, "_1"), "attrs"), $_mb_38("aria-label")]), label))))]);
    $_mb_81($_mb_42, [node, label]);
    return $_mb_38((value) => $_mb_81(invoke, [node, $_mb_38("input"), $_mb_50(new $_mb_1([{ _0: "target", _1: $_mb_174(value) }, { _0: "currentTarget", _1: $_mb_174(value) }], 2))]));
  }) }], 3));
}
function $_mb_179() {
  let m = $_mb_81($_mb_86, [$_mb_81($_mb_89, []), $_mb_38("compare")]);
  const before = $_mb_81($_mb_84, [m]);
  const old = $_mb_55($_mb_79(m), "button", [$_mb_38("Stage exact")]);
  m = $_mb_81($_mb_80, [m, $_mb_81(old, [])]);
  m;
  const p = $_mb_81($_mb_88, [m]);
  const report = $_mb_55($_mb_47("JSON"), "parse", [$_mb_55($_mb_55($_mb_55($_mb_46(p, "reason"), "split", [$_mb_38("\n")]), "slice", [$_mb_66(1)]), "join", [$_mb_38("\n")])]);
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_46(p, "lesson"), "guidance"), $_mb_46(before, "guidance")]);
  $_mb_55($_mb_42, "equal", [$_mb_46(report, "operator_rationale"), $_mb_46(before, "rationale")]);
  $_mb_55($_mb_42, "deepEqual", [$_mb_55($_mb_46(report, "cases"), "map", [$_mb_38((x) => $_mb_46(x, "input"))]), $_mb_55($_mb_46(before, "cases"), "map", [$_mb_38((x) => $_mb_46(x, "input"))])]);
  $_mb_55($_mb_42, "equal", [$_mb_46(report, "model_executed"), $_mb_64(false)]);
  $_mb_55($_mb_42, "equal", [$_mb_46(report, "activation_authorized"), $_mb_64(false)]);
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_46(m, "outcome_lessons"), "pending"), $_mb_64(false)]);
  $_mb_55($_mb_42, "deepEqual", [$_mb_81($_mb_88, [$_mb_81($_mb_80, [m, $_mb_81(old, [])])]), p]);
  return $_mb_83();
}
function $_mb_180() {
  let m = $_mb_81($_mb_86, [$_mb_81($_mb_89, []), $_mb_38("compare")]);
  const stale = $_mb_79(m);
  const old_input = $_mb_55(stale, "input", [$_mb_38("Guidance to rehearse · exact text staged")]);
  const old_stage = $_mb_55(stale, "button", [$_mb_38("Stage exact")]);
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "input", [$_mb_38("Guidance to rehearse · exact text staged")]), [$_mb_38("New current guidance")])]);
  m;
  const before = $_mb_81($_mb_84, [m]);
  m = $_mb_81($_mb_80, [m, $_mb_81(old_input, [$_mb_38("Late old guidance")])]);
  m;
  $_mb_55($_mb_42, "deepEqual", [$_mb_81($_mb_84, [m]), before]);
  m = $_mb_81($_mb_80, [m, $_mb_81(old_stage, [])]);
  m;
  $_mb_55($_mb_42, "deepEqual", [$_mb_81($_mb_84, [m]), before]);
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_81($_mb_81($_mb_60, [$_mb_38("lesson__history__payload")]), [$_mb_46($_mb_46(m, "outcome_lessons"), "history")]), "$tag"), $_mb_66(0)]);
  return $_mb_83();
}
function $_mb_181() {
  let m = $_mb_81($_mb_81($_mb_60, [$_mb_38("history__test__change")]), [$_mb_81($_mb_81($_mb_60, [$_mb_38("history__test__model_2einner")]), [$_mb_64(false)]), $_mb_38("revise")]);
  m = $_mb_81($_mb_86, [m, $_mb_38("begin")]);
  m;
  const old_input = $_mb_55($_mb_79(m), "input", [$_mb_38("Guidance to rehearse · exact text staged")]);
  const old_change = $_mb_46($_mb_46($_mb_46($_mb_46(m, "outcome_lessons"), "history"), "change"), "selection_id");
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Discard local rehearsal")]), [])]);
  m;
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Start contrasting-case rehearsal")]), [])]);
  m;
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_46($_mb_46($_mb_46(m, "outcome_lessons"), "history"), "change"), "selection_id"), old_change]);
  const expected = $_mb_81($_mb_84, [m]);
  m = $_mb_81($_mb_80, [m, $_mb_81(old_input, [$_mb_38("DETACHED OLD REHEARSAL GUIDANCE")])]);
  m;
  $_mb_55($_mb_42, "deepEqual", [$_mb_81($_mb_84, [m]), expected]);
  return $_mb_83();
}
function $_mb_182() {
  let m = $_mb_81($_mb_81($_mb_60, [$_mb_38("history__test__change")]), [$_mb_81($_mb_81($_mb_60, [$_mb_38("history__test__model_2einner")]), [$_mb_64(false)]), $_mb_38("revise")]);
  m = $_mb_81($_mb_86, [m, $_mb_38("begin")]);
  m;
  const old_discard = $_mb_55($_mb_79(m), "button", [$_mb_38("Discard local rehearsal")]);
  m = $_mb_81($_mb_80, [m, $_mb_81(old_discard, [])]);
  m;
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Start contrasting-case rehearsal")]), [])]);
  m;
  const expected = $_mb_81($_mb_84, [m]);
  m = $_mb_81($_mb_80, [m, $_mb_81(old_discard, [])]);
  m;
  $_mb_55($_mb_42, "deepEqual", [$_mb_81($_mb_84, [m]), expected]);
  return $_mb_83();
}
function $_mb_183() {
  let m = $_mb_81($_mb_86, [$_mb_81($_mb_86, [$_mb_81($_mb_89, []), $_mb_38("compare")]), $_mb_38("stage")]);
  const retained = $_mb_55($_mb_79(m), "button", [$_mb_38("Discard local rehearsal")]);
  const outer = $_mb_154($_mb_81($_mb_60, [$_mb_38("Msg13OutcomeLesson")]), [$_mb_154($_mb_81($_mb_60, [$_mb_38("OutcomeLessonMsg19SubmitHistoryChange")]), [])]);
  m = $_mb_81($_mb_80, [m, outer]);
  m;
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_46(m, "outcome_lessons"), "pending"), $_mb_64(true)]);
  const expected = $_mb_81($_mb_84, [m]);
  $_mb_81($_mb_42, [$_mb_55($_mb_55($_mb_46($_mb_79(m), "nodes"), "filter", [$_mb_38((n) => $_mb_55($_mb_68([$_mb_38("button"), $_mb_38("textarea")]), "includes", [$_mb_46(n, "_0")]))]), "every", [$_mb_38((n) => $_mb_64($_mb_77($_mb_46($_mb_81($_mb_76, [$_mb_46($_mb_46(n, "_1"), "props"), $_mb_38("disabled")]), "_0"), $_mb_64(true))))])]);
  m = $_mb_81($_mb_80, [m, $_mb_81(retained, [])]);
  m;
  $_mb_55($_mb_42, "deepEqual", [$_mb_81($_mb_84, [m]), expected]);
  return $_mb_83();
}
function $_mb_184() {
  let m = $_mb_81($_mb_89, []);
  const old_input = $_mb_55($_mb_79(m), "input", [$_mb_38("Guidance to rehearse · exact text staged")]);
  const old_id = $_mb_46($_mb_46($_mb_46($_mb_46(m, "outcome_lessons"), "history"), "change"), "selection_id");
  m = $_mb_81($_mb_80, [m, $_mb_154($_mb_81($_mb_60, [$_mb_38("Msg13OutcomeLesson")]), [$_mb_154($_mb_81($_mb_60, [$_mb_38("OutcomeLessonMsg20DiscardHistoryChange")]), [])])]);
  m;
  m = $_mb_81($_mb_81($_mb_60, [$_mb_38("history__test__change")]), [m, $_mb_38("revise")]);
  m;
  $_mb_55($_mb_42, "notEqual", [$_mb_46($_mb_46($_mb_46($_mb_46(m, "outcome_lessons"), "history"), "change"), "selection_id"), old_id]);
  m = $_mb_81($_mb_86, [m, $_mb_38("begin")]);
  m;
  const expected = $_mb_81($_mb_84, [m]);
  m = $_mb_81($_mb_80, [m, $_mb_81(old_input, [$_mb_38("Wrong revision")])]);
  m;
  $_mb_55($_mb_42, "deepEqual", [$_mb_81($_mb_84, [m]), expected]);
  return $_mb_83();
}
function $_mb_185() {
  let m = $_mb_81($_mb_81($_mb_60, [$_mb_38("retained__case__test__model")]), []);
  const before = $_mb_55($_mb_47("JSON"), "stringify", [$_mb_46($_mb_46($_mb_46($_mb_46(m, "outcome_lessons"), "history"), "data"), "current")]);
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Reuse retained example")]), [])]);
  m;
  const remembered = $_mb_67($_mb_46($_mb_81($_mb_84, [m]), "cases"), $_mb_66(0));
  $_mb_55($_mb_42, "equal", [$_mb_46(remembered, "revised"), $_mb_38("")]);
  $_mb_55($_mb_42, "equal", [$_mb_46(remembered, "original"), $_mb_38("  Source: known 東京\n exact  ")]);
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_46(remembered, "retained_from"), "source_kind"), $_mb_38("single_example")]);
  const ui = $_mb_79(m);
  const input = $_mb_55($_mb_46(ui, "nodes"), "find", [$_mb_38((n) => $_mb_167($_mb_64($_mb_77($_mb_46(n, "_0"), $_mb_38("textarea"))), () => $_mb_64($_mb_77($_mb_81($_mb_76, [$_mb_46($_mb_46(n, "_1"), "attrs"), $_mb_38("aria-label")]), $_mb_38("Supplied output using original guidance · case-1")))))]);
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_81($_mb_76, [$_mb_46($_mb_46(input, "_1"), "props"), $_mb_38("disabled")]), "_0"), $_mb_64(true)]);
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55(ui, "input", [$_mb_38("Supplied output using original guidance · case-1")]), [$_mb_38("Detached forged baseline")])]);
  m;
  $_mb_55($_mb_42, "deepEqual", [$_mb_67($_mb_46($_mb_81($_mb_84, [m]), "cases"), $_mb_66(0)), remembered]);
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "input", [$_mb_38("Supplied output using revised guidance · case-1")]), [$_mb_38("Source: known fresh")])]);
  m;
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_67($_mb_46($_mb_81($_mb_84, [m]), "cases"), $_mb_66(0)), "revised"), $_mb_38("Source: known fresh")]);
  $_mb_55($_mb_42, "equal", [$_mb_55($_mb_47("JSON"), "stringify", [$_mb_46($_mb_46($_mb_46($_mb_46(m, "outcome_lessons"), "history"), "data"), "current")]), before]);
  return $_mb_83();
}
function $_mb_186() {
  let m = $_mb_81($_mb_81($_mb_60, [$_mb_38("retained__case__test__model")]), []);
  const old = $_mb_55($_mb_79(m), "button", [$_mb_38("Reuse retained example")]);
  m = $_mb_81($_mb_80, [m, $_mb_81(old, [])]);
  m;
  const first = $_mb_81($_mb_84, [m]);
  m = $_mb_81($_mb_80, [m, $_mb_81(old, [])]);
  m;
  $_mb_55($_mb_42, "deepEqual", [$_mb_81($_mb_84, [m]), first]);
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Discard local rehearsal")]), [])]);
  m;
  const empty = $_mb_81($_mb_84, [m]);
  $_mb_55($_mb_42, "equal", [empty, $_mb_75]);
  m = $_mb_81($_mb_80, [m, $_mb_81(old, [])]);
  m;
  $_mb_55($_mb_42, "equal", [$_mb_81($_mb_84, [m]), $_mb_75]);
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Reuse retained example")]), [])]);
  m;
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_67($_mb_46($_mb_81($_mb_84, [m]), "cases"), $_mb_66(0)), "revised"), $_mb_38("")]);
  m = $_mb_81($_mb_81($_mb_60, [$_mb_38("retained__case__test__ready")]), []);
  m;
  const reuse = $_mb_55($_mb_79(m), "button", [$_mb_38("Reuse retained example")]);
  m = $_mb_81($_mb_86, [$_mb_81($_mb_86, [m, $_mb_38("compare")]), $_mb_38("stage")]);
  m;
  const p = $_mb_81($_mb_88, [m]);
  const report = $_mb_55($_mb_47("JSON"), "parse", [$_mb_55($_mb_55($_mb_55($_mb_46(p, "reason"), "split", [$_mb_38("\n")]), "slice", [$_mb_66(1)]), "join", [$_mb_38("\n")])]);
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_46($_mb_67($_mb_46(report, "cases"), $_mb_66(0)), "retained_from"), "source_kind"), $_mb_38("single_example")]);
  m = $_mb_81($_mb_80, [m, $_mb_154($_mb_81($_mb_60, [$_mb_38("Msg13OutcomeLesson")]), [$_mb_154($_mb_81($_mb_60, [$_mb_38("OutcomeLessonMsg19SubmitHistoryChange")]), [])])]);
  m;
  const expected = $_mb_81($_mb_84, [m]);
  m = $_mb_81($_mb_80, [m, $_mb_81(reuse, [])]);
  m;
  $_mb_55($_mb_42, "deepEqual", [$_mb_81($_mb_84, [m]), expected]);
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_46(m, "outcome_lessons"), "pending"), $_mb_64(true)]);
  return $_mb_83();
}
function $_mb_187() {
  let m = $_mb_81($_mb_81($_mb_60, [$_mb_38("history__test__change")]), [$_mb_81($_mb_81($_mb_60, [$_mb_38("history__test__model_2einner")]), [$_mb_64(false)]), $_mb_38("revise")]);
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Start contrasting-case rehearsal")]), [])]);
  m;
  const initial = $_mb_55($_mb_47("JSON"), "stringify", [$_mb_46($_mb_46($_mb_46(m, "outcome_lessons"), "history"), "data")]);
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_81($_mb_78, [m]), [$_mb_81($_mb_90, [])])]);
  m;
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_67($_mb_46($_mb_81($_mb_84, [m]), "cases"), $_mb_66(0)), "input"), $_mb_38("")]);
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Preview exact CSV cases")]), [])]);
  m;
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_46($_mb_46($_mb_81($_mb_84, [m]), "intake"), "preview"), "ready"), $_mb_64(true)]);
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_67($_mb_46($_mb_81($_mb_84, [m]), "cases"), $_mb_66(0)), "input"), $_mb_38("")]);
  const import_once = $_mb_55($_mb_79(m), "button", [$_mb_38("Import exact previewed cases")]);
  m = $_mb_81($_mb_80, [m, $_mb_81(import_once, [])]);
  m;
  const imported = $_mb_81($_mb_84, [m]);
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_46(imported, "cases"), "length"), $_mb_66(2)]);
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_67($_mb_46(imported, "cases"), $_mb_66(1)), "required"), $_mb_38("Source:\nuncertainty")]);
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_46(m, "outcome_lessons"), "pending"), $_mb_64(false)]);
  $_mb_55($_mb_42, "deepEqual", [$_mb_81($_mb_84, [$_mb_81($_mb_80, [m, $_mb_81(import_once, [])])]), imported]);
  $_mb_55($_mb_42, "equal", [$_mb_55($_mb_47("JSON"), "stringify", [$_mb_46($_mb_46($_mb_46(m, "outcome_lessons"), "history"), "data")]), initial]);
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "input", [$_mb_38("Case name · case-1")]), [$_mb_38("Renamed imported example")])]);
  m;
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Compare supplied outputs")]), [])]);
  m;
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Stage exact")]), [])]);
  m;
  const p = $_mb_81($_mb_88, [m]);
  const report = $_mb_55($_mb_47("JSON"), "parse", [$_mb_55($_mb_55($_mb_55($_mb_46(p, "reason"), "split", [$_mb_38("\n")]), "slice", [$_mb_66(1)]), "join", [$_mb_38("\n")])]);
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_67($_mb_46(report, "cases"), $_mb_66(0)), "name"), $_mb_38("Renamed imported example")]);
  $_mb_55($_mb_42, "equal", [$_mb_46(report, "model_executed"), $_mb_64(false)]);
  $_mb_55($_mb_42, "equal", [$_mb_46(report, "activation_authorized"), $_mb_64(false)]);
  $_mb_55($_mb_42, "equal", [$_mb_46(p, "contract_version"), $_mb_38("moonbook.outcome-lesson-revision.v1")]);
  return $_mb_83();
}
function $_mb_188() {
  const _bind = $_mb_166($_mb_68([$_mb_38("kind,name\nuseful,broken"), $_mb_55($_mb_38("x"), "repeat", [$_mb_66(131073)])]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const replacement = _bind$3[_];
      let m = $_mb_81($_mb_85, []);
      const old_import = $_mb_55($_mb_79(m), "button", [$_mb_38("Import exact previewed cases")]);
      const before = $_mb_46($_mb_81($_mb_84, [m]), "cases");
      m = $_mb_81($_mb_80, [m, $_mb_81($_mb_81($_mb_78, [m]), [replacement])]);
      m;
      $_mb_55($_mb_42, "equal", [$_mb_46($_mb_46($_mb_81($_mb_84, [m]), "intake"), "preview"), $_mb_75]);
      const edited = $_mb_81($_mb_84, [m]);
      m = $_mb_81($_mb_80, [m, $_mb_81(old_import, [])]);
      m;
      $_mb_55($_mb_42, "deepEqual", [$_mb_81($_mb_84, [m]), edited]);
      $_mb_55($_mb_42, "deepEqual", [$_mb_46($_mb_81($_mb_84, [m]), "cases"), before]);
      if ($_mb_65($_mb_64($_mb_165($_mb_46(replacement, "length")) > $_mb_165($_mb_66(131072))))) {
        $_mb_55($_mb_42, "equal", [$_mb_46($_mb_46($_mb_81($_mb_84, [m]), "intake"), "text"), $_mb_81($_mb_90, [])]);
        $_mb_55($_mb_42, "match", [$_mb_46($_mb_46($_mb_81($_mb_84, [m]), "intake"), "input_error"), $_mb_71("RegExp", [$_mb_38("nothing was truncated"), $_mb_38("")])]);
      } else {
        m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Preview exact CSV cases")]), [])]);
        m;
        $_mb_55($_mb_42, "equal", [$_mb_46($_mb_46($_mb_46($_mb_81($_mb_84, [m]), "intake"), "preview"), "ready"), $_mb_64(false)]);
        const button = $_mb_55($_mb_46($_mb_79(m), "nodes"), "find", [$_mb_38((n) => $_mb_167($_mb_64($_mb_77($_mb_46(n, "_0"), $_mb_38("button"))), () => $_mb_55($_mb_81($_mb_37, [n]), "startsWith", [$_mb_38("Import exact")])))]);
        $_mb_55($_mb_42, "equal", [$_mb_46($_mb_81($_mb_76, [$_mb_46($_mb_46(button, "_1"), "props"), $_mb_38("disabled")]), "_0"), $_mb_64(true)]);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_83();
}
function $_mb_189() {
  let m = $_mb_81($_mb_81($_mb_60, [$_mb_38("retained__case__test__ready")]), []);
  const before = $_mb_46($_mb_81($_mb_84, [m]), "cases");
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_81($_mb_78, [m]), [$_mb_81($_mb_90, [])])]);
  m;
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Preview exact CSV cases")]), [])]);
  m;
  $_mb_55($_mb_42, "deepEqual", [$_mb_55($_mb_46($_mb_46($_mb_46($_mb_81($_mb_84, [m]), "intake"), "preview"), "plan"), "map", [$_mb_38((p) => $_mb_46(p, "operation"))]), $_mb_68([$_mb_38("append"), $_mb_38("append")])]);
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Import exact previewed cases")]), [])]);
  m;
  $_mb_55($_mb_42, "deepEqual", [$_mb_55($_mb_46($_mb_81($_mb_84, [m]), "cases"), "slice", [$_mb_66(0), $_mb_66(2)]), before]);
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_46($_mb_81($_mb_84, [m]), "cases"), "length"), $_mb_66(4)]);
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_67($_mb_46($_mb_81($_mb_84, [m]), "cases"), $_mb_66(2)), "retained_from"), $_mb_83()]);
  return $_mb_83();
}
function $_mb_190() {
  let m = $_mb_81($_mb_85, []);
  const old_import = $_mb_55($_mb_79(m), "button", [$_mb_38("Import exact previewed cases")]);
  const old_input = $_mb_81($_mb_78, [m]);
  const pending = $_mb_81($_mb_80, [m, $_mb_154($_mb_81($_mb_60, [$_mb_38("Msg13OutcomeLesson")]), [$_mb_154($_mb_81($_mb_60, [$_mb_38("OutcomeLessonMsg14RefreshHistory")]), [])])]);
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_46(pending, "outcome_lessons"), "pending"), $_mb_64(true)]);
  $_mb_81($_mb_42, [$_mb_55($_mb_55($_mb_46($_mb_79(pending), "nodes"), "filter", [$_mb_38((n) => $_mb_55($_mb_68([$_mb_38("button"), $_mb_38("textarea")]), "includes", [$_mb_46(n, "_0")]))]), "every", [$_mb_38((n) => $_mb_64($_mb_77($_mb_46($_mb_81($_mb_76, [$_mb_46($_mb_46(n, "_1"), "props"), $_mb_38("disabled")]), "_0"), $_mb_64(true))))])]);
  $_mb_55($_mb_42, "deepEqual", [$_mb_81($_mb_84, [$_mb_81($_mb_80, [pending, $_mb_81(old_import, [])])]), $_mb_81($_mb_84, [pending])]);
  m = $_mb_81($_mb_81($_mb_60, [$_mb_38("case__csv__test__failed__refresh")]), [m]);
  m;
  const before = $_mb_81($_mb_84, [m]);
  $_mb_55($_mb_42, "deepEqual", [$_mb_81($_mb_84, [$_mb_81($_mb_80, [m, $_mb_81(old_import, [])])]), before]);
  $_mb_55($_mb_42, "deepEqual", [$_mb_81($_mb_84, [$_mb_81($_mb_80, [m, $_mb_81(old_input, [$_mb_38("detached data")])])]), before]);
  $_mb_55($_mb_42, "deepEqual", [$_mb_81($_mb_84, [$_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Import exact previewed cases")]), [])])]), before]);
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Preview exact CSV cases")]), [])]);
  m;
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Import exact previewed cases")]), [])]);
  m;
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_67($_mb_46($_mb_81($_mb_84, [m]), "cases"), $_mb_66(0)), "input"), $_mb_38("Known task")]);
  return $_mb_83();
}
function $_mb_191() {
  let m = $_mb_81($_mb_85, []);
  const old = $_mb_68([$_mb_81($_mb_81($_mb_78, [m]), [$_mb_38("detached data")]), $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Preview exact CSV cases")]), []), $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Import exact previewed cases")]), [])]);
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Discard local rehearsal")]), [])]);
  m;
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Start contrasting-case rehearsal")]), [])]);
  m;
  const before = $_mb_81($_mb_84, [m]);
  const _bind = $_mb_166(old);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const action = _bind$3[_];
      m = $_mb_81($_mb_80, [m, action]);
      m;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  $_mb_55($_mb_42, "deepEqual", [$_mb_81($_mb_84, [m]), before]);
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_46($_mb_81($_mb_84, [m]), "intake"), "text"), $_mb_38("")]);
  return $_mb_83();
}
function $_mb_192() {
  $_mb_81($_mb_81($_mb_60, [$_mb_38("draft__storage__fixture__install")]), []);
  let m = $_mb_81($_mb_89, []);
  const original = $_mb_81($_mb_84, [m]);
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Save correction on this browser")]), [])]);
  m;
  $_mb_55($_mb_42, "match", [$_mb_46($_mb_46($_mb_46(m, "outcome_lessons"), "history"), "notice"), $_mb_71("RegExp", [$_mb_38("saved on this browser"), $_mb_38("")])]);
  m = $_mb_81($_mb_81($_mb_60, [$_mb_38("correction__test__fresh")]), [$_mb_81($_mb_81($_mb_60, [$_mb_38("history__test__model_2einner")]), [$_mb_64(false)])]);
  m;
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Check saved correction")]), [])]);
  m;
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Resume saved correction")]), [])]);
  m;
  $_mb_55($_mb_42, "deepEqual", [$_mb_46($_mb_81($_mb_84, [m]), "cases"), $_mb_46(original, "cases")]);
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_81($_mb_84, [m]), "preview"), $_mb_75]);
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_81($_mb_84, [m]), "staged"), $_mb_64(false)]);
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_81($_mb_81($_mb_60, [$_mb_38("lesson__history__payload")]), [$_mb_46($_mb_46(m, "outcome_lessons"), "history")]), "$tag"), $_mb_66(0)]);
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Compare supplied outputs")]), [])]);
  m;
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Stage exact")]), [])]);
  m;
  $_mb_55($_mb_42, "equal", [$_mb_46($_mb_46($_mb_81($_mb_88, [m]), "lesson"), "guidance"), $_mb_46(original, "guidance")]);
  const _defer_result = $_mb_83();
  $_mb_81($_mb_81($_mb_60, [$_mb_38("draft__storage__fixture__restore")]), []);
  return _defer_result;
}
function $_mb_193() {
  $_mb_81($_mb_81($_mb_60, [$_mb_38("draft__storage__fixture__install")]), []);
  let m = $_mb_81($_mb_89, []);
  const old_save = $_mb_55($_mb_79(m), "button", [$_mb_38("Save correction on this browser")]);
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "input", [$_mb_38("Guidance to rehearse · exact text staged")]), [$_mb_38("New correction")])]);
  m;
  m = $_mb_81($_mb_80, [m, $_mb_81(old_save, [])]);
  m;
  $_mb_55($_mb_42, "equal", [$_mb_81($_mb_81($_mb_60, [$_mb_38("draft__storage__fixture__contents")]), []), $_mb_38("[]")]);
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Save correction on this browser")]), [])]);
  m;
  m = $_mb_81($_mb_81($_mb_60, [$_mb_38("correction__test__fresh")]), [m]);
  m;
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Check saved correction")]), [])]);
  m;
  const old_resume = $_mb_55($_mb_79(m), "button", [$_mb_38("Resume saved correction")]);
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Start contrasting-case rehearsal")]), [])]);
  m;
  const before = $_mb_81($_mb_84, [m]);
  m = $_mb_81($_mb_80, [m, $_mb_81(old_resume, [])]);
  m;
  $_mb_55($_mb_42, "deepEqual", [$_mb_81($_mb_84, [m]), before]);
  const _defer_result = $_mb_83();
  $_mb_81($_mb_81($_mb_60, [$_mb_38("draft__storage__fixture__restore")]), []);
  return _defer_result;
}
function $_mb_194() {
  $_mb_81($_mb_81($_mb_60, [$_mb_38("draft__storage__fixture__install")]), []);
  let m = $_mb_81($_mb_89, []);
  const once = $_mb_55($_mb_79(m), "button", [$_mb_38("Save correction on this browser")]);
  m = $_mb_81($_mb_80, [m, $_mb_81(once, [])]);
  m;
  const raw = $_mb_81($_mb_81($_mb_60, [$_mb_38("draft__storage__fixture__contents")]), []);
  m = $_mb_81($_mb_80, [m, $_mb_81(once, [])]);
  m;
  $_mb_55($_mb_42, "equal", [$_mb_81($_mb_81($_mb_60, [$_mb_38("draft__storage__fixture__contents")]), []), raw]);
  m = $_mb_81($_mb_81($_mb_60, [$_mb_38("correction__test__fresh")]), [m]);
  m;
  $_mb_55($_mb_42, "equal", [$_mb_81($_mb_81($_mb_60, [$_mb_38("draft__storage__fixture__contents")]), []), raw]);
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Check saved correction")]), [])]);
  m;
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Resume saved correction")]), [])]);
  m;
  const before = $_mb_81($_mb_84, [m]);
  const remove = $_mb_55($_mb_79(m), "button", [$_mb_38("Remove checked browser copy")]);
  m = $_mb_81($_mb_80, [m, $_mb_81(remove, [])]);
  m;
  $_mb_55($_mb_42, "equal", [$_mb_81($_mb_81($_mb_60, [$_mb_38("draft__storage__fixture__contents")]), []), $_mb_38("[]")]);
  m = $_mb_81($_mb_80, [m, $_mb_81(remove, [])]);
  m;
  $_mb_55($_mb_42, "deepEqual", [$_mb_81($_mb_84, [m]), before]);
  const _defer_result = $_mb_83();
  $_mb_81($_mb_81($_mb_60, [$_mb_38("draft__storage__fixture__restore")]), []);
  return _defer_result;
}
function $_mb_195() {
  $_mb_81($_mb_81($_mb_60, [$_mb_38("draft__storage__fixture__install")]), []);
  let m = $_mb_81($_mb_89, []);
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "input", [$_mb_38("Your reason for the correction · operator reported")]), [$_mb_38("<script>alert(1)</script>")])]);
  m;
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Save correction on this browser")]), [])]);
  m;
  const html = $_mb_81($_mb_81($_mb_60, [$_mb_38("history__test__html")]), [m]);
  $_mb_81($_mb_42, [$_mb_55(html, "includes", [$_mb_38("&lt;script&gt;")])]);
  $_mb_81($_mb_42, [$_mb_64(!$_mb_65($_mb_55(html, "includes", [$_mb_38("<script>alert(1)</script>")])))]);
  $_mb_81($_mb_81($_mb_60, [$_mb_38("draft__storage__fixture__block")]), [$_mb_64(true)]);
  const before = $_mb_81($_mb_84, [m]);
  m = $_mb_81($_mb_80, [m, $_mb_81($_mb_55($_mb_79(m), "button", [$_mb_38("Replace checked browser copy")]), [])]);
  m;
  $_mb_55($_mb_42, "deepEqual", [$_mb_81($_mb_84, [m]), before]);
  $_mb_55($_mb_42, "match", [$_mb_46($_mb_46($_mb_46(m, "outcome_lessons"), "history"), "notice"), $_mb_71("RegExp", [$_mb_38("Browser correction"), $_mb_38("")])]);
  const _defer_result = $_mb_83();
  $_mb_81($_mb_81($_mb_60, [$_mb_38("draft__storage__fixture__restore")]), []);
  return _defer_result;
}
(() => {
  $_mb_81($_mb_91, [$_mb_38("actual compiled stage callback keeps exact report and duplicate callback cannot mutate it"), $_mb_38($_mb_179)]);
  $_mb_81($_mb_91, [$_mb_38("actual detached input and stage callbacks reject a newer edit within the rehearsal"), $_mb_38($_mb_180)]);
  $_mb_81($_mb_91, [$_mb_38("discard and restart within the same revision reject input callbacks from the prior rehearsal instance"), $_mb_38($_mb_181)]);
  $_mb_55($_mb_47("console"), "log", [$_mb_55($_mb_47("JSON"), "stringify", [$_mb_50(new $_mb_1([{ _0: "bundle_sha256", _1: $_mb_55($_mb_55($_mb_55($_mb_48, "createHash", [$_mb_38("sha256")]), "update", [$_mb_54]), "digest", [$_mb_38("hex")]) }, { _0: "mode", _1: $_mb_38("Unmodified compiled MoonBit whitebox bundle in memory, actual rendered input/click callbacks and controller; no browser or host I/O") }], 2))])]);
  $_mb_81($_mb_91, [$_mb_38("discard callback from old rehearsal cannot remove a restarted same-revision rehearsal"), $_mb_38($_mb_182)]);
  $_mb_81($_mb_91, [$_mb_38("compiled rendered controls stay disabled and controller refuses retained callbacks during save"), $_mb_38($_mb_183)]);
  $_mb_81($_mb_91, [$_mb_38("actual old workbench input cannot modify a separately reopened ordinary revision"), $_mb_38($_mb_184)]);
  $_mb_81($_mb_91, [$_mb_38("retained-example actual rendered click starts attributed baseline and only fresh output is editable"), $_mb_38($_mb_185)]);
  $_mb_81($_mb_91, [$_mb_38("retained-example detached callbacks cannot cross discard/restart ownership and pending save"), $_mb_38($_mb_186)]);
  $_mb_81($_mb_91, [$_mb_38("CSV actual paste, preview, import, edit, compare and stage callbacks use normal payload lane"), $_mb_38($_mb_187)]);
  $_mb_81($_mb_91, [$_mb_38("CSV actual invalid and oversized edits disarm the previously rendered import callback"), $_mb_38($_mb_188)]);
  $_mb_81($_mb_91, [$_mb_38("CSV actual retained and manual case contents survive append import without granting retained status"), $_mb_38($_mb_189)]);
  $_mb_81($_mb_91, [$_mb_38("CSV pending refresh disables actual controls and request generation requires repreview after failure"), $_mb_38($_mb_190)]);
  $_mb_81($_mb_91, [$_mb_38("CSV old input, preview and import callbacks cannot cross discard/restart ownership"), $_mb_38($_mb_191)]);
  $_mb_81($_mb_91, [$_mb_38("correction rendered save and cold resume lead back to ordinary compare and review payload"), $_mb_38($_mb_192)]);
  $_mb_81($_mb_91, [$_mb_38("correction detached save and resume callbacks cannot overwrite later edits or restart ownership"), $_mb_38($_mb_193)]);
  $_mb_81($_mb_91, [$_mb_38("correction repeated rendered save/remove is harmless and close keeps durable browser copy"), $_mb_38($_mb_194)]);
  $_mb_81($_mb_91, [$_mb_38("correction actual saved text is rendered inertly and quota failure preserves editable examples"), $_mb_38($_mb_195)]);
})();
