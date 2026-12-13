// Generated from ui/rabbita-book/browser/reader by moon run build-browser.mbtx (ui/rabbita-book)
(() => {
  function $_mb_0(param0, param1) {
    this.buf = param0;
    this.len = param1;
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
  function $_mb_6(param0, param1, param2) {
    this.str = param0;
    this.start = param1;
    this.end = param2;
  }
  var $_mb_7 = (x, radix) => {
    return x.toString(radix);
  };
  function $_mb_8(param0) {
    this._0 = param0;
  }
  $_mb_8.prototype.$tag = 0;
  function $_mb_9(param0) {
    this._0 = param0;
  }
  $_mb_9.prototype.$tag = 1;
  function $_mb_10() {}
  $_mb_10.prototype.$tag = 3;
  var $_mb_11 = new $_mb_10();
  function $_mb_12(param0) {
    this._0 = param0;
  }
  $_mb_12.prototype.$tag = 2;
  function $_mb_13(param0) {
    this._0 = param0;
  }
  $_mb_13.prototype.$tag = 1;
  function $_mb_14(param0) {
    this._0 = param0;
  }
  $_mb_14.prototype.$tag = 0;
  function $_mb_15(param0, param1) {
    this.f = param0;
    this.size_hint = param1;
  }
  function $_mb_16(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  function $_mb_17(param0, param1, param2) {
    this.buf = param0;
    this.len = param1;
    this.head = param2;
  }
  function $make_array_len_and_init(a, b) {
    const arr = new Array(a);
    arr.fill(b);
    return arr;
  }
  function $_mb_18(param0, param1, param2, param3, param4, param5, param6) {
    this.entries = param0;
    this.size = param1;
    this.capacity = param2;
    this.capacity_mask = param3;
    this.grow_at = param4;
    this.head = param5;
    this.tail = param6;
  }
  function $_mb_19(param0, param1, param2, param3, param4) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
  }
  function $_mb_20(param0, param1, param2, param3, param4) {
    this.prev = param0;
    this.next = param1;
    this.psl = param2;
    this.hash = param3;
    this.key = param4;
  }
  function $_mb_21(param0) {
    this.val = param0;
  }
  function _M0TPB8MutLocalGiE(param0) {
    this.val = param0;
  }
  function $_mb_22() {}
  $_mb_22.prototype.$tag = 0;
  var $_mb_23 = new $_mb_22();
  function $_mb_24(param0) {
    this._0 = param0;
  }
  $_mb_24.prototype.$tag = 1;
  function $_mb_25() {}
  $_mb_25.prototype.$tag = 2;
  var $_mb_26 = new $_mb_25();
  function $_mb_27() {}
  $_mb_27.prototype.$tag = 3;
  var $_mb_28 = new $_mb_27();
  function $_mb_29(param0) {
    this._0 = param0;
  }
  $_mb_29.prototype.$tag = 4;
  function $_mb_30(param0) {
    this._0 = param0;
  }
  $_mb_30.prototype.$tag = 0;
  function $_mb_31(param0) {
    this._0 = param0;
  }
  $_mb_31.prototype.$tag = 1;
  function $_mb_32(param0) {
    this._0 = param0;
  }
  $_mb_32.prototype.$tag = 0;
  function $_mb_33(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  $_mb_33.prototype.$tag = 0;
  function $_mb_34(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  $_mb_34.prototype.$tag = 1;
  function $_mb_35(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  $_mb_35.prototype.$tag = 2;
  function $_mb_36(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  $_mb_36.prototype.$tag = 3;
  function $_mb_37(param0, param1, param2, param3, param4, param5, param6) {
    this.coro_id = param0;
    this.state = param1;
    this.shielded = param2;
    this.cancelled = param3;
    this.ready = param4;
    this.downstream = param5;
    this.loc = param6;
  }
  function $_mb_38(param0) {
    this._0 = param0;
  }
  $_mb_38.prototype.$tag = 0;
  function $_mb_39(param0) {
    this._0 = param0;
  }
  $_mb_39.prototype.$tag = 1;
  function $_mb_40(param0) {
    this._0 = param0;
  }
  $_mb_40.prototype.$tag = 0;
  function $_mb_41(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  $_mb_41.prototype.$tag = 1;
  function $_mb_42(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  $_mb_42.prototype.$tag = 2;
  function $_mb_43(param0) {
    this._0 = param0;
  }
  $_mb_43.prototype.$tag = 0;
  function $_mb_44(param0) {
    this._0 = param0;
  }
  $_mb_44.prototype.$tag = 1;
  function $_mb_45() {}
  $_mb_45.prototype.$tag = 0;
  var $_mb_46 = new $_mb_45();
  function $_mb_47(param0) {
    this._0 = param0;
  }
  $_mb_47.prototype.$tag = 1;
  function $_mb_48(param0) {
    this._0 = param0;
  }
  $_mb_48.prototype.$tag = 0;
  function $_mb_49(param0) {
    this._0 = param0;
  }
  $_mb_49.prototype.$tag = 1;
  var $_mb_50 = (duration, f) => setTimeout(f, duration);
  var $_mb_51 = (controller) => controller.abort();
  var $_mb_52 = (p, resolve, reject) => p.then(resolve, reject);
  function $_mb_53(param0) {
    this._0 = param0;
  }
  $_mb_53.prototype.$tag = 0;
  function $_mb_54(param0) {
    this._0 = param0;
  }
  $_mb_54.prototype.$tag = 1;
  function $_mb_55(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  $_mb_55.prototype.$tag = 0;
  function $_mb_56(param0, param1, param2) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
  }
  $_mb_56.prototype.$tag = 1;
  function $_mb_57(param0, param1, param2) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
  }
  $_mb_57.prototype.$tag = 2;
  function $_mb_58(param0, param1, param2) {
    this.coro = param0;
    this.ret = param1;
    this.err = param2;
  }
  var $_mb_59 = (signal) => signal.aborted;
  var $_mb_60 = (signal, f) => signal.addEventListener('abort', f, { once: true });
  var $_mb_61 = (signal, f) => signal.removeEventListener('abort', f);
  var $_mb_62 = () => {
     const err = new Error()
     err.name = 'AbortError'
     return err
   };
  var $_mb_63 = (f) => new Promise(f);
  function $_mb_64(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  $_mb_64.prototype.$tag = 0;
  function $_mb_65(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  $_mb_65.prototype.$tag = 1;
  function $_mb_66(param0, param1, param2) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
  }
  $_mb_66.prototype.$tag = 2;
  function $_mb_67(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  $_mb_67.prototype.$tag = 3;
  var $_mb_68 = (v) => v.toString();
  var $_mb_69 = (self) => self.toString();
  var $_mb_70 = () => globalThis;
  var $_mb_71 = (obj, key) => obj[key];
  var $_mb_72 = (obj, key, value) => { obj[key] = value };
  var $_mb_73 = (self, args) => self(...args);
  var $_mb_74 = (self, key, args) => self[key](...args);
  var $_mb_75 = (self, args) => new self(...args);
  var $_mb_76 = () => new Object();
  var $_mb_77 = () => null;
  var $_mb_78 = (op, on_ok, on_error) => { try { on_ok(op()); } catch (e) { on_error(e); } };
  var $_mb_79 = () => undefined;
  function $_mb_80(param0) {
    this.val = param0;
  }
  function $_mb_81(param0) {
    this._0 = param0;
  }
  $_mb_81.prototype.$tag = 0;
  function $_mb_82(param0) {
    this._0 = param0;
  }
  $_mb_82.prototype.$tag = 1;
  function $_mb_83(param0) {
    this._0 = param0;
  }
  $_mb_83.prototype.$tag = 0;
  function $_mb_84(param0) {
    this._0 = param0;
  }
  $_mb_84.prototype.$tag = 1;
  var $_mb_85 = (value) => Object.is(typeof value, 'boolean');
  var $_mb_86 = (n) => Object.is(n, null);
  var $_mb_87 = (n) => Object.is(n, undefined);
  var $_mb_88 = (n) => Object.is(typeof n, "number");
  var $_mb_89 = (n) => Object.is(typeof n, "string");
  var $_mb_90 = (n) => Object.is(typeof n, "symbol");
  var $_mb_91 = (self) => self.cause;
  function $_mb_92() {}
  $_mb_92.prototype.$tag = 0;
  var $_mb_93 = new $_mb_92();
  function $_mb_94(param0) {
    this._0 = param0;
  }
  $_mb_94.prototype.$tag = 1;
  function $_mb_95() {}
  $_mb_95.prototype.$tag = 0;
  var $_mb_96 = new $_mb_95();
  function $_mb_97(param0) {
    this._0 = param0;
  }
  $_mb_97.prototype.$tag = 1;
  function $_mb_98(param0, param1, param2) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
  }
  $_mb_98.prototype.$tag = 0;
  function $_mb_99(param0) {
    this._0 = param0;
  }
  $_mb_99.prototype.$tag = 0;
  function $_mb_100(param0) {
    this._0 = param0;
  }
  $_mb_100.prototype.$tag = 0;
  function $_mb_101(param0) {
    this._0 = param0;
  }
  $_mb_101.prototype.$tag = 1;
  function $_mb_102(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  $_mb_102.prototype.$tag = 2;
  function $_mb_103(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  $_mb_103.prototype.$tag = 0;
  function $_mb_104(param0, param1) {
    this._0 = param0;
    this._1 = param1;
  }
  $_mb_104.prototype.$tag = 1;
  function $_mb_105(param0, param1, param2) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
  }
  $_mb_105.prototype.$tag = 2;
  function $_mb_106(param0, param1, param2, param3) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
  }
  $_mb_106.prototype.$tag = 3;
  function $_mb_107(param0, param1, param2, param3, param4) {
    this._0 = param0;
    this._1 = param1;
    this._2 = param2;
    this._3 = param3;
    this._4 = param4;
  }
  $_mb_107.prototype.$tag = 4;
  function $_mb_108(param0) {
    this.val = param0;
  }
  function $_mb_109(param0) {
    this._0 = param0;
  }
  $_mb_109.prototype.$tag = 0;
  function $_mb_110(param0) {
    this._0 = param0;
  }
  $_mb_110.prototype.$tag = 1;
  function $_mb_111(param0) {
    this._0 = param0;
  }
  $_mb_111.prototype.$tag = 2;
  var $_mb_112 = { method_0: $_mb_113, method_1: $_mb_114 };
  var $_mb_115 = { method_0: $_mb_116, method_1: $_mb_117, method_2: $_mb_118, method_3: $_mb_119, method_4: $_mb_120, method_5: $_mb_121 };
  function $_mb_122(_e) {
    return $_mb_123[_e.$tag]._0;
  }
  function $_mb_124(_e) {
    const _f = $_mb_123[_e.$tag]._1;
    return _f(_e);
  }
  var $_mb_125 = { _0: "", _1: $_mb_126 };
  var $_mb_127 = { _0: "", _1: $_mb_128 };
  var $_mb_129 = { _0: "", _1: $_mb_130 };
  var $_mb_131 = { _0: "moonbitlang/core/builtin.Cancelled.Cancelled", _1: $_mb_122 };
  var $_mb_123 = [$_mb_125, $_mb_127, $_mb_129, $_mb_131];
  var $_mb_132 = 0;
  var $_mb_133 = 0;
  var $_mb_134 = 0;
  var $_mb_135 = $_mb_70();
  var $_mb_136 = $_mb_137((value) => $_mb_138($_mb_139("String"), [$_mb_140(value, () => $_mb_137(""))]));
  const _p = $_mb_141();
  var $_mb_142 = _p;
  var $_mb_143 = $_mb_137((tag, arg_1) => {
    const options = $_mb_144(arg_1, () => $_mb_145(new $_mb_0([], 0)));
    const node = $_mb_146($_mb_139("document"), "createElement", [tag]);
    if ($_mb_147($_mb_148(options, "className"))) {
      $_mb_149(node, "className", $_mb_148(options, "className"));
    }
    if ($_mb_147($_mb_150(!$_mb_151($_mb_148(options, "text"), $_mb_152())))) {
      $_mb_149(node, "textContent", $_mb_138($_mb_136, [$_mb_148(options, "text")]));
    }
    if ($_mb_147($_mb_148(options, "attrs"))) {
      const _bind = $_mb_153($_mb_146($_mb_139("Object"), "entries", [$_mb_148(options, "attrs")]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const element_1079 = _bind$3[_];
          const name = $_mb_148(element_1079, "0");
          const value = $_mb_148(element_1079, "1");
          if ($_mb_147($_mb_154($_mb_150(!$_mb_151(value, $_mb_152())), () => $_mb_150(!$_mb_151(value, $_mb_142))))) {
            $_mb_146(node, "setAttribute", [name, $_mb_138($_mb_136, [value])]);
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    return node;
  });
  var $_mb_155 = $_mb_137((value) => $_mb_150($_mb_151($_mb_148(value, "visibility"), $_mb_137("advanced"))));
  var $_mb_156 = $_mb_145(new $_mb_0([{ _0: "book", _1: $_mb_142 }, { _0: "evidence", _1: $_mb_142 }, { _0: "page", _1: $_mb_142 }, { _0: "pageById", _1: $_mb_157("Map", []) }, { _0: "groupById", _1: $_mb_157("Map", []) }, { _0: "sourceById", _1: $_mb_157("Map", []) }, { _0: "petPending", _1: $_mb_150(false) }, { _0: "advancedVisible", _1: $_mb_150(false) }, { _0: "locale", _1: $_mb_137("en") }, { _0: "localization", _1: $_mb_142 }], 10));
  var $_mb_158 = $_mb_137((value) => $_mb_147($_mb_146($_mb_139("Array"), "isArray", [value])) ? value : $_mb_159([]));
  var _M0FPB4seed = $_mb_5();
  const _bind = [];
  const _tmp = $_mb_160(new $_mb_2(_bind, 0, 0), undefined);
  const _bind$2 = [];
  var $_mb_161 = new $_mb_1(0, undefined, _tmp, $_mb_162(new $_mb_2(_bind$2, 0, 0), undefined));
  var $_mb_163 = $_mb_161;
  var $_mb_164 = $_mb_137((selector, arg_1) => {
    const root = $_mb_144(arg_1, () => $_mb_139("document"));
    return $_mb_146(root, "querySelector", [selector]);
  });
  var $_mb_165 = 1;
  var $_mb_166 = $_mb_137((page) => $_mb_154($_mb_138($_mb_139("Boolean"), [page]), () => $_mb_167($_mb_148($_mb_156, "advancedVisible"), () => $_mb_150(!$_mb_147($_mb_138($_mb_155, [page]))))));
  var $_mb_168 = $_mb_137(() => $_mb_146($_mb_148($_mb_148($_mb_156, "book"), "navigation"), "filter", [$_mb_137((group) => $_mb_154($_mb_167($_mb_148($_mb_156, "advancedVisible"), () => $_mb_150(!$_mb_147($_mb_138($_mb_155, [group])))), () => $_mb_146($_mb_138($_mb_158, [$_mb_148(group, "page_ids")]), "some", [$_mb_137((id) => $_mb_138($_mb_166, [$_mb_146($_mb_148($_mb_156, "pageById"), "get", [id])]))])))]));
  var $_mb_169 = $_mb_137((node) => {
    while (true) {
      if ($_mb_147($_mb_148(node, "firstChild"))) {
        $_mb_146($_mb_148(node, "firstChild"), "remove", []);
        continue;
      } else {
        break;
      }
    }
    return $_mb_152();
  });
  var $_mb_170 = $_mb_137((block) => $_mb_167($_mb_148($_mb_156, "advancedVisible"), () => $_mb_150(!$_mb_147($_mb_138($_mb_155, [block])))));
  var $_mb_171 = $_mb_137((selector, arg_1) => {
    const root = $_mb_144(arg_1, () => $_mb_139("document"));
    return $_mb_159($_mb_172([$_mb_173($_mb_146($_mb_139("Array"), "from", [$_mb_146(root, "querySelectorAll", [selector])]))]));
  });
  var $_mb_174 = $_mb_137(() => $_mb_146($_mb_148($_mb_148($_mb_156, "book"), "pages"), "filter", [$_mb_137((page) => $_mb_150(!$_mb_147($_mb_138($_mb_155, [page]))))]));
  var $_mb_175 = $_mb_137("lunanexa.locale");
  var $_mb_176 = $_mb_137("moonbook.repository-coursebook-evidence.v1");
  var $_mb_177 = $_mb_137("moonbook.repository-coursebook.v1");
  function $_mb_178(acc, input) {
    const _p$2 = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
    return Math.imul(_p$2 << 17 | (_p$2 >>> 15 | 0), 668265263) | 0;
  }
  function $_mb_179(self, input) {
    self.acc = $_mb_178(self.acc, input);
  }
  function $_mb_180(self, value) {
    self.acc = (self.acc >>> 0) + (4 >>> 0) | 0;
    $_mb_179(self, value);
  }
  function $_mb_181(self, start, end) {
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
  function $_mb_182(dst, dst_offset, src, src_offset, len) {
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
  function $_mb_183(dst, dst_offset, src, src_offset, len) {
    $_mb_182(dst, dst_offset, src, src_offset, len);
  }
  function $_mb_184(src, allocate_len, src_offset, dst_offset, blit_len) {
    const dst = new Array(allocate_len);
    $_mb_183(dst, dst_offset, src, src_offset, blit_len);
    return dst;
  }
  function $_mb_185(self, obj) {
    const _p$2 = { self: self, method_table: $_mb_115 };
    _p$2.method_table.method_2(_p$2.self, obj);
  }
  function $_mb_186(self, obj) {
    const _p$2 = { self: self, method_table: $_mb_115 };
    _p$2.method_table.method_0(_p$2.self, obj);
  }
  function $_mb_187(self, obj) {
    $_mb_188(obj, { self: self, method_table: $_mb_115 });
  }
  function $_mb_189(src, allocate_len, len, src_offset, dst_offset) {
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
      return $_mb_184(src, allocate_len, src_offset, dst_offset, len);
    } else {
      const _string_builder = $_mb_190(8);
      const _p$2 = "bounds check failed: allocate_len = ";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      $_mb_187(_string_builder, allocate_len);
      const _p$3 = ", src_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      $_mb_187(_string_builder, src_offset);
      const _p$4 = ", dst_offset = ";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      $_mb_187(_string_builder, dst_offset);
      const _p$5 = ", len = ";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      $_mb_187(_string_builder, len);
      const _p$6 = ", src.length = ";
      _string_builder.val = `${_string_builder.val}${_p$6}`;
      $_mb_187(_string_builder, src.length);
      return $panic(_string_builder.val);
    }
  }
  function $_mb_190(capacity) {
    return capacity >= 0 ? new $_mb_4("") : $panic("capacity must be non-negative");
  }
  function $_mb_119(self, ch) {
    self.val = `${self.val}${String.fromCodePoint(ch)}`;
  }
  function $_mb_116(self, str) {
    self.val = `${self.val}${str}`;
  }
  function $_mb_191(self, value) {
    $_mb_180(self, value);
  }
  function $_mb_192(self, value) {
    $_mb_193(value, self);
  }
  function $_mb_194(self, value) {
    $_mb_195(value, self);
  }
  function $_mb_196(seed) {
    return new _M0TPB6Hasher((seed >>> 0) + (374761393 >>> 0) | 0);
  }
  function $_mb_197(seed$46$opt) {
    let seed;
    if (seed$46$opt === undefined) {
      seed = _M0FPB4seed;
    } else {
      const _Some = seed$46$opt;
      seed = _Some;
    }
    return $_mb_196(seed);
  }
  function $_mb_198(acc) {
    let acc$2 = acc;
    acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
    acc$2 = Math.imul(acc$2, -2048144777) | 0;
    acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
    acc$2 = Math.imul(acc$2, -1028477379) | 0;
    acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
    return acc$2;
  }
  function $_mb_199(acc) {
    return $_mb_198(acc);
  }
  function $_mb_200(self) {
    return $_mb_199(self.acc);
  }
  function $_mb_201(self) {
    const h = $_mb_197(undefined);
    $_mb_192(h, self);
    return $_mb_200(h);
  }
  function $_mb_202(self) {
    const h = $_mb_197(undefined);
    $_mb_194(h, self);
    return $_mb_200(h);
  }
  function $_mb_120(self, show) {
    show.method_table.method_0(show.self, { self: self, method_table: $_mb_115 });
  }
  function $_mb_121(self, show) {
    show.method_table.method_0(show.self, { self: self, method_table: $_mb_115 });
  }
  function $_mb_203(self, start, end) {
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
    return lo >= hi ? new $_mb_6(self, lo, lo) : new $_mb_6(self, lo, hi);
  }
  function $_mb_117(self, value, start, len) {
    $_mb_118(self, $_mb_203(value, start, start + len | 0));
  }
  function $_mb_113(self, logger) {
    logger.method_table.method_0(logger.self, self);
  }
  function $_mb_188(self, logger) {
    logger.method_table.method_0(logger.self, $_mb_204(self));
  }
  function $_mb_126(self) {
    const logger = $_mb_190(8);
    $_mb_205(self, { self: logger, method_table: $_mb_115 });
    return logger.val;
  }
  function $_mb_128(self) {
    const logger = $_mb_190(8);
    $_mb_206(self, { self: logger, method_table: $_mb_115 });
    return logger.val;
  }
  function $_mb_130(self) {
    const logger = $_mb_190(8);
    $_mb_207(self, { self: logger, method_table: $_mb_115 });
    return logger.val;
  }
  function $_mb_208(self, obj) {
    $_mb_209(obj, self);
  }
  function $_mb_210(self) {
    const _func = self.f;
    const result = _func();
    const _bind$3 = self.size_hint;
    if (result === undefined) {
      self.size_hint = $_mb_133;
    } else {
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _n = _Some;
        self.size_hint = _n > 0 ? _n - 1 | 0 : $_mb_132;
      }
    }
    return result;
  }
  function $_mb_211(self, radix) {
    return $_mb_7(self, radix);
  }
  function _M0FPB4failGuE(msg, loc) {
    const _string_builder = $_mb_190(8);
    $_mb_186(_string_builder, loc);
    const _p$2 = " FAILED: ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    $_mb_185(_string_builder, msg);
    return new $_mb_8(new $_mb_12(_string_builder.val));
  }
  function $_mb_212(f, size_hint) {
    let size_hint$2;
    if (size_hint === undefined) {
      size_hint$2 = undefined;
    } else {
      const _Some = size_hint;
      const _n = _Some;
      size_hint$2 = _n > 0 ? _n : $_mb_134;
    }
    return new $_mb_15(f, size_hint$2);
  }
  function $_mb_213(self) {
    return self.str.substring(self.start, self.end);
  }
  function $_mb_118(self, str) {
    self.val = `${self.val}${$_mb_213(str)}`;
  }
  function $_mb_114(self) {
    return self;
  }
  function $_mb_204(self) {
    return $_mb_211(self, 10);
  }
  function $_mb_214(len) {
    return new $_mb_16(new Array(len), len);
  }
  function $_mb_215(self) {
    if (self.$tag === 0) {
      return $panic();
    } else {
      const _Some = self;
      return _Some._0;
    }
  }
  function $_mb_216(self) {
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
  function $_mb_217(self, hasher) {
    $_mb_191(hasher, self);
  }
  function $_mb_207(self, logger) {
    const _Failure = self;
    const _msg = _Failure._0;
    logger.method_table.method_0(logger.self, "Failure: ");
    logger.method_table.method_0(logger.self, _msg);
  }
  function $_mb_218(self) {
    if (self.len !== 0) {
      const _buf = self.buf;
      const _head = self.head;
      const _len = self.len;
      const cap = _buf.length;
      const head_len = cap - _head | 0;
      if (head_len >= _len) {
        const _tmp$2 = $_mb_181(_buf, _head, _head + _len | 0);
        const _bind$3 = [];
        return { _0: _tmp$2, _1: new $_mb_3(_bind$3, 0, 0) };
      } else {
        return { _0: $_mb_181(_buf, _head, cap), _1: $_mb_181(_buf, 0, _len - head_len | 0) };
      }
    } else {
      const _bind$3 = [];
      const _tmp$2 = new $_mb_3(_bind$3, 0, 0);
      const _bind$4 = [];
      return { _0: _tmp$2, _1: new $_mb_3(_bind$4, 0, 0) };
    }
  }
  function $_mb_219(self, allocate_len, dst_offset) {
    if (self.len !== 0) {
      const _bind$3 = $_mb_218(self);
      const _front = _bind$3._0;
      const _back = _bind$3._1;
      const dst = $_mb_189(self.buf, allocate_len, _front.end - _front.start | 0, _front.start, dst_offset);
      $_mb_183(dst, dst_offset + (_front.end - _front.start | 0) | 0, self.buf, _back.start, _back.end - _back.start | 0);
      return dst;
    } else {
      return new Array(allocate_len);
    }
  }
  function $_mb_160(arr, capacity) {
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
    return new $_mb_17(buf, len, 0);
  }
  function $_mb_220(self) {
    const _p$2 = self.buf;
    const old_cap = _p$2.length;
    const new_cap = old_cap === 0 ? 8 : Math.imul(old_cap, 2) | 0;
    const new_buf = $_mb_219(self, new_cap, 0);
    self.head = 0;
    self.buf = new_buf;
  }
  function $_mb_221(self, value) {
    const _tmp$2 = self.len;
    const _p$2 = self.buf;
    if (_tmp$2 === _p$2.length) {
      $_mb_220(self);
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
  function $_mb_222(self) {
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
  function $_mb_223(capacity) {
    return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
  }
  function $_mb_224(capacity) {
    const capacity$2 = $_mb_216(capacity);
    const _bind$3 = capacity$2 - 1 | 0;
    const _bind$4 = $_mb_223(capacity$2);
    const _bind$5 = $make_array_len_and_init(capacity$2, undefined);
    const _bind$6 = undefined;
    return new $_mb_18(_bind$5, 0, capacity$2, _bind$3, _bind$4, _bind$6, -1);
  }
  function $_mb_225(length) {
    if (length <= $_mb_223(1073741824)) {
      let capacity = $_mb_216(length);
      if (length > $_mb_223(capacity)) {
        capacity = Math.imul(capacity, 2) | 0;
      }
      return capacity;
    } else {
      return $panic("Set capacity overflow");
    }
  }
  function $_mb_226(self, idx, entry) {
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
  function $_mb_227(self, entry, new_idx) {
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
  function $_mb_228(self, idx, entry) {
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
        $_mb_227(self, entry$2, idx$2);
        return;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        if (psl > _curr_entry.psl) {
          entry$2.psl = psl;
          $_mb_227(self, entry$2, idx$2);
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
  function $_mb_229(self, outer) {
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
        $_mb_226(self, idx, outer);
        return undefined;
      } else {
        const _Some = _bind$3;
        const _curr = _Some;
        if (psl > _curr.psl) {
          $_mb_228(self, idx, _curr);
          outer.psl = psl;
          outer.prev = self.tail;
          $_mb_226(self, idx, outer);
          return undefined;
        } else {
          _tmp$2 = psl + 1 | 0;
          _tmp$3 = idx + 1 & self.capacity_mask;
          continue;
        }
      }
    }
  }
  function $_mb_230(self) {
    const old_head = self.head;
    const new_capacity = self.capacity << 1;
    self.entries = $make_array_len_and_init(new_capacity, undefined);
    self.capacity = new_capacity;
    self.capacity_mask = new_capacity - 1 | 0;
    self.grow_at = $_mb_223(self.capacity);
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
        $_mb_229(self, _e);
        _tmp$2 = next_in_chain;
        continue;
      }
    }
  }
  function $_mb_231(self, key, hash) {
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
            $_mb_230(self);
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
              $_mb_230(self);
              _tmp$2 = 0;
              _tmp$3 = hash & self.capacity_mask;
              continue;
            }
            $_mb_228(self, idx$2, _curr_entry);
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
    const entry = new $_mb_19(_bind$3, _bind$4, psl, hash, key);
    $_mb_226(self, idx, entry);
  }
  function $_mb_232(self, key, hash) {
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
            $_mb_230(self);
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
              $_mb_230(self);
              _tmp$2 = 0;
              _tmp$3 = hash & self.capacity_mask;
              continue;
            }
            $_mb_228(self, idx$2, _curr_entry);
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
    const entry = new $_mb_20(_bind$3, _bind$4, psl, hash, key);
    $_mb_226(self, idx, entry);
  }
  function $_mb_233(self, key) {
    $_mb_231(self, key, $_mb_201(key));
  }
  function $_mb_234(self, key) {
    $_mb_232(self, key, $_mb_202(key));
  }
  function $_mb_162(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : $_mb_225(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? $_mb_225(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = $_mb_224(capacity$2);
    const _bind$3 = arr.end - arr.start | 0;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const e = arr.buf[arr.start + _ | 0];
        $_mb_233(m, e);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function $_mb_235(arr, capacity) {
    const length = arr.end - arr.start | 0;
    let capacity$2;
    if (capacity === undefined) {
      capacity$2 = length === 0 ? 8 : $_mb_225(length);
    } else {
      const _Some = capacity;
      const _capacity = _Some;
      capacity$2 = _capacity >= 0 ? $_mb_225(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
    }
    const m = $_mb_224(capacity$2);
    const _bind$3 = arr.end - arr.start | 0;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const e = arr.buf[arr.start + _ | 0];
        $_mb_234(m, e);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return m;
  }
  function $_mb_236(self, entry) {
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
  function $_mb_237(self, idx) {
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
            $_mb_227(self, _x, cur);
            _tmp$2 = next;
            continue;
          }
        }
      }
      self.entries[cur] = undefined;
      return;
    }
  }
  function $_mb_238(self, key) {
    const hash = $_mb_202(key);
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
          $_mb_236(self, _entry);
          $_mb_237(self, idx);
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
  function $_mb_239(self) {
    const curr_entry = new $_mb_21(self.head);
    const len = self.size;
    const remaining = new _M0TPB8MutLocalGiE(len);
    return $_mb_212(() => {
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
  function $_mb_193(self, hasher) {
    $_mb_217(self.coro_id, hasher);
  }
  function $_mb_240() {
    const _p$2 = $_mb_163.curr_coro;
    if (_p$2 === undefined) {
      return $panic();
    } else {
      const _p$3 = _p$2;
      return _p$3;
    }
  }
  function $_mb_241() {
    const _p$2 = $_mb_163.run_later;
    return !(_p$2.len === 0);
  }
  function $_mb_242() {
    const _p$2 = $_mb_163.run_later;
    const n = _p$2.len;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < n) {
        const _bind$3 = $_mb_222($_mb_163.run_later);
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
            _coro.state = $_mb_28;
            const last_coro = $_mb_163.curr_coro;
            $_mb_163.curr_coro = _coro;
            if (_coro.cancelled && !_coro.shielded) {
              _cont(1);
            } else {
              _cont(0);
            }
            $_mb_163.curr_coro = last_coro;
          }
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function $_mb_195(self, hasher) {
    $_mb_217(self.coro_id, hasher);
  }
  function $_mb_243(self) {
    if (!self.ready) {
      const _bind$3 = self.state;
      if (_bind$3.$tag === 4) {
        self.ready = true;
        $_mb_221($_mb_163.run_later, self);
        return;
      } else {
        return;
      }
    } else {
      return;
    }
  }
  function $_mb_244(self) {
    self.cancelled = true;
    if (!self.shielded) {
      $_mb_243(self);
      return;
    } else {
      return;
    }
  }
  function $_mb_245(_cont) {
    const _bind$3 = $_mb_163.curr_coro;
    if (_bind$3 === undefined) {
      return $panic();
    } else {
      const _Some = _bind$3;
      const _coro = _Some;
      if (_coro.cancelled && !_coro.shielded) {
        return $_mb_165;
      }
      const _bind$4 = _coro.state;
      if (_bind$4.$tag === 3) {
        _coro.state = new $_mb_29(_cont);
      } else {
        $panic();
      }
      return undefined;
    }
  }
  function $_mb_246(_state) {
    const _State_0 = _state;
    const _cont_param = _State_0._0;
    if (_cont_param === 0) {
      return new $_mb_31(undefined);
    } else {
      return new $_mb_30($_mb_11);
    }
  }
  function $_mb_247(_cont, _err_cont) {
    const _bind$3 = $_mb_245((_cont_param) => {
      let _err;
      _L: {
        const _bind$4 = $_mb_246(new $_mb_32(_cont_param));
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
      return new $_mb_31(-1);
    } else {
      const _Some = _bind$3;
      const _payload = _Some;
      return $_mb_246(new $_mb_32(_payload));
    }
  }
  function $_mb_248(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _State_0 = _state$2;
          const coro = _State_0._1;
          const _it = $_mb_239(coro.downstream);
          while (true) {
            const _bind$3 = $_mb_210(_it);
            if (_bind$3 === undefined) {
              break;
            } else {
              const _Some = _bind$3;
              const _coro = _Some;
              $_mb_243(_coro);
              continue;
            }
          }
          return $_mb_238($_mb_163.all_coros, coro);
        }
        case 1: {
          const _$42$try$47$98 = _state$2;
          const coro$2 = _$42$try$47$98._1;
          const _try_err = _$42$try$47$98._0;
          coro$2.state = new $_mb_24(_try_err);
          _tmp$2 = new $_mb_33(undefined, coro$2);
          continue _L;
        }
        case 2: {
          const _State_2 = _state$2;
          const coro$3 = _State_2._1;
          const _bind$3 = coro$3.state;
          if (_bind$3.$tag === 3) {
            coro$3.state = $_mb_23;
            _tmp$2 = new $_mb_33(undefined, coro$3);
            continue _L;
          } else {
            _tmp$2 = new $_mb_33(undefined, coro$3);
            continue _L;
          }
        }
        default: {
          const _$42$cancellation_handler$47$101 = _state$2;
          const coro$4 = _$42$cancellation_handler$47$101._1;
          const _err = _$42$cancellation_handler$47$101._0;
          if (_err.$tag === 3) {
            coro$4.state = $_mb_26;
            _tmp$2 = new $_mb_35(undefined, coro$4);
            continue _L;
          } else {
            _tmp$2 = new $_mb_34(_err, coro$4);
            continue _L;
          }
        }
      }
    }
  }
  function $_mb_249(f, loc) {
    $_mb_163.coro_id = $_mb_163.coro_id + 1 | 0;
    const _bind$3 = $_mb_28;
    const _bind$4 = [];
    const _bind$5 = $_mb_235(new $_mb_3(_bind$4, 0, 0), undefined);
    const _bind$6 = $_mb_163.coro_id;
    const coro = new $_mb_37(_bind$6, _bind$3, false, false, true, _bind$5, loc);
    const run = (_discard_) => {
      let _err;
      _L: {
        _L$2: {
          const _bind$7 = f((_cont_param) => {
            const _bind$8 = $_mb_248(new $_mb_35(_cont_param, coro));
            if (_bind$8 === -1) {
              return;
            } else {
              return;
            }
          }, (_cont_param) => {
            const _bind$8 = $_mb_248(new $_mb_36(_cont_param, coro));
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
            $_mb_248(new $_mb_35(_payload, coro));
          }
          break _L;
        }
        $_mb_248(new $_mb_36(_err, coro));
      }
    };
    coro.state = new $_mb_29(run);
    $_mb_221($_mb_163.run_later, coro);
    $_mb_234($_mb_163.all_coros, coro);
    return coro;
  }
  function $_mb_250(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _$42$cancellation_handler$47$167 = _state$2;
          const _err = _$42$cancellation_handler$47$167._0;
          if (_err.$tag === 3) {
            return new $_mb_39($panic());
          } else {
            return new $_mb_38(_err);
          }
        }
        case 1: {
          const _$42$defer_try$47$162 = _state$2;
          const _defer = _$42$defer_try$47$162._1;
          const _err$2 = _$42$defer_try$47$162._0;
          _defer();
          _tmp$2 = new $_mb_40(_err$2);
          continue _L;
        }
        default: {
          const _State_2 = _state$2;
          const _defer$2 = _State_2._1;
          const _cont_param = _State_2._0;
          _defer$2();
          return new $_mb_39(_cont_param);
        }
      }
    }
  }
  function $_mb_251(f, _cont, _err_cont) {
    const _bind$3 = $_mb_163.curr_coro;
    if (_bind$3 === undefined) {
      return new $_mb_39($panic());
    } else {
      const _Some = _bind$3;
      const _coro = _Some;
      if (_coro.shielded) {
        let _err;
        _L: {
          const _bind$4 = f(_cont, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$5 = $_mb_250(new $_mb_40(_cont_param));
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
            return new $_mb_39(-1);
          } else {
            const _Some$2 = _bind$5;
            const _payload = _Some$2;
            return new $_mb_39(_payload);
          }
        }
        return $_mb_250(new $_mb_40(_err));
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
              const _bind$5 = $_mb_250(new $_mb_42(_cont_param, _defer));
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
              const _bind$5 = $_mb_250(new $_mb_41(_cont_param, _defer));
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
            return new $_mb_39(-1);
          } else {
            const _Some$2 = _bind$5;
            const _payload = _Some$2;
            return $_mb_250(new $_mb_42(_payload, _defer));
          }
        }
        return $_mb_250(new $_mb_41(_err, _defer));
      }
    }
  }
  function $_mb_252(_state) {
    if (_state.$tag === 0) {
      const _$42$cancellation_handler$47$176 = _state;
      const _err = _$42$cancellation_handler$47$176._0;
      if (_err.$tag === 3) {
        return new $_mb_44($_mb_46);
      } else {
        return new $_mb_43(_err);
      }
    } else {
      const _State_1 = _state;
      const _cont_param = _State_1._0;
      return new $_mb_44(new $_mb_47(_cont_param));
    }
  }
  function $_mb_253(f, _cont, _err_cont) {
    let _err;
    _L: {
      const _bind$3 = f((_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = $_mb_252(new $_mb_49(_cont_param));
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
          const _bind$4 = $_mb_252(new $_mb_48(_cont_param));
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
        return $_mb_252(new $_mb_49(_payload));
      } else {
        return new $_mb_44(undefined);
      }
    }
    return $_mb_252(new $_mb_48(_err));
  }
  function $_mb_254() {
    const _p$2 = $_mb_163.all_coros;
    if (!(_p$2.size === 0)) {
      $_mb_242();
      if ($_mb_241()) {
        $_mb_50(0, $_mb_254);
        return;
      } else {
        return;
      }
    } else {
      return;
    }
  }
  function $_mb_255(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _$42$defer_try$47$94 = _state$2;
          const _defer = _$42$defer_try$47$94._1;
          const _err = _$42$defer_try$47$94._0;
          _defer();
          return new $_mb_53(_err);
        }
        case 1: {
          const _State_1 = _state$2;
          const _defer$2 = _State_1._2;
          const waiter = _State_1._1;
          const _bind$3 = waiter.err;
          let _defer_result;
          if (_bind$3 === undefined) {
            _defer_result = $_mb_215(waiter.ret);
          } else {
            const _Some = _bind$3;
            const _err$2 = _Some;
            _tmp$2 = new $_mb_55(_err$2, _defer$2);
            continue _L;
          }
          _defer$2();
          return new $_mb_54(new $_mb_47(_defer_result));
        }
        default: {
          const _$42$defer_try$47$95 = _state$2;
          const _defer$3 = _$42$defer_try$47$95._2;
          const controller = _$42$defer_try$47$95._1;
          const _err$2 = _$42$defer_try$47$95._0;
          $_mb_51(controller);
          _tmp$2 = new $_mb_55(_err$2, _defer$3);
          continue _L;
        }
      }
    }
  }
  function $_mb_256(promise, abort_controller, _cont, _err_cont) {
    const waiter = new $_mb_58($_mb_240(), $_mb_46, undefined);
    const resolve = (value) => {
      waiter.ret = new $_mb_47(value);
      const _bind$3 = waiter.coro;
      if (_bind$3 === undefined) {
        return;
      } else {
        const _Some = _bind$3;
        const _coro = _Some;
        $_mb_243(_coro);
        $_mb_254();
        return;
      }
    };
    const reject = (err) => {
      waiter.err = new $_mb_14(err);
      const _bind$3 = waiter.coro;
      if (_bind$3 === undefined) {
        return;
      } else {
        const _Some = _bind$3;
        const _coro = _Some;
        $_mb_243(_coro);
        $_mb_254();
        return;
      }
    };
    $_mb_52(promise, resolve, reject);
    const _defer = () => {
      waiter.coro = undefined;
    };
    if (abort_controller.$tag === 1) {
      const _Some = abort_controller;
      const _controller = _Some._0;
      let _err;
      _L: {
        const _bind$3 = $_mb_247((_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = $_mb_255(new $_mb_56(_cont_param, waiter, _defer));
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
            const _bind$4 = $_mb_255(new $_mb_57(_cont_param, _controller, _defer));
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
          return new $_mb_54($_mb_46);
        } else {
          const _Some$2 = _bind$4;
          const _payload = _Some$2;
          return $_mb_255(new $_mb_56(_payload, waiter, _defer));
        }
      }
      return $_mb_255(new $_mb_57(_err, _controller, _defer));
    } else {
      let _err;
      _L: {
        const _bind$3 = $_mb_251((_cont$2, _err_cont$2) => $_mb_247(_cont$2, _err_cont$2), (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = $_mb_255(new $_mb_56(_cont_param, waiter, _defer));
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
            const _bind$4 = $_mb_255(new $_mb_55(_cont_param, _defer));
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
          return new $_mb_54($_mb_46);
        } else {
          const _Some = _bind$4;
          const _payload = _Some;
          return $_mb_255(new $_mb_56(_payload, waiter, _defer));
        }
      }
      return $_mb_255(new $_mb_55(_err, _defer));
    }
  }
  function $_mb_257(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _$42$defer_try$47$148 = _state$2;
          const _defer = _$42$defer_try$47$148._1;
          const _err = _$42$defer_try$47$148._0;
          _defer();
          return new $_mb_38(_err);
        }
        case 1: {
          const _State_1 = _state$2;
          const _defer$2 = _State_1._1;
          const _cont_param = _State_1._0;
          _defer$2();
          return new $_mb_39(_cont_param);
        }
        case 2: {
          const _$42$try$47$153 = _state$2;
          const _defer$3 = _$42$try$47$153._2;
          const reject = _$42$try$47$153._1;
          const _try_err = _$42$try$47$153._0;
          if (_try_err.$tag === 3) {
            _tmp$2 = new $_mb_64(_try_err, _defer$3);
            continue _L;
          } else {
            _tmp$2 = new $_mb_65(reject($_mb_124(_try_err)), _defer$3);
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
            _tmp$2 = new $_mb_65(reject$2($_mb_62()), _defer$4);
            continue _L;
          } else {
            const _Some = _cont_param$2;
            const _ret = _Some._0;
            _tmp$2 = new $_mb_65(resolve(_ret), _defer$4);
            continue _L;
          }
        }
      }
    }
  }
  function $_mb_258(f, abort_signal) {
    const promise = $_mb_63((resolve, reject) => {
      $_mb_249((_cont, _err_cont) => {
        const coro = $_mb_240();
        const abort_handler = () => {
          $_mb_244(coro);
        };
        if (abort_signal.$tag === 1) {
          const _Some = abort_signal;
          const _signal = _Some._0;
          $_mb_60(_signal, abort_handler);
        }
        const _defer = () => {
          if (abort_signal.$tag === 1) {
            const _Some = abort_signal;
            const _signal = _Some._0;
            $_mb_61(_signal, abort_handler);
            return;
          } else {
            return;
          }
        };
        if (abort_signal.$tag === 1) {
          const _Some = abort_signal;
          const _signal = _Some._0;
          if ($_mb_59(_signal)) {
            $_mb_244(coro);
          }
        }
        let _err;
        _L: {
          const _bind$3 = $_mb_253(f, (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$4 = $_mb_257(new $_mb_67(_cont_param, resolve, reject, _defer));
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
              const _bind$4 = $_mb_257(new $_mb_66(_cont_param, reject, _defer));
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
            return new $_mb_39(-1);
          } else {
            const _Some = _bind$4;
            const _payload = _Some;
            return $_mb_257(new $_mb_67(_payload, resolve, reject, _defer));
          }
        }
        return $_mb_257(new $_mb_66(_err, reject, _defer));
      }, "src/js_async/js_async.mbt:215:13-239:7@moonbitlang/async");
    });
    $_mb_254();
    return promise;
  }
  function $_mb_205(self, logger) {
    const _JsError = self;
    const _value = _JsError._0;
    logger.method_table.method_4(logger.self, { self: $_mb_68(_value), method_table: $_mb_112 });
  }
  function $_mb_259(self) {
    return self;
  }
  function $_mb_209(self, logger) {
    logger.method_table.method_0(logger.self, $_mb_69(self));
  }
  function $_mb_260(self, key) {
    return $_mb_71(self, key);
  }
  function $_mb_261(self, key) {
    return $_mb_71(self, key);
  }
  function $_mb_262(self, index) {
    return $_mb_71(self, index);
  }
  function $_mb_263(self, key, value) {
    $_mb_72(self, key, value);
  }
  function $_mb_264(self, args) {
    return $_mb_73(self, args);
  }
  function $_mb_265(self, args) {
    return $_mb_73(self, args);
  }
  function $_mb_266(self, args) {
    return $_mb_73(self, args);
  }
  function $_mb_267(self, args) {
    return $_mb_73(self, args);
  }
  function $_mb_268(self, key, args) {
    return $_mb_74(self, key, args);
  }
  function $_mb_269(self, key, args) {
    return $_mb_74(self, key, args);
  }
  function $_mb_270(self, args) {
    return $_mb_75(self, args);
  }
  function $_mb_271(op, map_ok) {
    const res = new $_mb_80(new $_mb_82($_mb_79()));
    $_mb_78(op, (v) => {
      res.val = new $_mb_82(v);
    }, (e) => {
      res.val = new $_mb_81(new $_mb_13(e));
    });
    const _bind$3 = res.val;
    if (_bind$3.$tag === 1) {
      const _Ok = _bind$3;
      const _v = _Ok._0;
      return new $_mb_84(map_ok(_v));
    } else {
      const _Err = _bind$3;
      const _e = _Err._0;
      return new $_mb_83(_e);
    }
  }
  function $_mb_272(op, map_ok$46$opt) {
    let map_ok;
    if (map_ok$46$opt === undefined) {
      map_ok = $_mb_259;
    } else {
      const _Some = map_ok$46$opt;
      map_ok = _Some;
    }
    return $_mb_271(op, map_ok);
  }
  function $_mb_273(self, key, value) {
    $_mb_72(self, key, value);
  }
  function $_mb_141() {
    return $_mb_77();
  }
  function $_mb_274(self) {
    const _Error_ = self;
    const _inner = _Error_._0;
    const cause = $_mb_91(_inner);
    return !$_mb_87(cause) ? new $_mb_47(cause) : $_mb_46;
  }
  function $_mb_206(self, logger) {
    logger.method_table.method_0(logger.self, "@js.Error: ");
    const _Error_ = self;
    const _inner = _Error_._0;
    $_mb_208(logger, _inner);
    const _bind$3 = $_mb_274(self);
    if (_bind$3.$tag === 1) {
      const _Some = _bind$3;
      const _cause_inner = _Some._0;
      logger.method_table.method_0(logger.self, "\n  caused by:\n");
      $_mb_208(logger, _cause_inner);
      return;
    } else {
      return;
    }
  }
  function $_mb_275(target, key) {
    return $_mb_261(target, key);
  }
  function $_mb_276(v) {
    return !$_mb_86(v) && !$_mb_87(v);
  }
  function $_mb_146(target, name, args) {
    return $_mb_268(target, name, args);
  }
  function $_mb_139(name) {
    return $_mb_275($_mb_135, name);
  }
  function $_mb_152() {
    return $_mb_139("undefined");
  }
  function $_mb_148(target, key) {
    return $_mb_276(target) ? $_mb_275(target, key) : $_mb_152();
  }
  function $_mb_157(name, args) {
    return $_mb_270($_mb_139(name), args);
  }
  function $_mb_277(op) {
    let _try_err;
    _L: {
      const _bind$3 = $_mb_272(op, undefined);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        return _ok._0;
      } else {
        const _err = _bind$3;
        _try_err = _err._0;
        break _L;
      }
    }
    return $_mb_152();
  }
  function $_mb_278(op) {
    return $_mb_272(op, undefined);
  }
  function $_mb_279(work) {
    return $_mb_258(work, $_mb_93);
  }
  function $_mb_280(op, _cont, _err_cont) {
    const _tmp$2 = $_mb_139("Promise");
    const _bind$3 = $_mb_278(op);
    let _tmp$3;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$3 = _ok._0;
    } else {
      return _bind$3;
    }
    const pending = $_mb_146(_tmp$2, "resolve", [_tmp$3]);
    return $_mb_256(pending, $_mb_96, _cont, _err_cont);
  }
  function $_mb_137(item) {
    return item;
  }
  function $_mb_173(item) {
    return item;
  }
  function $_mb_281(item) {
    return item;
  }
  function $_mb_282(item) {
    return item;
  }
  function $_mb_150(item) {
    return item;
  }
  function $_mb_145(fields) {
    const result = $_mb_76();
    const _bind$3 = fields.len;
    const _bind$4 = fields.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$3) {
        const _foreach_element = _bind$4[_];
        const _key = _foreach_element._0;
        const _value = _foreach_element._1;
        $_mb_273(result, _key, _value);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return result;
  }
  function $_mb_147(item) {
    return $_mb_267($_mb_139("Boolean"), [item]);
  }
  function $_mb_283(item) {
    return $_mb_265($_mb_139("String"), [item]);
  }
  function $_mb_284(item) {
    return $_mb_269($_mb_139("Array"), "isArray", [item]);
  }
  function $_mb_285(item, limit) {
    if (!$_mb_284(item)) {
      return new $_mb_16([], 0);
    }
    const n = $_mb_260(item, "length");
    const _p$2 = n < limit ? n : limit;
    if (_p$2 <= 0) {
      return new $_mb_16([], 0);
    } else {
      const _p$3 = $_mb_214(_p$2);
      let _tmp$2 = 0;
      while (true) {
        const _p$4 = _tmp$2;
        if (_p$4 < _p$2) {
          const _p$5 = $_mb_262(item, _p$4);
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
  function $_mb_286(item) {
    return $_mb_266($_mb_139("Number"), [item]);
  }
  function $_mb_151(left, right) {
    if ($_mb_88(left) && $_mb_88(right)) {
      return $_mb_286(left) === $_mb_286(right);
    }
    return $_mb_269($_mb_139("Object"), "is", [left, right]);
  }
  function $_mb_287(left, right) {
    return $_mb_89(left) || $_mb_89(right) ? $_mb_137(`${$_mb_283(left)}${$_mb_283(right)}`) : $_mb_282($_mb_286(left) + $_mb_286(right));
  }
  function $_mb_153(value) {
    return $_mb_285($_mb_146($_mb_139("Array"), "from", [value]), 2147483647);
  }
  function $_mb_159(items) {
    return $_mb_137(items);
  }
  function $_mb_172(items) {
    return $_mb_146($_mb_159(items), "flat", []);
  }
  function $_mb_288(items) {
    return $_mb_146($_mb_139("Object"), "assign", items);
  }
  function $_mb_289(source, key) {
    return $_mb_276(source) ? $_mb_261(source, $_mb_283(key)) : $_mb_152();
  }
  function $_mb_149(target, key, value) {
    $_mb_263(target, key, value);
    return value;
  }
  function $_mb_167(item, other) {
    return $_mb_147(item) ? item : other();
  }
  function $_mb_140(item, other) {
    return $_mb_276(item) ? item : other();
  }
  function $_mb_154(item, next) {
    return $_mb_147(item) ? next() : item;
  }
  function $_mb_144(item, other) {
    return $_mb_87(item) ? other() : item;
  }
  function $_mb_138(callable, args) {
    return $_mb_264(callable, args);
  }
  function $_mb_290(target, key, args) {
    return $_mb_276($_mb_148(target, key)) ? $_mb_146(target, key, args) : $_mb_152();
  }
  function $_mb_291(value) {
    return $_mb_89(value) ? "string" : $_mb_85(value) ? "boolean" : $_mb_88(value) ? "number" : $_mb_87(value) ? "undefined" : $_mb_90(value) ? "symbol" : !$_mb_86(value) && $_mb_276($_mb_148(value, "call")) ? "function" : "object";
  }
  function $_mb_292(promise, _cont, _err_cont) {
    return $_mb_280(() => promise, _cont, _err_cont);
  }
  function $_mb_293(value) {
    const normalized = $_mb_146($_mb_146($_mb_146($_mb_146($_mb_138($_mb_136, [value]), "normalize", [$_mb_137("NFKC")]), "toLowerCase", []), "replace", [$_mb_157("RegExp", [$_mb_137("[^\\p{L}\\p{N}]+"), $_mb_137("gu")]), $_mb_137("-")]), "replace", [$_mb_157("RegExp", [$_mb_137("^-+|-+$"), $_mb_137("g")]), $_mb_137("")]);
    return $_mb_167(normalized, () => $_mb_137("section"));
  }
  function $_mb_294(value) {
    return $_mb_146($_mb_157("RegExp", [$_mb_137("^[a-z0-9][a-z0-9-]{0,79}$"), $_mb_137("")]), "test", [$_mb_138($_mb_136, [value])]);
  }
  function $_mb_295(value) {
    return $_mb_154($_mb_154($_mb_146($_mb_157("RegExp", [$_mb_137("^\\.\\/images\\/[A-Za-z0-9][A-Za-z0-9._/-]*$"), $_mb_137("")]), "test", [$_mb_138($_mb_136, [value])]), () => $_mb_150(!$_mb_147($_mb_146($_mb_138($_mb_136, [value]), "includes", [$_mb_137("..")])))), () => $_mb_150(!$_mb_147($_mb_146($_mb_138($_mb_136, [value]), "includes", [$_mb_137("//")]))));
  }
  function $_mb_296(book) {
    if ($_mb_147($_mb_167($_mb_150(!$_mb_147(book)), () => $_mb_150(!$_mb_151($_mb_148(book, "contract_version"), $_mb_177))))) {
      $panic($_mb_283($_mb_137("Unsupported coursebook contract.")));
    }
    if ($_mb_147($_mb_167($_mb_150(!$_mb_147($_mb_148(book, "project"))), () => $_mb_150(!$_mb_147($_mb_146($_mb_138($_mb_136, [$_mb_148($_mb_148(book, "project"), "name")]), "trim", [])))))) {
      $panic($_mb_283($_mb_137("Project metadata is incomplete.")));
    }
    if ($_mb_147($_mb_167($_mb_150(!$_mb_147($_mb_148($_mb_138($_mb_158, [$_mb_148(book, "navigation")]), "length"))), () => $_mb_150(!$_mb_147($_mb_148($_mb_138($_mb_158, [$_mb_148(book, "pages")]), "length")))))) {
      $panic($_mb_283($_mb_137("The coursebook has no navigation or pages.")));
    }
    const page_ids = $_mb_157("Set", []);
    const _bind$3 = $_mb_153($_mb_148(book, "pages"));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const page = _bind$5[_];
        if ($_mb_147($_mb_167($_mb_150(!$_mb_147($_mb_294($_mb_148(page, "id")))), () => $_mb_146(page_ids, "has", [$_mb_148(page, "id")])))) {
          $panic($_mb_283($_mb_137("Page ids must be unique lowercase slugs.")));
        }
        if ($_mb_147($_mb_167($_mb_150(!$_mb_147($_mb_146($_mb_138($_mb_136, [$_mb_148(page, "title")]), "trim", []))), () => $_mb_150(!$_mb_147($_mb_138($_mb_158, [$_mb_148(page, "blocks")])))))) {
          $panic($_mb_283($_mb_137(`Page ${$_mb_283($_mb_148(page, "id"))} is incomplete.`)));
        }
        if ($_mb_147($_mb_154($_mb_150(!$_mb_151($_mb_148(page, "visibility"), $_mb_152())), () => $_mb_150(!$_mb_151($_mb_148(page, "visibility"), $_mb_137("advanced")))))) {
          $panic($_mb_283($_mb_137(`Page ${$_mb_283($_mb_148(page, "id"))} has an unsupported visibility.`)));
        }
        const _bind$6 = $_mb_153($_mb_148(page, "blocks"));
        const _bind$7 = _bind$6.len;
        const _bind$8 = _bind$6.buf;
        let _tmp$3 = 0;
        while (true) {
          const _$2 = _tmp$3;
          if (_$2 < _bind$7) {
            const block = _bind$8[_$2];
            if ($_mb_147($_mb_154($_mb_150(!$_mb_151($_mb_148(block, "visibility"), $_mb_152())), () => $_mb_150(!$_mb_151($_mb_148(block, "visibility"), $_mb_137("advanced")))))) {
              $panic($_mb_283($_mb_137(`Page ${$_mb_283($_mb_148(page, "id"))} has a block with unsupported visibility.`)));
            }
            if ($_mb_147($_mb_154($_mb_150($_mb_151($_mb_148(block, "kind"), $_mb_137("image"))), () => $_mb_167($_mb_150(!$_mb_147($_mb_295($_mb_148(block, "src")))), () => $_mb_150(!$_mb_147($_mb_146($_mb_138($_mb_136, [$_mb_148(block, "alt")]), "trim", []))))))) {
              $panic($_mb_283($_mb_137(`Page ${$_mb_283($_mb_148(page, "id"))} has an unsafe image.`)));
            }
            _tmp$3 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        $_mb_146(page_ids, "add", [$_mb_148(page, "id")]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const nav_ids = $_mb_159([]);
    const group_ids = $_mb_157("Set", []);
    const _bind$6 = $_mb_153($_mb_148(book, "navigation"));
    const _bind$7 = _bind$6.len;
    const _bind$8 = _bind$6.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$7) {
        const group = _bind$8[_];
        if ($_mb_147($_mb_167($_mb_150(!$_mb_147($_mb_294($_mb_148(group, "id")))), () => $_mb_146(group_ids, "has", [$_mb_148(group, "id")])))) {
          $panic($_mb_283($_mb_137("Navigation group ids must be unique lowercase slugs.")));
        }
        if ($_mb_147($_mb_154($_mb_150(!$_mb_151($_mb_148(group, "visibility"), $_mb_152())), () => $_mb_150(!$_mb_151($_mb_148(group, "visibility"), $_mb_137("advanced")))))) {
          $panic($_mb_283($_mb_137(`Navigation group ${$_mb_283($_mb_148(group, "id"))} has an unsupported visibility.`)));
        }
        $_mb_146(group_ids, "add", [$_mb_148(group, "id")]);
        const _bind$9 = $_mb_153($_mb_138($_mb_158, [$_mb_148(group, "page_ids")]));
        const _bind$10 = _bind$9.len;
        const _bind$11 = _bind$9.buf;
        let _tmp$4 = 0;
        while (true) {
          const _$2 = _tmp$4;
          if (_$2 < _bind$10) {
            const id = _bind$11[_$2];
            if ($_mb_147($_mb_150(!$_mb_147($_mb_146(page_ids, "has", [id]))))) {
              $panic($_mb_283($_mb_137(`Navigation references missing page ${$_mb_283(id)}.`)));
            }
            $_mb_146(nav_ids, "push", [id]);
            _tmp$4 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if ($_mb_147($_mb_167($_mb_150(!$_mb_151($_mb_148(nav_ids, "length"), $_mb_148(page_ids, "size"))), () => $_mb_150(!$_mb_151($_mb_148($_mb_157("Set", [nav_ids]), "size"), $_mb_148(page_ids, "size")))))) {
      $panic($_mb_283($_mb_137("Every page must appear exactly once in navigation.")));
    }
    return $_mb_152();
  }
  function $_mb_297(localization, book) {
    if ($_mb_147($_mb_150(!$_mb_147(localization)))) {
      return $_mb_152();
    }
    if ($_mb_147($_mb_167($_mb_150(!$_mb_151($_mb_148(localization, "contract_version"), $_mb_137("moonbook.repository-coursebook-locale.v1"))), () => $_mb_150(!$_mb_151($_mb_148(localization, "locale"), $_mb_137("zh-CN")))))) {
      $panic($_mb_283($_mb_137("Unsupported coursebook localization contract.")));
    }
    const page_by_id = $_mb_157("Map", [$_mb_146($_mb_148(book, "pages"), "map", [$_mb_137((page) => $_mb_159([$_mb_148(page, "id"), page]))])]);
    const localized_ids = $_mb_146($_mb_139("Object"), "keys", [$_mb_167($_mb_148(localization, "pages"), () => $_mb_145(new $_mb_0([], 0)))]);
    if ($_mb_147($_mb_150(!$_mb_151($_mb_148(localized_ids, "length"), $_mb_148($_mb_148(book, "pages"), "length"))))) {
      $panic($_mb_283($_mb_137("Localization must cover every coursebook page.")));
    }
    const _bind$3 = $_mb_153($_mb_146($_mb_139("Object"), "entries", [$_mb_167($_mb_148(localization, "pages"), () => $_mb_145(new $_mb_0([], 0)))]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const element_4253 = _bind$5[_];
        const id = $_mb_148(element_4253, "0");
        const overlay = $_mb_148(element_4253, "1");
        const page = $_mb_146(page_by_id, "get", [id]);
        if ($_mb_147($_mb_150(!$_mb_147(page)))) {
          $panic($_mb_283($_mb_137(`Localization references missing page ${$_mb_283(id)}.`)));
        }
        if ($_mb_147($_mb_154($_mb_148(overlay, "blocks"), () => $_mb_150(!$_mb_151($_mb_148($_mb_148(overlay, "blocks"), "length"), $_mb_148($_mb_148(page, "blocks"), "length")))))) {
          $panic($_mb_283($_mb_137(`Localization block count differs for page ${$_mb_283(id)}.`)));
        }
        let _tmp$3 = $_mb_281(0);
        while (true) {
          const index = _tmp$3;
          if ($_mb_147($_mb_150($_mb_286(index) < $_mb_286($_mb_148($_mb_167($_mb_148(overlay, "blocks"), () => $_mb_159([])), "length"))))) {
            if ($_mb_147($_mb_154($_mb_148($_mb_289($_mb_148(overlay, "blocks"), index), "kind"), () => $_mb_150(!$_mb_151($_mb_148($_mb_289($_mb_148(overlay, "blocks"), index), "kind"), $_mb_148($_mb_289($_mb_148(page, "blocks"), index), "kind")))))) {
              $panic($_mb_283($_mb_137(`Localization block kind differs for page ${$_mb_283(id)}.`)));
            }
            if ($_mb_147($_mb_146($_mb_148($_mb_148($_mb_139("Object"), "prototype"), "hasOwnProperty"), "call", [$_mb_167($_mb_289($_mb_148(overlay, "blocks"), index), () => $_mb_145(new $_mb_0([], 0))), $_mb_137("code")]))) {
              $panic($_mb_283($_mb_137(`Localization may not replace code on page ${$_mb_283(id)}.`)));
            }
            _tmp$3 = $_mb_282($_mb_286(index) + 1);
            continue;
          } else {
            break;
          }
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return $_mb_152();
  }
  function $_mb_298() {
    const selected = $_mb_277(() => $_mb_146($_mb_139("localStorage"), "getItem", [$_mb_175]));
    return $_mb_151(selected, $_mb_137("zh-CN")) ? $_mb_137("zh-CN") : $_mb_137("en");
  }
  function $_mb_299(locale) {
    $_mb_277(() => $_mb_146($_mb_139("localStorage"), "setItem", [$_mb_175, locale]));
    return $_mb_152();
  }
  function $_mb_300(key, fallback) {
    return $_mb_147($_mb_150($_mb_151($_mb_148($_mb_156, "locale"), $_mb_137("zh-CN")))) ? $_mb_138($_mb_136, [$_mb_140($_mb_289($_mb_148($_mb_148($_mb_156, "localization"), "ui"), key), () => fallback)]) : fallback;
  }
  function $_mb_301(base, overlay) {
    if ($_mb_147($_mb_167($_mb_150($_mb_151(overlay, $_mb_152())), () => $_mb_150($_mb_151(overlay, $_mb_142))))) {
      return base;
    }
    if ($_mb_147($_mb_154($_mb_146($_mb_139("Array"), "isArray", [base]), () => $_mb_146($_mb_139("Array"), "isArray", [overlay])))) {
      return $_mb_146(base, "map", [$_mb_137((item, index) => $_mb_301(item, $_mb_289(overlay, index)))]);
    }
    if ($_mb_147($_mb_154($_mb_154($_mb_154($_mb_154(base, () => $_mb_150($_mb_151($_mb_137($_mb_291(base)), $_mb_137("object")))), () => $_mb_150(!$_mb_147($_mb_146($_mb_139("Array"), "isArray", [base])))), () => $_mb_150($_mb_151($_mb_137($_mb_291(overlay)), $_mb_137("object")))), () => $_mb_150(!$_mb_147($_mb_146($_mb_139("Array"), "isArray", [overlay])))))) {
      const result = $_mb_288([$_mb_145(new $_mb_0([], 0)), base, $_mb_145(new $_mb_0([], 0))]);
      const _bind$3 = $_mb_153($_mb_146($_mb_139("Object"), "entries", [overlay]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const element_5833 = _bind$5[_];
          const key = $_mb_148(element_5833, "0");
          const value = $_mb_148(element_5833, "1");
          $_mb_149(result, $_mb_283(key), $_mb_301($_mb_289(base, key), value));
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return result;
    }
    return overlay;
  }
  function $_mb_302(page_or_id) {
    const page = $_mb_147($_mb_150($_mb_151($_mb_137($_mb_291(page_or_id)), $_mb_137("string")))) ? $_mb_146($_mb_148($_mb_156, "pageById"), "get", [page_or_id]) : page_or_id;
    if ($_mb_147($_mb_167($_mb_150(!$_mb_147(page)), () => $_mb_150(!$_mb_151($_mb_148($_mb_156, "locale"), $_mb_137("zh-CN")))))) {
      return page;
    }
    return $_mb_301(page, $_mb_289($_mb_148($_mb_148($_mb_156, "localization"), "pages"), $_mb_148(page, "id")));
  }
  function $_mb_303(group) {
    if ($_mb_147($_mb_150(!$_mb_151($_mb_148($_mb_156, "locale"), $_mb_137("zh-CN"))))) {
      return $_mb_167($_mb_148(group, "label"), () => $_mb_137("Coursebook"));
    }
    return $_mb_138($_mb_136, [$_mb_167($_mb_167($_mb_289($_mb_148($_mb_148($_mb_156, "localization"), "navigation"), $_mb_148(group, "id")), () => $_mb_148(group, "label")), () => $_mb_137("Coursebook"))]);
  }
  function $_mb_304(_state) {
    const _State_0 = _state;
    const required = _State_0._2;
    const path = _State_0._1;
    const _cont_param = _State_0._0;
    if ($_mb_147($_mb_150(!$_mb_147($_mb_148(_cont_param, "ok"))))) {
      if ($_mb_147($_mb_154($_mb_150(!$_mb_147(required)), () => $_mb_150($_mb_151($_mb_148(_cont_param, "status"), $_mb_281(404)))))) {
        return new $_mb_54(new $_mb_47($_mb_142));
      }
      const _bind$3 = $_mb_283($_mb_137(`Unable to load ${$_mb_283(path)}.`));
      const _bind$4 = _M0FPB4failGuE(new $_mb_6(_bind$3, 0, _bind$3.length), "browser/reader/main.mbt:634:9-634:64@vectie/moonbook-rabbita");
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
    }
    return new $_mb_54(new $_mb_47($_mb_146(_cont_param, "json", [])));
  }
  function $_mb_305(path, required) {
    return $_mb_173($_mb_279((_cont, _err_cont) => {
      const _bind$3 = $_mb_292($_mb_138($_mb_139("fetch"), [path, $_mb_145(new $_mb_0([{ _0: "headers", _1: $_mb_145(new $_mb_0([{ _0: "Accept", _1: $_mb_137("application/json") }], 1)) }, { _0: "cache", _1: $_mb_137("no-store") }], 2))]), (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = $_mb_304(new $_mb_98(_cont_param, path, required));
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
        return $_mb_304(new $_mb_98(_payload, path, required));
      } else {
        return new $_mb_54($_mb_46);
      }
    }));
  }
  function $_mb_306(_state) {
    const _State_0 = _state;
    const _cont_param = _State_0._0;
    const book = $_mb_148(_cont_param, "0");
    const evidence = $_mb_148(_cont_param, "1");
    const localization = $_mb_148(_cont_param, "2");
    const _bind$3 = $_mb_278(() => $_mb_296(book));
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = $_mb_278(() => $_mb_297(localization, book));
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    if ($_mb_147($_mb_154(evidence, () => $_mb_150(!$_mb_151($_mb_148(evidence, "contract_version"), $_mb_176))))) {
      const _bind$5 = $_mb_283($_mb_137("Unsupported coursebook evidence contract."));
      const _bind$6 = _M0FPB4failGuE(new $_mb_6(_bind$5, 0, _bind$5.length), "browser/reader/main.mbt:669:9-669:69@vectie/moonbook-rabbita");
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
    }
    $_mb_149($_mb_156, "book", book);
    $_mb_149($_mb_156, "evidence", evidence);
    $_mb_149($_mb_156, "localization", localization);
    $_mb_149($_mb_156, "locale", $_mb_147($_mb_154(localization, () => $_mb_150($_mb_151($_mb_298(), $_mb_137("zh-CN"))))) ? $_mb_137("zh-CN") : $_mb_137("en"));
    $_mb_149($_mb_156, "pageById", $_mb_157("Map", [$_mb_146($_mb_148(book, "pages"), "map", [$_mb_137((page) => $_mb_159([$_mb_148(page, "id"), page]))])]));
    $_mb_149($_mb_156, "groupById", $_mb_157("Map", [$_mb_146($_mb_148(book, "navigation"), "map", [$_mb_137((group) => $_mb_159([$_mb_148(group, "id"), group]))])]));
    $_mb_149($_mb_156, "sourceById", $_mb_157("Map", [$_mb_146($_mb_138($_mb_158, [$_mb_148(evidence, "sources")]), "map", [$_mb_137((source) => $_mb_159([$_mb_148(source, "id"), source]))])]));
    return new $_mb_54(new $_mb_47($_mb_152()));
  }
  function $_mb_307() {
    return $_mb_173($_mb_279((_cont, _err_cont) => {
      const _bind$3 = $_mb_292($_mb_146($_mb_139("Promise"), "all", [$_mb_159([$_mb_305($_mb_137("./coursebook.json"), $_mb_150(true)), $_mb_305($_mb_137("./coursebook-evidence.json"), $_mb_150(false)), $_mb_305($_mb_137("./coursebook.zh-CN.json"), $_mb_150(false))])]), (_cont_param) => {
        let _err;
        _L: {
          const _bind$4 = $_mb_306(new $_mb_99(_cont_param));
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
        return $_mb_306(new $_mb_99(_payload));
      } else {
        return new $_mb_54($_mb_46);
      }
    }));
  }
  function $_mb_308(page_id, arg_1) {
    const section_id = $_mb_144(arg_1, () => $_mb_137(""));
    const url = $_mb_157("URL", [$_mb_148($_mb_148($_mb_139("window"), "location"), "href")]);
    $_mb_146($_mb_148(url, "searchParams"), "set", [$_mb_137("page"), page_id]);
    if ($_mb_147($_mb_148($_mb_156, "advancedVisible"))) {
      $_mb_146($_mb_148(url, "searchParams"), "set", [$_mb_137("view"), $_mb_137("advanced")]);
    } else {
      $_mb_146($_mb_148(url, "searchParams"), "delete", [$_mb_137("view")]);
    }
    $_mb_149(url, "hash", $_mb_147(section_id) ? $_mb_137(`#${$_mb_283($_mb_138($_mb_139("encodeURIComponent"), [section_id]))}`) : $_mb_137(""));
    return $_mb_137(`${$_mb_283($_mb_148(url, "pathname"))}${$_mb_283($_mb_148(url, "search"))}${$_mb_283($_mb_148(url, "hash"))}`);
  }
  function $_mb_309() {
    const url = $_mb_157("URL", [$_mb_148($_mb_148($_mb_139("window"), "location"), "href")]);
    const candidate = $_mb_146($_mb_148(url, "searchParams"), "get", [$_mb_137("page")]);
    const page = $_mb_146($_mb_148($_mb_156, "pageById"), "get", [candidate]);
    $_mb_149($_mb_156, "advancedVisible", $_mb_167($_mb_150($_mb_151($_mb_146($_mb_148(url, "searchParams"), "get", [$_mb_137("view")]), $_mb_137("advanced"))), () => $_mb_150($_mb_151($_mb_148(page, "visibility"), $_mb_137("advanced")))));
    return $_mb_147(page) ? $_mb_148(page, "id") : $_mb_167($_mb_148($_mb_289($_mb_138($_mb_174, []), $_mb_281(0)), "id"), () => $_mb_148($_mb_289($_mb_148($_mb_148($_mb_156, "book"), "pages"), $_mb_281(0)), "id"));
  }
  function $_mb_310(page) {
    return $_mb_167($_mb_146($_mb_148($_mb_156, "groupById"), "get", [$_mb_148(page, "group_id")]), () => $_mb_146($_mb_148($_mb_148($_mb_156, "book"), "navigation"), "find", [$_mb_137((group) => $_mb_146($_mb_138($_mb_158, [$_mb_148(group, "page_ids")]), "includes", [$_mb_148(page, "id")]))]));
  }
  function $_mb_311() {
    $_mb_146($_mb_148($_mb_148($_mb_139("document"), "body"), "classList"), "remove", [$_mb_137("nav-open")]);
    $_mb_146($_mb_138($_mb_164, [$_mb_137("[data-toggle-nav]")]), "setAttribute", [$_mb_137("aria-expanded"), $_mb_137("false")]);
    if ($_mb_147($_mb_148($_mb_138($_mb_164, [$_mb_137("[data-pet-panel]")]), "hidden"))) {
      $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-scrim]")]), "hidden", $_mb_150(true));
    }
    return $_mb_152();
  }
  function $_mb_312(parent, items) {
    const list = $_mb_138($_mb_143, [$_mb_137("ul")]);
    const _bind$3 = $_mb_153($_mb_138($_mb_158, [items]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const item = _bind$5[_];
        $_mb_146(list, "append", [$_mb_138($_mb_143, [$_mb_137("li"), $_mb_145(new $_mb_0([{ _0: "text", _1: item }], 1))])]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    $_mb_146(parent, "append", [list]);
    return $_mb_152();
  }
  function $_mb_313(message) {
    const toast = $_mb_138($_mb_164, [$_mb_137("[data-toast]")]);
    $_mb_149(toast, "textContent", message);
    $_mb_149(toast, "hidden", $_mb_150(false));
    $_mb_146($_mb_139("window"), "clearTimeout", [$_mb_148($_mb_137($_mb_313), "timer")]);
    $_mb_149($_mb_137($_mb_313), "timer", $_mb_146($_mb_139("window"), "setTimeout", [$_mb_137(() => {
      $_mb_149(toast, "hidden", $_mb_150(true));
      return $_mb_152();
    }), $_mb_281(1800)]));
    return $_mb_152();
  }
  function $_mb_314() {
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-pet-panel]")]), "hidden", $_mb_150(true));
    $_mb_146($_mb_138($_mb_164, [$_mb_137("[data-open-pet]")]), "setAttribute", [$_mb_137("aria-expanded"), $_mb_137("false")]);
    if ($_mb_147($_mb_150(!$_mb_147($_mb_146($_mb_148($_mb_148($_mb_139("document"), "body"), "classList"), "contains", [$_mb_137("nav-open")]))))) {
      $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-scrim]")]), "hidden", $_mb_150(true));
    }
    return $_mb_152();
  }
  function $_mb_315() {
    const key = $_mb_137("moonbook.coursebook.pet.session.v1");
    let _try_err;
    _L: {
      const _bind$3 = $_mb_278(() => {
        const current = $_mb_146($_mb_139("sessionStorage"), "getItem", [key]);
        if ($_mb_147($_mb_146($_mb_157("RegExp", [$_mb_137("^[A-Za-z0-9_-]{1,80}$"), $_mb_137("")]), "test", [$_mb_167(current, () => $_mb_137(""))]))) {
          return current;
        }
        const generated = $_mb_146($_mb_137(`browser-${$_mb_283($_mb_146($_mb_146($_mb_139("crypto"), "randomUUID", []), "replaceAll", [$_mb_137("-"), $_mb_137("")]))}`), "slice", [$_mb_281(0), $_mb_281(80)]);
        $_mb_146($_mb_139("sessionStorage"), "setItem", [key, generated]);
        return generated;
      });
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        return _ok._0;
      } else {
        const _err = _bind$3;
        _try_err = _err._0;
        break _L;
      }
    }
    return $_mb_137("browser");
  }
  function $_mb_316() {
    return $_mb_146($_mb_138($_mb_168, []), "flatMap", [$_mb_137((group) => $_mb_146($_mb_138($_mb_158, [$_mb_148(group, "page_ids")]), "filter", [$_mb_137((id) => $_mb_138($_mb_166, [$_mb_146($_mb_148($_mb_156, "pageById"), "get", [id])]))]))]);
  }
  function $_mb_317(page) {
    const container = $_mb_138($_mb_164, [$_mb_137("[data-source-list]")]);
    $_mb_138($_mb_169, [container]);
    const list = $_mb_138($_mb_143, [$_mb_137("ul"), $_mb_145(new $_mb_0([{ _0: "className", _1: $_mb_137("source-list") }], 1))]);
    const _bind$3 = $_mb_153($_mb_138($_mb_158, [$_mb_148(page, "source_ids")]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const source_id = _bind$5[_];
        const source = $_mb_146($_mb_148($_mb_156, "sourceById"), "get", [source_id]);
        const label = $_mb_147(source) ? $_mb_137(`${$_mb_283($_mb_148(source, "id"))} · ${$_mb_283($_mb_167($_mb_167($_mb_148(source, "path"), () => $_mb_148(source, "kind")), () => $_mb_137("source")))}`) : $_mb_137(`${$_mb_283(source_id)} · evidence record unavailable`);
        $_mb_146(list, "append", [$_mb_138($_mb_143, [$_mb_137("li"), $_mb_145(new $_mb_0([{ _0: "text", _1: label }], 1))])]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if ($_mb_147($_mb_150(!$_mb_147($_mb_148(list, "childElementCount"))))) {
      $_mb_146(list, "append", [$_mb_138($_mb_143, [$_mb_137("li"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_300($_mb_137("no_sources"), $_mb_137("No source references were published for this page.")) }], 1))])]);
    }
    const repo = $_mb_148($_mb_148($_mb_156, "evidence"), "repository");
    if ($_mb_147(repo)) {
      $_mb_146(list, "append", [$_mb_138($_mb_143, [$_mb_137("li"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_146($_mb_146($_mb_146($_mb_300($_mb_137("inspected_repository"), $_mb_137(`Inspected ${$_mb_283($_mb_167($_mb_148(repo, "revision"), () => $_mb_137("unknown revision")))} · working tree ${$_mb_283($_mb_167($_mb_148(repo, "working_tree"), () => $_mb_137("unknown")))} · ${$_mb_283($_mb_167($_mb_148(repo, "inspected_at"), () => $_mb_137("time unavailable")))}`)), "replace", [$_mb_137("{revision}"), $_mb_167($_mb_148(repo, "revision"), () => $_mb_137("unknown revision"))]), "replace", [$_mb_137("{working_tree}"), $_mb_167($_mb_148(repo, "working_tree"), () => $_mb_137("unknown"))]), "replace", [$_mb_137("{time}"), $_mb_167($_mb_148(repo, "inspected_at"), () => $_mb_137("time unavailable"))]) }], 1))])]);
    }
    $_mb_146(container, "append", [list]);
    return $_mb_152();
  }
  function $_mb_318(headings) {
    const toc = $_mb_138($_mb_164, [$_mb_137("[data-toc]")]);
    $_mb_138($_mb_169, [toc]);
    const _bind$3 = $_mb_153(headings);
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const heading = _bind$5[_];
        const link = $_mb_138($_mb_143, [$_mb_137("a"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_148(heading, "textContent") }, { _0: "attrs", _1: $_mb_145(new $_mb_0([{ _0: "href", _1: $_mb_137(`#${$_mb_283($_mb_138($_mb_139("encodeURIComponent"), [$_mb_148(heading, "id")]))}`) }, { _0: "data-level", _1: $_mb_147($_mb_150($_mb_151($_mb_148(heading, "tagName"), $_mb_137("H3")))) ? $_mb_137("3") : $_mb_137("2") }], 2)) }], 2))]);
        $_mb_146(link, "addEventListener", [$_mb_137("click"), $_mb_137((event) => {
          $_mb_146(event, "preventDefault", []);
          $_mb_146($_mb_139("history"), "replaceState", [$_mb_145(new $_mb_0([{ _0: "page", _1: $_mb_148($_mb_148($_mb_156, "page"), "id") }], 1)), $_mb_137(""), $_mb_308($_mb_148($_mb_148($_mb_156, "page"), "id"), $_mb_148(heading, "id"))]);
          $_mb_146(heading, "scrollIntoView", [$_mb_145(new $_mb_0([{ _0: "behavior", _1: $_mb_147($_mb_148($_mb_138($_mb_139("matchMedia"), [$_mb_137("(prefers-reduced-motion: reduce)")]), "matches")) ? $_mb_137("auto") : $_mb_137("smooth") }], 1))]);
          return $_mb_152();
        })]);
        $_mb_146(toc, "append", [link]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return $_mb_152();
  }
  function $_mb_319(page_id, label, arg_2) {
    const class_name = $_mb_144(arg_2, () => $_mb_137(""));
    const link = $_mb_138($_mb_143, [$_mb_137("a"), $_mb_145(new $_mb_0([{ _0: "className", _1: class_name }, { _0: "text", _1: label }, { _0: "attrs", _1: $_mb_145(new $_mb_0([{ _0: "href", _1: $_mb_308(page_id, $_mb_152()) }], 1)) }], 3))]);
    $_mb_146(link, "addEventListener", [$_mb_137("click"), $_mb_137((event) => {
      if ($_mb_147($_mb_167($_mb_167($_mb_167($_mb_167($_mb_150(!$_mb_151($_mb_148(event, "button"), $_mb_281(0))), () => $_mb_148(event, "metaKey")), () => $_mb_148(event, "ctrlKey")), () => $_mb_148(event, "shiftKey")), () => $_mb_148(event, "altKey")))) {
        return $_mb_152();
      }
      $_mb_146(event, "preventDefault", []);
      $_mb_320(page_id, $_mb_152());
      return $_mb_152();
    })]);
    return link;
  }
  function $_mb_320(page_id, arg_1) {
    const options = $_mb_144(arg_1, () => $_mb_145(new $_mb_0([], 0)));
    if ($_mb_147($_mb_150(!$_mb_147($_mb_146($_mb_148($_mb_156, "pageById"), "has", [page_id]))))) {
      return $_mb_152();
    }
    if ($_mb_147($_mb_138($_mb_155, [$_mb_146($_mb_148($_mb_156, "pageById"), "get", [page_id])]))) {
      $_mb_149($_mb_156, "advancedVisible", $_mb_150(true));
    }
    if ($_mb_147($_mb_148(options, "replace"))) {
      $_mb_146($_mb_139("history"), "replaceState", [$_mb_145(new $_mb_0([{ _0: "page", _1: page_id }], 1)), $_mb_137(""), $_mb_308(page_id, $_mb_167($_mb_148(options, "sectionId"), () => $_mb_137("")))]);
    } else {
      $_mb_146($_mb_139("history"), "pushState", [$_mb_145(new $_mb_0([{ _0: "page", _1: page_id }], 1)), $_mb_137(""), $_mb_308(page_id, $_mb_167($_mb_148(options, "sectionId"), () => $_mb_137("")))]);
    }
    $_mb_321(page_id, $_mb_150(true));
    if ($_mb_147($_mb_148(options, "sectionId"))) {
      $_mb_146($_mb_139("window"), "requestAnimationFrame", [$_mb_137(() => $_mb_290($_mb_146($_mb_139("document"), "getElementById", [$_mb_148(options, "sectionId")]), "scrollIntoView", []))]);
    }
    return $_mb_152();
  }
  function $_mb_321(page_id, arg_1) {
    const focus_main = $_mb_144(arg_1, () => $_mb_150(false));
    const requested = $_mb_146($_mb_148($_mb_156, "pageById"), "get", [page_id]);
    if ($_mb_147($_mb_138($_mb_155, [requested]))) {
      $_mb_149($_mb_156, "advancedVisible", $_mb_150(true));
    }
    const page = $_mb_302($_mb_147($_mb_138($_mb_166, [requested])) ? requested : $_mb_167($_mb_289($_mb_138($_mb_174, []), $_mb_281(0)), () => $_mb_289($_mb_148($_mb_148($_mb_156, "book"), "pages"), $_mb_281(0))));
    $_mb_149($_mb_156, "page", page);
    const group = $_mb_310(page);
    $_mb_322();
    $_mb_149($_mb_139("document"), "title", $_mb_137(`${$_mb_283($_mb_148(page, "title"))} · ${$_mb_283($_mb_148($_mb_148($_mb_148($_mb_156, "book"), "project"), "name"))}`));
    const status = $_mb_138($_mb_164, [$_mb_137("[data-page-status]")]);
    $_mb_149(status, "hidden", $_mb_150(!$_mb_147($_mb_148($_mb_156, "advancedVisible"))));
    $_mb_149(status, "textContent", $_mb_300($_mb_137(`status_${$_mb_283($_mb_138($_mb_136, [$_mb_167($_mb_148(page, "status"), () => $_mb_137("documented"))]))}`), $_mb_138($_mb_136, [$_mb_167($_mb_148(page, "status"), () => $_mb_137("documented"))])));
    $_mb_149($_mb_148(status, "dataset"), "status", $_mb_138($_mb_136, [$_mb_167($_mb_148(page, "status"), () => $_mb_137("documented"))]));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-page-effort]")]), "textContent", $_mb_147($_mb_150($_mb_286($_mb_138($_mb_139("Number"), [$_mb_148(page, "estimated_minutes")])) > $_mb_286($_mb_281(0)))) ? $_mb_137(`${$_mb_283($_mb_138($_mb_139("Number"), [$_mb_148(page, "estimated_minutes")]))} ${$_mb_283($_mb_300($_mb_137("minutes"), $_mb_137("min")))}`) : $_mb_137(""));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-page-title]")]), "textContent", $_mb_148(page, "title"));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-page-summary]")]), "textContent", $_mb_148(page, "summary"));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-page-audience]")]), "textContent", $_mb_147($_mb_148(page, "audience")) ? $_mb_146($_mb_300($_mb_137("for_audience"), $_mb_137(`For ${$_mb_283($_mb_148(page, "audience"))}`)), "replace", [$_mb_137("{audience}"), $_mb_148(page, "audience")]) : $_mb_137(""));
    const breadcrumbs = $_mb_138($_mb_164, [$_mb_137("[data-breadcrumbs]")]);
    $_mb_146(breadcrumbs, "setAttribute", [$_mb_137("aria-label"), $_mb_300($_mb_137("breadcrumb"), $_mb_137("Breadcrumb"))]);
    $_mb_138($_mb_169, [breadcrumbs]);
    $_mb_146(breadcrumbs, "append", [$_mb_319($_mb_148($_mb_289($_mb_148($_mb_148($_mb_156, "book"), "pages"), $_mb_281(0)), "id"), $_mb_148($_mb_148($_mb_148($_mb_156, "book"), "project"), "name"), $_mb_152())]);
    $_mb_146(breadcrumbs, "append", [$_mb_138($_mb_143, [$_mb_137("span"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_137("›") }], 1))]), $_mb_138($_mb_143, [$_mb_137("span"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_303(group) }], 1))])]);
    const body = $_mb_138($_mb_164, [$_mb_137("[data-page-body]")]);
    $_mb_138($_mb_169, [body]);
    const used_heading_ids = $_mb_157("Set", []);
    const _bind$3 = $_mb_153($_mb_146($_mb_138($_mb_158, [$_mb_148(page, "blocks")]), "filter", [$_mb_170]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const block = _bind$5[_];
        const rendered = $_mb_323(block, used_heading_ids);
        if ($_mb_147(rendered)) {
          $_mb_146(body, "append", [rendered]);
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const headings = $_mb_138($_mb_171, [$_mb_137("h2[id], h3[id]"), body]);
    $_mb_318(headings);
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-source-disclosure]")]), "hidden", $_mb_150(!$_mb_147($_mb_148($_mb_156, "advancedVisible"))));
    if ($_mb_147($_mb_148($_mb_156, "advancedVisible"))) {
      $_mb_317(page);
    }
    $_mb_324(page);
    $_mb_146($_mb_138($_mb_171, [$_mb_137("[data-page-id]")]), "forEach", [$_mb_137((link) => $_mb_146(link, "setAttribute", [$_mb_137("aria-current"), $_mb_147($_mb_150($_mb_151($_mb_148($_mb_148(link, "dataset"), "pageId"), $_mb_148(page, "id")))) ? $_mb_137("page") : $_mb_137("false")]))]);
    $_mb_146($_mb_138($_mb_171, [$_mb_137("[data-group-id]")]), "forEach", [$_mb_137((link) => $_mb_146(link, "setAttribute", [$_mb_137("aria-current"), $_mb_147($_mb_150($_mb_151($_mb_148($_mb_148(link, "dataset"), "groupId"), $_mb_148(group, "id")))) ? $_mb_137("true") : $_mb_137("false")]))]);
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-loading]")]), "hidden", $_mb_150(true));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-error]")]), "hidden", $_mb_150(true));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-article]")]), "hidden", $_mb_150(false));
    $_mb_311();
    if ($_mb_147(focus_main)) {
      $_mb_146($_mb_138($_mb_164, [$_mb_137("#coursebook-main")]), "focus", [$_mb_145(new $_mb_0([{ _0: "preventScroll", _1: $_mb_150(true) }], 1))]);
    }
    const section = $_mb_138($_mb_139("decodeURIComponent"), [$_mb_146($_mb_148($_mb_148($_mb_139("window"), "location"), "hash"), "replace", [$_mb_157("RegExp", [$_mb_137("^#"), $_mb_137("")]), $_mb_137("")])]);
    if ($_mb_147(section)) {
      $_mb_146($_mb_139("window"), "requestAnimationFrame", [$_mb_137(() => $_mb_290($_mb_146($_mb_139("document"), "getElementById", [section]), "scrollIntoView", []))]);
    } else {
      $_mb_146($_mb_139("window"), "scrollTo", [$_mb_145(new $_mb_0([{ _0: "top", _1: $_mb_281(0) }, { _0: "behavior", _1: $_mb_137("auto") }], 2))]);
    }
    return $_mb_152();
  }
  function $_mb_325(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          return new $_mb_54(new $_mb_47($_mb_152()));
        }
        case 1: {
          const _$42$try$47$346 = _state$2;
          const _try_err = _$42$try$47$346._0;
          if (_try_err.$tag === 3) {
            return new $_mb_53(_try_err);
          } else {
            $_mb_313($_mb_300($_mb_137("copy_unavailable"), $_mb_137("Copy is unavailable in this browser")));
            _tmp$2 = new $_mb_100(undefined);
            continue _L;
          }
        }
        default: {
          const _State_2 = _state$2;
          const copy = _State_2._1;
          $_mb_149(copy, "textContent", $_mb_300($_mb_137("copied"), $_mb_137("Copied")));
          $_mb_313($_mb_300($_mb_137("copied_to_clipboard"), $_mb_137("Copied to clipboard")));
          $_mb_146($_mb_139("window"), "setTimeout", [$_mb_137(() => {
            $_mb_149(copy, "textContent", $_mb_300($_mb_137("copy"), $_mb_137("Copy")));
            return $_mb_152();
          }), $_mb_281(1400)]);
          _tmp$2 = new $_mb_100(undefined);
          continue _L;
        }
      }
    }
  }
  function $_mb_323(block, used_heading_ids) {
    const kind = $_mb_138($_mb_136, [$_mb_148(block, "kind")]);
    if ($_mb_147($_mb_150($_mb_151(kind, $_mb_137("heading"))))) {
      const level = $_mb_147($_mb_150($_mb_151($_mb_138($_mb_139("Number"), [$_mb_148(block, "level")]), $_mb_281(3)))) ? $_mb_281(3) : $_mb_281(2);
      const node = $_mb_138($_mb_143, [$_mb_137(`h${$_mb_283(level)}`), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_148(block, "text") }], 1))]);
      let id = $_mb_147($_mb_294($_mb_148(block, "id"))) ? $_mb_148(block, "id") : $_mb_293($_mb_148(block, "text"));
      let suffix = $_mb_281(2);
      const base = id;
      while (true) {
        if ($_mb_147($_mb_146(used_heading_ids, "has", [id]))) {
          const _tmp$2 = $_mb_283(base);
          const prior = suffix;
          suffix = $_mb_287(suffix, $_mb_281(1));
          suffix;
          id = $_mb_137(`${_tmp$2}-${$_mb_283(prior)}`);
          id;
          continue;
        } else {
          break;
        }
      }
      $_mb_146(used_heading_ids, "add", [id]);
      $_mb_149(node, "id", id);
      return node;
    }
    if ($_mb_147($_mb_150($_mb_151(kind, $_mb_137("paragraph"))))) {
      return $_mb_138($_mb_143, [$_mb_137("p"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_148(block, "text") }], 1))]);
    }
    if ($_mb_147($_mb_150($_mb_151(kind, $_mb_137("image"))))) {
      if ($_mb_147($_mb_150(!$_mb_147($_mb_295($_mb_148(block, "src")))))) {
        return $_mb_142;
      }
      const figure = $_mb_138($_mb_143, [$_mb_137("figure"), $_mb_145(new $_mb_0([{ _0: "className", _1: $_mb_137("coursebook-image") }], 1))]);
      $_mb_146(figure, "append", [$_mb_138($_mb_143, [$_mb_137("img"), $_mb_145(new $_mb_0([{ _0: "attrs", _1: $_mb_145(new $_mb_0([{ _0: "src", _1: $_mb_148(block, "src") }, { _0: "alt", _1: $_mb_167($_mb_148(block, "alt"), () => $_mb_137("")) }, { _0: "loading", _1: $_mb_137("lazy") }, { _0: "decoding", _1: $_mb_137("async") }], 4)) }], 1))])]);
      if ($_mb_147($_mb_148(block, "caption"))) {
        $_mb_146(figure, "append", [$_mb_138($_mb_143, [$_mb_137("figcaption"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_148(block, "caption") }], 1))])]);
      }
      return figure;
    }
    if ($_mb_147($_mb_150($_mb_151(kind, $_mb_137("bullets"))))) {
      const list = $_mb_138($_mb_143, [$_mb_137("ul")]);
      const _bind$3 = $_mb_153($_mb_138($_mb_158, [$_mb_148(block, "items")]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const item = _bind$5[_];
          $_mb_146(list, "append", [$_mb_138($_mb_143, [$_mb_137("li"), $_mb_145(new $_mb_0([{ _0: "text", _1: item }], 1))])]);
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return list;
    }
    if ($_mb_147($_mb_150($_mb_151(kind, $_mb_137("steps"))))) {
      const list = $_mb_138($_mb_143, [$_mb_137("ol"), $_mb_145(new $_mb_0([{ _0: "className", _1: $_mb_137("step-list") }], 1))]);
      const _bind$3 = $_mb_153($_mb_138($_mb_158, [$_mb_148(block, "items")]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const item = _bind$5[_];
          const body = $_mb_138($_mb_143, [$_mb_137("div")]);
          $_mb_146(body, "append", [$_mb_138($_mb_143, [$_mb_137("strong"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_148(item, "title") }], 1))]), $_mb_138($_mb_143, [$_mb_137("p"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_148(item, "text") }], 1))])]);
          const row = $_mb_138($_mb_143, [$_mb_137("li")]);
          $_mb_146(row, "append", [body]);
          $_mb_146(list, "append", [row]);
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return list;
    }
    if ($_mb_147($_mb_150($_mb_151(kind, $_mb_137("callout"))))) {
      const node = $_mb_138($_mb_143, [$_mb_137("aside"), $_mb_145(new $_mb_0([{ _0: "className", _1: $_mb_137("callout") }, { _0: "attrs", _1: $_mb_145(new $_mb_0([{ _0: "data-tone", _1: $_mb_167($_mb_148(block, "tone"), () => $_mb_137("info")) }], 1)) }], 2))]);
      $_mb_146(node, "append", [$_mb_138($_mb_143, [$_mb_137("strong"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_148(block, "title") }], 1))]), $_mb_138($_mb_143, [$_mb_137("p"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_148(block, "text") }], 1))])]);
      return node;
    }
    if ($_mb_147($_mb_150($_mb_151(kind, $_mb_137("code"))))) {
      const node = $_mb_138($_mb_143, [$_mb_137("section"), $_mb_145(new $_mb_0([{ _0: "className", _1: $_mb_137("code-block") }], 1))]);
      const header = $_mb_138($_mb_143, [$_mb_137("header")]);
      $_mb_146(header, "append", [$_mb_138($_mb_143, [$_mb_137("span"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_167($_mb_167($_mb_148(block, "label"), () => $_mb_148(block, "language")), () => $_mb_300($_mb_137("code"), $_mb_137("Code"))) }], 1))])]);
      const copy = $_mb_138($_mb_143, [$_mb_137("button"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_300($_mb_137("copy"), $_mb_137("Copy")) }, { _0: "attrs", _1: $_mb_145(new $_mb_0([{ _0: "type", _1: $_mb_137("button") }], 1)) }], 2))]);
      $_mb_146(copy, "addEventListener", [$_mb_137("click"), $_mb_137(() => $_mb_173($_mb_279((_cont, _err_cont) => {
        let _err;
        _L: {
          const _bind$3 = $_mb_280(() => $_mb_146($_mb_148($_mb_139("navigator"), "clipboard"), "writeText", [$_mb_138($_mb_136, [$_mb_148(block, "code")])]), (_cont_param) => {
            let _err$2;
            _L$2: {
              const _bind$4 = $_mb_325(new $_mb_102(_cont_param, copy));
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
              const _bind$4 = $_mb_325(new $_mb_101(_cont_param));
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
            return $_mb_325(new $_mb_102(_payload, copy));
          } else {
            return new $_mb_54($_mb_46);
          }
        }
        return $_mb_325(new $_mb_101(_err));
      })))]);
      $_mb_146(header, "append", [copy]);
      const pre = $_mb_138($_mb_143, [$_mb_137("pre")]);
      $_mb_146(pre, "append", [$_mb_138($_mb_143, [$_mb_137("code"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_148(block, "code") }, { _0: "attrs", _1: $_mb_145(new $_mb_0([{ _0: "data-language", _1: $_mb_167($_mb_148(block, "language"), () => $_mb_137("text")) }], 1)) }], 2))])]);
      $_mb_146(node, "append", [header, pre]);
      return node;
    }
    if ($_mb_147($_mb_150($_mb_151(kind, $_mb_137("table"))))) {
      const wrap = $_mb_138($_mb_143, [$_mb_137("div"), $_mb_145(new $_mb_0([{ _0: "className", _1: $_mb_137("table-wrap") }, { _0: "attrs", _1: $_mb_145(new $_mb_0([{ _0: "tabindex", _1: $_mb_137("0") }, { _0: "role", _1: $_mb_137("region") }, { _0: "aria-label", _1: $_mb_167($_mb_148(block, "label"), () => $_mb_300($_mb_137("data_table"), $_mb_137("Data table"))) }], 3)) }], 2))]);
      const table = $_mb_138($_mb_143, [$_mb_137("table")]);
      const head = $_mb_138($_mb_143, [$_mb_137("thead")]);
      const head_row = $_mb_138($_mb_143, [$_mb_137("tr")]);
      const _bind$3 = $_mb_153($_mb_138($_mb_158, [$_mb_148(block, "columns")]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const column = _bind$5[_];
          $_mb_146(head_row, "append", [$_mb_138($_mb_143, [$_mb_137("th"), $_mb_145(new $_mb_0([{ _0: "text", _1: column }, { _0: "attrs", _1: $_mb_145(new $_mb_0([{ _0: "scope", _1: $_mb_137("col") }], 1)) }], 2))])]);
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      $_mb_146(head, "append", [head_row]);
      const body = $_mb_138($_mb_143, [$_mb_137("tbody")]);
      const _bind$6 = $_mb_153($_mb_138($_mb_158, [$_mb_148(block, "rows")]));
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$7) {
          const values = _bind$8[_];
          const row = $_mb_138($_mb_143, [$_mb_137("tr")]);
          const _bind$9 = $_mb_153($_mb_138($_mb_158, [values]));
          const _bind$10 = _bind$9.len;
          const _bind$11 = _bind$9.buf;
          let _tmp$4 = 0;
          while (true) {
            const _$2 = _tmp$4;
            if (_$2 < _bind$10) {
              const value = _bind$11[_$2];
              $_mb_146(row, "append", [$_mb_138($_mb_143, [$_mb_137("td"), $_mb_145(new $_mb_0([{ _0: "text", _1: value }], 1))])]);
              _tmp$4 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          $_mb_146(body, "append", [row]);
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      $_mb_146(table, "append", [head, body]);
      $_mb_146(wrap, "append", [table]);
      return wrap;
    }
    if ($_mb_147($_mb_150($_mb_151(kind, $_mb_137("flow"))))) {
      const node = $_mb_138($_mb_143, [$_mb_137("section"), $_mb_145(new $_mb_0([{ _0: "className", _1: $_mb_137("flow-block") }], 1))]);
      if ($_mb_147($_mb_148(block, "title"))) {
        $_mb_146(node, "append", [$_mb_138($_mb_143, [$_mb_137("strong"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_148(block, "title") }], 1))])]);
      }
      const track = $_mb_138($_mb_143, [$_mb_137("div"), $_mb_145(new $_mb_0([{ _0: "className", _1: $_mb_137("flow-track") }], 1))]);
      const _bind$3 = $_mb_153($_mb_138($_mb_158, [$_mb_148(block, "steps")]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const step = _bind$5[_];
          const card = $_mb_138($_mb_143, [$_mb_137("div"), $_mb_145(new $_mb_0([{ _0: "className", _1: $_mb_137("flow-step") }, { _0: "attrs", _1: $_mb_145(new $_mb_0([{ _0: "data-tone", _1: $_mb_167($_mb_148(step, "tone"), () => $_mb_137("default")) }], 1)) }], 2))]);
          $_mb_146(card, "append", [$_mb_138($_mb_143, [$_mb_137("strong"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_148(step, "title") }], 1))]), $_mb_138($_mb_143, [$_mb_137("p"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_148(step, "text") }], 1))])]);
          $_mb_146(track, "append", [card]);
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      $_mb_146(node, "append", [track]);
      return node;
    }
    if ($_mb_147($_mb_150($_mb_151(kind, $_mb_137("cards"))))) {
      const grid = $_mb_138($_mb_143, [$_mb_137("div"), $_mb_145(new $_mb_0([{ _0: "className", _1: $_mb_137("card-grid") }], 1))]);
      const _bind$3 = $_mb_153($_mb_138($_mb_158, [$_mb_148(block, "items")]));
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const item = _bind$5[_];
          let card = $_mb_152();
          if ($_mb_147($_mb_146($_mb_148($_mb_156, "pageById"), "has", [$_mb_148(item, "href")]))) {
            card = $_mb_319($_mb_148(item, "href"), $_mb_137(""), $_mb_137("content-card"));
            card;
          } else {
            if ($_mb_147($_mb_146($_mb_157("RegExp", [$_mb_137("^https:\\/\\/"), $_mb_137("")]), "test", [$_mb_138($_mb_136, [$_mb_148(item, "href")])]))) {
              card = $_mb_138($_mb_143, [$_mb_137("a"), $_mb_145(new $_mb_0([{ _0: "className", _1: $_mb_137("content-card") }, { _0: "attrs", _1: $_mb_145(new $_mb_0([{ _0: "href", _1: $_mb_148(item, "href") }, { _0: "target", _1: $_mb_137("_blank") }, { _0: "rel", _1: $_mb_137("noreferrer") }], 3)) }], 2))]);
              card;
            } else {
              card = $_mb_138($_mb_143, [$_mb_137("article"), $_mb_145(new $_mb_0([{ _0: "className", _1: $_mb_137("content-card") }], 1))]);
              card;
            }
          }
          $_mb_146(card, "append", [$_mb_138($_mb_143, [$_mb_137("strong"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_148(item, "title") }], 1))]), $_mb_138($_mb_143, [$_mb_137("p"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_148(item, "text") }], 1))])]);
          $_mb_146(grid, "append", [card]);
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return grid;
    }
    if ($_mb_147($_mb_150($_mb_151(kind, $_mb_137("troubleshooting"))))) {
      const node = $_mb_138($_mb_143, [$_mb_137("section"), $_mb_145(new $_mb_0([{ _0: "className", _1: $_mb_137("troubleshooting") }], 1))]);
      const header = $_mb_138($_mb_143, [$_mb_137("header")]);
      $_mb_146(header, "append", [$_mb_138($_mb_143, [$_mb_137("small"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_300($_mb_137("symptom"), $_mb_137("Symptom")) }], 1))]), $_mb_138($_mb_143, [$_mb_137("strong"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_148(block, "symptom") }], 1))])]);
      const grid = $_mb_138($_mb_143, [$_mb_137("div"), $_mb_145(new $_mb_0([{ _0: "className", _1: $_mb_137("troubleshooting-grid") }], 1))]);
      const sections = $_mb_159([$_mb_159([$_mb_300($_mb_137("likely_causes"), $_mb_137("Likely causes")), $_mb_148(block, "likely_causes")]), $_mb_159([$_mb_300($_mb_137("safe_checks"), $_mb_137("Safe checks")), $_mb_148(block, "checks")]), $_mb_159([$_mb_300($_mb_137("resolution"), $_mb_137("Resolution")), $_mb_148(block, "resolution")]), $_mb_159([$_mb_300($_mb_137("escalate_when"), $_mb_137("Escalate when")), $_mb_167($_mb_148(block, "escalate_when"), () => $_mb_159([$_mb_300($_mb_137("escalate_default"), $_mb_137("The documented checks do not isolate the failure."))]))])]);
      const _bind$3 = $_mb_153(sections);
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const element_19942 = _bind$5[_];
          const title = $_mb_148(element_19942, "0");
          const items = $_mb_148(element_19942, "1");
          const section = $_mb_138($_mb_143, [$_mb_137("section")]);
          $_mb_146(section, "append", [$_mb_138($_mb_143, [$_mb_137("h3"), $_mb_145(new $_mb_0([{ _0: "text", _1: title }], 1))])]);
          $_mb_312(section, items);
          $_mb_146(grid, "append", [section]);
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      $_mb_146(node, "append", [header, grid]);
      return node;
    }
    if ($_mb_147($_mb_150($_mb_151(kind, $_mb_137("checkpoint"))))) {
      const node = $_mb_138($_mb_143, [$_mb_137("aside"), $_mb_145(new $_mb_0([{ _0: "className", _1: $_mb_137("checkpoint") }], 1))]);
      $_mb_146(node, "append", [$_mb_138($_mb_143, [$_mb_137("strong"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_148(block, "question") }], 1))])]);
      const details = $_mb_138($_mb_143, [$_mb_137("details")]);
      $_mb_146(details, "append", [$_mb_138($_mb_143, [$_mb_137("summary"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_300($_mb_137("reveal_answer"), $_mb_137("Reveal answer")) }], 1))]), $_mb_138($_mb_143, [$_mb_137("p"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_148(block, "answer") }], 1))])]);
      $_mb_146(node, "append", [details]);
      if ($_mb_147($_mb_150($_mb_286($_mb_138($_mb_139("Number"), [$_mb_148(block, "revisit_after_days")])) > $_mb_286($_mb_281(0))))) {
        $_mb_146(node, "append", [$_mb_138($_mb_143, [$_mb_137("small"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_146($_mb_300($_mb_137("revisit_after"), $_mb_137(`Revisit after ${$_mb_283($_mb_138($_mb_139("Number"), [$_mb_148(block, "revisit_after_days")]))} days.`)), "replace", [$_mb_137("{days}"), $_mb_138($_mb_139("String"), [$_mb_138($_mb_139("Number"), [$_mb_148(block, "revisit_after_days")])])]) }], 1))])]);
      }
      return node;
    }
    return $_mb_142;
  }
  function $_mb_322() {
    const project = $_mb_148($_mb_148($_mb_156, "book"), "project");
    $_mb_149($_mb_148($_mb_139("document"), "documentElement"), "lang", $_mb_148($_mb_156, "locale"));
    $_mb_149($_mb_139("document"), "title", $_mb_137(`${$_mb_283($_mb_148(project, "name"))} · ${$_mb_283($_mb_300($_mb_137("coursebook"), $_mb_137("Coursebook")))}`));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-project-mark]")]), "textContent", $_mb_146($_mb_146($_mb_138($_mb_136, [$_mb_167($_mb_148(project, "short_name"), () => $_mb_146($_mb_148(project, "name"), "slice", [$_mb_281(0), $_mb_281(2)]))]), "slice", [$_mb_281(0), $_mb_281(3)]), "toUpperCase", []));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-project-name]")]), "textContent", $_mb_148(project, "name"));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-guide-label]")]), "textContent", $_mb_300($_mb_137("learning_guide"), $_mb_137("Learning guide")));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-skip-label]")]), "textContent", $_mb_300($_mb_137("skip_to_content"), $_mb_137("Skip to content")));
    $_mb_146($_mb_138($_mb_164, [$_mb_137("[data-brand-home]")]), "setAttribute", [$_mb_137("aria-label"), $_mb_300($_mb_137("coursebook_home"), $_mb_137("Coursebook home"))]);
    $_mb_146($_mb_138($_mb_164, [$_mb_137("[data-product-nav]")]), "setAttribute", [$_mb_137("aria-label"), $_mb_300($_mb_137("coursebook_sections"), $_mb_137("Coursebook sections"))]);
    $_mb_146($_mb_138($_mb_164, [$_mb_137("[data-sidebar]")]), "setAttribute", [$_mb_137("aria-label"), $_mb_300($_mb_137("coursebook_navigation"), $_mb_137("Coursebook navigation"))]);
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-pet-name]")]), "textContent", $_mb_146($_mb_300($_mb_137("pet_name"), $_mb_137(`${$_mb_283($_mb_148(project, "name"))} guide`)), "replace", [$_mb_137("{project}"), $_mb_148(project, "name")]));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-locale-select]")]), "value", $_mb_148($_mb_156, "locale"));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-language-label]")]), "textContent", $_mb_300($_mb_137("language"), $_mb_137("Language")));
    $_mb_146($_mb_138($_mb_164, [$_mb_137("[data-locale-select]")]), "setAttribute", [$_mb_137("aria-label"), $_mb_300($_mb_137("language"), $_mb_137("Language"))]);
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-search-label]")]), "textContent", $_mb_300($_mb_137("search"), $_mb_137("Search")));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-ask-label]")]), "textContent", $_mb_300($_mb_137("ask_guide"), $_mb_137("Ask guide")));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-menu-label]")]), "textContent", $_mb_300($_mb_137("menu"), $_mb_137("Menu")));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-toc-label]")]), "textContent", $_mb_300($_mb_137("on_this_page"), $_mb_137("On this page")));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-search-kicker]")]), "textContent", $_mb_300($_mb_137("coursebook_search"), $_mb_137("Coursebook search")));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-search-title]")]), "textContent", $_mb_300($_mb_137("search_title"), $_mb_137("Find a feature, flow, command, or error")));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-close-search]")]), "textContent", $_mb_300($_mb_137("close"), $_mb_137("Close")));
    $_mb_146($_mb_138($_mb_164, [$_mb_137("[data-close-search]")]), "setAttribute", [$_mb_137("aria-label"), $_mb_300($_mb_137("close_search"), $_mb_137("Close search"))]);
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-search-field-label]")]), "textContent", $_mb_300($_mb_137("search_coursebook"), $_mb_137("Search the coursebook")));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-search-input]")]), "placeholder", $_mb_300($_mb_137("search_placeholder"), $_mb_137("Try “node enrollment” or an error code")));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-source-summary]")]), "textContent", $_mb_300($_mb_137("sources_freshness"), $_mb_137("Sources and freshness")));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-pet-subtitle]")]), "textContent", $_mb_300($_mb_137("pet_subtitle"), $_mb_137("Read-only coursebook assistant")));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-close-pet-label]")]), "textContent", $_mb_300($_mb_137("close"), $_mb_137("Close")));
    $_mb_146($_mb_138($_mb_164, [$_mb_137("[data-close-pet]")]), "setAttribute", [$_mb_137("aria-label"), $_mb_300($_mb_137("close_assistant"), $_mb_137("Close assistant"))]);
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-pet-boundary]")]), "textContent", $_mb_300($_mb_137("pet_boundary"), $_mb_137("Answers from this published coursebook · No commands are executed")));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-pet-question-label]")]), "textContent", $_mb_300($_mb_137("pet_question_label"), $_mb_137("Ask about features, architecture, usage, or debugging")));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-pet-input]")]), "placeholder", $_mb_300($_mb_137("pet_placeholder"), $_mb_137("How does a request reach a model runtime?")));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-pet-submit-label]")]), "textContent", $_mb_300($_mb_137("ask"), $_mb_137("Ask")));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-loading-label]")]), "textContent", $_mb_300($_mb_137("loading"), $_mb_137("Loading the coursebook…")));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-error-title]")]), "textContent", $_mb_300($_mb_137("load_error"), $_mb_137("The coursebook could not be loaded.")));
    const advanced_meta = $_mb_138($_mb_164, [$_mb_137("[data-advanced-meta]")]);
    $_mb_149(advanced_meta, "hidden", $_mb_150(!$_mb_147($_mb_148($_mb_156, "advancedVisible"))));
    const freshness = $_mb_138($_mb_164, [$_mb_137("[data-freshness]")]);
    $_mb_149(freshness, "textContent", $_mb_138($_mb_136, [$_mb_167($_mb_148(project, "freshness"), () => $_mb_137("draft"))]));
    $_mb_149($_mb_148(freshness, "dataset"), "tone", $_mb_138($_mb_136, [$_mb_167($_mb_148(project, "freshness"), () => $_mb_137("draft"))]));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-revision]")]), "textContent", $_mb_147($_mb_148(project, "revision")) ? $_mb_137(`${$_mb_283($_mb_300($_mb_137("revision"), $_mb_137("Revision")))} ${$_mb_283($_mb_148(project, "revision"))}`) : $_mb_300($_mb_137("revision_unavailable"), $_mb_137("Revision unavailable")));
    const advanced_toggle = $_mb_138($_mb_164, [$_mb_137("[data-toggle-advanced]")]);
    const has_advanced = $_mb_146($_mb_148($_mb_148($_mb_156, "book"), "pages"), "some", [$_mb_155]);
    $_mb_149(advanced_toggle, "hidden", $_mb_150(!$_mb_147(has_advanced)));
    $_mb_149(advanced_toggle, "textContent", $_mb_147($_mb_148($_mb_156, "advancedVisible")) ? $_mb_300($_mb_137("hide_technical_notes"), $_mb_137("Hide technical notes")) : $_mb_300($_mb_137("show_technical_notes"), $_mb_137("Show technical notes")));
    $_mb_146(advanced_toggle, "setAttribute", [$_mb_137("aria-pressed"), $_mb_147($_mb_148($_mb_156, "advancedVisible")) ? $_mb_137("true") : $_mb_137("false")]);
    const product_nav = $_mb_138($_mb_164, [$_mb_137("[data-product-nav]")]);
    const sidebar = $_mb_138($_mb_164, [$_mb_137("[data-sidebar-nav]")]);
    $_mb_138($_mb_169, [product_nav]);
    $_mb_138($_mb_169, [sidebar]);
    const _bind$3 = $_mb_153($_mb_138($_mb_168, []));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const group = _bind$5[_];
        const page_ids = $_mb_146($_mb_138($_mb_158, [$_mb_148(group, "page_ids")]), "filter", [$_mb_137((id) => $_mb_138($_mb_166, [$_mb_146($_mb_148($_mb_156, "pageById"), "get", [id])]))]);
        const first_id = $_mb_289(page_ids, $_mb_281(0));
        const top_link = $_mb_319(first_id, $_mb_303(group), $_mb_152());
        $_mb_149($_mb_148(top_link, "dataset"), "groupId", $_mb_148(group, "id"));
        $_mb_146(product_nav, "append", [top_link]);
        const section = $_mb_138($_mb_143, [$_mb_137("section"), $_mb_145(new $_mb_0([{ _0: "className", _1: $_mb_137("sidebar-group") }], 1))]);
        $_mb_146(section, "append", [$_mb_138($_mb_143, [$_mb_137("h2"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_303(group) }], 1))])]);
        const _bind$6 = $_mb_153(page_ids);
        const _bind$7 = _bind$6.len;
        const _bind$8 = _bind$6.buf;
        let _tmp$3 = 0;
        while (true) {
          const _$2 = _tmp$3;
          if (_$2 < _bind$7) {
            const page_id = _bind$8[_$2];
            const page = $_mb_302(page_id);
            const link = $_mb_319(page_id, $_mb_148(page, "title"), $_mb_152());
            $_mb_149($_mb_148(link, "dataset"), "pageId", page_id);
            $_mb_146(section, "append", [link]);
            _tmp$3 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        $_mb_146(sidebar, "append", [section]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    $_mb_326();
    return $_mb_152();
  }
  function $_mb_326() {
    const node = $_mb_138($_mb_164, [$_mb_137("[data-pet-suggestions]")]);
    $_mb_138($_mb_169, [node]);
    const questions = $_mb_147($_mb_150($_mb_151($_mb_148($_mb_156, "locale"), $_mb_137("zh-CN")))) ? $_mb_138($_mb_158, [$_mb_148($_mb_148($_mb_156, "localization"), "suggested_questions")]) : $_mb_138($_mb_158, [$_mb_148($_mb_148($_mb_156, "book"), "suggested_questions")]);
    const _bind$3 = $_mb_153($_mb_146(questions, "slice", [$_mb_281(0), $_mb_281(6)]));
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const question = _bind$5[_];
        const button = $_mb_138($_mb_143, [$_mb_137("button"), $_mb_145(new $_mb_0([{ _0: "text", _1: question }, { _0: "attrs", _1: $_mb_145(new $_mb_0([{ _0: "type", _1: $_mb_137("button") }], 1)) }], 2))]);
        $_mb_146(button, "addEventListener", [$_mb_137("click"), $_mb_137(() => $_mb_327(question))]);
        $_mb_146(node, "append", [button]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return $_mb_152();
  }
  function $_mb_328(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          const _$42$defer_try$47$406 = _state$2;
          const _defer = _$42$defer_try$47$406._1;
          const _err = _$42$defer_try$47$406._0;
          _defer();
          return new $_mb_53(_err);
        }
        case 1: {
          const _State_1 = _state$2;
          const _defer$2 = _State_1._1;
          const _defer_result = $_mb_152();
          _defer$2();
          return new $_mb_54(new $_mb_47(_defer_result));
        }
        case 2: {
          const _$42$try$47$407 = _state$2;
          const _defer$3 = _$42$try$47$407._2;
          const pending = _$42$try$47$407._1;
          const _try_err = _$42$try$47$407._0;
          if (_try_err.$tag === 3) {
            _tmp$2 = new $_mb_103(_try_err, _defer$3);
            continue _L;
          } else {
            $_mb_146(pending, "remove", []);
            $_mb_329($_mb_137("assistant"), $_mb_300($_mb_137("pet_offline"), $_mb_137("The guide is offline right now. The coursebook remains fully available through search and navigation.")), $_mb_159([]), $_mb_300($_mb_137("unavailable"), $_mb_137("unavailable")));
            _tmp$2 = new $_mb_104(undefined, _defer$3);
            continue _L;
          }
        }
        case 3: {
          const _State_3 = _state$2;
          const _defer$4 = _State_3._3;
          const response = _State_3._2;
          const pending$2 = _State_3._1;
          const _cont_param = _State_3._0;
          $_mb_146(pending$2, "remove", []);
          if ($_mb_147($_mb_167($_mb_150(!$_mb_147($_mb_148(response, "ok"))), () => $_mb_150(!$_mb_151($_mb_148(_cont_param, "ok"), $_mb_150(true)))))) {
            let _err$2;
            _L$2: {
              _L$3: {
                const _bind$3 = $_mb_283($_mb_138($_mb_136, [$_mb_167($_mb_148(_cont_param, "error"), () => $_mb_137("The guide is unavailable."))]));
                const _bind$4 = _M0FPB4failGuE(new $_mb_6(_bind$3, 0, _bind$3.length), "browser/reader/main.mbt:3011:11-3019:12@vectie/moonbook-rabbita");
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  _ok._0;
                } else {
                  const _err$3 = _bind$4;
                  _err$2 = _err$3._0;
                  break _L$3;
                }
                break _L$2;
              }
              _tmp$2 = new $_mb_105(_err$2, pending$2, _defer$4);
              continue _L;
            }
          }
          $_mb_329($_mb_137("assistant"), $_mb_148(_cont_param, "answer"), $_mb_138($_mb_158, [$_mb_148(_cont_param, "citations")]), $_mb_148(_cont_param, "confidence"));
          if ($_mb_147($_mb_148(_cont_param, "next_step"))) {
            $_mb_329($_mb_137("assistant"), $_mb_148(_cont_param, "next_step"), $_mb_152(), $_mb_152());
            _tmp$2 = new $_mb_104(undefined, _defer$4);
            continue _L;
          } else {
            _tmp$2 = new $_mb_104(undefined, _defer$4);
            continue _L;
          }
        }
        default: {
          const _State_4 = _state$2;
          const _err_cont = _State_4._4;
          const _cont = _State_4._3;
          const _defer$5 = _State_4._2;
          const pending$3 = _State_4._1;
          const _cont_param$2 = _State_4._0;
          let _err$2;
          _L$2: {
            const _bind$3 = $_mb_292($_mb_146($_mb_146(_cont_param$2, "json", []), "catch", [$_mb_137(() => $_mb_145(new $_mb_0([], 0)))]), (_cont_param$3) => {
              let _err$3;
              _L$3: {
                const _bind$4 = $_mb_328(new $_mb_106(_cont_param$3, pending$3, _cont_param$2, _defer$5));
                let _tmp$3;
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  _tmp$3 = _ok._0;
                } else {
                  const _err$4 = _bind$4;
                  _err$3 = _err$4._0;
                  break _L$3;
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
              _err_cont(_err$3);
            }, (_cont_param$3) => {
              let _err$3;
              _L$3: {
                const _bind$4 = $_mb_328(new $_mb_105(_cont_param$3, pending$3, _defer$5));
                let _tmp$3;
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  _tmp$3 = _ok._0;
                } else {
                  const _err$4 = _bind$4;
                  _err$3 = _err$4._0;
                  break _L$3;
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
              _err_cont(_err$3);
            });
            let _tmp$3;
            if (_bind$3.$tag === 1) {
              const _ok = _bind$3;
              _tmp$3 = _ok._0;
            } else {
              const _err$3 = _bind$3;
              _err$2 = _err$3._0;
              break _L$2;
            }
            const _tmp$4 = _tmp$3;
            if (_tmp$4.$tag === 1) {
              const _Some = _tmp$4;
              const _payload = _Some._0;
              _tmp$2 = new $_mb_106(_payload, pending$3, _cont_param$2, _defer$5);
              continue _L;
            } else {
              return new $_mb_54($_mb_46);
            }
          }
          _tmp$2 = new $_mb_105(_err$2, pending$3, _defer$5);
          continue _L;
        }
      }
    }
  }
  function $_mb_330() {
    $_mb_149($_mb_156, "petPending", $_mb_150(false));
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-pet-submit]")]), "disabled", $_mb_150(false));
  }
  function $_mb_327(question) {
    return $_mb_173($_mb_279((_cont, _err_cont) => {
      const value = $_mb_146($_mb_138($_mb_136, [question]), "trim", []);
      if ($_mb_147($_mb_167($_mb_150(!$_mb_147(value)), () => $_mb_148($_mb_156, "petPending")))) {
        return new $_mb_54(new $_mb_47($_mb_152()));
      }
      $_mb_149($_mb_156, "petPending", $_mb_150(true));
      $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-pet-input]")]), "value", $_mb_137(""));
      $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-pet-submit]")]), "disabled", $_mb_150(true));
      $_mb_329($_mb_137("user"), value, $_mb_152(), $_mb_152());
      const pending = $_mb_138($_mb_143, [$_mb_137("div"), $_mb_145(new $_mb_0([{ _0: "className", _1: $_mb_137("pet-message") }, { _0: "text", _1: $_mb_300($_mb_137("pet_reading"), $_mb_137("Reading the published coursebook…")) }, { _0: "attrs", _1: $_mb_145(new $_mb_0([{ _0: "data-role", _1: $_mb_137("assistant") }, { _0: "data-pending", _1: $_mb_137("true") }], 2)) }], 3))]);
      $_mb_146($_mb_138($_mb_164, [$_mb_137("[data-pet-thread]")]), "append", [pending]);
      let _err;
      _L: {
        const _bind$3 = $_mb_292($_mb_138($_mb_139("fetch"), [$_mb_137("./api/coursebook/ask"), $_mb_145(new $_mb_0([{ _0: "method", _1: $_mb_137("POST") }, { _0: "headers", _1: $_mb_145(new $_mb_0([{ _0: "Content-Type", _1: $_mb_137("application/json") }, { _0: "Accept", _1: $_mb_137("application/json") }], 2)) }, { _0: "body", _1: $_mb_146($_mb_139("JSON"), "stringify", [$_mb_145(new $_mb_0([{ _0: "question", _1: value }, { _0: "page_id", _1: $_mb_167($_mb_148($_mb_148($_mb_156, "page"), "id"), () => $_mb_137("")) }, { _0: "session_id", _1: $_mb_315() }], 3))]) }], 3))]), (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = $_mb_328(new $_mb_107(_cont_param, pending, $_mb_330, _cont, _err_cont));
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
            const _bind$4 = $_mb_328(new $_mb_105(_cont_param, pending, $_mb_330));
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
          return $_mb_328(new $_mb_107(_payload, pending, $_mb_330, _cont, _err_cont));
        } else {
          return new $_mb_54($_mb_46);
        }
      }
      return $_mb_328(new $_mb_105(_err, pending, $_mb_330));
    }));
  }
  function $_mb_329(role, value, arg_2, arg_3) {
    const citations = $_mb_144(arg_2, () => $_mb_159([]));
    const confidence = $_mb_144(arg_3, () => $_mb_137(""));
    const node = $_mb_138($_mb_143, [$_mb_137("div"), $_mb_145(new $_mb_0([{ _0: "className", _1: $_mb_137("pet-message") }, { _0: "text", _1: value }, { _0: "attrs", _1: $_mb_145(new $_mb_0([{ _0: "data-role", _1: role }], 1)) }], 3))]);
    if ($_mb_147($_mb_154($_mb_150($_mb_151(role, $_mb_137("assistant"))), () => confidence))) {
      $_mb_146(node, "append", [$_mb_138($_mb_143, [$_mb_137("small"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_137(`${$_mb_283($_mb_300($_mb_137("evidence"), $_mb_137("Evidence")))}: ${$_mb_283($_mb_300($_mb_137(`confidence_${$_mb_283(confidence)}`), confidence))}`) }], 1))])]);
    }
    if ($_mb_147($_mb_154($_mb_150($_mb_151(role, $_mb_137("assistant"))), () => $_mb_148(citations, "length")))) {
      const list = $_mb_138($_mb_143, [$_mb_137("div"), $_mb_145(new $_mb_0([{ _0: "className", _1: $_mb_137("pet-citations") }], 1))]);
      const _bind$3 = $_mb_153(citations);
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const citation = _bind$5[_];
          _L: {
            const page = $_mb_302($_mb_148(citation, "page_id"));
            if ($_mb_147($_mb_150(!$_mb_147(page)))) {
              break _L;
            }
            const button = $_mb_138($_mb_143, [$_mb_137("button"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_148(page, "title") }, { _0: "attrs", _1: $_mb_145(new $_mb_0([{ _0: "type", _1: $_mb_137("button") }], 1)) }], 2))]);
            $_mb_146(button, "addEventListener", [$_mb_137("click"), $_mb_137(() => {
              $_mb_314();
              $_mb_320($_mb_148(page, "id"), $_mb_145(new $_mb_0([{ _0: "sectionId", _1: $_mb_167($_mb_148(citation, "section_id"), () => $_mb_137("")) }], 1)));
              return $_mb_152();
            })]);
            $_mb_146(list, "append", [button]);
            break _L;
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if ($_mb_147($_mb_148(list, "childElementCount"))) {
        $_mb_146(node, "append", [list]);
      }
    }
    const thread = $_mb_138($_mb_164, [$_mb_137("[data-pet-thread]")]);
    $_mb_146(thread, "append", [node]);
    $_mb_149(thread, "scrollTop", $_mb_148(thread, "scrollHeight"));
    return $_mb_152();
  }
  function $_mb_324(page) {
    const node = $_mb_138($_mb_164, [$_mb_137("[data-pagination]")]);
    $_mb_146(node, "setAttribute", [$_mb_137("aria-label"), $_mb_300($_mb_137("previous_next"), $_mb_137("Previous and next pages"))]);
    $_mb_138($_mb_169, [node]);
    const ids = $_mb_316();
    const index = $_mb_146(ids, "indexOf", [$_mb_148(page, "id")]);
    const links = $_mb_159([$_mb_147($_mb_150($_mb_286(index) > $_mb_286($_mb_281(0)))) ? $_mb_159([$_mb_289(ids, $_mb_282($_mb_286(index) - $_mb_286($_mb_281(1)))), $_mb_300($_mb_137("previous"), $_mb_137("Previous"))]) : $_mb_142, $_mb_147($_mb_150($_mb_286(index) < $_mb_286($_mb_282($_mb_286($_mb_148(ids, "length")) - $_mb_286($_mb_281(1)))))) ? $_mb_159([$_mb_289(ids, $_mb_287(index, $_mb_281(1))), $_mb_300($_mb_137("next"), $_mb_137("Next"))]) : $_mb_142]);
    const _bind$3 = $_mb_153(links);
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const item = _bind$5[_];
        _L: {
          if ($_mb_147($_mb_150(!$_mb_147(item)))) {
            $_mb_146(node, "append", [$_mb_138($_mb_143, [$_mb_137("span")])]);
            break _L;
          }
          const target = $_mb_302($_mb_289(item, $_mb_281(0)));
          const link = $_mb_319($_mb_148(target, "id"), $_mb_137(""), $_mb_152());
          $_mb_146(link, "append", [$_mb_138($_mb_143, [$_mb_137("small"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_289(item, $_mb_281(1)) }], 1))]), $_mb_138($_mb_143, [$_mb_137("strong"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_148(target, "title") }], 1))])]);
          $_mb_146(node, "append", [link]);
          break _L;
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return $_mb_152();
  }
  function $_mb_331(value) {
    if ($_mb_147($_mb_150($_mb_151($_mb_137($_mb_291(value)), $_mb_137("string"))))) {
      return value;
    }
    if ($_mb_147($_mb_146($_mb_139("Array"), "isArray", [value]))) {
      return $_mb_146($_mb_146(value, "map", [$_mb_137($_mb_331)]), "join", [$_mb_137(" ")]);
    }
    if ($_mb_147($_mb_154(value, () => $_mb_150($_mb_151($_mb_137($_mb_291(value)), $_mb_137("object")))))) {
      return $_mb_146($_mb_146($_mb_146($_mb_139("Object"), "values", [value]), "map", [$_mb_137($_mb_331)]), "join", [$_mb_137(" ")]);
    }
    return $_mb_137("");
  }
  function $_mb_332(page) {
    return $_mb_146($_mb_138($_mb_137($_mb_331), [$_mb_159([$_mb_148(page, "title"), $_mb_148(page, "summary"), $_mb_148(page, "tags"), $_mb_146($_mb_138($_mb_158, [$_mb_148(page, "blocks")]), "filter", [$_mb_170])])]), "toLocaleLowerCase", []);
  }
  function $_mb_333(query) {
    const results = $_mb_138($_mb_164, [$_mb_137("[data-search-results]")]);
    $_mb_138($_mb_169, [results]);
    const words = $_mb_146($_mb_146($_mb_146($_mb_146($_mb_138($_mb_136, [query]), "trim", []), "toLocaleLowerCase", []), "split", [$_mb_157("RegExp", [$_mb_137("\\s+"), $_mb_137("u")])]), "filter", [$_mb_139("Boolean")]);
    const ranked = $_mb_146($_mb_146($_mb_146($_mb_146($_mb_146($_mb_146($_mb_148($_mb_148($_mb_156, "book"), "pages"), "filter", [$_mb_166]), "map", [$_mb_137((page) => $_mb_302(page))]), "map", [$_mb_137((page) => {
      const haystack = $_mb_332(page);
      const score = $_mb_146(words, "reduce", [$_mb_137((total, word) => $_mb_287(total, $_mb_147($_mb_146(haystack, "includes", [word])) ? $_mb_281(1) : $_mb_281(0))), $_mb_281(0)]);
      return $_mb_145(new $_mb_0([{ _0: "page", _1: page }, { _0: "score", _1: score }], 2));
    })]), "filter", [$_mb_137((item) => $_mb_167($_mb_150(!$_mb_147($_mb_148(words, "length"))), () => $_mb_150($_mb_286($_mb_148(item, "score")) > $_mb_286($_mb_281(0)))))]), "sort", [$_mb_137((a, b) => $_mb_282($_mb_286($_mb_148(b, "score")) - $_mb_286($_mb_148(a, "score"))))]), "slice", [$_mb_281(0), $_mb_281(20)]);
    if ($_mb_147($_mb_150(!$_mb_147($_mb_148(ranked, "length"))))) {
      $_mb_146(results, "append", [$_mb_138($_mb_143, [$_mb_137("div"), $_mb_145(new $_mb_0([{ _0: "className", _1: $_mb_137("search-empty") }, { _0: "text", _1: $_mb_300($_mb_137("search_empty"), $_mb_137("No matching page. Try a component name, command, error code, or shorter phrase.")) }], 2))])]);
      return $_mb_152();
    }
    const _bind$3 = $_mb_153(ranked);
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const element_27866 = _bind$5[_];
        const page = $_mb_148(element_27866, "page");
        const button = $_mb_138($_mb_143, [$_mb_137("button"), $_mb_145(new $_mb_0([{ _0: "className", _1: $_mb_137("search-result") }, { _0: "attrs", _1: $_mb_145(new $_mb_0([{ _0: "type", _1: $_mb_137("button") }, { _0: "role", _1: $_mb_137("option") }], 2)) }], 2))]);
        $_mb_146(button, "append", [$_mb_138($_mb_143, [$_mb_137("strong"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_148(page, "title") }], 1))]), $_mb_138($_mb_143, [$_mb_137("small"), $_mb_145(new $_mb_0([{ _0: "text", _1: $_mb_148(page, "summary") }], 1))])]);
        $_mb_146(button, "addEventListener", [$_mb_137("click"), $_mb_137(() => {
          $_mb_146($_mb_138($_mb_164, [$_mb_137("[data-search-dialog]")]), "close", []);
          $_mb_320($_mb_148(page, "id"), $_mb_152());
          return $_mb_152();
        })]);
        $_mb_146(results, "append", [button]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return $_mb_152();
  }
  function $_mb_334() {
    const dialog = $_mb_138($_mb_164, [$_mb_137("[data-search-dialog]")]);
    if ($_mb_147($_mb_150(!$_mb_147($_mb_148(dialog, "open"))))) {
      $_mb_146(dialog, "showModal", []);
    }
    const input = $_mb_138($_mb_164, [$_mb_137("[data-search-input]")]);
    $_mb_149(input, "value", $_mb_137(""));
    $_mb_333($_mb_137(""));
    $_mb_146($_mb_139("window"), "setTimeout", [$_mb_137(() => $_mb_146(input, "focus", [])), $_mb_281(0)]);
    return $_mb_152();
  }
  function $_mb_335() {
    $_mb_146($_mb_148($_mb_148($_mb_139("document"), "body"), "classList"), "add", [$_mb_137("nav-open")]);
    $_mb_146($_mb_138($_mb_164, [$_mb_137("[data-toggle-nav]")]), "setAttribute", [$_mb_137("aria-expanded"), $_mb_137("true")]);
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-scrim]")]), "hidden", $_mb_150(false));
    return $_mb_152();
  }
  function $_mb_336() {
    $_mb_149($_mb_156, "advancedVisible", $_mb_150(!$_mb_147($_mb_148($_mb_156, "advancedVisible"))));
    const page_id = new $_mb_108($_mb_167($_mb_167($_mb_148($_mb_148($_mb_156, "page"), "id"), () => $_mb_148($_mb_289($_mb_138($_mb_174, []), $_mb_281(0)), "id")), () => $_mb_148($_mb_289($_mb_148($_mb_148($_mb_156, "book"), "pages"), $_mb_281(0)), "id")));
    if ($_mb_147($_mb_154($_mb_150(!$_mb_147($_mb_148($_mb_156, "advancedVisible"))), () => $_mb_138($_mb_155, [$_mb_146($_mb_148($_mb_156, "pageById"), "get", [page_id.val])])))) {
      page_id.val = $_mb_167($_mb_148($_mb_289($_mb_138($_mb_174, []), $_mb_281(0)), "id"), () => $_mb_148($_mb_289($_mb_148($_mb_148($_mb_156, "book"), "pages"), $_mb_281(0)), "id"));
      page_id.val;
    }
    const url = $_mb_157("URL", [$_mb_148($_mb_148($_mb_139("window"), "location"), "href")]);
    if ($_mb_147($_mb_148($_mb_156, "advancedVisible"))) {
      $_mb_146($_mb_148(url, "searchParams"), "set", [$_mb_137("view"), $_mb_137("advanced")]);
    } else {
      $_mb_146($_mb_148(url, "searchParams"), "delete", [$_mb_137("view")]);
    }
    $_mb_146($_mb_148(url, "searchParams"), "set", [$_mb_137("page"), page_id.val]);
    $_mb_149(url, "hash", $_mb_137(""));
    $_mb_146($_mb_139("history"), "replaceState", [$_mb_145(new $_mb_0([{ _0: "page", _1: page_id.val }], 1)), $_mb_137(""), $_mb_137(`${$_mb_283($_mb_148(url, "pathname"))}${$_mb_283($_mb_148(url, "search"))}`)]);
    $_mb_321(page_id.val, $_mb_150(true));
    return $_mb_152();
  }
  function $_mb_337(locale) {
    const next = $_mb_147($_mb_154($_mb_150($_mb_151(locale, $_mb_137("zh-CN"))), () => $_mb_148($_mb_156, "localization"))) ? $_mb_137("zh-CN") : $_mb_137("en");
    if ($_mb_147($_mb_150($_mb_151(next, $_mb_148($_mb_156, "locale"))))) {
      return $_mb_152();
    }
    $_mb_149($_mb_156, "locale", next);
    $_mb_299(next);
    $_mb_138($_mb_169, [$_mb_138($_mb_164, [$_mb_137("[data-pet-thread]")])]);
    $_mb_321($_mb_167($_mb_148($_mb_148($_mb_156, "page"), "id"), () => $_mb_309()), $_mb_152());
    if ($_mb_147($_mb_148($_mb_138($_mb_164, [$_mb_137("[data-search-dialog]")]), "open"))) {
      $_mb_333($_mb_148($_mb_138($_mb_164, [$_mb_137("[data-search-input]")]), "value"));
    }
    $_mb_146($_mb_138($_mb_164, [$_mb_137("[data-locale-select]")]), "focus", []);
    return $_mb_152();
  }
  function $_mb_338() {
    const panel = $_mb_138($_mb_164, [$_mb_137("[data-pet-panel]")]);
    $_mb_149(panel, "hidden", $_mb_150(false));
    $_mb_146($_mb_138($_mb_164, [$_mb_137("[data-open-pet]")]), "setAttribute", [$_mb_137("aria-expanded"), $_mb_137("true")]);
    $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-scrim]")]), "hidden", $_mb_150(false));
    if ($_mb_147($_mb_150(!$_mb_147($_mb_148($_mb_138($_mb_164, [$_mb_137("[data-pet-thread]")]), "childElementCount"))))) {
      $_mb_329($_mb_137("assistant"), $_mb_146($_mb_300($_mb_137("pet_welcome"), $_mb_137(`Ask me about ${$_mb_283($_mb_148($_mb_148($_mb_148($_mb_156, "book"), "project"), "name"))}. I answer only from this published coursebook and never run commands.`)), "replace", [$_mb_137("{project}"), $_mb_148($_mb_148($_mb_148($_mb_156, "book"), "project"), "name")]), $_mb_152(), $_mb_152());
    }
    $_mb_146($_mb_138($_mb_164, [$_mb_137("[data-pet-input]")]), "focus", []);
    return $_mb_152();
  }
  function $_mb_339() {
    $_mb_146($_mb_138($_mb_164, [$_mb_137("[data-open-search]")]), "addEventListener", [$_mb_137("click"), $_mb_137($_mb_334)]);
    $_mb_146($_mb_138($_mb_164, [$_mb_137("[data-locale-select]")]), "addEventListener", [$_mb_137("change"), $_mb_137((event) => $_mb_337($_mb_148($_mb_148(event, "target"), "value")))]);
    $_mb_146($_mb_138($_mb_164, [$_mb_137("[data-search-input]")]), "addEventListener", [$_mb_137("input"), $_mb_137((event) => $_mb_333($_mb_148($_mb_148(event, "target"), "value")))]);
    $_mb_146($_mb_138($_mb_164, [$_mb_137("[data-open-pet]")]), "addEventListener", [$_mb_137("click"), $_mb_137($_mb_338)]);
    $_mb_146($_mb_138($_mb_164, [$_mb_137("[data-toggle-advanced]")]), "addEventListener", [$_mb_137("click"), $_mb_137($_mb_336)]);
    $_mb_146($_mb_138($_mb_164, [$_mb_137("[data-close-pet]")]), "addEventListener", [$_mb_137("click"), $_mb_137($_mb_314)]);
    $_mb_146($_mb_138($_mb_164, [$_mb_137("[data-toggle-nav]")]), "addEventListener", [$_mb_137("click"), $_mb_137(() => $_mb_147($_mb_146($_mb_148($_mb_148($_mb_139("document"), "body"), "classList"), "contains", [$_mb_137("nav-open")])) ? $_mb_311() : $_mb_335())]);
    $_mb_146($_mb_138($_mb_164, [$_mb_137("[data-scrim]")]), "addEventListener", [$_mb_137("click"), $_mb_137(() => {
      $_mb_314();
      $_mb_311();
      return $_mb_152();
    })]);
    $_mb_146($_mb_138($_mb_164, [$_mb_137("[data-pet-form]")]), "addEventListener", [$_mb_137("submit"), $_mb_137((event) => {
      $_mb_146(event, "preventDefault", []);
      $_mb_327($_mb_148($_mb_138($_mb_164, [$_mb_137("[data-pet-input]")]), "value"));
      return $_mb_152();
    })]);
    $_mb_146($_mb_138($_mb_164, [$_mb_137("[data-pet-input]")]), "addEventListener", [$_mb_137("keydown"), $_mb_137((event) => {
      if ($_mb_147($_mb_154($_mb_150($_mb_151($_mb_148(event, "key"), $_mb_137("Enter"))), () => $_mb_150(!$_mb_147($_mb_148(event, "shiftKey")))))) {
        $_mb_146(event, "preventDefault", []);
        $_mb_146($_mb_138($_mb_164, [$_mb_137("[data-pet-form]")]), "requestSubmit", []);
      }
      return $_mb_152();
    })]);
    $_mb_146($_mb_139("window"), "addEventListener", [$_mb_137("popstate"), $_mb_137(() => $_mb_321($_mb_309(), $_mb_152()))]);
    $_mb_146($_mb_139("window"), "addEventListener", [$_mb_137("keydown"), $_mb_137((event) => {
      if ($_mb_147($_mb_154($_mb_167($_mb_148(event, "metaKey"), () => $_mb_148(event, "ctrlKey")), () => $_mb_150($_mb_151($_mb_146($_mb_148(event, "key"), "toLowerCase", []), $_mb_137("k")))))) {
        $_mb_146(event, "preventDefault", []);
        $_mb_334();
      } else {
        if ($_mb_147($_mb_154($_mb_150($_mb_151($_mb_148(event, "key"), $_mb_137("/"))), () => $_mb_150(!$_mb_147($_mb_146($_mb_159([$_mb_137("INPUT"), $_mb_137("TEXTAREA")]), "includes", [$_mb_148($_mb_148($_mb_139("document"), "activeElement"), "tagName")])))))) {
          $_mb_146(event, "preventDefault", []);
          $_mb_334();
        } else {
          if ($_mb_147($_mb_150($_mb_151($_mb_148(event, "key"), $_mb_137("Escape"))))) {
            $_mb_314();
            $_mb_311();
          }
        }
      }
      return $_mb_152();
    })]);
    return $_mb_152();
  }
  function $_mb_340(_state) {
    let _tmp$2 = _state;
    _L: while (true) {
      const _state$2 = _tmp$2;
      switch (_state$2.$tag) {
        case 0: {
          return new $_mb_54(new $_mb_47($_mb_152()));
        }
        case 1: {
          const _$42$try$47$433 = _state$2;
          const _try_err = _$42$try$47$433._0;
          if (_try_err.$tag === 3) {
            return new $_mb_53(_try_err);
          } else {
            const error = $_mb_157("Error", [$_mb_137($_mb_124(_try_err))]);
            $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-loading]")]), "hidden", $_mb_150(true));
            $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-error]")]), "hidden", $_mb_150(false));
            $_mb_149($_mb_138($_mb_164, [$_mb_137("[data-error-message]")]), "textContent", $_mb_147($_mb_146($_mb_275($_mb_139("Error"), "prototype"), "isPrototypeOf", [error])) ? $_mb_148(error, "message") : $_mb_137("Unknown coursebook error."));
            _tmp$2 = new $_mb_109(undefined);
            continue _L;
          }
        }
        default: {
          let _err;
          _L$2: {
            _L$3: {
              const _bind$3 = $_mb_278($_mb_322);
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                _ok._0;
              } else {
                const _err$2 = _bind$3;
                _err = _err$2._0;
                break _L$3;
              }
              break _L$2;
            }
            _tmp$2 = new $_mb_110(_err);
            continue _L;
          }
          let _err$2;
          _L$3: {
            _L$4: {
              const _bind$3 = $_mb_278($_mb_339);
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                _ok._0;
              } else {
                const _err$3 = _bind$3;
                _err$2 = _err$3._0;
                break _L$4;
              }
              break _L$3;
            }
            _tmp$2 = new $_mb_110(_err$2);
            continue _L;
          }
          const page_id = $_mb_309();
          $_mb_146($_mb_139("history"), "replaceState", [$_mb_145(new $_mb_0([{ _0: "page", _1: page_id }], 1)), $_mb_137(""), $_mb_308(page_id, $_mb_146($_mb_148($_mb_148($_mb_139("window"), "location"), "hash"), "replace", [$_mb_157("RegExp", [$_mb_137("^#"), $_mb_137("")]), $_mb_137("")]))]);
          let _err$3;
          _L$4: {
            _L$5: {
              const _bind$3 = $_mb_278(() => $_mb_321(page_id, $_mb_152()));
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                _ok._0;
              } else {
                const _err$4 = _bind$3;
                _err$3 = _err$4._0;
                break _L$5;
              }
              break _L$4;
            }
            _tmp$2 = new $_mb_110(_err$3);
            continue _L;
          }
          _tmp$2 = new $_mb_109(undefined);
          continue _L;
        }
      }
    }
  }
  function $_mb_341() {
    return $_mb_173($_mb_279((_cont, _err_cont) => {
      let _err;
      _L: {
        const _bind$3 = $_mb_292($_mb_307(), (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = $_mb_340(new $_mb_111(_cont_param));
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
            const _bind$4 = $_mb_340(new $_mb_110(_cont_param));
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
          return $_mb_340(new $_mb_111(_payload));
        } else {
          return new $_mb_54($_mb_46);
        }
      }
      return $_mb_340(new $_mb_110(_err));
    }));
  }
  (() => {
    $_mb_341();
  })();
})();
