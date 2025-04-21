"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
exports.__esModule = true;
exports.IMaskProps = exports.useIMask = exports.IMaskDirective = exports.IMaskComponent = exports.IMask = void 0;
require("imask");
var imask_1 = require("imask");
__createBinding(exports, imask_1, "default", "IMask");
var component_1 = require("./component");
__createBinding(exports, component_1, "default", "IMaskComponent");
var directive_1 = require("./directive");
__createBinding(exports, directive_1, "default", "IMaskDirective");
var composable_1 = require("./composable");
__createBinding(exports, composable_1, "default", "useIMask");
var props_1 = require("./props");
__createBinding(exports, props_1, "default", "IMaskProps");
