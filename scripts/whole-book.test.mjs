// Generated from ui/rabbita-book/browser/whole_book_tests by moon run build-browser.mbtx (ui/rabbita-book)
import { createRequire as createRequire$359 } from "node:module";
function $_mb_0(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function $_mb_1(param0, param1) {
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
var $_mb_2 = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var $_mb_3 = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var $_mb_4 = (c) => String.fromCharCode(c);
function $_mb_5(param0) {
  this.val = param0;
}
var $_mb_6 = () => globalThis;
var $_mb_7 = (obj, key) => obj[key];
var $_mb_8 = (obj, key, value) => { obj[key] = value };
var $_mb_9 = (self, args) => self(...args);
var $_mb_10 = (self, key, args) => self[key](...args);
var $_mb_11 = (self, args) => new self(...args);
var $_mb_12 = () => new Object();
var $_mb_13 = (n) => Object.is(n, null);
var $_mb_14 = (n) => Object.is(n, undefined);
var $_mb_15 = (n) => Object.is(typeof n, "string");
function $_mb_16(param0) {
  this.val = param0;
}
function $_mb_17(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var $_mb_18 = 0;
var $_mb_19 = 0;
var $_mb_20 = 0;
var $_mb_21 = 0;
var $_mb_22 = 0;
var $_mb_23 = 0;
var $_mb_24 = 0;
var $_mb_25 = new $_mb_0(".", 0, 1);
var $_mb_26 = $_mb_6();
var $_mb_27 = $_mb_28("node:assert/strict");
var $_mb_29 = $_mb_28("node:vm");
var $_mb_30 = $_mb_31($_mb_28("node:fs"), "readFileSync");
var $_mb_32 = $_mb_33($_mb_30, [$_mb_34($_mb_35($_mb_36("process"), "argv"), $_mb_37(2)), $_mb_38("utf8")]);
var $_mb_39 = $_mb_34($_mb_40($_mb_32, "match", [$_mb_41("RegExp", [$_mb_38("<script id=\"whole-book-print-script\">([\\s\\S]*?)<\\/script>"), $_mb_38("")])]), $_mb_37(1));
var $_mb_42 = $_mb_28("node:test");
function $_mb_43(self, start, end) {
  return new $_mb_0(self.str, self.start + start | 0, self.start + end | 0);
}
function $_mb_44(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function $_mb_45(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = $_mb_19;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : $_mb_18;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = $_mb_21;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : $_mb_20;
    }
  }
  return result;
}
function $_mb_46(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : $_mb_22;
  }
  return new $_mb_1(f, size_hint$2);
}
function _M0MPB4Iter4IterGcE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : $_mb_23;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function $_mb_47(self) {
  return self.str.substring(self.start, self.end);
}
function $_mb_48(self) {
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
          return $_mb_44(c1, c2);
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function $_mb_49(pattern) {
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
function $_mb_50(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = $_mb_49(pattern);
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
function $_mb_51(data, start, candidate_end, first, last_offset, last) {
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
function $_mb_52(data, start, candidate_end, first, last_offset, last) {
  return $_mb_51(data, start, candidate_end, first, last_offset, last);
}
function $_mb_53(left, left_start, right, right_start, length) {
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
function $_mb_54(target, pattern) {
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
      const found = $_mb_52(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if ($_mb_53(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return $_mb_50(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function $_mb_55(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = $_mb_2(target.str, target_start, target_start + (target.end - target.start | 0) | 0, $_mb_3(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return $_mb_54(target, pattern);
  }
}
function $_mb_56(data, start, end, code) {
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
function $_mb_57(data, start, end, code) {
  return (end - start | 0) <= 8 ? $_mb_56(data, start, end, code) : $_mb_2(data, start, end, $_mb_4(code));
}
function $_mb_58(target, start, end, code) {
  const target_start = target.start;
  const found = $_mb_57(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function $_mb_59(self, code) {
  const found = $_mb_58(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function $_mb_60(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return $_mb_24;
    }
    case 1: {
      return $_mb_59(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : $_mb_55(self, str);
    }
  }
}
function $_mb_61(self, f) {
  return new $_mb_1(() => {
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
function $_mb_62(self) {
  return String.fromCodePoint(self);
}
function $_mb_63(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return $_mb_61($_mb_48(self), (c) => {
      const _bind = $_mb_62(c);
      return new $_mb_0(_bind, 0, _bind.length);
    });
  }
  const remaining = new $_mb_5(self);
  return $_mb_46(() => {
    const _bind = remaining.val;
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _view = _Some;
      const _bind$2 = $_mb_60(_view, sep);
      if (_bind$2 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$2;
        const _end = _Some$2;
        remaining.val = $_mb_43(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return $_mb_43(_view, 0, _end);
      }
    }
  }, undefined);
}
function $_mb_64(self, sep) {
  return $_mb_63(new $_mb_0(self, 0, self.length), sep);
}
function $_mb_65(self, key) {
  return $_mb_7(self, key);
}
function $_mb_66(self, index) {
  return $_mb_7(self, index);
}
function $_mb_67(self, args) {
  return $_mb_9(self, args);
}
function $_mb_68(self, args) {
  return $_mb_9(self, args);
}
function $_mb_69(self, args) {
  return $_mb_9(self, args);
}
function $_mb_70(self, args) {
  return $_mb_9(self, args);
}
function $_mb_71(self, key, args) {
  return $_mb_10(self, key, args);
}
function $_mb_72(self, args) {
  return $_mb_11(self, args);
}
function $_mb_73(self, key, value) {
  $_mb_8(self, key, value);
}
function $_mb_31(target, key) {
  return $_mb_65(target, key);
}
function $_mb_74(v) {
  return !$_mb_13(v) && !$_mb_14(v);
}
function $_mb_40(target, name, args) {
  return $_mb_71(target, name, args);
}
function $_mb_36(name) {
  return $_mb_31($_mb_26, name);
}
function $_mb_75() {
  return $_mb_36("undefined");
}
function $_mb_35(target, key) {
  return $_mb_74(target) ? $_mb_31(target, key) : $_mb_75();
}
function $_mb_41(name, args) {
  return $_mb_72($_mb_36(name), args);
}
function $_mb_38(item) {
  return item;
}
function $_mb_37(item) {
  return item;
}
function $_mb_76(item) {
  return item;
}
function $_mb_77(item) {
  return item;
}
function $_mb_78(fields) {
  const result = $_mb_12();
  const _bind = fields.len;
  const _bind$2 = fields.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const _foreach_element = _bind$2[_];
      const _key = _foreach_element._0;
      const _value = _foreach_element._1;
      $_mb_73(result, _key, _value);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function $_mb_79(item) {
  return $_mb_68($_mb_36("String"), [item]);
}
function $_mb_80(item) {
  return $_mb_70($_mb_36("Number"), [item]);
}
function $_mb_81(left, right) {
  return $_mb_15(left) || $_mb_15(right) ? $_mb_38(`${$_mb_79(left)}${$_mb_79(right)}`) : $_mb_76($_mb_80(left) + $_mb_80(right));
}
function $_mb_34(source, key) {
  return $_mb_74(source) ? $_mb_65(source, $_mb_79(key)) : $_mb_75();
}
function $_mb_33(callable, args) {
  return $_mb_67(callable, args);
}
function $_mb_82(_tmp) {
  return createRequire$359(_tmp);
}
function $_mb_83(item, path) {
  let node = item;
  const _it = $_mb_64(path, $_mb_25);
  while (true) {
    const _bind = $_mb_45(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _key = _Some;
      node = $_mb_31(node, $_mb_47(_key));
      continue;
    }
  }
  return node;
}
function $_mb_28(path) {
  const load = $_mb_82($_mb_66($_mb_83($_mb_36("process"), "argv"), 1));
  return $_mb_69(load, [path]);
}
function $_mb_84() {
  const prints = new $_mb_16($_mb_37(0));
  const events = $_mb_41("Map", []);
  const button = $_mb_78(new $_mb_17([{ _0: "hidden", _1: $_mb_77(true) }, { _0: "addEventListener", _1: $_mb_38((name, callback) => {
    $_mb_40($_mb_27, "equal", [name, $_mb_38("click")]);
    $_mb_40($_mb_27, "equal", [$_mb_40(events, "has", [name]), $_mb_77(false)]);
    $_mb_40(events, "set", [name, callback]);
    return $_mb_75();
  }) }], 2));
  $_mb_40($_mb_29, "runInNewContext", [$_mb_39, $_mb_78(new $_mb_17([{ _0: "document", _1: $_mb_78(new $_mb_17([{ _0: "getElementById", _1: $_mb_38((id) => {
    $_mb_40($_mb_27, "equal", [id, $_mb_38("print-book")]);
    return button;
  }) }], 1)) }, { _0: "window", _1: $_mb_78(new $_mb_17([{ _0: "print", _1: $_mb_38(() => {
    prints.val = $_mb_81(prints.val, $_mb_37(1));
    prints.val;
    return $_mb_75();
  }) }], 1)) }], 2)), $_mb_78(new $_mb_17([{ _0: "timeout", _1: $_mb_37(1000) }], 1))]);
  $_mb_40($_mb_27, "equal", [$_mb_35(button, "hidden"), $_mb_77(false)]);
  $_mb_40($_mb_27, "equal", [prints.val, $_mb_37(0)]);
  $_mb_33($_mb_40(events, "get", [$_mb_38("click")]), []);
  $_mb_33($_mb_40(events, "get", [$_mb_38("click")]), []);
  $_mb_40($_mb_27, "equal", [prints.val, $_mb_37(2)]);
  return $_mb_75();
}
(() => {
  $_mb_40($_mb_27, "ok", [$_mb_39, $_mb_38("inspect the script actually emitted by the native renderer")]);
  $_mb_33($_mb_42, [$_mb_38("print is explicit and repeated clicks work without network or persistent state"), $_mb_38($_mb_84)]);
})();
