// Generated from ui/rabbita-book/browser/inline_tests by moon run build-browser.mbtx (ui/rabbita-book)
import { createRequire as createRequire$1679 } from "node:module";
import { dirname as dirname$1664 } from "node:path";
import { deepStrictEqual as deepStrictEqual$1677 } from "node:assert/strict";
import { test as test$1672 } from "node:test";
import { runInContext as runInContext$1669, createContext as createContext$1666 } from "node:vm";
import { readFileSync as readFileSync$1662 } from "node:fs";
function $_mb_0(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function $_mb_1(param0, param1, param2, param3) {
  this.coro_id = param0;
  this.curr_coro = param1;
  this.run_later = param2;
  this.all_coros = param3;
}
function $_mb_2(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function $_mb_3(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function $_mb_4(param0) {
  this.val = param0;
}
var $_mb_5 = () => {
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
function _M0TPB6Hasher(param0) {
  this.acc = param0;
}
var $_mb_6 = (x, radix) => {
  return x.toString(radix);
};
function $_mb_7(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGcE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
var $_mb_8 = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var $_mb_9 = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var $_mb_10 = (c) => String.fromCharCode(c);
function $_mb_11(param0) {
  this.val = param0;
}
function _M0TPB9ArrayViewGsE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function $_mb_12(param0, param1, param2) {
  this.buf = param0;
  this.len = param1;
  this.head = param2;
}
function $_mb_13(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function $_mb_14(param0, param1, param2, param3, param4) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
}
function $_mb_15(param0, param1, param2, param3, param4) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
}
function $_mb_16(param0) {
  this.val = param0;
}
function $_mb_17() {}
$_mb_17.prototype.$tag = 0;
var $_mb_18 = new $_mb_17();
function $_mb_19(param0) {
  this._0 = param0;
}
$_mb_19.prototype.$tag = 1;
function $_mb_20() {}
$_mb_20.prototype.$tag = 2;
var $_mb_21 = new $_mb_20();
function $_mb_22() {}
$_mb_22.prototype.$tag = 3;
var $_mb_23 = new $_mb_22();
function $_mb_24(param0) {
  this._0 = param0;
}
$_mb_24.prototype.$tag = 4;
function $_mb_25(param0) {
  this._0 = param0;
}
$_mb_25.prototype.$tag = 0;
function $_mb_26(param0) {
  this._0 = param0;
}
$_mb_26.prototype.$tag = 1;
function $_mb_27() {}
$_mb_27.prototype.$tag = 2;
var $_mb_28 = new $_mb_27();
function $_mb_29(param0) {
  this._0 = param0;
}
$_mb_29.prototype.$tag = 1;
function $_mb_30(param0) {
  this._0 = param0;
}
$_mb_30.prototype.$tag = 0;
function $_mb_31(param0) {
  this._0 = param0;
}
$_mb_31.prototype.$tag = 0;
function $_mb_32(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_32.prototype.$tag = 0;
function $_mb_33(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_33.prototype.$tag = 1;
function $_mb_34(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_34.prototype.$tag = 2;
function $_mb_35(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_35.prototype.$tag = 3;
function $_mb_36(param0, param1, param2, param3, param4, param5, param6) {
  this.coro_id = param0;
  this.state = param1;
  this.shielded = param2;
  this.cancelled = param3;
  this.ready = param4;
  this.downstream = param5;
  this.loc = param6;
}
function $_mb_37(param0) {
  this._0 = param0;
}
$_mb_37.prototype.$tag = 0;
function $_mb_38(param0) {
  this._0 = param0;
}
$_mb_38.prototype.$tag = 1;
function $_mb_39(param0) {
  this._0 = param0;
}
$_mb_39.prototype.$tag = 0;
function $_mb_40(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_40.prototype.$tag = 1;
function $_mb_41(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_41.prototype.$tag = 2;
function $_mb_42(param0) {
  this._0 = param0;
}
$_mb_42.prototype.$tag = 0;
function $_mb_43(param0) {
  this._0 = param0;
}
$_mb_43.prototype.$tag = 1;
function $_mb_44() {}
$_mb_44.prototype.$tag = 0;
var $_mb_45 = new $_mb_44();
function $_mb_46(param0) {
  this._0 = param0;
}
$_mb_46.prototype.$tag = 1;
function $_mb_47(param0) {
  this._0 = param0;
}
$_mb_47.prototype.$tag = 0;
function $_mb_48(param0) {
  this._0 = param0;
}
$_mb_48.prototype.$tag = 1;
var $_mb_49 = (duration, f) => setTimeout(f, duration);
var $_mb_50 = (controller) => controller.abort();
var $_mb_51 = (p, resolve, reject) => p.then(resolve, reject);
function $_mb_52(param0) {
  this._0 = param0;
}
$_mb_52.prototype.$tag = 0;
function $_mb_53(param0) {
  this._0 = param0;
}
$_mb_53.prototype.$tag = 1;
function $_mb_54(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_54.prototype.$tag = 0;
function $_mb_55(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
$_mb_55.prototype.$tag = 1;
function $_mb_56(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
$_mb_56.prototype.$tag = 2;
function $_mb_57(param0, param1, param2) {
  this.coro = param0;
  this.ret = param1;
  this.err = param2;
}
var $_mb_58 = (signal) => signal.aborted;
var $_mb_59 = (signal, f) => signal.addEventListener('abort', f, { once: true });
var $_mb_60 = (signal, f) => signal.removeEventListener('abort', f);
var $_mb_61 = () => {
   const err = new Error()
   err.name = 'AbortError'
   return err
 };
var $_mb_62 = (f) => new Promise(f);
function $_mb_63(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_63.prototype.$tag = 0;
function $_mb_64(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_64.prototype.$tag = 1;
function $_mb_65(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
$_mb_65.prototype.$tag = 2;
function $_mb_66(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_66.prototype.$tag = 3;
var $_mb_67 = (v) => v.toString();
var $_mb_68 = (self) => self.toString();
var $_mb_69 = () => globalThis;
var $_mb_70 = (obj, key) => obj[key];
var $_mb_71 = (obj, key, value) => { obj[key] = value };
var $_mb_72 = (self, args) => self(...args);
var $_mb_73 = (self, key, args) => self[key](...args);
var $_mb_74 = (self, args) => new self(...args);
var $_mb_75 = () => new Object();
var $_mb_76 = (op, on_ok, on_error) => { try { on_ok(op()); } catch (e) { on_error(e); } };
var $_mb_77 = () => undefined;
function $_mb_78(param0) {
  this.val = param0;
}
function $_mb_79(param0) {
  this._0 = param0;
}
$_mb_79.prototype.$tag = 0;
function $_mb_80(param0) {
  this._0 = param0;
}
$_mb_80.prototype.$tag = 1;
function $_mb_81(param0) {
  this._0 = param0;
}
$_mb_81.prototype.$tag = 0;
function $_mb_82(param0) {
  this._0 = param0;
}
$_mb_82.prototype.$tag = 1;
var $_mb_83 = (n) => Object.is(n, null);
var $_mb_84 = (n) => Object.is(n, undefined);
var $_mb_85 = (self) => self.cause;
function $_mb_86() {}
$_mb_86.prototype.$tag = 0;
var $_mb_87 = new $_mb_86();
function $_mb_88(param0) {
  this._0 = param0;
}
$_mb_88.prototype.$tag = 1;
function $_mb_89() {}
$_mb_89.prototype.$tag = 0;
var $_mb_90 = new $_mb_89();
function $_mb_91(param0) {
  this._0 = param0;
}
$_mb_91.prototype.$tag = 1;
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $_mb_92(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $_mb_93(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGbE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGsE(param0) {
  this.val = param0;
}
function $_mb_94(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_94.prototype.$tag = 0;
var $_mb_95 = { method_0: $_mb_96, method_1: $_mb_97 };
var $_mb_98 = { method_0: $_mb_99, method_1: $_mb_100, method_2: $_mb_101, method_3: $_mb_102, method_4: $_mb_103, method_5: $_mb_104 };
function $_mb_105(_e) {
  return $_mb_106[_e.$tag]._0;
}
function $_mb_107(_e) {
  const _f = $_mb_106[_e.$tag]._1;
  return _f(_e);
}
var $_mb_108 = { _0: "", _1: $_mb_109 };
var $_mb_110 = { _0: "", _1: $_mb_111 };
var $_mb_112 = { _0: "moonbitlang/core/builtin.Cancelled.Cancelled", _1: $_mb_105 };
var $_mb_106 = [$_mb_108, $_mb_110, $_mb_112];
var $_mb_113 = 0;
var $_mb_114 = 0;
var $_mb_115 = 0;
var $_mb_116 = 0;
var $_mb_117 = 0;
var $_mb_118 = 0;
var $_mb_119 = 0;
var $_mb_120 = new $_mb_0(".", 0, 1);
var _M0FPB4seed = $_mb_5();
const _bind = [];
const _tmp = $_mb_121(new $_mb_2(_bind, 0, 0), undefined);
const _bind$2 = [];
var $_mb_122 = new $_mb_1(0, undefined, _tmp, $_mb_123(new $_mb_2(_bind$2, 0, 0), undefined));
var $_mb_124 = $_mb_122;
var $_mb_125 = $_mb_69();
var $_mb_126 = new $_mb_0("\n", 0, 1);
var $_mb_127 = new $_mb_0("  #|", 0, 4);
var $_mb_128 = new $_mb_0("\n", 0, 1);
var $_mb_129 = new $_mb_0("</script", 0, 8);
var $_mb_130 = 1;
function $_mb_131(self, start, end) {
  return new $_mb_0(self.str, self.start + start | 0, self.start + end | 0);
}
function $_mb_132(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
}
function $_mb_133(self, input) {
  self.acc = $_mb_132(self.acc, input);
}
function $_mb_134(self, value) {
  self.acc = (self.acc >>> 0) + (4 >>> 0) | 0;
  $_mb_133(self, value);
}
function $_mb_135(self, start, end) {
  const len = self.length;
  const lo = start < 0 ? 0 : start > len ? len : start;
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _end = _Some;
    hi = _end < 0 ? 0 : _end > len ? len : _end;
  }
  const hi$2 = hi > lo ? hi : lo;
  return new $_mb_3(self, lo, hi$2);
}
function $_mb_136(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < len) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp$2 = len - 1 | 0;
    let _tmp$3 = len > 0;
    while (true) {
      const i = _tmp$2;
      const _more = _tmp$3;
      if (_more) {
        const _tmp$4 = dst_offset + i | 0;
        const _tmp$5 = src_offset + i | 0;
        if (_tmp$4 >>> 0 < dst.length) {
          dst[_tmp$4] = _tmp$5 >>> 0 < src.length ? src[_tmp$5] : $oob();
        } else {
          $oob();
        }
        _tmp$2 = i - 1 | 0;
        _tmp$3 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function $_mb_137(dst, dst_offset, src, src_offset, len) {
  $_mb_136(dst, dst_offset, src, src_offset, len);
}
function $_mb_138(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  $_mb_137(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function $_mb_139(self, obj) {
  $_mb_140(obj, { self: self, method_table: $_mb_98 });
}
function $_mb_141(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp$2;
  if (allocate_len >= 0) {
    let _tmp$3;
    if (len >= 0) {
      let _tmp$4;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$4 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$4 = false;
      }
      _tmp$3 = _tmp$4;
    } else {
      _tmp$3 = false;
    }
    _tmp$2 = _tmp$3;
  } else {
    _tmp$2 = false;
  }
  if (_tmp$2) {
    return $_mb_138(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = $_mb_142(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    $_mb_139(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    $_mb_139(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    $_mb_139(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    $_mb_139(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    $_mb_139(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function $_mb_142(capacity) {
  return capacity >= 0 ? new $_mb_4("") : $panic("capacity must be non-negative");
}
function $_mb_102(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function $_mb_99(self, str) {
  self.val = `${self.val}${str}`;
}
function $_mb_143(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function $_mb_144(self, value) {
  $_mb_134(self, value);
}
function $_mb_145(self, value) {
  $_mb_146(value, self);
}
function $_mb_147(self, value) {
  $_mb_148(value, self);
}
function $_mb_149(seed) {
  return new _M0TPB6Hasher((seed >>> 0) + (374761393 >>> 0) | 0);
}
function $_mb_150(seed$46$opt) {
  let seed;
  if (seed$46$opt === undefined) {
    seed = _M0FPB4seed;
  } else {
    const _Some = seed$46$opt;
    seed = _Some;
  }
  return $_mb_149(seed);
}
function $_mb_151(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function $_mb_152(acc) {
  return $_mb_151(acc);
}
function $_mb_153(self) {
  return $_mb_152(self.acc);
}
function $_mb_154(self) {
  const h = $_mb_150(undefined);
  $_mb_145(h, self);
  return $_mb_153(h);
}
function $_mb_155(self) {
  const h = $_mb_150(undefined);
  $_mb_147(h, self);
  return $_mb_153(h);
}
function $_mb_103(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_98 });
}
function $_mb_104(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_98 });
}
function $_mb_156(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp$2;
      const _p = self.charCodeAt(start);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(start - 1 | 0);
        _tmp$2 = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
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
        let _tmp$2;
        const _p = self.charCodeAt(_e);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(_e - 1 | 0);
          _tmp$2 = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new $_mb_0(self, lo, lo) : new $_mb_0(self, lo, hi);
}
function $_mb_100(self, value, start, len) {
  $_mb_101(self, $_mb_156(value, start, start + len | 0));
}
function $_mb_96(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function $_mb_140(self, logger) {
  logger.method_table.method_0(logger.self, $_mb_157(self));
}
function $_mb_109(self) {
  const logger = $_mb_142(8);
  $_mb_158(self, { self: logger, method_table: $_mb_98 });
  return logger.val;
}
function $_mb_111(self) {
  const logger = $_mb_142(8);
  $_mb_159(self, { self: logger, method_table: $_mb_98 });
  return logger.val;
}
function $_mb_160(self, obj) {
  $_mb_161(obj, self);
}
function $_mb_162(self) {
  const _func = self.f;
  const result = _func();
  const _bind$3 = self.size_hint;
  if (result === undefined) {
    self.size_hint = $_mb_114;
  } else {
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : $_mb_113;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind$3 = self.size_hint;
  if (result === -1) {
    self.size_hint = $_mb_116;
  } else {
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : $_mb_115;
    }
  }
  return result;
}
function $_mb_163(self, radix) {
  return $_mb_6(self, radix);
}
function $_mb_164(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : $_mb_117;
  }
  return new $_mb_7(f, size_hint$2);
}
function _M0MPB4Iter4IterGcE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : $_mb_118;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function $_mb_165(self) {
  return self.str.substring(self.start, self.end);
}
function $_mb_166(self) {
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
          return $_mb_143(c1, c2);
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function $_mb_167(self, start, other, other_start, len) {
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function $_mb_168(self, other) {
  const len = self.end - self.start | 0;
  if (len === (other.end - other.start | 0)) {
    if (self.str === other.str && self.start === other.start) {
      return true;
    }
    return $_mb_167(self.str, self.start, other.str, other.start, len);
  } else {
    return false;
  }
}
function $_mb_101(self, str) {
  self.val = `${self.val}${$_mb_165(str)}`;
}
function $_mb_169(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp$2 = 1;
  while (true) {
    const i = _tmp$2;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$3 = k - 1 | 0;
          k = _tmp$3 >>> 0 < table.length ? table[_tmp$3] : $oob();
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
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function $_mb_170(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = $_mb_169(pattern);
  let k = 0;
  let _tmp$2 = start;
  while (true) {
    const i = _tmp$2;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$3 = k - 1 | 0;
          k = _tmp$3 >>> 0 < table.length ? table[_tmp$3] : $oob();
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
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function $_mb_171(data, start, candidate_end, first, last_offset, last) {
  let _tmp$2 = start;
  while (true) {
    const pos = _tmp$2;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp$2 = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function $_mb_172(data, start, candidate_end, first, last_offset, last) {
  return $_mb_171(data, start, candidate_end, first, last_offset, last);
}
function $_mb_173(left, left_start, right, right_start, length) {
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function $_mb_174(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp$2 = target_start;
  let _tmp$3 = 0;
  while (true) {
    const pos = _tmp$2;
    const failures = _tmp$3;
    if (pos < candidate_end) {
      const found = $_mb_172(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if ($_mb_173(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return $_mb_170(target, pattern, scanned + 1 | 0);
      }
      _tmp$2 = found + 1 | 0;
      _tmp$3 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function $_mb_175(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = $_mb_8(target.str, target_start, target_start + (target.end - target.start | 0) | 0, $_mb_9(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return $_mb_174(target, pattern);
  }
}
function $_mb_176(data, start, end, code) {
  let _tmp$2 = start;
  while (true) {
    const pos = _tmp$2;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp$2 = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function $_mb_177(data, start, end, code) {
  return (end - start | 0) <= 8 ? $_mb_176(data, start, end, code) : $_mb_8(data, start, end, $_mb_10(code));
}
function $_mb_178(target, start, end, code) {
  const target_start = target.start;
  const found = $_mb_177(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function $_mb_179(self, code) {
  const found = $_mb_178(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function $_mb_180(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return $_mb_119;
    }
    case 1: {
      return $_mb_179(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : $_mb_175(self, str);
    }
  }
}
function $_mb_97(self) {
  return self;
}
function $_mb_181(self, pred) {
  const _p = new $_mb_0(self, 0, self.length);
  const _p$2 = _p.str;
  const _p$3 = _p.start;
  const _p$4 = _p.end;
  let _tmp$2 = _p$3;
  let _tmp$3 = 0;
  while (true) {
    const _p$5 = _tmp$2;
    const _p$6 = _tmp$3;
    if (_p$5 < _p$4) {
      let _p$7;
      let _p$8;
      _L: {
        const _p$9 = _p$2.charCodeAt(_p$5);
        if (_p$9 >= 55296 && _p$9 <= 56319 && (_p$5 + 1 | 0) < _p$4) {
          const _p$10 = _p$2.charCodeAt(_p$5 + 1 | 0);
          if (_p$10 >= 56320 && _p$10 <= 57343) {
            const _tmp$4 = _p$5 + 2 | 0;
            const _p$11 = (((Math.imul(_p$9 - 55296 | 0, 1024) | 0) + _p$10 | 0) - 56320 | 0) + 65536 | 0;
            _p$7 = _tmp$4;
            _p$8 = _p$11;
            break _L;
          } else {
            const _tmp$4 = _p$5 + 1 | 0;
            const _p$11 = _p$9;
            _p$7 = _tmp$4;
            _p$8 = _p$11;
            break _L;
          }
        } else {
          const _tmp$4 = _p$5 + 1 | 0;
          const _p$10 = _p$9;
          _p$7 = _tmp$4;
          _p$8 = _p$10;
          break _L;
        }
      }
      if (pred(_p$8)) {
        return _p$6;
      }
      _tmp$2 = _p$7;
      const _p$9 = _p$8;
      _tmp$3 = _p$6 + (_p$9 <= 65535 ? 1 : 2) | 0;
      continue;
    } else {
      return undefined;
    }
  }
}
function $_mb_182(self, prefix) {
  const prefix_len = prefix.end - prefix.start | 0;
  return (self.end - self.start | 0) >= prefix_len && $_mb_168($_mb_131(self, 0, prefix_len), prefix) ? $_mb_131(self, prefix_len, self.end - self.start | 0) : undefined;
}
function $_mb_183(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp$2 = start;
  while (true) {
    const space = _tmp$2;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp$2 = next;
      continue;
    } else {
      return space;
    }
  }
}
function $_mb_184(self) {
  return self.buf.length;
}
function $_mb_185(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = $_mb_141(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function $_mb_186(self, required) {
  const old_cap = $_mb_184(self);
  const new_cap = $_mb_183(old_cap, self.len, required);
  $_mb_185(self, new_cap);
}
function $_mb_187(self, value) {
  if (self.len === self.buf.length) {
    $_mb_186(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function $_mb_188(str, start, end, code) {
  let _tmp$2 = start;
  while (true) {
    const i = _tmp$2;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function $_mb_189(str, start, end, code) {
  return $_mb_188(str, start, end, code);
}
function $_mb_190(self, code) {
  return $_mb_189(self.str, self.start, self.end, code);
}
function $_mb_191(self, str) {
  const _bind$3 = str.end - str.start | 0;
  switch (_bind$3) {
    case 0: {
      return true;
    }
    case 1: {
      return $_mb_190(self, str.str.charCodeAt(str.start));
    }
    default: {
      const _bind$4 = $_mb_180(self, str);
      return !(_bind$4 === undefined);
    }
  }
}
function $_mb_192(self, str) {
  return $_mb_191(new $_mb_0(self, 0, self.length), str);
}
function $_mb_193(self, f) {
  return new $_mb_7(() => {
    const _bind$3 = _M0MPB4Iter4nextGcE(self);
    if (_bind$3 === -1) {
      return undefined;
    } else {
      const _Some = _bind$3;
      const _x = _Some;
      return f(_x);
    }
  }, self.size_hint);
}
function $_mb_194(self) {
  return String.fromCodePoint(self);
}
function $_mb_195(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return $_mb_193($_mb_166(self), (c) => {
      const _bind$3 = $_mb_194(c);
      return new $_mb_0(_bind$3, 0, _bind$3.length);
    });
  }
  const remaining = new $_mb_11(self);
  return $_mb_164(() => {
    const _bind$3 = remaining.val;
    if (_bind$3 === undefined) {
      return undefined;
    } else {
      const _Some = _bind$3;
      const _view = _Some;
      const _bind$4 = $_mb_180(_view, sep);
      if (_bind$4 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$4;
        const _end = _Some$2;
        remaining.val = $_mb_131(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return $_mb_131(_view, 0, _end);
      }
    }
  }, undefined);
}
function $_mb_196(self, sep) {
  return $_mb_195(new $_mb_0(self, 0, self.length), sep);
}
function $_mb_197(self) {
  return self >= 65 && self <= 90;
}
function $_mb_198(self) {
  const _bind$3 = $_mb_181(self, (c) => $_mb_197(c));
  if (_bind$3 === undefined) {
    return self;
  } else {
    const _Some = _bind$3;
    const _idx = _Some;
    const buf = $_mb_142(self.length);
    const head = new $_mb_0(self, 0, _idx);
    $_mb_100(buf, head.str, head.start, _idx);
    const _bind_end = self.length;
    let _tmp$2 = _idx;
    while (true) {
      const _string_index = _tmp$2;
      if (_string_index < _bind_end) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$4 = self.charCodeAt(_string_index);
          if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind_end) {
            const _bind$5 = self.charCodeAt(_string_index + 1 | 0);
            if (_bind$5 >= 56320 && _bind$5 <= 57343) {
              const _tmp$3 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$3;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$3 = _string_index + 1 | 0;
              const _p = _bind$4;
              _decoded_next_string_index = _tmp$3;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$3 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$3;
            _decoded_char = _p;
            break _L;
          }
        }
        if ($_mb_197(_decoded_char)) {
          $_mb_102(buf, _decoded_char + 32 | 0);
        } else {
          $_mb_102(buf, _decoded_char);
        }
        _tmp$2 = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return buf.val;
  }
}
function $_mb_199(self) {
  return new $_mb_0(self, 0, self.length);
}
function $_mb_200(parts, separator) {
  if ((parts.end - parts.start | 0) === 0) {
    return "";
  } else {
    if ((parts.end - parts.start | 0) === 1) {
      const _one = parts.buf[parts.start];
      return $_mb_165($_mb_199(_one));
    } else {
      const _first = parts.buf[parts.start];
      const _x_buf = parts.buf;
      const _x_start = 1 + parts.start | 0;
      const _x_end = parts.end;
      const separator$2 = $_mb_165(separator);
      let result = $_mb_165($_mb_199(_first));
      const _bind$3 = _x_end - _x_start | 0;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$3) {
          const part = _x_buf[_x_start + _ | 0];
          result = `${result}${separator$2}`;
          result = `${result}${$_mb_165($_mb_199(part))}`;
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return result;
    }
  }
}
function $_mb_157(self) {
  return $_mb_163(self, 10);
}
function $_mb_201(self, separator) {
  return $_mb_200(self, separator);
}
function $_mb_202(self) {
  if (self.$tag === 0) {
    return $panic();
  } else {
    const _Some = self;
    return _Some._0;
  }
}
function $_mb_203(self) {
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
function $_mb_204(self, hasher) {
  $_mb_144(hasher, self);
}
function $_mb_205(self, separator) {
  return $_mb_201(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len), separator);
}
function $_mb_206(self) {
  if (self.len !== 0) {
    const _buf = self.buf;
    const _head = self.head;
    const _len = self.len;
    const cap = _buf.length;
    const head_len = cap - _head | 0;
    if (head_len >= _len) {
      const _tmp$2 = $_mb_135(_buf, _head, _head + _len | 0);
      const _bind$3 = [];
      return { _0: _tmp$2, _1: new $_mb_3(_bind$3, 0, 0) };
    } else {
      return { _0: $_mb_135(_buf, _head, cap), _1: $_mb_135(_buf, 0, _len - head_len | 0) };
    }
  } else {
    const _bind$3 = [];
    const _tmp$2 = new $_mb_3(_bind$3, 0, 0);
    const _bind$4 = [];
    return { _0: _tmp$2, _1: new $_mb_3(_bind$4, 0, 0) };
  }
}
function $_mb_207(self, allocate_len, dst_offset) {
  if (self.len !== 0) {
    const _bind$3 = $_mb_206(self);
    const _front = _bind$3._0;
    const _back = _bind$3._1;
    const dst = $_mb_141(self.buf, allocate_len, _front.end - _front.start | 0, _front.start, dst_offset);
    $_mb_137(dst, dst_offset + (_front.end - _front.start | 0) | 0, self.buf, _back.start, _back.end - _back.start | 0);
    return dst;
  } else {
    return new Array(allocate_len);
  }
}
function $_mb_121(arr, capacity) {
  const len = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = len;
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? (_capacity > len ? _capacity : len) : $panic("capacity must be non-negative");
  }
  const buf = new Array(capacity$2);
  const _bind$3 = arr.end - arr.start | 0;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$3) {
      const x = arr.buf[arr.start + i | 0];
      if (i >>> 0 < buf.length) {
        buf[i] = x;
      } else {
        $oob();
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new $_mb_12(buf, len, 0);
}
function $_mb_208(self) {
  const _p = self.buf;
  const old_cap = _p.length;
  const new_cap = old_cap === 0 ? 8 : Math.imul(old_cap, 2) | 0;
  const new_buf = $_mb_207(self, new_cap, 0);
  self.head = 0;
  self.buf = new_buf;
}
function $_mb_209(self, value) {
  const _tmp$2 = self.len;
  const _p = self.buf;
  if (_tmp$2 === _p.length) {
    $_mb_208(self);
  }
  const _p$2 = self.buf;
  const cap = _p$2.length;
  const _p$3 = self.head + self.len | 0;
  const write_idx = _p$3 >= cap ? _p$3 - cap | 0 : _p$3;
  const _tmp$3 = self.buf;
  if (write_idx >>> 0 < _tmp$3.length) {
    _tmp$3[write_idx] = value;
  } else {
    $oob();
  }
  self.len = self.len + 1 | 0;
}
function $_mb_210(self) {
  if (self.len > 0) {
    const _tmp$2 = self.buf;
    const _tmp$3 = self.head;
    const value = _tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob();
    const _p = self.head + 1 | 0;
    const _p$2 = self.buf;
    const _p$3 = _p$2.length;
    self.head = _p >= _p$3 ? _p - _p$3 | 0 : _p;
    self.len = self.len - 1 | 0;
    return value;
  } else {
    return undefined;
  }
}
function $_mb_211(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function $_mb_212(capacity) {
  const capacity$2 = $_mb_203(capacity);
  const _bind$3 = capacity$2 - 1 | 0;
  const _bind$4 = $_mb_211(capacity$2);
  const _bind$5 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$6 = undefined;
  return new $_mb_13(_bind$5, 0, capacity$2, _bind$3, _bind$4, _bind$6, -1);
}
function $_mb_213(length) {
  if (length <= $_mb_211(1073741824)) {
    let capacity = $_mb_203(length);
    if (length > $_mb_211(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Set capacity overflow");
  }
}
function $_mb_214(self, idx, entry) {
  const _bind$3 = self.tail;
  if (_bind$3 === -1) {
    self.head = entry;
  } else {
    const _tmp$2 = self.entries;
    const _p = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
    let _tmp$3;
    if (_p === undefined) {
      _tmp$3 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$3 = _p$2;
    }
    _tmp$3.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function $_mb_215(self, entry, new_idx) {
  const _bind$3 = entry.next;
  if (_bind$3 === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind$3;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function $_mb_216(self, idx, entry) {
  let _tmp$2 = entry.psl + 1 | 0;
  let _tmp$3 = idx + 1 & self.capacity_mask;
  let _tmp$4 = entry;
  while (true) {
    const psl = _tmp$2;
    const idx$2 = _tmp$3;
    const entry$2 = _tmp$4;
    const _bind$3 = self.entries[idx$2];
    if (_bind$3 === undefined) {
      entry$2.psl = psl;
      $_mb_215(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind$3;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        $_mb_215(self, entry$2, idx$2);
        _tmp$2 = _curr_entry.psl + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        _tmp$4 = _curr_entry;
        continue;
      } else {
        _tmp$2 = psl + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function $_mb_217(self, outer) {
  const hash = outer.hash;
  let _tmp$2 = 0;
  let _tmp$3 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp$2;
    const idx = _tmp$3;
    const _bind$3 = self.entries[idx];
    if (_bind$3 === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      $_mb_214(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind$3;
      const _curr = _Some;
      if (psl > _curr.psl) {
        $_mb_216(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        $_mb_214(self, idx, outer);
        return undefined;
      } else {
        _tmp$2 = psl + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function $_mb_218(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = $_mb_211(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp$2 = old_head;
  while (true) {
    const x = _tmp$2;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      $_mb_217(self, _e);
      _tmp$2 = next_in_chain;
      continue;
    }
  }
}
function $_mb_219(self, key, hash) {
  let idx;
  let psl;
  _L: {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl$2 = _tmp$2;
      const idx$2 = _tmp$3;
      const _bind$3 = self.entries[idx$2];
      if (_bind$3 === undefined) {
        if (self.size >= self.grow_at) {
          $_mb_218(self);
          _tmp$2 = 0;
          _tmp$3 = hash & self.capacity_mask;
          continue;
        }
        idx = idx$2;
        psl = psl$2;
        break _L;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        let _tmp$4;
        if (_curr_entry.hash === hash) {
          const _p = _curr_entry.key;
          _tmp$4 = _p.coro_id === key.coro_id;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          return undefined;
        }
        if (psl$2 > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            $_mb_218(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          $_mb_216(self, idx$2, _curr_entry);
          idx = idx$2;
          psl = psl$2;
          break _L;
        }
        _tmp$2 = psl$2 + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  const _bind$3 = self.tail;
  const _bind$4 = undefined;
  const entry = new $_mb_14(_bind$3, _bind$4, psl, hash, key);
  $_mb_214(self, idx, entry);
}
function $_mb_220(self, key, hash) {
  let idx;
  let psl;
  _L: {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl$2 = _tmp$2;
      const idx$2 = _tmp$3;
      const _bind$3 = self.entries[idx$2];
      if (_bind$3 === undefined) {
        if (self.size >= self.grow_at) {
          $_mb_218(self);
          _tmp$2 = 0;
          _tmp$3 = hash & self.capacity_mask;
          continue;
        }
        idx = idx$2;
        psl = psl$2;
        break _L;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        let _tmp$4;
        if (_curr_entry.hash === hash) {
          const _p = _curr_entry.key;
          _tmp$4 = _p.coro_id === key.coro_id;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          return undefined;
        }
        if (psl$2 > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            $_mb_218(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          $_mb_216(self, idx$2, _curr_entry);
          idx = idx$2;
          psl = psl$2;
          break _L;
        }
        _tmp$2 = psl$2 + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  const _bind$3 = self.tail;
  const _bind$4 = undefined;
  const entry = new $_mb_15(_bind$3, _bind$4, psl, hash, key);
  $_mb_214(self, idx, entry);
}
function $_mb_221(self, key) {
  $_mb_219(self, key, $_mb_154(key));
}
function $_mb_222(self, key) {
  $_mb_220(self, key, $_mb_155(key));
}
function $_mb_123(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : $_mb_213(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? $_mb_213(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = $_mb_212(capacity$2);
  const _bind$3 = arr.end - arr.start | 0;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const e = arr.buf[arr.start + _ | 0];
      $_mb_221(m, e);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function $_mb_223(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : $_mb_213(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? $_mb_213(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = $_mb_212(capacity$2);
  const _bind$3 = arr.end - arr.start | 0;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const e = arr.buf[arr.start + _ | 0];
      $_mb_222(m, e);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function $_mb_224(self, entry) {
  const _bind$3 = entry.prev;
  if (_bind$3 === -1) {
    self.head = entry.next;
  } else {
    const _tmp$2 = self.entries;
    const _p = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
    let _tmp$3;
    if (_p === undefined) {
      _tmp$3 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$3 = _p$2;
    }
    _tmp$3.next = entry.next;
  }
  const _bind$4 = entry.next;
  if (_bind$4 === undefined) {
    self.tail = entry.prev;
    return;
  } else {
    const _Some = _bind$4;
    const _next = _Some;
    _next.prev = entry.prev;
    return;
  }
}
function $_mb_225(self, idx) {
  let _tmp$2 = idx;
  while (true) {
    const cur = _tmp$2;
    const next = cur + 1 & self.capacity_mask;
    _L: {
      const _bind$3 = self.entries[next];
      if (_bind$3 === undefined) {
        break _L;
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        const _x$2 = _x.psl;
        if (_x$2 === 0) {
          break _L;
        } else {
          _x.psl = _x.psl - 1 | 0;
          $_mb_215(self, _x, cur);
          _tmp$2 = next;
          continue;
        }
      }
    }
    self.entries[cur] = undefined;
    return;
  }
}
function $_mb_226(self, key) {
  const hash = $_mb_155(key);
  let _tmp$2 = 0;
  let _tmp$3 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp$2;
    const idx = _tmp$3;
    const _bind$3 = self.entries[idx];
    if (_bind$3 === undefined) {
      return;
    } else {
      const _Some = _bind$3;
      const _entry = _Some;
      let _tmp$4;
      if (_entry.hash === hash) {
        const _p = _entry.key;
        _tmp$4 = _p.coro_id === key.coro_id;
      } else {
        _tmp$4 = false;
      }
      if (_tmp$4) {
        $_mb_224(self, _entry);
        $_mb_225(self, idx);
        self.size = self.size - 1 | 0;
        return;
      }
      if (i > _entry.psl) {
        return;
      }
      _tmp$2 = i + 1 | 0;
      _tmp$3 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function $_mb_227(self) {
  const curr_entry = new $_mb_16(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return $_mb_164(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind$3 = curr_entry.val;
        if (_bind$3 === undefined) {
          break _L;
        } else {
          const _Some = _bind$3;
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
function $_mb_146(self, hasher) {
  $_mb_204(self.coro_id, hasher);
}
function $_mb_228() {
  const _p = $_mb_124.curr_coro;
  if (_p === undefined) {
    return $panic();
  } else {
    const _p$2 = _p;
    return _p$2;
  }
}
function $_mb_229() {
  const _p = $_mb_124.run_later;
  return !(_p.len === 0);
}
function $_mb_230() {
  const _p = $_mb_124.run_later;
  const n = _p.len;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < n) {
      const _bind$3 = $_mb_210($_mb_124.run_later);
      if (_bind$3 === undefined) {
        return;
      } else {
        const _Some = _bind$3;
        const _coro = _Some;
        _coro.ready = false;
        const _bind$4 = _coro.state;
        if (_bind$4.$tag === 4) {
          const _Suspend = _bind$4;
          const _cont = _Suspend._0;
          _coro.state = $_mb_23;
          const last_coro = $_mb_124.curr_coro;
          $_mb_124.curr_coro = _coro;
          if (_coro.cancelled && !_coro.shielded) {
            _cont(1);
          } else {
            _cont(0);
          }
          $_mb_124.curr_coro = last_coro;
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function $_mb_148(self, hasher) {
  $_mb_204(self.coro_id, hasher);
}
function $_mb_231(self) {
  if (!self.ready) {
    const _bind$3 = self.state;
    if (_bind$3.$tag === 4) {
      self.ready = true;
      $_mb_209($_mb_124.run_later, self);
      return;
    } else {
      return;
    }
  } else {
    return;
  }
}
function $_mb_232(self) {
  self.cancelled = true;
  if (!self.shielded) {
    $_mb_231(self);
    return;
  } else {
    return;
  }
}
function $_mb_233(_cont) {
  const _bind$3 = $_mb_124.curr_coro;
  if (_bind$3 === undefined) {
    return $panic();
  } else {
    const _Some = _bind$3;
    const _coro = _Some;
    if (_coro.cancelled && !_coro.shielded) {
      return $_mb_130;
    }
    const _bind$4 = _coro.state;
    if (_bind$4.$tag === 3) {
      _coro.state = new $_mb_24(_cont);
    } else {
      $panic();
    }
    return undefined;
  }
}
function $_mb_234(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  if (_cont_param === 0) {
    return new $_mb_26(undefined);
  } else {
    return new $_mb_25($_mb_28);
  }
}
function $_mb_235(_cont, _err_cont) {
  const _bind$3 = $_mb_233((_cont_param) => {
    let _err;
    _L: {
      const _bind$4 = $_mb_234(new $_mb_31(_cont_param));
      let _bind$5;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _bind$5 = _ok._0;
      } else {
        const _err$2 = _bind$4;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$5 === -1) {
        return;
      } else {
        const _Some = _bind$5;
        const _payload = _Some;
        _cont(_payload);
        return;
      }
    }
    _err_cont(_err);
  });
  if (_bind$3 === undefined) {
    return new $_mb_26(-1);
  } else {
    const _Some = _bind$3;
    const _payload = _Some;
    return $_mb_234(new $_mb_31(_payload));
  }
}
function $_mb_236(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const coro = _State_0._1;
        const _it = $_mb_227(coro.downstream);
        while (true) {
          const _bind$3 = $_mb_162(_it);
          if (_bind$3 === undefined) {
            break;
          } else {
            const _Some = _bind$3;
            const _coro = _Some;
            $_mb_231(_coro);
            continue;
          }
        }
        return $_mb_226($_mb_124.all_coros, coro);
      }
      case 1: {
        const _$42$try$47$98 = _state$2;
        const coro$2 = _$42$try$47$98._1;
        const _try_err = _$42$try$47$98._0;
        coro$2.state = new $_mb_19(_try_err);
        _tmp$2 = new $_mb_32(undefined, coro$2);
        continue _L;
      }
      case 2: {
        const _State_2 = _state$2;
        const coro$3 = _State_2._1;
        const _bind$3 = coro$3.state;
        if (_bind$3.$tag === 3) {
          coro$3.state = $_mb_18;
          _tmp$2 = new $_mb_32(undefined, coro$3);
          continue _L;
        } else {
          _tmp$2 = new $_mb_32(undefined, coro$3);
          continue _L;
        }
      }
      default: {
        const _$42$cancellation_handler$47$101 = _state$2;
        const coro$4 = _$42$cancellation_handler$47$101._1;
        const _err = _$42$cancellation_handler$47$101._0;
        if (_err.$tag === 2) {
          coro$4.state = $_mb_21;
          _tmp$2 = new $_mb_34(undefined, coro$4);
          continue _L;
        } else {
          _tmp$2 = new $_mb_33(_err, coro$4);
          continue _L;
        }
      }
    }
  }
}
function $_mb_237(f, loc) {
  $_mb_124.coro_id = $_mb_124.coro_id + 1 | 0;
  const _bind$3 = $_mb_23;
  const _bind$4 = [];
  const _bind$5 = $_mb_223(new $_mb_3(_bind$4, 0, 0), undefined);
  const _bind$6 = $_mb_124.coro_id;
  const coro = new $_mb_36(_bind$6, _bind$3, false, false, true, _bind$5, loc);
  const run = (_discard_) => {
    let _err;
    _L: {
      _L$2: {
        const _bind$7 = f((_cont_param) => {
          const _bind$8 = $_mb_236(new $_mb_34(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        }, (_cont_param) => {
          const _bind$8 = $_mb_236(new $_mb_35(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        });
        let _bind$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _bind$8 = _ok._0;
        } else {
          const _err$2 = _bind$7;
          _err = _err$2._0;
          break _L$2;
        }
        if (_bind$8 === -1) {
        } else {
          const _Some = _bind$8;
          const _payload = _Some;
          $_mb_236(new $_mb_34(_payload, coro));
        }
        break _L;
      }
      $_mb_236(new $_mb_35(_err, coro));
    }
  };
  coro.state = new $_mb_24(run);
  $_mb_209($_mb_124.run_later, coro);
  $_mb_222($_mb_124.all_coros, coro);
  return coro;
}
function $_mb_238(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$cancellation_handler$47$167 = _state$2;
        const _err = _$42$cancellation_handler$47$167._0;
        if (_err.$tag === 2) {
          return new $_mb_38($panic());
        } else {
          return new $_mb_37(_err);
        }
      }
      case 1: {
        const _$42$defer_try$47$162 = _state$2;
        const _defer = _$42$defer_try$47$162._1;
        const _err$2 = _$42$defer_try$47$162._0;
        _defer();
        _tmp$2 = new $_mb_39(_err$2);
        continue _L;
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._1;
        const _cont_param = _State_2._0;
        _defer$2();
        return new $_mb_38(_cont_param);
      }
    }
  }
}
function $_mb_239(f, _cont, _err_cont) {
  const _bind$3 = $_mb_124.curr_coro;
  if (_bind$3 === undefined) {
    return new $_mb_38($panic());
  } else {
    const _Some = _bind$3;
    const _coro = _Some;
    if (_coro.shielded) {
      let _err;
      _L: {
        const _bind$4 = f(_cont, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = $_mb_238(new $_mb_39(_cont_param));
            let _bind$6;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _bind$6 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$6 === -1) {
              return;
            } else {
              const _Some$2 = _bind$6;
              const _payload = _Some$2;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return new $_mb_38(-1);
        } else {
          const _Some$2 = _bind$5;
          const _payload = _Some$2;
          return new $_mb_38(_payload);
        }
      }
      return $_mb_238(new $_mb_39(_err));
    } else {
      _coro.shielded = true;
      const _defer = () => {
        _coro.shielded = false;
      };
      let _err;
      _L: {
        const _bind$4 = f((_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = $_mb_238(new $_mb_41(_cont_param, _defer));
            let _bind$6;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _bind$6 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$6 === -1) {
              return;
            } else {
              const _Some$2 = _bind$6;
              const _payload = _Some$2;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = $_mb_238(new $_mb_40(_cont_param, _defer));
            let _bind$6;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _bind$6 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$6 === -1) {
              return;
            } else {
              const _Some$2 = _bind$6;
              const _payload = _Some$2;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return new $_mb_38(-1);
        } else {
          const _Some$2 = _bind$5;
          const _payload = _Some$2;
          return $_mb_238(new $_mb_41(_payload, _defer));
        }
      }
      return $_mb_238(new $_mb_40(_err, _defer));
    }
  }
}
function $_mb_240(_state) {
  if (_state.$tag === 0) {
    const _$42$cancellation_handler$47$176 = _state;
    const _err = _$42$cancellation_handler$47$176._0;
    if (_err.$tag === 2) {
      return new $_mb_43($_mb_45);
    } else {
      return new $_mb_42(_err);
    }
  } else {
    const _State_1 = _state;
    const _cont_param = _State_1._0;
    return new $_mb_43(new $_mb_46(_cont_param));
  }
}
function $_mb_241(f, _cont, _err_cont) {
  let _err;
  _L: {
    const _bind$3 = f((_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = $_mb_240(new $_mb_48(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$3 = _bind$4;
          _err$2 = _err$3._0;
          break _L$2;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err$2);
    }, (_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = $_mb_240(new $_mb_47(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$3 = _bind$4;
          _err$2 = _err$3._0;
          break _L$2;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err$2);
    });
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      const _err$2 = _bind$3;
      _err = _err$2._0;
      break _L;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_240(new $_mb_48(_payload));
    } else {
      return new $_mb_43(undefined);
    }
  }
  return $_mb_240(new $_mb_47(_err));
}
function $_mb_242() {
  const _p = $_mb_124.all_coros;
  if (!(_p.size === 0)) {
    $_mb_230();
    if ($_mb_229()) {
      $_mb_49(0, $_mb_242);
      return;
    } else {
      return;
    }
  } else {
    return;
  }
}
function $_mb_243(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$defer_try$47$94 = _state$2;
        const _defer = _$42$defer_try$47$94._1;
        const _err = _$42$defer_try$47$94._0;
        _defer();
        return new $_mb_52(_err);
      }
      case 1: {
        const _State_1 = _state$2;
        const _defer$2 = _State_1._2;
        const waiter = _State_1._1;
        const _bind$3 = waiter.err;
        let _defer_result;
        if (_bind$3 === undefined) {
          _defer_result = $_mb_202(waiter.ret);
        } else {
          const _Some = _bind$3;
          const _err$2 = _Some;
          _tmp$2 = new $_mb_54(_err$2, _defer$2);
          continue _L;
        }
        _defer$2();
        return new $_mb_53(new $_mb_46(_defer_result));
      }
      default: {
        const _$42$defer_try$47$95 = _state$2;
        const _defer$3 = _$42$defer_try$47$95._2;
        const controller = _$42$defer_try$47$95._1;
        const _err$2 = _$42$defer_try$47$95._0;
        $_mb_50(controller);
        _tmp$2 = new $_mb_54(_err$2, _defer$3);
        continue _L;
      }
    }
  }
}
function $_mb_244(promise, abort_controller, _cont, _err_cont) {
  const waiter = new $_mb_57($_mb_228(), $_mb_45, undefined);
  const resolve = (value) => {
    waiter.ret = new $_mb_46(value);
    const _bind$3 = waiter.coro;
    if (_bind$3 === undefined) {
      return;
    } else {
      const _Some = _bind$3;
      const _coro = _Some;
      $_mb_231(_coro);
      $_mb_242();
      return;
    }
  };
  const reject = (err) => {
    waiter.err = new $_mb_30(err);
    const _bind$3 = waiter.coro;
    if (_bind$3 === undefined) {
      return;
    } else {
      const _Some = _bind$3;
      const _coro = _Some;
      $_mb_231(_coro);
      $_mb_242();
      return;
    }
  };
  $_mb_51(promise, resolve, reject);
  const _defer = () => {
    waiter.coro = undefined;
  };
  if (abort_controller.$tag === 1) {
    const _Some = abort_controller;
    const _controller = _Some._0;
    let _err;
    _L: {
      const _bind$3 = $_mb_235((_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = $_mb_243(new $_mb_55(_cont_param, waiter, _defer));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some$2 = _tmp$3;
            const _payload = _Some$2._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = $_mb_243(new $_mb_56(_cont_param, _controller, _defer));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some$2 = _tmp$3;
            const _payload = _Some$2._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _bind$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _bind$4 = _ok._0;
      } else {
        const _err$2 = _bind$3;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$4 === -1) {
        return new $_mb_53($_mb_45);
      } else {
        const _Some$2 = _bind$4;
        const _payload = _Some$2;
        return $_mb_243(new $_mb_55(_payload, waiter, _defer));
      }
    }
    return $_mb_243(new $_mb_56(_err, _controller, _defer));
  } else {
    let _err;
    _L: {
      const _bind$3 = $_mb_239((_cont$2, _err_cont$2) => $_mb_235(_cont$2, _err_cont$2), (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = $_mb_243(new $_mb_55(_cont_param, waiter, _defer));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some = _tmp$3;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = $_mb_243(new $_mb_54(_cont_param, _defer));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some = _tmp$3;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _bind$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _bind$4 = _ok._0;
      } else {
        const _err$2 = _bind$3;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$4 === -1) {
        return new $_mb_53($_mb_45);
      } else {
        const _Some = _bind$4;
        const _payload = _Some;
        return $_mb_243(new $_mb_55(_payload, waiter, _defer));
      }
    }
    return $_mb_243(new $_mb_54(_err, _defer));
  }
}
function $_mb_245(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$defer_try$47$148 = _state$2;
        const _defer = _$42$defer_try$47$148._1;
        const _err = _$42$defer_try$47$148._0;
        _defer();
        return new $_mb_37(_err);
      }
      case 1: {
        const _State_1 = _state$2;
        const _defer$2 = _State_1._1;
        const _cont_param = _State_1._0;
        _defer$2();
        return new $_mb_38(_cont_param);
      }
      case 2: {
        const _$42$try$47$153 = _state$2;
        const _defer$3 = _$42$try$47$153._2;
        const reject = _$42$try$47$153._1;
        const _try_err = _$42$try$47$153._0;
        if (_try_err.$tag === 2) {
          _tmp$2 = new $_mb_63(_try_err, _defer$3);
          continue _L;
        } else {
          _tmp$2 = new $_mb_64(reject($_mb_107(_try_err)), _defer$3);
          continue _L;
        }
      }
      default: {
        const _State_3 = _state$2;
        const _defer$4 = _State_3._3;
        const reject$2 = _State_3._2;
        const resolve = _State_3._1;
        const _cont_param$2 = _State_3._0;
        if (_cont_param$2.$tag === 0) {
          _tmp$2 = new $_mb_64(reject$2($_mb_61()), _defer$4);
          continue _L;
        } else {
          const _Some = _cont_param$2;
          const _ret = _Some._0;
          _tmp$2 = new $_mb_64(resolve(_ret), _defer$4);
          continue _L;
        }
      }
    }
  }
}
function $_mb_246(f, abort_signal) {
  const promise = $_mb_62((resolve, reject) => {
    $_mb_237((_cont, _err_cont) => {
      const coro = $_mb_228();
      const abort_handler = () => {
        $_mb_232(coro);
      };
      if (abort_signal.$tag === 1) {
        const _Some = abort_signal;
        const _signal = _Some._0;
        $_mb_59(_signal, abort_handler);
      }
      const _defer = () => {
        if (abort_signal.$tag === 1) {
          const _Some = abort_signal;
          const _signal = _Some._0;
          $_mb_60(_signal, abort_handler);
          return;
        } else {
          return;
        }
      };
      if (abort_signal.$tag === 1) {
        const _Some = abort_signal;
        const _signal = _Some._0;
        if ($_mb_58(_signal)) {
          $_mb_232(coro);
        }
      }
      let _err;
      _L: {
        const _bind$3 = $_mb_241(f, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = $_mb_245(new $_mb_66(_cont_param, resolve, reject, _defer));
            let _bind$5;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _bind$5 = _ok._0;
            } else {
              const _err$3 = _bind$4;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$5 === -1) {
              return;
            } else {
              const _Some = _bind$5;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = $_mb_245(new $_mb_65(_cont_param, reject, _defer));
            let _bind$5;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _bind$5 = _ok._0;
            } else {
              const _err$3 = _bind$4;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$5 === -1) {
              return;
            } else {
              const _Some = _bind$5;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _bind$4 = _ok._0;
        } else {
          const _err$2 = _bind$3;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$4 === undefined) {
          return new $_mb_38(-1);
        } else {
          const _Some = _bind$4;
          const _payload = _Some;
          return $_mb_245(new $_mb_66(_payload, resolve, reject, _defer));
        }
      }
      return $_mb_245(new $_mb_65(_err, reject, _defer));
    }, "src/js_async/js_async.mbt:215:13-239:7@moonbitlang/async");
  });
  $_mb_242();
  return promise;
}
function $_mb_158(self, logger) {
  const _JsError = self;
  const _value = _JsError._0;
  logger.method_table.method_4(logger.self, { self: $_mb_67(_value), method_table: $_mb_95 });
}
function $_mb_247(self) {
  return self;
}
function $_mb_161(self, logger) {
  logger.method_table.method_0(logger.self, $_mb_68(self));
}
function $_mb_248(self, key) {
  return $_mb_70(self, key);
}
function $_mb_249(self, index) {
  return $_mb_70(self, index);
}
function $_mb_250(self, key, value) {
  $_mb_71(self, key, value);
}
function $_mb_251(self, key, value) {
  $_mb_71(self, key, value);
}
function $_mb_252(self, args) {
  return $_mb_72(self, args);
}
function $_mb_253(self, key, args) {
  return $_mb_73(self, key, args);
}
function $_mb_254(self, args) {
  return $_mb_74(self, args);
}
function $_mb_255(op, map_ok) {
  const res = new $_mb_78(new $_mb_80($_mb_77()));
  $_mb_76(op, (v) => {
    res.val = new $_mb_80(v);
  }, (e) => {
    res.val = new $_mb_79(new $_mb_29(e));
  });
  const _bind$3 = res.val;
  if (_bind$3.$tag === 1) {
    const _Ok = _bind$3;
    const _v = _Ok._0;
    return new $_mb_82(map_ok(_v));
  } else {
    const _Err = _bind$3;
    const _e = _Err._0;
    return new $_mb_81(_e);
  }
}
function $_mb_256(op, map_ok$46$opt) {
  let map_ok;
  if (map_ok$46$opt === undefined) {
    map_ok = $_mb_247;
  } else {
    const _Some = map_ok$46$opt;
    map_ok = _Some;
  }
  return $_mb_255(op, map_ok);
}
function $_mb_257(self, key, value) {
  $_mb_71(self, key, value);
}
function $_mb_258(self) {
  const _Error_ = self;
  const _inner = _Error_._0;
  const cause = $_mb_85(_inner);
  return !$_mb_84(cause) ? new $_mb_46(cause) : $_mb_45;
}
function $_mb_159(self, logger) {
  logger.method_table.method_0(logger.self, "@js.Error: ");
  const _Error_ = self;
  const _inner = _Error_._0;
  $_mb_160(logger, _inner);
  const _bind$3 = $_mb_258(self);
  if (_bind$3.$tag === 1) {
    const _Some = _bind$3;
    const _cause_inner = _Some._0;
    logger.method_table.method_0(logger.self, "\n  caused by:\n");
    $_mb_160(logger, _cause_inner);
    return;
  } else {
    return;
  }
}
function $_mb_259(target, key) {
  return $_mb_248(target, key);
}
function $_mb_260(target, name, args) {
  return $_mb_253(target, name, args);
}
function $_mb_261(target, name, args) {
  $_mb_260(target, name, args);
}
function $_mb_262(name) {
  return $_mb_259($_mb_125, name);
}
function $_mb_263() {
  return $_mb_262("undefined");
}
function $_mb_264(name, args) {
  return $_mb_254($_mb_262(name), args);
}
function $_mb_265(op) {
  return $_mb_256(op, undefined);
}
function $_mb_266(work) {
  return $_mb_246(work, $_mb_87);
}
function $_mb_267(op, _cont, _err_cont) {
  const _tmp$2 = $_mb_262("Promise");
  const _bind$3 = $_mb_265(op);
  let _tmp$3;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$3 = _ok._0;
  } else {
    return _bind$3;
  }
  const pending = $_mb_260(_tmp$2, "resolve", [_tmp$3]);
  return $_mb_244(pending, $_mb_90, _cont, _err_cont);
}
function $_mb_268(_tmp$2, _tmp$3) {
  return readFileSync$1662(_tmp$2, _tmp$3);
}
function $_mb_269(_tmp$2) {
  return dirname$1664(_tmp$2);
}
function $_mb_270(_tmp$2) {
  return createContext$1666(_tmp$2);
}
function $_mb_271(_tmp$2, _tmp$3) {
  return runInContext$1669(_tmp$2, _tmp$3);
}
function $_mb_272(_tmp$2, _tmp$3) {
  return test$1672(_tmp$2, _tmp$3);
}
function $_mb_273(_tmp$2, _tmp$3) {
  return test$1672(_tmp$2, _tmp$3);
}
function $_mb_274(_tmp$2, _tmp$3) {
  return deepStrictEqual$1677(_tmp$2, _tmp$3);
}
function $_mb_275(_tmp$2) {
  return createRequire$1679(_tmp$2);
}
function $_mb_276(item, path) {
  let node = item;
  const _it = $_mb_196(path, $_mb_120);
  while (true) {
    const _bind$3 = $_mb_162(_it);
    if (_bind$3 === undefined) {
      break;
    } else {
      const _Some = _bind$3;
      const _key = _Some;
      node = $_mb_259(node, $_mb_165(_key));
      continue;
    }
  }
  return node;
}
function $_mb_277(path) {
  const load = $_mb_275($_mb_249($_mb_276($_mb_262("process"), "argv"), 1));
  return $_mb_252(load, [path]);
}
function $_mb_278(file) {
  const root = $_mb_269($_mb_249($_mb_276($_mb_262("process"), "argv"), 1));
  return $_mb_268(`${root}/${file}`, "utf8");
}
function $_mb_279(item) {
  return item;
}
function $_mb_280(item) {
  return item;
}
function $_mb_281(item) {
  return item;
}
function $_mb_282(item) {
  return item;
}
function $_mb_283(s) {
  return $_mb_260($_mb_262("JSON"), "parse", [$_mb_280(s)]);
}
function $_mb_284(actual, expected) {
  $_mb_274($_mb_280(actual), $_mb_280(expected));
}
function $_mb_285(actual, expected) {
  $_mb_274($_mb_279(actual), $_mb_279(expected));
}
function $_mb_286(actual, expected) {
  $_mb_274($_mb_281(actual), $_mb_281(expected));
}
function $_mb_287(actual, expected) {
  $_mb_274($_mb_282(actual), $_mb_280(expected));
}
function $_mb_288(actual, expected) {
  $_mb_274($_mb_282(actual), $_mb_281(expected));
}
function $_mb_289(item) {
  return item;
}
function $_mb_290(item) {
  return item;
}
function $_mb_291(fields) {
  const result = $_mb_75();
  const _bind$3 = fields.len;
  const _bind$4 = fields.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const _foreach_element = _bind$4[_];
      const _key = _foreach_element._0;
      const _value = _foreach_element._1;
      $_mb_257(result, _key, _value);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function $_mb_292(name) {
  let folder;
  switch (name) {
    case "reload": {
      folder = "html";
      break;
    }
    case "copy": {
      folder = "html";
      break;
    }
    default: {
      folder = "wiki";
    }
  }
  const source = $_mb_278(`../${folder}/${name}.generated.mbt`);
  const lines = new _M0TPB5ArrayGsE([], 0);
  const _it = $_mb_196(source, $_mb_126);
  while (true) {
    const _bind$3 = $_mb_162(_it);
    if (_bind$3 === undefined) {
      break;
    } else {
      const _Some = _bind$3;
      const _line = _Some;
      const _bind$4 = $_mb_182(_line, $_mb_127);
      if (_bind$4 === undefined) {
      } else {
        const _Some$2 = _bind$4;
        const _fragment = _Some$2;
        $_mb_187(lines, $_mb_165(_fragment));
      }
      continue;
    }
  }
  if (lines.len > 1) {
    const script = $_mb_205(lines, $_mb_128);
    $_mb_286($_mb_192($_mb_198(script), $_mb_129), false);
    return script;
  } else {
    return $panic(`Missing script ${name}`);
  }
}
function $_mb_293(markup) {
  const jsdom = $_mb_277("../ui/rabbita-book/node_modules/jsdom");
  const dom = $_mb_254($_mb_276(jsdom, "JSDOM"), [$_mb_289(markup), $_mb_291(new $_mb_92([{ _0: "url", _1: $_mb_289("https://example.test/") }], 1))]);
  const win = $_mb_276(dom, "window");
  $_mb_250(win, "matchMedia", (_query) => $_mb_291(new $_mb_92([{ _0: "matches", _1: $_mb_290(true) }], 1)));
  return $_mb_270($_mb_291(new $_mb_92([{ _0: "window", _1: win }, { _0: "document", _1: $_mb_276(win, "document") }, { _0: "URL", _1: $_mb_276(win, "URL") }, { _0: "setTimeout", _1: $_mb_262("setTimeout") }, { _0: "clearTimeout", _1: $_mb_262("clearTimeout") }], 5)));
}
function $_mb_294(ctx, name) {
  $_mb_271($_mb_292(name), ctx);
}
function $_mb_295(ctx, selector) {
  return $_mb_260($_mb_276(ctx, "document"), "querySelector", [$_mb_289(selector)]);
}
function $_mb_296(ctx) {
  $_mb_261($_mb_262("Object"), "defineProperty", [$_mb_276(ctx, "document"), $_mb_289("currentScript"), $_mb_291(new $_mb_92([{ _0: "value", _1: $_mb_295(ctx, "script") }], 1))]);
}
function $_mb_297(_state) {
  const _State_0 = _state;
  const ctx = _State_0._1;
  $_mb_287($_mb_276($_mb_295(ctx, "#editor"), "value"), "Body");
  $_mb_287($_mb_276($_mb_295(ctx, "strong"), "textContent"), "Git <test>");
  const search = $_mb_295(ctx, "#search");
  $_mb_250(search, "value", "missing");
  const event = $_mb_254($_mb_276(ctx, "window.Event"), [$_mb_289("input")]);
  $_mb_261(search, "dispatchEvent", [event]);
  $_mb_286($_mb_83($_mb_295(ctx, "strong")), true);
  return new $_mb_53(new $_mb_46($_mb_263()));
}
(() => {
  $_mb_272("welcome reveals content with reduced motion", () => {
    const ctx = $_mb_293("<p class='reveal'>Ready</p>");
    $_mb_294(ctx, "welcome");
    $_mb_287($_mb_276($_mb_295(ctx, "p"), "className"), "reveal is-visible");
  });
  $_mb_272("reader controls update URL, content, and quiz answers", () => {
    const ctx = $_mb_293("<body data-page='reader'><button data-reader-choice='apply'></button><p data-reader-panel='learn'></p><p data-reader-panel='apply'></p><button class='quiz-toggle'></button><p class='quiz-answer' hidden>Answer</p>");
    $_mb_294(ctx, "marketing");
    const apply_panel = $_mb_295(ctx, "[data-reader-panel=apply]");
    $_mb_288($_mb_276(apply_panel, "hidden"), true);
    $_mb_261($_mb_295(ctx, "button"), "click", []);
    $_mb_288($_mb_276(apply_panel, "hidden"), false);
    $_mb_287($_mb_276(ctx, "window.location.search"), "?view=apply");
    $_mb_261($_mb_295(ctx, ".quiz-toggle"), "click", []);
    $_mb_288($_mb_276($_mb_295(ctx, ".quiz-answer"), "hidden"), false);
  });
  $_mb_272("copy fallback restores localized labels and removes temporary textarea", () => {
    const ctx = $_mb_293("<div><code>東京</code><button class='code-copy'>复制</button></div><script data-copy='复制' data-copied='已复制' data-failed='失败'></script>");
    $_mb_296(ctx);
    const reset = new $_mb_93($_mb_263());
    $_mb_250($_mb_276(ctx, "window"), "setTimeout", (fn_value, delay) => {
      $_mb_285(delay, 1600);
      reset.val = fn_value;
    });
    $_mb_250($_mb_276(ctx, "document"), "execCommand", (command) => {
      $_mb_284(command, "copy");
      $_mb_287($_mb_276($_mb_295(ctx, "textarea"), "value"), "東京");
      return true;
    });
    $_mb_294(ctx, "copy");
    const button = $_mb_295(ctx, "button");
    $_mb_261(button, "click", []);
    $_mb_287($_mb_276(button, "textContent"), "已复制");
    $_mb_286($_mb_83($_mb_295(ctx, "textarea")), true);
    $_mb_261(reset.val, "call", []);
    $_mb_287($_mb_276(button, "dataset.label"), "复制");
  });
  $_mb_272("reload listens to the configured endpoint and closes on unload", () => {
    const ctx = $_mb_293("<script data-reload='/events'></script>");
    $_mb_296(ctx);
    const stream = $_mb_291(new $_mb_92([], 0));
    const fired = new _M0TPB8MutLocalGiE(0);
    const closed = new _M0TPB8MutLocalGbE(false);
    $_mb_250(stream, "addEventListener", (kind, listener) => {
      $_mb_251(stream, kind, listener);
    });
    $_mb_250(stream, "close", () => {
      closed.val = true;
    });
    const factory = $_mb_264("Proxy", [$_mb_262("Array"), $_mb_291(new $_mb_92([{ _0: "construct", _1: $_mb_289((_discard_, args) => {
      $_mb_287($_mb_276(args, "0"), "/events");
      return stream;
    }) }], 1))]);
    $_mb_251(ctx, "EventSource", factory);
    $_mb_251($_mb_276(ctx, "window"), "EventSource", factory);
    $_mb_251(ctx, "location", $_mb_291(new $_mb_92([{ _0: "reload", _1: $_mb_289(() => {
      fired.val = fired.val + 1 | 0;
    }) }], 1)));
    $_mb_294(ctx, "reload");
    $_mb_261(stream, "reload", []);
    $_mb_285(fired.val, 1);
    const event = $_mb_254($_mb_276(ctx, "window.Event"), [$_mb_289("beforeunload")]);
    $_mb_261($_mb_276(ctx, "window"), "dispatchEvent", [event]);
    $_mb_286(closed.val, true);
  });
  $_mb_272("entry redirects to the generated site", () => {
    const path = new _M0TPB8MutLocalGsE("");
    const ctx = $_mb_270($_mb_291(new $_mb_92([{ _0: "location", _1: $_mb_291(new $_mb_92([{ _0: "replace", _1: $_mb_289((target) => {
      path.val = target;
    }) }], 1)) }], 1)));
    $_mb_294(ctx, "redirect");
    $_mb_284(path.val, "./generated/index.html");
  });
  $_mb_273("skill hub loads and filters local fixture data without network access", () => $_mb_266((_cont, _err_cont) => {
    const markup = $_mb_142(8);
    let _bind_buf = ["skill-list", "search", "detail-name", "detail-path", "detail-category", "detail-origin", "detail-snapshots", "editor", "snapshots", "debug", "save-btn", "rollback-btn", "refresh-btn", "compare-btn"];
    let _bind_len = 14;
    const _bind$3 = _bind_len;
    const _bind$4 = _bind_buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const id = _bind$4[_];
        const _p = `<div id='${id}'></div>`;
        markup.val = `${markup.val}${_p}`;
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const ctx = $_mb_293(markup.val);
    $_mb_251(ctx, "EventSource", $_mb_264("Proxy", [$_mb_262("Array"), $_mb_291(new $_mb_92([{ _0: "construct", _1: $_mb_289(() => $_mb_276(ctx, "window")) }], 1))]));
    $_mb_250(ctx, "fetch", (path) => {
      let body;
      switch (path) {
        case "/api/state": {
          body = $_mb_283("{\"skills\":[{\"name\":\"Git <test>\",\"path\":\"skills/test\",\"content\":\"Body\"}]}");
          break;
        }
        case "/api/debug": {
          body = $_mb_291(new $_mb_92([], 0));
          break;
        }
        case "/api/snapshots?path=skills%2Ftest": {
          body = $_mb_283("[]");
          break;
        }
        default: {
          body = $panic(`Unexpected request ${path}`);
        }
      }
      return $_mb_260($_mb_262("Promise"), "resolve", [$_mb_291(new $_mb_92([{ _0: "json", _1: $_mb_289(() => body) }], 1))]);
    });
    $_mb_294(ctx, "skillhub");
    const _bind$5 = $_mb_267(() => $_mb_260($_mb_277("node:timers/promises"), "setImmediate", []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$6 = $_mb_297(new $_mb_94(_cont_param, ctx));
        let _tmp$3;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$3 = _ok._0;
        } else {
          const _err$2 = _bind$6;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$3;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$3 = _ok._0;
    } else {
      return _bind$5;
    }
    const _tmp$4 = _tmp$3;
    if (_tmp$4.$tag === 1) {
      const _Some = _tmp$4;
      const _payload = _Some._0;
      return $_mb_297(new $_mb_94(_payload, ctx));
    } else {
      return new $_mb_53($_mb_45);
    }
  }));
})();
