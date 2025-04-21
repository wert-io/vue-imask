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
var imask_1 = require("imask");
var vue_demi_1 = require("vue-demi");
var props_1 = require("./props");
var utils_1 = require("./utils");
// order does matter = priority
var VALUE_PROPS = ['typed', 'unmasked', 'value', 'modelValue'];
exports["default"] = (0, vue_demi_1.defineComponent)({
    name: 'imask-input',
    inheritAttrs: false,
    props: __assign({ 
        // plugin
        modelValue: String, value: String, unmasked: String, typed: Object }, props_1["default"]),
    emits: [
        'update:modelValue',
        'update:value',
        'update:unmasked',
        'update:typed',
        'accept',
        'accept:value',
        'accept:unmasked',
        'accept:typed',
        'complete',
        'complete:value',
        'complete:unmasked',
        'complete:typed',
    ],
    data: function () {
        return {};
    },
    render: function () {
        var _this = this;
        var data = __assign(__assign({}, this.$attrs), { modelValue: this.maskRef ? this.maskRef.value : this.modelValue });
        // TODO should this somehow work at all?
        delete data.value;
        if (!this.$props.mask) {
            data.onInput = function (event) { return _this.$emit('update:modelValue', event.target.value); };
        }
        return (0, vue_demi_1.h)('input', data);
    },
    mounted: function () {
        if (!this.$props.mask)
            return;
        this._initMask();
    },
    destroyed: function () {
        this._destroyMask();
    },
    computed: {
        maskOptions: function () {
            return (0, utils_1.extractOptionsFromProps)(this.$props, VALUE_PROPS);
        }
    },
    watch: {
        '$props': {
            handler: function (props) {
                var maskOptions = this.maskOptions;
                if (maskOptions.mask) {
                    if (this.maskRef) {
                        this.maskRef.updateOptions(maskOptions);
                        var cprop = this._getMaskProps()[0];
                        if (cprop)
                            this._updateValue();
                    }
                    else {
                        this._initMask();
                    }
                }
                else {
                    this._destroyMask();
                    if ('modelValue' in props)
                        this.$el.value = props.modelValue;
                }
            },
            deep: true
        }
    },
    methods: {
        _getMaskProps: function () {
            var cprop = this._getComponentMaskProp();
            return [cprop, this._getMaskPropFromComponent(cprop)];
        },
        _getComponentMaskProp: function () {
            var _this = this;
            return VALUE_PROPS.find(function (prop) { return prop in _this.$props; }) || 'value';
        },
        _getMaskPropFromComponent: function (componentProp) {
            switch (componentProp) {
                case 'unmasked': return 'unmaskedValue';
                case 'typed': return 'typedValue';
                default: return 'value';
            }
        },
        _updateValue: function () {
            if (!this.maskRef)
                return;
            var _a = this._getMaskProps(), cprop = _a[0], mprop = _a[1];
            this.maskRef[mprop] = this[cprop] == null && cprop !== 'typed' ? '' : this[cprop];
            if (this.$props[cprop] !== this.maskRef[mprop])
                this._onAccept();
        },
        _onAccept: function () {
            var typedValue = this.maskRef.typedValue;
            var unmaskedValue = this.maskRef.unmaskedValue;
            var value = this.maskRef.value;
            this.$emit('update:modelValue', value);
            this.$emit('update:value', value);
            this.$emit('accept', value);
            this.$emit('accept:value', value);
            this.$emit('update:unmasked', unmaskedValue);
            this.$emit('accept:unmasked', unmaskedValue);
            this.$emit('update:typed', typedValue);
            this.$emit('accept:typed', typedValue);
        },
        _onComplete: function () {
            var typedValue = this.maskRef.typedValue;
            var unmaskedValue = this.maskRef.unmaskedValue;
            var value = this.maskRef.value;
            this.$emit('complete', value);
            this.$emit('complete:value', value);
            this.$emit('complete:unmasked', unmaskedValue);
            this.$emit('complete:typed', typedValue);
        },
        _initMask: function () {
            this.maskRef = (0, imask_1["default"])(this.$el, this.maskOptions)
                .on('accept', this._onAccept.bind(this))
                .on('complete', this._onComplete.bind(this));
            this._updateValue();
        },
        _destroyMask: function () {
            if (this.maskRef) {
                this.maskRef.destroy();
                delete this.maskRef;
            }
        }
    }
});
