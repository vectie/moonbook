// Generated from ui/rabbita-book/browser/welcome by moon run build-browser.mbtx (ui/rabbita-book)
(() => {
  function $_mb_0(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  var $_mb_1 = () => globalThis;
  var $_mb_2 = (obj, key) => obj[key];
  var $_mb_3 = (obj, key, value) => { obj[key] = value };
  var $_mb_4 = (self, args) => self(...args);
  var $_mb_5 = (self, key, args) => self[key](...args);
  var $_mb_6 = (self, args) => new self(...args);
  var $_mb_7 = () => new Object();
  var $_mb_8 = (n) => Object.is(n, null);
  var $_mb_9 = (n) => Object.is(n, undefined);
  function $_mb_10(param0, param1) {
    this.buf = param0;
    this.len = param1;
  }
  var $_mb_11 = $_mb_1();
  function $_mb_12(len) {
    return new $_mb_0(new Array(len), len);
  }
  function $_mb_13(self, key) {
    return $_mb_2(self, key);
  }
  function $_mb_14(self, key) {
    return $_mb_2(self, key);
  }
  function $_mb_15(self, key) {
    return $_mb_2(self, key);
  }
  function $_mb_16(self, index) {
    return $_mb_2(self, index);
  }
  function $_mb_17(self, key, value) {
    $_mb_3(self, key, value);
  }
  function $_mb_18(self, args) {
    return $_mb_4(self, args);
  }
  function $_mb_19(self, args) {
    return $_mb_4(self, args);
  }
  function $_mb_20(self, key, args) {
    return $_mb_5(self, key, args);
  }
  function $_mb_21(self, key, args) {
    return $_mb_5(self, key, args);
  }
  function $_mb_22(self, args) {
    return $_mb_6(self, args);
  }
  function $_mb_23(self, key, value) {
    $_mb_3(self, key, value);
  }
  function $_mb_24(target, key) {
    return $_mb_15(target, key);
  }
  function $_mb_25(target, key) {
    return $_mb_14(target, key);
  }
  function $_mb_26(v) {
    return !$_mb_8(v) && !$_mb_9(v);
  }
  function $_mb_27(target, name, args) {
    return $_mb_20(target, name, args);
  }
  function $_mb_28(target, name, args) {
    $_mb_27(target, name, args);
  }
  function $_mb_29(name) {
    return $_mb_24($_mb_11, name);
  }
  function $_mb_30(name, args) {
    return $_mb_22($_mb_29(name), args);
  }
  function $_mb_31(item) {
    return item;
  }
  function $_mb_32(item) {
    return item;
  }
  function $_mb_33(item) {
    return item;
  }
  function $_mb_34(fields) {
    const result = $_mb_7();
    const _bind = fields.len;
    const _bind$2 = fields.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const _foreach_element = _bind$2[_];
        const _key = _foreach_element._0;
        const _value = _foreach_element._1;
        $_mb_23(result, _key, _value);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return result;
  }
  function $_mb_35(item) {
    return $_mb_18($_mb_29("String"), [item]);
  }
  function $_mb_36(item) {
    return $_mb_21($_mb_29("Array"), "isArray", [item]);
  }
  function $_mb_37(item, limit) {
    if (!$_mb_36(item)) {
      return new $_mb_0([], 0);
    }
    const n = $_mb_13(item, "length");
    const _p = n < limit ? n : limit;
    if (_p <= 0) {
      return new $_mb_0([], 0);
    } else {
      const _p$2 = $_mb_12(_p);
      let _tmp = 0;
      while (true) {
        const _p$3 = _tmp;
        if (_p$3 < _p) {
          const _p$4 = $_mb_16(item, _p$3);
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
  function $_mb_38(item) {
    return $_mb_19($_mb_29("Number"), [item]);
  }
  function $_mb_39(value) {
    return $_mb_37($_mb_27($_mb_29("Array"), "from", [value]), 2147483647);
  }
  function $_mb_40(node) {
    $_mb_28($_mb_24(node, "classList"), "add", [$_mb_32("is-visible")]);
  }
  function $_mb_41(value) {
    return $_mb_35($_mb_27($_mb_33(value), "toFixed", [$_mb_31(2)]));
  }
  function $_mb_42(node) {
    const style = $_mb_24(node, "style");
    const on_move = (event) => {
      const rect = $_mb_27(node, "getBoundingClientRect", []);
      const x = ($_mb_38($_mb_24(event, "clientX")) - $_mb_38($_mb_24(rect, "left"))) / $_mb_38($_mb_24(rect, "width")) - 0.5;
      const y = ($_mb_38($_mb_24(event, "clientY")) - $_mb_38($_mb_24(rect, "top"))) / $_mb_38($_mb_24(rect, "height")) - 0.5;
      $_mb_17(style, "transform", `perspective(1200px) rotateX(${$_mb_41(-y * 5)}deg) rotateY(${$_mb_41(x * 7)}deg) translateY(-2px)`);
    };
    $_mb_28(node, "addEventListener", [$_mb_32("pointermove"), $_mb_32(on_move)]);
    $_mb_28(node, "addEventListener", [$_mb_32("pointerleave"), $_mb_32(() => {
      $_mb_17(style, "transform", "");
    })]);
  }
  function $_mb_43(entries, observer) {
    const _bind = $_mb_39(entries);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const entry = _bind$3[_];
        if ($_mb_25(entry, "isIntersecting")) {
          const node = $_mb_24(entry, "target");
          $_mb_40(node);
          $_mb_28(observer, "unobserve", [node]);
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
  function $_mb_44() {
    const window = $_mb_29("window");
    const doc = $_mb_29("document");
    const reduced = $_mb_25($_mb_27(window, "matchMedia", [$_mb_32("(prefers-reduced-motion: reduce)")]), "matches");
    const nodes = $_mb_27(doc, "querySelectorAll", [$_mb_32(".reveal")]);
    if (!reduced && $_mb_26($_mb_24(window, "IntersectionObserver"))) {
      const observer = $_mb_30("IntersectionObserver", [$_mb_32($_mb_43), $_mb_34(new $_mb_10([{ _0: "threshold", _1: $_mb_33(0.16) }], 1))]);
      const _bind = $_mb_39(nodes);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const node = _bind$3[_];
          $_mb_28(observer, "observe", [node]);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    } else {
      const _bind = $_mb_39(nodes);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const node = _bind$3[_];
          $_mb_40(node);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    if (!reduced) {
      const _bind = $_mb_39($_mb_27(doc, "querySelectorAll", [$_mb_32(".tilt")]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const node = _bind$3[_];
          $_mb_42(node);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    return reduced;
  }
  (() => {
    $_mb_44();
  })();
})();
