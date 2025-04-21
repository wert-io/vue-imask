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
exports.extractOptionsFromProps = void 0;
function extractOptionsFromProps(props, exclude) {
    props = __assign({}, props);
    // keep only defined props
    Object.keys(props)
        .forEach(function (prop) {
        if (props[prop] === undefined || exclude.includes(prop))
            delete props[prop];
    });
    return props;
}
exports.extractOptionsFromProps = extractOptionsFromProps;
