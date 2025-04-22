var commonjsGlobal = typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : typeof global !== 'undefined' ? global : typeof self !== 'undefined' ? self : {};

function getDefaultExportFromCjs (x) {
	return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default') ? x['default'] : x;
}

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
var extractOptionsFromProps_1 = utils.extractOptionsFromProps = void 0;
function extractOptionsFromProps(props, exclude) {
  props = __assign({}, props);
  // keep only defined props
  Object.keys(props).forEach(function (prop) {
    if (props[prop] === undefined || exclude.includes(prop)) delete props[prop];
  });
  return props;
}
extractOptionsFromProps_1 = utils.extractOptionsFromProps = extractOptionsFromProps;

export { commonjsGlobal as c, extractOptionsFromProps_1 as e, getDefaultExportFromCjs as g, utils as u };
