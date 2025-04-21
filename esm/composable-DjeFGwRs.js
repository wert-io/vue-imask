import { c as commonjsGlobal, u as utils, g as getDefaultExportFromCjs } from './utils-DfWz6C_l.js';
import require$$0 from 'vue-demi';
import require$$1 from 'imask/esm/imask';

var composable = {};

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
  var vue_demi_1 = require$$0;
  var imask_1 = require$$1;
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
})(composable);
var useIMask = /*@__PURE__*/getDefaultExportFromCjs(composable);

export { composable as c, useIMask as u };
