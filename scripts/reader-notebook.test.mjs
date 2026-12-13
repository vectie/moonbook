// Generated from ui/rabbita-book/browser/reader_notebook_tests by moon run build-browser.mbtx (ui/rabbita-book)
import { createRequire as createRequire$4000 } from "node:module";
import { dirname as dirname$3998 } from "node:path";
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
function $_mb_3(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $_mb_4(param0, param1, param2) {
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
function $_mb_5(param0) {
  this.val = param0;
}
var $_mb_6 = () => {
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
var $_mb_7 = (x, radix) => {
  return x.toString(radix);
};
function $_mb_8(param0, param1) {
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
var $_mb_9 = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var $_mb_10 = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var $_mb_11 = (c) => String.fromCharCode(c);
function $_mb_12(param0) {
  this.val = param0;
}
function $_mb_13(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $_mb_14(param0, param1, param2) {
  this.buf = param0;
  this.len = param1;
  this.head = param2;
}
function $_mb_15(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function $_mb_16(param0, param1, param2, param3, param4) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
}
function $_mb_17(param0, param1, param2, param3, param4) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
}
function $_mb_18(param0) {
  this.val = param0;
}
function $_mb_19() {}
$_mb_19.prototype.$tag = 0;
var $_mb_20 = new $_mb_19();
function $_mb_21(param0) {
  this._0 = param0;
}
$_mb_21.prototype.$tag = 1;
function $_mb_22() {}
$_mb_22.prototype.$tag = 2;
var $_mb_23 = new $_mb_22();
function $_mb_24() {}
$_mb_24.prototype.$tag = 3;
var $_mb_25 = new $_mb_24();
function $_mb_26(param0) {
  this._0 = param0;
}
$_mb_26.prototype.$tag = 4;
function $_mb_27(param0) {
  this._0 = param0;
}
$_mb_27.prototype.$tag = 0;
function $_mb_28(param0) {
  this._0 = param0;
}
$_mb_28.prototype.$tag = 1;
function $_mb_29() {}
$_mb_29.prototype.$tag = 2;
var $_mb_30 = new $_mb_29();
function $_mb_31(param0) {
  this._0 = param0;
}
$_mb_31.prototype.$tag = 1;
function $_mb_32(param0) {
  this._0 = param0;
}
$_mb_32.prototype.$tag = 0;
function $_mb_33(param0) {
  this._0 = param0;
}
$_mb_33.prototype.$tag = 0;
function $_mb_34(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_34.prototype.$tag = 0;
function $_mb_35(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_35.prototype.$tag = 1;
function $_mb_36(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_36.prototype.$tag = 2;
function $_mb_37(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_37.prototype.$tag = 3;
function $_mb_38(param0, param1, param2, param3, param4, param5, param6) {
  this.coro_id = param0;
  this.state = param1;
  this.shielded = param2;
  this.cancelled = param3;
  this.ready = param4;
  this.downstream = param5;
  this.loc = param6;
}
function $_mb_39(param0) {
  this._0 = param0;
}
$_mb_39.prototype.$tag = 0;
function $_mb_40(param0) {
  this._0 = param0;
}
$_mb_40.prototype.$tag = 1;
function $_mb_41(param0) {
  this._0 = param0;
}
$_mb_41.prototype.$tag = 0;
function $_mb_42(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_42.prototype.$tag = 1;
function $_mb_43(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_43.prototype.$tag = 2;
function $_mb_44(param0) {
  this._0 = param0;
}
$_mb_44.prototype.$tag = 0;
function $_mb_45(param0) {
  this._0 = param0;
}
$_mb_45.prototype.$tag = 1;
function $_mb_46() {}
$_mb_46.prototype.$tag = 0;
var $_mb_47 = new $_mb_46();
function $_mb_48(param0) {
  this._0 = param0;
}
$_mb_48.prototype.$tag = 1;
function $_mb_49(param0) {
  this._0 = param0;
}
$_mb_49.prototype.$tag = 0;
function $_mb_50(param0) {
  this._0 = param0;
}
$_mb_50.prototype.$tag = 1;
var $_mb_51 = (duration, f) => setTimeout(f, duration);
var $_mb_52 = (controller) => controller.abort();
var $_mb_53 = (p, resolve, reject) => p.then(resolve, reject);
function $_mb_54(param0) {
  this._0 = param0;
}
$_mb_54.prototype.$tag = 0;
function $_mb_55(param0) {
  this._0 = param0;
}
$_mb_55.prototype.$tag = 1;
function $_mb_56(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_56.prototype.$tag = 0;
function $_mb_57(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
$_mb_57.prototype.$tag = 1;
function $_mb_58(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
$_mb_58.prototype.$tag = 2;
function $_mb_59(param0, param1, param2) {
  this.coro = param0;
  this.ret = param1;
  this.err = param2;
}
var $_mb_60 = (signal) => signal.aborted;
var $_mb_61 = (signal, f) => signal.addEventListener('abort', f, { once: true });
var $_mb_62 = (signal, f) => signal.removeEventListener('abort', f);
var $_mb_63 = () => {
   const err = new Error()
   err.name = 'AbortError'
   return err
 };
var $_mb_64 = (f) => new Promise(f);
function $_mb_65(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_65.prototype.$tag = 0;
function $_mb_66(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_66.prototype.$tag = 1;
function $_mb_67(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
$_mb_67.prototype.$tag = 2;
function $_mb_68(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_68.prototype.$tag = 3;
var $_mb_69 = (v) => v.toString();
var $_mb_70 = (self) => self.toString();
var $_mb_71 = () => globalThis;
var $_mb_72 = (obj, key) => obj[key];
var $_mb_73 = (obj, key, value) => { obj[key] = value };
var $_mb_74 = (self, args) => self(...args);
var $_mb_75 = (self, key, args) => self[key](...args);
var $_mb_76 = (self, args) => new self(...args);
var $_mb_77 = () => new Object();
var $_mb_78 = () => null;
var $_mb_79 = (op, on_ok, on_error) => { try { on_ok(op()); } catch (e) { on_error(e); } };
var $_mb_80 = () => undefined;
function $_mb_81(param0) {
  this.val = param0;
}
function $_mb_82(param0) {
  this._0 = param0;
}
$_mb_82.prototype.$tag = 0;
function $_mb_83(param0) {
  this._0 = param0;
}
$_mb_83.prototype.$tag = 1;
function $_mb_84(param0) {
  this._0 = param0;
}
$_mb_84.prototype.$tag = 0;
function $_mb_85(param0) {
  this._0 = param0;
}
$_mb_85.prototype.$tag = 1;
var $_mb_86 = (n) => Object.is(n, null);
var $_mb_87 = (n) => Object.is(n, undefined);
var $_mb_88 = (n) => Object.is(typeof n, "number");
var $_mb_89 = (n) => Object.is(typeof n, "string");
var $_mb_90 = (self) => self.cause;
function $_mb_91() {}
$_mb_91.prototype.$tag = 0;
var $_mb_92 = new $_mb_91();
function $_mb_93(param0) {
  this._0 = param0;
}
$_mb_93.prototype.$tag = 1;
function $_mb_94() {}
$_mb_94.prototype.$tag = 0;
var $_mb_95 = new $_mb_94();
function $_mb_96(param0) {
  this._0 = param0;
}
$_mb_96.prototype.$tag = 1;
function _M0TPB8MutLocalGbE(param0) {
  this.val = param0;
}
function $_mb_97(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_97.prototype.$tag = 0;
function $_mb_98(param0) {
  this._0 = param0;
}
$_mb_98.prototype.$tag = 0;
function $_mb_99(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_99.prototype.$tag = 1;
function $_mb_100(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
$_mb_100.prototype.$tag = 2;
function $_mb_101(param0) {
  this.val = param0;
}
function $_mb_102(param0) {
  this._0 = param0;
}
$_mb_102.prototype.$tag = 0;
function $_mb_103(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_103.prototype.$tag = 1;
function $_mb_104(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_104.prototype.$tag = 2;
function $_mb_105(param0) {
  this._0 = param0;
}
$_mb_105.prototype.$tag = 0;
function $_mb_106(param0) {
  this._0 = param0;
}
$_mb_106.prototype.$tag = 0;
function $_mb_107(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
$_mb_107.prototype.$tag = 0;
function $_mb_108(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_108.prototype.$tag = 1;
function $_mb_109(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_109.prototype.$tag = 2;
function $_mb_110(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_110.prototype.$tag = 3;
function $_mb_111(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_111.prototype.$tag = 4;
function $_mb_112(param0) {
  this._0 = param0;
}
$_mb_112.prototype.$tag = 0;
function $_mb_113(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_113.prototype.$tag = 1;
function $_mb_114(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_114.prototype.$tag = 2;
function $_mb_115(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_115.prototype.$tag = 0;
function $_mb_116(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_116.prototype.$tag = 1;
function $_mb_117(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_117.prototype.$tag = 2;
function $_mb_118(param0) {
  this._0 = param0;
}
$_mb_118.prototype.$tag = 0;
function $_mb_119(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_119.prototype.$tag = 1;
function $_mb_120(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
$_mb_120.prototype.$tag = 2;
function $_mb_121(param0) {
  this._0 = param0;
}
$_mb_121.prototype.$tag = 0;
function $_mb_122(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
$_mb_122.prototype.$tag = 1;
function $_mb_123(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
$_mb_123.prototype.$tag = 2;
function $_mb_124(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_124.prototype.$tag = 0;
function $_mb_125(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_125.prototype.$tag = 1;
function $_mb_126(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_126.prototype.$tag = 2;
function $_mb_127(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
$_mb_127.prototype.$tag = 3;
function $_mb_128(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_128.prototype.$tag = 4;
function $_mb_129(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
$_mb_129.prototype.$tag = 0;
function $_mb_130(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_130.prototype.$tag = 1;
function $_mb_131(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
$_mb_131.prototype.$tag = 2;
function $_mb_132(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
$_mb_132.prototype.$tag = 3;
function $_mb_133(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
}
$_mb_133.prototype.$tag = 4;
function $_mb_134(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_134.prototype.$tag = 0;
function $_mb_135(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_135.prototype.$tag = 1;
function $_mb_136(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_136.prototype.$tag = 0;
function $_mb_137(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_137.prototype.$tag = 1;
function $_mb_138(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
$_mb_138.prototype.$tag = 0;
function $_mb_139(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_139.prototype.$tag = 0;
function $_mb_140(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_140.prototype.$tag = 0;
function $_mb_141(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_141.prototype.$tag = 1;
function $_mb_142(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_142.prototype.$tag = 0;
function $_mb_143(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_143.prototype.$tag = 1;
function $_mb_144(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_144.prototype.$tag = 2;
function $_mb_145(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_145.prototype.$tag = 3;
function $_mb_146(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_146.prototype.$tag = 0;
function $_mb_147(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
$_mb_147.prototype.$tag = 1;
function $_mb_148(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
$_mb_148.prototype.$tag = 2;
function $_mb_149(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
$_mb_149.prototype.$tag = 3;
function $_mb_150(param0) {
  this._0 = param0;
}
$_mb_150.prototype.$tag = 0;
function $_mb_151(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_151.prototype.$tag = 1;
function $_mb_152(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_152.prototype.$tag = 2;
function $_mb_153(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
$_mb_153.prototype.$tag = 3;
function $_mb_154(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_154.prototype.$tag = 4;
function $_mb_155(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
$_mb_155.prototype.$tag = 0;
function $_mb_156(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_156.prototype.$tag = 1;
function $_mb_157(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
$_mb_157.prototype.$tag = 0;
function $_mb_158(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
$_mb_158.prototype.$tag = 1;
function $_mb_159(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
$_mb_159.prototype.$tag = 2;
function $_mb_160(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
$_mb_160.prototype.$tag = 3;
function $_mb_161(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
$_mb_161.prototype.$tag = 4;
function $_mb_162(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_162.prototype.$tag = 0;
function $_mb_163(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
$_mb_163.prototype.$tag = 1;
function $_mb_164(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_164.prototype.$tag = 2;
function $_mb_165(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_165.prototype.$tag = 3;
function $_mb_166(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_166.prototype.$tag = 0;
function $_mb_167(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
$_mb_167.prototype.$tag = 1;
function $_mb_168(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_168.prototype.$tag = 2;
function $_mb_169(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
$_mb_169.prototype.$tag = 0;
function $_mb_170(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
$_mb_170.prototype.$tag = 1;
function $_mb_171(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
$_mb_171.prototype.$tag = 2;
function $_mb_172(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
$_mb_172.prototype.$tag = 0;
function $_mb_173(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_173.prototype.$tag = 1;
function $_mb_174(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_174.prototype.$tag = 0;
function $_mb_175(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
$_mb_175.prototype.$tag = 1;
function $_mb_176(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
$_mb_176.prototype.$tag = 0;
function $_mb_177(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_177.prototype.$tag = 1;
function $_mb_178(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_178.prototype.$tag = 0;
function $_mb_179(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_179.prototype.$tag = 0;
function $_mb_180(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_180.prototype.$tag = 1;
function $_mb_181(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
$_mb_181.prototype.$tag = 2;
function $_mb_182(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_182.prototype.$tag = 3;
function $_mb_183(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
$_mb_183.prototype.$tag = 4;
function $_mb_184(param0) {
  this._0 = param0;
}
$_mb_184.prototype.$tag = 0;
function $_mb_185(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_185.prototype.$tag = 1;
function $_mb_186(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
$_mb_186.prototype.$tag = 2;
function $_mb_187(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
$_mb_187.prototype.$tag = 3;
function $_mb_188(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
$_mb_188.prototype.$tag = 0;
function $_mb_189(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_189.prototype.$tag = 1;
function $_mb_190(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_190.prototype.$tag = 0;
function $_mb_191(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_191.prototype.$tag = 1;
function $_mb_192(param0) {
  this._0 = param0;
}
$_mb_192.prototype.$tag = 0;
function $_mb_193(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_193.prototype.$tag = 1;
function $_mb_194(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_194.prototype.$tag = 2;
function $_mb_195(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_195.prototype.$tag = 0;
function $_mb_196(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
$_mb_196.prototype.$tag = 0;
function $_mb_197(param0) {
  this._0 = param0;
}
$_mb_197.prototype.$tag = 0;
function $_mb_198(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_198.prototype.$tag = 1;
function $_mb_199(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
$_mb_199.prototype.$tag = 2;
function $_mb_200(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
$_mb_200.prototype.$tag = 3;
function $_mb_201(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
$_mb_201.prototype.$tag = 4;
function $_mb_202(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_202.prototype.$tag = 5;
function $_mb_203(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_203.prototype.$tag = 0;
function $_mb_204(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_204.prototype.$tag = 1;
function $_mb_205(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_205.prototype.$tag = 0;
function $_mb_206(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_206.prototype.$tag = 0;
function $_mb_207(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
$_mb_207.prototype.$tag = 1;
function $_mb_208(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
$_mb_208.prototype.$tag = 2;
function $_mb_209(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
$_mb_209.prototype.$tag = 0;
function $_mb_210(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_210.prototype.$tag = 1;
function $_mb_211(param0) {
  this._0 = param0;
}
$_mb_211.prototype.$tag = 0;
function $_mb_212(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_212.prototype.$tag = 1;
function $_mb_213(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
$_mb_213.prototype.$tag = 2;
function $_mb_214(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_214.prototype.$tag = 0;
function $_mb_215(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
$_mb_215.prototype.$tag = 0;
function $_mb_216(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_216.prototype.$tag = 1;
function $_mb_217(param0) {
  this._0 = param0;
}
$_mb_217.prototype.$tag = 0;
function $_mb_218(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_218.prototype.$tag = 1;
function $_mb_219(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_219.prototype.$tag = 2;
function $_mb_220(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
$_mb_220.prototype.$tag = 3;
function $_mb_221(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
$_mb_221.prototype.$tag = 4;
function $_mb_222(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_222.prototype.$tag = 0;
function $_mb_223(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_223.prototype.$tag = 0;
function $_mb_224(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
$_mb_224.prototype.$tag = 1;
function $_mb_225(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_225.prototype.$tag = 0;
function $_mb_226(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_226.prototype.$tag = 1;
function $_mb_227(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_227.prototype.$tag = 2;
function $_mb_228(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_228.prototype.$tag = 3;
function $_mb_229(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
$_mb_229.prototype.$tag = 0;
function $_mb_230(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
$_mb_230.prototype.$tag = 1;
function $_mb_231(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
$_mb_231.prototype.$tag = 2;
function $_mb_232(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
$_mb_232.prototype.$tag = 3;
function $_mb_233(param0) {
  this._0 = param0;
}
$_mb_233.prototype.$tag = 0;
function $_mb_234(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_234.prototype.$tag = 1;
function $_mb_235(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_235.prototype.$tag = 2;
function $_mb_236(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
$_mb_236.prototype.$tag = 3;
function $_mb_237(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
}
$_mb_237.prototype.$tag = 4;
function $_mb_238(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_238.prototype.$tag = 0;
function $_mb_239(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_239.prototype.$tag = 1;
function $_mb_240(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_240.prototype.$tag = 2;
function $_mb_241(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
$_mb_241.prototype.$tag = 0;
function $_mb_242(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_242.prototype.$tag = 1;
function $_mb_243(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
$_mb_243.prototype.$tag = 0;
function $_mb_244(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
$_mb_244.prototype.$tag = 1;
function $_mb_245(param0) {
  this._0 = param0;
}
$_mb_245.prototype.$tag = 0;
function $_mb_246(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_246.prototype.$tag = 1;
function $_mb_247(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
$_mb_247.prototype.$tag = 2;
function $_mb_248(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
}
$_mb_248.prototype.$tag = 3;
function $_mb_249(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
$_mb_249.prototype.$tag = 0;
function $_mb_250(param0, param1, param2, param3, param4) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
}
$_mb_250.prototype.$tag = 1;
var $_mb_251 = { method_0: $_mb_252, method_1: $_mb_253 };
var $_mb_254 = { method_0: $_mb_255, method_1: $_mb_256, method_2: $_mb_257, method_3: $_mb_258, method_4: $_mb_259, method_5: $_mb_260 };
function $_mb_261(_e) {
  return $_mb_262[_e.$tag]._0;
}
function $_mb_263(_e) {
  const _f = $_mb_262[_e.$tag]._1;
  return _f(_e);
}
var $_mb_264 = { _0: "", _1: $_mb_265 };
var $_mb_266 = { _0: "", _1: $_mb_267 };
var $_mb_268 = { _0: "moonbitlang/core/builtin.Cancelled.Cancelled", _1: $_mb_261 };
var $_mb_262 = [$_mb_264, $_mb_266, $_mb_268];
var $_mb_269 = 0;
var $_mb_270 = 0;
var $_mb_271 = 0;
var $_mb_272 = 0;
var $_mb_273 = 0;
var $_mb_274 = 0;
var $_mb_275 = 0;
var $_mb_276 = new $_mb_0(".", 0, 1);
var $_mb_277 = $_mb_71();
var $_mb_278 = $_mb_279("node:assert/strict");
var _M0FPB4seed = $_mb_6();
const _bind = [];
const _tmp = $_mb_280(new $_mb_2(_bind, 0, 0), undefined);
const _bind$2 = [];
var $_mb_281 = new $_mb_1(0, undefined, _tmp, $_mb_282(new $_mb_2(_bind$2, 0, 0), undefined));
var $_mb_283 = $_mb_281;
var $_mb_284 = 1;
var $_mb_285 = $_mb_286($_mb_287($_mb_288($_mb_289($_mb_290("process"), "argv"), $_mb_291(2)), $_mb_292("--source")));
var $_mb_293 = $_mb_294($_mb_279("node:fs"), "readFileSync");
var $_mb_295 = $_mb_296($_mb_285) ? $_mb_292("") : $_mb_297($_mb_293, [$_mb_288($_mb_289($_mb_290("process"), "argv"), $_mb_291(2)), $_mb_292("utf8")]);
var $_mb_298 = $_mb_299();
var $_mb_300 = $_mb_296($_mb_285) ? $_mb_301($_mb_292("notebook.generated.mbt")) : $_mb_288($_mb_302($_mb_295, "match", [$_mb_303("RegExp", [$_mb_292("<script id=\"notebook-script\">([\\s\\S]*?)<\\/script>"), $_mb_292("")])]), $_mb_291(1));
var $_mb_304 = $_mb_279("node:vm");
var $_mb_305 = $_mb_296($_mb_285) ? $_mb_306(new $_mb_3([{ _0: "title", _1: $_mb_292("Aurora") }, { _0: "pages", _1: $_mb_307([$_mb_306(new $_mb_3([{ _0: "title", _1: $_mb_292("Introduction") }, { _0: "path", _1: $_mb_292("intro.md") }, { _0: "href", _1: $_mb_292("../intro.html") }], 3)), $_mb_306(new $_mb_3([{ _0: "title", _1: $_mb_292("Nested chapter") }, { _0: "path", _1: $_mb_292("nested/README.md") }, { _0: "href", _1: $_mb_292("../nested/index.html") }], 3))]) }], 2)) : $_mb_302($_mb_290("JSON"), "parse", [$_mb_288($_mb_302($_mb_295, "match", [$_mb_303("RegExp", [$_mb_292("<script id=\"notebook-data\" type=\"application\\/json\">([\\s\\S]*?)<\\/script>"), $_mb_292("")])]), $_mb_291(1))]);
const _p = $_mb_308();
var $_mb_309 = _p;
var $_mb_310 = $_mb_292("moonbook.reader-progress.v1:https://example.test/library/aurora/");
var $_mb_311 = $_mb_292((arg_0, arg_1, arg_2) => {
  const read = $_mb_312(arg_0, () => $_mb_307([$_mb_292("intro.md")]));
  const last = $_mb_312(arg_1, () => $_mb_292("intro.md"));
  const title = $_mb_312(arg_2, () => $_mb_292("Aurora"));
  return $_mb_302($_mb_290("JSON"), "stringify", [$_mb_306(new $_mb_3([{ _0: "format", _1: $_mb_292("moonbook.reader-progress-archive") }, { _0: "version", _1: $_mb_291(1) }, { _0: "title", _1: title }, { _0: "read", _1: read }, { _0: "last", _1: last }], 5))]);
});
var $_mb_313 = $_mb_292((app) => $_mb_302($_mb_302($_mb_289(app, "ids"), "get", [$_mb_292("notebook-read-toggle")]), "click", []));
var $_mb_314 = $_mb_292((app) => $_mb_302($_mb_302($_mb_289(app, "ids"), "get", [$_mb_292("notebook-next-unread")]), "click", []));
var $_mb_315 = $_mb_292((app) => $_mb_289($_mb_302($_mb_289(app, "ids"), "get", [$_mb_292("notebook-progress-status")]), "textContent"));
var $_mb_316 = $_mb_292((notes, arg_1) => {
  const title = $_mb_312(arg_1, () => $_mb_292("A source book"));
  return $_mb_302($_mb_290("JSON"), "stringify", [$_mb_306(new $_mb_3([{ _0: "format", _1: $_mb_292("moonbook.reader-notebook-archive") }, { _0: "version", _1: $_mb_291(1) }, { _0: "title", _1: title }, { _0: "notes", _1: notes }], 4))]);
});
var $_mb_317 = $_mb_292((app) => $_mb_289($_mb_302($_mb_289(app, "ids"), "get", [$_mb_292("notebook-status")]), "textContent"));
var $_mb_318 = $_mb_292((app) => $_mb_307($_mb_319([$_mb_320($_mb_302($_mb_290("Array"), "from", [$_mb_302($_mb_289(app, "store"), "entries", [])]))])));
var $_mb_321 = $_mb_292((app, name) => $_mb_302($_mb_289(app, "ids"), "get", [$_mb_322($_mb_292("notebook-recovery-"), name)]));
var $_mb_323 = $_mb_292("moonbook.reader-notebook.v1:https://example.test/library/aurora/");
var $_mb_324 = $_mb_292((app) => $_mb_289($_mb_302($_mb_289(app, "ids"), "get", [$_mb_292("notebook-selected-message")]), "textContent"));
var $_mb_325 = $_mb_292((app) => $_mb_289($_mb_302($_mb_289(app, "ids"), "get", [$_mb_292("notebook-matches")]), "children"));
var $_mb_326 = $_mb_292((app) => $_mb_303("Map", [$_mb_289($_mb_302($_mb_290("JSON"), "parse", [$_mb_302($_mb_289(app, "store"), "get", [$_mb_292("moonbook.reader-notebook.v1:https://example.test/library/aurora/")])]), "notes")]));
var $_mb_327 = $_mb_292((app) => $_mb_289($_mb_302($_mb_289(app, "ids"), "get", [$_mb_292("notebook-archive-items")]), "children"));
var $_mb_328 = $_mb_292("moonbook.reader-progress.v1:https://example.test/library/aurora/");
var $_mb_329 = $_mb_294($_mb_279("node:fs"), "writeFileSync");
var $_mb_330 = $_mb_292((app) => $_mb_302($_mb_302($_mb_289(app, "ids"), "get", [$_mb_292("notebook-archive-none")]), "click", []));
var $_mb_331 = $_mb_292((app) => $_mb_302($_mb_290("JSON"), "parse", [$_mb_302($_mb_289(app, "store"), "get", [$_mb_328])]));
var $_mb_332 = $_mb_279("node:test");
function $_mb_333(self, start, end) {
  return new $_mb_0(self.str, self.start + start | 0, self.start + end | 0);
}
function $_mb_334(acc, input) {
  const _p$2 = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p$2 << 17 | (_p$2 >>> 15 | 0), 668265263) | 0;
}
function $_mb_335(self, input) {
  self.acc = $_mb_334(self.acc, input);
}
function $_mb_336(self, value) {
  self.acc = (self.acc >>> 0) + (4 >>> 0) | 0;
  $_mb_335(self, value);
}
function $_mb_337(self, start, end) {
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
  return new $_mb_4(self, lo, hi$2);
}
function $_mb_338(dst, dst_offset, src, src_offset, len) {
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
function $_mb_339(dst, dst_offset, src, src_offset, len) {
  $_mb_338(dst, dst_offset, src, src_offset, len);
}
function $_mb_340(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  $_mb_339(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function $_mb_341(self, obj) {
  $_mb_342(obj, { self: self, method_table: $_mb_254 });
}
function $_mb_343(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp$2;
  if (allocate_len >= 0) {
    let _tmp$3;
    if (len >= 0) {
      let _tmp$4;
      const _p$2 = src.length;
      if (src_offset >= 0 && src_offset <= (_p$2 - len | 0)) {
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
    return $_mb_340(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = $_mb_344(8);
    const _p$2 = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    $_mb_341(_string_builder, allocate_len);
    const _p$3 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    $_mb_341(_string_builder, src_offset);
    const _p$4 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    $_mb_341(_string_builder, dst_offset);
    const _p$5 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    $_mb_341(_string_builder, len);
    const _p$6 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    $_mb_341(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function $_mb_344(capacity) {
  return capacity >= 0 ? new $_mb_5("") : $panic("capacity must be non-negative");
}
function $_mb_258(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function $_mb_255(self, str) {
  self.val = `${self.val}${str}`;
}
function $_mb_345(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function $_mb_346(self, value) {
  $_mb_336(self, value);
}
function $_mb_347(self, value) {
  $_mb_348(value, self);
}
function $_mb_349(self, value) {
  $_mb_350(value, self);
}
function $_mb_351(seed) {
  return new _M0TPB6Hasher((seed >>> 0) + (374761393 >>> 0) | 0);
}
function $_mb_352(seed$46$opt) {
  let seed;
  if (seed$46$opt === undefined) {
    seed = _M0FPB4seed;
  } else {
    const _Some = seed$46$opt;
    seed = _Some;
  }
  return $_mb_351(seed);
}
function $_mb_353(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function $_mb_354(acc) {
  return $_mb_353(acc);
}
function $_mb_355(self) {
  return $_mb_354(self.acc);
}
function $_mb_356(self) {
  const h = $_mb_352(undefined);
  $_mb_347(h, self);
  return $_mb_355(h);
}
function $_mb_357(self) {
  const h = $_mb_352(undefined);
  $_mb_349(h, self);
  return $_mb_355(h);
}
function $_mb_259(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_254 });
}
function $_mb_260(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: $_mb_254 });
}
function $_mb_358(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp$2;
      const _p$2 = self.charCodeAt(start);
      if (_p$2 >= 56320 && _p$2 <= 57343) {
        const _p$3 = self.charCodeAt(start - 1 | 0);
        _tmp$2 = _p$3 >= 55296 && _p$3 <= 56319;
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
        const _p$2 = self.charCodeAt(_e);
        if (_p$2 >= 56320 && _p$2 <= 57343) {
          const _p$3 = self.charCodeAt(_e - 1 | 0);
          _tmp$2 = _p$3 >= 55296 && _p$3 <= 56319;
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
function $_mb_256(self, value, start, len) {
  $_mb_257(self, $_mb_358(value, start, start + len | 0));
}
function $_mb_252(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function $_mb_342(self, logger) {
  logger.method_table.method_0(logger.self, $_mb_359(self));
}
function $_mb_265(self) {
  const logger = $_mb_344(8);
  $_mb_360(self, { self: logger, method_table: $_mb_254 });
  return logger.val;
}
function $_mb_267(self) {
  const logger = $_mb_344(8);
  $_mb_361(self, { self: logger, method_table: $_mb_254 });
  return logger.val;
}
function $_mb_362(self, obj) {
  $_mb_363(obj, self);
}
function $_mb_364(self) {
  const _func = self.f;
  const result = _func();
  const _bind$3 = self.size_hint;
  if (result === undefined) {
    self.size_hint = $_mb_270;
  } else {
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : $_mb_269;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind$3 = self.size_hint;
  if (result === -1) {
    self.size_hint = $_mb_272;
  } else {
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : $_mb_271;
    }
  }
  return result;
}
function $_mb_365(self, radix) {
  return $_mb_7(self, radix);
}
function $_mb_366(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : $_mb_273;
  }
  return new $_mb_8(f, size_hint$2);
}
function _M0MPB4Iter4IterGcE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : $_mb_274;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function $_mb_367(length, value) {
  if (length <= 0) {
    return [];
  } else {
    const array = $make_array_len_and_init(length, value(0));
    let _tmp$2 = 1;
    while (true) {
      const i = _tmp$2;
      if (i < length) {
        if (i >>> 0 < array.length) {
          array[i] = value(i);
        } else {
          $oob();
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return array;
  }
}
function $_mb_368(self) {
  return self.str.substring(self.start, self.end);
}
function $_mb_369(self) {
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
          return $_mb_345(c1, c2);
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function $_mb_257(self, str) {
  self.val = `${self.val}${$_mb_368(str)}`;
}
function $_mb_370(pattern) {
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
function $_mb_371(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = $_mb_370(pattern);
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
function $_mb_372(data, start, candidate_end, first, last_offset, last) {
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
function $_mb_373(data, start, candidate_end, first, last_offset, last) {
  return $_mb_372(data, start, candidate_end, first, last_offset, last);
}
function $_mb_374(left, left_start, right, right_start, length) {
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
function $_mb_375(target, pattern) {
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
      const found = $_mb_373(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if ($_mb_374(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return $_mb_371(target, pattern, scanned + 1 | 0);
      }
      _tmp$2 = found + 1 | 0;
      _tmp$3 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function $_mb_376(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = $_mb_9(target.str, target_start, target_start + (target.end - target.start | 0) | 0, $_mb_10(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return $_mb_375(target, pattern);
  }
}
function $_mb_377(data, start, end, code) {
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
function $_mb_378(data, start, end, code) {
  return (end - start | 0) <= 8 ? $_mb_377(data, start, end, code) : $_mb_9(data, start, end, $_mb_11(code));
}
function $_mb_379(target, start, end, code) {
  const target_start = target.start;
  const found = $_mb_378(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function $_mb_380(self, code) {
  const found = $_mb_379(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function $_mb_381(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return $_mb_275;
    }
    case 1: {
      return $_mb_380(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : $_mb_376(self, str);
    }
  }
}
function $_mb_253(self) {
  return self;
}
function $_mb_382(self, f) {
  return new $_mb_8(() => {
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
function $_mb_383(self) {
  return String.fromCodePoint(self);
}
function $_mb_384(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return $_mb_382($_mb_369(self), (c) => {
      const _bind$3 = $_mb_383(c);
      return new $_mb_0(_bind$3, 0, _bind$3.length);
    });
  }
  const remaining = new $_mb_12(self);
  return $_mb_366(() => {
    const _bind$3 = remaining.val;
    if (_bind$3 === undefined) {
      return undefined;
    } else {
      const _Some = _bind$3;
      const _view = _Some;
      const _bind$4 = $_mb_381(_view, sep);
      if (_bind$4 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$4;
        const _end = _Some$2;
        remaining.val = $_mb_333(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return $_mb_333(_view, 0, _end);
      }
    }
  }, undefined);
}
function $_mb_385(self, sep) {
  return $_mb_384(new $_mb_0(self, 0, self.length), sep);
}
function $_mb_359(self) {
  return $_mb_365(self, 10);
}
function $_mb_386(len) {
  return new $_mb_13(new Array(len), len);
}
function $_mb_387(self) {
  if (self.$tag === 0) {
    return $panic();
  } else {
    const _Some = self;
    return _Some._0;
  }
}
function $_mb_388(self) {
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
function $_mb_389(self, hasher) {
  $_mb_346(hasher, self);
}
function $_mb_390(self) {
  if (self.len !== 0) {
    const _buf = self.buf;
    const _head = self.head;
    const _len = self.len;
    const cap = _buf.length;
    const head_len = cap - _head | 0;
    if (head_len >= _len) {
      const _tmp$2 = $_mb_337(_buf, _head, _head + _len | 0);
      const _bind$3 = [];
      return { _0: _tmp$2, _1: new $_mb_4(_bind$3, 0, 0) };
    } else {
      return { _0: $_mb_337(_buf, _head, cap), _1: $_mb_337(_buf, 0, _len - head_len | 0) };
    }
  } else {
    const _bind$3 = [];
    const _tmp$2 = new $_mb_4(_bind$3, 0, 0);
    const _bind$4 = [];
    return { _0: _tmp$2, _1: new $_mb_4(_bind$4, 0, 0) };
  }
}
function $_mb_391(self, allocate_len, dst_offset) {
  if (self.len !== 0) {
    const _bind$3 = $_mb_390(self);
    const _front = _bind$3._0;
    const _back = _bind$3._1;
    const dst = $_mb_343(self.buf, allocate_len, _front.end - _front.start | 0, _front.start, dst_offset);
    $_mb_339(dst, dst_offset + (_front.end - _front.start | 0) | 0, self.buf, _back.start, _back.end - _back.start | 0);
    return dst;
  } else {
    return new Array(allocate_len);
  }
}
function $_mb_280(arr, capacity) {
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
  return new $_mb_14(buf, len, 0);
}
function $_mb_392(self) {
  const _p$2 = self.buf;
  const old_cap = _p$2.length;
  const new_cap = old_cap === 0 ? 8 : Math.imul(old_cap, 2) | 0;
  const new_buf = $_mb_391(self, new_cap, 0);
  self.head = 0;
  self.buf = new_buf;
}
function $_mb_393(self, value) {
  const _tmp$2 = self.len;
  const _p$2 = self.buf;
  if (_tmp$2 === _p$2.length) {
    $_mb_392(self);
  }
  const _p$3 = self.buf;
  const cap = _p$3.length;
  const _p$4 = self.head + self.len | 0;
  const write_idx = _p$4 >= cap ? _p$4 - cap | 0 : _p$4;
  const _tmp$3 = self.buf;
  if (write_idx >>> 0 < _tmp$3.length) {
    _tmp$3[write_idx] = value;
  } else {
    $oob();
  }
  self.len = self.len + 1 | 0;
}
function $_mb_394(self) {
  if (self.len > 0) {
    const _tmp$2 = self.buf;
    const _tmp$3 = self.head;
    const value = _tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob();
    const _p$2 = self.head + 1 | 0;
    const _p$3 = self.buf;
    const _p$4 = _p$3.length;
    self.head = _p$2 >= _p$4 ? _p$2 - _p$4 | 0 : _p$2;
    self.len = self.len - 1 | 0;
    return value;
  } else {
    return undefined;
  }
}
function $_mb_395(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function $_mb_396(capacity) {
  const capacity$2 = $_mb_388(capacity);
  const _bind$3 = capacity$2 - 1 | 0;
  const _bind$4 = $_mb_395(capacity$2);
  const _bind$5 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$6 = undefined;
  return new $_mb_15(_bind$5, 0, capacity$2, _bind$3, _bind$4, _bind$6, -1);
}
function $_mb_397(length) {
  if (length <= $_mb_395(1073741824)) {
    let capacity = $_mb_388(length);
    if (length > $_mb_395(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Set capacity overflow");
  }
}
function $_mb_398(self, idx, entry) {
  const _bind$3 = self.tail;
  if (_bind$3 === -1) {
    self.head = entry;
  } else {
    const _tmp$2 = self.entries;
    const _p$2 = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
    let _tmp$3;
    if (_p$2 === undefined) {
      _tmp$3 = $panic();
    } else {
      const _p$3 = _p$2;
      _tmp$3 = _p$3;
    }
    _tmp$3.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function $_mb_399(self, entry, new_idx) {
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
function $_mb_400(self, idx, entry) {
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
      $_mb_399(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind$3;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        $_mb_399(self, entry$2, idx$2);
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
function $_mb_401(self, outer) {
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
      $_mb_398(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind$3;
      const _curr = _Some;
      if (psl > _curr.psl) {
        $_mb_400(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        $_mb_398(self, idx, outer);
        return undefined;
      } else {
        _tmp$2 = psl + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function $_mb_402(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = $_mb_395(self.capacity);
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
      $_mb_401(self, _e);
      _tmp$2 = next_in_chain;
      continue;
    }
  }
}
function $_mb_403(self, key, hash) {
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
          $_mb_402(self);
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
          const _p$2 = _curr_entry.key;
          _tmp$4 = _p$2.coro_id === key.coro_id;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          return undefined;
        }
        if (psl$2 > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            $_mb_402(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          $_mb_400(self, idx$2, _curr_entry);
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
  const entry = new $_mb_16(_bind$3, _bind$4, psl, hash, key);
  $_mb_398(self, idx, entry);
}
function $_mb_404(self, key, hash) {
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
          $_mb_402(self);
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
          const _p$2 = _curr_entry.key;
          _tmp$4 = _p$2.coro_id === key.coro_id;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          return undefined;
        }
        if (psl$2 > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            $_mb_402(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          $_mb_400(self, idx$2, _curr_entry);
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
  const entry = new $_mb_17(_bind$3, _bind$4, psl, hash, key);
  $_mb_398(self, idx, entry);
}
function $_mb_405(self, key) {
  $_mb_403(self, key, $_mb_356(key));
}
function $_mb_406(self, key) {
  $_mb_404(self, key, $_mb_357(key));
}
function $_mb_282(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : $_mb_397(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? $_mb_397(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = $_mb_396(capacity$2);
  const _bind$3 = arr.end - arr.start | 0;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const e = arr.buf[arr.start + _ | 0];
      $_mb_405(m, e);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function $_mb_407(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : $_mb_397(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? $_mb_397(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = $_mb_396(capacity$2);
  const _bind$3 = arr.end - arr.start | 0;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const e = arr.buf[arr.start + _ | 0];
      $_mb_406(m, e);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function $_mb_408(self, entry) {
  const _bind$3 = entry.prev;
  if (_bind$3 === -1) {
    self.head = entry.next;
  } else {
    const _tmp$2 = self.entries;
    const _p$2 = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
    let _tmp$3;
    if (_p$2 === undefined) {
      _tmp$3 = $panic();
    } else {
      const _p$3 = _p$2;
      _tmp$3 = _p$3;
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
function $_mb_409(self, idx) {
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
          $_mb_399(self, _x, cur);
          _tmp$2 = next;
          continue;
        }
      }
    }
    self.entries[cur] = undefined;
    return;
  }
}
function $_mb_410(self, key) {
  const hash = $_mb_357(key);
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
        const _p$2 = _entry.key;
        _tmp$4 = _p$2.coro_id === key.coro_id;
      } else {
        _tmp$4 = false;
      }
      if (_tmp$4) {
        $_mb_408(self, _entry);
        $_mb_409(self, idx);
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
function $_mb_411(self) {
  const curr_entry = new $_mb_18(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return $_mb_366(() => {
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
function $_mb_348(self, hasher) {
  $_mb_389(self.coro_id, hasher);
}
function $_mb_412() {
  const _p$2 = $_mb_283.curr_coro;
  if (_p$2 === undefined) {
    return $panic();
  } else {
    const _p$3 = _p$2;
    return _p$3;
  }
}
function $_mb_413() {
  const _p$2 = $_mb_283.run_later;
  return !(_p$2.len === 0);
}
function $_mb_414() {
  const _p$2 = $_mb_283.run_later;
  const n = _p$2.len;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < n) {
      const _bind$3 = $_mb_394($_mb_283.run_later);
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
          _coro.state = $_mb_25;
          const last_coro = $_mb_283.curr_coro;
          $_mb_283.curr_coro = _coro;
          if (_coro.cancelled && !_coro.shielded) {
            _cont(1);
          } else {
            _cont(0);
          }
          $_mb_283.curr_coro = last_coro;
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function $_mb_350(self, hasher) {
  $_mb_389(self.coro_id, hasher);
}
function $_mb_415(self) {
  if (!self.ready) {
    const _bind$3 = self.state;
    if (_bind$3.$tag === 4) {
      self.ready = true;
      $_mb_393($_mb_283.run_later, self);
      return;
    } else {
      return;
    }
  } else {
    return;
  }
}
function $_mb_416(self) {
  self.cancelled = true;
  if (!self.shielded) {
    $_mb_415(self);
    return;
  } else {
    return;
  }
}
function $_mb_417(_cont) {
  const _bind$3 = $_mb_283.curr_coro;
  if (_bind$3 === undefined) {
    return $panic();
  } else {
    const _Some = _bind$3;
    const _coro = _Some;
    if (_coro.cancelled && !_coro.shielded) {
      return $_mb_284;
    }
    const _bind$4 = _coro.state;
    if (_bind$4.$tag === 3) {
      _coro.state = new $_mb_26(_cont);
    } else {
      $panic();
    }
    return undefined;
  }
}
function $_mb_418(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  if (_cont_param === 0) {
    return new $_mb_28(undefined);
  } else {
    return new $_mb_27($_mb_30);
  }
}
function $_mb_419(_cont, _err_cont) {
  const _bind$3 = $_mb_417((_cont_param) => {
    let _err;
    _L: {
      const _bind$4 = $_mb_418(new $_mb_33(_cont_param));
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
    return new $_mb_28(-1);
  } else {
    const _Some = _bind$3;
    const _payload = _Some;
    return $_mb_418(new $_mb_33(_payload));
  }
}
function $_mb_420(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const coro = _State_0._1;
        const _it = $_mb_411(coro.downstream);
        while (true) {
          const _bind$3 = $_mb_364(_it);
          if (_bind$3 === undefined) {
            break;
          } else {
            const _Some = _bind$3;
            const _coro = _Some;
            $_mb_415(_coro);
            continue;
          }
        }
        return $_mb_410($_mb_283.all_coros, coro);
      }
      case 1: {
        const _$42$try$47$98 = _state$2;
        const coro$2 = _$42$try$47$98._1;
        const _try_err = _$42$try$47$98._0;
        coro$2.state = new $_mb_21(_try_err);
        _tmp$2 = new $_mb_34(undefined, coro$2);
        continue _L;
      }
      case 2: {
        const _State_2 = _state$2;
        const coro$3 = _State_2._1;
        const _bind$3 = coro$3.state;
        if (_bind$3.$tag === 3) {
          coro$3.state = $_mb_20;
          _tmp$2 = new $_mb_34(undefined, coro$3);
          continue _L;
        } else {
          _tmp$2 = new $_mb_34(undefined, coro$3);
          continue _L;
        }
      }
      default: {
        const _$42$cancellation_handler$47$101 = _state$2;
        const coro$4 = _$42$cancellation_handler$47$101._1;
        const _err = _$42$cancellation_handler$47$101._0;
        if (_err.$tag === 2) {
          coro$4.state = $_mb_23;
          _tmp$2 = new $_mb_36(undefined, coro$4);
          continue _L;
        } else {
          _tmp$2 = new $_mb_35(_err, coro$4);
          continue _L;
        }
      }
    }
  }
}
function $_mb_421(f, loc) {
  $_mb_283.coro_id = $_mb_283.coro_id + 1 | 0;
  const _bind$3 = $_mb_25;
  const _bind$4 = [];
  const _bind$5 = $_mb_407(new $_mb_4(_bind$4, 0, 0), undefined);
  const _bind$6 = $_mb_283.coro_id;
  const coro = new $_mb_38(_bind$6, _bind$3, false, false, true, _bind$5, loc);
  const run = (_discard_) => {
    let _err;
    _L: {
      _L$2: {
        const _bind$7 = f((_cont_param) => {
          const _bind$8 = $_mb_420(new $_mb_36(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        }, (_cont_param) => {
          const _bind$8 = $_mb_420(new $_mb_37(_cont_param, coro));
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
          $_mb_420(new $_mb_36(_payload, coro));
        }
        break _L;
      }
      $_mb_420(new $_mb_37(_err, coro));
    }
  };
  coro.state = new $_mb_26(run);
  $_mb_393($_mb_283.run_later, coro);
  $_mb_406($_mb_283.all_coros, coro);
  return coro;
}
function $_mb_422(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$cancellation_handler$47$167 = _state$2;
        const _err = _$42$cancellation_handler$47$167._0;
        if (_err.$tag === 2) {
          return new $_mb_40($panic());
        } else {
          return new $_mb_39(_err);
        }
      }
      case 1: {
        const _$42$defer_try$47$162 = _state$2;
        const _defer = _$42$defer_try$47$162._1;
        const _err$2 = _$42$defer_try$47$162._0;
        _defer();
        _tmp$2 = new $_mb_41(_err$2);
        continue _L;
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._1;
        const _cont_param = _State_2._0;
        _defer$2();
        return new $_mb_40(_cont_param);
      }
    }
  }
}
function $_mb_423(f, _cont, _err_cont) {
  const _bind$3 = $_mb_283.curr_coro;
  if (_bind$3 === undefined) {
    return new $_mb_40($panic());
  } else {
    const _Some = _bind$3;
    const _coro = _Some;
    if (_coro.shielded) {
      let _err;
      _L: {
        const _bind$4 = f(_cont, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = $_mb_422(new $_mb_41(_cont_param));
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
          return new $_mb_40(-1);
        } else {
          const _Some$2 = _bind$5;
          const _payload = _Some$2;
          return new $_mb_40(_payload);
        }
      }
      return $_mb_422(new $_mb_41(_err));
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
            const _bind$5 = $_mb_422(new $_mb_43(_cont_param, _defer));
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
            const _bind$5 = $_mb_422(new $_mb_42(_cont_param, _defer));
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
          return new $_mb_40(-1);
        } else {
          const _Some$2 = _bind$5;
          const _payload = _Some$2;
          return $_mb_422(new $_mb_43(_payload, _defer));
        }
      }
      return $_mb_422(new $_mb_42(_err, _defer));
    }
  }
}
function $_mb_424(_state) {
  if (_state.$tag === 0) {
    const _$42$cancellation_handler$47$176 = _state;
    const _err = _$42$cancellation_handler$47$176._0;
    if (_err.$tag === 2) {
      return new $_mb_45($_mb_47);
    } else {
      return new $_mb_44(_err);
    }
  } else {
    const _State_1 = _state;
    const _cont_param = _State_1._0;
    return new $_mb_45(new $_mb_48(_cont_param));
  }
}
function $_mb_425(f, _cont, _err_cont) {
  let _err;
  _L: {
    const _bind$3 = f((_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = $_mb_424(new $_mb_50(_cont_param));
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
        const _bind$4 = $_mb_424(new $_mb_49(_cont_param));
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
      return $_mb_424(new $_mb_50(_payload));
    } else {
      return new $_mb_45(undefined);
    }
  }
  return $_mb_424(new $_mb_49(_err));
}
function $_mb_426() {
  const _p$2 = $_mb_283.all_coros;
  if (!(_p$2.size === 0)) {
    $_mb_414();
    if ($_mb_413()) {
      $_mb_51(0, $_mb_426);
      return;
    } else {
      return;
    }
  } else {
    return;
  }
}
function $_mb_427(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$defer_try$47$94 = _state$2;
        const _defer = _$42$defer_try$47$94._1;
        const _err = _$42$defer_try$47$94._0;
        _defer();
        return new $_mb_54(_err);
      }
      case 1: {
        const _State_1 = _state$2;
        const _defer$2 = _State_1._2;
        const waiter = _State_1._1;
        const _bind$3 = waiter.err;
        let _defer_result;
        if (_bind$3 === undefined) {
          _defer_result = $_mb_387(waiter.ret);
        } else {
          const _Some = _bind$3;
          const _err$2 = _Some;
          _tmp$2 = new $_mb_56(_err$2, _defer$2);
          continue _L;
        }
        _defer$2();
        return new $_mb_55(new $_mb_48(_defer_result));
      }
      default: {
        const _$42$defer_try$47$95 = _state$2;
        const _defer$3 = _$42$defer_try$47$95._2;
        const controller = _$42$defer_try$47$95._1;
        const _err$2 = _$42$defer_try$47$95._0;
        $_mb_52(controller);
        _tmp$2 = new $_mb_56(_err$2, _defer$3);
        continue _L;
      }
    }
  }
}
function $_mb_428(promise, abort_controller, _cont, _err_cont) {
  const waiter = new $_mb_59($_mb_412(), $_mb_47, undefined);
  const resolve = (value) => {
    waiter.ret = new $_mb_48(value);
    const _bind$3 = waiter.coro;
    if (_bind$3 === undefined) {
      return;
    } else {
      const _Some = _bind$3;
      const _coro = _Some;
      $_mb_415(_coro);
      $_mb_426();
      return;
    }
  };
  const reject = (err) => {
    waiter.err = new $_mb_32(err);
    const _bind$3 = waiter.coro;
    if (_bind$3 === undefined) {
      return;
    } else {
      const _Some = _bind$3;
      const _coro = _Some;
      $_mb_415(_coro);
      $_mb_426();
      return;
    }
  };
  $_mb_53(promise, resolve, reject);
  const _defer = () => {
    waiter.coro = undefined;
  };
  if (abort_controller.$tag === 1) {
    const _Some = abort_controller;
    const _controller = _Some._0;
    let _err;
    _L: {
      const _bind$3 = $_mb_419((_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = $_mb_427(new $_mb_57(_cont_param, waiter, _defer));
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
          const _bind$4 = $_mb_427(new $_mb_58(_cont_param, _controller, _defer));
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
        return new $_mb_55($_mb_47);
      } else {
        const _Some$2 = _bind$4;
        const _payload = _Some$2;
        return $_mb_427(new $_mb_57(_payload, waiter, _defer));
      }
    }
    return $_mb_427(new $_mb_58(_err, _controller, _defer));
  } else {
    let _err;
    _L: {
      const _bind$3 = $_mb_423((_cont$2, _err_cont$2) => $_mb_419(_cont$2, _err_cont$2), (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = $_mb_427(new $_mb_57(_cont_param, waiter, _defer));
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
          const _bind$4 = $_mb_427(new $_mb_56(_cont_param, _defer));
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
        return new $_mb_55($_mb_47);
      } else {
        const _Some = _bind$4;
        const _payload = _Some;
        return $_mb_427(new $_mb_57(_payload, waiter, _defer));
      }
    }
    return $_mb_427(new $_mb_56(_err, _defer));
  }
}
function $_mb_429(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$defer_try$47$148 = _state$2;
        const _defer = _$42$defer_try$47$148._1;
        const _err = _$42$defer_try$47$148._0;
        _defer();
        return new $_mb_39(_err);
      }
      case 1: {
        const _State_1 = _state$2;
        const _defer$2 = _State_1._1;
        const _cont_param = _State_1._0;
        _defer$2();
        return new $_mb_40(_cont_param);
      }
      case 2: {
        const _$42$try$47$153 = _state$2;
        const _defer$3 = _$42$try$47$153._2;
        const reject = _$42$try$47$153._1;
        const _try_err = _$42$try$47$153._0;
        if (_try_err.$tag === 2) {
          _tmp$2 = new $_mb_65(_try_err, _defer$3);
          continue _L;
        } else {
          _tmp$2 = new $_mb_66(reject($_mb_263(_try_err)), _defer$3);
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
          _tmp$2 = new $_mb_66(reject$2($_mb_63()), _defer$4);
          continue _L;
        } else {
          const _Some = _cont_param$2;
          const _ret = _Some._0;
          _tmp$2 = new $_mb_66(resolve(_ret), _defer$4);
          continue _L;
        }
      }
    }
  }
}
function $_mb_430(f, abort_signal) {
  const promise = $_mb_64((resolve, reject) => {
    $_mb_421((_cont, _err_cont) => {
      const coro = $_mb_412();
      const abort_handler = () => {
        $_mb_416(coro);
      };
      if (abort_signal.$tag === 1) {
        const _Some = abort_signal;
        const _signal = _Some._0;
        $_mb_61(_signal, abort_handler);
      }
      const _defer = () => {
        if (abort_signal.$tag === 1) {
          const _Some = abort_signal;
          const _signal = _Some._0;
          $_mb_62(_signal, abort_handler);
          return;
        } else {
          return;
        }
      };
      if (abort_signal.$tag === 1) {
        const _Some = abort_signal;
        const _signal = _Some._0;
        if ($_mb_60(_signal)) {
          $_mb_416(coro);
        }
      }
      let _err;
      _L: {
        const _bind$3 = $_mb_425(f, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = $_mb_429(new $_mb_68(_cont_param, resolve, reject, _defer));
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
            const _bind$4 = $_mb_429(new $_mb_67(_cont_param, reject, _defer));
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
          return new $_mb_40(-1);
        } else {
          const _Some = _bind$4;
          const _payload = _Some;
          return $_mb_429(new $_mb_68(_payload, resolve, reject, _defer));
        }
      }
      return $_mb_429(new $_mb_67(_err, reject, _defer));
    }, "src/js_async/js_async.mbt:215:13-239:7@moonbitlang/async");
  });
  $_mb_426();
  return promise;
}
function $_mb_360(self, logger) {
  const _JsError = self;
  const _value = _JsError._0;
  logger.method_table.method_4(logger.self, { self: $_mb_69(_value), method_table: $_mb_251 });
}
function $_mb_431(self) {
  return self;
}
function $_mb_363(self, logger) {
  logger.method_table.method_0(logger.self, $_mb_70(self));
}
function $_mb_432(self, key) {
  return $_mb_72(self, key);
}
function $_mb_433(self, key) {
  return $_mb_72(self, key);
}
function $_mb_434(self, index) {
  return $_mb_72(self, index);
}
function $_mb_435(self, index) {
  return $_mb_72(self, index);
}
function $_mb_436(self, key, value) {
  $_mb_73(self, key, value);
}
function $_mb_437(self, key, value) {
  $_mb_73(self, key, value);
}
function $_mb_438(self, key, value) {
  $_mb_73(self, key, value);
}
function $_mb_439(self, args) {
  return $_mb_74(self, args);
}
function $_mb_440(self, args) {
  return $_mb_74(self, args);
}
function $_mb_441(self, args) {
  return $_mb_74(self, args);
}
function $_mb_442(self, args) {
  return $_mb_74(self, args);
}
function $_mb_443(self, args) {
  return $_mb_74(self, args);
}
function $_mb_444(self, key, args) {
  return $_mb_75(self, key, args);
}
function $_mb_445(self, key, args) {
  return $_mb_75(self, key, args);
}
function $_mb_446(self, key, args) {
  return $_mb_75(self, key, args);
}
function $_mb_447(self, args) {
  return $_mb_76(self, args);
}
function $_mb_448(op, map_ok) {
  const res = new $_mb_81(new $_mb_83($_mb_80()));
  $_mb_79(op, (v) => {
    res.val = new $_mb_83(v);
  }, (e) => {
    res.val = new $_mb_82(new $_mb_31(e));
  });
  const _bind$3 = res.val;
  if (_bind$3.$tag === 1) {
    const _Ok = _bind$3;
    const _v = _Ok._0;
    return new $_mb_85(map_ok(_v));
  } else {
    const _Err = _bind$3;
    const _e = _Err._0;
    return new $_mb_84(_e);
  }
}
function $_mb_449(op, map_ok$46$opt) {
  let map_ok;
  if (map_ok$46$opt === undefined) {
    map_ok = $_mb_431;
  } else {
    const _Some = map_ok$46$opt;
    map_ok = _Some;
  }
  return $_mb_448(op, map_ok);
}
function $_mb_450(self, key, value) {
  $_mb_73(self, key, value);
}
function $_mb_308() {
  return $_mb_78();
}
function $_mb_451(self) {
  const _Error_ = self;
  const _inner = _Error_._0;
  const cause = $_mb_90(_inner);
  return !$_mb_87(cause) ? new $_mb_48(cause) : $_mb_47;
}
function $_mb_361(self, logger) {
  logger.method_table.method_0(logger.self, "@js.Error: ");
  const _Error_ = self;
  const _inner = _Error_._0;
  $_mb_362(logger, _inner);
  const _bind$3 = $_mb_451(self);
  if (_bind$3.$tag === 1) {
    const _Some = _bind$3;
    const _cause_inner = _Some._0;
    logger.method_table.method_0(logger.self, "\n  caused by:\n");
    $_mb_362(logger, _cause_inner);
    return;
  } else {
    return;
  }
}
function $_mb_294(target, key) {
  return $_mb_433(target, key);
}
function $_mb_452(v) {
  return !$_mb_86(v) && !$_mb_87(v);
}
function $_mb_302(target, name, args) {
  return $_mb_444(target, name, args);
}
function $_mb_453(target, name, args) {
  $_mb_302(target, name, args);
}
function $_mb_290(name) {
  return $_mb_294($_mb_277, name);
}
function $_mb_454() {
  return $_mb_290("undefined");
}
function $_mb_289(target, key) {
  return $_mb_452(target) ? $_mb_294(target, key) : $_mb_454();
}
function $_mb_303(name, args) {
  return $_mb_447($_mb_290(name), args);
}
function $_mb_455(op) {
  return $_mb_449(op, undefined);
}
function $_mb_456(work) {
  return $_mb_430(work, $_mb_92);
}
function $_mb_457(op, _cont, _err_cont) {
  const _tmp$2 = $_mb_290("Promise");
  const _bind$3 = $_mb_455(op);
  let _tmp$3;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$3 = _ok._0;
  } else {
    return _bind$3;
  }
  const pending = $_mb_302(_tmp$2, "resolve", [_tmp$3]);
  return $_mb_428(pending, $_mb_95, _cont, _err_cont);
}
function $_mb_292(item) {
  return item;
}
function $_mb_320(item) {
  return item;
}
function $_mb_291(item) {
  return item;
}
function $_mb_458(item) {
  return item;
}
function $_mb_286(item) {
  return item;
}
function $_mb_306(fields) {
  const result = $_mb_77();
  const _bind$3 = fields.len;
  const _bind$4 = fields.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const _foreach_element = _bind$4[_];
      const _key = _foreach_element._0;
      const _value = _foreach_element._1;
      $_mb_450(result, _key, _value);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function $_mb_296(item) {
  return $_mb_443($_mb_290("Boolean"), [item]);
}
function $_mb_459(item) {
  return $_mb_440($_mb_290("String"), [item]);
}
function $_mb_460(item) {
  return $_mb_446($_mb_290("Array"), "isArray", [item]);
}
function $_mb_461(item, limit) {
  if (!$_mb_460(item)) {
    return new $_mb_13([], 0);
  }
  const n = $_mb_432(item, "length");
  const _p$2 = n < limit ? n : limit;
  if (_p$2 <= 0) {
    return new $_mb_13([], 0);
  } else {
    const _p$3 = $_mb_386(_p$2);
    let _tmp$2 = 0;
    while (true) {
      const _p$4 = _tmp$2;
      if (_p$4 < _p$2) {
        const _p$5 = $_mb_435(item, _p$4);
        _p$3.buf[_p$4] = _p$5;
        _tmp$2 = _p$4 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p$3;
  }
}
function $_mb_462(items) {
  return $_mb_292($_mb_367(items.len, (i) => {
    if (i < 0 || i >= items.len) {
      $panic();
    }
    return items.buf[i];
  }));
}
function $_mb_463(item) {
  return $_mb_442($_mb_290("Number"), [item]);
}
function $_mb_287(left, right) {
  if ($_mb_88(left) && $_mb_88(right)) {
    return $_mb_463(left) === $_mb_463(right);
  }
  return $_mb_446($_mb_290("Object"), "is", [left, right]);
}
function $_mb_322(left, right) {
  return $_mb_89(left) || $_mb_89(right) ? $_mb_292(`${$_mb_459(left)}${$_mb_459(right)}`) : $_mb_458($_mb_463(left) + $_mb_463(right));
}
function $_mb_464(value) {
  return $_mb_461($_mb_302($_mb_290("Array"), "from", [value]), 2147483647);
}
function $_mb_307(items) {
  return $_mb_292(items);
}
function $_mb_319(items) {
  return $_mb_302($_mb_307(items), "flat", []);
}
function $_mb_465(items) {
  return $_mb_302($_mb_290("Object"), "assign", items);
}
function $_mb_288(source, key) {
  return $_mb_452(source) ? $_mb_433(source, $_mb_459(key)) : $_mb_454();
}
function $_mb_466(target, key, value) {
  $_mb_438(target, key, value);
  return value;
}
function $_mb_467(item, other) {
  return $_mb_452(item) ? item : other();
}
function $_mb_468(item, next) {
  return $_mb_296(item) ? next() : item;
}
function $_mb_312(item, other) {
  return $_mb_87(item) ? other() : item;
}
function $_mb_297(callable, args) {
  return $_mb_439(callable, args);
}
function $_mb_469(target, key, args) {
  return $_mb_452($_mb_289(target, key)) ? $_mb_302(target, key, args) : $_mb_454();
}
function $_mb_470(callable, args) {
  return $_mb_452(callable) ? $_mb_439(callable, args) : $_mb_454();
}
function $_mb_471(_tmp$2) {
  return dirname$3998(_tmp$2);
}
function $_mb_472(_tmp$2) {
  return createRequire$4000(_tmp$2);
}
function $_mb_473(item, path) {
  let node = item;
  const _it = $_mb_385(path, $_mb_276);
  while (true) {
    const _bind$3 = $_mb_364(_it);
    if (_bind$3 === undefined) {
      break;
    } else {
      const _Some = _bind$3;
      const _key = _Some;
      node = $_mb_294(node, $_mb_368(_key));
      continue;
    }
  }
  return node;
}
function $_mb_279(path) {
  const load = $_mb_472($_mb_434($_mb_473($_mb_290("process"), "argv"), 1));
  return $_mb_441(load, [path]);
}
function $_mb_474(item) {
  return item;
}
function $_mb_475(item) {
  return item;
}
function $_mb_476(item) {
  return $_mb_445($_mb_290("JSON"), "stringify", [item]);
}
function $_mb_477(entries) {
  const result = $_mb_77();
  const _bind$3 = entries.len;
  const _bind$4 = entries.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const _foreach_element = _bind$4[_];
      const _key = _foreach_element._0;
      const _value = _foreach_element._1;
      $_mb_450(result, _key, _value);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function $_mb_299() {
  const path = $_mb_434($_mb_473($_mb_290("process"), "argv"), 1);
  const url = $_mb_302($_mb_279("node:url"), "pathToFileURL", [$_mb_474(path)]);
  return $_mb_477(new $_mb_3([{ _0: "url", _1: $_mb_473(url, "href") }, { _0: "dirname", _1: $_mb_474($_mb_471(path)) }], 2));
}
function $_mb_478(tag) {
  const events = $_mb_303("Map", []);
  const node = $_mb_477(new $_mb_3([{ _0: "tag", _1: $_mb_474(tag) }, { _0: "textContent", _1: $_mb_474("") }, { _0: "value", _1: $_mb_474("") }, { _0: "disabled", _1: $_mb_475(false) }, { _0: "hidden", _1: $_mb_475(false) }, { _0: "style", _1: $_mb_477(new $_mb_3([], 0)) }, { _0: "events", _1: events }, { _0: "children", _1: $_mb_474([]) }], 8));
  const append = (a, b, c, d, e, f) => {
    let _bind_buf = [a, b, c, d, e, f];
    let _bind_len = 6;
    const _bind$3 = _bind_len;
    const _bind$4 = _bind_buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const child = _bind$4[_];
        if (!$_mb_87(child)) {
          $_mb_453($_mb_473(node, "children"), "push", [child]);
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  };
  const fire = (name, event) => {
    const listener = $_mb_302(events, "get", [name]);
    return $_mb_452(listener) ? $_mb_439(listener, [$_mb_87(event) ? $_mb_477(new $_mb_3([], 0)) : event]) : $_mb_454();
  };
  $_mb_436(node, "append", append);
  $_mb_436(node, "replaceChildren", (child) => {
    $_mb_436(node, "children", []);
    if (!$_mb_87(child)) {
      $_mb_453($_mb_473(node, "children"), "push", [child]);
      return;
    } else {
      return;
    }
  });
  $_mb_436(node, "addEventListener", (name, callback) => {
    $_mb_453(events, "set", [name, callback]);
  });
  $_mb_436(node, "fire", fire);
  $_mb_436(node, "click", () => fire($_mb_474("click"), $_mb_477(new $_mb_3([], 0))));
  $_mb_436(node, "remove", () => {
  });
  $_mb_436(node, "focus", () => {
    $_mb_437(node, "focused", true);
  });
  $_mb_436(node, "dispatch", (name) => {
    const prevented = new _M0TPB8MutLocalGbE(false);
    fire(name, $_mb_477(new $_mb_3([{ _0: "preventDefault", _1: $_mb_474(() => {
      prevented.val = true;
    }) }], 1)));
    return prevented.val;
  });
  $_mb_453($_mb_290("Object"), "defineProperty", [node, $_mb_474("innerHTML"), $_mb_477(new $_mb_3([{ _0: "set", _1: $_mb_474((_discard_) => {
    $panic("Source text must never be HTML");
  }) }], 1))]);
  return node;
}
function $_mb_479(promise, _cont, _err_cont) {
  return $_mb_457(() => promise, _cont, _err_cont);
}
function $_mb_301(file) {
  return $_mb_302($_mb_302($_mb_302($_mb_302($_mb_297($_mb_293, [$_mb_303("URL", [$_mb_322($_mb_292("../html/"), file), $_mb_289($_mb_298, "url")]), $_mb_292("utf8")]), "split", [$_mb_292("\n")]), "filter", [$_mb_292((line) => $_mb_302($_mb_303("RegExp", [$_mb_292("^\\s*#\\|"), $_mb_292("")]), "test", [line]))]), "map", [$_mb_292((line) => $_mb_302(line, "replace", [$_mb_303("RegExp", [$_mb_292("^\\s*#\\|"), $_mb_292("")]), $_mb_292("")]))]), "join", [$_mb_292("\n")]);
}
function $_mb_480(ids, name) {
  return $_mb_302(ids, "get", [$_mb_292(`notebook-${name}`)]);
}
function $_mb_481(input) {
  const options = $_mb_312(input, () => $_mb_306(new $_mb_3([], 0)));
  const store = $_mb_312($_mb_294(options, "store"), () => $_mb_303("Map", []));
  const href = $_mb_312($_mb_294(options, "href"), () => $_mb_292("https://example.test/library/aurora/__moonbook/notebook.html"));
  const payload = $_mb_312($_mb_294(options, "payload"), () => $_mb_305);
  const ids = $_mb_303("Map", []);
  let _bind_buf = ["notebook-selected-review", "notebook-selected-preview", "notebook-selected-items", "notebook-selected-count", "notebook-selected-message", "notebook-selected-all", "notebook-selected-none", "notebook-selected-markdown", "notebook-selected-archive", "notebook-selected-cancel", "notebook-archive-items", "notebook-archive-selection", "notebook-archive-all", "notebook-archive-none", "notebook-recovery-source", "notebook-recovery-target", "notebook-recovery-review", "notebook-recovery-message", "notebook-recovery-preview", "notebook-recovery-summary", "notebook-recovery-original", "notebook-recovery-current", "notebook-recovery-mode", "notebook-recovery-result", "notebook-recovery-apply", "notebook-recovery-cancel", "notebook-progress-export", "notebook-progress-file", "notebook-progress-preview", "notebook-progress-summary", "notebook-progress-items", "notebook-progress-position", "notebook-progress-apply", "notebook-progress-cancel", "notebook-progress-message", "notebook-progress-status", "notebook-read-toggle", "notebook-next-unread", "notebook-resume", "notebook-query", "notebook-filter", "notebook-query-clear", "notebook-matches", "notebook-matches-status", "notebook-data", "notebook-chapters", "notebook-note", "notebook-status", "notebook-save", "notebook-export", "notebook-open", "notebook-archive-export", "notebook-archive-file", "notebook-archive-preview", "notebook-archive-summary", "notebook-archive-conflicts", "notebook-archive-apply", "notebook-archive-cancel"];
  let _bind_len = 58;
  const _bind$3 = _bind_len;
  const _bind$4 = _bind_buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const key = _bind$4[_];
      $_mb_453(ids, "set", [$_mb_292(key), $_mb_478(key)]);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  $_mb_436($_mb_480(ids, "data"), "textContent", $_mb_476(payload));
  const downloads = $_mb_307([]);
  const revoked = $_mb_307([]);
  const writes = $_mb_307([]);
  const window_events = $_mb_303("Map", []);
  const url = $_mb_302($_mb_290("URL"), "bind", [$_mb_309]);
  $_mb_436(url, "createObjectURL", (blob) => {
    $_mb_453(downloads, "push", [blob]);
    return "blob:reading-notes";
  });
  $_mb_436(url, "revokeObjectURL", (key) => {
    $_mb_453(revoked, "push", [key]);
  });
  const body = $_mb_478("body");
  const document = $_mb_306(new $_mb_3([{ _0: "getElementById", _1: $_mb_292((id) => $_mb_302(ids, "get", [id])) }, { _0: "createElement", _1: $_mb_292((key) => $_mb_478(key)) }, { _0: "body", _1: body }], 3));
  const storage = $_mb_306(new $_mb_3([{ _0: "getItem", _1: $_mb_292((key) => {
    if ($_mb_296($_mb_294(options, "failRead"))) {
      $panic("denied");
    }
    return $_mb_467($_mb_302(store, "get", [key]), () => $_mb_309);
  }) }, { _0: "setItem", _1: $_mb_292((key, value) => {
    if ($_mb_296($_mb_294(options, "failWrite"))) {
      $panic("quota");
    }
    $_mb_453(writes, "push", [$_mb_307([key, value])]);
    $_mb_453(store, "set", [key, value]);
  }) }], 2));
  const window = $_mb_306(new $_mb_3([{ _0: "addEventListener", _1: $_mb_292((name, listener) => {
    const previous = $_mb_302(window_events, "get", [name]);
    $_mb_453(window_events, "set", [name, $_mb_292((event) => {
      $_mb_470(previous, [event]);
      $_mb_297(listener, [event]);
    })]);
  }) }], 1));
  $_mb_453($_mb_304, "runInNewContext", [$_mb_300, $_mb_306(new $_mb_3([{ _0: "document", _1: document }, { _0: "window", _1: window }, { _0: "location", _1: $_mb_306(new $_mb_3([{ _0: "href", _1: href }], 1)) }, { _0: "URL", _1: url }, { _0: "Blob", _1: $_mb_290("Blob") }, { _0: "localStorage", _1: storage }, { _0: "setTimeout", _1: $_mb_292((callback) => $_mb_297(callback, [])) }], 7)), $_mb_306(new $_mb_3([{ _0: "timeout", _1: $_mb_291(1000) }], 1))]);
  const edit = (text) => {
    $_mb_438($_mb_480(ids, "note"), "value", text);
    $_mb_453($_mb_480(ids, "note"), "fire", [$_mb_292("input")]);
  };
  const select = (path) => {
    $_mb_438($_mb_480(ids, "chapters"), "value", path);
    $_mb_453($_mb_480(ids, "chapters"), "fire", [$_mb_292("change")]);
  };
  const read = (text, extra) => {
    const file = $_mb_465([$_mb_306(new $_mb_3([{ _0: "size", _1: $_mb_302($_mb_290("Buffer"), "byteLength", [text]) }, { _0: "text", _1: $_mb_292(() => $_mb_302($_mb_290("Promise"), "resolve", [text])) }], 2)), extra]);
    $_mb_438($_mb_480(ids, "archive-file"), "files", $_mb_307([file]));
    return $_mb_302($_mb_480(ids, "archive-file"), "fire", [$_mb_292("change")]);
  };
  const choices = () => {
    const fields = $_mb_464($_mb_294($_mb_480(ids, "archive-conflicts"), "children"));
    const _p$2 = $_mb_386(fields.len);
    const _p$3 = fields.len;
    const _p$4 = fields.buf;
    let _tmp$3 = 0;
    while (true) {
      const _p$5 = _tmp$3;
      if (_p$5 < _p$3) {
        const _p$6 = _p$4[_p$5];
        const _p$7 = $_mb_473($_mb_302($_mb_294(_p$6, "children"), "at", [$_mb_291(-1)]), "children.0");
        _p$2.buf[_p$5] = _p$7;
        _tmp$3 = _p$5 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return $_mb_462(_p$2);
  };
  return $_mb_306(new $_mb_3([{ _0: "ids", _1: ids }, { _0: "store", _1: store }, { _0: "downloads", _1: downloads }, { _0: "body", _1: body }, { _0: "revoked", _1: revoked }, { _0: "writes", _1: writes }, { _0: "windowEvents", _1: window_events }, { _0: "edit", _1: $_mb_292(edit) }, { _0: "save", _1: $_mb_292(() => {
    $_mb_453($_mb_480(ids, "save"), "click", []);
  }) }, { _0: "select", _1: $_mb_292(select) }, { _0: "archive", _1: $_mb_292(() => {
    $_mb_453($_mb_480(ids, "archive-export"), "click", []);
    return $_mb_469($_mb_302(downloads, "at", [$_mb_291(-1)]), "text", []);
  }) }, { _0: "import", _1: $_mb_292(read) }, { _0: "apply", _1: $_mb_292(() => {
    $_mb_453($_mb_480(ids, "archive-apply"), "click", []);
  }) }, { _0: "cancel", _1: $_mb_292(() => {
    $_mb_453($_mb_480(ids, "archive-cancel"), "click", []);
  }) }, { _0: "choices", _1: $_mb_292(choices) }, { _0: "export", _1: $_mb_292(() => {
    $_mb_453($_mb_480(ids, "export"), "click", []);
    return $_mb_302($_mb_302(downloads, "at", [$_mb_291(-1)]), "text", []);
  }) }], 16));
}
function $_mb_482() {
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289($_mb_305, "pages"), "length"), $_mb_291(2)]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path"), $_mb_292("nested/README.md")]);
  const a = $_mb_481($_mb_454());
  $_mb_302(a, "edit", [$_mb_292("First note 東京 😀\nSecond line")]);
  $_mb_302(a, "save", []);
  $_mb_302(a, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-open")]), "href"), $_mb_292("../nested/index.html")]);
  $_mb_302(a, "edit", [$_mb_292("Nested note")]);
  $_mb_302(a, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), "path")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("First note 東京 😀\nSecond line")]);
  const b = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }], 1)));
  $_mb_302(b, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(b, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Nested note")]);
  $_mb_302(b, "edit", [$_mb_292("")]);
  $_mb_302(b, "save", []);
  const c = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }], 1)));
  $_mb_302(c, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(c, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("")]);
  return $_mb_454();
}
function $_mb_483() {
  const a = $_mb_481($_mb_454());
  $_mb_302(a, "edit", [$_mb_292("Aurora private note")]);
  $_mb_302(a, "save", []);
  const b = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }, { _0: "href", _1: $_mb_292("https://example.test/library/other/__moonbook/notebook.html") }], 2)));
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(b, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("")]);
  $_mb_302(b, "edit", [$_mb_292("Other book note")]);
  $_mb_302(b, "save", []);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289(a, "store"), "size"), $_mb_291(2)]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289($_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }], 1))), "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Aurora private note")]);
  return $_mb_454();
}
function $_mb_484(_state) {
  const _State_0 = _state;
  const a = _State_0._1;
  const _cont_param = _State_0._0;
  $_mb_302($_mb_278, "ok", [$_mb_302(_cont_param, "includes", [$_mb_292("Source: intro.md")])]);
  $_mb_302($_mb_278, "ok", [$_mb_286($_mb_463($_mb_302(_cont_param, "indexOf", [$_mb_292("Source: intro.md")])) < $_mb_463($_mb_302(_cont_param, "indexOf", [$_mb_292("Source: nested/README.md")])))]);
  $_mb_302($_mb_278, "ok", [$_mb_302(_cont_param, "includes", [$_mb_292("> &lt;script&gt;bad()&lt;/script&gt;\n> 東京 &amp; complete")])]);
  $_mb_302($_mb_278, "ok", [$_mb_302(_cont_param, "includes", [$_mb_292("Personal reader notes; not reviewed book claims.")])]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289($_mb_289(a, "body"), "children"), "at", [$_mb_458(-$_mb_463($_mb_291(1)))]), "download"), $_mb_292("reading-notes.md")]);
  $_mb_302($_mb_278, "deepEqual", [$_mb_289(a, "revoked"), $_mb_307([$_mb_292("blob:reading-notes")])]);
  if ($_mb_296($_mb_288($_mb_289($_mb_290("process"), "argv"), $_mb_291(3)))) {
    $_mb_297($_mb_329, [$_mb_288($_mb_289($_mb_290("process"), "argv"), $_mb_291(3)), _cont_param]);
  }
  return new $_mb_55(new $_mb_48($_mb_454()));
}
function $_mb_485() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    $_mb_302(a, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]);
    $_mb_302(a, "edit", [$_mb_292("Nested note")]);
    $_mb_302(a, "save", []);
    $_mb_302(a, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), "path")]);
    $_mb_302(a, "edit", [$_mb_292("<script>bad()</script>\n東京 & complete")]);
    const _bind$3 = $_mb_479($_mb_302(a, "export", []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_484(new $_mb_97(_cont_param, a));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_484(new $_mb_97(_payload, a));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_486(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._3;
        const _bind$3 = _$42$for_1._2;
        const _bind$4 = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const options = _bind$3[_];
          const a = $_mb_481(options);
          $_mb_302(a, "edit", [$_mb_292("Keep this during failure")]);
          $_mb_302(a, "save", []);
          $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-status")]), "textContent"), $_mb_303("RegExp", [$_mb_292("tab only"), $_mb_292("")])]);
          const _bind$5 = $_mb_479($_mb_302(a, "export", []), (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$6 = $_mb_486(_cont, new $_mb_100(_cont_param, a, _, _bind$4, _bind$3, _err_cont));
              let _tmp$3;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$3 = _ok._0;
              } else {
                const _err$2 = _bind$6;
                _err = _err$2._0;
                break _L$2;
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
            _tmp$2 = new $_mb_100(_payload, a, _, _bind$4, _bind$3, _err_cont);
            continue _L;
          } else {
            return new $_mb_55($_mb_47);
          }
        } else {
          _tmp$2 = new $_mb_98(undefined);
          continue _L;
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const _bind$5 = _State_2._4;
        const _bind$6 = _State_2._3;
        const _$2 = _State_2._2;
        const a = _State_2._1;
        const _cont_param = _State_2._0;
        $_mb_302($_mb_278, "ok", [$_mb_302(_cont_param, "includes", [$_mb_292("Keep this during failure")])]);
        const prevented = new $_mb_101($_mb_286(false));
        const event = $_mb_306(new $_mb_3([{ _0: "preventDefault", _1: $_mb_292(() => {
          prevented.val = $_mb_286(true);
          prevented.val;
          return $_mb_454();
        }) }], 1));
        $_mb_297($_mb_302($_mb_289(a, "windowEvents"), "get", [$_mb_292("beforeunload")]), [event]);
        $_mb_302($_mb_278, "equal", [prevented.val, $_mb_286(true)]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289(a, "store"), "size"), $_mb_291(0)]);
        _tmp$2 = new $_mb_99(_$2 + 1 | 0, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
    }
  }
}
function $_mb_487() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const _bind$3 = $_mb_464($_mb_307([$_mb_306(new $_mb_3([{ _0: "failRead", _1: $_mb_286(true) }], 1)), $_mb_306(new $_mb_3([{ _0: "failWrite", _1: $_mb_286(true) }], 1))]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    return $_mb_486(_cont, new $_mb_99(0, _bind$4, _bind$5, _err_cont));
  }));
}
function $_mb_488(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._3;
        const _bind$3 = _$42$for_1._2;
        const _bind$4 = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const raw = _bind$3[_];
          const key = $_mb_292("moonbook.reader-notebook.v1:https://example.test/library/aurora/");
          const store = $_mb_303("Map", [$_mb_307([$_mb_307([key, raw])])]);
          const a = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: store }], 1)));
          $_mb_302(a, "edit", [$_mb_292("Temporary note")]);
          $_mb_302(a, "save", []);
          $_mb_302($_mb_278, "equal", [$_mb_302(store, "get", [key]), raw]);
          const _bind$5 = $_mb_479($_mb_302(a, "export", []), (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$6 = $_mb_488(_cont, new $_mb_104(_cont_param, _, _bind$4, _bind$3, _err_cont));
              let _tmp$3;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$3 = _ok._0;
              } else {
                const _err$2 = _bind$6;
                _err = _err$2._0;
                break _L$2;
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
            _tmp$2 = new $_mb_104(_payload, _, _bind$4, _bind$3, _err_cont);
            continue _L;
          } else {
            return new $_mb_55($_mb_47);
          }
        } else {
          _tmp$2 = new $_mb_102(undefined);
          continue _L;
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._4;
        const _bind$5 = _State_2._3;
        const _bind$6 = _State_2._2;
        const _$2 = _State_2._1;
        const _cont_param = _State_2._0;
        $_mb_302($_mb_278, "ok", [$_mb_302(_cont_param, "includes", [$_mb_292("Temporary note")])]);
        _tmp$2 = new $_mb_103(_$2 + 1 | 0, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
    }
  }
}
function $_mb_489() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const _bind$3 = $_mb_464($_mb_307([$_mb_292("{broken"), $_mb_292("{\"version\":2,\"notes\":[]}"), $_mb_292("{\"version\":1,\"notes\":[[1,\"wrong\"]]}")]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    return $_mb_488(_cont, new $_mb_103(0, _bind$4, _bind$5, _err_cont));
  }));
}
function $_mb_490(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  $_mb_302($_mb_278, "ok", [$_mb_302(_cont_param, "includes", [$_mb_292("Removed chapter: nested/README.md")])]);
  $_mb_302($_mb_278, "ok", [$_mb_302(_cont_param, "includes", [$_mb_292("Earlier context")])]);
  return new $_mb_55(new $_mb_48($_mb_454()));
}
function $_mb_491() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    $_mb_302(a, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]);
    $_mb_302(a, "edit", [$_mb_292("Earlier context")]);
    $_mb_302(a, "save", []);
    const b = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }, { _0: "payload", _1: $_mb_465([$_mb_306(new $_mb_3([], 0)), $_mb_305, $_mb_306(new $_mb_3([{ _0: "pages", _1: $_mb_307([$_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0))]) }], 1))]) }], 2)));
    const _bind$3 = $_mb_479($_mb_302(b, "export", []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_490(new $_mb_105(_cont_param));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_490(new $_mb_105(_payload));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_492() {
  const a = $_mb_481($_mb_454());
  const b = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }], 1)));
  $_mb_302(a, "edit", [$_mb_292("First")]);
  $_mb_302(a, "save", []);
  $_mb_302(b, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]);
  $_mb_302(b, "edit", [$_mb_292("Second")]);
  $_mb_302(b, "save", []);
  $_mb_302(a, "edit", [$_mb_292("Updated first")]);
  $_mb_302(a, "save", []);
  const c = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }], 1)));
  $_mb_302(c, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(c, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Second")]);
  $_mb_302(c, "edit", [$_mb_292("")]);
  $_mb_302(c, "save", []);
  $_mb_302(a, "edit", [$_mb_292("Final first")]);
  $_mb_302(a, "save", []);
  const d = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }], 1)));
  $_mb_302(d, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(d, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("")]);
  return $_mb_454();
}
function $_mb_493(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  $_mb_302($_mb_278, "ok", [$_mb_302(_cont_param, "startsWith", [$_mb_292("# Reading notes:")])]);
  return new $_mb_55(new $_mb_48($_mb_454()));
}
function $_mb_494() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_306(new $_mb_3([{ _0: "payload", _1: $_mb_465([$_mb_306(new $_mb_3([], 0)), $_mb_305, $_mb_306(new $_mb_3([{ _0: "pages", _1: $_mb_307([]) }], 1))]) }], 1)));
    $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "disabled"), $_mb_286(true)]);
    $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-save")]), "disabled"), $_mb_286(true)]);
    $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-open")]), "hidden"), $_mb_286(true)]);
    const _bind$3 = $_mb_479($_mb_302(a, "export", []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_493(new $_mb_106(_cont_param));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_493(new $_mb_106(_payload));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_495(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._2;
        const text = _State_0._1;
        const _cont_param = _State_0._0;
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289($_mb_302(_arg, "parse", [_cont_param]), "notes"), "length"), $_mb_291(2), $_mb_292("repeat imports do not duplicate notes")]);
        if ($_mb_296($_mb_288($_mb_289($_mb_290("process"), "argv"), $_mb_291(4)))) {
          $_mb_297($_mb_329, [$_mb_288($_mb_289($_mb_290("process"), "argv"), $_mb_291(4)), text]);
        }
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._4;
        const _cont = _State_1._3;
        const reloaded = _State_1._2;
        const text$2 = _State_1._1;
        $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(reloaded, "ids"), "get", [$_mb_292("notebook-archive-summary")]), "textContent"), $_mb_303("RegExp", [$_mb_292("0 new, 2 identical, 0 conflicting"), $_mb_292("")])]);
        $_mb_302(reloaded, "apply", []);
        const _arg$2 = $_mb_290("JSON");
        const _bind$3 = $_mb_479($_mb_302(reloaded, "archive", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$4 = $_mb_495(new $_mb_107(_cont_param$2, text$2, _arg$2));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_107(_payload, text$2, _arg$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._4;
        const _cont$2 = _State_2._3;
        const reloaded$2 = _State_2._2;
        const text$3 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _bind$4 = $_mb_479($_mb_302(reloaded$2, "import", [_cont_param$2]), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$5 = $_mb_495(new $_mb_108(_cont_param$3, text$3, reloaded$2, _cont$2, _err_cont$2));
            let _tmp$5;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_108(_payload, text$3, reloaded$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._4;
        const _cont$3 = _State_3._3;
        const b = _State_3._2;
        const text$4 = _State_3._1;
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289(b, "store"), "size"), $_mb_291(0), $_mb_292("preview is non-mutating")]);
        $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(b, "ids"), "get", [$_mb_292("notebook-archive-summary")]), "textContent"), $_mb_303("RegExp", [$_mb_292("2 new"), $_mb_292("")])]);
        $_mb_302(b, "apply", []);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(b, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Unsaved 東京\nline two")]);
        $_mb_302(b, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(b, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Nested 😀\r\nContext & <script>literal</script>")]);
        $_mb_302(b, "edit", [$_mb_292("Revised after transfer")]);
        $_mb_302(b, "save", []);
        const reloaded$3 = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(b, "store") }, { _0: "href", _1: $_mb_292("https://other.test/moved/__moonbook/notebook.html") }], 2)));
        $_mb_302(reloaded$3, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(reloaded$3, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Revised after transfer")]);
        const _bind$5 = $_mb_479($_mb_302(b, "archive", []), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$6 = $_mb_495(new $_mb_109(_cont_param$3, text$4, reloaded$3, _cont$3, _err_cont$3));
            let _tmp$7;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$8 = _tmp$7;
            if (_tmp$8.$tag === 1) {
              const _Some = _tmp$8;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_109(_payload, text$4, reloaded$3, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._4;
        const _cont$4 = _State_4._3;
        const before = _State_4._2;
        const a = _State_4._1;
        const _cont_param$3 = _State_4._0;
        $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before, $_mb_292("archive export does not implicitly save a draft")]);
        const payload = $_mb_302($_mb_290("JSON"), "parse", [_cont_param$3]);
        $_mb_302($_mb_278, "equal", [$_mb_289(payload, "format"), $_mb_292("moonbook.reader-notebook-archive")]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289(payload, "notes"), "length"), $_mb_291(2)]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289($_mb_289(a, "body"), "children"), "at", [$_mb_458(-$_mb_463($_mb_291(1)))]), "download"), $_mb_292("reading-notebook.json")]);
        $_mb_302($_mb_278, "ok", [$_mb_286(!$_mb_296($_mb_302(_cont_param$3, "includes", [$_mb_292("https://example.test/")]))), $_mb_292("no browser URL is exported")]);
        const b$2 = $_mb_481($_mb_306(new $_mb_3([{ _0: "href", _1: $_mb_292("https://other.test/moved/__moonbook/notebook.html") }], 1)));
        const _bind$6 = $_mb_479($_mb_302(b$2, "import", [_cont_param$3]), (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$7 = $_mb_495(new $_mb_110(_cont_param$4, _cont_param$3, b$2, _cont$4, _err_cont$4));
            let _tmp$9;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$10 = _tmp$9;
            if (_tmp$10.$tag === 1) {
              const _Some = _tmp$10;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$9;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$9 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$10 = _tmp$9;
        if (_tmp$10.$tag === 1) {
          const _Some = _tmp$10;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_110(_payload, _cont_param$3, b$2, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
    }
  }
}
function $_mb_496() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    $_mb_302(a, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]);
    $_mb_302(a, "edit", [$_mb_292("Nested 😀\r\nContext & <script>literal</script>")]);
    $_mb_302(a, "save", []);
    $_mb_302(a, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), "path")]);
    $_mb_302(a, "edit", [$_mb_292("Unsaved 東京\nline two")]);
    const before = $_mb_297($_mb_318, [a]);
    const _bind$3 = $_mb_479($_mb_302(a, "archive", []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_495(new $_mb_111(_cont_param, a, before, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_495(new $_mb_111(_payload, a, before, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_497(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _cont_param = _State_0._0;
        $_mb_302($_mb_278, "ok", [$_mb_302(_cont_param, "includes", [$_mb_292("Old note edited")])]);
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const a = _State_1._1;
        const _cont_param$2 = _State_1._0;
        $_mb_302($_mb_278, "ok", [$_mb_302(_cont_param$2, "includes", [$_mb_292("Removed chapter: older.md")])]);
        const _bind$3 = $_mb_479($_mb_302(a, "export", []), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$4 = $_mb_497(new $_mb_112(_cont_param$3));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_112(_payload);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._4;
        const _cont$2 = _State_2._3;
        const before = _State_2._2;
        const a$2 = _State_2._1;
        $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a$2]), before]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a$2, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Current nested draft")]);
        $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(a$2, "ids"), "get", [$_mb_292("notebook-archive-summary")]), "textContent"), $_mb_303("RegExp", [$_mb_292("1 new, 0 identical, 2 conflicting"), $_mb_292("")])]);
        const fields = $_mb_289($_mb_302($_mb_289(a$2, "ids"), "get", [$_mb_292("notebook-archive-conflicts")]), "children");
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_288($_mb_289($_mb_288(fields, $_mb_291(0)), "children"), $_mb_291(4)), "textContent"), $_mb_292("Imported <img onerror=\"bad()\">")]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_288($_mb_302(a$2, "choices", []), $_mb_291(0)), "value"), $_mb_292("keep")]);
        $_mb_466($_mb_288($_mb_302(a$2, "choices", []), $_mb_291(0)), "value", $_mb_292("import"));
        $_mb_302(a$2, "apply", []);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a$2, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Current nested draft")]);
        $_mb_302(a$2, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), "path")]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a$2, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Imported <img onerror=\"bad()\">")]);
        $_mb_302(a$2, "select", [$_mb_292("older.md")]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a$2, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Retained old note")]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a$2, "ids"), "get", [$_mb_292("notebook-open")]), "hidden"), $_mb_286(true)]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a$2, "ids"), "get", [$_mb_292("notebook-note")]), "disabled"), $_mb_286(false)]);
        $_mb_302(a$2, "edit", [$_mb_292("Old note edited")]);
        $_mb_302(a$2, "save", []);
        const _bind$4 = $_mb_479($_mb_302(a$2, "export", []), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$5 = $_mb_497(new $_mb_113(_cont_param$3, a$2, _cont$2, _err_cont$2));
            let _tmp$5;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_113(_payload, a$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
    }
  }
}
function $_mb_498() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    $_mb_302(a, "edit", [$_mb_292("Current first")]);
    $_mb_302(a, "save", []);
    $_mb_302(a, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]);
    $_mb_302(a, "edit", [$_mb_292("Current nested draft")]);
    const before = $_mb_297($_mb_318, [a]);
    const text = $_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), "path"), $_mb_292("Imported <img onerror=\"bad()\">")]), $_mb_307([$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path"), $_mb_292("Imported nested")]), $_mb_307([$_mb_292("older.md"), $_mb_292("Retained old note")])]), $_mb_292("<script>not executed</script>")]);
    const _bind$3 = $_mb_479($_mb_302(a, "import", [text]), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_497(new $_mb_114(_cont_param, a, before, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_497(new $_mb_114(_payload, a, before, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_499(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._1;
        const _cont_param = _State_0._0;
        const notes = $_mb_303("Map", [$_mb_289($_mb_302(_arg, "parse", [_cont_param]), "notes")]);
        $_mb_302($_mb_278, "equal", [$_mb_302(notes, "get", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), "path")]), $_mb_292("Unrelated saved note")]);
        $_mb_302($_mb_278, "equal", [$_mb_302(notes, "get", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]), $_mb_292("Unsaved unchanged")]);
        $_mb_302($_mb_278, "equal", [$_mb_302(notes, "get", [$_mb_292("old.md")]), $_mb_292("Incoming")]);
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const a = _State_1._1;
        $_mb_302(a, "apply", []);
        const _arg$2 = $_mb_290("JSON");
        const _bind$3 = $_mb_479($_mb_302(a, "archive", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$4 = $_mb_499(new $_mb_115(_cont_param$2, _arg$2));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_115(_payload, _arg$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._4;
        const _cont$2 = _State_2._3;
        const before = _State_2._2;
        const a$2 = _State_2._1;
        $_mb_302(a$2, "cancel", []);
        $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a$2]), before]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a$2, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Unsaved unchanged")]);
        $_mb_302(a$2, "apply", []);
        $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a$2]), before]);
        const _bind$4 = $_mb_479($_mb_302(a$2, "import", [$_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_292("old.md"), $_mb_292("Incoming")])])])]), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$5 = $_mb_499(new $_mb_116(_cont_param$2, a$2, _cont$2, _err_cont$2));
            let _tmp$5;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_116(_payload, a$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
    }
  }
}
function $_mb_500() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    $_mb_302(a, "edit", [$_mb_292("Unrelated saved note")]);
    $_mb_302(a, "save", []);
    $_mb_302(a, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]);
    $_mb_302(a, "edit", [$_mb_292("Unsaved unchanged")]);
    const before = $_mb_297($_mb_318, [a]);
    const _bind$3 = $_mb_479($_mb_302(a, "import", [$_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_292("old.md"), $_mb_292("Incoming")])])])]), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_499(new $_mb_117(_cont_param, a, before, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_499(new $_mb_117(_payload, a, before, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_501(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._3;
        const _bind$3 = _$42$for_1._2;
        const _bind$4 = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const change = _bind$3[_];
          const a = $_mb_481($_mb_454());
          $_mb_302(a, "edit", [$_mb_292("Before")]);
          $_mb_302(a, "save", []);
          const _bind$5 = $_mb_479($_mb_302(a, "import", [$_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), "path"), $_mb_292("Incoming")])])])]), (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$6 = $_mb_501(_cont, new $_mb_120(_cont_param, change, a, _, _bind$4, _bind$3, _err_cont));
              let _tmp$3;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$3 = _ok._0;
              } else {
                const _err$2 = _bind$6;
                _err = _err$2._0;
                break _L$2;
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
            _tmp$2 = new $_mb_120(_payload, change, a, _, _bind$4, _bind$3, _err_cont);
            continue _L;
          } else {
            return new $_mb_55($_mb_47);
          }
        } else {
          _tmp$2 = new $_mb_118(undefined);
          continue _L;
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._6;
        const _bind$5 = _State_2._5;
        const _bind$6 = _State_2._4;
        const _$2 = _State_2._3;
        const a = _State_2._2;
        const change = _State_2._1;
        $_mb_466($_mb_288($_mb_302(a, "choices", []), $_mb_291(0)), "value", $_mb_292("import"));
        if ($_mb_296($_mb_286($_mb_287(change, $_mb_292("draft"))))) {
          $_mb_302(a, "edit", [$_mb_292("New draft")]);
        } else {
          const b = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }], 1)));
          $_mb_302(b, "edit", [$_mb_296($_mb_286($_mb_287(change, $_mb_292("other tab")))) ? $_mb_292("Other tab edit") : $_mb_292("")]);
          $_mb_302(b, "save", []);
        }
        const before = $_mb_297($_mb_318, [a]);
        $_mb_302(a, "apply", []);
        $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
        $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-archive-summary")]), "textContent"), $_mb_303("RegExp", [$_mb_292("Notes changed since the preview"), $_mb_292("")])]);
        if ($_mb_296($_mb_289($_mb_302(a, "choices", []), "length"))) {
          $_mb_302($_mb_278, "equal", [$_mb_289($_mb_288($_mb_302(a, "choices", []), $_mb_291(0)), "value"), $_mb_292("keep")]);
        }
        $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-archive-all")]), "click", []);
        $_mb_302(a, "apply", []);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_296($_mb_286($_mb_287(change, $_mb_292("draft")))) ? $_mb_292("New draft") : $_mb_296($_mb_286($_mb_287(change, $_mb_292("other tab")))) ? $_mb_292("Other tab edit") : $_mb_292("Incoming")]);
        _tmp$2 = new $_mb_119(_$2 + 1 | 0, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
    }
  }
}
function $_mb_502() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const _bind$3 = $_mb_464($_mb_307([$_mb_292("draft"), $_mb_292("other tab"), $_mb_292("other tab deletion")]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    return $_mb_501(_cont, new $_mb_119(0, _bind$4, _bind$5, _err_cont));
  }));
}
function $_mb_503(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._5;
        const _bind$3 = _$42$for_1._4;
        const _bind$4 = _$42$for_1._3;
        const before = _$42$for_1._2;
        const a = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const text = _bind$3[_];
          const _bind$5 = $_mb_479($_mb_302(a, "import", [text]), (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$6 = $_mb_503(_cont, new $_mb_123(_cont_param, a, before, _, _bind$4, _bind$3, _err_cont));
              let _tmp$3;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$3 = _ok._0;
              } else {
                const _err$2 = _bind$6;
                _err = _err$2._0;
                break _L$2;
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
            _tmp$2 = new $_mb_123(_payload, a, before, _, _bind$4, _bind$3, _err_cont);
            continue _L;
          } else {
            return new $_mb_55($_mb_47);
          }
        } else {
          _tmp$2 = new $_mb_121(undefined);
          continue _L;
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._6;
        const _bind$5 = _State_2._5;
        const _bind$6 = _State_2._4;
        const _$2 = _State_2._3;
        const before$2 = _State_2._2;
        const a$2 = _State_2._1;
        $_mb_302($_mb_278, "match", [$_mb_297($_mb_317, [a$2]), $_mb_303("RegExp", [$_mb_292("Cannot import"), $_mb_292("")])]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a$2, "ids"), "get", [$_mb_292("notebook-archive-preview")]), "hidden"), $_mb_286(true)]);
        $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a$2]), before$2]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a$2, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Draft stays")]);
        _tmp$2 = new $_mb_122(_$2 + 1 | 0, a$2, before$2, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
    }
  }
}
function $_mb_504() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    $_mb_302(a, "edit", [$_mb_292("Saved")]);
    $_mb_302(a, "save", []);
    $_mb_302(a, "edit", [$_mb_292("Draft stays")]);
    const before = $_mb_297($_mb_318, [a]);
    const invalid = $_mb_307([$_mb_292("{broken"), $_mb_292("null"), $_mb_292("{}"), $_mb_302($_mb_290("JSON"), "stringify", [$_mb_306(new $_mb_3([{ _0: "format", _1: $_mb_292("moonbook.reader-notebook-archive") }, { _0: "version", _1: $_mb_291(2) }, { _0: "title", _1: $_mb_292("Book") }, { _0: "notes", _1: $_mb_307([]) }], 4))]), $_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_292("x.md"), $_mb_292("a")]), $_mb_307([$_mb_292("x.md"), $_mb_292("b")])])]), $_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_291(3), $_mb_292("number key")])])]), $_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_292("x"), $_mb_306(new $_mb_3([], 0))])])]), $_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_292(""), $_mb_292("empty path")])])]), $_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_302($_mb_292("x"), "repeat", [$_mb_291(4097)]), $_mb_292("bad path")])])]), $_mb_297($_mb_316, [$_mb_302($_mb_290("Array"), "from", [$_mb_306(new $_mb_3([{ _0: "length", _1: $_mb_291(10001) }], 1)), $_mb_292((__value, i) => $_mb_307([$_mb_322($_mb_292("x"), i), $_mb_292("note")]))])]), $_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_292("x"), $_mb_302($_mb_292("x"), "repeat", [$_mb_458($_mb_463($_mb_458($_mb_463($_mb_291(5)) * $_mb_463($_mb_291(1024)))) * $_mb_463($_mb_291(1024)))])])])])]);
    const _bind$3 = $_mb_464(invalid);
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    return $_mb_503(_cont, new $_mb_122(0, a, before, _bind$4, _bind$5, _err_cont));
  }));
}
function $_mb_505(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const a = _State_0._1;
        $_mb_302($_mb_278, "match", [$_mb_297($_mb_317, [a]), $_mb_303("RegExp", [$_mb_292("Cannot read file"), $_mb_292("")])]);
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _arg = _State_1._4;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const a$2 = _State_1._1;
        const _cont_param = _State_1._0;
        $_mb_302($_mb_278, "deepEqual", [$_mb_289($_mb_302(_arg, "parse", [_cont_param]), "notes"), $_mb_307([$_mb_307([$_mb_292("new.md"), $_mb_292("Newest")])])]);
        const _bind$3 = $_mb_479($_mb_302(a$2, "import", [$_mb_292(""), $_mb_306(new $_mb_3([{ _0: "text", _1: $_mb_292(() => $_mb_302($_mb_290("Promise"), "reject", [$_mb_303("Error", [$_mb_292("Cannot read file")])])) }], 1))]), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$4 = $_mb_505(new $_mb_124(_cont_param$2, a$2));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_124(_payload, a$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._3;
        const _cont$2 = _State_2._2;
        const a$3 = _State_2._1;
        $_mb_302(a$3, "apply", []);
        const _arg$2 = $_mb_290("JSON");
        const _bind$4 = $_mb_479($_mb_302(a$3, "archive", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$5 = $_mb_505(new $_mb_125(_cont_param$2, a$3, _cont$2, _err_cont$2, _arg$2));
            let _tmp$5;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_125(_payload, a$3, _cont$2, _err_cont$2, _arg$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._5;
        const _cont$3 = _State_3._4;
        const slow2 = _State_3._3;
        const finish = _State_3._2;
        const a$4 = _State_3._1;
        $_mb_297(finish.val, [$_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_292("stale.md"), $_mb_292("Stale")])])])]);
        const _bind$5 = $_mb_479(slow2, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$6 = $_mb_505(new $_mb_126(_cont_param$2, a$4, _cont$3, _err_cont$3));
            let _tmp$7;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$8 = _tmp$7;
            if (_tmp$8.$tag === 1) {
              const _Some = _tmp$8;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_126(_payload, a$4, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._4;
        const _cont$4 = _State_4._3;
        const finish$2 = _State_4._2;
        const a$5 = _State_4._1;
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a$5, "ids"), "get", [$_mb_292("notebook-archive-preview")]), "hidden"), $_mb_286(true)]);
        const slow2$2 = $_mb_302(a$5, "import", [$_mb_292(""), $_mb_306(new $_mb_3([{ _0: "size", _1: $_mb_291(1) }, { _0: "text", _1: $_mb_292(() => $_mb_303("Promise", [$_mb_292((resolve) => {
          finish$2.val = resolve;
          finish$2.val;
          return $_mb_454();
        })])) }], 2))]);
        const _bind$6 = $_mb_479($_mb_302(a$5, "import", [$_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_292("new.md"), $_mb_292("Newest")])])])]), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$7 = $_mb_505(new $_mb_127(_cont_param$2, a$5, finish$2, slow2$2, _cont$4, _err_cont$4));
            let _tmp$9;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$10 = _tmp$9;
            if (_tmp$10.$tag === 1) {
              const _Some = _tmp$10;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$9;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$9 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$10 = _tmp$9;
        if (_tmp$10.$tag === 1) {
          const _Some = _tmp$10;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_127(_payload, a$5, finish$2, slow2$2, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
    }
  }
}
function $_mb_506() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    const finish = new $_mb_101($_mb_454());
    const slow = $_mb_302(a, "import", [$_mb_292(""), $_mb_306(new $_mb_3([{ _0: "size", _1: $_mb_291(1) }, { _0: "text", _1: $_mb_292(() => $_mb_303("Promise", [$_mb_292((resolve) => {
      finish.val = resolve;
      finish.val;
      return $_mb_454();
    })])) }], 2))]);
    $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-archive-preview")]), "hidden"), $_mb_286(false)]);
    $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-archive-apply")]), "disabled"), $_mb_286(true)]);
    $_mb_302(a, "cancel", []);
    $_mb_297(finish.val, [$_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_292("cancelled.md"), $_mb_292("Must not appear")])])])]);
    const _bind$3 = $_mb_479(slow, (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_505(new $_mb_128(_cont_param, a, finish, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_505(new $_mb_128(_payload, a, finish, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_507(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const a = _State_0._2;
        const key = _State_0._1;
        $_mb_302($_mb_289(a, "store"), "set", [key, $_mb_292("{corrupt while previewing")]);
        $_mb_302(a, "apply", []);
        $_mb_302($_mb_278, "equal", [$_mb_302($_mb_289(a, "store"), "get", [key]), $_mb_292("{corrupt while previewing")]);
        $_mb_302($_mb_278, "match", [$_mb_297($_mb_317, [a]), $_mb_303("RegExp", [$_mb_292("tab only"), $_mb_292("")])]);
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const key$2 = _State_1._1;
        const a$2 = $_mb_481($_mb_454());
        $_mb_302(a$2, "edit", [$_mb_292("Local")]);
        $_mb_302(a$2, "save", []);
        const _bind$3 = $_mb_479($_mb_302(a$2, "import", [$_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_292("new.md"), $_mb_292("Incoming")])])])]), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$4 = $_mb_507(new $_mb_129(_cont_param, key$2, a$2));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_129(_payload, key$2, a$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      case 2: {
        const _$42$for_2 = _state$2;
        const _err_cont$2 = _$42$for_2._5;
        const _cont$2 = _$42$for_2._4;
        const _bind$4 = _$42$for_2._3;
        const _bind$5 = _$42$for_2._2;
        const key$3 = _$42$for_2._1;
        const _ = _$42$for_2._0;
        if (_ < _bind$5) {
          const options = _bind$4[_];
          const a$3 = $_mb_481(options);
          const before = $_mb_297($_mb_318, [a$3]);
          const _bind$6 = $_mb_479($_mb_302(a$3, "import", [$_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), "path"), $_mb_292("Recoverable note")])])])]), (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$7 = $_mb_507(new $_mb_133(_cont_param, key$3, a$3, before, _, _bind$5, _bind$4, _cont$2, _err_cont$2));
              let _tmp$5;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _tmp$5 = _ok._0;
              } else {
                const _err$2 = _bind$7;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$6 = _tmp$5;
              if (_tmp$6.$tag === 1) {
                const _Some = _tmp$6;
                const _payload = _Some._0;
                _cont$2(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$2(_err);
          }, _err_cont$2);
          let _tmp$5;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$5 = _ok._0;
          } else {
            return _bind$6;
          }
          const _tmp$6 = _tmp$5;
          if (_tmp$6.$tag === 1) {
            const _Some = _tmp$6;
            const _payload = _Some._0;
            _tmp$2 = new $_mb_133(_payload, key$3, a$3, before, _, _bind$5, _bind$4, _cont$2, _err_cont$2);
            continue _L;
          } else {
            return new $_mb_55($_mb_47);
          }
        } else {
          _tmp$2 = new $_mb_130(undefined, key$3, _cont$2, _err_cont$2);
          continue _L;
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _arg = _State_3._7;
        const _err_cont$3 = _State_3._6;
        const _cont$3 = _State_3._5;
        const _bind$6 = _State_3._4;
        const _bind$7 = _State_3._3;
        const _$2 = _State_3._2;
        const key$4 = _State_3._1;
        const _cont_param = _State_3._0;
        $_mb_302($_mb_278, "deepEqual", [$_mb_289($_mb_302(_arg, "parse", [_cont_param]), "notes"), $_mb_307([$_mb_307([$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), "path"), $_mb_292("Recoverable note")])])]);
        _tmp$2 = new $_mb_131(_$2 + 1 | 0, key$4, _bind$7, _bind$6, _cont$3, _err_cont$3);
        continue _L;
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._8;
        const _cont$4 = _State_4._7;
        const _bind$8 = _State_4._6;
        const _bind$9 = _State_4._5;
        const _$3 = _State_4._4;
        const before = _State_4._3;
        const a$3 = _State_4._2;
        const key$5 = _State_4._1;
        $_mb_302(a$3, "apply", []);
        $_mb_302($_mb_278, "match", [$_mb_297($_mb_317, [a$3]), $_mb_303("RegExp", [$_mb_292("tab only"), $_mb_292("")])]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a$3, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Recoverable note")]);
        $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a$3]), before]);
        const _arg$2 = $_mb_290("JSON");
        const _bind$10 = $_mb_479($_mb_302(a$3, "archive", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$11 = $_mb_507(new $_mb_132(_cont_param$2, key$5, _$3, _bind$9, _bind$8, _cont$4, _err_cont$4, _arg$2));
            let _tmp$5;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$11;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$5;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$5 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_132(_payload, key$5, _$3, _bind$9, _bind$8, _cont$4, _err_cont$4, _arg$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
    }
  }
}
function $_mb_508() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const key = $_mb_292("moonbook.reader-notebook.v1:https://example.test/library/aurora/");
    const _bind$3 = $_mb_464($_mb_307([$_mb_306(new $_mb_3([{ _0: "failRead", _1: $_mb_286(true) }], 1)), $_mb_306(new $_mb_3([{ _0: "failWrite", _1: $_mb_286(true) }], 1)), $_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_303("Map", [$_mb_307([$_mb_307([key, $_mb_292("{broken")])])]) }], 1))]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    return $_mb_507(new $_mb_131(0, key, _bind$4, _bind$5, _cont, _err_cont));
  }));
}
function $_mb_509(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const a = _State_0._1;
      $_mb_302(a, "apply", []);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "disabled"), $_mb_286(false)]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Recover me")]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-open")]), "hidden"), $_mb_286(true)]);
      const b = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }, { _0: "payload", _1: $_mb_465([$_mb_306(new $_mb_3([], 0)), $_mb_305, $_mb_306(new $_mb_3([{ _0: "pages", _1: $_mb_307([]) }], 1))]) }], 2)));
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(b, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Recover me")]);
      return new $_mb_55(new $_mb_48($_mb_454()));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._3;
      const _cont = _State_1._2;
      const a = _State_1._1;
      $_mb_302(a, "apply", []);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "disabled"), $_mb_286(true)]);
      const _bind$3 = $_mb_479($_mb_302(a, "import", [$_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_292("gone.md"), $_mb_292("Recover me")])])])]), (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = $_mb_509(new $_mb_134(_cont_param, a));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      if (_tmp$4.$tag === 1) {
        const _Some = _tmp$4;
        const _payload = _Some._0;
        _tmp$2 = new $_mb_134(_payload, a);
        continue;
      } else {
        return new $_mb_55($_mb_47);
      }
    }
  }
}
function $_mb_510() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_306(new $_mb_3([{ _0: "payload", _1: $_mb_465([$_mb_306(new $_mb_3([], 0)), $_mb_305, $_mb_306(new $_mb_3([{ _0: "pages", _1: $_mb_307([]) }], 1))]) }], 1)));
    const _bind$3 = $_mb_479($_mb_302(a, "import", [$_mb_297($_mb_316, [$_mb_307([])])]), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_509(new $_mb_135(_cont_param, a, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_509(new $_mb_135(_payload, a, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_511(app, value, arg_2) {
  const filter = $_mb_312(arg_2, () => $_mb_292("all"));
  $_mb_466($_mb_302($_mb_289(app, "ids"), "get", [$_mb_292("notebook-query")]), "value", value);
  $_mb_466($_mb_302($_mb_289(app, "ids"), "get", [$_mb_292("notebook-filter")]), "value", filter);
  $_mb_302($_mb_302($_mb_289(app, "ids"), "get", [$_mb_292("notebook-query")]), "fire", [$_mb_292("input")]);
  return $_mb_297($_mb_325, [app]);
}
function $_mb_512() {
  const a = $_mb_481($_mb_454());
  $_mb_302(a, "edit", [$_mb_322($_mb_302($_mb_292("Long context "), "repeat", [$_mb_291(50)]), $_mb_292("東京 needle"))]);
  $_mb_302(a, "save", []);
  $_mb_302(a, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]);
  $_mb_302(a, "edit", [$_mb_292("Other note")]);
  $_mb_302(a, "save", []);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_511(a, $_mb_292("INTRO needle 東京"), $_mb_454()), "length"), $_mb_291(1)]);
  $_mb_302($_mb_278, "match", [$_mb_289($_mb_288($_mb_289($_mb_288($_mb_297($_mb_325, [a]), $_mb_291(0)), "children"), $_mb_291(2)), "textContent"), $_mb_303("RegExp", [$_mb_292("needle"), $_mb_292("")])]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_511(a, $_mb_292("NESTED readme.md"), $_mb_454()), "length"), $_mb_291(1)]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_511(a, $_mb_292("absent"), $_mb_454()), "length"), $_mb_291(0)]);
  $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-matches-status")]), "textContent"), $_mb_303("RegExp", [$_mb_292("No matches"), $_mb_292("")])]);
  $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-query-clear")]), "click", []);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_297($_mb_325, [a]), "length"), $_mb_291(2)]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-query")]), "focused"), $_mb_286(true)]);
  return $_mb_454();
}
function $_mb_513() {
  const a = $_mb_481($_mb_454());
  $_mb_302(a, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]);
  $_mb_302(a, "edit", [$_mb_292("Saved destination")]);
  $_mb_302(a, "save", []);
  $_mb_302(a, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), "path")]);
  $_mb_302(a, "edit", [$_mb_292("Unsaved new text")]);
  const before = $_mb_297($_mb_318, [a]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_511(a, $_mb_292("new"), $_mb_292("draft")), "length"), $_mb_291(1)]);
  $_mb_302($_mb_288($_mb_289($_mb_288($_mb_297($_mb_325, [a]), $_mb_291(0)), "children"), $_mb_291(0)), "click", []);
  $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Unsaved new text")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_511(a, $_mb_292("new"), $_mb_292("saved")), "length"), $_mb_291(0)]);
  $_mb_302($_mb_288($_mb_289($_mb_288($_mb_511(a, $_mb_292("destination"), $_mb_292("saved")), $_mb_291(0)), "children"), $_mb_291(0)), "click", []);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Saved destination")]);
  $_mb_302(a, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), "path")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Unsaved new text")]);
  return $_mb_454();
}
function $_mb_514() {
  const a = $_mb_481($_mb_454());
  $_mb_302(a, "edit", [$_mb_292("Saved text")]);
  $_mb_302(a, "save", []);
  const before = $_mb_297($_mb_318, [a]);
  $_mb_302(a, "edit", [$_mb_292("")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_511(a, $_mb_292(""), $_mb_454()), "length"), $_mb_291(0)]);
  $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
  $_mb_302(a, "save", []);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_297($_mb_325, [a]), "length"), $_mb_291(0)]);
  return $_mb_454();
}
function $_mb_515(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const a = _State_0._1;
      const _cont_param = _State_0._0;
      $_mb_302($_mb_278, "ok", [$_mb_302(_cont_param, "includes", [$_mb_292("old/<script>.md")])]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_511(a, $_mb_292("Edited"), $_mb_292("removed")), "length"), $_mb_291(1)]);
      return new $_mb_55(new $_mb_48($_mb_454()));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._3;
      const _cont = _State_1._2;
      const a = _State_1._1;
      $_mb_302(a, "apply", []);
      const row = $_mb_288($_mb_511(a, $_mb_292("unique"), $_mb_292("removed")), $_mb_291(0));
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_288($_mb_289(row, "children"), $_mb_291(2)), "textContent"), $_mb_292("<img onerror=attack()> unique")]);
      $_mb_302($_mb_288($_mb_289(row, "children"), $_mb_291(0)), "click", []);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-open")]), "hidden"), $_mb_286(true)]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-chapters")]), "value"), $_mb_292("old/<script>.md")]);
      $_mb_302(a, "edit", [$_mb_292("Edited legacy note")]);
      $_mb_302(a, "save", []);
      const _bind$3 = $_mb_479($_mb_302(a, "archive", []), (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = $_mb_515(new $_mb_136(_cont_param, a));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      if (_tmp$4.$tag === 1) {
        const _Some = _tmp$4;
        const _payload = _Some._0;
        _tmp$2 = new $_mb_136(_payload, a);
        continue;
      } else {
        return new $_mb_55($_mb_47);
      }
    }
  }
}
function $_mb_516() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    const _bind$3 = $_mb_479($_mb_302(a, "import", [$_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_292("old/<script>.md"), $_mb_292("<img onerror=attack()> unique")])])])]), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_515(new $_mb_137(_cont_param, a, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_515(new $_mb_137(_payload, a, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_517() {
  const a = $_mb_481($_mb_454());
  const b = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }], 1)));
  $_mb_302(a, "edit", [$_mb_292("My draft")]);
  $_mb_302(b, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]);
  $_mb_302(b, "edit", [$_mb_292("Other tab")]);
  $_mb_302(b, "save", []);
  $_mb_297($_mb_302($_mb_289(a, "windowEvents"), "get", [$_mb_292("storage")]), [$_mb_306(new $_mb_3([{ _0: "key", _1: $_mb_288($_mb_307($_mb_319([$_mb_320($_mb_302($_mb_290("Array"), "from", [$_mb_302($_mb_289(b, "store"), "keys", [])]))])), $_mb_291(0)) }], 1))]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_511(a, $_mb_292(""), $_mb_454()), "length"), $_mb_291(2)]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("My draft")]);
  const key = $_mb_288($_mb_307($_mb_319([$_mb_320($_mb_302($_mb_290("Array"), "from", [$_mb_302($_mb_289(b, "store"), "keys", [])]))])), $_mb_291(0));
  $_mb_302($_mb_289(b, "store"), "set", [key, $_mb_302($_mb_290("JSON"), "stringify", [$_mb_306(new $_mb_3([{ _0: "version", _1: $_mb_291(1) }, { _0: "notes", _1: $_mb_307([$_mb_307([$_mb_292("gone.md"), $_mb_292("Gone")])]) }], 2))])]);
  const stale = $_mb_288($_mb_511(a, $_mb_292("Gone"), $_mb_454()), $_mb_291(0));
  $_mb_302($_mb_289(b, "store"), "set", [key, $_mb_302($_mb_290("JSON"), "stringify", [$_mb_306(new $_mb_3([{ _0: "version", _1: $_mb_291(1) }, { _0: "notes", _1: $_mb_307([]) }], 2))])]);
  $_mb_302($_mb_288($_mb_289(stale, "children"), $_mb_291(0)), "click", []);
  $_mb_302($_mb_278, "match", [$_mb_297($_mb_317, [a]), $_mb_303("RegExp", [$_mb_292("no longer available"), $_mb_292("")])]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("My draft")]);
  return $_mb_454();
}
function $_mb_518() {
  const key = $_mb_292("moonbook.reader-notebook.v1:https://example.test/library/aurora/");
  const store = $_mb_303("Map", [$_mb_307([$_mb_307([key, $_mb_292("{bad")])])]);
  const a = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: store }], 1)));
  $_mb_302(a, "edit", [$_mb_292("Tab-only first")]);
  $_mb_302(a, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]);
  $_mb_302(a, "edit", [$_mb_292("Tab-only second")]);
  const row = $_mb_288($_mb_511(a, $_mb_292("first"), $_mb_454()), $_mb_291(0));
  $_mb_302($_mb_278, "match", [$_mb_289($_mb_288($_mb_289(row, "children"), $_mb_291(1)), "textContent"), $_mb_303("RegExp", [$_mb_292("Tab-only"), $_mb_292("")])]);
  $_mb_302($_mb_288($_mb_289(row, "children"), $_mb_291(0)), "click", []);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Tab-only first")]);
  $_mb_302($_mb_278, "equal", [$_mb_302(store, "get", [key]), $_mb_292("{bad")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_511(a, $_mb_292(""), $_mb_292("saved")), "length"), $_mb_291(0)]);
  return $_mb_454();
}
function $_mb_519() {
  const a = $_mb_481($_mb_454());
  $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-matches-status")]), "textContent"), $_mb_303("RegExp", [$_mb_292("No notes yet"), $_mb_292("")])]);
  $_mb_302(a, "edit", [$_mb_292("Current")]);
  $_mb_466($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-filter")]), "value", $_mb_292("removed"));
  $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-filter")]), "fire", [$_mb_292("change")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_297($_mb_325, [a]), "length"), $_mb_291(0)]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Current")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-chapters")]), "value"), $_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), "path")]);
  return $_mb_454();
}
function $_mb_520() {
  const a = $_mb_481($_mb_454());
  $_mb_302(a, "edit", [$_mb_292("Old text")]);
  $_mb_302(a, "save", []);
  const b = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }], 1)));
  $_mb_302(b, "edit", [$_mb_292("Updated remotely")]);
  $_mb_302(b, "save", []);
  $_mb_302($_mb_288($_mb_289($_mb_288($_mb_511(a, $_mb_292("remotely"), $_mb_454()), $_mb_291(0)), "children"), $_mb_291(0)), "click", []);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Updated remotely")]);
  return $_mb_454();
}
function $_mb_521(_state) {
  const _State_0 = _state;
  const _arg = _State_0._2;
  const a = _State_0._1;
  const _cont_param = _State_0._0;
  const exported = $_mb_302(_arg, "parse", [_cont_param]);
  $_mb_302($_mb_278, "deepEqual", [$_mb_289(exported, "notes"), $_mb_307([$_mb_307([$_mb_292("intro.md"), $_mb_292("First")]), $_mb_307([$_mb_292("nested/README.md"), $_mb_292("Second")])])]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289(a, "store"), "size"), $_mb_291(0)]);
  return new $_mb_55(new $_mb_48($_mb_454()));
}
function $_mb_522() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_306(new $_mb_3([{ _0: "failWrite", _1: $_mb_286(true) }], 1)));
    $_mb_302(a, "edit", [$_mb_292("First")]);
    $_mb_302(a, "save", []);
    $_mb_302(a, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]);
    $_mb_302(a, "edit", [$_mb_292("Second")]);
    $_mb_302($_mb_288($_mb_289($_mb_288($_mb_511(a, $_mb_292("First"), $_mb_454()), $_mb_291(0)), "children"), $_mb_291(0)), "click", []);
    const _arg = $_mb_290("JSON");
    const _bind$3 = $_mb_479($_mb_302(a, "archive", []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_521(new $_mb_138(_cont_param, a, _arg));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_521(new $_mb_138(_payload, a, _arg));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_523() {
  const source = $_mb_297($_mb_293, [$_mb_303("URL", [$_mb_292("../html/renderer_notebook.mbt"), $_mb_289($_mb_298, "url")]), $_mb_292("utf8")]);
  $_mb_302($_mb_278, "match", [source, $_mb_303("RegExp", [$_mb_292("notebook_bundle"), $_mb_292("")])]);
  const _bind$3 = $_mb_464($_mb_307([$_mb_292("notebook-query"), $_mb_292("notebook-filter")]));
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const id = _bind$5[_];
      $_mb_302($_mb_278, "ok", [$_mb_302(source, "includes", [$_mb_322($_mb_322($_mb_292("for=\""), id), $_mb_292("\""))])]);
      $_mb_302($_mb_278, "ok", [$_mb_302(source, "includes", [$_mb_322($_mb_322($_mb_292("id=\""), id), $_mb_292("\""))])]);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  $_mb_302($_mb_278, "ok", [$_mb_302(source, "includes", [$_mb_292("id=\"notebook-matches-status\" role=\"status\" aria-live=\"polite\"")])]);
  return $_mb_454();
}
function $_mb_524() {
  const a = $_mb_481($_mb_454());
  $_mb_302($_mb_278, "match", [$_mb_297($_mb_315, [a]), $_mb_303("RegExp", [$_mb_292("0 of 2 chapters"), $_mb_292("")])]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289(a, "store"), "size"), $_mb_291(0), $_mb_292("opening notebook does not write progress")]);
  $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-open")]), "click", []);
  $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_331, [a]), $_mb_306(new $_mb_3([{ _0: "version", _1: $_mb_291(1) }, { _0: "read", _1: $_mb_307([]) }, { _0: "last", _1: $_mb_292("intro.md") }], 3))]);
  $_mb_297($_mb_313, [a]);
  $_mb_302($_mb_278, "deepEqual", [$_mb_289($_mb_297($_mb_331, [a]), "read"), $_mb_307([$_mb_292("intro.md")])]);
  $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-read-toggle")]), "textContent"), $_mb_303("RegExp", [$_mb_292("unread"), $_mb_292("")])]);
  $_mb_297($_mb_313, [a]);
  $_mb_302($_mb_278, "deepEqual", [$_mb_289($_mb_297($_mb_331, [a]), "read"), $_mb_307([])]);
  $_mb_302($_mb_278, "equal", [$_mb_302($_mb_289(a, "store"), "has", [$_mb_292("moonbook.reader-notebook.v1:https://example.test/library/aurora/")]), $_mb_286(false)]);
  return $_mb_454();
}
function $_mb_525() {
  const a = $_mb_481($_mb_454());
  $_mb_302(a, "edit", [$_mb_292("Keep draft when advancing")]);
  $_mb_297($_mb_313, [a]);
  $_mb_297($_mb_314, [a]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-chapters")]), "value"), $_mb_292("nested/README.md")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("")]);
  $_mb_297($_mb_313, [a]);
  $_mb_302($_mb_278, "match", [$_mb_297($_mb_315, [a]), $_mb_303("RegExp", [$_mb_292("2 of 2.*All chapters"), $_mb_292("")])]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-next-unread")]), "disabled"), $_mb_286(true)]);
  $_mb_302(a, "select", [$_mb_292("intro.md")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Keep draft when advancing")]);
  $_mb_297($_mb_313, [a]);
  $_mb_302(a, "select", [$_mb_292("nested/README.md")]);
  $_mb_297($_mb_314, [a]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-chapters")]), "value"), $_mb_292("intro.md")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-next-unread")]), "disabled"), $_mb_286(false)]);
  return $_mb_454();
}
function $_mb_526() {
  const a = $_mb_481($_mb_454());
  $_mb_302(a, "select", [$_mb_292("nested/README.md")]);
  $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-open")]), "click", []);
  const b = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }], 1)));
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(b, "ids"), "get", [$_mb_292("notebook-chapters")]), "value"), $_mb_292("nested/README.md")]);
  $_mb_302(b, "select", [$_mb_292("intro.md")]);
  $_mb_302(b, "edit", [$_mb_292("Temporary introduction")]);
  $_mb_302($_mb_302($_mb_289(b, "ids"), "get", [$_mb_292("notebook-resume")]), "click", []);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(b, "ids"), "get", [$_mb_292("notebook-chapters")]), "value"), $_mb_292("nested/README.md")]);
  $_mb_302(b, "select", [$_mb_292("intro.md")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(b, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Temporary introduction")]);
  $_mb_302($_mb_278, "deepEqual", [$_mb_289($_mb_297($_mb_331, [b]), "read"), $_mb_307([]), $_mb_292("resume never implicitly marks a chapter read")]);
  return $_mb_454();
}
function $_mb_527() {
  const a = $_mb_481($_mb_454());
  $_mb_302(a, "select", [$_mb_292("nested/README.md")]);
  $_mb_297($_mb_313, [a]);
  $_mb_302(a, "select", [$_mb_292("intro.md")]);
  $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-open")]), "click", []);
  $_mb_302(a, "edit", [$_mb_292("Unsaved current chapter")]);
  $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-resume")]), "click", []);
  $_mb_297($_mb_314, [a]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Unsaved current chapter")]);
  $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-status")]), "textContent"), $_mb_303("RegExp", [$_mb_292("Unsaved note"), $_mb_292("")])]);
  return $_mb_454();
}
function $_mb_528() {
  const a = $_mb_481($_mb_454());
  $_mb_297($_mb_313, [a]);
  $_mb_302(a, "select", [$_mb_292("nested/README.md")]);
  $_mb_297($_mb_313, [a]);
  const other = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }, { _0: "href", _1: $_mb_292("https://example.test/other/__moonbook/notebook.html") }], 2)));
  $_mb_302($_mb_278, "match", [$_mb_297($_mb_315, [other]), $_mb_303("RegExp", [$_mb_292("0 of 2"), $_mb_292("")])]);
  const changed = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }, { _0: "payload", _1: $_mb_465([$_mb_306(new $_mb_3([], 0)), $_mb_305, $_mb_306(new $_mb_3([{ _0: "pages", _1: $_mb_307([$_mb_465([$_mb_306(new $_mb_3([], 0)), $_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), $_mb_306(new $_mb_3([{ _0: "title", _1: $_mb_292("New title") }], 1))]), $_mb_306(new $_mb_3([{ _0: "title", _1: $_mb_292("New") }, { _0: "path", _1: $_mb_292("new.md") }, { _0: "href", _1: $_mb_292("../new.html") }], 3))]) }], 1))]) }], 2)));
  $_mb_302($_mb_278, "match", [$_mb_297($_mb_315, [changed]), $_mb_303("RegExp", [$_mb_292("1 of 2"), $_mb_292("")])]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(changed, "ids"), "get", [$_mb_292("notebook-chapters")]), "value"), $_mb_292("intro.md")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(changed, "ids"), "get", [$_mb_292("notebook-resume")]), "disabled"), $_mb_286(true)]);
  $_mb_297($_mb_314, [changed]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(changed, "ids"), "get", [$_mb_292("notebook-chapters")]), "value"), $_mb_292("new.md")]);
  $_mb_302($_mb_278, "ok", [$_mb_302($_mb_289($_mb_297($_mb_331, [changed]), "read"), "includes", [$_mb_292("nested/README.md")]), $_mb_292("removed read identity is retained")]);
  return $_mb_454();
}
function $_mb_529() {
  const a = $_mb_481($_mb_454());
  const b = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }], 1)));
  $_mb_297($_mb_313, [a]);
  $_mb_302(b, "select", [$_mb_292("nested/README.md")]);
  $_mb_297($_mb_313, [b]);
  $_mb_302($_mb_278, "deepEqual", [$_mb_289($_mb_297($_mb_331, [b]), "read"), $_mb_307([$_mb_292("intro.md"), $_mb_292("nested/README.md")])]);
  $_mb_302(a, "edit", [$_mb_292("Draft during remote progress")]);
  $_mb_297($_mb_302($_mb_289(a, "windowEvents"), "get", [$_mb_292("storage")]), [$_mb_306(new $_mb_3([{ _0: "key", _1: $_mb_328 }], 1))]);
  $_mb_302($_mb_278, "match", [$_mb_297($_mb_315, [a]), $_mb_303("RegExp", [$_mb_292("2 of 2"), $_mb_292("")])]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-chapters")]), "value"), $_mb_292("intro.md")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Draft during remote progress")]);
  $_mb_297($_mb_313, [a]);
  $_mb_302($_mb_278, "deepEqual", [$_mb_289($_mb_297($_mb_331, [a]), "read"), $_mb_307([$_mb_292("nested/README.md")])]);
  $_mb_302($_mb_289(a, "store"), "delete", [$_mb_328]);
  $_mb_297($_mb_302($_mb_289(a, "windowEvents"), "get", [$_mb_292("storage")]), [$_mb_306(new $_mb_3([{ _0: "key", _1: $_mb_309 }], 1))]);
  $_mb_302($_mb_278, "match", [$_mb_297($_mb_315, [a]), $_mb_303("RegExp", [$_mb_292("0 of 2"), $_mb_292("")])]);
  return $_mb_454();
}
function $_mb_530() {
  const _bind$3 = $_mb_464($_mb_307([$_mb_306(new $_mb_3([{ _0: "failRead", _1: $_mb_286(true) }], 1)), $_mb_306(new $_mb_3([{ _0: "failWrite", _1: $_mb_286(true) }], 1))]));
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const options = _bind$5[_];
      const a = $_mb_481(options);
      $_mb_297($_mb_313, [a]);
      $_mb_297($_mb_314, [a]);
      $_mb_302($_mb_278, "match", [$_mb_297($_mb_315, [a]), $_mb_303("RegExp", [$_mb_292("1 of 2.*tab only"), $_mb_292("")])]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289(a, "store"), "size"), $_mb_291(0)]);
      const warned = new $_mb_101($_mb_286(false));
      $_mb_297($_mb_302($_mb_289(a, "windowEvents"), "get", [$_mb_292("beforeunload")]), [$_mb_306(new $_mb_3([{ _0: "preventDefault", _1: $_mb_292(() => {
        warned.val = $_mb_286(true);
        warned.val;
        return $_mb_454();
      }) }], 1))]);
      $_mb_302($_mb_278, "equal", [warned.val, $_mb_286(true)]);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_454();
}
function $_mb_531() {
  const _bind$3 = $_mb_464($_mb_307([$_mb_292("broken"), $_mb_292("{\"version\":2,\"read\":[],\"last\":\"\"}"), $_mb_292("{\"version\":1,\"read\":[\"intro.md\",\"intro.md\"],\"last\":\"\"}")]));
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const raw = _bind$5[_];
      const store = $_mb_303("Map", [$_mb_307([$_mb_307([$_mb_328, raw])])]);
      const a = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: store }], 1)));
      $_mb_302(a, "edit", [$_mb_292("Working note")]);
      $_mb_302(a, "save", []);
      $_mb_297($_mb_313, [a]);
      $_mb_297($_mb_314, [a]);
      $_mb_302($_mb_278, "equal", [$_mb_302(store, "get", [$_mb_328]), raw]);
      $_mb_302($_mb_278, "match", [$_mb_297($_mb_315, [a]), $_mb_303("RegExp", [$_mb_292("1 of 2.*tab only"), $_mb_292("")])]);
      $_mb_302(a, "select", [$_mb_292("intro.md")]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Working note")]);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_454();
}
function $_mb_532(_state) {
  const _State_0 = _state;
  const b = _State_0._1;
  $_mb_302(b, "apply", []);
  $_mb_302(b, "select", [$_mb_292("removed.md")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(b, "ids"), "get", [$_mb_292("notebook-read-toggle")]), "disabled"), $_mb_286(true)]);
  $_mb_297($_mb_313, [b]);
  $_mb_302($_mb_278, "equal", [$_mb_302($_mb_289(b, "store"), "has", [$_mb_328]), $_mb_286(false)]);
  $_mb_297($_mb_314, [b]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(b, "ids"), "get", [$_mb_292("notebook-chapters")]), "value"), $_mb_292("intro.md")]);
  return new $_mb_55(new $_mb_48($_mb_454()));
}
function $_mb_533() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_306(new $_mb_3([{ _0: "payload", _1: $_mb_465([$_mb_306(new $_mb_3([], 0)), $_mb_305, $_mb_306(new $_mb_3([{ _0: "pages", _1: $_mb_307([]) }], 1))]) }], 1)));
    const _bind$3 = $_mb_464($_mb_307([$_mb_292("notebook-read-toggle"), $_mb_292("notebook-next-unread"), $_mb_292("notebook-resume")]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const id = _bind$5[_];
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [id]), "disabled"), $_mb_286(true)]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    $_mb_297($_mb_313, [a]);
    $_mb_297($_mb_314, [a]);
    $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289(a, "store"), "size"), $_mb_291(0)]);
    const b = $_mb_481($_mb_454());
    const _bind$6 = $_mb_479($_mb_302(b, "import", [$_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_292("removed.md"), $_mb_292("Old note")])])])]), (_cont_param) => {
      let _err;
      _L: {
        const _bind$7 = $_mb_532(new $_mb_139(_cont_param, b));
        let _tmp$3;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$3 = _ok._0;
        } else {
          const _err$2 = _bind$7;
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
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$3 = _ok._0;
    } else {
      return _bind$6;
    }
    const _tmp$4 = _tmp$3;
    if (_tmp$4.$tag === 1) {
      const _Some = _tmp$4;
      const _payload = _Some._0;
      return $_mb_532(new $_mb_139(_payload, b));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_534(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const b = _State_0._1;
      $_mb_302(b, "apply", []);
      $_mb_302($_mb_278, "match", [$_mb_297($_mb_315, [b]), $_mb_303("RegExp", [$_mb_292("0 of 2"), $_mb_292("")])]);
      return new $_mb_55(new $_mb_48($_mb_454()));
    } else {
      const _State_1 = _state$2;
      const _arg = _State_1._3;
      const _err_cont = _State_1._2;
      const _cont = _State_1._1;
      const _cont_param = _State_1._0;
      const exported = $_mb_302(_arg, "parse", [_cont_param]);
      $_mb_302($_mb_278, "equal", [$_mb_302($_mb_290("Object"), "hasOwn", [exported, $_mb_292("read")]), $_mb_286(false)]);
      const b = $_mb_481($_mb_454());
      const _bind$3 = $_mb_479($_mb_302(b, "import", [$_mb_302($_mb_290("JSON"), "stringify", [exported])]), (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = $_mb_534(new $_mb_140(_cont_param$2, b));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      if (_tmp$4.$tag === 1) {
        const _Some = _tmp$4;
        const _payload = _Some._0;
        _tmp$2 = new $_mb_140(_payload, b);
        continue;
      } else {
        return new $_mb_55($_mb_47);
      }
    }
  }
}
function $_mb_535() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    $_mb_302(a, "edit", [$_mb_292("A note")]);
    $_mb_297($_mb_313, [a]);
    const _arg = $_mb_290("JSON");
    const _bind$3 = $_mb_479($_mb_302(a, "archive", []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_534(new $_mb_141(_cont_param, _cont, _err_cont, _arg));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_534(new $_mb_141(_payload, _cont, _err_cont, _arg));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_536() {
  const source = $_mb_297($_mb_293, [$_mb_303("URL", [$_mb_292("../html/renderer_notebook.mbt"), $_mb_289($_mb_298, "url")]), $_mb_292("utf8")]);
  $_mb_302($_mb_278, "match", [source, $_mb_303("RegExp", [$_mb_292("notebook_bundle"), $_mb_292("")])]);
  const _bind$3 = $_mb_464($_mb_307([$_mb_292("notebook-progress-status"), $_mb_292("notebook-read-toggle"), $_mb_292("notebook-next-unread"), $_mb_292("notebook-resume")]));
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const id = _bind$5[_];
      $_mb_302($_mb_278, "ok", [$_mb_302(source, "includes", [$_mb_322($_mb_322($_mb_292("id=\""), id), $_mb_292("\""))])]);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const a = $_mb_481($_mb_306(new $_mb_3([{ _0: "payload", _1: $_mb_465([$_mb_306(new $_mb_3([], 0)), $_mb_305, $_mb_306(new $_mb_3([{ _0: "pages", _1: $_mb_307([$_mb_465([$_mb_306(new $_mb_3([], 0)), $_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), $_mb_306(new $_mb_3([{ _0: "title", _1: $_mb_292("<img src=x onerror=bad()>") }], 1))])]) }], 1))]) }], 1)));
  $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-open")]), "click", []);
  $_mb_302($_mb_278, "ok", [$_mb_302($_mb_297($_mb_315, [a]), "includes", [$_mb_292("<img src=x onerror=bad()>")])]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-progress-status")]), "children"), "length"), $_mb_291(0)]);
  return $_mb_454();
}
function $_mb_537(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const b = _State_0._1;
        $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(b, "ids"), "get", [$_mb_292("notebook-archive-summary")]), "textContent"), $_mb_303("RegExp", [$_mb_292("0 new, 2 identical, 0 conflicting"), $_mb_292("")])]);
        const source = $_mb_297($_mb_293, [$_mb_303("URL", [$_mb_292("../html/renderer_notebook.mbt"), $_mb_289($_mb_298, "url")]), $_mb_292("utf8")]);
        $_mb_302($_mb_278, "match", [source, $_mb_303("RegExp", [$_mb_292("Import notebook archive or edited Markdown"), $_mb_292("")])]);
        $_mb_302($_mb_278, "match", [source, $_mb_303("RegExp", [$_mb_292("accept=\"\\.json,\\.md,"), $_mb_292("")])]);
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const b$2 = _State_1._1;
        const _cont_param = _State_1._0;
        $_mb_302($_mb_278, "ok", [$_mb_302(_cont_param, "includes", [$_mb_292("> Revised outside MoonBook\n> A second line")])]);
        $_mb_302($_mb_278, "ok", [$_mb_286(!$_mb_296($_mb_302(_cont_param, "includes", [$_mb_292("a/display-only-name.md")])))]);
        const _bind$3 = $_mb_479($_mb_302(b$2, "import", [_cont_param]), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$4 = $_mb_537(new $_mb_142(_cont_param$2, b$2));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_142(_payload, b$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._4;
        const _cont$2 = _State_2._3;
        const before = _State_2._2;
        const a = _State_2._1;
        $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before, $_mb_292("reading and previewing Markdown changes nothing")]);
        $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-archive-summary")]), "textContent"), $_mb_303("RegExp", [$_mb_292("Edited Markdown from.*0 new, 0 identical, 2 conflicting"), $_mb_292("")])]);
        $_mb_302($_mb_278, "deepEqual", [$_mb_302($_mb_302(a, "choices", []), "map", [$_mb_292((choice) => $_mb_289(choice, "value"))]), $_mb_307([$_mb_292("keep"), $_mb_292("keep")])]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_288($_mb_289($_mb_288($_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-archive-conflicts")]), "children"), $_mb_291(0)), "children"), $_mb_291(0)), "textContent"), $_mb_292("intro.md")]);
        $_mb_466($_mb_288($_mb_302(a, "choices", []), $_mb_291(0)), "value", $_mb_292("import"));
        $_mb_302(a, "apply", []);
        const b$3 = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }], 1)));
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(b$3, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Revised outside MoonBook\nA second line")]);
        $_mb_302(b$3, "select", [$_mb_292("nested/README.md")]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(b$3, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Second original")]);
        const _bind$4 = $_mb_479($_mb_302(b$3, "export", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$5 = $_mb_537(new $_mb_143(_cont_param$2, b$3, _cont$2, _err_cont$2));
            let _tmp$5;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_143(_payload, b$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._3;
        const _cont$3 = _State_3._2;
        const a$2 = _State_3._1;
        const _cont_param$2 = _State_3._0;
        const edited = $_mb_302($_mb_302($_mb_302($_mb_302(_cont_param$2, "replace", [$_mb_292("> First original"), $_mb_292("> Revised outside MoonBook\n> A second line")]), "replace", [$_mb_292("> Second original"), $_mb_292("> Second external edit")]), "replace", [$_mb_292("## Introduction"), $_mb_292("## Renamed display heading")]), "replace", [$_mb_292("Source: intro.md"), $_mb_292("Source: a/display-only-name.md")]);
        const before$2 = $_mb_297($_mb_318, [a$2]);
        const _bind$5 = $_mb_479($_mb_302(a$2, "import", [edited]), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$6 = $_mb_537(new $_mb_144(_cont_param$3, a$2, before$2, _cont$3, _err_cont$3));
            let _tmp$7;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$8 = _tmp$7;
            if (_tmp$8.$tag === 1) {
              const _Some = _tmp$8;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_144(_payload, a$2, before$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
    }
  }
}
function $_mb_538() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    $_mb_302(a, "edit", [$_mb_292("First original")]);
    $_mb_302(a, "save", []);
    $_mb_302(a, "select", [$_mb_292("nested/README.md")]);
    $_mb_302(a, "edit", [$_mb_292("Second original")]);
    $_mb_302(a, "save", []);
    const _bind$3 = $_mb_479($_mb_302(a, "export", []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_537(new $_mb_145(_cont_param, a, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_537(new $_mb_145(_payload, a, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_539(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const exported = _State_0._1;
        const _cont_param = _State_0._0;
        $_mb_302($_mb_278, "equal", [_cont_param, exported, $_mb_292("supported LF text and metadata round-trip exactly")]);
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _arg = _State_1._7;
        const _err_cont = _State_1._6;
        const _cont = _State_1._5;
        const b = _State_1._4;
        const exported$2 = _State_1._3;
        const text = _State_1._2;
        const path = _State_1._1;
        const _cont_param$2 = _State_1._0;
        $_mb_302($_mb_278, "deepEqual", [$_mb_289($_mb_302(_arg, "parse", [_cont_param$2]), "notes"), $_mb_307([$_mb_307([path, text])])]);
        const _bind$3 = $_mb_479($_mb_302(b, "export", []), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$4 = $_mb_539(new $_mb_146(_cont_param$3, exported$2));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_146(_payload, exported$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._6;
        const _cont$2 = _State_2._5;
        const b$2 = _State_2._4;
        const exported$3 = _State_2._3;
        const text$2 = _State_2._2;
        const path$2 = _State_2._1;
        $_mb_302(b$2, "apply", []);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(b$2, "ids"), "get", [$_mb_292("notebook-note")]), "value"), text$2]);
        const _arg$2 = $_mb_290("JSON");
        const _bind$4 = $_mb_479($_mb_302(b$2, "archive", []), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$5 = $_mb_539(new $_mb_147(_cont_param$3, path$2, text$2, exported$3, b$2, _cont$2, _err_cont$2, _arg$2));
            let _tmp$5;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_147(_payload, path$2, text$2, exported$3, b$2, _cont$2, _err_cont$2, _arg$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._5;
        const _cont$3 = _State_3._4;
        const text$3 = _State_3._3;
        const payload = _State_3._2;
        const path$3 = _State_3._1;
        const _cont_param$3 = _State_3._0;
        const metadata = $_mb_302($_mb_302(_cont_param$3, "split", [$_mb_292("\n")]), "filter", [$_mb_292((line) => $_mb_302(line, "startsWith", [$_mb_292("<!-- moonbook.")]))]);
        $_mb_302($_mb_278, "equal", [$_mb_289(metadata, "length"), $_mb_291(2)]);
        $_mb_302($_mb_278, "ok", [$_mb_302(metadata, "every", [$_mb_292((line) => $_mb_468($_mb_286(!$_mb_296($_mb_302($_mb_302(line, "slice", [$_mb_291(4), $_mb_458(-$_mb_463($_mb_291(3)))]), "includes", [$_mb_292("<")]))), () => $_mb_286(!$_mb_296($_mb_302($_mb_302(line, "slice", [$_mb_291(4), $_mb_458(-$_mb_463($_mb_291(3)))]), "includes", [$_mb_292(">")])))))])]);
        const b$3 = $_mb_481($_mb_306(new $_mb_3([{ _0: "payload", _1: payload }, { _0: "href", _1: $_mb_292("https://other.test/book/__moonbook/notebook.html") }], 2)));
        const _bind$5 = $_mb_479($_mb_302(b$3, "import", [_cont_param$3]), (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$6 = $_mb_539(new $_mb_148(_cont_param$4, path$3, text$3, _cont_param$3, b$3, _cont$3, _err_cont$3));
            let _tmp$7;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$8 = _tmp$7;
            if (_tmp$8.$tag === 1) {
              const _Some = _tmp$8;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_148(_payload, path$3, text$3, _cont_param$3, b$3, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
    }
  }
}
function $_mb_540() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const path = $_mb_292("notes/東京 [draft] \"a\" & --> <script>.md");
    const payload = $_mb_306(new $_mb_3([{ _0: "title", _1: $_mb_292("Notebook --> <script> & 東京") }, { _0: "pages", _1: $_mb_307([$_mb_306(new $_mb_3([{ _0: "title", _1: $_mb_292("Same title") }, { _0: "path", _1: path }, { _0: "href", _1: $_mb_292("../notes/a.html") }], 3))]) }], 2));
    const a = $_mb_481($_mb_306(new $_mb_3([{ _0: "payload", _1: payload }], 1)));
    const text = $_mb_292("  leading spaces\n\n# Heading\n> quoted text\n<!-- /moonbook.note -->\n<script>text only</script> & &lt; &#62;\n```md\ntrailing spaces  \n```\n");
    $_mb_302(a, "edit", [text]);
    const _bind$3 = $_mb_479($_mb_302(a, "export", []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_539(new $_mb_149(_cont_param, path, payload, text, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_539(new $_mb_149(_payload, path, payload, text, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_541(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _cont_param = _State_0._0;
        $_mb_302($_mb_278, "ok", [$_mb_302(_cont_param, "includes", [$_mb_292("Removed chapter: old-name.md")])]);
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _arg = _State_1._4;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const a = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const restored = $_mb_303("Map", [$_mb_289($_mb_302(_arg, "parse", [_cont_param$2]), "notes")]);
        $_mb_302($_mb_278, "equal", [$_mb_302(restored, "get", [$_mb_292("intro.md")]), $_mb_292("Local note stays")]);
        $_mb_302($_mb_278, "equal", [$_mb_302(restored, "get", [$_mb_292("nested/README.md")]), $_mb_292("Draft stays")]);
        $_mb_302($_mb_278, "equal", [$_mb_302(restored, "get", [$_mb_292("old-name.md")]), $_mb_292("Note from before a chapter rename")]);
        $_mb_302(a, "select", [$_mb_292("old-name.md")]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-open")]), "hidden"), $_mb_286(true)]);
        const _bind$3 = $_mb_479($_mb_302(a, "export", []), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$4 = $_mb_541(new $_mb_150(_cont_param$3));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_150(_payload);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._3;
        const _cont$2 = _State_2._2;
        const a$2 = _State_2._1;
        $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(a$2, "ids"), "get", [$_mb_292("notebook-archive-summary")]), "textContent"), $_mb_303("RegExp", [$_mb_292("1 new.*1 notes refer to paths outside"), $_mb_292("")])]);
        $_mb_302(a$2, "apply", []);
        const _arg$2 = $_mb_290("JSON");
        const _bind$4 = $_mb_479($_mb_302(a$2, "archive", []), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$5 = $_mb_541(new $_mb_151(_cont_param$3, a$2, _cont$2, _err_cont$2, _arg$2));
            let _tmp$5;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_151(_payload, a$2, _cont$2, _err_cont$2, _arg$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._5;
        const _cont$3 = _State_3._4;
        const before = _State_3._3;
        const text = _State_3._2;
        const a$3 = _State_3._1;
        $_mb_302(a$3, "cancel", []);
        $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a$3]), before]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a$3, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Draft stays")]);
        const _bind$5 = $_mb_479($_mb_302(a$3, "import", [text]), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$6 = $_mb_541(new $_mb_152(_cont_param$3, a$3, _cont$3, _err_cont$3));
            let _tmp$7;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$8 = _tmp$7;
            if (_tmp$8.$tag === 1) {
              const _Some = _tmp$8;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_152(_payload, a$3, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._3;
        const _cont$4 = _State_4._2;
        const a$4 = _State_4._1;
        const _cont_param$3 = _State_4._0;
        const before$2 = $_mb_297($_mb_318, [a$4]);
        const _bind$6 = $_mb_479($_mb_302(a$4, "import", [_cont_param$3]), (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$7 = $_mb_541(new $_mb_153(_cont_param$4, a$4, _cont_param$3, before$2, _cont$4, _err_cont$4));
            let _tmp$9;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$10 = _tmp$9;
            if (_tmp$10.$tag === 1) {
              const _Some = _tmp$10;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$9;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$9 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$10 = _tmp$9;
        if (_tmp$10.$tag === 1) {
          const _Some = _tmp$10;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_153(_payload, a$4, _cont_param$3, before$2, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
    }
  }
}
function $_mb_542() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    $_mb_302(a, "edit", [$_mb_292("Local note stays")]);
    $_mb_302(a, "save", []);
    $_mb_302(a, "select", [$_mb_292("nested/README.md")]);
    $_mb_302(a, "edit", [$_mb_292("Draft stays")]);
    const old = $_mb_481($_mb_306(new $_mb_3([{ _0: "payload", _1: $_mb_306(new $_mb_3([{ _0: "title", _1: $_mb_292("Old book") }, { _0: "pages", _1: $_mb_307([$_mb_306(new $_mb_3([{ _0: "title", _1: $_mb_292("Introduction") }, { _0: "path", _1: $_mb_292("old-name.md") }, { _0: "href", _1: $_mb_292("../old.html") }], 3))]) }], 2)) }], 1)));
    $_mb_302(old, "edit", [$_mb_292("Note from before a chapter rename")]);
    const _bind$3 = $_mb_479($_mb_302(old, "export", []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_541(new $_mb_154(_cont_param, a, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_541(new $_mb_154(_payload, a, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_543(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const progress_before = _State_0._2;
      const a = _State_0._1;
      $_mb_466($_mb_288($_mb_302(a, "choices", []), $_mb_291(0)), "value", $_mb_292("import"));
      const b = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }], 1)));
      $_mb_302(b, "edit", [$_mb_292("Newer local text")]);
      $_mb_302(b, "save", []);
      const before = $_mb_297($_mb_318, [a]);
      $_mb_302(a, "apply", []);
      $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
      $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-archive-summary")]), "textContent"), $_mb_303("RegExp", [$_mb_292("Notes changed since the preview"), $_mb_292("")])]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_288($_mb_302(a, "choices", []), $_mb_291(0)), "value"), $_mb_292("keep")]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_288($_mb_289($_mb_288($_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-archive-conflicts")]), "children"), $_mb_291(0)), "children"), $_mb_291(2)), "textContent"), $_mb_292("Newer local text")]);
      $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-archive-all")]), "click", []);
      $_mb_466($_mb_288($_mb_302(a, "choices", []), $_mb_291(0)), "value", $_mb_292("import"));
      $_mb_302(a, "apply", []);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Outside change")]);
      $_mb_302($_mb_278, "equal", [$_mb_302($_mb_289(a, "store"), "get", [$_mb_328]), progress_before]);
      return new $_mb_55(new $_mb_48($_mb_454()));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const progress_before = _State_1._2;
      const a = _State_1._1;
      const _cont_param = _State_1._0;
      const edited = $_mb_302(_cont_param, "replace", [$_mb_292("> Original"), $_mb_292("> Outside change")]);
      const _bind$3 = $_mb_479($_mb_302(a, "import", [edited]), (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = $_mb_543(new $_mb_155(_cont_param$2, a, progress_before));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      if (_tmp$4.$tag === 1) {
        const _Some = _tmp$4;
        const _payload = _Some._0;
        _tmp$2 = new $_mb_155(_payload, a, progress_before);
        continue;
      } else {
        return new $_mb_55($_mb_47);
      }
    }
  }
}
function $_mb_544() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    $_mb_302(a, "edit", [$_mb_292("Original")]);
    $_mb_302(a, "save", []);
    $_mb_297($_mb_313, [a]);
    const progress_before = $_mb_302($_mb_289(a, "store"), "get", [$_mb_328]);
    const _bind$3 = $_mb_479($_mb_302(a, "export", []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_543(new $_mb_156(_cont_param, a, progress_before, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_543(new $_mb_156(_payload, a, progress_before, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_545(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const before = _State_0._2;
        const a = _State_0._1;
        $_mb_302($_mb_278, "match", [$_mb_297($_mb_317, [a]), $_mb_303("RegExp", [$_mb_292("Invalid or duplicate chapter note"), $_mb_292("")])]);
        $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const before$2 = _State_1._3;
        const a$2 = _State_1._2;
        const text = _State_1._1;
        $_mb_302($_mb_278, "match", [$_mb_297($_mb_317, [a$2]), $_mb_303("RegExp", [$_mb_292("Keep the book identity comment from a current MoonBook Markdown export"), $_mb_292("")])]);
        const _bind$3 = $_mb_479($_mb_302(a$2, "import", [$_mb_302(text, "replace", [$_mb_292("\"path\":\"nested/README.md\""), $_mb_292("\"path\":\"intro.md\"")])]), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$4 = $_mb_545(new $_mb_157(_cont_param, a$2, before$2));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_157(_payload, a$2, before$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const _cont$2 = _State_2._4;
        const before$3 = _State_2._3;
        const a$3 = _State_2._2;
        const text$2 = _State_2._1;
        $_mb_302($_mb_278, "match", [$_mb_297($_mb_317, [a$3]), $_mb_303("RegExp", [$_mb_292("Cannot import notes: Markdown line"), $_mb_292("")])]);
        $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a$3]), before$3]);
        const _bind$4 = $_mb_479($_mb_302(a$3, "import", [$_mb_292("# Reading notes: Older export\n\nPersonal reader notes; not reviewed book claims.\n\n## Introduction\n\nSource: intro.md\n\n> Older text\n")]), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$5 = $_mb_545(new $_mb_158(_cont_param, text$2, a$3, before$3, _cont$2, _err_cont$2));
            let _tmp$5;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_158(_payload, text$2, a$3, before$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._5;
        const _cont$3 = _State_3._4;
        const before$4 = _State_3._3;
        const a$4 = _State_3._2;
        const text$3 = _State_3._1;
        $_mb_302($_mb_278, "match", [$_mb_297($_mb_317, [a$4]), $_mb_303("RegExp", [$_mb_292("Markdown line \\d+: Prefix every note line"), $_mb_292("")])]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a$4, "ids"), "get", [$_mb_292("notebook-archive-preview")]), "hidden"), $_mb_286(true)]);
        $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a$4]), before$4]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a$4, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Private unsaved draft")]);
        const _bind$5 = $_mb_479($_mb_302(a$4, "import", [$_mb_302(text$3, "replace", [$_mb_292("<!-- /moonbook.note -->"), $_mb_292("")])]), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$6 = $_mb_545(new $_mb_159(_cont_param, text$3, a$4, before$4, _cont$3, _err_cont$3));
            let _tmp$7;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$8 = _tmp$7;
            if (_tmp$8.$tag === 1) {
              const _Some = _tmp$8;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_159(_payload, text$3, a$4, before$4, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._2;
        const _cont$4 = _State_4._1;
        const _cont_param = _State_4._0;
        const a$5 = $_mb_481($_mb_454());
        $_mb_302(a$5, "edit", [$_mb_292("Private unsaved draft")]);
        const before$5 = $_mb_297($_mb_318, [a$5]);
        const damaged = $_mb_302(_cont_param, "replace", [$_mb_292("> Second"), $_mb_292("Second was accidentally unquoted")]);
        const _bind$6 = $_mb_479($_mb_302(a$5, "import", [damaged]), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$7 = $_mb_545(new $_mb_160(_cont_param$2, _cont_param, a$5, before$5, _cont$4, _err_cont$4));
            let _tmp$9;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$10 = _tmp$9;
            if (_tmp$10.$tag === 1) {
              const _Some = _tmp$10;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$9;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$9 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$10 = _tmp$9;
        if (_tmp$10.$tag === 1) {
          const _Some = _tmp$10;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_160(_payload, _cont_param, a$5, before$5, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
    }
  }
}
function $_mb_546() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const source = $_mb_481($_mb_454());
    $_mb_302(source, "edit", [$_mb_292("First")]);
    $_mb_302(source, "save", []);
    $_mb_302(source, "select", [$_mb_292("nested/README.md")]);
    $_mb_302(source, "edit", [$_mb_292("Second")]);
    const _bind$3 = $_mb_479($_mb_302(source, "export", []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_545(new $_mb_161(_cont_param, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_545(new $_mb_161(_payload, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_547(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const c = _State_0._1;
        $_mb_302(c, "apply", []);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(c, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Revised in tab\n")]);
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._2;
        const _cont = _State_1._1;
        const _cont_param = _State_1._0;
        const c$2 = $_mb_481($_mb_454());
        const _bind$3 = $_mb_479($_mb_302(c$2, "import", [_cont_param]), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$4 = $_mb_547(new $_mb_162(_cont_param$2, c$2));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_162(_payload, c$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._3;
        const _cont$2 = _State_2._2;
        const b = _State_2._1;
        $_mb_302(b, "apply", []);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(b, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("First\n\nLast\n")]);
        $_mb_302($_mb_278, "match", [$_mb_297($_mb_317, [b]), $_mb_303("RegExp", [$_mb_292("this tab only"), $_mb_292("")])]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289(b, "store"), "size"), $_mb_291(0)]);
        $_mb_302(b, "edit", [$_mb_292("Revised in tab\n")]);
        const _bind$4 = $_mb_479($_mb_302(b, "export", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$5 = $_mb_547(new $_mb_163(_cont_param$2, _cont$2, _err_cont$2));
            let _tmp$5;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_163(_payload, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _arg = _State_3._3;
        const _err_cont$3 = _State_3._2;
        const _cont$3 = _State_3._1;
        const _cont_param$2 = _State_3._0;
        const edited = $_mb_322(_arg, $_mb_302($_mb_302(_cont_param$2, "replaceAll", [$_mb_292("> \n"), $_mb_292(">\n")]), "replaceAll", [$_mb_292("\n"), $_mb_292("\r\n")]));
        const b$2 = $_mb_481($_mb_306(new $_mb_3([{ _0: "failWrite", _1: $_mb_286(true) }], 1)));
        const _bind$5 = $_mb_479($_mb_302(b$2, "import", [edited]), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$6 = $_mb_547(new $_mb_164(_cont_param$3, b$2, _cont$3, _err_cont$3));
            let _tmp$7;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$8 = _tmp$7;
            if (_tmp$8.$tag === 1) {
              const _Some = _tmp$8;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_164(_payload, b$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
    }
  }
}
function $_mb_548() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    $_mb_302(a, "edit", [$_mb_292("First\r\n\r\nLast\r\n")]);
    const _arg = $_mb_292("﻿");
    const _bind$3 = $_mb_479($_mb_302(a, "export", []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_547(new $_mb_165(_cont_param, _cont, _err_cont, _arg));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_547(new $_mb_165(_payload, _cont, _err_cont, _arg));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_549(a, text, arg_2) {
  const options = $_mb_312(arg_2, () => $_mb_306(new $_mb_3([], 0)));
  $_mb_466($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-progress-file")]), "files", $_mb_307([$_mb_465([$_mb_306(new $_mb_3([{ _0: "size", _1: $_mb_302($_mb_290("Buffer"), "byteLength", [text]) }, { _0: "text", _1: $_mb_292(() => $_mb_320($_mb_456((_cont, _err_cont) => new $_mb_55(new $_mb_48(text))))) }], 2)), options, $_mb_306(new $_mb_3([], 0))])]));
  return $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-progress-file")]), "fire", [$_mb_292("change")]);
}
function $_mb_550(a, arg_1) {
  const use_position = $_mb_312(arg_1, () => $_mb_286(false));
  $_mb_466($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-progress-position")]), "checked", use_position);
  $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-progress-apply")]), "click", []);
  return $_mb_454();
}
function $_mb_551(a) {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-progress-export")]), "click", []);
    return new $_mb_55(new $_mb_48($_mb_302($_mb_302($_mb_289(a, "downloads"), "at", [$_mb_458(-$_mb_463($_mb_291(1)))]), "text", [])));
  }));
}
function $_mb_552(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._3;
        const reopened = _State_0._2;
        const text = _State_0._1;
        const _cont_param = _State_0._0;
        $_mb_302($_mb_278, "deepEqual", [$_mb_302(_arg, "parse", [_cont_param]), $_mb_302($_mb_290("JSON"), "parse", [text])]);
        $_mb_302($_mb_302($_mb_289(reopened, "ids"), "get", [$_mb_292("notebook-next-unread")]), "click", []);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(reopened, "ids"), "get", [$_mb_292("notebook-chapters")]), "value"), $_mb_292("nested/README.md")]);
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const target = _State_1._3;
        const href = _State_1._2;
        const text$2 = _State_1._1;
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289(target, "store"), "size"), $_mb_291(0)]);
        $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(target, "ids"), "get", [$_mb_292("notebook-progress-summary")]), "textContent"), $_mb_303("RegExp", [$_mb_292("1 new read marks"), $_mb_292("")])]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(target, "ids"), "get", [$_mb_292("notebook-progress-position")]), "checked"), $_mb_286(false)]);
        $_mb_550(target, $_mb_286(true));
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(target, "ids"), "get", [$_mb_292("notebook-chapters")]), "value"), $_mb_292("intro.md")]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(target, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("My destination draft")]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289(target, "store"), "size"), $_mb_291(1)]);
        const reopened$2 = $_mb_481($_mb_306(new $_mb_3([{ _0: "href", _1: href }, { _0: "store", _1: $_mb_289(target, "store") }], 2)));
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(reopened$2, "ids"), "get", [$_mb_292("notebook-chapters")]), "value"), $_mb_292("nested/README.md")]);
        $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(reopened$2, "ids"), "get", [$_mb_292("notebook-progress-status")]), "textContent"), $_mb_303("RegExp", [$_mb_292("1 of 2"), $_mb_292("")])]);
        const _arg$2 = $_mb_290("JSON");
        const _bind$3 = $_mb_479($_mb_551(reopened$2), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$4 = $_mb_552(new $_mb_166(_cont_param$2, text$2, reopened$2, _arg$2));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_166(_payload, text$2, reopened$2, _arg$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._3;
        const _cont$2 = _State_2._2;
        const source = _State_2._1;
        const _cont_param$2 = _State_2._0;
        $_mb_302($_mb_278, "deepEqual", [$_mb_302($_mb_290("JSON"), "parse", [_cont_param$2]), $_mb_306(new $_mb_3([{ _0: "format", _1: $_mb_292("moonbook.reader-progress-archive") }, { _0: "version", _1: $_mb_291(1) }, { _0: "title", _1: $_mb_294($_mb_305, "title") }, { _0: "read", _1: $_mb_307([$_mb_292("intro.md")]) }, { _0: "last", _1: $_mb_292("nested/README.md") }], 5))]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289($_mb_289(source, "body"), "children"), "at", [$_mb_458(-$_mb_463($_mb_291(1)))]), "download"), $_mb_292("reading-progress.json")]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(source, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Private unsaved note is never included")]);
        const href$2 = $_mb_292("https://example.test/moved/book/__moonbook/notebook.html");
        const target$2 = $_mb_481($_mb_306(new $_mb_3([{ _0: "href", _1: href$2 }], 1)));
        $_mb_302(target$2, "edit", [$_mb_292("My destination draft")]);
        const _bind$4 = $_mb_479($_mb_549(target$2, _cont_param$2, $_mb_454()), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$5 = $_mb_552(new $_mb_167(_cont_param$3, _cont_param$2, href$2, target$2, _cont$2, _err_cont$2));
            let _tmp$5;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_167(_payload, _cont_param$2, href$2, target$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
    }
  }
}
function $_mb_553() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const source = $_mb_481($_mb_454());
    $_mb_302($_mb_302($_mb_289(source, "ids"), "get", [$_mb_292("notebook-read-toggle")]), "click", []);
    $_mb_302(source, "select", [$_mb_292("nested/README.md")]);
    $_mb_302($_mb_302($_mb_289(source, "ids"), "get", [$_mb_292("notebook-open")]), "click", []);
    $_mb_302(source, "edit", [$_mb_292("Private unsaved note is never included")]);
    const _bind$3 = $_mb_479($_mb_551(source), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_552(new $_mb_168(_cont_param, source, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_552(new $_mb_168(_payload, source, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_554(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const saved = _State_0._2;
        const a = _State_0._1;
        $_mb_550(a, $_mb_454());
        $_mb_302($_mb_278, "deepEqual", [$_mb_302($_mb_290("JSON"), "parse", [$_mb_302($_mb_289(a, "store"), "get", [$_mb_310])]), saved]);
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._6;
        const _cont = _State_1._5;
        const saved$2 = _State_1._4;
        const note_bytes = _State_1._3;
        const note_key = _State_1._2;
        const a$2 = _State_1._1;
        $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(a$2, "ids"), "get", [$_mb_292("notebook-progress-summary")]), "textContent"), $_mb_303("RegExp", [$_mb_292("0 new read marks, 1 already marked"), $_mb_292("")])]);
        $_mb_550(a$2, $_mb_454());
        $_mb_302($_mb_278, "deepEqual", [$_mb_302($_mb_290("JSON"), "parse", [$_mb_302($_mb_289(a$2, "store"), "get", [$_mb_310])]), saved$2]);
        $_mb_302($_mb_278, "equal", [$_mb_302($_mb_289(a$2, "store"), "get", [note_key]), note_bytes]);
        const _bind$3 = $_mb_479($_mb_549(a$2, $_mb_297($_mb_311, [$_mb_307([]), $_mb_292("")]), $_mb_454()), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$4 = $_mb_554(new $_mb_169(_cont_param, a$2, saved$2));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_169(_payload, a$2, saved$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const _cont$2 = _State_2._4;
        const note_bytes$2 = _State_2._3;
        const note_key$2 = _State_2._2;
        const a$3 = _State_2._1;
        $_mb_550(a$3, $_mb_454());
        const saved$3 = $_mb_302($_mb_290("JSON"), "parse", [$_mb_302($_mb_289(a$3, "store"), "get", [$_mb_310])]);
        $_mb_302($_mb_278, "deepEqual", [saved$3, $_mb_306(new $_mb_3([{ _0: "version", _1: $_mb_291(1) }, { _0: "read", _1: $_mb_307([$_mb_292("nested/README.md"), $_mb_292("intro.md")]) }, { _0: "last", _1: $_mb_292("nested/README.md") }], 3))]);
        const _bind$4 = $_mb_479($_mb_549(a$3, $_mb_297($_mb_311, []), $_mb_454()), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$5 = $_mb_554(new $_mb_170(_cont_param, a$3, note_key$2, note_bytes$2, saved$3, _cont$2, _err_cont$2));
            let _tmp$5;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_170(_payload, a$3, note_key$2, note_bytes$2, saved$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
    }
  }
}
function $_mb_555() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    $_mb_302(a, "edit", [$_mb_292("Saved source note")]);
    $_mb_302(a, "save", []);
    $_mb_302(a, "select", [$_mb_292("nested/README.md")]);
    $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-read-toggle")]), "click", []);
    const note_key = $_mb_302($_mb_307($_mb_319([$_mb_320($_mb_302($_mb_290("Array"), "from", [$_mb_302($_mb_289(a, "store"), "keys", [])]))])), "find", [$_mb_292((key) => $_mb_302(key, "includes", [$_mb_292("reader-notebook")]))]);
    const note_bytes = $_mb_302($_mb_289(a, "store"), "get", [note_key]);
    const _bind$3 = $_mb_479($_mb_549(a, $_mb_297($_mb_311, []), $_mb_454()), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_554(new $_mb_171(_cont_param, a, note_key, note_bytes, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_554(new $_mb_171(_payload, a, note_key, note_bytes, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_556(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const before = _State_0._2;
      const a = _State_0._1;
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-progress-preview")]), "hidden"), $_mb_286(true)]);
      $_mb_302($_mb_278, "deepEqual", [$_mb_307($_mb_319([$_mb_320($_mb_302($_mb_290("Array"), "from", [$_mb_289(a, "store")]))])), before]);
      return new $_mb_55(new $_mb_48($_mb_454()));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const before = _State_1._2;
      const a = _State_1._1;
      $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-progress-cancel")]), "click", []);
      $_mb_550(a, $_mb_454());
      $_mb_302($_mb_278, "deepEqual", [$_mb_307($_mb_319([$_mb_320($_mb_302($_mb_290("Array"), "from", [$_mb_289(a, "store")]))])), before]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Unwritten draft")]);
      const release = new $_mb_101($_mb_454());
      const pending = $_mb_549(a, $_mb_292("{}"), $_mb_306(new $_mb_3([{ _0: "text", _1: $_mb_292(() => $_mb_303("Promise", [$_mb_292((resolve) => {
        release.val = resolve;
        release.val;
        return $_mb_454();
      })])) }], 1)));
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-progress-preview")]), "hidden"), $_mb_286(false)]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-progress-apply")]), "disabled"), $_mb_286(true)]);
      $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-progress-cancel")]), "click", []);
      $_mb_297(release.val, [$_mb_297($_mb_311, [])]);
      const _bind$3 = $_mb_479(pending, (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = $_mb_556(new $_mb_172(_cont_param, a, before));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      if (_tmp$4.$tag === 1) {
        const _Some = _tmp$4;
        const _payload = _Some._0;
        _tmp$2 = new $_mb_172(_payload, a, before);
        continue;
      } else {
        return new $_mb_55($_mb_47);
      }
    }
  }
}
function $_mb_557() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-read-toggle")]), "click", []);
    $_mb_302(a, "edit", [$_mb_292("Unwritten draft")]);
    const before = $_mb_307($_mb_319([$_mb_320($_mb_302($_mb_290("Array"), "from", [$_mb_289(a, "store")]))]));
    const _bind$3 = $_mb_479($_mb_549(a, $_mb_297($_mb_311, [$_mb_307([$_mb_292("nested/README.md")])]), $_mb_454()), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_556(new $_mb_173(_cont_param, a, before, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_556(new $_mb_173(_payload, a, before, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_558(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const a = _State_0._1;
      $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-progress-summary")]), "textContent"), $_mb_303("RegExp", [$_mb_292("From book: Newer"), $_mb_292("")])]);
      $_mb_550(a, $_mb_286(true));
      $_mb_302($_mb_278, "deepEqual", [$_mb_289($_mb_302($_mb_290("JSON"), "parse", [$_mb_302($_mb_289(a, "store"), "get", [$_mb_310])]), "read"), $_mb_307([$_mb_292("nested/README.md")])]);
      return new $_mb_55(new $_mb_48($_mb_454()));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._5;
      const _cont = _State_1._4;
      const first = _State_1._3;
      const release = _State_1._2;
      const a = _State_1._1;
      $_mb_297(release.val, [$_mb_297($_mb_311, [$_mb_307([$_mb_292("intro.md")]), $_mb_292("intro.md"), $_mb_292("Older")])]);
      const _bind$3 = $_mb_479(first, (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = $_mb_558(new $_mb_174(_cont_param, a));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      if (_tmp$4.$tag === 1) {
        const _Some = _tmp$4;
        const _payload = _Some._0;
        _tmp$2 = new $_mb_174(_payload, a);
        continue;
      } else {
        return new $_mb_55($_mb_47);
      }
    }
  }
}
function $_mb_559() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    const release = new $_mb_101($_mb_454());
    const first = $_mb_549(a, $_mb_292("{}"), $_mb_306(new $_mb_3([{ _0: "text", _1: $_mb_292(() => $_mb_303("Promise", [$_mb_292((resolve) => {
      release.val = resolve;
      release.val;
      return $_mb_454();
    })])) }], 1)));
    const _bind$3 = $_mb_479($_mb_549(a, $_mb_297($_mb_311, [$_mb_307([$_mb_292("nested/README.md")]), $_mb_292("nested/README.md"), $_mb_292("Newer")]), $_mb_454()), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_558(new $_mb_175(_cont_param, a, release, first, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_558(new $_mb_175(_payload, a, release, first, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_560(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const _arg = _State_0._2;
      const unknown = _State_0._1;
      const _cont_param = _State_0._0;
      const archive = $_mb_302(_arg, "parse", [_cont_param]);
      $_mb_302($_mb_278, "deepEqual", [$_mb_289(archive, "read"), $_mb_307([unknown, $_mb_292("INTRO.md")])]);
      return new $_mb_55(new $_mb_48($_mb_454()));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const unknown = _State_1._2;
      const a = _State_1._1;
      $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-progress-summary")]), "textContent"), $_mb_303("RegExp", [$_mb_292("2 removed or unknown paths"), $_mb_292("")])]);
      $_mb_302($_mb_278, "ok", [$_mb_302($_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-progress-summary")]), "textContent"), "includes", [$_mb_292("<img onerror=bad()>")])]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-progress-position")]), "disabled"), $_mb_286(true)]);
      const item = $_mb_288($_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-progress-items")]), "children"), $_mb_291(0));
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289(item, "children"), "length"), $_mb_291(0)]);
      $_mb_302($_mb_278, "equal", [$_mb_289(item, "href"), $_mb_454()]);
      $_mb_550(a, $_mb_286(true));
      $_mb_302($_mb_278, "deepEqual", [$_mb_302($_mb_290("JSON"), "parse", [$_mb_302($_mb_289(a, "store"), "get", [$_mb_310])]), $_mb_306(new $_mb_3([{ _0: "version", _1: $_mb_291(1) }, { _0: "read", _1: $_mb_307([unknown, $_mb_292("INTRO.md")]) }, { _0: "last", _1: $_mb_292("") }], 3))]);
      $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-progress-status")]), "textContent"), $_mb_303("RegExp", [$_mb_292("0 of 2"), $_mb_292("")])]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-resume")]), "disabled"), $_mb_286(true)]);
      const _arg = $_mb_290("JSON");
      const _bind$3 = $_mb_479($_mb_551(a), (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = $_mb_560(new $_mb_176(_cont_param, unknown, _arg));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      if (_tmp$4.$tag === 1) {
        const _Some = _tmp$4;
        const _payload = _Some._0;
        _tmp$2 = new $_mb_176(_payload, unknown, _arg);
        continue;
      } else {
        return new $_mb_55($_mb_47);
      }
    }
  }
}
function $_mb_561() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    const unknown = $_mb_292("../removed/東京 <script>.md");
    const _bind$3 = $_mb_479($_mb_549(a, $_mb_297($_mb_311, [$_mb_307([unknown, $_mb_292("INTRO.md")]), unknown, $_mb_292("<img onerror=bad()>")]), $_mb_454()), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_560(new $_mb_177(_cont_param, a, unknown, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_560(new $_mb_177(_payload, a, unknown, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_562(_state) {
  const _State_0 = _state;
  const a = _State_0._1;
  $_mb_466($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-progress-position")]), "checked", $_mb_286(true));
  $_mb_302($_mb_289(a, "store"), "set", [$_mb_310, $_mb_302($_mb_290("JSON"), "stringify", [$_mb_306(new $_mb_3([{ _0: "version", _1: $_mb_291(1) }, { _0: "read", _1: $_mb_307([$_mb_292("nested/README.md")]) }, { _0: "last", _1: $_mb_292("nested/README.md") }], 3))])]);
  $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-progress-apply")]), "click", []);
  $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-progress-message")]), "textContent"), $_mb_303("RegExp", [$_mb_292("changed during preview"), $_mb_292("")])]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-progress-position")]), "checked"), $_mb_286(false)]);
  $_mb_302($_mb_278, "deepEqual", [$_mb_289($_mb_302($_mb_290("JSON"), "parse", [$_mb_302($_mb_289(a, "store"), "get", [$_mb_310])]), "read"), $_mb_307([$_mb_292("nested/README.md")])]);
  $_mb_550(a, $_mb_454());
  $_mb_302($_mb_278, "deepEqual", [$_mb_302($_mb_290("JSON"), "parse", [$_mb_302($_mb_289(a, "store"), "get", [$_mb_310])]), $_mb_306(new $_mb_3([{ _0: "version", _1: $_mb_291(1) }, { _0: "read", _1: $_mb_307([$_mb_292("nested/README.md"), $_mb_292("intro.md")]) }, { _0: "last", _1: $_mb_292("nested/README.md") }], 3))]);
  return new $_mb_55(new $_mb_48($_mb_454()));
}
function $_mb_563() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    const _bind$3 = $_mb_479($_mb_549(a, $_mb_297($_mb_311, []), $_mb_454()), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_562(new $_mb_178(_cont_param, a));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_562(new $_mb_178(_payload, a));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_564(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const a = _State_0._1;
        $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-progress-message")]), "textContent"), $_mb_303("RegExp", [$_mb_292("exceeds 5 MiB"), $_mb_292("")])]);
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const a$2 = _State_1._1;
        $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(a$2, "ids"), "get", [$_mb_292("notebook-progress-message")]), "textContent"), $_mb_303("RegExp", [$_mb_292("exceeds 5 MiB"), $_mb_292("")])]);
        const _bind$3 = $_mb_479($_mb_549(a$2, $_mb_302($_mb_292(" "), "repeat", [$_mb_322($_mb_458($_mb_463($_mb_458($_mb_463($_mb_291(5)) * $_mb_463($_mb_291(1024)))) * $_mb_463($_mb_291(1024))), $_mb_291(1))]), $_mb_306(new $_mb_3([{ _0: "size", _1: $_mb_291(1) }], 1))), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$4 = $_mb_564(new $_mb_179(_cont_param, a$2));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_179(_payload, a$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._2;
        const _cont$2 = _State_2._1;
        const a$3 = $_mb_481($_mb_454());
        const _bind$4 = $_mb_479($_mb_549(a$3, $_mb_297($_mb_311, []), $_mb_306(new $_mb_3([{ _0: "size", _1: $_mb_322($_mb_458($_mb_463($_mb_458($_mb_463($_mb_291(5)) * $_mb_463($_mb_291(1024)))) * $_mb_463($_mb_291(1024))), $_mb_291(1)) }], 1))), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$5 = $_mb_564(new $_mb_180(_cont_param, a$3, _cont$2, _err_cont$2));
            let _tmp$5;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_180(_payload, a$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      case 3: {
        const _$42$for_3 = _state$2;
        const _err_cont$3 = _$42$for_3._4;
        const _cont$3 = _$42$for_3._3;
        const _bind$5 = _$42$for_3._2;
        const _bind$6 = _$42$for_3._1;
        const _ = _$42$for_3._0;
        if (_ < _bind$6) {
          const text = _bind$5[_];
          const a$4 = $_mb_481($_mb_454());
          $_mb_302(a$4, "edit", [$_mb_292("Keep draft")]);
          const before = $_mb_307($_mb_319([$_mb_320($_mb_302($_mb_290("Array"), "from", [$_mb_289(a$4, "store")]))]));
          const _bind$7 = $_mb_479($_mb_549(a$4, text, $_mb_454()), (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$8 = $_mb_564(new $_mb_183(_cont_param, a$4, before, _, _bind$6, _bind$5, _cont$3, _err_cont$3));
              let _tmp$7;
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                _tmp$7 = _ok._0;
              } else {
                const _err$2 = _bind$8;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$8 = _tmp$7;
              if (_tmp$8.$tag === 1) {
                const _Some = _tmp$8;
                const _payload = _Some._0;
                _cont$3(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$3(_err);
          }, _err_cont$3);
          let _tmp$7;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$7 = _ok._0;
          } else {
            return _bind$7;
          }
          const _tmp$8 = _tmp$7;
          if (_tmp$8.$tag === 1) {
            const _Some = _tmp$8;
            const _payload = _Some._0;
            _tmp$2 = new $_mb_183(_payload, a$4, before, _, _bind$6, _bind$5, _cont$3, _err_cont$3);
            continue _L;
          } else {
            return new $_mb_55($_mb_47);
          }
        } else {
          _tmp$2 = new $_mb_181(undefined, _cont$3, _err_cont$3);
          continue _L;
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._7;
        const _cont$4 = _State_4._6;
        const _bind$7 = _State_4._5;
        const _bind$8 = _State_4._4;
        const _$2 = _State_4._3;
        const before = _State_4._2;
        const a$4 = _State_4._1;
        $_mb_550(a$4, $_mb_454());
        $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(a$4, "ids"), "get", [$_mb_292("notebook-progress-message")]), "textContent"), $_mb_303("RegExp", [$_mb_292("Could not import"), $_mb_292("")])]);
        $_mb_302($_mb_278, "deepEqual", [$_mb_307($_mb_319([$_mb_320($_mb_302($_mb_290("Array"), "from", [$_mb_289(a$4, "store")]))])), before]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a$4, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Keep draft")]);
        _tmp$2 = new $_mb_182(_$2 + 1 | 0, _bind$8, _bind$7, _cont$4, _err_cont$4);
        continue _L;
      }
    }
  }
}
function $_mb_565() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const valid = $_mb_302($_mb_290("JSON"), "parse", [$_mb_297($_mb_311, [])]);
    const _bind$3 = $_mb_464($_mb_307([$_mb_292("broken"), $_mb_302($_mb_290("JSON"), "stringify", [$_mb_465([$_mb_306(new $_mb_3([], 0)), valid, $_mb_306(new $_mb_3([{ _0: "version", _1: $_mb_291(2) }], 1))])]), $_mb_302($_mb_290("JSON"), "stringify", [$_mb_465([$_mb_306(new $_mb_3([], 0)), valid, $_mb_306(new $_mb_3([{ _0: "read", _1: $_mb_307([$_mb_292("intro.md"), $_mb_292("intro.md")]) }], 1))])]), $_mb_302($_mb_290("JSON"), "stringify", [$_mb_465([$_mb_306(new $_mb_3([], 0)), valid, $_mb_306(new $_mb_3([{ _0: "read", _1: $_mb_307([$_mb_292("intro.md"), $_mb_291(4)]) }], 1))])]), $_mb_302($_mb_290("JSON"), "stringify", [$_mb_465([$_mb_306(new $_mb_3([], 0)), valid, $_mb_306(new $_mb_3([{ _0: "read", _1: $_mb_307([$_mb_292("")]) }], 1))])]), $_mb_302($_mb_290("JSON"), "stringify", [$_mb_465([$_mb_306(new $_mb_3([], 0)), valid, $_mb_306(new $_mb_3([{ _0: "last", _1: $_mb_291(6) }], 1))])]), $_mb_302($_mb_290("JSON"), "stringify", [$_mb_465([$_mb_306(new $_mb_3([], 0)), valid, $_mb_306(new $_mb_3([{ _0: "title", _1: $_mb_302($_mb_292("a"), "repeat", [$_mb_291(4097)]) }], 1))])]), $_mb_302($_mb_290("JSON"), "stringify", [$_mb_465([$_mb_306(new $_mb_3([], 0)), valid, $_mb_306(new $_mb_3([{ _0: "read", _1: $_mb_307([$_mb_302($_mb_292("a"), "repeat", [$_mb_291(4097)])]) }], 1))])]), $_mb_302($_mb_290("JSON"), "stringify", [$_mb_465([$_mb_306(new $_mb_3([], 0)), valid, $_mb_306(new $_mb_3([{ _0: "read", _1: $_mb_302($_mb_290("Array"), "from", [$_mb_306(new $_mb_3([{ _0: "length", _1: $_mb_291(10001) }], 1)), $_mb_292((__value, i) => $_mb_292(`${$_mb_459(i)}.md`))]) }], 1))])])]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    return $_mb_564(new $_mb_182(0, _bind$4, _bind$5, _cont, _err_cont));
  }));
}
function $_mb_566(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._3;
        const _bind$3 = _$42$for_1._2;
        const _bind$4 = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const options = _bind$3[_];
          const a = $_mb_481(options);
          const before = $_mb_307($_mb_319([$_mb_320($_mb_302($_mb_290("Array"), "from", [$_mb_289(a, "store")]))]));
          const _bind$5 = $_mb_479($_mb_549(a, $_mb_297($_mb_311, []), $_mb_454()), (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$6 = $_mb_566(_cont, new $_mb_187(_cont_param, a, before, _, _bind$4, _bind$3, _cont, _err_cont));
              let _tmp$3;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$3 = _ok._0;
              } else {
                const _err$2 = _bind$6;
                _err = _err$2._0;
                break _L$2;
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
            _tmp$2 = new $_mb_187(_payload, a, before, _, _bind$4, _bind$3, _cont, _err_cont);
            continue _L;
          } else {
            return new $_mb_55($_mb_47);
          }
        } else {
          _tmp$2 = new $_mb_184(undefined);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _arg = _State_2._6;
        const _err_cont$2 = _State_2._5;
        const _bind$5 = _State_2._4;
        const _bind$6 = _State_2._3;
        const _$2 = _State_2._2;
        const a = _State_2._1;
        const _cont_param = _State_2._0;
        $_mb_302($_mb_278, "deepEqual", [$_mb_289($_mb_302(_arg, "parse", [_cont_param]), "read"), $_mb_307([$_mb_292("intro.md")])]);
        const warned = new $_mb_101($_mb_286(false));
        $_mb_297($_mb_302($_mb_289(a, "windowEvents"), "get", [$_mb_292("beforeunload")]), [$_mb_306(new $_mb_3([{ _0: "preventDefault", _1: $_mb_292(() => {
          warned.val = $_mb_286(true);
          warned.val;
          return $_mb_454();
        }) }], 1))]);
        $_mb_302($_mb_278, "equal", [warned.val, $_mb_286(true)]);
        _tmp$2 = new $_mb_185(_$2 + 1 | 0, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._7;
        const _cont$2 = _State_3._6;
        const _bind$7 = _State_3._5;
        const _bind$8 = _State_3._4;
        const _$3 = _State_3._3;
        const before = _State_3._2;
        const a$2 = _State_3._1;
        $_mb_550(a$2, $_mb_286(true));
        $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(a$2, "ids"), "get", [$_mb_292("notebook-progress-message")]), "textContent"), $_mb_303("RegExp", [$_mb_292("tab only"), $_mb_292("")])]);
        $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(a$2, "ids"), "get", [$_mb_292("notebook-progress-status")]), "textContent"), $_mb_303("RegExp", [$_mb_292("1 of 2"), $_mb_292("")])]);
        $_mb_302($_mb_278, "deepEqual", [$_mb_307($_mb_319([$_mb_320($_mb_302($_mb_290("Array"), "from", [$_mb_289(a$2, "store")]))])), before]);
        const _arg$2 = $_mb_290("JSON");
        const _bind$9 = $_mb_479($_mb_551(a$2), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$10 = $_mb_566(_cont, new $_mb_186(_cont_param$2, a$2, _$3, _bind$8, _bind$7, _err_cont$3, _arg$2));
            let _tmp$3;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$10;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$3;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$3 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_186(_payload, a$2, _$3, _bind$8, _bind$7, _err_cont$3, _arg$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
    }
  }
}
function $_mb_567() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const _bind$3 = $_mb_464($_mb_307([$_mb_306(new $_mb_3([{ _0: "failRead", _1: $_mb_286(true) }], 1)), $_mb_306(new $_mb_3([{ _0: "failWrite", _1: $_mb_286(true) }], 1)), $_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_303("Map", [$_mb_307([$_mb_307([$_mb_310, $_mb_292("{broken")])])]) }], 1))]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    return $_mb_566(_cont, new $_mb_185(0, _bind$4, _bind$5, _err_cont));
  }));
}
function $_mb_568(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const full = _State_0._2;
      const a = _State_0._1;
      $_mb_550(a, $_mb_454());
      $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-progress-message")]), "textContent"), $_mb_303("RegExp", [$_mb_292("exceeds 10,000"), $_mb_292("")])]);
      $_mb_302($_mb_278, "equal", [$_mb_302($_mb_289(a, "store"), "get", [$_mb_310]), $_mb_302($_mb_290("JSON"), "stringify", [full])]);
      return new $_mb_55(new $_mb_48($_mb_454()));
    } else {
      const _State_1 = _state$2;
      const _arg = _State_1._4;
      const _err_cont = _State_1._3;
      const _cont = _State_1._2;
      const a = _State_1._1;
      const _cont_param = _State_1._0;
      $_mb_302($_mb_278, "deepEqual", [$_mb_289($_mb_302(_arg, "parse", [_cont_param]), "read"), $_mb_307([$_mb_292("nested/README.md")])]);
      const full = $_mb_306(new $_mb_3([{ _0: "version", _1: $_mb_291(1) }, { _0: "read", _1: $_mb_302($_mb_290("Array"), "from", [$_mb_306(new $_mb_3([{ _0: "length", _1: $_mb_291(10000) }], 1)), $_mb_292((__value, i) => $_mb_292(`old-${$_mb_459(i)}.md`))]) }, { _0: "last", _1: $_mb_292("") }], 3));
      $_mb_302($_mb_289(a, "store"), "set", [$_mb_310, $_mb_302($_mb_290("JSON"), "stringify", [full])]);
      const _bind$3 = $_mb_479($_mb_549(a, $_mb_297($_mb_311, []), $_mb_454()), (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = $_mb_568(new $_mb_188(_cont_param$2, a, full));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      if (_tmp$4.$tag === 1) {
        const _Some = _tmp$4;
        const _payload = _Some._0;
        _tmp$2 = new $_mb_188(_payload, a, full);
        continue;
      } else {
        return new $_mb_55($_mb_47);
      }
    }
  }
}
function $_mb_569() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    $_mb_302($_mb_289(a, "store"), "set", [$_mb_310, $_mb_302($_mb_290("JSON"), "stringify", [$_mb_306(new $_mb_3([{ _0: "version", _1: $_mb_291(1) }, { _0: "read", _1: $_mb_307([$_mb_292("nested/README.md")]) }, { _0: "last", _1: $_mb_292("nested/README.md") }], 3))])]);
    const _arg = $_mb_290("JSON");
    const _bind$3 = $_mb_479($_mb_551(a), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_568(new $_mb_189(_cont_param, a, _cont, _err_cont, _arg));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_568(new $_mb_189(_payload, a, _cont, _err_cont, _arg));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_570(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const _arg = _State_0._1;
      const _cont_param = _State_0._0;
      $_mb_302($_mb_278, "deepEqual", [$_mb_289($_mb_302(_arg, "parse", [_cont_param]), "read"), $_mb_307([$_mb_292("intro.md")])]);
      return new $_mb_55(new $_mb_48($_mb_454()));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._3;
      const _cont = _State_1._2;
      const a = _State_1._1;
      $_mb_550(a, $_mb_286(true));
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-chapters")]), "value"), $_mb_292("")]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-open")]), "hidden"), $_mb_286(true)]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-resume")]), "disabled"), $_mb_286(true)]);
      $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-progress-status")]), "textContent"), $_mb_303("RegExp", [$_mb_292("0 of 0"), $_mb_292("")])]);
      const _arg = $_mb_290("JSON");
      const _bind$3 = $_mb_479($_mb_551(a), (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = $_mb_570(new $_mb_190(_cont_param, _arg));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      if (_tmp$4.$tag === 1) {
        const _Some = _tmp$4;
        const _payload = _Some._0;
        _tmp$2 = new $_mb_190(_payload, _arg);
        continue;
      } else {
        return new $_mb_55($_mb_47);
      }
    }
  }
}
function $_mb_571() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_306(new $_mb_3([{ _0: "payload", _1: $_mb_306(new $_mb_3([{ _0: "title", _1: $_mb_292("Empty") }, { _0: "pages", _1: $_mb_307([]) }], 2)) }], 1)));
    const _bind$3 = $_mb_479($_mb_549(a, $_mb_297($_mb_311, []), $_mb_454()), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_570(new $_mb_191(_cont_param, a, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_570(new $_mb_191(_payload, a, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_572() {
  if ($_mb_296($_mb_286(!$_mb_296($_mb_285)))) {
    return $_mb_454();
  }
  const renderer = $_mb_297($_mb_293, [$_mb_303("URL", [$_mb_292("../html/renderer_notebook.mbt"), $_mb_289($_mb_298, "url")]), $_mb_292("utf8")]);
  $_mb_302($_mb_278, "match", [renderer, $_mb_303("RegExp", [$_mb_292("notebook_bundle"), $_mb_292("")])]);
  const _bind$3 = $_mb_464($_mb_307([$_mb_292("export"), $_mb_292("file"), $_mb_292("preview"), $_mb_292("summary"), $_mb_292("items"), $_mb_292("position"), $_mb_292("apply"), $_mb_292("cancel"), $_mb_292("message")]));
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const id = _bind$5[_];
      $_mb_302($_mb_278, "ok", [$_mb_302(renderer, "includes", [$_mb_292(`id=\"notebook-progress-${$_mb_459(id)}\"`)])]);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_454();
}
function $_mb_573(app, arg_1, arg_2) {
  const source = $_mb_312(arg_1, () => $_mb_292("old-intro.md"));
  const target = $_mb_312(arg_2, () => $_mb_292("intro.md"));
  $_mb_466($_mb_297($_mb_321, [app, $_mb_292("source")]), "value", source);
  $_mb_302($_mb_297($_mb_321, [app, $_mb_292("source")]), "fire", [$_mb_292("change")]);
  $_mb_466($_mb_297($_mb_321, [app, $_mb_292("target")]), "value", target);
  $_mb_302($_mb_297($_mb_321, [app, $_mb_292("target")]), "fire", [$_mb_292("change")]);
  $_mb_302($_mb_297($_mb_321, [app, $_mb_292("review")]), "click", []);
  return $_mb_454();
}
function $_mb_574(app, mode) {
  $_mb_466($_mb_297($_mb_321, [app, $_mb_292("mode")]), "value", mode);
  $_mb_302($_mb_297($_mb_321, [app, $_mb_292("mode")]), "fire", [$_mb_292("change")]);
  return $_mb_454();
}
function $_mb_575(notes) {
  return $_mb_303("Map", [$_mb_307([$_mb_307([$_mb_323, $_mb_302($_mb_290("JSON"), "stringify", [$_mb_306(new $_mb_3([{ _0: "version", _1: $_mb_291(1) }, { _0: "notes", _1: notes }], 2))])])])]);
}
function $_mb_576(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _arg = _State_1._1;
        const _cont_param = _State_1._0;
        $_mb_297($_mb_329, [_arg, _cont_param]);
        _tmp$2 = new $_mb_192(undefined);
        continue _L;
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont = _State_2._4;
        const _cont = _State_2._3;
        const reopened = _State_2._2;
        const original = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const notes = $_mb_303("Map", [$_mb_289($_mb_302($_mb_290("JSON"), "parse", [_cont_param$2]), "notes")]);
        $_mb_302($_mb_278, "equal", [$_mb_302(notes, "get", [$_mb_292("intro.md")]), $_mb_322(original, $_mb_292("\nNew chapter insight"))]);
        $_mb_302($_mb_278, "equal", [$_mb_302(notes, "get", [$_mb_292("old-intro.md")]), original]);
        if ($_mb_296($_mb_289($_mb_289($_mb_290("process"), "env"), "MOONBOOK_RECOVERY_EVIDENCE"))) {
          const dir = $_mb_289($_mb_289($_mb_290("process"), "env"), "MOONBOOK_RECOVERY_EVIDENCE");
          $_mb_297($_mb_329, [$_mb_322(dir, $_mb_292("/recovered-notebook.json")), _cont_param$2]);
          const _arg$2 = $_mb_322(dir, $_mb_292("/recovered-notes.md"));
          const _bind$3 = $_mb_479($_mb_302(reopened, "export", []), (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$4 = $_mb_576(new $_mb_193(_cont_param$3, _arg$2));
              let _tmp$3;
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _tmp$3 = _ok._0;
              } else {
                const _err$2 = _bind$4;
                _err = _err$2._0;
                break _L$2;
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
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _tmp$3 = _ok._0;
          } else {
            return _bind$3;
          }
          const _tmp$4 = _tmp$3;
          if (_tmp$4.$tag === 1) {
            const _Some = _tmp$4;
            const _payload = _Some._0;
            _tmp$2 = new $_mb_193(_payload, _arg$2);
            continue _L;
          } else {
            return new $_mb_55($_mb_47);
          }
        } else {
          _tmp$2 = new $_mb_192(undefined);
          continue _L;
        }
      }
    }
  }
}
function $_mb_577() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const original = $_mb_292("Earlier context 東京 😀\r\nKeep exact spacing  ");
    const a = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_575($_mb_307([$_mb_307([$_mb_292("old-intro.md"), original])])) }], 1)));
    const before = $_mb_297($_mb_318, [a]);
    $_mb_302($_mb_278, "equal", [$_mb_289($_mb_297($_mb_321, [a, $_mb_292("source")]), "value"), $_mb_292(""), $_mb_292("no source is guessed")]);
    $_mb_302($_mb_278, "equal", [$_mb_289($_mb_297($_mb_321, [a, $_mb_292("target")]), "value"), $_mb_292(""), $_mb_292("no destination is guessed")]);
    $_mb_573(a, $_mb_454(), $_mb_454());
    $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
    $_mb_302($_mb_278, "equal", [$_mb_289($_mb_297($_mb_321, [a, $_mb_292("original")]), "textContent"), original]);
    $_mb_302($_mb_278, "equal", [$_mb_289($_mb_297($_mb_321, [a, $_mb_292("mode")]), "value"), $_mb_292("")]);
    $_mb_302($_mb_278, "equal", [$_mb_289($_mb_297($_mb_321, [a, $_mb_292("apply")]), "disabled"), $_mb_286(true)]);
    $_mb_302($_mb_297($_mb_321, [a, $_mb_292("apply")]), "click", []);
    $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
    $_mb_574(a, $_mb_292("copy"));
    $_mb_302($_mb_278, "equal", [$_mb_289($_mb_297($_mb_321, [a, $_mb_292("result")]), "textContent"), original]);
    $_mb_302($_mb_297($_mb_321, [a, $_mb_292("cancel")]), "click", []);
    $_mb_302($_mb_297($_mb_321, [a, $_mb_292("apply")]), "click", []);
    $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
    $_mb_573(a, $_mb_454(), $_mb_454());
    $_mb_574(a, $_mb_292("copy"));
    $_mb_302($_mb_297($_mb_321, [a, $_mb_292("apply")]), "click", []);
    const after = $_mb_297($_mb_318, [a]);
    $_mb_302($_mb_297($_mb_321, [a, $_mb_292("apply")]), "click", []);
    $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), after]);
    $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), original, $_mb_292("selected destination refreshes to saved recovery")]);
    const reopened = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }], 1)));
    $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(reopened, "ids"), "get", [$_mb_292("notebook-note")]), "value"), original]);
    $_mb_302(reopened, "select", [$_mb_292("old-intro.md")]);
    $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(reopened, "ids"), "get", [$_mb_292("notebook-note")]), "value"), original]);
    $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(reopened, "ids"), "get", [$_mb_292("notebook-open")]), "hidden"), $_mb_286(true)]);
    $_mb_302(reopened, "select", [$_mb_292("intro.md")]);
    $_mb_302(reopened, "edit", [$_mb_322(original, $_mb_292("\nNew chapter insight"))]);
    $_mb_302(reopened, "save", []);
    const _bind$3 = $_mb_479($_mb_302(reopened, "archive", []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_576(new $_mb_194(_cont_param, original, reopened, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_576(new $_mb_194(_payload, original, reopened, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_578() {
  const _bind$3 = $_mb_464($_mb_307([$_mb_307([$_mb_292("append"), $_mb_292("Current note\n\nRecovered note")]), $_mb_307([$_mb_292("replace"), $_mb_292("Recovered note")])]));
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const element_53377 = _bind$5[_];
      const mode = $_mb_289(element_53377, "0");
      const expected = $_mb_289(element_53377, "1");
      const a = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_575($_mb_307([$_mb_307([$_mb_292("old-intro.md"), $_mb_292("Recovered note")]), $_mb_307([$_mb_292("intro.md"), $_mb_292("Current note")])])) }], 1)));
      $_mb_573(a, $_mb_454(), $_mb_454());
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_297($_mb_321, [a, $_mb_292("current")]), "textContent"), $_mb_292("Current note")]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_297($_mb_321, [a, $_mb_292("mode")]), "value"), $_mb_292("")]);
      $_mb_574(a, mode);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_297($_mb_321, [a, $_mb_292("result")]), "textContent"), expected]);
      $_mb_302($_mb_297($_mb_321, [a, $_mb_292("apply")]), "click", []);
      const notes = $_mb_303("Map", [$_mb_289($_mb_302($_mb_290("JSON"), "parse", [$_mb_302($_mb_289(a, "store"), "get", [$_mb_323])]), "notes")]);
      $_mb_302($_mb_278, "equal", [$_mb_302(notes, "get", [$_mb_292("intro.md")]), expected]);
      $_mb_302($_mb_278, "equal", [$_mb_302(notes, "get", [$_mb_292("old-intro.md")]), $_mb_292("Recovered note")]);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_454();
}
function $_mb_579(_state) {
  const _State_0 = _state;
  const _arg = _State_0._3;
  const a = _State_0._2;
  const store = _State_0._1;
  const _cont_param = _State_0._0;
  $_mb_302($_mb_278, "equal", [$_mb_302($_mb_303("Map", [$_mb_289($_mb_302(_arg, "parse", [_cont_param]), "notes")]), "get", [$_mb_292("intro.md")]), $_mb_292("Unrelated unsaved draft")]);
  $_mb_302(a, "save", []);
  $_mb_302($_mb_278, "equal", [$_mb_302($_mb_303("Map", [$_mb_289($_mb_302($_mb_290("JSON"), "parse", [$_mb_302(store, "get", [$_mb_323])]), "notes")]), "get", [$_mb_292("intro.md")]), $_mb_292("Unrelated unsaved draft")]);
  return new $_mb_55(new $_mb_48($_mb_454()));
}
function $_mb_580() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const store = $_mb_575($_mb_307([$_mb_307([$_mb_292("old-intro.md"), $_mb_292("Earlier note")]), $_mb_307([$_mb_292("intro.md"), $_mb_292("Saved intro")])]));
    const progress = $_mb_302($_mb_290("JSON"), "stringify", [$_mb_306(new $_mb_3([{ _0: "version", _1: $_mb_291(1) }, { _0: "read", _1: $_mb_307([$_mb_292("old-intro.md"), $_mb_292("intro.md")]) }, { _0: "last", _1: $_mb_292("intro.md") }], 3))]);
    $_mb_302(store, "set", [$_mb_310, progress]);
    const a = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: store }], 1)));
    $_mb_302(a, "edit", [$_mb_292("Unrelated unsaved draft")]);
    $_mb_573(a, $_mb_292("old-intro.md"), $_mb_292("nested/README.md"));
    $_mb_574(a, $_mb_292("copy"));
    $_mb_302($_mb_297($_mb_321, [a, $_mb_292("apply")]), "click", []);
    $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Unrelated unsaved draft")]);
    $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-chapters")]), "value"), $_mb_292("intro.md")]);
    $_mb_302($_mb_278, "match", [$_mb_297($_mb_317, [a]), $_mb_303("RegExp", [$_mb_292("Unsaved note"), $_mb_292("")])]);
    const notes = $_mb_303("Map", [$_mb_289($_mb_302($_mb_290("JSON"), "parse", [$_mb_302(store, "get", [$_mb_323])]), "notes")]);
    $_mb_302($_mb_278, "equal", [$_mb_302(notes, "get", [$_mb_292("intro.md")]), $_mb_292("Saved intro"), $_mb_292("unrelated draft was not persisted")]);
    $_mb_302($_mb_278, "equal", [$_mb_302(notes, "get", [$_mb_292("nested/README.md")]), $_mb_292("Earlier note")]);
    $_mb_302($_mb_278, "equal", [$_mb_302(store, "get", [$_mb_310]), progress]);
    const _arg = $_mb_290("JSON");
    const _bind$3 = $_mb_479($_mb_302(a, "archive", []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_579(new $_mb_195(_cont_param, store, a, _arg));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_579(new $_mb_195(_payload, store, a, _arg));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_581() {
  const a = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_575($_mb_307([$_mb_307([$_mb_292("old-intro.md"), $_mb_292("Saved old note")]), $_mb_307([$_mb_292("intro.md"), $_mb_292("Saved destination")])])) }], 1)));
  $_mb_302(a, "edit", [$_mb_292("Destination draft")]);
  $_mb_573(a, $_mb_454(), $_mb_454());
  $_mb_574(a, $_mb_292("append"));
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_297($_mb_321, [a, $_mb_292("result")]), "textContent"), $_mb_292("Destination draft\n\nSaved old note")]);
  $_mb_302($_mb_297($_mb_321, [a, $_mb_292("apply")]), "click", []);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Destination draft\n\nSaved old note")]);
  $_mb_302(a, "select", [$_mb_292("old-intro.md")]);
  $_mb_302(a, "edit", [$_mb_292("Edited source draft")]);
  $_mb_573(a, $_mb_292("old-intro.md"), $_mb_292("nested/README.md"));
  $_mb_574(a, $_mb_292("copy"));
  $_mb_302($_mb_297($_mb_321, [a, $_mb_292("apply")]), "click", []);
  const notes = $_mb_303("Map", [$_mb_289($_mb_302($_mb_290("JSON"), "parse", [$_mb_302($_mb_289(a, "store"), "get", [$_mb_323])]), "notes")]);
  $_mb_302($_mb_278, "equal", [$_mb_302(notes, "get", [$_mb_292("old-intro.md")]), $_mb_292("Saved old note")]);
  $_mb_302($_mb_278, "equal", [$_mb_302(notes, "get", [$_mb_292("nested/README.md")]), $_mb_292("Edited source draft")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Edited source draft")]);
  $_mb_302($_mb_278, "match", [$_mb_297($_mb_317, [a]), $_mb_303("RegExp", [$_mb_292("Unsaved note"), $_mb_292("")])]);
  return $_mb_454();
}
function $_mb_582() {
  const a = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_575($_mb_307([$_mb_307([$_mb_292("old-intro.md"), $_mb_292("Source")]), $_mb_307([$_mb_292("intro.md"), $_mb_292("Destination")])])) }], 1)));
  $_mb_573(a, $_mb_454(), $_mb_454());
  $_mb_574(a, $_mb_292("replace"));
  const b = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }], 1)));
  $_mb_302(b, "edit", [$_mb_292("Newer destination")]);
  $_mb_302(b, "save", []);
  const before = $_mb_297($_mb_318, [a]);
  $_mb_302($_mb_297($_mb_321, [a, $_mb_292("apply")]), "click", []);
  $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
  $_mb_302($_mb_278, "match", [$_mb_289($_mb_297($_mb_321, [a, $_mb_292("message")]), "textContent"), $_mb_303("RegExp", [$_mb_292("changed during preview"), $_mb_292("")])]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_297($_mb_321, [a, $_mb_292("current")]), "textContent"), $_mb_292("Newer destination")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_297($_mb_321, [a, $_mb_292("mode")]), "value"), $_mb_292("")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_297($_mb_321, [a, $_mb_292("apply")]), "disabled"), $_mb_286(true)]);
  $_mb_574(a, $_mb_292("append"));
  $_mb_302($_mb_297($_mb_321, [a, $_mb_292("apply")]), "click", []);
  $_mb_302($_mb_278, "equal", [$_mb_302($_mb_303("Map", [$_mb_289($_mb_302($_mb_290("JSON"), "parse", [$_mb_302($_mb_289(a, "store"), "get", [$_mb_323])]), "notes")]), "get", [$_mb_292("intro.md")]), $_mb_292("Newer destination\n\nSource")]);
  $_mb_573(a, $_mb_454(), $_mb_454());
  $_mb_574(a, $_mb_292("replace"));
  $_mb_302(a, "edit", [$_mb_292("New destination draft")]);
  $_mb_302($_mb_297($_mb_321, [a, $_mb_292("apply")]), "click", []);
  $_mb_302($_mb_278, "match", [$_mb_289($_mb_297($_mb_321, [a, $_mb_292("message")]), "textContent"), $_mb_303("RegExp", [$_mb_292("changed during preview"), $_mb_292("")])]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_297($_mb_321, [a, $_mb_292("current")]), "textContent"), $_mb_292("New destination draft")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("New destination draft")]);
  return $_mb_454();
}
function $_mb_583() {
  const a = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_575($_mb_307([$_mb_307([$_mb_292("old-intro.md"), $_mb_292("Old note")])])) }], 1)));
  $_mb_573(a, $_mb_454(), $_mb_454());
  $_mb_574(a, $_mb_292("copy"));
  $_mb_466($_mb_297($_mb_321, [a, $_mb_292("target")]), "value", $_mb_292("nested/README.md"));
  $_mb_302($_mb_297($_mb_321, [a, $_mb_292("target")]), "fire", [$_mb_292("change")]);
  const before = $_mb_297($_mb_318, [a]);
  $_mb_302($_mb_297($_mb_321, [a, $_mb_292("apply")]), "click", []);
  $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_297($_mb_321, [a, $_mb_292("preview")]), "hidden"), $_mb_286(true)]);
  $_mb_573(a, $_mb_454(), $_mb_454());
  $_mb_574(a, $_mb_292("copy"));
  const b = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }], 1)));
  $_mb_302(b, "select", [$_mb_292("old-intro.md")]);
  $_mb_302(b, "edit", [$_mb_292("")]);
  $_mb_302(b, "save", []);
  const deleted = $_mb_297($_mb_318, [a]);
  $_mb_302($_mb_297($_mb_321, [a, $_mb_292("apply")]), "click", []);
  $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), deleted]);
  $_mb_302($_mb_278, "match", [$_mb_289($_mb_297($_mb_321, [a, $_mb_292("message")]), "textContent"), $_mb_303("RegExp", [$_mb_292("available removed-chapter note"), $_mb_292("")])]);
  return $_mb_454();
}
function $_mb_584() {
  const old = $_mb_292("old/東京 <b>.md");
  const target = $_mb_292("new/東京 <b>.md");
  const text = $_mb_292("<script>literal()</script> &\n# Note");
  const payload = $_mb_306(new $_mb_3([{ _0: "title", _1: $_mb_292("Book") }, { _0: "pages", _1: $_mb_307([$_mb_306(new $_mb_3([{ _0: "title", _1: $_mb_292("Same title") }, { _0: "path", _1: $_mb_292("other.md") }, { _0: "href", _1: $_mb_292("../other.html") }], 3)), $_mb_306(new $_mb_3([{ _0: "title", _1: $_mb_292("Same title") }, { _0: "path", _1: target }, { _0: "href", _1: $_mb_292("../new.html") }], 3))]) }], 2));
  const a = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_575($_mb_307([$_mb_307([old, text])])) }, { _0: "payload", _1: payload }], 2)));
  $_mb_573(a, old, target);
  $_mb_574(a, $_mb_292("copy"));
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_297($_mb_321, [a, $_mb_292("original")]), "textContent"), text]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289($_mb_297($_mb_321, [a, $_mb_292("original")]), "children"), "length"), $_mb_291(0)]);
  $_mb_302($_mb_278, "ok", [$_mb_302($_mb_289($_mb_297($_mb_321, [a, $_mb_292("summary")]), "textContent"), "includes", [target])]);
  $_mb_302($_mb_297($_mb_321, [a, $_mb_292("apply")]), "click", []);
  const notes = $_mb_303("Map", [$_mb_289($_mb_302($_mb_290("JSON"), "parse", [$_mb_302($_mb_289(a, "store"), "get", [$_mb_323])]), "notes")]);
  $_mb_302($_mb_278, "equal", [$_mb_302(notes, "get", [target]), text]);
  $_mb_302($_mb_278, "equal", [$_mb_302(notes, "get", [old]), text]);
  $_mb_302($_mb_278, "equal", [$_mb_302(notes, "has", [$_mb_292("other.md")]), $_mb_286(false)]);
  return $_mb_454();
}
function $_mb_585(_state) {
  const _State_0 = _state;
  const _arg = _State_0._2;
  const a = _State_0._1;
  const _cont_param = _State_0._0;
  const notes = $_mb_303("Map", [$_mb_289($_mb_302(_arg, "parse", [_cont_param]), "notes")]);
  $_mb_302($_mb_278, "equal", [$_mb_302(notes, "get", [$_mb_292("intro.md")]), $_mb_292("Keep both copies")]);
  $_mb_302($_mb_278, "equal", [$_mb_302(notes, "get", [$_mb_292("old-intro.md")]), $_mb_292("Keep both copies")]);
  const warned = new $_mb_101($_mb_286(false));
  $_mb_297($_mb_302($_mb_289(a, "windowEvents"), "get", [$_mb_292("beforeunload")]), [$_mb_306(new $_mb_3([{ _0: "preventDefault", _1: $_mb_292(() => {
    warned.val = $_mb_286(true);
    warned.val;
    return $_mb_454();
  }) }], 1))]);
  $_mb_302($_mb_278, "equal", [warned.val, $_mb_286(true)]);
  return new $_mb_55(new $_mb_48($_mb_454()));
}
function $_mb_586() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_575($_mb_307([$_mb_307([$_mb_292("old-intro.md"), $_mb_292("Keep both copies")])])) }, { _0: "failWrite", _1: $_mb_286(true) }], 2)));
    const before = $_mb_297($_mb_318, [a]);
    $_mb_573(a, $_mb_454(), $_mb_454());
    $_mb_574(a, $_mb_292("copy"));
    $_mb_302($_mb_297($_mb_321, [a, $_mb_292("apply")]), "click", []);
    $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
    $_mb_302($_mb_278, "match", [$_mb_289($_mb_297($_mb_321, [a, $_mb_292("message")]), "textContent"), $_mb_303("RegExp", [$_mb_292("tab only"), $_mb_292("")])]);
    const _arg = $_mb_290("JSON");
    const _bind$3 = $_mb_479($_mb_302(a, "archive", []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_585(new $_mb_196(_cont_param, a, _arg));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_585(new $_mb_196(_payload, a, _arg));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_587() {
  const empty = $_mb_481($_mb_454());
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_297($_mb_321, [empty, $_mb_292("review")]), "disabled"), $_mb_286(true)]);
  const removed_only = $_mb_481($_mb_306(new $_mb_3([{ _0: "payload", _1: $_mb_306(new $_mb_3([{ _0: "title", _1: $_mb_292("No chapters") }, { _0: "pages", _1: $_mb_307([]) }], 2)) }, { _0: "store", _1: $_mb_575($_mb_307([$_mb_307([$_mb_292("old-intro.md"), $_mb_292("Note")])])) }], 2)));
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_297($_mb_321, [removed_only, $_mb_292("review")]), "disabled"), $_mb_286(true)]);
  const a = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_575($_mb_307([$_mb_307([$_mb_292("old-intro.md"), $_mb_292("Note")])])) }], 1)));
  const before = $_mb_297($_mb_318, [a]);
  $_mb_573(a, $_mb_292("old-intro.md"), $_mb_292(""));
  $_mb_302($_mb_278, "match", [$_mb_289($_mb_297($_mb_321, [a, $_mb_292("message")]), "textContent"), $_mb_303("RegExp", [$_mb_292("Choose a current destination"), $_mb_292("")])]);
  $_mb_573(a, $_mb_292("intro.md"), $_mb_292("nested/README.md"));
  $_mb_302($_mb_278, "match", [$_mb_289($_mb_297($_mb_321, [a, $_mb_292("message")]), "textContent"), $_mb_303("RegExp", [$_mb_292("available removed"), $_mb_292("")])]);
  $_mb_302($_mb_297($_mb_321, [a, $_mb_292("apply")]), "click", []);
  $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
  return $_mb_454();
}
function $_mb_588() {
  if ($_mb_296($_mb_286(!$_mb_296($_mb_285)))) {
    return $_mb_454();
  }
  const renderer = $_mb_297($_mb_293, [$_mb_303("URL", [$_mb_292("../html/renderer_notebook.mbt"), $_mb_289($_mb_298, "url")]), $_mb_292("utf8")]);
  $_mb_302($_mb_278, "match", [renderer, $_mb_303("RegExp", [$_mb_292("notebook_bundle"), $_mb_292("")])]);
  const _bind$3 = $_mb_464($_mb_307([$_mb_292("source"), $_mb_292("target"), $_mb_292("review"), $_mb_292("message"), $_mb_292("preview"), $_mb_292("summary"), $_mb_292("original"), $_mb_292("current"), $_mb_292("mode"), $_mb_292("result"), $_mb_292("apply"), $_mb_292("cancel")]));
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const id = _bind$5[_];
      $_mb_302($_mb_278, "ok", [$_mb_302(renderer, "includes", [$_mb_292(`id=\"notebook-recovery-${$_mb_459(id)}\"`)])]);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_454();
}
function $_mb_589(app, path, checked) {
  const row = $_mb_302($_mb_297($_mb_327, [app]), "find", [$_mb_292((item) => $_mb_286($_mb_287($_mb_289($_mb_288($_mb_289(item, "children"), $_mb_291(0)), "textContent"), path)))]);
  $_mb_302($_mb_278, "ok", [row, $_mb_322($_mb_292("incoming path is displayed: "), path)]);
  const checkbox = $_mb_288($_mb_289($_mb_288($_mb_289(row, "children"), $_mb_291(3)), "children"), $_mb_291(0));
  $_mb_466(checkbox, "checked", checked);
  $_mb_302(checkbox, "fire", [$_mb_292("change")]);
  return $_mb_454();
}
function $_mb_590(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _arg = _State_1._1;
        const _cont_param = _State_1._0;
        $_mb_297($_mb_329, [_arg, _cont_param]);
        _tmp$2 = new $_mb_197(undefined);
        continue _L;
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont = _State_2._6;
        const _cont = _State_2._5;
        const result = _State_2._4;
        const reopened = _State_2._3;
        const a = _State_2._2;
        const text = _State_2._1;
        const _cont_param$2 = _State_2._0;
        $_mb_302($_mb_278, "ok", [$_mb_286(!$_mb_296($_mb_302(_cont_param$2, "includes", [$_mb_292("Private retired note")])))]);
        const count = $_mb_289($_mb_289(a, "writes"), "length");
        $_mb_302(a, "apply", []);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289(a, "writes"), "length"), count, $_mb_292("completed apply cannot repeat")]);
        if ($_mb_296($_mb_289($_mb_289($_mb_290("process"), "env"), "MOONBOOK_SELECTION_EVIDENCE"))) {
          $_mb_297($_mb_329, [$_mb_322($_mb_289($_mb_289($_mb_290("process"), "env"), "MOONBOOK_SELECTION_EVIDENCE"), $_mb_292("/incoming-notebook.json")), text]);
          $_mb_297($_mb_329, [$_mb_322($_mb_289($_mb_289($_mb_290("process"), "env"), "MOONBOOK_SELECTION_EVIDENCE"), $_mb_292("/selected-restored-notebook.json")), result]);
          const _arg$2 = $_mb_322($_mb_289($_mb_289($_mb_290("process"), "env"), "MOONBOOK_SELECTION_EVIDENCE"), $_mb_292("/selected-restored-notes.md"));
          const _bind$3 = $_mb_479($_mb_302(reopened, "export", []), (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$4 = $_mb_590(new $_mb_198(_cont_param$3, _arg$2));
              let _tmp$3;
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _tmp$3 = _ok._0;
              } else {
                const _err$2 = _bind$4;
                _err = _err$2._0;
                break _L$2;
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
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _tmp$3 = _ok._0;
          } else {
            return _bind$3;
          }
          const _tmp$4 = _tmp$3;
          if (_tmp$4.$tag === 1) {
            const _Some = _tmp$4;
            const _payload = _Some._0;
            _tmp$2 = new $_mb_198(_payload, _arg$2);
            continue _L;
          } else {
            return new $_mb_55($_mb_47);
          }
        } else {
          _tmp$2 = new $_mb_197(undefined);
          continue _L;
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$2 = _State_3._5;
        const _cont$2 = _State_3._4;
        const reopened$2 = _State_3._3;
        const a$2 = _State_3._2;
        const text$2 = _State_3._1;
        const _cont_param$3 = _State_3._0;
        $_mb_302($_mb_278, "equal", [$_mb_302($_mb_303("Map", [$_mb_289($_mb_302($_mb_290("JSON"), "parse", [_cont_param$3]), "notes")]), "get", [$_mb_292("nested/README.md")]), $_mb_292("Research after selective restore")]);
        const _bind$3 = $_mb_479($_mb_302(reopened$2, "export", []), (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$4 = $_mb_590(new $_mb_199(_cont_param$4, text$2, a$2, reopened$2, _cont_param$3, _cont$2, _err_cont$2));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_199(_payload, text$2, a$2, reopened$2, _cont_param$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$3 = _State_4._7;
        const _cont$3 = _State_4._6;
        const progress_before = _State_4._5;
        const writes_before = _State_4._4;
        const before = _State_4._3;
        const a$3 = _State_4._2;
        const text$3 = _State_4._1;
        $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a$3]), before]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289(a$3, "writes"), "length"), writes_before]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_297($_mb_327, [a$3]), "length"), $_mb_291(3)]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_288($_mb_289($_mb_288($_mb_297($_mb_327, [a$3]), $_mb_291(2)), "children"), $_mb_291(0)), "textContent"), $_mb_292("removed/<old>.md")]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_288($_mb_289($_mb_288($_mb_297($_mb_327, [a$3]), $_mb_291(2)), "children"), $_mb_291(2)), "textContent"), $_mb_292("Private retired note <script>inert</script>")]);
        $_mb_302($_mb_278, "match", [$_mb_289($_mb_288($_mb_289($_mb_288($_mb_297($_mb_327, [a$3]), $_mb_291(2)), "children"), $_mb_291(1)), "textContent"), $_mb_303("RegExp", [$_mb_292("Removed chapter"), $_mb_292("")])]);
        $_mb_297($_mb_330, [a$3]);
        $_mb_589(a$3, $_mb_292("nested/README.md"), $_mb_286(true));
        $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(a$3, "ids"), "get", [$_mb_292("notebook-archive-selection")]), "textContent"), $_mb_303("RegExp", [$_mb_292("1 of 3"), $_mb_292("")])]);
        $_mb_302(a$3, "apply", []);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289(a$3, "writes"), "length"), $_mb_322(writes_before, $_mb_291(1))]);
        $_mb_302($_mb_278, "equal", [$_mb_302($_mb_297($_mb_326, [a$3]), "get", [$_mb_292("intro.md")]), $_mb_292("Saved destination introduction")]);
        $_mb_302($_mb_278, "equal", [$_mb_302($_mb_297($_mb_326, [a$3]), "has", [$_mb_292("removed/<old>.md")]), $_mb_286(false)]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a$3, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Unsaved destination introduction")]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_511(a$3, $_mb_292("Unsaved"), $_mb_292("draft")), "length"), $_mb_291(1)]);
        $_mb_302($_mb_278, "equal", [$_mb_302($_mb_289(a$3, "store"), "get", [$_mb_328]), progress_before]);
        const reopened$3 = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a$3, "store") }], 1)));
        $_mb_302(reopened$3, "select", [$_mb_292("nested/README.md")]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(reopened$3, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Research 東京 😀\r\nExactly retained")]);
        $_mb_302(reopened$3, "edit", [$_mb_292("Research after selective restore")]);
        $_mb_302(reopened$3, "save", []);
        const _bind$4 = $_mb_479($_mb_302(reopened$3, "archive", []), (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$5 = $_mb_590(new $_mb_200(_cont_param$4, text$3, a$3, reopened$3, _cont$3, _err_cont$3));
            let _tmp$5;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_200(_payload, text$3, a$3, reopened$3, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      default: {
        const _State_5 = _state$2;
        const _arg$2 = _State_5._3;
        const _err_cont$4 = _State_5._2;
        const _cont$4 = _State_5._1;
        const _cont_param$4 = _State_5._0;
        const transfer = $_mb_302(_arg$2, "parse", [_cont_param$4]);
        $_mb_302($_mb_289(transfer, "notes"), "push", [$_mb_307([$_mb_292("removed/<old>.md"), $_mb_292("Private retired note <script>inert</script>")])]);
        const text$4 = $_mb_302($_mb_290("JSON"), "stringify", [transfer]);
        const a$4 = $_mb_481($_mb_454());
        $_mb_302(a$4, "edit", [$_mb_292("Saved destination introduction")]);
        $_mb_302(a$4, "save", []);
        $_mb_297($_mb_313, [a$4]);
        $_mb_302(a$4, "edit", [$_mb_292("Unsaved destination introduction")]);
        const before$2 = $_mb_297($_mb_318, [a$4]);
        const writes_before$2 = $_mb_289($_mb_289(a$4, "writes"), "length");
        const progress_before$2 = $_mb_302($_mb_289(a$4, "store"), "get", [$_mb_328]);
        const _bind$5 = $_mb_479($_mb_302(a$4, "import", [text$4]), (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$6 = $_mb_590(new $_mb_201(_cont_param$5, text$4, a$4, before$2, writes_before$2, progress_before$2, _cont$4, _err_cont$4));
            let _tmp$7;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$8 = _tmp$7;
            if (_tmp$8.$tag === 1) {
              const _Some = _tmp$8;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_201(_payload, text$4, a$4, before$2, writes_before$2, progress_before$2, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
    }
  }
}
function $_mb_591() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const source = $_mb_481($_mb_306(new $_mb_3([{ _0: "href", _1: $_mb_292("https://other.test/source/__moonbook/notebook.html") }], 1)));
    $_mb_302(source, "edit", [$_mb_292("Archive introduction")]);
    $_mb_302(source, "save", []);
    $_mb_302(source, "select", [$_mb_292("nested/README.md")]);
    $_mb_302(source, "edit", [$_mb_292("Research 東京 😀\r\nExactly retained")]);
    $_mb_302(source, "save", []);
    const _arg = $_mb_290("JSON");
    const _bind$3 = $_mb_479($_mb_302(source, "archive", []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_590(new $_mb_202(_cont_param, _cont, _err_cont, _arg));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_590(new $_mb_202(_payload, _cont, _err_cont, _arg));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_592(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const a = _State_0._1;
      const _bind$3 = $_mb_464($_mb_307([$_mb_292("notebook-archive-all"), $_mb_292("notebook-archive-none"), $_mb_292("notebook-archive-apply")]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$4) {
          const id = _bind$5[_];
          $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [id]), "disabled"), $_mb_286(true)]);
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      $_mb_302(a, "apply", []);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289(a, "writes"), "length"), $_mb_291(0)]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Keep this unsaved")]);
      return new $_mb_55(new $_mb_48($_mb_454()));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const before = _State_1._2;
      const a = _State_1._1;
      $_mb_297($_mb_330, [a]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-archive-apply")]), "disabled"), $_mb_286(true)]);
      $_mb_302(a, "apply", []);
      $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289(a, "writes"), "length"), $_mb_291(0)]);
      $_mb_302($_mb_278, "match", [$_mb_297($_mb_317, [a]), $_mb_303("RegExp", [$_mb_292("No notes selected"), $_mb_292("")])]);
      $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-archive-all")]), "click", []);
      $_mb_302($_mb_278, "equal", [$_mb_302($_mb_297($_mb_327, [a]), "every", [$_mb_292((row) => $_mb_289($_mb_288($_mb_289($_mb_288($_mb_289(row, "children"), $_mb_291(3)), "children"), $_mb_291(0)), "checked"))]), $_mb_286(true)]);
      $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-archive-selection")]), "textContent"), $_mb_303("RegExp", [$_mb_292("2 of 2"), $_mb_292("")])]);
      $_mb_302(a, "cancel", []);
      $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
      const _bind$3 = $_mb_479($_mb_302(a, "import", [$_mb_297($_mb_316, [$_mb_307([])])]), (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = $_mb_592(new $_mb_203(_cont_param, a));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      if (_tmp$4.$tag === 1) {
        const _Some = _tmp$4;
        const _payload = _Some._0;
        _tmp$2 = new $_mb_203(_payload, a);
        continue;
      } else {
        return new $_mb_55($_mb_47);
      }
    }
  }
}
function $_mb_593() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    $_mb_302(a, "edit", [$_mb_292("Keep this unsaved")]);
    const before = $_mb_297($_mb_318, [a]);
    const _bind$3 = $_mb_479($_mb_302(a, "import", [$_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_292("a.md"), $_mb_292("First")]), $_mb_307([$_mb_292("b.md"), $_mb_292("Second")])])])]), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_592(new $_mb_204(_cont_param, a, before, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_592(new $_mb_204(_payload, a, before, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_594(_state) {
  const _State_0 = _state;
  const a = _State_0._1;
  $_mb_466($_mb_288($_mb_302(a, "choices", []), $_mb_291(0)), "value", $_mb_292("import"));
  $_mb_466($_mb_288($_mb_302(a, "choices", []), $_mb_291(1)), "value", $_mb_292("import"));
  $_mb_589(a, $_mb_292("intro.md"), $_mb_286(false));
  $_mb_589(a, $_mb_292("extra.md"), $_mb_286(false));
  $_mb_302(a, "apply", []);
  $_mb_302($_mb_278, "deepEqual", [$_mb_307($_mb_319([$_mb_320($_mb_302($_mb_290("Array"), "from", [$_mb_297($_mb_326, [a])]))])), $_mb_307([$_mb_307([$_mb_292("intro.md"), $_mb_292("Local intro")]), $_mb_307([$_mb_292("nested/README.md"), $_mb_292("Incoming nested")])])]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Incoming nested")]);
  $_mb_302($_mb_278, "match", [$_mb_297($_mb_317, [a]), $_mb_303("RegExp", [$_mb_292("1 selected notes imported"), $_mb_292("")])]);
  return new $_mb_55(new $_mb_48($_mb_454()));
}
function $_mb_595() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    $_mb_302(a, "edit", [$_mb_292("Local intro")]);
    $_mb_302(a, "save", []);
    $_mb_302(a, "select", [$_mb_292("nested/README.md")]);
    $_mb_302(a, "edit", [$_mb_292("Local nested")]);
    $_mb_302(a, "save", []);
    const _bind$3 = $_mb_479($_mb_302(a, "import", [$_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_292("intro.md"), $_mb_292("Incoming intro")]), $_mb_307([$_mb_292("nested/README.md"), $_mb_292("Incoming nested")]), $_mb_307([$_mb_292("extra.md"), $_mb_292("Do not restore")])])])]), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_594(new $_mb_205(_cont_param, a));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_594(new $_mb_205(_payload, a));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_596(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const a = _State_0._1;
        $_mb_466($_mb_288($_mb_302(a, "choices", []), $_mb_291(0)), "value", $_mb_292("import"));
        $_mb_302(a, "apply", []);
        $_mb_302($_mb_278, "equal", [$_mb_302($_mb_297($_mb_326, [a]), "get", [$_mb_292("intro.md")]), $_mb_292("Chosen replacement")]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_511(a, $_mb_292(""), $_mb_292("draft")), "length"), $_mb_291(0)]);
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const count = _State_1._3;
        const before = _State_1._2;
        const a$2 = _State_1._1;
        $_mb_302(a$2, "apply", []);
        $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a$2]), before]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289(a$2, "writes"), "length"), count]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_511(a$2, $_mb_292("Draft"), $_mb_292("draft")), "length"), $_mb_291(1)]);
        const _bind$3 = $_mb_479($_mb_302(a$2, "import", [$_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_292("intro.md"), $_mb_292("Chosen replacement")])])])]), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$4 = $_mb_596(new $_mb_206(_cont_param, a$2));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_206(_payload, a$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const _cont$2 = _State_2._4;
        const count$2 = _State_2._3;
        const before$2 = _State_2._2;
        const a$3 = _State_2._1;
        $_mb_302(a$3, "apply", []);
        $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a$3]), before$2]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289(a$3, "writes"), "length"), count$2]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_511(a$3, $_mb_292("Draft"), $_mb_292("draft")), "length"), $_mb_291(1)]);
        const _bind$4 = $_mb_479($_mb_302(a$3, "import", [$_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_292("intro.md"), $_mb_292("Draft local")])])])]), (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$5 = $_mb_596(new $_mb_207(_cont_param, a$3, before$2, count$2, _cont$2, _err_cont$2));
            let _tmp$5;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_207(_payload, a$3, before$2, count$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
    }
  }
}
function $_mb_597() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    $_mb_302(a, "edit", [$_mb_292("Original saved")]);
    $_mb_302(a, "save", []);
    $_mb_302(a, "edit", [$_mb_292("Draft local")]);
    const before = $_mb_297($_mb_318, [a]);
    const count = $_mb_289($_mb_289(a, "writes"), "length");
    const _bind$3 = $_mb_479($_mb_302(a, "import", [$_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_292("intro.md"), $_mb_292("Different incoming")])])])]), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_596(new $_mb_208(_cont_param, a, before, count, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_596(new $_mb_208(_payload, a, before, count, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_598(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const _arg = _State_0._2;
      const a = _State_0._1;
      const _cont_param = _State_0._0;
      $_mb_302($_mb_278, "equal", [$_mb_302($_mb_303("Map", [$_mb_289($_mb_302(_arg, "parse", [_cont_param]), "notes")]), "has", [$_mb_292("intro.md")]), $_mb_286(false), $_mb_292("archive still overlays unsaved deletion")]);
      $_mb_302(a, "save", []);
      $_mb_302($_mb_278, "equal", [$_mb_302($_mb_297($_mb_326, [a]), "has", [$_mb_292("intro.md")]), $_mb_286(false)]);
      return new $_mb_55(new $_mb_48($_mb_454()));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._3;
      const _cont = _State_1._2;
      const a = _State_1._1;
      $_mb_589(a, $_mb_292("intro.md"), $_mb_286(false));
      $_mb_302(a, "apply", []);
      $_mb_302($_mb_278, "equal", [$_mb_302($_mb_297($_mb_326, [a]), "get", [$_mb_292("intro.md")]), $_mb_292("Saved text")]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("")]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-chapters")]), "value"), $_mb_292("intro.md")]);
      const _arg = $_mb_290("JSON");
      const _bind$3 = $_mb_479($_mb_302(a, "archive", []), (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = $_mb_598(new $_mb_209(_cont_param, a, _arg));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      if (_tmp$4.$tag === 1) {
        const _Some = _tmp$4;
        const _payload = _Some._0;
        _tmp$2 = new $_mb_209(_payload, a, _arg);
        continue;
      } else {
        return new $_mb_55($_mb_47);
      }
    }
  }
}
function $_mb_599() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    $_mb_302(a, "edit", [$_mb_292("Saved text")]);
    $_mb_302(a, "save", []);
    $_mb_302(a, "edit", [$_mb_292("")]);
    const _bind$3 = $_mb_479($_mb_302(a, "import", [$_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_292("intro.md"), $_mb_292("Skipped incoming")]), $_mb_307([$_mb_292("nested/README.md"), $_mb_292("Selected incoming")])])])]), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_598(new $_mb_210(_cont_param, a, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_598(new $_mb_210(_payload, a, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_600(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _cont_param = _State_0._0;
        $_mb_302($_mb_278, "ok", [$_mb_302(_cont_param, "includes", [$_mb_292("Continued after external editing")])]);
        $_mb_302($_mb_278, "ok", [$_mb_286(!$_mb_296($_mb_302(_cont_param, "includes", [$_mb_292("First section")])))]);
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._3;
        const _cont = _State_1._2;
        const a = _State_1._1;
        $_mb_302($_mb_278, "match", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-archive-summary")]), "textContent"), $_mb_303("RegExp", [$_mb_292("Edited Markdown"), $_mb_292("")])]);
        $_mb_297($_mb_330, [a]);
        $_mb_589(a, $_mb_292("nested/README.md"), $_mb_286(true));
        $_mb_302(a, "apply", []);
        $_mb_302($_mb_278, "deepEqual", [$_mb_307($_mb_319([$_mb_320($_mb_302($_mb_290("Array"), "from", [$_mb_297($_mb_326, [a])]))])), $_mb_307([$_mb_307([$_mb_292("nested/README.md"), $_mb_292("Edited second section")])])]);
        const reloaded = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }], 1)));
        $_mb_302(reloaded, "select", [$_mb_292("nested/README.md")]);
        $_mb_302(reloaded, "edit", [$_mb_292("Continued after external editing")]);
        $_mb_302(reloaded, "save", []);
        const _bind$3 = $_mb_479($_mb_302(reloaded, "export", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$4 = $_mb_600(new $_mb_211(_cont_param$2));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_211(_payload);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._2;
        const _cont$2 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const text = $_mb_302(_cont_param$2, "replace", [$_mb_292("> Second section"), $_mb_292("> Edited second section")]);
        const a$2 = $_mb_481($_mb_454());
        const _bind$4 = $_mb_479($_mb_302(a$2, "import", [text]), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$5 = $_mb_600(new $_mb_212(_cont_param$3, a$2, _cont$2, _err_cont$2));
            let _tmp$5;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_212(_payload, a$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
    }
  }
}
function $_mb_601() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const source = $_mb_481($_mb_454());
    $_mb_302(source, "edit", [$_mb_292("First section")]);
    $_mb_302(source, "save", []);
    $_mb_302(source, "select", [$_mb_292("nested/README.md")]);
    $_mb_302(source, "edit", [$_mb_292("Second section")]);
    const _bind$3 = $_mb_479($_mb_302(source, "export", []), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_600(new $_mb_213(_cont_param, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_600(new $_mb_213(_payload, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_602(_state) {
  const _State_0 = _state;
  const a = _State_0._1;
  $_mb_466($_mb_288($_mb_302(a, "choices", []), $_mb_291(0)), "value", $_mb_292("import"));
  $_mb_589(a, $_mb_292("gone.md"), $_mb_286(false));
  const b = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }], 1)));
  $_mb_302(b, "edit", [$_mb_292("Newer original")]);
  $_mb_302(b, "save", []);
  const before = $_mb_297($_mb_318, [a]);
  const count = $_mb_289($_mb_289(a, "writes"), "length");
  $_mb_302(a, "apply", []);
  $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289(a, "writes"), "length"), count]);
  $_mb_302($_mb_278, "equal", [$_mb_302($_mb_297($_mb_327, [a]), "every", [$_mb_292((row) => $_mb_286(!$_mb_296($_mb_289($_mb_288($_mb_289($_mb_288($_mb_289(row, "children"), $_mb_291(3)), "children"), $_mb_291(0)), "checked"))))]), $_mb_286(true)]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-archive-apply")]), "disabled"), $_mb_286(true)]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_288($_mb_302(a, "choices", []), $_mb_291(0)), "value"), $_mb_292("keep")]);
  $_mb_302(a, "apply", []);
  $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
  $_mb_589(a, $_mb_292("nested/README.md"), $_mb_286(true));
  $_mb_302(a, "apply", []);
  $_mb_302($_mb_278, "deepEqual", [$_mb_307($_mb_319([$_mb_320($_mb_302($_mb_290("Array"), "from", [$_mb_297($_mb_326, [a])]))])), $_mb_307([$_mb_307([$_mb_292("intro.md"), $_mb_292("Newer original")]), $_mb_307([$_mb_292("nested/README.md"), $_mb_292("Incoming nested")])])]);
  return new $_mb_55(new $_mb_48($_mb_454()));
}
function $_mb_603() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    $_mb_302(a, "edit", [$_mb_292("Original")]);
    $_mb_302(a, "save", []);
    const _bind$3 = $_mb_479($_mb_302(a, "import", [$_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_292("intro.md"), $_mb_292("Incoming intro")]), $_mb_307([$_mb_292("nested/README.md"), $_mb_292("Incoming nested")]), $_mb_307([$_mb_292("gone.md"), $_mb_292("Skip removed")])])])]), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_602(new $_mb_214(_cont_param, a));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_602(new $_mb_214(_payload, a));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_604(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const before = _State_0._2;
      const a = _State_0._1;
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_288($_mb_289($_mb_288($_mb_289($_mb_288($_mb_297($_mb_327, [a]), $_mb_291(0)), "children"), $_mb_291(3)), "children"), $_mb_291(0)), "checked"), $_mb_286(true)]);
      $_mb_302(a, "cancel", []);
      $_mb_302(a, "apply", []);
      $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Unsaved")]);
      return new $_mb_55(new $_mb_48($_mb_454()));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const before = _State_1._2;
      const a = _State_1._1;
      $_mb_297($_mb_330, [a]);
      $_mb_302(a, "cancel", []);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_297($_mb_327, [a]), "length"), $_mb_291(0)]);
      $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
      const _bind$3 = $_mb_479($_mb_302(a, "import", [$_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_292("second.md"), $_mb_292("Second")])])])]), (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = $_mb_604(new $_mb_215(_cont_param, a, before));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      if (_tmp$4.$tag === 1) {
        const _Some = _tmp$4;
        const _payload = _Some._0;
        _tmp$2 = new $_mb_215(_payload, a, before);
        continue;
      } else {
        return new $_mb_55($_mb_47);
      }
    }
  }
}
function $_mb_605() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    $_mb_302(a, "edit", [$_mb_292("Unsaved")]);
    const before = $_mb_297($_mb_318, [a]);
    const _bind$3 = $_mb_479($_mb_302(a, "import", [$_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_292("first.md"), $_mb_292("First")])])])]), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_604(new $_mb_216(_cont_param, a, before, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_604(new $_mb_216(_payload, a, before, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_606(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._3;
        const _bind$3 = _$42$for_1._2;
        const _bind$4 = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const options = _bind$3[_];
          const a = $_mb_481(options);
          const before = $_mb_297($_mb_318, [a]);
          const _bind$5 = $_mb_479($_mb_302(a, "import", [$_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_292("removed/東京.md"), $_mb_292("Selected old note")]), $_mb_307([$_mb_292("skip.md"), $_mb_292("Excluded note")])])])]), (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$6 = $_mb_606(_cont, new $_mb_221(_cont_param, a, before, _, _bind$4, _bind$3, _cont, _err_cont));
              let _tmp$3;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$3 = _ok._0;
              } else {
                const _err$2 = _bind$6;
                _err = _err$2._0;
                break _L$2;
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
            _tmp$2 = new $_mb_221(_payload, a, before, _, _bind$4, _bind$3, _cont, _err_cont);
            continue _L;
          } else {
            return new $_mb_55($_mb_47);
          }
        } else {
          _tmp$2 = new $_mb_217(undefined);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._4;
        const _bind$5 = _State_2._3;
        const _bind$6 = _State_2._2;
        const _$2 = _State_2._1;
        const _cont_param = _State_2._0;
        $_mb_302($_mb_278, "ok", [$_mb_286(!$_mb_296($_mb_302(_cont_param, "includes", [$_mb_292("Excluded note")])))]);
        _tmp$2 = new $_mb_218(_$2 + 1 | 0, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
      case 3: {
        const _State_3 = _state$2;
        const _arg = _State_3._7;
        const _err_cont$3 = _State_3._6;
        const _cont$2 = _State_3._5;
        const _bind$7 = _State_3._4;
        const _bind$8 = _State_3._3;
        const _$3 = _State_3._2;
        const a = _State_3._1;
        const _cont_param$2 = _State_3._0;
        $_mb_302($_mb_278, "deepEqual", [$_mb_289($_mb_302(_arg, "parse", [_cont_param$2]), "notes"), $_mb_307([$_mb_307([$_mb_292("removed/東京.md"), $_mb_292("Edited recovered note")])])]);
        const _bind$9 = $_mb_479($_mb_302(a, "export", []), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$10 = $_mb_606(_cont, new $_mb_219(_cont_param$3, _$3, _bind$8, _bind$7, _err_cont$3));
            let _tmp$3;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$10;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$3;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$3 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_219(_payload, _$3, _bind$8, _bind$7, _err_cont$3);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._7;
        const _cont$3 = _State_4._6;
        const _bind$10 = _State_4._5;
        const _bind$11 = _State_4._4;
        const _$4 = _State_4._3;
        const before = _State_4._2;
        const a$2 = _State_4._1;
        $_mb_297($_mb_330, [a$2]);
        $_mb_589(a$2, $_mb_292("removed/東京.md"), $_mb_286(true));
        $_mb_302(a$2, "apply", []);
        $_mb_302($_mb_278, "match", [$_mb_297($_mb_317, [a$2]), $_mb_303("RegExp", [$_mb_292("tab only"), $_mb_292("")])]);
        $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a$2]), before]);
        $_mb_302(a$2, "select", [$_mb_292("removed/東京.md")]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a$2, "ids"), "get", [$_mb_292("notebook-open")]), "hidden"), $_mb_286(true)]);
        $_mb_302(a$2, "edit", [$_mb_292("Edited recovered note")]);
        $_mb_302(a$2, "save", []);
        const _arg$2 = $_mb_290("JSON");
        const _bind$12 = $_mb_479($_mb_302(a$2, "archive", []), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$13 = $_mb_606(_cont, new $_mb_220(_cont_param$3, a$2, _$4, _bind$11, _bind$10, _cont$3, _err_cont$4, _arg$2));
            let _tmp$5;
            if (_bind$13.$tag === 1) {
              const _ok = _bind$13;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$13;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$5;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$5 = _ok._0;
        } else {
          return _bind$12;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_220(_payload, a$2, _$4, _bind$11, _bind$10, _cont$3, _err_cont$4, _arg$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
    }
  }
}
function $_mb_607() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const key = $_mb_292("moonbook.reader-notebook.v1:https://example.test/library/aurora/");
    const _bind$3 = $_mb_464($_mb_307([$_mb_306(new $_mb_3([{ _0: "failWrite", _1: $_mb_286(true) }], 1)), $_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_303("Map", [$_mb_307([$_mb_307([key, $_mb_292("{unreadable")])])]) }], 1))]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    return $_mb_606(_cont, new $_mb_218(0, _bind$4, _bind$5, _err_cont));
  }));
}
function $_mb_608(_state) {
  const _State_0 = _state;
  const a = _State_0._1;
  const row = $_mb_288($_mb_297($_mb_327, [a]), $_mb_291(0));
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_288($_mb_289(row, "children"), $_mb_291(3)), "textContent"), $_mb_292("Include incoming note for chapter <img>.md")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_288($_mb_289($_mb_288($_mb_289(row, "children"), $_mb_291(3)), "children"), $_mb_291(0)), "type"), $_mb_292("checkbox")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_288($_mb_289(row, "children"), $_mb_291(2)), "textContent"), $_mb_292("<script>plain text</script>")]);
  return new $_mb_55(new $_mb_48($_mb_454()));
}
function $_mb_609() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const source = $_mb_297($_mb_293, [$_mb_303("URL", [$_mb_292("../html/renderer_notebook.mbt"), $_mb_289($_mb_298, "url")]), $_mb_292("utf8")]);
    const _bind$3 = $_mb_464($_mb_307([$_mb_292("notebook-archive-items"), $_mb_292("notebook-archive-selection"), $_mb_292("notebook-archive-all"), $_mb_292("notebook-archive-none")]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const id = _bind$5[_];
        $_mb_302($_mb_278, "ok", [$_mb_302(source, "includes", [$_mb_322($_mb_322($_mb_292("id=\""), id), $_mb_292("\""))])]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    $_mb_302($_mb_278, "ok", [$_mb_302(source, "includes", [$_mb_292("id=\"notebook-archive-selection\" role=\"status\" aria-live=\"polite\"")])]);
    $_mb_302($_mb_278, "ok", [$_mb_302(source, "includes", [$_mb_292(">Import selected notes</button>")])]);
    const a = $_mb_481($_mb_454());
    const _bind$6 = $_mb_479($_mb_302(a, "import", [$_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_292("chapter <img>.md"), $_mb_292("<script>plain text</script>")])])])]), (_cont_param) => {
      let _err;
      _L: {
        const _bind$7 = $_mb_608(new $_mb_222(_cont_param, a));
        let _tmp$3;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$3 = _ok._0;
        } else {
          const _err$2 = _bind$7;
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
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$3 = _ok._0;
    } else {
      return _bind$6;
    }
    const _tmp$4 = _tmp$3;
    if (_tmp$4.$tag === 1) {
      const _Some = _tmp$4;
      const _payload = _Some._0;
      return $_mb_608(new $_mb_222(_payload, a));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_610(app) {
  return $_mb_303("Map", [$_mb_302($_mb_289($_mb_302($_mb_289(app, "ids"), "get", [$_mb_292("notebook-selected-items")]), "children"), "map", [$_mb_292((field) => $_mb_307([$_mb_289($_mb_288($_mb_289(field, "children"), $_mb_291(0)), "textContent"), $_mb_288($_mb_289($_mb_288($_mb_289(field, "children"), $_mb_291(3)), "children"), $_mb_291(0))]))])]);
}
function $_mb_611(app) {
  $_mb_302($_mb_302($_mb_289(app, "ids"), "get", [$_mb_292("notebook-selected-review")]), "click", []);
  return $_mb_610(app);
}
function $_mb_612(app, paths) {
  const controls = $_mb_610(app);
  const _bind$3 = $_mb_464(paths);
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const path = _bind$5[_];
      const control = $_mb_302(controls, "get", [path]);
      $_mb_302($_mb_278, "ok", [control, path]);
      $_mb_466(control, "checked", $_mb_286(true));
      $_mb_302(control, "fire", [$_mb_292("change")]);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $_mb_454();
}
function $_mb_613(app, arg_1) {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const kind = $_mb_312(arg_1, () => $_mb_292("archive"));
    const previous = $_mb_289($_mb_289(app, "downloads"), "length");
    $_mb_302($_mb_302($_mb_289(app, "ids"), "get", [$_mb_322($_mb_292("notebook-selected-"), kind)]), "click", []);
    return $_mb_296($_mb_286($_mb_463($_mb_289($_mb_289(app, "downloads"), "length")) > $_mb_463(previous))) ? new $_mb_55(new $_mb_48($_mb_302($_mb_302($_mb_289(app, "downloads"), "at", [$_mb_458(-$_mb_463($_mb_291(1)))]), "text", []))) : new $_mb_55(new $_mb_48($_mb_454()));
  }));
}
function $_mb_614(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const writes = _State_0._3;
      const before = _State_0._2;
      const a = _State_0._1;
      const _cont_param = _State_0._0;
      const exported = $_mb_302($_mb_290("JSON"), "parse", [_cont_param]);
      $_mb_302($_mb_278, "deepEqual", [$_mb_289(exported, "notes"), $_mb_307([$_mb_307([$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path"), $_mb_292("Full selected draft 東京 😀\r\nKeep indentation:  x  ")])])]);
      $_mb_302($_mb_278, "equal", [$_mb_289(exported, "title"), $_mb_289($_mb_305, "title")]);
      $_mb_302($_mb_278, "ok", [$_mb_468($_mb_468($_mb_286(!$_mb_296($_mb_302(_cont_param, "includes", [$_mb_292("intro.md")]))), () => $_mb_286(!$_mb_296($_mb_302(_cont_param, "includes", [$_mb_292("Private introduction")])))), () => $_mb_286(!$_mb_296($_mb_302(_cont_param, "includes", [$_mb_292("https://example.test/")]))))]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289($_mb_289(a, "body"), "children"), "at", [$_mb_458(-$_mb_463($_mb_291(1)))]), "download"), $_mb_292("selected-reading-notebook.json")]);
      $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289(a, "writes"), "length"), writes]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-chapters")]), "value"), $_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]);
      const prevented = new $_mb_101($_mb_286(false));
      $_mb_297($_mb_302($_mb_289(a, "windowEvents"), "get", [$_mb_292("beforeunload")]), [$_mb_306(new $_mb_3([{ _0: "preventDefault", _1: $_mb_292(() => {
        prevented.val = $_mb_286(true);
        prevented.val;
        return $_mb_454();
      }) }], 1))]);
      $_mb_302($_mb_278, "equal", [prevented.val, $_mb_286(true), $_mb_292("export did not mark a draft saved")]);
      const reload = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }], 1)));
      $_mb_302(reload, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(reload, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("")]);
      if ($_mb_296($_mb_289($_mb_289($_mb_290("process"), "env"), "MOONBOOK_SELECTED_EXPORT_EVIDENCE"))) {
        $_mb_297($_mb_329, [$_mb_322($_mb_289($_mb_289($_mb_290("process"), "env"), "MOONBOOK_SELECTED_EXPORT_EVIDENCE"), $_mb_292("/selected-reading-notebook.json")), _cont_param]);
      }
      return new $_mb_55(new $_mb_48($_mb_454()));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._5;
      const _cont = _State_1._4;
      const writes = _State_1._3;
      const before = _State_1._2;
      const a = _State_1._1;
      const _cont_param = _State_1._0;
      $_mb_302($_mb_278, "equal", [_cont_param, $_mb_454()]);
      $_mb_612(a, $_mb_307([$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]));
      const _bind$3 = $_mb_479($_mb_613(a, $_mb_454()), (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = $_mb_614(new $_mb_223(_cont_param$2, a, before, writes));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      if (_tmp$4.$tag === 1) {
        const _Some = _tmp$4;
        const _payload = _Some._0;
        _tmp$2 = new $_mb_223(_payload, a, before, writes);
        continue;
      } else {
        return new $_mb_55($_mb_47);
      }
    }
  }
}
function $_mb_615() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    $_mb_302(a, "edit", [$_mb_292("Private introduction not for this brief")]);
    $_mb_302(a, "save", []);
    $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-read-toggle")]), "click", []);
    $_mb_302(a, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]);
    $_mb_302(a, "edit", [$_mb_292("Full selected draft 東京 😀\r\nKeep indentation:  x  ")]);
    const before = $_mb_297($_mb_318, [a]);
    const writes = $_mb_289($_mb_289(a, "writes"), "length");
    const controls = $_mb_611(a);
    $_mb_302($_mb_278, "equal", [$_mb_289(controls, "size"), $_mb_291(2)]);
    $_mb_302($_mb_278, "ok", [$_mb_302($_mb_307($_mb_319([$_mb_320($_mb_302($_mb_290("Array"), "from", [$_mb_302(controls, "values", [])]))])), "every", [$_mb_292((control) => $_mb_286($_mb_287($_mb_289(control, "checked"), $_mb_286(false))))])]);
    $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-selected-archive")]), "disabled"), $_mb_286(true)]);
    const preview = $_mb_288($_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-selected-items")]), "children"), $_mb_291(1));
    $_mb_302($_mb_278, "match", [$_mb_289($_mb_288($_mb_289(preview, "children"), $_mb_291(1)), "textContent"), $_mb_303("RegExp", [$_mb_292("Unsaved draft"), $_mb_292("")])]);
    $_mb_302($_mb_278, "equal", [$_mb_289($_mb_288($_mb_289(preview, "children"), $_mb_291(2)), "textContent"), $_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value")]);
    const _bind$3 = $_mb_479($_mb_613(a, $_mb_454()), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_614(new $_mb_224(_cont_param, a, before, writes, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_614(new $_mb_224(_payload, a, before, writes, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_616(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const _arg = _State_0._1;
        const _cont_param = _State_0._0;
        const transferred = $_mb_302(_arg, "parse", [_cont_param]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289(transferred, "notes"), "length"), $_mb_291(2)]);
        $_mb_302($_mb_278, "ok", [$_mb_286(!$_mb_296($_mb_302($_mb_289(transferred, "notes"), "some", [$_mb_292((row) => $_mb_286($_mb_287($_mb_288(row, $_mb_291(0)), $_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), "path"))))])))]);
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._4;
        const _cont = _State_1._3;
        const b = _State_1._2;
        const href = _State_1._1;
        $_mb_302(b, "apply", []);
        $_mb_302(b, "select", [$_mb_292("retired.md")]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(b, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Historical context")]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(b, "ids"), "get", [$_mb_292("notebook-open")]), "hidden"), $_mb_286(true)]);
        $_mb_302(b, "edit", [$_mb_292("Historical context, revised")]);
        $_mb_302(b, "save", []);
        const c = $_mb_481($_mb_306(new $_mb_3([{ _0: "href", _1: href }, { _0: "store", _1: $_mb_289(b, "store") }], 2)));
        $_mb_302(c, "select", [$_mb_292("retired.md")]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(c, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Historical context, revised")]);
        const _arg$2 = $_mb_290("JSON");
        const _bind$3 = $_mb_479($_mb_302(c, "archive", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$4 = $_mb_616(new $_mb_225(_cont_param$2, _arg$2));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_225(_payload, _arg$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._4;
        const _cont$2 = _State_2._3;
        const before = _State_2._2;
        const a = _State_2._1;
        const _cont_param$2 = _State_2._0;
        $_mb_302($_mb_278, "deepEqual", [$_mb_302($_mb_289($_mb_302($_mb_290("JSON"), "parse", [_cont_param$2]), "notes"), "map", [$_mb_292((row) => $_mb_288(row, $_mb_291(0)))]), $_mb_307([$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path"), $_mb_292("retired.md")])]);
        $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
        const href$2 = $_mb_292("https://destination.test/copy/__moonbook/notebook.html");
        const b$2 = $_mb_481($_mb_306(new $_mb_3([{ _0: "href", _1: href$2 }], 1)));
        const _bind$4 = $_mb_479($_mb_302(b$2, "import", [_cont_param$2]), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$5 = $_mb_616(new $_mb_226(_cont_param$3, href$2, b$2, _cont$2, _err_cont$2));
            let _tmp$5;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_226(_payload, href$2, b$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._3;
        const _cont$3 = _State_3._2;
        const a$2 = _State_3._1;
        $_mb_302(a$2, "apply", []);
        const before$2 = $_mb_297($_mb_318, [a$2]);
        $_mb_611(a$2);
        $_mb_612(a$2, $_mb_307([$_mb_292("retired.md"), $_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]));
        const _bind$5 = $_mb_479($_mb_613(a$2, $_mb_454()), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$6 = $_mb_616(new $_mb_227(_cont_param$3, a$2, before$2, _cont$3, _err_cont$3));
            let _tmp$7;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$8 = _tmp$7;
            if (_tmp$8.$tag === 1) {
              const _Some = _tmp$8;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_227(_payload, a$2, before$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
    }
  }
}
function $_mb_617() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    const _bind$3 = $_mb_479($_mb_302(a, "import", [$_mb_297($_mb_316, [$_mb_307([$_mb_307([$_mb_292("retired.md"), $_mb_292("Historical context")]), $_mb_307([$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path"), $_mb_292("Nested context")]), $_mb_307([$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), "path"), $_mb_292("Keep private")])])])]), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_616(new $_mb_228(_cont_param, a, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_616(new $_mb_228(_payload, a, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_618(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const text = _State_0._1;
        const _cont_param = _State_0._0;
        $_mb_302($_mb_278, "ok", [$_mb_302(_cont_param, "includes", [$_mb_292("Edited again in notebook")])]);
        if ($_mb_296($_mb_289($_mb_289($_mb_290("process"), "env"), "MOONBOOK_SELECTED_EXPORT_EVIDENCE"))) {
          $_mb_297($_mb_329, [$_mb_322($_mb_289($_mb_289($_mb_290("process"), "env"), "MOONBOOK_SELECTED_EXPORT_EVIDENCE"), $_mb_292("/selected-reading-notes.md")), text]);
        }
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._6;
        const _cont = _State_1._5;
        const b = _State_1._4;
        const text$2 = _State_1._3;
        const body = _State_1._2;
        const path = _State_1._1;
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289(b, "store"), "size"), $_mb_291(0)]);
        $_mb_302(b, "apply", []);
        $_mb_302(b, "select", [path]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(b, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_302($_mb_302(body, "replace", [$_mb_303("RegExp", [$_mb_292("\\r\\n"), $_mb_292("g")]), $_mb_292("\n")]), "replace", [$_mb_292("literal"), $_mb_292("edited externally")])]);
        $_mb_302(b, "edit", [$_mb_292("Edited again in notebook")]);
        $_mb_302(b, "save", []);
        const _bind$3 = $_mb_479($_mb_302(b, "export", []), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$4 = $_mb_618(new $_mb_229(_cont_param$2, text$2));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_229(_payload, text$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._6;
        const _cont$2 = _State_2._5;
        const before = _State_2._4;
        const a = _State_2._3;
        const body$2 = _State_2._2;
        const path$2 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        $_mb_302($_mb_278, "ok", [$_mb_302(_cont_param$2, "includes", [$_mb_292("Personal reader notes; not reviewed book claims.")])]);
        $_mb_302($_mb_278, "ok", [$_mb_302(_cont_param$2, "includes", [$_mb_292("&lt;script&gt;literal&lt;/script&gt;")])]);
        $_mb_302($_mb_278, "ok", [$_mb_468($_mb_286(!$_mb_296($_mb_302(_cont_param$2, "includes", [$_mb_292("Unselected private content")]))), () => $_mb_286(!$_mb_296($_mb_302(_cont_param$2, "includes", [$_mb_292("Source: intro.md")]))))]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289($_mb_289(a, "body"), "children"), "at", [$_mb_458(-$_mb_463($_mb_291(1)))]), "download"), $_mb_292("selected-reading-notes.md")]);
        $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
        const b$2 = $_mb_481($_mb_454());
        const _bind$4 = $_mb_479($_mb_302(b$2, "import", [$_mb_302(_cont_param$2, "replace", [$_mb_292("literal"), $_mb_292("edited externally")])]), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$5 = $_mb_618(new $_mb_230(_cont_param$3, path$2, body$2, _cont_param$2, b$2, _cont$2, _err_cont$2));
            let _tmp$5;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_230(_payload, path$2, body$2, _cont_param$2, b$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._5;
        const _cont$3 = _State_3._4;
        const a$2 = _State_3._3;
        const body$3 = _State_3._2;
        const path$3 = _State_3._1;
        $_mb_302(a$2, "apply", []);
        const before$2 = $_mb_297($_mb_318, [a$2]);
        $_mb_611(a$2);
        $_mb_612(a$2, $_mb_307([path$3]));
        const _bind$5 = $_mb_479($_mb_613(a$2, $_mb_292("markdown")), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$6 = $_mb_618(new $_mb_231(_cont_param$3, path$3, body$3, a$2, before$2, _cont$3, _err_cont$3));
            let _tmp$7;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$8 = _tmp$7;
            if (_tmp$8.$tag === 1) {
              const _Some = _tmp$8;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$7;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$7 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_231(_payload, path$3, body$3, a$2, before$2, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
    }
  }
}
function $_mb_619() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const path = $_mb_292("資料/old --><script>.md");
    const body = $_mb_292("<script>literal</script>\r\n& context\n  preserve spaces  ");
    const a = $_mb_481($_mb_454());
    const _bind$3 = $_mb_479($_mb_302(a, "import", [$_mb_297($_mb_316, [$_mb_307([$_mb_307([path, body]), $_mb_307([$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), "path"), $_mb_292("Unselected private content")])])])]), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_618(new $_mb_232(_cont_param, path, body, a, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_618(new $_mb_232(_payload, path, body, a, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_620(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._3;
        const _bind$3 = _$42$for_1._2;
        const _bind$4 = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const change = _bind$3[_];
          const a = $_mb_481($_mb_454());
          $_mb_302(a, "edit", [$_mb_292("Reviewed old text")]);
          $_mb_302(a, "save", []);
          $_mb_611(a);
          $_mb_612(a, $_mb_307([$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), "path")]));
          if ($_mb_296($_mb_286($_mb_287(change, $_mb_292("draft"))))) {
            $_mb_302(a, "edit", [$_mb_292("New draft for review")]);
          } else {
            const b = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }], 1)));
            $_mb_302(b, "edit", [$_mb_296($_mb_286($_mb_287(change, $_mb_292("other-tab edit")))) ? $_mb_292("New saved text") : $_mb_292("")]);
            $_mb_302(b, "save", []);
          }
          const before = $_mb_297($_mb_318, [a]);
          const _bind$5 = $_mb_479($_mb_613(a, $_mb_454()), (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$6 = $_mb_620(_cont, new $_mb_237(_cont_param, change, a, before, _, _bind$4, _bind$3, _cont, _err_cont));
              let _tmp$3;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$3 = _ok._0;
              } else {
                const _err$2 = _bind$6;
                _err = _err$2._0;
                break _L$2;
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
            _tmp$2 = new $_mb_237(_payload, change, a, before, _, _bind$4, _bind$3, _cont, _err_cont);
            continue _L;
          } else {
            return new $_mb_55($_mb_47);
          }
        } else {
          _tmp$2 = new $_mb_233(undefined);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._4;
        const _bind$5 = _State_2._3;
        const _bind$6 = _State_2._2;
        const _$2 = _State_2._1;
        _tmp$2 = new $_mb_234(_$2 + 1 | 0, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
      case 3: {
        const _State_3 = _state$2;
        const _arg = _State_3._6;
        const _err_cont$3 = _State_3._5;
        const _bind$7 = _State_3._4;
        const _bind$8 = _State_3._3;
        const _$3 = _State_3._2;
        const change = _State_3._1;
        const _cont_param = _State_3._0;
        $_mb_302($_mb_278, "equal", [$_mb_288($_mb_288($_mb_289($_mb_302(_arg, "parse", [_cont_param]), "notes"), $_mb_291(0)), $_mb_291(1)), $_mb_296($_mb_286($_mb_287(change, $_mb_292("draft")))) ? $_mb_292("New draft for review") : $_mb_292("New saved text")]);
        _tmp$2 = new $_mb_235(undefined, _$3, _bind$8, _bind$7, _err_cont$3);
        continue _L;
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._8;
        const _cont$2 = _State_4._7;
        const _bind$9 = _State_4._6;
        const _bind$10 = _State_4._5;
        const _$4 = _State_4._4;
        const before = _State_4._3;
        const a = _State_4._2;
        const change$2 = _State_4._1;
        const _cont_param$2 = _State_4._0;
        $_mb_302($_mb_278, "equal", [_cont_param$2, $_mb_454()]);
        $_mb_302($_mb_278, "match", [$_mb_297($_mb_324, [a]), $_mb_303("RegExp", [$_mb_292("Notes changed since review"), $_mb_292("")])]);
        $_mb_302($_mb_278, "ok", [$_mb_302($_mb_307($_mb_319([$_mb_320($_mb_302($_mb_290("Array"), "from", [$_mb_302($_mb_610(a), "values", [])]))])), "every", [$_mb_292((control) => $_mb_286(!$_mb_296($_mb_289(control, "checked"))))])]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-selected-archive")]), "disabled"), $_mb_286(true)]);
        $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
        if ($_mb_296($_mb_286(!$_mb_287(change$2, $_mb_292("other-tab deletion"))))) {
          $_mb_612(a, $_mb_307([$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), "path")]));
          const _arg$2 = $_mb_290("JSON");
          const _bind$11 = $_mb_479($_mb_613(a, $_mb_454()), (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$12 = $_mb_620(_cont, new $_mb_236(_cont_param$3, change$2, _$4, _bind$10, _bind$9, _err_cont$4, _arg$2));
              let _tmp$3;
              if (_bind$12.$tag === 1) {
                const _ok = _bind$12;
                _tmp$3 = _ok._0;
              } else {
                const _err$2 = _bind$12;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$4 = _tmp$3;
              if (_tmp$4.$tag === 1) {
                const _Some = _tmp$4;
                const _payload = _Some._0;
                _cont$2(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$4(_err);
          }, _err_cont$4);
          let _tmp$3;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$3 = _ok._0;
          } else {
            return _bind$11;
          }
          const _tmp$4 = _tmp$3;
          if (_tmp$4.$tag === 1) {
            const _Some = _tmp$4;
            const _payload = _Some._0;
            _tmp$2 = new $_mb_236(_payload, change$2, _$4, _bind$10, _bind$9, _err_cont$4, _arg$2);
            continue _L;
          } else {
            return new $_mb_55($_mb_47);
          }
        } else {
          $_mb_302($_mb_278, "equal", [$_mb_289($_mb_610(a), "size"), $_mb_291(0)]);
          _tmp$2 = new $_mb_235(undefined, _$4, _bind$10, _bind$9, _err_cont$4);
          continue _L;
        }
      }
    }
  }
}
function $_mb_621() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const _bind$3 = $_mb_464($_mb_307([$_mb_292("draft"), $_mb_292("other-tab edit"), $_mb_292("other-tab deletion")]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    return $_mb_620(_cont, new $_mb_234(0, _bind$4, _bind$5, _err_cont));
  }));
}
function $_mb_622(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const text = _State_0._3;
        const before = _State_0._2;
        const a = _State_0._1;
        const _cont_param = _State_0._0;
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289($_mb_302($_mb_290("JSON"), "parse", [text]), "notes"), "length"), $_mb_291(1)]);
        $_mb_302($_mb_278, "ok", [$_mb_286(!$_mb_296($_mb_302(_cont_param, "includes", [$_mb_292("New private note")])))]);
        $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._4;
        const _cont = _State_1._3;
        const before$2 = _State_1._2;
        const a$2 = _State_1._1;
        const _cont_param$2 = _State_1._0;
        const _bind$3 = $_mb_479($_mb_613(a$2, $_mb_292("markdown")), (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$4 = $_mb_622(new $_mb_238(_cont_param$3, a$2, before$2, _cont_param$2));
            let _tmp$3;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$4;
              _err = _err$2._0;
              break _L$2;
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
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_238(_payload, a$2, before$2, _cont_param$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._3;
        const _cont$2 = _State_2._2;
        const a$3 = _State_2._1;
        const _cont_param$3 = _State_2._0;
        $_mb_302($_mb_278, "equal", [_cont_param$3, $_mb_454()]);
        $_mb_302($_mb_278, "match", [$_mb_297($_mb_324, [a$3]), $_mb_303("RegExp", [$_mb_292("selection cleared"), $_mb_292("")])]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_610(a$3), "size"), $_mb_291(2)]);
        $_mb_612(a$3, $_mb_307([$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), "path")]));
        const before$3 = $_mb_297($_mb_318, [a$3]);
        const _bind$4 = $_mb_479($_mb_613(a$3, $_mb_454()), (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$5 = $_mb_622(new $_mb_239(_cont_param$4, a$3, before$3, _cont$2, _err_cont$2));
            let _tmp$5;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$5 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_239(_payload, a$3, before$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
    }
  }
}
function $_mb_623() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    $_mb_302(a, "edit", [$_mb_292("Public brief")]);
    $_mb_302(a, "save", []);
    $_mb_611(a);
    $_mb_612(a, $_mb_307([$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), "path")]));
    const b = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_289(a, "store") }], 1)));
    $_mb_302(b, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]);
    $_mb_302(b, "edit", [$_mb_292("New private note")]);
    $_mb_302(b, "save", []);
    const _bind$3 = $_mb_479($_mb_613(a, $_mb_292("markdown")), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_622(new $_mb_240(_cont_param, a, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_622(new $_mb_240(_payload, a, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_624(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const before = _State_0._2;
      const a = _State_0._1;
      const _cont_param = _State_0._0;
      $_mb_302($_mb_278, "equal", [_cont_param, $_mb_454()]);
      $_mb_611(a);
      $_mb_302($_mb_278, "ok", [$_mb_302($_mb_307($_mb_319([$_mb_320($_mb_302($_mb_290("Array"), "from", [$_mb_302($_mb_610(a), "values", [])]))])), "every", [$_mb_292((control) => $_mb_286(!$_mb_296($_mb_289(control, "checked"))))])]);
      $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Draft only")]);
      return new $_mb_55(new $_mb_48($_mb_454()));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const before = _State_1._2;
      const a = _State_1._1;
      const _cont_param = _State_1._0;
      $_mb_302($_mb_278, "equal", [_cont_param, $_mb_454()]);
      $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-selected-all")]), "click", []);
      $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-selected-cancel")]), "click", []);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-selected-preview")]), "hidden"), $_mb_286(true)]);
      const _bind$3 = $_mb_479($_mb_613(a, $_mb_454()), (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = $_mb_624(new $_mb_241(_cont_param$2, a, before));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      if (_tmp$4.$tag === 1) {
        const _Some = _tmp$4;
        const _payload = _Some._0;
        _tmp$2 = new $_mb_241(_payload, a, before);
        continue;
      } else {
        return new $_mb_55($_mb_47);
      }
    }
  }
}
function $_mb_625() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const a = $_mb_481($_mb_454());
    $_mb_302(a, "edit", [$_mb_292("Draft only")]);
    const before = $_mb_297($_mb_318, [a]);
    $_mb_611(a);
    $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-selected-all")]), "click", []);
    $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-selected-archive")]), "disabled"), $_mb_286(false)]);
    $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-selected-none")]), "click", []);
    const _bind$3 = $_mb_479($_mb_613(a, $_mb_454()), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_624(new $_mb_242(_cont_param, a, before, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_624(new $_mb_242(_payload, a, before, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_626(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const before = _State_0._2;
      const a = _State_0._1;
      const _cont_param = _State_0._0;
      $_mb_302($_mb_278, "ok", [$_mb_286(!$_mb_296($_mb_302(_cont_param, "includes", [$_mb_292("Previously saved sensitive text")])))]);
      $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
      $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("")]);
      return new $_mb_55(new $_mb_48($_mb_454()));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._2;
      const _cont = _State_1._1;
      const _cont_param = _State_1._0;
      $_mb_302($_mb_278, "equal", [_cont_param, $_mb_454()]);
      const a = $_mb_481($_mb_454());
      $_mb_302(a, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")]);
      $_mb_302(a, "edit", [$_mb_292("Useful retained note")]);
      $_mb_302(a, "save", []);
      $_mb_302(a, "select", [$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), "path")]);
      $_mb_302(a, "edit", [$_mb_292("Previously saved sensitive text")]);
      $_mb_302(a, "save", []);
      $_mb_302(a, "edit", [$_mb_292("")]);
      const before = $_mb_297($_mb_318, [a]);
      $_mb_611(a);
      $_mb_302($_mb_278, "deepEqual", [$_mb_307($_mb_319([$_mb_320($_mb_302($_mb_290("Array"), "from", [$_mb_302($_mb_610(a), "keys", [])]))])), $_mb_307([$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path")])]);
      $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-selected-all")]), "click", []);
      const _bind$3 = $_mb_479($_mb_613(a, $_mb_454()), (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = $_mb_626(new $_mb_243(_cont_param$2, a, before));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      if (_tmp$4.$tag === 1) {
        const _Some = _tmp$4;
        const _payload = _Some._0;
        _tmp$2 = new $_mb_243(_payload, a, before);
        continue;
      } else {
        return new $_mb_55($_mb_47);
      }
    }
  }
}
function $_mb_627() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const empty = $_mb_481($_mb_306(new $_mb_3([{ _0: "payload", _1: $_mb_465([$_mb_306(new $_mb_3([], 0)), $_mb_305, $_mb_306(new $_mb_3([{ _0: "pages", _1: $_mb_307([]) }], 1))]) }], 1)));
    $_mb_611(empty);
    $_mb_302($_mb_278, "match", [$_mb_297($_mb_324, [empty]), $_mb_303("RegExp", [$_mb_292("No nonempty notes"), $_mb_292("")])]);
    const _bind$3 = $_mb_479($_mb_613(empty, $_mb_454()), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_626(new $_mb_244(_cont_param, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_626(new $_mb_244(_payload, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_628(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new $_mb_55(new $_mb_48($_mb_454()));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._3;
        const _bind$3 = _$42$for_1._2;
        const _bind$4 = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const options = _bind$3[_];
          const a = $_mb_481(options);
          $_mb_302(a, "edit", [$_mb_292("Tab-only draft to recover")]);
          $_mb_302(a, "save", []);
          const before = $_mb_297($_mb_318, [a]);
          const writes = $_mb_289($_mb_289(a, "writes"), "length");
          $_mb_611(a);
          $_mb_612(a, $_mb_307([$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), "path")]));
          const _bind$5 = $_mb_479($_mb_613(a, $_mb_454()), (_cont_param) => {
            let _err;
            _L$2: {
              const _bind$6 = $_mb_628(_cont, new $_mb_248(_cont_param, a, before, writes, _, _bind$4, _bind$3, _cont, _err_cont));
              let _tmp$3;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$3 = _ok._0;
              } else {
                const _err$2 = _bind$6;
                _err = _err$2._0;
                break _L$2;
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
            _tmp$2 = new $_mb_248(_payload, a, before, writes, _, _bind$4, _bind$3, _cont, _err_cont);
            continue _L;
          } else {
            return new $_mb_55($_mb_47);
          }
        } else {
          _tmp$2 = new $_mb_245(undefined);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const _bind$5 = _State_2._4;
        const _bind$6 = _State_2._3;
        const _$2 = _State_2._2;
        const b = _State_2._1;
        $_mb_302(b, "apply", []);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302($_mb_289(b, "ids"), "get", [$_mb_292("notebook-note")]), "value"), $_mb_292("Tab-only draft to recover")]);
        _tmp$2 = new $_mb_246(_$2 + 1 | 0, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
      default: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._8;
        const _cont$2 = _State_3._7;
        const _bind$7 = _State_3._6;
        const _bind$8 = _State_3._5;
        const _$3 = _State_3._4;
        const writes = _State_3._3;
        const before = _State_3._2;
        const a = _State_3._1;
        const _cont_param = _State_3._0;
        $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
        $_mb_302($_mb_278, "equal", [$_mb_289($_mb_289(a, "writes"), "length"), writes]);
        const b$2 = $_mb_481($_mb_306(new $_mb_3([{ _0: "href", _1: $_mb_292("https://recovery.test/book/__moonbook/notebook.html") }], 1)));
        const _bind$9 = $_mb_479($_mb_302(b$2, "import", [_cont_param]), (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$10 = $_mb_628(_cont, new $_mb_247(_cont_param$2, b$2, _$3, _bind$8, _bind$7, _err_cont$3));
            let _tmp$3;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$3 = _ok._0;
            } else {
              const _err$2 = _bind$10;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$3;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$3 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$4 = _tmp$3;
        if (_tmp$4.$tag === 1) {
          const _Some = _tmp$4;
          const _payload = _Some._0;
          _tmp$2 = new $_mb_247(_payload, b$2, _$3, _bind$8, _bind$7, _err_cont$3);
          continue _L;
        } else {
          return new $_mb_55($_mb_47);
        }
      }
    }
  }
}
function $_mb_629() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const key = $_mb_292("moonbook.reader-notebook.v1:https://example.test/library/aurora/");
    const _bind$3 = $_mb_464($_mb_307([$_mb_306(new $_mb_3([{ _0: "failRead", _1: $_mb_286(true) }], 1)), $_mb_306(new $_mb_3([{ _0: "store", _1: $_mb_303("Map", [$_mb_307([$_mb_307([key, $_mb_292("{unreadable")])])]) }], 1)), $_mb_306(new $_mb_3([{ _0: "failWrite", _1: $_mb_286(true) }], 1))]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    return $_mb_628(_cont, new $_mb_246(0, _bind$4, _bind$5, _err_cont));
  }));
}
function $_mb_630(_state) {
  let _tmp$2 = _state;
  while (true) {
    const _state$2 = _tmp$2;
    if (_state$2.$tag === 0) {
      const _State_0 = _state$2;
      const _arg = _State_0._3;
      const before = _State_0._2;
      const a = _State_0._1;
      const _cont_param = _State_0._0;
      $_mb_302($_mb_278, "deepEqual", [$_mb_289($_mb_302(_arg, "parse", [_cont_param]), "notes"), $_mb_307([$_mb_307([$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), "path"), $_mb_292("Small useful brief")])])]);
      $_mb_302($_mb_278, "deepEqual", [$_mb_297($_mb_318, [a]), before]);
      return new $_mb_55(new $_mb_48($_mb_454()));
    } else {
      const _State_1 = _state$2;
      const _err_cont = _State_1._4;
      const _cont = _State_1._3;
      const before = _State_1._2;
      const a = _State_1._1;
      const _cont_param = _State_1._0;
      $_mb_302($_mb_278, "equal", [_cont_param, $_mb_454()]);
      $_mb_302($_mb_278, "match", [$_mb_297($_mb_324, [a]), $_mb_303("RegExp", [$_mb_292("exceeds 5 MiB"), $_mb_292("")])]);
      $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-selected-none")]), "click", []);
      $_mb_612(a, $_mb_307([$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), "path")]));
      const _arg = $_mb_290("JSON");
      const _bind$3 = $_mb_479($_mb_613(a, $_mb_454()), (_cont_param$2) => {
        let _err;
        _L: {
          const _bind$4 = $_mb_630(new $_mb_249(_cont_param$2, a, before, _arg));
          let _tmp$3;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$4;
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
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _tmp$4 = _tmp$3;
      if (_tmp$4.$tag === 1) {
        const _Some = _tmp$4;
        const _payload = _Some._0;
        _tmp$2 = new $_mb_249(_payload, a, before, _arg);
        continue;
      } else {
        return new $_mb_55($_mb_47);
      }
    }
  }
}
function $_mb_631() {
  return $_mb_320($_mb_456((_cont, _err_cont) => {
    const key = $_mb_292("moonbook.reader-notebook.v1:https://example.test/library/aurora/");
    const store = $_mb_303("Map", [$_mb_307([$_mb_307([key, $_mb_302($_mb_290("JSON"), "stringify", [$_mb_306(new $_mb_3([{ _0: "version", _1: $_mb_291(1) }, { _0: "notes", _1: $_mb_307([$_mb_307([$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(0)), "path"), $_mb_292("Small useful brief")]), $_mb_307([$_mb_289($_mb_288($_mb_289($_mb_305, "pages"), $_mb_291(1)), "path"), $_mb_302($_mb_292("x"), "repeat", [$_mb_458($_mb_463($_mb_458($_mb_463($_mb_291(5)) * $_mb_463($_mb_291(1024)))) * $_mb_463($_mb_291(1024)))])])]) }], 2))])])])]);
    const a = $_mb_481($_mb_306(new $_mb_3([{ _0: "store", _1: store }], 1)));
    $_mb_611(a);
    $_mb_302($_mb_302($_mb_289(a, "ids"), "get", [$_mb_292("notebook-selected-all")]), "click", []);
    const before = $_mb_297($_mb_318, [a]);
    const _bind$3 = $_mb_479($_mb_613(a, $_mb_454()), (_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_630(new $_mb_250(_cont_param, a, before, _cont, _err_cont));
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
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
      _err_cont(_err);
    }, _err_cont);
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return $_mb_630(new $_mb_250(_payload, a, before, _cont, _err_cont));
    } else {
      return new $_mb_55($_mb_47);
    }
  }));
}
function $_mb_632() {
  if ($_mb_296($_mb_286(!$_mb_296($_mb_285)))) {
    return $_mb_454();
  }
  const source = $_mb_297($_mb_293, [$_mb_303("URL", [$_mb_292("../html/renderer_notebook.mbt"), $_mb_289($_mb_298, "url")]), $_mb_292("utf8")]);
  $_mb_302($_mb_278, "equal", [$_mb_289($_mb_302(source, "split", [$_mb_292("notebook_bundle")]), "length"), $_mb_291(2)]);
  const _bind$3 = $_mb_464($_mb_307([$_mb_292("review"), $_mb_292("preview"), $_mb_292("items"), $_mb_292("count"), $_mb_292("message"), $_mb_292("all"), $_mb_292("none"), $_mb_292("markdown"), $_mb_292("archive"), $_mb_292("cancel")]));
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const id = _bind$5[_];
      $_mb_302($_mb_278, "ok", [$_mb_302(source, "includes", [$_mb_322($_mb_322($_mb_292("id=\"notebook-selected-"), id), $_mb_292("\""))]), id]);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const exported = $_mb_297($_mb_293, [$_mb_303("URL", [$_mb_292("../ui/rabbita-book/browser/notebook/selected_export.mbt"), $_mb_289($_mb_298, "url")]), $_mb_292("utf8")]);
  $_mb_302($_mb_278, "ok", [$_mb_302(exported, "includes", [$_mb_292("markdown_notes_text(chosen)")])]);
  $_mb_302($_mb_278, "ok", [$_mb_468($_mb_286(!$_mb_296($_mb_302(exported, "includes", [$_mb_292("localStorage")]))), () => $_mb_286(!$_mb_296($_mb_302(exported, "includes", [$_mb_292("innerHTML")]))))]);
  return $_mb_454();
}
(() => {
  $_mb_297($_mb_332, [$_mb_292("emitted metadata follows SUMMARY and note text survives reload and chapter navigation"), $_mb_292($_mb_482)]);
  $_mb_297($_mb_332, [$_mb_292("same title at another book URL has its own notebook"), $_mb_292($_mb_483)]);
  $_mb_297($_mb_332, [$_mb_292("export includes unsaved text in SUMMARY order and emits inert multiline notes"), $_mb_292($_mb_485)]);
  $_mb_297($_mb_332, [$_mb_292("blocked storage and quota failures retain notes for export and warn on departure"), $_mb_292($_mb_487)]);
  $_mb_297($_mb_332, [$_mb_292("malformed or newer stored notebook is preserved while a tab-only notebook remains usable"), $_mb_292($_mb_489)]);
  $_mb_297($_mb_332, [$_mb_292("rebuild retains notes for renamed or removed chapters and exports them explicitly"), $_mb_292($_mb_491)]);
  $_mb_297($_mb_332, [$_mb_292("saving one chapter merges changes and deletions from another tab"), $_mb_292($_mb_492)]);
  $_mb_297($_mb_332, [$_mb_292("empty books disable editor and export a valid empty brief"), $_mb_292($_mb_494)]);
  $_mb_297($_mb_332, [$_mb_292("archive round trip moves exact Unicode multiline drafts to another book URL and can be edited again"), $_mb_292($_mb_496)]);
  $_mb_297($_mb_332, [$_mb_292("conflicts display inert text and default to preserving current drafts; choices replace only selected notes"), $_mb_292($_mb_498)]);
  $_mb_297($_mb_332, [$_mb_292("cancel is non-mutating and importing does not remove unrelated local notes"), $_mb_292($_mb_500)]);
  $_mb_297($_mb_332, [$_mb_292("edited draft or another tab change refreshes preview before any import write"), $_mb_292($_mb_502)]);
  $_mb_297($_mb_332, [$_mb_292("malformed, duplicate, oversized and unsupported archives preserve notes and drafts"), $_mb_292($_mb_504)]);
  $_mb_297($_mb_332, [$_mb_292("interrupted file reads cannot restore cancelled or superseded previews"), $_mb_292($_mb_506)]);
  $_mb_297($_mb_332, [$_mb_292("storage failure imports stay exportable and corrupted stored records are not overwritten"), $_mb_292($_mb_508)]);
  $_mb_297($_mb_332, [$_mb_292("empty and removed-chapter-only books can restore and edit notes without invented source links"), $_mb_292($_mb_510)]);
  $_mb_297($_mb_332, [$_mb_292("discovery searches full notes, titles and exact paths with all-term Unicode matching"), $_mb_292($_mb_512)]);
  $_mb_297($_mb_332, [$_mb_292("query and filters neither save nor discard a draft; opening another match keeps it"), $_mb_292($_mb_513)]);
  $_mb_297($_mb_332, [$_mb_292("deleting draft removes stale text from matches without deleting saved data"), $_mb_292($_mb_514)]);
  $_mb_297($_mb_332, [$_mb_292("imported removed notes are discoverable, inert, editable and retain path identity"), $_mb_292($_mb_516)]);
  $_mb_297($_mb_332, [$_mb_292("other-tab saves update matches without replacing the editor draft, stale removed results are safe"), $_mb_292($_mb_517)]);
  $_mb_297($_mb_332, [$_mb_292("tab-only discovery preserves unreadable records and navigation drafts"), $_mb_292($_mb_518)]);
  $_mb_297($_mb_332, [$_mb_292("empty notebook discovery has an actionable empty state and filter changes keep editor selection"), $_mb_292($_mb_519)]);
  $_mb_297($_mb_332, [$_mb_292("opening a refreshed current-note match loads another tab save when there is no draft"), $_mb_292($_mb_520)]);
  $_mb_297($_mb_332, [$_mb_292("quota failure while opening a match retains both notes in this tab"), $_mb_292($_mb_522)]);
  $_mb_297($_mb_332, [$_mb_292("production renderer composes discovery and exposes labelled controls"), $_mb_292($_mb_523)]);
  $_mb_297($_mb_332, [$_mb_292("reading progress explicitly marks and unmarks chapters, independently of notes"), $_mb_292($_mb_524)]);
  $_mb_297($_mb_332, [$_mb_292("next unread follows SUMMARY, wraps, preserves drafts and supports completion and rereading"), $_mb_292($_mb_525)]);
  $_mb_297($_mb_332, [$_mb_292("reload resumes exact path; manual resume preserves another chapter draft"), $_mb_292($_mb_526)]);
  $_mb_297($_mb_332, [$_mb_292("same-chapter next and resume retain unsaved editor text"), $_mb_292($_mb_527)]);
  $_mb_297($_mb_332, [$_mb_292("progress remains URL-scoped, title changes retain identity, removed chapters do not affect counts"), $_mb_292($_mb_528)]);
  $_mb_297($_mb_332, [$_mb_292("other-tab changes merge and refresh without switching selected chapter or overwriting drafts"), $_mb_292($_mb_529)]);
  $_mb_297($_mb_332, [$_mb_292("progress storage denial and quota errors keep tab state and warn before leaving"), $_mb_292($_mb_530)]);
  $_mb_297($_mb_332, [$_mb_292("unknown or malformed progress is retained while notes and tab-only reading remain useful"), $_mb_292($_mb_531)]);
  $_mb_297($_mb_332, [$_mb_292("empty books and removed-note selection cannot mark or invent reading destinations"), $_mb_292($_mb_533)]);
  $_mb_297($_mb_332, [$_mb_292("notebook archive remains notes-only and does not import another readers progress"), $_mb_292($_mb_535)]);
  $_mb_297($_mb_332, [$_mb_292("progress controls are composed into the real generated notebook with inert status text"), $_mb_292($_mb_536)]);
  $_mb_297($_mb_332, [$_mb_292("external Markdown edit previews exact paths, selects a conflict, reloads and reexports"), $_mb_292($_mb_538)]);
  $_mb_297($_mb_332, [$_mb_292("Markdown preserves LF note text and exact Unicode path identities with inert metadata"), $_mb_292($_mb_540)]);
  $_mb_297($_mb_332, [$_mb_292("external file section omission keeps local notes; removed paths stay explicitly unbound"), $_mb_292($_mb_542)]);
  $_mb_297($_mb_332, [$_mb_292("a concurrent edit refreshes Markdown conflict review without changing reading progress"), $_mb_292($_mb_544)]);
  $_mb_297($_mb_332, [$_mb_292("damaged edited Markdown reports a repair location with no partial note import"), $_mb_292($_mb_546)]);
  $_mb_297($_mb_332, [$_mb_292("text-editor CRLF and blank-quote normalization import locally and remain exportable after storage failure"), $_mb_292($_mb_548)]);
  $_mb_297($_mb_332, [$_mb_292("progress export moves read marks and optional resume position between ordinary sessions and reloads"), $_mb_292($_mb_553)]);
  $_mb_297($_mb_332, [$_mb_292("progress merge preserves existing marks, position and saved notes; repeat import is idempotent"), $_mb_292($_mb_555)]);
  $_mb_297($_mb_332, [$_mb_292("progress preview and cancel preserve draft and exact stored bytes, including interrupted file reads"), $_mb_292($_mb_557)]);
  $_mb_297($_mb_332, [$_mb_292("newer progress file selection wins over an earlier slow file"), $_mb_292($_mb_559)]);
  $_mb_297($_mb_332, [$_mb_292("removed and Unicode paths remain exact annotations with no guessed links or resume target"), $_mb_292($_mb_561)]);
  $_mb_297($_mb_332, [$_mb_292("changed reading progress refreshes import review and resets optional position choice before applying"), $_mb_292($_mb_563)]);
  $_mb_297($_mb_332, [$_mb_292("malformed progress imports never partially modify notes or read marks"), $_mb_292($_mb_565)]);
  $_mb_297($_mb_332, [$_mb_292("unreadable progress and denied storage keep imported marks usable and exportable without overwriting originals"), $_mb_292($_mb_567)]);
  $_mb_297($_mb_332, [$_mb_292("progress export merges latest other-tab state, and over-limit merge leaves stored bytes intact"), $_mb_292($_mb_569)]);
  $_mb_297($_mb_332, [$_mb_292("empty current book can preserve removed read marks without inventing chapters or position"), $_mb_292($_mb_571)]);
  $_mb_297($_mb_332, [$_mb_292("portable progress controls are wired into production renderer composition"), $_mb_292($_mb_572)]);
  $_mb_297($_mb_332, [$_mb_292("renamed-chapter recovery previews, cancels, copies, reopens and exports without deleting the old note"), $_mb_292($_mb_577)]);
  $_mb_297($_mb_332, [$_mb_292("existing destination offers exact append or replacement after explicit review"), $_mb_292($_mb_578)]);
  $_mb_297($_mb_332, [$_mb_292("recovering to another chapter keeps the current draft unsaved and reading state byte-for-byte unchanged"), $_mb_292($_mb_580)]);
  $_mb_297($_mb_332, [$_mb_292("a destination draft is reviewed and saved with append while a source draft remains unsaved"), $_mb_292($_mb_581)]);
  $_mb_297($_mb_332, [$_mb_292("changed notes require a fresh recovery choice and preserve another tab edits"), $_mb_292($_mb_582)]);
  $_mb_297($_mb_332, [$_mb_292("changing the destination cancels the old recovery and a deleted source cannot be recovered from a stale preview"), $_mb_292($_mb_583)]);
  $_mb_297($_mb_332, [$_mb_292("exact Unicode paths and literal note text survive a manually chosen same-title destination"), $_mb_292($_mb_584)]);
  $_mb_297($_mb_332, [$_mb_292("storage-denied recovery remains exportable with its original note and departure warning"), $_mb_292($_mb_586)]);
  $_mb_297($_mb_332, [$_mb_292("recovery needs both an available removed note and an explicitly chosen current chapter"), $_mb_292($_mb_587)]);
  $_mb_297($_mb_332, [$_mb_292("recovery controls and exact production script are composed into the ordinary notebook renderer"), $_mb_292($_mb_588)]);
  $_mb_297($_mb_332, [$_mb_292("selective restore previews all incoming notes and reopens only the chosen chapter at a moved book copy"), $_mb_292($_mb_591)]);
  $_mb_297($_mb_332, [$_mb_292("clear and select all control incoming inclusion without writing; no selection and empty imports cannot save drafts"), $_mb_292($_mb_593)]);
  $_mb_297($_mb_332, [$_mb_292("unchecked conflicts ignore a replacement choice and selected conflicts require explicit replacement"), $_mb_292($_mb_595)]);
  $_mb_297($_mb_332, [$_mb_292("kept-current and identical incoming notes leave an active draft unsaved until the reader saves"), $_mb_292($_mb_597)]);
  $_mb_297($_mb_332, [$_mb_292("selectively importing another note does not persist a draft deletion or change chapter selection"), $_mb_292($_mb_599)]);
  $_mb_297($_mb_332, [$_mb_292("edited Markdown selectively restores only the chosen sections and can be edited and exported again"), $_mb_292($_mb_601)]);
  $_mb_297($_mb_332, [$_mb_292("changed notes clear every incoming selection before a renewed selective restore"), $_mb_292($_mb_603)]);
  $_mb_297($_mb_332, [$_mb_292("cancel and a newly chosen file discard old inclusion choices without importing either file"), $_mb_292($_mb_605)]);
  $_mb_297($_mb_332, [$_mb_292("selected removed-path notes remain editable and exportable with unavailable storage"), $_mb_292($_mb_607)]);
  $_mb_297($_mb_332, [$_mb_292("selective import controls are composed into the real notebook and checkbox labels name exact paths"), $_mb_292($_mb_609)]);
  $_mb_297($_mb_332, [$_mb_292("selected export reviews full notes and downloads only checked exact paths without saving a draft"), $_mb_292($_mb_615)]);
  $_mb_297($_mb_332, [$_mb_292("selected archive transfers chosen current and removed notes to another notebook and supports continued editing"), $_mb_292($_mb_617)]);
  $_mb_297($_mb_332, [$_mb_292("selected Markdown is an editable focused brief and imports through the existing reviewed workflow"), $_mb_292($_mb_619)]);
  $_mb_297($_mb_332, [$_mb_292("draft edits and other-tab edits or deletions require renewed selection before downloading"), $_mb_292($_mb_621)]);
  $_mb_297($_mb_332, [$_mb_292("unrelated changes do not silently join a selection, while both formats can be downloaded after stable review"), $_mb_292($_mb_623)]);
  $_mb_297($_mb_332, [$_mb_292("all, none, cancel and reopen alter only export choices; cancelling cannot download an old selection"), $_mb_292($_mb_625)]);
  $_mb_297($_mb_332, [$_mb_292("empty books and a cleared draft never export the previous saved note"), $_mb_292($_mb_627)]);
  $_mb_297($_mb_332, [$_mb_292("tab-only selected export remains recoverable and never overwrites unreadable stored bytes"), $_mb_292($_mb_629)]);
  $_mb_297($_mb_332, [$_mb_292("selected export refuses an oversized file but a smaller chosen scope still downloads"), $_mb_292($_mb_631)]);
  $_mb_297($_mb_332, [$_mb_292("selected export controls and shared Markdown serializer are connected to the production renderer"), $_mb_292($_mb_632)]);
})();
