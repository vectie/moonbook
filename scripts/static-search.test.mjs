// Generated from ui/rabbita-book/browser/static_search_tests by moon run build-browser.mbtx (ui/rabbita-book)
import { createRequire as createRequire$604 } from "node:module";
function $_mb_0(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $_mb_1(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function $oob() {
  throw new Error("Index out of bounds");
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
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
var $_mb_8 = () => globalThis;
var $_mb_9 = (obj, key) => obj[key];
var $_mb_10 = (obj, key, value) => { obj[key] = value };
var $_mb_11 = (self, args) => self(...args);
var $_mb_12 = (self, key, args) => self[key](...args);
var $_mb_13 = (self, args) => new self(...args);
var $_mb_14 = () => new Object();
var $_mb_15 = (n) => Object.is(n, null);
var $_mb_16 = (n) => Object.is(n, undefined);
var $_mb_17 = (n) => Object.is(typeof n, "string");
function _M0TPB8MutLocalGbE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var $_mb_18 = 0;
var $_mb_19 = 0;
var $_mb_20 = 0;
var $_mb_21 = 0;
var $_mb_22 = 0;
var $_mb_23 = 0;
var $_mb_24 = $_mb_25((title, text, arg_2) => {
  const href = $_mb_26(arg_2, () => $_mb_25("../chapter.html"));
  return $_mb_27(new $_mb_0([{ _0: "title", _1: title }, { _0: "text", _1: text }, { _0: "href", _1: href }, { _0: "path", _1: $_mb_28(href, "slice", [$_mb_29(3)]) }], 4));
});
var $_mb_30 = $_mb_8();
var $_mb_31 = 0;
var $_mb_32 = new $_mb_1(".", 0, 1);
var $_mb_33 = $_mb_34("node:assert/strict");
var $_mb_35 = $_mb_36($_mb_34("node:fs"), "readFileSync");
var $_mb_37 = $_mb_38($_mb_35, [$_mb_39($_mb_40($_mb_41("process"), "argv"), $_mb_29(2)), $_mb_25("utf8")]);
var $_mb_42 = $_mb_39($_mb_28($_mb_37, "match", [$_mb_43("RegExp", [$_mb_25("<script id=\"book-search-script\">([\\s\\S]*?)<\\/script>"), $_mb_25("")])]), $_mb_29(1));
var $_mb_44 = $_mb_39($_mb_28($_mb_37, "match", [$_mb_43("RegExp", [$_mb_25("<script id=\"book-search-data\" type=\"application\\/json\">([\\s\\S]*?)<\\/script>"), $_mb_25("")])]), $_mb_29(1));
var $_mb_45 = $_mb_28($_mb_41("JSON"), "parse", [$_mb_44]);
var $_mb_46 = $_mb_34("node:vm");
var $_mb_47 = new $_mb_1("book-search-", 0, 12);
var $_mb_48 = { _0: "titles", _1: "children.0.textContent" };
var $_mb_49 = { _0: "links", _1: "children.0.href" };
var $_mb_50 = { _0: "excerpts", _1: "children.2.textContent" };
var $_mb_51 = $_mb_36($_mb_34("node:test"), "test");
function $_mb_52(self, start, end) {
  return new $_mb_1(self.str, self.start + start | 0, self.start + end | 0);
}
function $_mb_53(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function $_mb_54(self) {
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
function $_mb_55(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : $_mb_22;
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
    size_hint$2 = _n > 0 ? _n : $_mb_23;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function $_mb_56(length, value) {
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
function $_mb_57(self) {
  return self.str.substring(self.start, self.end);
}
function $_mb_58(self) {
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
          return $_mb_53(c1, c2);
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function $_mb_59(self, start, other, other_start, len) {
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
function $_mb_60(self, other) {
  const len = self.end - self.start | 0;
  if (len === (other.end - other.start | 0)) {
    if (self.str === other.str && self.start === other.start) {
      return true;
    }
    return $_mb_59(self.str, self.start, other.str, other.start, len);
  } else {
    return false;
  }
}
function $_mb_61(pattern) {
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
function $_mb_62(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = $_mb_61(pattern);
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
function $_mb_63(data, start, candidate_end, first, last_offset, last) {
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
function $_mb_64(data, start, candidate_end, first, last_offset, last) {
  return $_mb_63(data, start, candidate_end, first, last_offset, last);
}
function $_mb_65(left, left_start, right, right_start, length) {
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
function $_mb_66(target, pattern) {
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
      const found = $_mb_64(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if ($_mb_65(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return $_mb_62(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function $_mb_67(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = $_mb_3(target.str, target_start, target_start + (target.end - target.start | 0) | 0, $_mb_4(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return $_mb_66(target, pattern);
  }
}
function $_mb_68(data, start, end, code) {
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
function $_mb_69(data, start, end, code) {
  return (end - start | 0) <= 8 ? $_mb_68(data, start, end, code) : $_mb_3(data, start, end, $_mb_5(code));
}
function $_mb_70(target, start, end, code) {
  const target_start = target.start;
  const found = $_mb_69(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function $_mb_71(self, code) {
  const found = $_mb_70(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function $_mb_72(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return $_mb_31;
    }
    case 1: {
      return $_mb_71(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : $_mb_67(self, str);
    }
  }
}
function $_mb_73(self, prefix) {
  const prefix_len = prefix.end - prefix.start | 0;
  return (self.end - self.start | 0) >= prefix_len && $_mb_60($_mb_52(self, 0, prefix_len), prefix) ? $_mb_52(self, prefix_len, self.end - self.start | 0) : undefined;
}
function $_mb_74(self, prefix) {
  return $_mb_73(new $_mb_1(self, 0, self.length), prefix);
}
function $_mb_75(self, f) {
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
function $_mb_76(self) {
  return String.fromCodePoint(self);
}
function $_mb_77(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return $_mb_75($_mb_58(self), (c) => {
      const _bind = $_mb_76(c);
      return new $_mb_1(_bind, 0, _bind.length);
    });
  }
  const remaining = new $_mb_6(self);
  return $_mb_55(() => {
    const _bind = remaining.val;
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _view = _Some;
      const _bind$2 = $_mb_72(_view, sep);
      if (_bind$2 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$2;
        const _end = _Some$2;
        remaining.val = $_mb_52(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return $_mb_52(_view, 0, _end);
      }
    }
  }, undefined);
}
function $_mb_78(self, sep) {
  return $_mb_77(new $_mb_1(self, 0, self.length), sep);
}
function $_mb_79(len) {
  return new $_mb_7(new Array(len), len);
}
function $_mb_80(self, value) {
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
function $_mb_81(self, key) {
  return $_mb_9(self, key);
}
function $_mb_82(self, key) {
  return $_mb_9(self, key);
}
function $_mb_83(self, index) {
  return $_mb_9(self, index);
}
function $_mb_84(self, index) {
  return $_mb_9(self, index);
}
function $_mb_85(self, key, value) {
  $_mb_10(self, key, value);
}
function $_mb_86(self, key, value) {
  $_mb_10(self, key, value);
}
function $_mb_87(self, key, value) {
  $_mb_10(self, key, value);
}
function $_mb_88(self, args) {
  return $_mb_11(self, args);
}
function $_mb_89(self, args) {
  return $_mb_11(self, args);
}
function $_mb_90(self, args) {
  return $_mb_11(self, args);
}
function $_mb_91(self, args) {
  return $_mb_11(self, args);
}
function $_mb_92(self, args) {
  return $_mb_11(self, args);
}
function $_mb_93(self, key, args) {
  return $_mb_12(self, key, args);
}
function $_mb_94(self, key, args) {
  return $_mb_12(self, key, args);
}
function $_mb_95(self, key, args) {
  return $_mb_12(self, key, args);
}
function $_mb_96(self, args) {
  return $_mb_13(self, args);
}
function $_mb_97(self, key, value) {
  $_mb_10(self, key, value);
}
function $_mb_36(target, key) {
  return $_mb_82(target, key);
}
function $_mb_98(v) {
  return !$_mb_15(v) && !$_mb_16(v);
}
function $_mb_28(target, name, args) {
  return $_mb_93(target, name, args);
}
function $_mb_99(target, name, args) {
  $_mb_28(target, name, args);
}
function $_mb_41(name) {
  return $_mb_36($_mb_30, name);
}
function $_mb_100() {
  return $_mb_41("undefined");
}
function $_mb_40(target, key) {
  return $_mb_98(target) ? $_mb_36(target, key) : $_mb_100();
}
function $_mb_43(name, args) {
  return $_mb_96($_mb_41(name), args);
}
function $_mb_25(item) {
  return item;
}
function $_mb_29(item) {
  return item;
}
function $_mb_101(item) {
  return item;
}
function $_mb_102(item) {
  return item;
}
function $_mb_27(fields) {
  const result = $_mb_14();
  const _bind = fields.len;
  const _bind$2 = fields.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const _foreach_element = _bind$2[_];
      const _key = _foreach_element._0;
      const _value = _foreach_element._1;
      $_mb_97(result, _key, _value);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function $_mb_103(item) {
  return $_mb_92($_mb_41("Boolean"), [item]);
}
function $_mb_104(item) {
  return $_mb_89($_mb_41("String"), [item]);
}
function $_mb_105(item) {
  return $_mb_95($_mb_41("Array"), "isArray", [item]);
}
function $_mb_106(item, limit) {
  if (!$_mb_105(item)) {
    return new $_mb_7([], 0);
  }
  const n = $_mb_81(item, "length");
  const _p = n < limit ? n : limit;
  if (_p <= 0) {
    return new $_mb_7([], 0);
  } else {
    const _p$2 = $_mb_79(_p);
    let _tmp = 0;
    while (true) {
      const _p$3 = _tmp;
      if (_p$3 < _p) {
        const _p$4 = $_mb_84(item, _p$3);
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
function $_mb_107(items) {
  return $_mb_25($_mb_56(items.len, (i) => {
    if (i < 0 || i >= items.len) {
      $panic();
    }
    return items.buf[i];
  }));
}
function $_mb_108(item) {
  return $_mb_91($_mb_41("Number"), [item]);
}
function $_mb_109(left, right) {
  return $_mb_17(left) || $_mb_17(right) ? $_mb_25(`${$_mb_104(left)}${$_mb_104(right)}`) : $_mb_101($_mb_108(left) + $_mb_108(right));
}
function $_mb_110(value) {
  return $_mb_106($_mb_28($_mb_41("Array"), "from", [value]), 2147483647);
}
function $_mb_111(items) {
  return $_mb_25(items);
}
function $_mb_39(source, key) {
  return $_mb_98(source) ? $_mb_82(source, $_mb_104(key)) : $_mb_100();
}
function $_mb_112(item, next) {
  return $_mb_103(item) ? next() : item;
}
function $_mb_26(item, other) {
  return $_mb_16(item) ? other() : item;
}
function $_mb_38(callable, args) {
  return $_mb_88(callable, args);
}
function $_mb_113(_tmp) {
  return createRequire$604(_tmp);
}
function $_mb_114(item, path) {
  let node = item;
  const _it = $_mb_78(path, $_mb_32);
  while (true) {
    const _bind = $_mb_54(_it);
    if (_bind === undefined) {
      break;
    } else {
      const _Some = _bind;
      const _key = _Some;
      node = $_mb_36(node, $_mb_57(_key));
      continue;
    }
  }
  return node;
}
function $_mb_34(path) {
  const load = $_mb_113($_mb_83($_mb_114($_mb_41("process"), "argv"), 1));
  return $_mb_90(load, [path]);
}
function $_mb_115(item) {
  return item;
}
function $_mb_116(item) {
  return item;
}
function $_mb_117(item) {
  return $_mb_94($_mb_41("JSON"), "stringify", [item]);
}
function $_mb_118(entries) {
  const result = $_mb_14();
  const _bind = entries.len;
  const _bind$2 = entries.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const _foreach_element = _bind$2[_];
      const _key = _foreach_element._0;
      const _value = _foreach_element._1;
      $_mb_97(result, _key, _value);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function $_mb_119(tag) {
  const events = $_mb_43("Map", []);
  const node = $_mb_118(new $_mb_0([{ _0: "tag", _1: $_mb_115(tag) }, { _0: "textContent", _1: $_mb_115("") }, { _0: "value", _1: $_mb_115("") }, { _0: "disabled", _1: $_mb_116(false) }, { _0: "hidden", _1: $_mb_116(false) }, { _0: "style", _1: $_mb_118(new $_mb_0([], 0)) }, { _0: "events", _1: events }, { _0: "children", _1: $_mb_115([]) }], 8));
  const append = (a, b, c, d, e, f) => {
    let _bind_buf = [a, b, c, d, e, f];
    let _bind_len = 6;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const child = _bind$2[_];
        if (!$_mb_16(child)) {
          $_mb_99($_mb_114(node, "children"), "push", [child]);
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  };
  const fire = (name, event) => {
    const listener = $_mb_28(events, "get", [name]);
    return $_mb_98(listener) ? $_mb_88(listener, [$_mb_16(event) ? $_mb_118(new $_mb_0([], 0)) : event]) : $_mb_100();
  };
  $_mb_85(node, "append", append);
  $_mb_85(node, "replaceChildren", (child) => {
    $_mb_85(node, "children", []);
    if (!$_mb_16(child)) {
      $_mb_99($_mb_114(node, "children"), "push", [child]);
      return;
    } else {
      return;
    }
  });
  $_mb_85(node, "addEventListener", (name, callback) => {
    $_mb_99(events, "set", [name, callback]);
  });
  $_mb_85(node, "fire", fire);
  $_mb_85(node, "click", () => fire($_mb_115("click"), $_mb_118(new $_mb_0([], 0))));
  $_mb_85(node, "remove", () => {
  });
  $_mb_85(node, "focus", () => {
    $_mb_86(node, "focused", true);
  });
  $_mb_85(node, "dispatch", (name) => {
    const prevented = new _M0TPB8MutLocalGbE(false);
    fire(name, $_mb_118(new $_mb_0([{ _0: "preventDefault", _1: $_mb_115(() => {
      prevented.val = true;
    }) }], 1)));
    return prevented.val;
  });
  $_mb_99($_mb_41("Object"), "defineProperty", [node, $_mb_115("innerHTML"), $_mb_118(new $_mb_0([{ _0: "set", _1: $_mb_115((_discard_) => {
    $panic("Source text must never be HTML");
  }) }], 1))]);
  return node;
}
function $_mb_120() {
  $_mb_28($_mb_33, "equal", [$_mb_40($_mb_45, "length"), $_mb_29(3)]);
  $_mb_28($_mb_33, "match", [$_mb_40($_mb_39($_mb_45, $_mb_29(0)), "text"), $_mb_43("RegExp", [$_mb_25("six onboarding teams"), $_mb_25("")])]);
  $_mb_28($_mb_33, "equal", [$_mb_40($_mb_39($_mb_45, $_mb_29(1)), "href"), $_mb_25("../nested/index.html")]);
  $_mb_28($_mb_33, "equal", [$_mb_40($_mb_39($_mb_45, $_mb_29(1)), "path"), $_mb_25("nested/README.md")]);
  $_mb_28($_mb_33, "match", [$_mb_40($_mb_39($_mb_45, $_mb_29(2)), "text"), $_mb_43("RegExp", [$_mb_25("<\\/script><script>bad\\(\\)<\\/script>"), $_mb_25("")])]);
  $_mb_28($_mb_33, "ok", [$_mb_102(!$_mb_103($_mb_28($_mb_44, "includes", [$_mb_25("<")])))]);
  $_mb_28($_mb_33, "ok", [$_mb_102(!$_mb_103($_mb_28($_mb_37, "includes", [$_mb_25("Unlisted private note")])))]);
  $_mb_28($_mb_33, "ok", [$_mb_102(!$_mb_103($_mb_28($_mb_37, "includes", [$_mb_25("src=")])))]);
  $_mb_28($_mb_33, "match", [$_mb_37, $_mb_43("RegExp", [$_mb_25("<noscript>"), $_mb_25("")])]);
  return $_mb_100();
}
function $_mb_121(input) {
  const pages = $_mb_26(input, () => $_mb_45);
  const elements = $_mb_27(new $_mb_0([], 0));
  let _bind_buf = ["data", "form", "query", "status", "results", "previous", "next"];
  let _bind_len = 7;
  const _bind = _bind_len;
  const _bind$2 = _bind_buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const name = _bind$2[_];
      $_mb_87(elements, name, $_mb_119(name));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  $_mb_85($_mb_36(elements, "data"), "textContent", $_mb_117(pages));
  const document = $_mb_27(new $_mb_0([{ _0: "getElementById", _1: $_mb_25((id) => {
    const _bind$3 = $_mb_74(id, $_mb_47);
    if (_bind$3 === undefined) {
      return $panic(id);
    } else {
      const _Some = _bind$3;
      const _key = _Some;
      return $_mb_36(elements, $_mb_57(_key));
    }
  }) }, { _0: "createElement", _1: $_mb_25((tag) => {
    if (!$_mb_80(new _M0TPB5ArrayGsE(["li", "a", "p"], 3), tag)) {
      $panic(tag);
    }
    return $_mb_119(tag);
  }) }], 2));
  $_mb_99($_mb_46, "runInNewContext", [$_mb_42, $_mb_27(new $_mb_0([{ _0: "document", _1: document }, { _0: "fetch", _1: $_mb_25(() => $panic("Unexpected network")) }], 2)), $_mb_27(new $_mb_0([{ _0: "timeout", _1: $_mb_29(2000) }], 1))]);
  $_mb_85(elements, "search", (value) => {
    const input$2 = $_mb_36(elements, "query");
    $_mb_87(input$2, "value", value);
    $_mb_99(input$2, "dispatch", [$_mb_25("input")]);
  });
  let _bind_buf$2 = [$_mb_48, $_mb_49, $_mb_50];
  let _bind_len$2 = 3;
  const _bind$3 = _bind_len$2;
  const _bind$4 = _bind_buf$2;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const _foreach_element = _bind$4[_];
      const _key = _foreach_element._0;
      const _path = _foreach_element._1;
      $_mb_85(elements, _key, () => {
        const rows = $_mb_110($_mb_114(elements, "results.children"));
        const _p = $_mb_79(rows.len);
        const _p$2 = rows.len;
        const _p$3 = rows.buf;
        let _tmp$3 = 0;
        while (true) {
          const _p$4 = _tmp$3;
          if (_p$4 < _p$2) {
            const _p$5 = _p$3[_p$4];
            const _p$6 = $_mb_114(_p$5, _path);
            _p.buf[_p$4] = _p$6;
            _tmp$3 = _p$4 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return $_mb_107(_p);
      });
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return elements;
}
function $_mb_122() {
  const ui = $_mb_121($_mb_100());
  $_mb_28($_mb_33, "match", [$_mb_40($_mb_40(ui, "status"), "textContent"), $_mb_43("RegExp", [$_mb_25("Enter words to search 3 chapters"), $_mb_25("")])]);
  $_mb_28(ui, "search", [$_mb_25("teams")]);
  $_mb_28($_mb_33, "equal", [$_mb_40($_mb_28(ui, "titles", []), "length"), $_mb_29(2)]);
  $_mb_28($_mb_33, "deepEqual", [$_mb_28(ui, "links", []), $_mb_111([$_mb_25("../intro.html"), $_mb_25("../nested/index.html")])]);
  $_mb_28(ui, "search", [$_mb_25("東京")]);
  $_mb_28($_mb_33, "equal", [$_mb_40($_mb_28(ui, "titles", []), "length"), $_mb_29(1)]);
  $_mb_28($_mb_33, "equal", [$_mb_39($_mb_28(ui, "links", []), $_mb_29(0)), $_mb_25("../nested/index.html")]);
  $_mb_28($_mb_33, "equal", [$_mb_28($_mb_40(ui, "form"), "dispatch", [$_mb_25("submit")]), $_mb_102(true)]);
  $_mb_28(ui, "search", [$_mb_25("[a+b]")]);
  $_mb_28($_mb_33, "equal", [$_mb_40($_mb_28(ui, "titles", []), "length"), $_mb_29(1)]);
  $_mb_28($_mb_33, "match", [$_mb_39($_mb_28(ui, "excerpts", []), $_mb_29(0)), $_mb_43("RegExp", [$_mb_25("<\\/script><script>bad\\(\\)<\\/script>"), $_mb_25("")])]);
  return $_mb_100();
}
function $_mb_123() {
  const ui = $_mb_121($_mb_111([$_mb_38($_mb_24, [$_mb_25("First"), $_mb_25("AURORA teams")]), $_mb_38($_mb_24, [$_mb_25("Aurora"), $_mb_25("teams")]), $_mb_38($_mb_24, [$_mb_25("Third"), $_mb_25("aurora teams")]), $_mb_38($_mb_24, [$_mb_25("Partial"), $_mb_25("aurora")])]));
  $_mb_28(ui, "search", [$_mb_25("  aurora\nTeams  ")]);
  $_mb_28($_mb_33, "deepEqual", [$_mb_28(ui, "titles", []), $_mb_111([$_mb_25("Aurora"), $_mb_25("First"), $_mb_25("Third")])]);
  $_mb_28(ui, "search", [$_mb_25("missing")]);
  $_mb_28($_mb_33, "deepEqual", [$_mb_28(ui, "titles", []), $_mb_111([])]);
  $_mb_28($_mb_33, "match", [$_mb_40($_mb_40(ui, "status"), "textContent"), $_mb_43("RegExp", [$_mb_25("No matching chapters"), $_mb_25("")])]);
  return $_mb_100();
}
function $_mb_124() {
  const hostile = $_mb_25("</script><img onerror=bad()> & \" 😀");
  const ui = $_mb_121($_mb_111([$_mb_38($_mb_24, [hostile, $_mb_25("Literal [a+b].* and a.b \\ value"), $_mb_25("../dir/a?# &ü.html")]), $_mb_38($_mb_24, [$_mb_25("Other"), $_mb_25("aaab and axb")])]));
  $_mb_28(ui, "search", [$_mb_25("[a+b].*")]);
  $_mb_28($_mb_33, "deepEqual", [$_mb_28(ui, "titles", []), $_mb_111([hostile])]);
  $_mb_28($_mb_33, "deepEqual", [$_mb_28(ui, "links", []), $_mb_111([$_mb_25("../dir/a%3F%23%20%26%C3%BC.html")])]);
  $_mb_28(ui, "search", [$_mb_25("a.b")]);
  $_mb_28($_mb_33, "deepEqual", [$_mb_28(ui, "titles", []), $_mb_111([hostile])]);
  $_mb_28(ui, "search", [$_mb_25("\\")]);
  $_mb_28($_mb_33, "deepEqual", [$_mb_28(ui, "titles", []), $_mb_111([hostile])]);
  return $_mb_100();
}
function $_mb_125() {
  const ui = $_mb_121($_mb_28($_mb_41("Array"), "from", [$_mb_27(new $_mb_0([{ _0: "length", _1: $_mb_29(43) }], 1)), $_mb_25((__value, i) => $_mb_38($_mb_24, [$_mb_109($_mb_25("Page "), i), $_mb_25("needle")]))]));
  $_mb_28(ui, "search", [$_mb_25("needle")]);
  $_mb_28($_mb_33, "equal", [$_mb_40($_mb_28(ui, "titles", []), "length"), $_mb_29(20)]);
  $_mb_28($_mb_33, "equal", [$_mb_40($_mb_40(ui, "previous"), "disabled"), $_mb_102(true)]);
  $_mb_28($_mb_33, "equal", [$_mb_40($_mb_40(ui, "next"), "disabled"), $_mb_102(false)]);
  $_mb_28($_mb_40(ui, "next"), "dispatch", [$_mb_25("click")]);
  $_mb_28($_mb_33, "equal", [$_mb_39($_mb_28(ui, "titles", []), $_mb_29(0)), $_mb_25("Page 20")]);
  $_mb_28($_mb_40(ui, "next"), "dispatch", [$_mb_25("click")]);
  $_mb_28($_mb_33, "deepEqual", [$_mb_28(ui, "titles", []), $_mb_111([$_mb_25("Page 40"), $_mb_25("Page 41"), $_mb_25("Page 42")])]);
  $_mb_28($_mb_33, "equal", [$_mb_40($_mb_40(ui, "next"), "disabled"), $_mb_102(true)]);
  $_mb_28($_mb_33, "match", [$_mb_40($_mb_40(ui, "status"), "textContent"), $_mb_43("RegExp", [$_mb_25("41–43 of 43"), $_mb_25("")])]);
  $_mb_28($_mb_40(ui, "previous"), "dispatch", [$_mb_25("click")]);
  $_mb_28($_mb_33, "equal", [$_mb_39($_mb_28(ui, "titles", []), $_mb_29(0)), $_mb_25("Page 20")]);
  $_mb_28(ui, "search", [$_mb_25("Page 42")]);
  $_mb_28($_mb_33, "deepEqual", [$_mb_28(ui, "titles", []), $_mb_111([$_mb_25("Page 42")])]);
  $_mb_28($_mb_33, "equal", [$_mb_40($_mb_40(ui, "previous"), "disabled"), $_mb_102(true)]);
  return $_mb_100();
}
function $_mb_126() {
  const ui = $_mb_121($_mb_111([$_mb_38($_mb_24, [$_mb_25("x"), $_mb_25("match")])]));
  $_mb_28(ui, "search", [$_mb_25("match")]);
  $_mb_28($_mb_33, "equal", [$_mb_40($_mb_28(ui, "titles", []), "length"), $_mb_29(1)]);
  const _bind = $_mb_110($_mb_111([$_mb_111([$_mb_25("  "), $_mb_43("RegExp", [$_mb_25("Enter words"), $_mb_25("")])]), $_mb_111([$_mb_28($_mb_25("a"), "repeat", [$_mb_29(201)]), $_mb_43("RegExp", [$_mb_25("200 characters"), $_mb_25("")])]), $_mb_111([$_mb_28($_mb_28($_mb_41("Array"), "from", [$_mb_27(new $_mb_0([{ _0: "length", _1: $_mb_29(21) }], 1)), $_mb_25((__value, i) => $_mb_109($_mb_25("a"), i))]), "join", [$_mb_25(" ")]), $_mb_43("RegExp", [$_mb_25("20 search words"), $_mb_25("")])])]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const element_5278 = _bind$3[_];
      const query = $_mb_40(element_5278, "0");
      const notice = $_mb_40(element_5278, "1");
      $_mb_28(ui, "search", [query]);
      $_mb_28($_mb_33, "deepEqual", [$_mb_28(ui, "titles", []), $_mb_111([])]);
      $_mb_28($_mb_33, "match", [$_mb_40($_mb_40(ui, "status"), "textContent"), notice]);
      $_mb_28($_mb_33, "equal", [$_mb_40($_mb_40(ui, "previous"), "disabled"), $_mb_102(true)]);
      $_mb_28($_mb_33, "equal", [$_mb_40($_mb_40(ui, "next"), "disabled"), $_mb_102(true)]);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const empty = $_mb_121($_mb_111([]));
  $_mb_28(empty, "search", [$_mb_25("word")]);
  $_mb_28($_mb_33, "match", [$_mb_40($_mb_40(empty, "status"), "textContent"), $_mb_43("RegExp", [$_mb_25("No matching"), $_mb_25("")])]);
  return $_mb_100();
}
function $_mb_127() {
  const text = $_mb_109($_mb_109($_mb_28($_mb_25("😀"), "repeat", [$_mb_29(1000)]), $_mb_25("Résumé 東京")), $_mb_28($_mb_25("🚀"), "repeat", [$_mb_29(1000)]));
  const ui = $_mb_121($_mb_111([$_mb_38($_mb_24, [$_mb_25("Unicode"), text])]));
  $_mb_28(ui, "search", [$_mb_25("RÉSUMÉ")]);
  $_mb_28($_mb_33, "equal", [$_mb_40($_mb_28(ui, "titles", []), "length"), $_mb_29(1)]);
  const excerpt = $_mb_39($_mb_28(ui, "excerpts", []), $_mb_29(0));
  $_mb_28($_mb_33, "ok", [$_mb_112($_mb_28(excerpt, "startsWith", [$_mb_25("…")]), () => $_mb_28(excerpt, "endsWith", [$_mb_25("…")]))]);
  $_mb_28($_mb_33, "match", [excerpt, $_mb_43("RegExp", [$_mb_25("Résumé 東京"), $_mb_25("")])]);
  $_mb_28($_mb_33, "ok", [$_mb_102($_mb_108($_mb_40($_mb_28($_mb_41("Array"), "from", [excerpt]), "length")) <= $_mb_108($_mb_29(242)))]);
  $_mb_28($_mb_33, "equal", [$_mb_28(excerpt, "isWellFormed", []), $_mb_102(true)]);
  $_mb_28(ui, "search", [$_mb_25("東京")]);
  $_mb_28($_mb_33, "equal", [$_mb_40($_mb_28(ui, "titles", []), "length"), $_mb_29(1)]);
  return $_mb_100();
}
(() => {
  $_mb_38($_mb_51, [$_mb_25("native build emits exact current SUMMARY-only index and inert embedded JSON"), $_mb_25($_mb_120)]);
  $_mb_38($_mb_51, [$_mb_25("actual emitted script searches generated data and produces working nested links"), $_mb_25($_mb_122)]);
  $_mb_38($_mb_51, [$_mb_25("all terms must match, title matches rank first, ties retain SUMMARY order"), $_mb_25($_mb_123)]);
  $_mb_38($_mb_51, [$_mb_25("query punctuation is literal and hostile text remains text, URLs encode filenames"), $_mb_25($_mb_124)]);
  $_mb_38($_mb_51, [$_mb_25("every match is reachable through pages and edited queries reset pagination"), $_mb_25($_mb_125)]);
  $_mb_38($_mb_51, [$_mb_25("empty, whitespace, oversized and over-word-count input clear old matches visibly"), $_mb_25($_mb_126)]);
  $_mb_38($_mb_51, [$_mb_25("Unicode literal matches and bounded excerpts preserve code points around late hits"), $_mb_25($_mb_127)]);
})();
