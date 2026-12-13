// Generated from ui/rabbita-book/browser/dom_harness by moon run build-browser.mbtx (ui/rabbita-book)
import { createRequire as createRequire$988 } from "node:module";
import { getCallSites as getCallSites$990 } from "node:util";
function $_mb_0(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGsE(param0, param1, param2) {
  this.buf = param0;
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
var $_mb_2 = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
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
function $_mb_9(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function $_mb_10(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function $_mb_11(param0) {
  this.val = param0;
}
function _M0TPC13set3SetGsE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function $_mb_12(param0, param1, param2, param3, param4) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
}
function $_mb_13(param0) {
  this.val = param0;
}
var $_mb_14 = (self) => self.toString();
var $_mb_15 = () => globalThis;
var $_mb_16 = (obj, key) => obj[key];
var $_mb_17 = (obj, key, value) => { obj[key] = value };
var $_mb_18 = (self, args) => self(...args);
var $_mb_19 = (self, key, args) => self[key](...args);
var $_mb_20 = (self, args) => new self(...args);
var $_mb_21 = () => new Object();
var $_mb_22 = () => null;
var $_mb_23 = (op, on_ok, on_error) => { try { on_ok(op()); } catch (e) { on_error(e); } };
var $_mb_24 = () => undefined;
function $_mb_25(param0) {
  this.val = param0;
}
function $_mb_26(param0) {
  this._0 = param0;
}
$_mb_26.prototype.$tag = 0;
function $_mb_27(param0) {
  this._0 = param0;
}
$_mb_27.prototype.$tag = 1;
function $_mb_28(param0) {
  this._0 = param0;
}
$_mb_28.prototype.$tag = 0;
function $_mb_29(param0) {
  this._0 = param0;
}
$_mb_29.prototype.$tag = 0;
function $_mb_30(param0) {
  this._0 = param0;
}
$_mb_30.prototype.$tag = 1;
var $_mb_31 = (n) => Object.is(n, null);
var $_mb_32 = (n) => Object.is(n, undefined);
var $_mb_33 = (n) => Object.is(typeof n, "number");
var $_mb_34 = (self) => self.cause;
function $_mb_35() {}
$_mb_35.prototype.$tag = 0;
var $_mb_36 = new $_mb_35();
function $_mb_37(param0) {
  this._0 = param0;
}
$_mb_37.prototype.$tag = 1;
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $_mb_38(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $_mb_39(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
var $_mb_40 = { method_0: $_mb_41, method_1: $_mb_42, method_2: $_mb_43, method_3: $_mb_44, method_4: $_mb_45, method_5: $_mb_46 };
function $_mb_47(_e) {
  const _f = $_mb_48[_e.$tag]._1;
  return _f(_e);
}
var $_mb_49 = { _0: "", _1: $_mb_50 };
var $_mb_48 = [$_mb_49];
var $_mb_51 = 0;
var $_mb_52 = 0;
var $_mb_53 = 0;
var $_mb_54 = 0;
var $_mb_55 = 0;
var $_mb_56 = 0;
var _M0FPB4seed = $_mb_2();
var $_mb_57 = 0;
const _p = $_mb_58();
var $_mb_59 = _p;
var $_mb_60 = new $_mb_0(".", 0, 1);
var $_mb_61 = $_mb_15();
var $_mb_62 = ["open", "checked", "disabled", "selected", "required", "multiple", "autofocus", "readonly", "hidden", "controls", "loop", "muted", "autoplay", "async", "defer", "novalidate", "formnovalidate", "reversed", "ismap", "nomodule", "allowfullscreen", "playsinline"];
var $_mb_63 = $_mb_64(new _M0TPB9ArrayViewGsE($_mb_62, 0, 22), undefined);
var $_mb_65 = ["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"];
var $_mb_66 = $_mb_64(new _M0TPB9ArrayViewGsE($_mb_65, 0, 14), undefined);
var $_mb_67 = new $_mb_0("&", 0, 1);
var $_mb_68 = new $_mb_0("&amp;", 0, 5);
var $_mb_69 = new $_mb_0("<", 0, 1);
var $_mb_70 = new $_mb_0("&lt;", 0, 4);
var $_mb_71 = new $_mb_0(">", 0, 1);
var $_mb_72 = new $_mb_0("&gt;", 0, 4);
var $_mb_73 = new $_mb_0("\"", 0, 1);
var $_mb_74 = new $_mb_0("&quot;", 0, 6);
var $_mb_75 = new $_mb_0("'", 0, 1);
var $_mb_76 = new $_mb_0("&#39;", 0, 5);
var $_mb_77 = ["window", "document", "navigator", "location", "history", "Node", "Element", "HTMLElement", "SVGElement", "HTMLInputElement", "HTMLTextAreaElement", "HTMLSelectElement", "HTMLButtonElement", "HTMLDialogElement", "Event", "MouseEvent", "KeyboardEvent", "CustomEvent", "Text", "DocumentFragment", "MutationObserver", "requestAnimationFrame", "cancelAnimationFrame", "fetch"];
var $_mb_78 = new $_mb_0("HTML", 0, 4);
var $_mb_79 = new $_mb_0("SVG", 0, 3);
var $_mb_80 = new $_mb_0("Element", 0, 7);
function $_mb_81(self, start, end) {
  return new $_mb_0(self.str, self.start + start | 0, self.start + end | 0);
}
function $_mb_82(acc, input) {
  const _p$2 = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p$2 << 17 | (_p$2 >>> 15 | 0), 668265263) | 0;
}
function $_mb_83(capacity) {
  return capacity >= 0 ? new $_mb_1("") : $panic("capacity must be non-negative");
}
function $_mb_44(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function $_mb_41(self, str) {
  self.val = `${self.val}${str}`;
}
function $_mb_84(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function $_mb_85(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function $_mb_86(acc) {
  return $_mb_85(acc);
}
function $_mb_45(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_40 });
}
function $_mb_46(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_40 });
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
function $_mb_42(self, value, start, len) {
  $_mb_43(self, $_mb_87(value, start, start + len | 0));
}
function $_mb_50(self) {
  const logger = $_mb_83(8);
  $_mb_88(self, { self: logger, method_table: $_mb_40 });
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
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = $_mb_54;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : $_mb_53;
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
    size_hint$2 = _n > 0 ? _n : $_mb_55;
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
    size_hint$2 = _n > 0 ? _n : $_mb_56;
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
function $_mb_95(self, start, other, other_start, len) {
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
function $_mb_43(self, str) {
  self.val = `${self.val}${$_mb_93(str)}`;
}
function $_mb_96(pattern) {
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
function $_mb_97(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = $_mb_96(pattern);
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
function $_mb_98(data, start, candidate_end, first, last_offset, last) {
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
function $_mb_99(data, start, candidate_end, first, last_offset, last) {
  return $_mb_98(data, start, candidate_end, first, last_offset, last);
}
function $_mb_100(left, left_start, right, right_start, length) {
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
function $_mb_101(target, pattern) {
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
      const found = $_mb_99(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if ($_mb_100(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return $_mb_97(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function $_mb_102(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = $_mb_4(target.str, target_start, target_start + (target.end - target.start | 0) | 0, $_mb_5(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return $_mb_101(target, pattern);
  }
}
function $_mb_103(data, start, end, code) {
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
function $_mb_104(data, start, end, code) {
  return (end - start | 0) <= 8 ? $_mb_103(data, start, end, code) : $_mb_4(data, start, end, $_mb_6(code));
}
function $_mb_105(target, start, end, code) {
  const target_start = target.start;
  const found = $_mb_104(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function $_mb_106(self, code) {
  const found = $_mb_105(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function $_mb_107(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return $_mb_57;
    }
    case 1: {
      return $_mb_106(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : $_mb_102(self, str);
    }
  }
}
function $_mb_108(self, str) {
  return $_mb_107(new $_mb_0(self, 0, self.length), str);
}
function $_mb_109(self, str) {
  const self_len = self.end - self.start | 0;
  const str_len = str.end - str.start | 0;
  if (str_len <= self_len) {
    const start = self_len - str_len | 0;
    return str_len === 0 || self.str.charCodeAt(self.start + start | 0) === str.str.charCodeAt(str.start) ? $_mb_95(self.str, self.start + start | 0, str.str, str.start, str_len) : false;
  } else {
    return false;
  }
}
function $_mb_110(self, str) {
  return $_mb_109(new $_mb_0(self, 0, self.length), str);
}
function $_mb_111(self, str) {
  const str_len = str.end - str.start | 0;
  return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? $_mb_95(self.str, self.start, str.str, str.start, str_len) : false) : false;
}
function $_mb_112(self, str) {
  return $_mb_111(new $_mb_0(self, 0, self.length), str);
}
function $_mb_113(self, f) {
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
function $_mb_114(self) {
  return String.fromCodePoint(self);
}
function $_mb_115(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return $_mb_113($_mb_94(self), (c) => {
      const _bind = $_mb_114(c);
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
      const _bind$2 = $_mb_107(_view, sep);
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
function $_mb_116(self, sep) {
  return $_mb_115(new $_mb_0(self, 0, self.length), sep);
}
function $_mb_117(self, old, new$$) {
  const len = self.length;
  const buf = $_mb_83(len);
  const old_len = old.end - old.start | 0;
  const new$2 = $_mb_93(new$$);
  if (old_len === 0) {
    buf.val = `${buf.val}${new$2}`;
    const _bind = self.length;
    let _tmp = 0;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = self.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
            const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p$2 = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p$2;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p$2 = _bind$2;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p$2;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p$2 = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p$2;
            break _L;
          }
        }
        $_mb_44(buf, _decoded_char);
        buf.val = `${buf.val}${new$2}`;
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return buf.val;
  } else {
    const first_end = $_mb_108(self, old);
    if (first_end === undefined) {
      return self;
    } else {
      const _Some = first_end;
      const _end = _Some;
      let _tmp = new $_mb_0(self, 0, self.length);
      let _tmp$2 = _end;
      while (true) {
        const view = _tmp;
        const end = _tmp$2;
        const seg = $_mb_81(view, 0, end);
        $_mb_42(buf, seg.str, seg.start, seg.end - seg.start | 0);
        buf.val = `${buf.val}${new$2}`;
        if ((end + old_len | 0) <= len) {
          const next_view = $_mb_81(view, end + old_len | 0, view.end - view.start | 0);
          const _bind = $_mb_107(next_view, old);
          if (_bind === undefined) {
            $_mb_42(buf, next_view.str, next_view.start, next_view.end - next_view.start | 0);
            break;
          } else {
            const _Some$2 = _bind;
            const _next_end = _Some$2;
            _tmp = next_view;
            _tmp$2 = _next_end;
            continue;
          }
        } else {
          break;
        }
      }
      return buf.val;
    }
  }
}
function $_mb_118(len) {
  return new $_mb_8(new Array(len), len);
}
function $_mb_119(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function $_mb_120(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function $_mb_121(capacity) {
  const capacity$2 = $_mb_120(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = $_mb_119(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new $_mb_9(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function $_mb_122(length) {
  if (length <= $_mb_119(1073741824)) {
    let capacity = $_mb_120(length);
    if (length > $_mb_119(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function $_mb_123(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p$2 = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p$2 === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$3 = _p$2;
      _tmp$2 = _p$3;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function $_mb_124(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function $_mb_125(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      $_mb_124(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        $_mb_124(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function $_mb_126(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      $_mb_123(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        $_mb_125(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        $_mb_123(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function $_mb_127(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = $_mb_119(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      $_mb_126(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function $_mb_128(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        $_mb_127(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new $_mb_10(_bind$2, _bind$3, psl, hash, key, value);
      $_mb_123(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          $_mb_127(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        $_mb_125(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new $_mb_10(_bind$2, _bind$3, psl, hash, key, value);
        $_mb_123(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function $_mb_129(self, key, value) {
  $_mb_128(self, key, value, $_mb_130(key));
}
function $_mb_131(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : $_mb_122(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? $_mb_122(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = $_mb_121(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      $_mb_129(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function $_mb_132(self) {
  const curr_entry = new $_mb_11(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return $_mb_92(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function $_mb_133(self) {
  return $_mb_132(self);
}
function $_mb_134(self) {
  return $_mb_91(self);
}
function $_mb_130(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      const v = self.charCodeAt(i);
      acc = $_mb_82(acc, v);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_86(acc);
}
function $_mb_135(self, value) {
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      if (v === value) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return false;
    }
  }
}
function $_mb_136(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function $_mb_137(capacity) {
  const capacity$2 = $_mb_120(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = $_mb_136(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPC13set3SetGsE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function $_mb_138(length) {
  if (length <= $_mb_136(1073741824)) {
    let capacity = $_mb_120(length);
    if (length > $_mb_136(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Set capacity overflow");
  }
}
function $_mb_139(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p$2 = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p$2 === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$3 = _p$2;
      _tmp$2 = _p$3;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function $_mb_140(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function $_mb_141(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      $_mb_140(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        $_mb_140(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function $_mb_142(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      $_mb_139(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        $_mb_141(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        $_mb_139(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function $_mb_143(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = $_mb_136(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      $_mb_142(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function $_mb_144(self, key, hash) {
  let idx;
  let psl;
  _L: {
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const psl$2 = _tmp;
      const idx$2 = _tmp$2;
      const _bind = self.entries[idx$2];
      if (_bind === undefined) {
        if (self.size >= self.grow_at) {
          $_mb_143(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        idx = idx$2;
        psl = psl$2;
        break _L;
      } else {
        const _Some = _bind;
        const _curr_entry = _Some;
        if (_curr_entry.hash === hash && _curr_entry.key === key) {
          return undefined;
        }
        if (psl$2 > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            $_mb_143(self);
            _tmp = 0;
            _tmp$2 = hash & self.capacity_mask;
            continue;
          }
          $_mb_141(self, idx$2, _curr_entry);
          idx = idx$2;
          psl = psl$2;
          break _L;
        }
        _tmp = psl$2 + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  const _bind = self.tail;
  const _bind$2 = undefined;
  const entry = new $_mb_12(_bind, _bind$2, psl, hash, key);
  $_mb_139(self, idx, entry);
}
function $_mb_145(self, key) {
  $_mb_144(self, key, $_mb_130(key));
}
function $_mb_64(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : $_mb_138(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? $_mb_138(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = $_mb_137(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      $_mb_145(m, e);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function $_mb_146(self, key, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function $_mb_147(self, key) {
  return $_mb_146(self, key, $_mb_130(key));
}
function $_mb_148(self) {
  const curr_entry = new $_mb_13(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return $_mb_92(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return _key;
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function $_mb_149(self) {
  return self;
}
function $_mb_90(self, logger) {
  logger.method_table.method_0(logger.self, $_mb_14(self));
}
function $_mb_150(self, key) {
  return $_mb_16(self, key);
}
function $_mb_151(self, key) {
  return $_mb_16(self, key);
}
function $_mb_152(self, index) {
  return $_mb_16(self, index);
}
function $_mb_153(self, key, value) {
  $_mb_17(self, key, value);
}
function $_mb_154(self, args) {
  return $_mb_18(self, args);
}
function $_mb_155(self, args) {
  return $_mb_18(self, args);
}
function $_mb_156(self, args) {
  return $_mb_18(self, args);
}
function $_mb_157(self, args) {
  return $_mb_18(self, args);
}
function $_mb_158(self, args) {
  return $_mb_18(self, args);
}
function $_mb_159(self, key, args) {
  return $_mb_19(self, key, args);
}
function $_mb_160(self, key, args) {
  return $_mb_19(self, key, args);
}
function $_mb_161(self, args) {
  return $_mb_20(self, args);
}
function $_mb_162(op, map_ok) {
  const res = new $_mb_25(new $_mb_27($_mb_24()));
  $_mb_23(op, (v) => {
    res.val = new $_mb_27(v);
  }, (e) => {
    res.val = new $_mb_26(new $_mb_28(e));
  });
  const _bind = res.val;
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    const _v = _Ok._0;
    return new $_mb_30(map_ok(_v));
  } else {
    const _Err = _bind;
    const _e = _Err._0;
    return new $_mb_29(_e);
  }
}
function $_mb_163(op, map_ok$46$opt) {
  let map_ok;
  if (map_ok$46$opt === undefined) {
    map_ok = $_mb_149;
  } else {
    const _Some = map_ok$46$opt;
    map_ok = _Some;
  }
  return $_mb_162(op, map_ok);
}
function $_mb_164(self, key, value) {
  $_mb_17(self, key, value);
}
function $_mb_58() {
  return $_mb_22();
}
function $_mb_165(self) {
  const _Error_ = self;
  const _inner = _Error_._0;
  const cause = $_mb_34(_inner);
  return !$_mb_32(cause) ? new $_mb_37(cause) : $_mb_36;
}
function $_mb_88(self, logger) {
  logger.method_table.method_0(logger.self, "@js.Error: ");
  const _Error_ = self;
  const _inner = _Error_._0;
  $_mb_89(logger, _inner);
  const _bind = $_mb_165(self);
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
function $_mb_166(target, key) {
  return $_mb_151(target, key);
}
function $_mb_167(v) {
  return !$_mb_31(v) && !$_mb_32(v);
}
function $_mb_168(target, name, args) {
  return $_mb_159(target, name, args);
}
function $_mb_169(target, name, args) {
  $_mb_168(target, name, args);
}
function $_mb_170(name) {
  return $_mb_166($_mb_61, name);
}
function $_mb_171() {
  return $_mb_170("undefined");
}
function $_mb_172(name, args) {
  return $_mb_161($_mb_170(name), args);
}
function $_mb_173(op) {
  return $_mb_163(op, undefined);
}
function $_mb_174(item) {
  return item;
}
function $_mb_175(item) {
  return item;
}
function $_mb_176(fields) {
  const result = $_mb_21();
  const _bind = fields.len;
  const _bind$2 = fields.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const _foreach_element = _bind$2[_];
      const _key = _foreach_element._0;
      const _value = _foreach_element._1;
      $_mb_164(result, _key, _value);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function $_mb_177(item, path) {
  let node = item;
  const _it = $_mb_116(path, $_mb_60);
  while (true) {
    const _bind = $_mb_91(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _key = _Some;
      if (!$_mb_167(node)) {
        return $_mb_59;
      }
      node = $_mb_166(node, $_mb_93(_key));
      continue;
    }
  }
  return node;
}
function $_mb_178(item) {
  return $_mb_158($_mb_170("Boolean"), [item]);
}
function $_mb_179(item) {
  return $_mb_155($_mb_170("String"), [item]);
}
function $_mb_180(item, key, fallback) {
  const value = $_mb_177(item, key);
  return $_mb_178(value) ? $_mb_179(value) : fallback;
}
function $_mb_181(item) {
  return $_mb_160($_mb_170("Array"), "isArray", [item]);
}
function $_mb_182(item, limit) {
  if (!$_mb_181(item)) {
    return new $_mb_8([], 0);
  }
  const n = $_mb_150(item, "length");
  const _p$2 = n < limit ? n : limit;
  if (_p$2 <= 0) {
    return new $_mb_8([], 0);
  } else {
    const _p$3 = $_mb_118(_p$2);
    let _tmp = 0;
    while (true) {
      const _p$4 = _tmp;
      if (_p$4 < _p$2) {
        const _p$5 = $_mb_152(item, _p$4);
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
function $_mb_183(item) {
  return $_mb_157($_mb_170("Number"), [item]);
}
function $_mb_184(left, right) {
  if ($_mb_33(left) && $_mb_33(right)) {
    return $_mb_183(left) === $_mb_183(right);
  }
  return $_mb_160($_mb_170("Object"), "is", [left, right]);
}
function $_mb_185(value) {
  return $_mb_182($_mb_168($_mb_170("Array"), "from", [value]), 2147483647);
}
function $_mb_186(callable, args) {
  return $_mb_154(callable, args);
}
function $_mb_187(_tmp) {
  return createRequire$988(_tmp);
}
function $_mb_188(_tmp) {
  return getCallSites$990(_tmp);
}
function $_mb_189(source) {
  return $_mb_117($_mb_117($_mb_117(source, $_mb_67, $_mb_68), $_mb_69, $_mb_70), $_mb_71, $_mb_72);
}
function $_mb_190(node, out) {
  const _bind = $_mb_150(node, "nodeType");
  switch (_bind) {
    case 3: {
      const raw = $_mb_180(node, "parentElement.namespaceURI", "") === "http://www.w3.org/1999/xhtml" && $_mb_135(new _M0TPB5ArrayGsE(["script", "style"], 2), $_mb_180(node, "parentElement.localName", ""));
      const value = $_mb_180(node, "data", "");
      const _p$2 = raw ? value : $_mb_189(value);
      out.val = `${out.val}${_p$2}`;
      return;
    }
    case 8: {
      const _p$3 = `<!--${$_mb_180(node, "data", "")}-->`;
      out.val = `${out.val}${_p$3}`;
      return;
    }
    case 1: {
      const name = $_mb_180(node, "localName", "");
      const ns = $_mb_180(node, "namespaceURI", "");
      const _p$4 = `<${name}`;
      out.val = `${out.val}${_p$4}`;
      if (ns === "http://www.w3.org/2000/svg" && (name === "svg" && !$_mb_178($_mb_168(node, "hasAttribute", [$_mb_174("xmlns")])))) {
        const _p$5 = ` xmlns=\"${ns}\"`;
        out.val = `${out.val}${_p$5}`;
      }
      const _bind$2 = $_mb_185($_mb_177(node, "attributes"));
      const _bind$3 = _bind$2.len;
      const _bind$4 = _bind$2.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$3) {
          const attr = _bind$4[_];
          const key = $_mb_180(attr, "name", "");
          const value$2 = $_mb_180(attr, "value", "");
          const _p$5 = ` ${key}`;
          out.val = `${out.val}${_p$5}`;
          let _tmp$2;
          const _p$6 = "";
          if (!(value$2 === _p$6)) {
            _tmp$2 = true;
          } else {
            _tmp$2 = !$_mb_147($_mb_63, key);
          }
          if (_tmp$2) {
            const quoted = $_mb_117($_mb_117($_mb_189(value$2), $_mb_73, $_mb_74), $_mb_75, $_mb_76);
            const _p$7 = `=\"${quoted}\"`;
            out.val = `${out.val}${_p$7}`;
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$5 = ">";
      out.val = `${out.val}${_p$5}`;
      if (ns === "http://www.w3.org/1999/xhtml" && $_mb_147($_mb_66, name)) {
        return undefined;
      }
      const source = name === "template" && $_mb_178($_mb_177(node, "content")) ? $_mb_177(node, "content") : node;
      const _bind$5 = $_mb_185($_mb_177(source, "childNodes"));
      const _bind$6 = _bind$5.len;
      const _bind$7 = _bind$5.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$6) {
          const child = _bind$7[_];
          $_mb_190(child, out);
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$6 = `</${name}>`;
      out.val = `${out.val}${_p$6}`;
      return;
    }
    default: {
      const _bind$8 = $_mb_185($_mb_177(node, "childNodes"));
      const _bind$9 = _bind$8.len;
      const _bind$10 = _bind$8.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$9) {
          const child = _bind$10[_];
          $_mb_190(child, out);
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          return;
        }
      }
    }
  }
}
function $_mb_191(original, copy, markers, normalize) {
  const name = $_mb_180(original, "localName", "");
  if (name === "input") {
    const value = $_mb_180(original, "value", "");
    let _tmp;
    const _p$2 = "";
    if (!(value === _p$2)) {
      _tmp = true;
    } else {
      _tmp = $_mb_178($_mb_168(original, "hasAttribute", [$_mb_174("value")]));
    }
    if (_tmp) {
      $_mb_169(copy, "setAttribute", [$_mb_174("value"), $_mb_174(value)]);
    }
  } else {
    if (name === "textarea") {
      $_mb_153(copy, "textContent", $_mb_177(original, "value"));
      return undefined;
    } else {
      if (name === "template" && $_mb_178($_mb_177(original, "content"))) {
        $_mb_191($_mb_177(original, "content"), $_mb_177(copy, "content"), markers, normalize);
      }
    }
  }
  if (name === "option" || name === "input") {
    const key = name === "option" ? "selected" : "checked";
    if ($_mb_178($_mb_177(original, key))) {
      $_mb_169(copy, "setAttribute", [$_mb_174(key), $_mb_174("")]);
    } else {
      $_mb_169(copy, "removeAttribute", [$_mb_174(key)]);
    }
  }
  const copies = $_mb_185($_mb_177(copy, "childNodes"));
  const _bind = $_mb_185($_mb_177(original, "childNodes"));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      const source = _bind$3[i];
      if (normalize && $_mb_178($_mb_168(markers, "has", [source]))) {
        if (i < 0 || i >= copies.len) {
          $panic();
        }
        $_mb_169(copies.buf[i], "remove", []);
      } else {
        if (i < 0 || i >= copies.len) {
          $panic();
        }
        $_mb_191(source, copies.buf[i], markers, normalize);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function $_mb_192() {
  return $panic("DOM projection must not make network requests");
}
function $_mb_193(mount, rabbita_snapshot, realm) {
  const scope = $_mb_167(realm) ? realm : $_mb_61;
  const url = $_mb_172("URL", [$_mb_177($_mb_188(1), "0.scriptName")]);
  const load = $_mb_187(url);
  const module_ = $_mb_156(load, ["jsdom"]);
  const dom = $_mb_161($_mb_177(module_, "JSDOM"), [$_mb_174("<!doctype html><html><body><div id=\"rabbita-test-root\"></div></body></html>"), $_mb_176(new $_mb_38([{ _0: "url", _1: $_mb_174("http://localhost.test/") }, { _0: "pretendToBeVisual", _1: $_mb_175(true) }], 2))]);
  const window = $_mb_177(dom, "window");
  const document = $_mb_177(window, "document");
  const root = $_mb_168(document, "getElementById", [$_mb_174("rabbita-test-root")]);
  const markers = $_mb_172("WeakSet", []);
  const make = $_mb_168($_mb_177(document, "createComment"), "bind", [document]);
  $_mb_153(document, "createComment", $_mb_174((label) => {
    const comment = $_mb_186(make, [$_mb_174(label)]);
    if (label === "start" || label === "end") {
      $_mb_169(markers, "add", [comment]);
    }
    return comment;
  }));
  const observer = $_mb_161($_mb_177(window, "MutationObserver"), [$_mb_174(() => {
  })]);
  const object = $_mb_170("Object");
  const names = $_mb_64(new _M0TPB9ArrayViewGsE($_mb_77, 0, 24), undefined);
  const _bind = $_mb_185($_mb_168(object, "getOwnPropertyNames", [window]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const key = _bind$3[_];
      const name = $_mb_179(key);
      if (($_mb_112(name, $_mb_78) || $_mb_112(name, $_mb_79)) && $_mb_110(name, $_mb_80)) {
        $_mb_145(names, name);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = [];
  const previous = $_mb_131(new $_mb_39(_bind$4, 0, 0), undefined);
  const out = $_mb_83(8);
  let result;
  let _try_err;
  _L: {
    _L$2: {
      const _bind$5 = $_mb_173(() => {
        const _it = $_mb_148(names);
        while (true) {
          const _bind$6 = $_mb_91(_it);
          if (_bind$6 === undefined) {
            break;
          } else {
            const _Some = _bind$6;
            const _name = _Some;
            $_mb_129(previous, _name, $_mb_168(object, "getOwnPropertyDescriptor", [scope, $_mb_174(_name)]));
            let value;
            _L$3: {
              _L$4: {
                switch (_name) {
                  case "window": {
                    value = window;
                    break;
                  }
                  case "fetch": {
                    value = $_mb_174($_mb_192);
                    break;
                  }
                  case "requestAnimationFrame": {
                    break _L$4;
                  }
                  case "cancelAnimationFrame": {
                    break _L$4;
                  }
                  default: {
                    value = $_mb_177(window, _name);
                  }
                }
                break _L$3;
              }
              value = $_mb_168($_mb_177(window, _name), "bind", [window]);
            }
            $_mb_169(object, "defineProperty", [scope, $_mb_174(_name), $_mb_176(new $_mb_38([{ _0: "configurable", _1: $_mb_175(true) }, { _0: "writable", _1: $_mb_175(true) }, { _0: "value", _1: value }], 3))]);
            continue;
          }
        }
        $_mb_169(observer, "observe", [root, $_mb_176(new $_mb_38([{ _0: "childList", _1: $_mb_175(true) }], 1))]);
        $_mb_186(mount, [$_mb_174("rabbita-test-root")]);
        const normalize = $_mb_178(rabbita_snapshot);
        if (normalize) {
          const records = $_mb_168(observer, "takeRecords", []);
          const bootstrap = $_mb_177(records, "0.addedNodes.0");
          let _tmp$2;
          if (!$_mb_184($_mb_177(records, "0.target"), root)) {
            _tmp$2 = true;
          } else {
            let _tmp$3;
            const _p$2 = $_mb_179($_mb_177(records, "0.addedNodes.length"));
            const _p$3 = "1";
            if (!(_p$2 === _p$3)) {
              _tmp$3 = true;
            } else {
              let _tmp$4;
              const _p$4 = $_mb_180(bootstrap, "localName", "");
              const _p$5 = "div";
              if (!(_p$4 === _p$5)) {
                _tmp$4 = true;
              } else {
                const _p$6 = $_mb_179($_mb_177(bootstrap, "childNodes.length"));
                const _p$7 = "0";
                _tmp$4 = !(_p$6 === _p$7);
              }
              _tmp$3 = _tmp$4;
            }
            _tmp$2 = _tmp$3;
          }
          if (_tmp$2) {
            $panic("Unsupported Rabbita mount bootstrap");
          }
          $_mb_169(markers, "add", [bootstrap]);
        }
        const snapshot = $_mb_168(root, "cloneNode", [$_mb_175(true)]);
        $_mb_191(root, snapshot, markers, normalize);
        const _bind$6 = $_mb_185($_mb_177(snapshot, "childNodes"));
        const _bind$7 = _bind$6.len;
        const _bind$8 = _bind$6.buf;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$7) {
            const child = _bind$8[_];
            $_mb_190(child, out);
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return $_mb_171();
      });
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _ok._0;
      } else {
        const _err = _bind$5;
        _try_err = _err._0;
        break _L$2;
      }
      result = undefined;
      break _L;
    }
    result = $_mb_47(_try_err);
  }
  $_mb_169(observer, "disconnect", []);
  $_mb_169(window, "close", []);
  const _it = $_mb_133(previous);
  while (true) {
    const _bind$5 = $_mb_134(_it);
    if (_bind$5 === undefined) {
      break;
    } else {
      const _Some = _bind$5;
      const _x = _Some;
      const _name = _x._0;
      const _descriptor = _x._1;
      if ($_mb_178(_descriptor)) {
        $_mb_169(object, "defineProperty", [scope, $_mb_174(_name), _descriptor]);
      } else {
        $_mb_169($_mb_170("Reflect"), "deleteProperty", [scope, $_mb_174(_name)]);
      }
      continue;
    }
  }
  if (result === undefined) {
  } else {
    const _Some = result;
    const _message = _Some;
    $panic(_message);
  }
  return out.val;
}
export { $_mb_193 as renderWithDOM }
