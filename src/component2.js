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
var imask_1 = require("imask");
var props_1 = require("./props");
var utils_1 = require("./utils");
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
            data.on.input = function (event) { return _this.$emit('input', event.target.value); };
        }
        else {
            delete data.on.input;
        }
        return createElement('input', data);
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
                        if ('value' in props)
                            this._updateValue();
                    }
                    else {
                        this._initMask(maskOptions);
                        if (props.value !== this._maskValue())
                            this._onAccept();
                    }
                }
                else {
                    this._destroyMask();
                    if ('value' in props)
                        this.$el.value = props.value;
                }
            },
            deep: true
        }
    },
    methods: {
        _maskValue: function () {
            var _a, _b, _c;
            if (this.unmask === 'typed')
                return (_a = this.maskRef) === null || _a === void 0 ? void 0 : _a.typedValue;
            if (this.unmask)
                return (_b = this.maskRef) === null || _b === void 0 ? void 0 : _b.unmaskedValue;
            return (_c = this.maskRef) === null || _c === void 0 ? void 0 : _c.value;
        },
        _updateValue: function () {
            if (!this.maskRef)
                return;
            var value = this.value == null && this.unmask !== 'typed' ? '' : this.value;
            if (this.unmask === 'typed')
                this.maskRef.typedValue = value;
            else if (this.unmask)
                this.maskRef.unmaskedValue = value;
            else
                this.maskRef.value = value;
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
            if (!maskOptions)
                maskOptions = this.maskOptions;
            this.maskRef = (0, imask_1["default"])(this.$el, maskOptions)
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
    },
    props: __assign({ value: {}, unmask: {
            validator: function (value) { return value === 'typed' || typeof value === 'boolean'; }
        } }, props_1["default"])
});
