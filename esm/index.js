import 'imask/esm';
export { default as IMask } from 'imask/esm/imask';
import { g as getDefaultExportFromCjs } from './utils-DfWz6C_l.js';
import require$$0 from 'vue-demi';
import { c as component3Composition, b as component2 } from './component2-CmM1hvKK.js';
import require$$1 from 'imask/esm/imask';
export { u as useIMask } from './composable-DjeFGwRs.js';
export { p as IMaskProps } from './props-BIn8m4Kk.js';

var component$1 = {};

(function (exports) {

  exports.__esModule = true;
  var vue_demi_1 = require$$0;
  var component3_composition_1 = component3Composition;
  var component2_1 = component2;
  exports["default"] = vue_demi_1.isVue3 ? component3_composition_1["default"] : component2_1["default"];
})(component$1);
var component = /*@__PURE__*/getDefaultExportFromCjs(component$1);

var directive$1 = {};

(function (exports) {

  var _a;
  exports.__esModule = true;
  var imask_1 = require$$1;
  var vue_demi_1 = require$$0;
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

export { component as IMaskComponent, directive as IMaskDirective };
