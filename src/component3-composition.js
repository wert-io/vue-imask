"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
exports.__esModule = true;
var vue_demi_1 = require("vue-demi");
var props_1 = require("./props");
var composable_1 = require("./composable");
exports["default"] = (0, vue_demi_1.defineComponent)({
    name: 'imask-input',
    inheritAttrs: false,
    props: __assign({ 
        // plugin
        modelValue: String, value: String, unmasked: String, typed: { validator: function () { return true; } } }, props_1["default"]),
    emits: [
        'update:modelValue',
        'update:masked',
        'update:value',
        'update:unmasked',
        'update:typed',
        'accept',
        'accept:value',
        'accept:masked',
        'accept:unmasked',
        'accept:typed',
        'complete',
        'complete:value',
        'complete:masked',
        'complete:unmasked',
        'complete:typed',
    ],
    setup: function (props, _a) {
        var attrs = _a.attrs, emit = _a.emit;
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
        }), el = _b.el, mask = _b.mask, masked = _b.masked, unmasked = _b.unmasked, typed = _b.typed;
        var pvalue = (0, vue_demi_1.toRef)(props, 'value');
        var pmodelValue = (0, vue_demi_1.toRef)(props, 'modelValue');
        var punmasked = (0, vue_demi_1.toRef)(props, 'unmasked');
        var ptyped = (0, vue_demi_1.toRef)(props, 'typed');
        masked.value = pmodelValue.value || pvalue.value || '';
        unmasked.value = punmasked.value || '';
        typed.value = ptyped.value;
        (0, vue_demi_1.watch)(pvalue, function (v) { return masked.value = v; });
        (0, vue_demi_1.watch)(pmodelValue, function (v) { return masked.value = v; });
        (0, vue_demi_1.watch)(punmasked, function (v) { return unmasked.value = v; });
        (0, vue_demi_1.watch)(ptyped, function (v) { return typed.value = v; });
        return function () {
            // TODO type?
            var data = __assign(__assign({}, attrs), { value: props.value != null ? props.value :
                    props.modelValue != null ? props.modelValue :
                        mask.value ? mask.value.displayValue :
                            '', ref: el });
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
