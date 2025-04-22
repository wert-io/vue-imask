import { c as commonjsGlobal, g as getDefaultExportFromCjs, u as utils } from './utils-DfWz6C_l.js';
import require$$0 from 'vue-demi';
import { a as props } from './props-BIn8m4Kk.js';
import { c as composable } from './composable-DjeFGwRs.js';
import require$$1 from 'imask/esm/imask';

var component3Composition = {};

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
  var vue_demi_1 = require$$0;
  var props_1 = props;
  var composable_1 = composable;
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
var Component3 = /*@__PURE__*/getDefaultExportFromCjs(component3Composition);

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
  var vue_demi_1 = require$$0;
  var imask_1 = require$$1;
  var props_1 = props;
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
var Component2 = /*@__PURE__*/getDefaultExportFromCjs(component2);

export { Component3 as C, Component2 as a, component2 as b, component3Composition as c };
