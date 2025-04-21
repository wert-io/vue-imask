(function (global, factory) {
	typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports, require('imask'), require('vue-demi')) :
	typeof define === 'function' && define.amd ? define(['exports', 'imask', 'vue-demi'], factory) :
	(global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global.VueIMask = {}, global.IMask, global.VueDemi));
})(this, (function (exports, require$$1, require$$0) { 'use strict';

	function _interopDefault (e) { return e && e.__esModule ? e : { default: e }; }

	var require$$1__default = /*#__PURE__*/_interopDefault(require$$1);
	var require$$0__default = /*#__PURE__*/_interopDefault(require$$0);

	var commonjsGlobal = typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : typeof global !== 'undefined' ? global : typeof self !== 'undefined' ? self : {};

	function getDefaultExportFromCjs (x) {
		return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default') ? x['default'] : x;
	}

	var component$1 = {};

	var component3Composition = {};

	var props$1 = {};

	(function (exports) {

	  exports.__esModule = true;
	  exports["default"] = {
	    // common
	    mask: undefined,
	    prepare: Function,
	    prepareChar: Function,
	    validate: Function,
	    commit: Function,
	    overwrite: {
	      type: Boolean,
	      required: false,
	      "default": undefined
	    },
	    eager: {
	      required: false,
	      "default": undefined,
	      validator: function (value) {
	        return ['append', 'remove'].includes(value) || typeof value === 'boolean';
	      }
	    },
	    skipInvalid: {
	      type: Boolean,
	      required: false,
	      "default": undefined
	    },
	    // pattern
	    placeholderChar: String,
	    displayChar: String,
	    lazy: {
	      type: Boolean,
	      required: false,
	      "default": undefined
	    },
	    definitions: Object,
	    blocks: Object,
	    // enum
	    "enum": Array,
	    // range
	    maxLength: Number,
	    from: Number,
	    to: Number,
	    // date
	    pattern: String,
	    format: Function,
	    parse: Function,
	    autofix: {
	      required: false,
	      "default": undefined,
	      validator: function (value) {
	        return value === 'pad' || typeof value === 'boolean';
	      }
	    },
	    // number
	    radix: String,
	    thousandsSeparator: String,
	    mapToRadix: Array,
	    scale: Number,
	    normalizeZeros: {
	      type: Boolean,
	      required: false,
	      "default": undefined
	    },
	    padFractionalZeros: {
	      type: Boolean,
	      required: false,
	      "default": undefined
	    },
	    min: [Number, Date],
	    max: [Number, Date],
	    // dynamic
	    dispatch: Function
	  };
	})(props$1);
	var props = /*@__PURE__*/getDefaultExportFromCjs(props$1);

	var composable$1 = {};

	var utils = {};

	var __assign = commonjsGlobal && commonjsGlobal.__assign || function () {
	  __assign = Object.assign || function (t) {
	    for (var s, i = 1, n = arguments.length; i < n; i++) {
	      s = arguments[i];
	      for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
	    }
	    return t;
	  };
	  return __assign.apply(this, arguments);
	};
	utils.__esModule = true;
	utils.extractOptionsFromProps = void 0;
	function extractOptionsFromProps(props, exclude) {
	  props = __assign({}, props);
	  // keep only defined props
	  Object.keys(props).forEach(function (prop) {
	    if (props[prop] === undefined || exclude.includes(prop)) delete props[prop];
	  });
	  return props;
	}
	utils.extractOptionsFromProps = extractOptionsFromProps;

	(function (exports) {

	  var __spreadArray = commonjsGlobal && commonjsGlobal.__spreadArray || function (to, from, pack) {
	    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
	      if (ar || !(i in from)) {
	        if (!ar) ar = Array.prototype.slice.call(from, 0, i);
	        ar[i] = from[i];
	      }
	    }
	    return to.concat(ar || Array.prototype.slice.call(from));
	  };
	  exports.__esModule = true;
	  var vue_demi_1 = require$$0__default.default;
	  var imask_1 = require$$1__default.default;
	  var utils_1 = utils;
	  var VALUE_PROPS = ['typed', 'unmasked', 'value', 'modelValue'];
	  function useIMask(props, _a) {
	    var _b = _a === void 0 ? {} : _a,
	      emit = _b.emit,
	      onAccept = _b.onAccept,
	      onComplete = _b.onComplete,
	      defaultValue = _b.defaultValue,
	      defaultUnmaskedValue = _b.defaultUnmaskedValue,
	      defaultTypedValue = _b.defaultTypedValue;
	    var el = (0, vue_demi_1.ref)();
	    var mask = (0, vue_demi_1.ref)();
	    var masked = (0, vue_demi_1.ref)('');
	    var unmasked = (0, vue_demi_1.ref)('');
	    var typed = (0, vue_demi_1.ref)();
	    var $el;
	    var $lastAcceptedValue = masked.value;
	    var $lastAcceptedUnmaskedValue = unmasked.value;
	    var $lastAcceptedTypedValue = typed.value;
	    function storeLastAcceptedValues() {
	      $lastAcceptedTypedValue = typed.value = mask.value.typedValue;
	      $lastAcceptedUnmaskedValue = unmasked.value = mask.value.unmaskedValue;
	      $lastAcceptedValue = masked.value = mask.value.value;
	    }
	    function _onAccept(event) {
	      storeLastAcceptedValues();
	      if (emit) {
	        emit('accept', masked.value, event);
	        emit('accept:masked', masked.value, event);
	        emit('accept:typed', typed.value, event);
	        emit('accept:unmasked', unmasked.value, event);
	      }
	      onAccept === null || onAccept === void 0 ? void 0 : onAccept(event);
	    }
	    function _onComplete(event) {
	      if (emit) {
	        emit('complete', mask.value.value, event);
	        emit('complete:masked', mask.value.value, event);
	        emit('complete:typed', mask.value.typedValue, event);
	        emit('complete:unmasked', mask.value.unmaskedValue, event);
	      }
	      onComplete === null || onComplete === void 0 ? void 0 : onComplete(event);
	    }
	    var updateUnmaskedValue = function () {
	      if (!mask.value || unmasked.value === undefined) return;
	      if ($lastAcceptedUnmaskedValue !== unmasked.value) {
	        mask.value.unmaskedValue = unmasked.value;
	        if (mask.value.unmaskedValue !== unmasked.value) _onAccept();
	      }
	      $lastAcceptedUnmaskedValue = undefined;
	    };
	    (0, vue_demi_1.watch)(unmasked, updateUnmaskedValue);
	    var updateMaskedValue = function () {
	      if (!mask.value || masked.value === undefined) return;
	      if ($lastAcceptedValue !== masked.value) {
	        mask.value.value = masked.value;
	        if (mask.value.value !== masked.value) _onAccept();
	      }
	      $lastAcceptedValue = undefined;
	    };
	    (0, vue_demi_1.watch)(masked, updateMaskedValue);
	    var updateTypedValue = function () {
	      if (!mask.value || typed.value === undefined) return;
	      if ($lastAcceptedTypedValue !== typed.value) {
	        mask.value.typedValue = typed.value;
	        if (!mask.value.masked.typedValueEquals(typed.value)) _onAccept();
	      }
	      $lastAcceptedTypedValue = undefined;
	    };
	    (0, vue_demi_1.watch)(typed, updateTypedValue);
	    function _initMask() {
	      $el = el.value;
	      var $props = (0, utils_1.extractOptionsFromProps)(props, VALUE_PROPS);
	      if (!$el || !($props === null || $props === void 0 ? void 0 : $props.mask)) return;
	      mask.value = (0, imask_1["default"])($el, $props);
	      if (defaultValue !== undefined) masked.value = defaultValue;
	      if (defaultUnmaskedValue !== undefined) unmasked.value = defaultUnmaskedValue;
	      if (defaultTypedValue !== undefined) typed.value = defaultTypedValue;
	      updateUnmaskedValue();
	      updateMaskedValue();
	      updateTypedValue();
	      storeLastAcceptedValues();
	      mask.value.on('accept', _onAccept).on('complete', _onComplete);
	    }
	    function _destroyMask() {
	      var _a;
	      (_a = mask.value) === null || _a === void 0 ? void 0 : _a.destroy();
	      mask.value = undefined;
	    }
	    (0, vue_demi_1.onMounted)(_initMask);
	    (0, vue_demi_1.onUnmounted)(_destroyMask);
	    (0, vue_demi_1.watch)(__spreadArray([el], Object.keys(props).filter(function (prop) {
	      return !VALUE_PROPS.includes(prop);
	    }).map(function (prop) {
	      return function () {
	        return props[prop];
	      };
	    }), true), function () {
	      var $newEl = el.value;
	      var $props = (0, utils_1.extractOptionsFromProps)(props, VALUE_PROPS);
	      if (!($props === null || $props === void 0 ? void 0 : $props.mask) || $newEl !== $el) _destroyMask();
	      if ($newEl) {
	        if (!mask.value) {
	          _initMask();
	        } else {
	          mask.value.updateOptions($props);
	        }
	      }
	    });
	    return {
	      el: el,
	      mask: (0, vue_demi_1.readonly)(mask),
	      masked: masked,
	      unmasked: unmasked,
	      typed: typed
	    };
	  }
	  exports["default"] = useIMask;
	})(composable$1);
	var composable = /*@__PURE__*/getDefaultExportFromCjs(composable$1);

	(function (exports) {

	  var __assign = commonjsGlobal && commonjsGlobal.__assign || function () {
	    __assign = Object.assign || function (t) {
	      for (var s, i = 1, n = arguments.length; i < n; i++) {
	        s = arguments[i];
	        for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
	      }
	      return t;
	    };
	    return __assign.apply(this, arguments);
	  };
	  exports.__esModule = true;
	  var vue_demi_1 = require$$0__default.default;
	  var props_1 = props$1;
	  var composable_1 = composable$1;
	  exports["default"] = (0, vue_demi_1.defineComponent)({
	    name: 'imask-input',
	    inheritAttrs: false,
	    props: __assign({
	      // plugin
	      modelValue: String,
	      value: String,
	      unmasked: String,
	      typed: {
	        validator: function () {
	          return true;
	        }
	      }
	    }, props_1["default"]),
	    emits: ['update:modelValue', 'update:masked', 'update:value', 'update:unmasked', 'update:typed', 'accept', 'accept:value', 'accept:masked', 'accept:unmasked', 'accept:typed', 'complete', 'complete:value', 'complete:masked', 'complete:unmasked', 'complete:typed'],
	    setup: function (props, _a) {
	      var attrs = _a.attrs,
	        emit = _a.emit;
	      var _b = (0, composable_1["default"])(props, {
	          emit: emit,
	          onAccept: function (event) {
	            // emit more events
	            var v = masked.value;
	            emit('accept:value', v, event);
	            emit('update:value', v, event);
	            emit('update:masked', v, event);
	            emit('update:modelValue', v, event);
	            emit('update:unmasked', unmasked.value, event);
	            emit('update:typed', typed.value, event);
	          },
	          onComplete: function (event) {
	            emit('complete:value', masked.value, event);
	          }
	        }),
	        el = _b.el,
	        mask = _b.mask,
	        masked = _b.masked,
	        unmasked = _b.unmasked,
	        typed = _b.typed;
	      var pvalue = (0, vue_demi_1.toRef)(props, 'value');
	      var pmodelValue = (0, vue_demi_1.toRef)(props, 'modelValue');
	      var punmasked = (0, vue_demi_1.toRef)(props, 'unmasked');
	      var ptyped = (0, vue_demi_1.toRef)(props, 'typed');
	      masked.value = pmodelValue.value || pvalue.value || '';
	      unmasked.value = punmasked.value || '';
	      typed.value = ptyped.value;
	      (0, vue_demi_1.watch)(pvalue, function (v) {
	        return masked.value = v;
	      });
	      (0, vue_demi_1.watch)(pmodelValue, function (v) {
	        return masked.value = v;
	      });
	      (0, vue_demi_1.watch)(punmasked, function (v) {
	        return unmasked.value = v;
	      });
	      (0, vue_demi_1.watch)(ptyped, function (v) {
	        return typed.value = v;
	      });
	      return function () {
	        // TODO type?
	        var data = __assign(__assign({}, attrs), {
	          value: props.value != null ? props.value : props.modelValue != null ? props.modelValue : mask.value ? mask.value.displayValue : '',
	          ref: el
	        });
	        if (!props.mask) {
	          data.onInput = function (event) {
	            emit('update:modelValue', event.target.value);
	            emit('update:value', event.target.value);
	          };
	        }
	        return (0, vue_demi_1.h)('input', data);
	      };
	    }
	  });
	})(component3Composition);

	var component2 = {};

	(function (exports) {

	  var __assign = commonjsGlobal && commonjsGlobal.__assign || function () {
	    __assign = Object.assign || function (t) {
	      for (var s, i = 1, n = arguments.length; i < n; i++) {
	        s = arguments[i];
	        for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
	      }
	      return t;
	    };
	    return __assign.apply(this, arguments);
	  };
	  exports.__esModule = true;
	  var vue_demi_1 = require$$0__default.default;
	  var imask_1 = require$$1__default.default;
	  var props_1 = props$1;
	  var utils_1 = utils;
	  exports["default"] = vue_demi_1.Vue2 === null || vue_demi_1.Vue2 === void 0 ? void 0 : vue_demi_1.Vue2.extend({
	    name: 'imask-input',
	    data: function () {
	      return {};
	    },
	    render: function (createElement) {
	      var _this = this;
	      var data = {
	        domProps: {
	          value: this.maskRef ? this.maskRef.value : this.value
	        },
	        on: __assign({}, this.$listeners)
	      };
	      // if there is no mask use default input event
	      if (!this.$props.mask) {
	        data.on.input = function (event) {
	          return _this.$emit('input', event.target.value);
	        };
	      } else {
	        delete data.on.input;
	      }
	      return createElement('input', data);
	    },
	    mounted: function () {
	      if (!this.$props.mask) return;
	      this._initMask();
	    },
	    destroyed: function () {
	      this._destroyMask();
	    },
	    computed: {
	      maskOptions: function () {
	        return (0, utils_1.extractOptionsFromProps)(this.$props, ['value', 'unmask']);
	      }
	    },
	    watch: {
	      '$props': {
	        handler: function (props) {
	          var maskOptions = this.maskOptions;
	          if (maskOptions.mask) {
	            if (this.maskRef) {
	              this.maskRef.updateOptions(maskOptions);
	              if ('value' in props) this._updateValue();
	            } else {
	              this._initMask(maskOptions);
	              if (props.value !== this._maskValue()) this._onAccept();
	            }
	          } else {
	            this._destroyMask();
	            if ('value' in props) this.$el.value = props.value;
	          }
	        },
	        deep: true
	      }
	    },
	    methods: {
	      _maskValue: function () {
	        var _a, _b, _c;
	        if (this.unmask === 'typed') return (_a = this.maskRef) === null || _a === void 0 ? void 0 : _a.typedValue;
	        if (this.unmask) return (_b = this.maskRef) === null || _b === void 0 ? void 0 : _b.unmaskedValue;
	        return (_c = this.maskRef) === null || _c === void 0 ? void 0 : _c.value;
	      },
	      _updateValue: function () {
	        if (!this.maskRef) return;
	        var value = this.value == null && this.unmask !== 'typed' ? '' : this.value;
	        if (this.unmask === 'typed') this.maskRef.typedValue = value;else if (this.unmask) this.maskRef.unmaskedValue = value;else this.maskRef.value = value;
	      },
	      _onAccept: function () {
	        var val = this._maskValue();
	        this.$emit('input', val);
	        this.$emit('accept', val);
	      },
	      _onComplete: function () {
	        this.$emit('complete', this._maskValue());
	      },
	      _initMask: function (maskOptions) {
	        if (!maskOptions) maskOptions = this.maskOptions;
	        this.maskRef = (0, imask_1["default"])(this.$el, maskOptions).on('accept', this._onAccept.bind(this)).on('complete', this._onComplete.bind(this));
	        this._updateValue();
	      },
	      _destroyMask: function () {
	        if (this.maskRef) {
	          this.maskRef.destroy();
	          delete this.maskRef;
	        }
	      }
	    },
	    props: __assign({
	      value: {},
	      unmask: {
	        validator: function (value) {
	          return value === 'typed' || typeof value === 'boolean';
	        }
	      }
	    }, props_1["default"])
	  });
	})(component2);

	(function (exports) {

	  exports.__esModule = true;
	  var vue_demi_1 = require$$0__default.default;
	  var component3_composition_1 = component3Composition;
	  var component2_1 = component2;
	  exports["default"] = vue_demi_1.isVue3 ? component3_composition_1["default"] : component2_1["default"];
	})(component$1);
	var component = /*@__PURE__*/getDefaultExportFromCjs(component$1);

	var directive$1 = {};

	(function (exports) {

	  var _a;
	  exports.__esModule = true;
	  var imask_1 = require$$1__default.default;
	  var vue_demi_1 = require$$0__default.default;
	  exports["default"] = (_a = {
	    name: 'imask'
	  }, _a[vue_demi_1.isVue3 ? 'beforeMount' : 'bind'] = function (el, _a) {
	    var options = _a.value;
	    if (!options) return;
	    initMask(el, options);
	  }, _a[vue_demi_1.isVue3 ? 'updated' : 'update'] = function (el, _a) {
	    var options = _a.value;
	    if (options) {
	      if (el.maskRef) {
	        el.maskRef.updateOptions(options);
	        if (el.value !== el.maskRef.value) el.maskRef._onChange();
	      } else initMask(el, options);
	    } else {
	      destroyMask(el);
	    }
	  }, _a[vue_demi_1.isVue3 ? 'unmounted' : 'unbind'] = function (el) {
	    destroyMask(el);
	  }, _a);
	  function fireEvent(el, eventName, data) {
	    var e = document.createEvent('CustomEvent');
	    e.initCustomEvent(eventName, true, true, data);
	    el.dispatchEvent(e);
	  }
	  function initMask(el, opts) {
	    el.maskRef = (0, imask_1["default"])(el, opts).on('accept', function () {
	      return fireEvent(el, 'accept', el.maskRef);
	    }).on('complete', function () {
	      return fireEvent(el, 'complete', el.maskRef);
	    });
	  }
	  function destroyMask(el) {
	    if (el.maskRef) {
	      el.maskRef.destroy();
	      delete el.maskRef;
	    }
	  }
	})(directive$1);
	var directive = /*@__PURE__*/getDefaultExportFromCjs(directive$1);

	Object.defineProperty(exports, "IMask", {
		enumerable: true,
		get: function () { return require$$1__default.default; }
	});
	exports.IMaskComponent = component;
	exports.IMaskDirective = directive;
	exports.IMaskProps = props;
	exports.useIMask = composable;

}));
//# sourceMappingURL=vue-imask.js.map
