(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push([typeof document === "object" ? document.currentScript : undefined, {

"[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as forEach>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "forEach": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript)");
}),
"[project]/frontend/node_modules/lodash-es/uniqueId.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$toString$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/toString.js [app-client] (ecmascript)");
;
/** Used to generate unique IDs. */ var idCounter = 0;
/**
 * Generates a unique ID. If `prefix` is given, the ID is appended to it.
 *
 * @static
 * @since 0.1.0
 * @memberOf _
 * @category Util
 * @param {string} [prefix=''] The value to prefix the ID with.
 * @returns {string} Returns the unique ID.
 * @example
 *
 * _.uniqueId('contact_');
 * // => 'contact_104'
 *
 * _.uniqueId();
 * // => '105'
 */ function uniqueId(prefix) {
    var id = ++idCounter;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$toString$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(prefix) + id;
}
const __TURBOPACK__default__export__ = uniqueId;
}),
"[project]/frontend/node_modules/lodash-es/uniqueId.js [app-client] (ecmascript) <export default as uniqueId>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "uniqueId": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$uniqueId$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$uniqueId$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/uniqueId.js [app-client] (ecmascript)");
}),
"[project]/frontend/node_modules/lodash-es/flatten.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseFlatten$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseFlatten.js [app-client] (ecmascript)");
;
/**
 * Flattens `array` a single level deep.
 *
 * @static
 * @memberOf _
 * @since 0.1.0
 * @category Array
 * @param {Array} array The array to flatten.
 * @returns {Array} Returns the new flattened array.
 * @example
 *
 * _.flatten([1, [2, [3, [4]], 5]]);
 * // => [1, 2, [3, [4]], 5]
 */ function flatten(array) {
    var length = array == null ? 0 : array.length;
    return length ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseFlatten$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(array, 1) : [];
}
const __TURBOPACK__default__export__ = flatten;
}),
"[project]/frontend/node_modules/lodash-es/flatten.js [app-client] (ecmascript) <export default as flatten>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "flatten": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$flatten$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$flatten$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/flatten.js [app-client] (ecmascript)");
}),
"[project]/frontend/node_modules/lodash-es/_baseMap.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseEach.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArrayLike$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isArrayLike.js [app-client] (ecmascript)");
;
;
/**
 * The base implementation of `_.map` without support for iteratee shorthands.
 *
 * @private
 * @param {Array|Object} collection The collection to iterate over.
 * @param {Function} iteratee The function invoked per iteration.
 * @returns {Array} Returns the new mapped array.
 */ function baseMap(collection, iteratee) {
    var index = -1, result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArrayLike$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(collection) ? Array(collection.length) : [];
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(collection, function(value, key, collection) {
        result[++index] = iteratee(value, key, collection);
    });
    return result;
}
const __TURBOPACK__default__export__ = baseMap;
}),
"[project]/frontend/node_modules/lodash-es/map.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_arrayMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_arrayMap.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseIteratee$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseIteratee.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseMap.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isArray.js [app-client] (ecmascript)");
;
;
;
;
/**
 * Creates an array of values by running each element in `collection` thru
 * `iteratee`. The iteratee is invoked with three arguments:
 * (value, index|key, collection).
 *
 * Many lodash methods are guarded to work as iteratees for methods like
 * `_.every`, `_.filter`, `_.map`, `_.mapValues`, `_.reject`, and `_.some`.
 *
 * The guarded methods are:
 * `ary`, `chunk`, `curry`, `curryRight`, `drop`, `dropRight`, `every`,
 * `fill`, `invert`, `parseInt`, `random`, `range`, `rangeRight`, `repeat`,
 * `sampleSize`, `slice`, `some`, `sortBy`, `split`, `take`, `takeRight`,
 * `template`, `trim`, `trimEnd`, `trimStart`, and `words`
 *
 * @static
 * @memberOf _
 * @since 0.1.0
 * @category Collection
 * @param {Array|Object} collection The collection to iterate over.
 * @param {Function} [iteratee=_.identity] The function invoked per iteration.
 * @returns {Array} Returns the new mapped array.
 * @example
 *
 * function square(n) {
 *   return n * n;
 * }
 *
 * _.map([4, 8], square);
 * // => [16, 64]
 *
 * _.map({ 'a': 4, 'b': 8 }, square);
 * // => [16, 64] (iteration order is not guaranteed)
 *
 * var users = [
 *   { 'user': 'barney' },
 *   { 'user': 'fred' }
 * ];
 *
 * // The `_.property` iteratee shorthand.
 * _.map(users, 'user');
 * // => ['barney', 'fred']
 */ function map(collection, iteratee) {
    var func = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(collection) ? __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_arrayMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] : __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"];
    return func(collection, (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseIteratee$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(iteratee, 3));
}
const __TURBOPACK__default__export__ = map;
}),
"[project]/frontend/node_modules/lodash-es/map.js [app-client] (ecmascript) <export default as map>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "map": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/map.js [app-client] (ecmascript)");
}),
"[project]/frontend/node_modules/lodash-es/_baseRange.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

/* Built-in method references for those with the same name as other `lodash` methods. */ __turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var nativeCeil = Math.ceil, nativeMax = Math.max;
/**
 * The base implementation of `_.range` and `_.rangeRight` which doesn't
 * coerce arguments.
 *
 * @private
 * @param {number} start The start of the range.
 * @param {number} end The end of the range.
 * @param {number} step The value to increment or decrement by.
 * @param {boolean} [fromRight] Specify iterating from right to left.
 * @returns {Array} Returns the range of numbers.
 */ function baseRange(start, end, step, fromRight) {
    var index = -1, length = nativeMax(nativeCeil((end - start) / (step || 1)), 0), result = Array(length);
    while(length--){
        result[fromRight ? length : ++index] = start;
        start += step;
    }
    return result;
}
const __TURBOPACK__default__export__ = baseRange;
}),
"[project]/frontend/node_modules/lodash-es/_isIterateeCall.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$eq$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/eq.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArrayLike$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isArrayLike.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_isIndex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_isIndex.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isObject.js [app-client] (ecmascript)");
;
;
;
;
/**
 * Checks if the given arguments are from an iteratee call.
 *
 * @private
 * @param {*} value The potential iteratee value argument.
 * @param {*} index The potential iteratee index or key argument.
 * @param {*} object The potential iteratee object argument.
 * @returns {boolean} Returns `true` if the arguments are from an iteratee call,
 *  else `false`.
 */ function isIterateeCall(value, index, object) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object)) {
        return false;
    }
    var type = typeof index;
    if (type == 'number' ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArrayLike$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_isIndex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(index, object.length) : type == 'string' && index in object) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$eq$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object[index], value);
    }
    return false;
}
const __TURBOPACK__default__export__ = isIterateeCall;
}),
"[project]/frontend/node_modules/lodash-es/_trimmedEndIndex.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

/** Used to match a single whitespace character. */ __turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var reWhitespace = /\s/;
/**
 * Used by `_.trim` and `_.trimEnd` to get the index of the last non-whitespace
 * character of `string`.
 *
 * @private
 * @param {string} string The string to inspect.
 * @returns {number} Returns the index of the last non-whitespace character.
 */ function trimmedEndIndex(string) {
    var index = string.length;
    while(index-- && reWhitespace.test(string.charAt(index))){}
    return index;
}
const __TURBOPACK__default__export__ = trimmedEndIndex;
}),
"[project]/frontend/node_modules/lodash-es/_baseTrim.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_trimmedEndIndex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_trimmedEndIndex.js [app-client] (ecmascript)");
;
/** Used to match leading whitespace. */ var reTrimStart = /^\s+/;
/**
 * The base implementation of `_.trim`.
 *
 * @private
 * @param {string} string The string to trim.
 * @returns {string} Returns the trimmed string.
 */ function baseTrim(string) {
    return string ? string.slice(0, (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_trimmedEndIndex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(string) + 1).replace(reTrimStart, '') : string;
}
const __TURBOPACK__default__export__ = baseTrim;
}),
"[project]/frontend/node_modules/lodash-es/toNumber.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseTrim$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseTrim.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isObject.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isSymbol$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isSymbol.js [app-client] (ecmascript)");
;
;
;
/** Used as references for various `Number` constants. */ var NAN = 0 / 0;
/** Used to detect bad signed hexadecimal string values. */ var reIsBadHex = /^[-+]0x[0-9a-f]+$/i;
/** Used to detect binary string values. */ var reIsBinary = /^0b[01]+$/i;
/** Used to detect octal string values. */ var reIsOctal = /^0o[0-7]+$/i;
/** Built-in method references without a dependency on `root`. */ var freeParseInt = parseInt;
/**
 * Converts `value` to a number.
 *
 * @static
 * @memberOf _
 * @since 4.0.0
 * @category Lang
 * @param {*} value The value to process.
 * @returns {number} Returns the number.
 * @example
 *
 * _.toNumber(3.2);
 * // => 3.2
 *
 * _.toNumber(Number.MIN_VALUE);
 * // => 5e-324
 *
 * _.toNumber(Infinity);
 * // => Infinity
 *
 * _.toNumber('3.2');
 * // => 3.2
 */ function toNumber(value) {
    if (typeof value == 'number') {
        return value;
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isSymbol$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value)) {
        return NAN;
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value)) {
        var other = typeof value.valueOf == 'function' ? value.valueOf() : value;
        value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(other) ? other + '' : other;
    }
    if (typeof value != 'string') {
        return value === 0 ? value : +value;
    }
    value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseTrim$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value);
    var isBinary = reIsBinary.test(value);
    return isBinary || reIsOctal.test(value) ? freeParseInt(value.slice(2), isBinary ? 2 : 8) : reIsBadHex.test(value) ? NAN : +value;
}
const __TURBOPACK__default__export__ = toNumber;
}),
"[project]/frontend/node_modules/lodash-es/toFinite.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$toNumber$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/toNumber.js [app-client] (ecmascript)");
;
/** Used as references for various `Number` constants. */ var INFINITY = 1 / 0, MAX_INTEGER = 1.7976931348623157e+308;
/**
 * Converts `value` to a finite number.
 *
 * @static
 * @memberOf _
 * @since 4.12.0
 * @category Lang
 * @param {*} value The value to convert.
 * @returns {number} Returns the converted number.
 * @example
 *
 * _.toFinite(3.2);
 * // => 3.2
 *
 * _.toFinite(Number.MIN_VALUE);
 * // => 5e-324
 *
 * _.toFinite(Infinity);
 * // => 1.7976931348623157e+308
 *
 * _.toFinite('3.2');
 * // => 3.2
 */ function toFinite(value) {
    if (!value) {
        return value === 0 ? value : 0;
    }
    value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$toNumber$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value);
    if (value === INFINITY || value === -INFINITY) {
        var sign = value < 0 ? -1 : 1;
        return sign * MAX_INTEGER;
    }
    return value === value ? value : 0;
}
const __TURBOPACK__default__export__ = toFinite;
}),
"[project]/frontend/node_modules/lodash-es/_createRange.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseRange$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseRange.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_isIterateeCall$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_isIterateeCall.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$toFinite$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/toFinite.js [app-client] (ecmascript)");
;
;
;
/**
 * Creates a `_.range` or `_.rangeRight` function.
 *
 * @private
 * @param {boolean} [fromRight] Specify iterating from right to left.
 * @returns {Function} Returns the new range function.
 */ function createRange(fromRight) {
    return function(start, end, step) {
        if (step && typeof step != 'number' && (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_isIterateeCall$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(start, end, step)) {
            end = step = undefined;
        }
        // Ensure the sign of `-0` is preserved.
        start = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$toFinite$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(start);
        if (end === undefined) {
            end = start;
            start = 0;
        } else {
            end = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$toFinite$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(end);
        }
        step = step === undefined ? start < end ? 1 : -1 : (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$toFinite$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(step);
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseRange$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(start, end, step, fromRight);
    };
}
const __TURBOPACK__default__export__ = createRange;
}),
"[project]/frontend/node_modules/lodash-es/range.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_createRange$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_createRange.js [app-client] (ecmascript)");
;
/**
 * Creates an array of numbers (positive and/or negative) progressing from
 * `start` up to, but not including, `end`. A step of `-1` is used if a negative
 * `start` is specified without an `end` or `step`. If `end` is not specified,
 * it's set to `start` with `start` then set to `0`.
 *
 * **Note:** JavaScript follows the IEEE-754 standard for resolving
 * floating-point values which can produce unexpected results.
 *
 * @static
 * @since 0.1.0
 * @memberOf _
 * @category Util
 * @param {number} [start=0] The start of the range.
 * @param {number} end The end of the range.
 * @param {number} [step=1] The value to increment or decrement by.
 * @returns {Array} Returns the range of numbers.
 * @see _.inRange, _.rangeRight
 * @example
 *
 * _.range(4);
 * // => [0, 1, 2, 3]
 *
 * _.range(-4);
 * // => [0, -1, -2, -3]
 *
 * _.range(1, 5);
 * // => [1, 2, 3, 4]
 *
 * _.range(0, 20, 5);
 * // => [0, 5, 10, 15]
 *
 * _.range(0, -4, -1);
 * // => [0, -1, -2, -3]
 *
 * _.range(1, 4, 0);
 * // => [1, 1, 1]
 *
 * _.range(0);
 * // => []
 */ var range = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_createRange$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])();
const __TURBOPACK__default__export__ = range;
}),
"[project]/frontend/node_modules/lodash-es/range.js [app-client] (ecmascript) <export default as range>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "range": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$range$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$range$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/range.js [app-client] (ecmascript)");
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/data/list.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

/*
 * Simple doubly linked list implementation derived from Cormen, et al.,
 * "Introduction to Algorithms".
 */ __turbopack_context__.s({
    "List": ()=>List
});
;
class List {
    dequeue() {
        var sentinel = this._sentinel;
        var entry = sentinel._prev;
        if (entry !== sentinel) {
            unlink(entry);
            return entry;
        }
    }
    enqueue(entry) {
        var sentinel = this._sentinel;
        if (entry._prev && entry._next) {
            unlink(entry);
        }
        entry._next = sentinel._next;
        sentinel._next._prev = entry;
        sentinel._next = entry;
        entry._prev = sentinel;
    }
    toString() {
        var strs = [];
        var sentinel = this._sentinel;
        var curr = sentinel._prev;
        while(curr !== sentinel){
            strs.push(JSON.stringify(curr, filterOutLinks));
            curr = curr._prev;
        }
        return '[' + strs.join(', ') + ']';
    }
    constructor(){
        var sentinel = {};
        sentinel._next = sentinel._prev = sentinel;
        this._sentinel = sentinel;
    }
}
function unlink(entry) {
    entry._prev._next = entry._next;
    entry._next._prev = entry._prev;
    delete entry._next;
    delete entry._prev;
}
function filterOutLinks(k, v) {
    if (k !== '_next' && k !== '_prev') {
        return v;
    }
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/greedy-fas.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "greedyFAS": ()=>greedyFAS
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$constant$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__constant$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/constant.js [app-client] (ecmascript) <export default as constant>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$flatten$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__flatten$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/flatten.js [app-client] (ecmascript) <export default as flatten>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/map.js [app-client] (ecmascript) <export default as map>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as forEach>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$range$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__range$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/range.js [app-client] (ecmascript) <export default as range>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/index.js [app-client] (ecmascript) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$graph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/graph.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$data$2f$list$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/data/list.js [app-client] (ecmascript)");
;
;
;
;
var DEFAULT_WEIGHT_FN = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$constant$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__constant$3e$__["constant"](1);
function greedyFAS(g, weightFn) {
    if (g.nodeCount() <= 1) {
        return [];
    }
    var state = buildState(g, weightFn || DEFAULT_WEIGHT_FN);
    var results = doGreedyFAS(state.graph, state.buckets, state.zeroIdx);
    // Expand multi-edges
    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$flatten$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__flatten$3e$__["flatten"](__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__["map"](results, function(e) {
        return g.outEdges(e.v, e.w);
    }));
}
function doGreedyFAS(g, buckets, zeroIdx) {
    var results = [];
    var sources = buckets[buckets.length - 1];
    var sinks = buckets[0];
    var entry;
    while(g.nodeCount()){
        while(entry = sinks.dequeue()){
            removeNode(g, buckets, zeroIdx, entry);
        }
        while(entry = sources.dequeue()){
            removeNode(g, buckets, zeroIdx, entry);
        }
        if (g.nodeCount()) {
            for(var i = buckets.length - 2; i > 0; --i){
                entry = buckets[i].dequeue();
                if (entry) {
                    results = results.concat(removeNode(g, buckets, zeroIdx, entry, true));
                    break;
                }
            }
        }
    }
    return results;
}
function removeNode(g, buckets, zeroIdx, entry, collectPredecessors) {
    var results = collectPredecessors ? [] : undefined;
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.inEdges(entry.v), function(edge) {
        var weight = g.edge(edge);
        var uEntry = g.node(edge.v);
        if (collectPredecessors) {
            results.push({
                v: edge.v,
                w: edge.w
            });
        }
        uEntry.out -= weight;
        assignBucket(buckets, zeroIdx, uEntry);
    });
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.outEdges(entry.v), function(edge) {
        var weight = g.edge(edge);
        var w = edge.w;
        var wEntry = g.node(w);
        wEntry['in'] -= weight;
        assignBucket(buckets, zeroIdx, wEntry);
    });
    g.removeNode(entry.v);
    return results;
}
function buildState(g, weightFn) {
    var fasGraph = new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$graph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Graph"]();
    var maxIn = 0;
    var maxOut = 0;
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.nodes(), function(v) {
        fasGraph.setNode(v, {
            v: v,
            in: 0,
            out: 0
        });
    });
    // Aggregate weights on nodes, but also sum the weights across multi-edges
    // into a single edge for the fasGraph.
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.edges(), function(e) {
        var prevWeight = fasGraph.edge(e.v, e.w) || 0;
        var weight = weightFn(e);
        var edgeWeight = prevWeight + weight;
        fasGraph.setEdge(e.v, e.w, edgeWeight);
        maxOut = Math.max(maxOut, fasGraph.node(e.v).out += weight);
        maxIn = Math.max(maxIn, fasGraph.node(e.w)['in'] += weight);
    });
    var buckets = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$range$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__range$3e$__["range"](maxOut + maxIn + 3).map(function() {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$data$2f$list$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["List"]();
    });
    var zeroIdx = maxIn + 1;
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](fasGraph.nodes(), function(v) {
        assignBucket(buckets, zeroIdx, fasGraph.node(v));
    });
    return {
        graph: fasGraph,
        buckets: buckets,
        zeroIdx: zeroIdx
    };
}
function assignBucket(buckets, zeroIdx, entry) {
    if (!entry.out) {
        buckets[0].enqueue(entry);
    } else if (!entry['in']) {
        buckets[buckets.length - 1].enqueue(entry);
    } else {
        buckets[entry.out - entry['in'] + zeroIdx].enqueue(entry);
    }
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/acyclic.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "run": ()=>run,
    "undo": ()=>undo
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as forEach>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$uniqueId$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__uniqueId$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/uniqueId.js [app-client] (ecmascript) <export default as uniqueId>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$greedy$2d$fas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/greedy-fas.js [app-client] (ecmascript)");
;
;
;
function run(g) {
    var fas = g.graph().acyclicer === 'greedy' ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$greedy$2d$fas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["greedyFAS"])(g, weightFn(g)) : dfsFAS(g);
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](fas, function(e) {
        var label = g.edge(e);
        g.removeEdge(e);
        label.forwardName = e.name;
        label.reversed = true;
        g.setEdge(e.w, e.v, label, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$uniqueId$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__uniqueId$3e$__["uniqueId"]('rev'));
    });
    function weightFn(g) {
        return function(e) {
            return g.edge(e).weight;
        };
    }
}
function dfsFAS(g) {
    var fas = [];
    var stack = {};
    var visited = {};
    function dfs(v) {
        if (Object.prototype.hasOwnProperty.call(visited, v)) {
            return;
        }
        visited[v] = true;
        stack[v] = true;
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.outEdges(v), function(e) {
            if (Object.prototype.hasOwnProperty.call(stack, e.w)) {
                fas.push(e);
            } else {
                dfs(e.w);
            }
        });
        delete stack[v];
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.nodes(), dfs);
    return fas;
}
function undo(g) {
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.edges(), function(e) {
        var label = g.edge(e);
        if (label.reversed) {
            g.removeEdge(e);
            var forwardName = label.forwardName;
            delete label.reversed;
            delete label.forwardName;
            g.setEdge(e.w, e.v, label, forwardName);
        }
    });
}
}),
"[project]/frontend/node_modules/lodash-es/_baseAssignValue.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_defineProperty$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_defineProperty.js [app-client] (ecmascript)");
;
/**
 * The base implementation of `assignValue` and `assignMergeValue` without
 * value checks.
 *
 * @private
 * @param {Object} object The object to modify.
 * @param {string} key The key of the property to assign.
 * @param {*} value The value to assign.
 */ function baseAssignValue(object, key, value) {
    if (key == '__proto__' && __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_defineProperty$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_defineProperty$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, key, {
            'configurable': true,
            'enumerable': true,
            'value': value,
            'writable': true
        });
    } else {
        object[key] = value;
    }
}
const __TURBOPACK__default__export__ = baseAssignValue;
}),
"[project]/frontend/node_modules/lodash-es/_assignMergeValue.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseAssignValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseAssignValue.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$eq$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/eq.js [app-client] (ecmascript)");
;
;
/**
 * This function is like `assignValue` except that it doesn't assign
 * `undefined` values.
 *
 * @private
 * @param {Object} object The object to modify.
 * @param {string} key The key of the property to assign.
 * @param {*} value The value to assign.
 */ function assignMergeValue(object, key, value) {
    if (value !== undefined && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$eq$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object[key], value) || value === undefined && !(key in object)) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseAssignValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, key, value);
    }
}
const __TURBOPACK__default__export__ = assignMergeValue;
}),
"[project]/frontend/node_modules/lodash-es/_cloneBuffer.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
;
/** Detect free variable `exports`. */ var freeExports = ("TURBOPACK compile-time value", "undefined") == 'object' && exports && !exports.nodeType && exports;
/** Detect free variable `module`. */ var freeModule = freeExports && ("TURBOPACK compile-time value", "undefined") == 'object' && module && !module.nodeType && module;
/** Detect the popular CommonJS extension `module.exports`. */ var moduleExports = freeModule && freeModule.exports === freeExports;
/** Built-in value references. */ var Buffer = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : undefined, allocUnsafe = Buffer ? Buffer.allocUnsafe : undefined;
/**
 * Creates a clone of  `buffer`.
 *
 * @private
 * @param {Buffer} buffer The buffer to clone.
 * @param {boolean} [isDeep] Specify a deep clone.
 * @returns {Buffer} Returns the cloned buffer.
 */ function cloneBuffer(buffer, isDeep) {
    if (isDeep) {
        return buffer.slice();
    }
    var length = buffer.length, result = allocUnsafe ? allocUnsafe(length) : new buffer.constructor(length);
    buffer.copy(result);
    return result;
}
const __TURBOPACK__default__export__ = cloneBuffer;
}),
"[project]/frontend/node_modules/lodash-es/_cloneArrayBuffer.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_Uint8Array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_Uint8Array.js [app-client] (ecmascript)");
;
/**
 * Creates a clone of `arrayBuffer`.
 *
 * @private
 * @param {ArrayBuffer} arrayBuffer The array buffer to clone.
 * @returns {ArrayBuffer} Returns the cloned array buffer.
 */ function cloneArrayBuffer(arrayBuffer) {
    var result = new arrayBuffer.constructor(arrayBuffer.byteLength);
    new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_Uint8Array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"](result).set(new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_Uint8Array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"](arrayBuffer));
    return result;
}
const __TURBOPACK__default__export__ = cloneArrayBuffer;
}),
"[project]/frontend/node_modules/lodash-es/_cloneTypedArray.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_cloneArrayBuffer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_cloneArrayBuffer.js [app-client] (ecmascript)");
;
/**
 * Creates a clone of `typedArray`.
 *
 * @private
 * @param {Object} typedArray The typed array to clone.
 * @param {boolean} [isDeep] Specify a deep clone.
 * @returns {Object} Returns the cloned typed array.
 */ function cloneTypedArray(typedArray, isDeep) {
    var buffer = isDeep ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_cloneArrayBuffer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(typedArray.buffer) : typedArray.buffer;
    return new typedArray.constructor(buffer, typedArray.byteOffset, typedArray.length);
}
const __TURBOPACK__default__export__ = cloneTypedArray;
}),
"[project]/frontend/node_modules/lodash-es/_copyArray.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

/**
 * Copies the values of `source` to `array`.
 *
 * @private
 * @param {Array} source The array to copy values from.
 * @param {Array} [array=[]] The array to copy values to.
 * @returns {Array} Returns `array`.
 */ __turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
function copyArray(source, array) {
    var index = -1, length = source.length;
    array || (array = Array(length));
    while(++index < length){
        array[index] = source[index];
    }
    return array;
}
const __TURBOPACK__default__export__ = copyArray;
}),
"[project]/frontend/node_modules/lodash-es/_baseCreate.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isObject.js [app-client] (ecmascript)");
;
/** Built-in value references. */ var objectCreate = Object.create;
/**
 * The base implementation of `_.create` without support for assigning
 * properties to the created object.
 *
 * @private
 * @param {Object} proto The object to inherit from.
 * @returns {Object} Returns the new object.
 */ var baseCreate = function() {
    function object() {}
    return function(proto) {
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(proto)) {
            return {};
        }
        if (objectCreate) {
            return objectCreate(proto);
        }
        object.prototype = proto;
        var result = new object;
        object.prototype = undefined;
        return result;
    };
}();
const __TURBOPACK__default__export__ = baseCreate;
}),
"[project]/frontend/node_modules/lodash-es/_getPrototype.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_overArg$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_overArg.js [app-client] (ecmascript)");
;
/** Built-in value references. */ var getPrototype = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_overArg$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(Object.getPrototypeOf, Object);
const __TURBOPACK__default__export__ = getPrototype;
}),
"[project]/frontend/node_modules/lodash-es/_initCloneObject.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseCreate$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseCreate.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getPrototype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_getPrototype.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_isPrototype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_isPrototype.js [app-client] (ecmascript)");
;
;
;
/**
 * Initializes an object clone.
 *
 * @private
 * @param {Object} object The object to clone.
 * @returns {Object} Returns the initialized clone.
 */ function initCloneObject(object) {
    return typeof object.constructor == 'function' && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_isPrototype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseCreate$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getPrototype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object)) : {};
}
const __TURBOPACK__default__export__ = initCloneObject;
}),
"[project]/frontend/node_modules/lodash-es/isPlainObject.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseGetTag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseGetTag.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getPrototype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_getPrototype.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObjectLike$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isObjectLike.js [app-client] (ecmascript)");
;
;
;
/** `Object#toString` result references. */ var objectTag = '[object Object]';
/** Used for built-in method references. */ var funcProto = Function.prototype, objectProto = Object.prototype;
/** Used to resolve the decompiled source of functions. */ var funcToString = funcProto.toString;
/** Used to check objects for own properties. */ var hasOwnProperty = objectProto.hasOwnProperty;
/** Used to infer the `Object` constructor. */ var objectCtorString = funcToString.call(Object);
/**
 * Checks if `value` is a plain object, that is, an object created by the
 * `Object` constructor or one with a `[[Prototype]]` of `null`.
 *
 * @static
 * @memberOf _
 * @since 0.8.0
 * @category Lang
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is a plain object, else `false`.
 * @example
 *
 * function Foo() {
 *   this.a = 1;
 * }
 *
 * _.isPlainObject(new Foo);
 * // => false
 *
 * _.isPlainObject([1, 2, 3]);
 * // => false
 *
 * _.isPlainObject({ 'x': 0, 'y': 0 });
 * // => true
 *
 * _.isPlainObject(Object.create(null));
 * // => true
 */ function isPlainObject(value) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObjectLike$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseGetTag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value) != objectTag) {
        return false;
    }
    var proto = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getPrototype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value);
    if (proto === null) {
        return true;
    }
    var Ctor = hasOwnProperty.call(proto, 'constructor') && proto.constructor;
    return typeof Ctor == 'function' && Ctor instanceof Ctor && funcToString.call(Ctor) == objectCtorString;
}
const __TURBOPACK__default__export__ = isPlainObject;
}),
"[project]/frontend/node_modules/lodash-es/_safeGet.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

/**
 * Gets the value at `key`, unless `key` is "__proto__" or "constructor".
 *
 * @private
 * @param {Object} object The object to query.
 * @param {string} key The key of the property to get.
 * @returns {*} Returns the property value.
 */ __turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
function safeGet(object, key) {
    if (key === 'constructor' && typeof object[key] === 'function') {
        return;
    }
    if (key == '__proto__') {
        return;
    }
    return object[key];
}
const __TURBOPACK__default__export__ = safeGet;
}),
"[project]/frontend/node_modules/lodash-es/_assignValue.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseAssignValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseAssignValue.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$eq$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/eq.js [app-client] (ecmascript)");
;
;
/** Used for built-in method references. */ var objectProto = Object.prototype;
/** Used to check objects for own properties. */ var hasOwnProperty = objectProto.hasOwnProperty;
/**
 * Assigns `value` to `key` of `object` if the existing value is not equivalent
 * using [`SameValueZero`](http://ecma-international.org/ecma-262/7.0/#sec-samevaluezero)
 * for equality comparisons.
 *
 * @private
 * @param {Object} object The object to modify.
 * @param {string} key The key of the property to assign.
 * @param {*} value The value to assign.
 */ function assignValue(object, key, value) {
    var objValue = object[key];
    if (!(hasOwnProperty.call(object, key) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$eq$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(objValue, value)) || value === undefined && !(key in object)) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseAssignValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, key, value);
    }
}
const __TURBOPACK__default__export__ = assignValue;
}),
"[project]/frontend/node_modules/lodash-es/_copyObject.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_assignValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_assignValue.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseAssignValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseAssignValue.js [app-client] (ecmascript)");
;
;
/**
 * Copies properties of `source` to `object`.
 *
 * @private
 * @param {Object} source The object to copy properties from.
 * @param {Array} props The property identifiers to copy.
 * @param {Object} [object={}] The object to copy properties to.
 * @param {Function} [customizer] The function to customize copied values.
 * @returns {Object} Returns `object`.
 */ function copyObject(source, props, object, customizer) {
    var isNew = !object;
    object || (object = {});
    var index = -1, length = props.length;
    while(++index < length){
        var key = props[index];
        var newValue = customizer ? customizer(object[key], source[key], key, object, source) : undefined;
        if (newValue === undefined) {
            newValue = source[key];
        }
        if (isNew) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseAssignValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, key, newValue);
        } else {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_assignValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, key, newValue);
        }
    }
    return object;
}
const __TURBOPACK__default__export__ = copyObject;
}),
"[project]/frontend/node_modules/lodash-es/_nativeKeysIn.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

/**
 * This function is like
 * [`Object.keys`](http://ecma-international.org/ecma-262/7.0/#sec-object.keys)
 * except that it includes inherited enumerable properties.
 *
 * @private
 * @param {Object} object The object to query.
 * @returns {Array} Returns the array of property names.
 */ __turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
function nativeKeysIn(object) {
    var result = [];
    if (object != null) {
        for(var key in Object(object)){
            result.push(key);
        }
    }
    return result;
}
const __TURBOPACK__default__export__ = nativeKeysIn;
}),
"[project]/frontend/node_modules/lodash-es/_baseKeysIn.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isObject.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_isPrototype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_isPrototype.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_nativeKeysIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_nativeKeysIn.js [app-client] (ecmascript)");
;
;
;
/** Used for built-in method references. */ var objectProto = Object.prototype;
/** Used to check objects for own properties. */ var hasOwnProperty = objectProto.hasOwnProperty;
/**
 * The base implementation of `_.keysIn` which doesn't treat sparse arrays as dense.
 *
 * @private
 * @param {Object} object The object to query.
 * @returns {Array} Returns the array of property names.
 */ function baseKeysIn(object) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object)) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_nativeKeysIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object);
    }
    var isProto = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_isPrototype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object), result = [];
    for(var key in object){
        if (!(key == 'constructor' && (isProto || !hasOwnProperty.call(object, key)))) {
            result.push(key);
        }
    }
    return result;
}
const __TURBOPACK__default__export__ = baseKeysIn;
}),
"[project]/frontend/node_modules/lodash-es/keysIn.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_arrayLikeKeys$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_arrayLikeKeys.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseKeysIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseKeysIn.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArrayLike$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isArrayLike.js [app-client] (ecmascript)");
;
;
;
/**
 * Creates an array of the own and inherited enumerable property names of `object`.
 *
 * **Note:** Non-object values are coerced to objects.
 *
 * @static
 * @memberOf _
 * @since 3.0.0
 * @category Object
 * @param {Object} object The object to query.
 * @returns {Array} Returns the array of property names.
 * @example
 *
 * function Foo() {
 *   this.a = 1;
 *   this.b = 2;
 * }
 *
 * Foo.prototype.c = 3;
 *
 * _.keysIn(new Foo);
 * // => ['a', 'b', 'c'] (iteration order is not guaranteed)
 */ function keysIn(object) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArrayLike$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_arrayLikeKeys$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, true) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseKeysIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object);
}
const __TURBOPACK__default__export__ = keysIn;
}),
"[project]/frontend/node_modules/lodash-es/toPlainObject.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_copyObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_copyObject.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$keysIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/keysIn.js [app-client] (ecmascript)");
;
;
/**
 * Converts `value` to a plain object flattening inherited enumerable string
 * keyed properties of `value` to own properties of the plain object.
 *
 * @static
 * @memberOf _
 * @since 3.0.0
 * @category Lang
 * @param {*} value The value to convert.
 * @returns {Object} Returns the converted plain object.
 * @example
 *
 * function Foo() {
 *   this.b = 2;
 * }
 *
 * Foo.prototype.c = 3;
 *
 * _.assign({ 'a': 1 }, new Foo);
 * // => { 'a': 1, 'b': 2 }
 *
 * _.assign({ 'a': 1 }, _.toPlainObject(new Foo));
 * // => { 'a': 1, 'b': 2, 'c': 3 }
 */ function toPlainObject(value) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_copyObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value, (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$keysIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value));
}
const __TURBOPACK__default__export__ = toPlainObject;
}),
"[project]/frontend/node_modules/lodash-es/_baseMergeDeep.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_assignMergeValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_assignMergeValue.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_cloneBuffer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_cloneBuffer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_cloneTypedArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_cloneTypedArray.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_copyArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_copyArray.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_initCloneObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_initCloneObject.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArguments$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isArguments.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isArray.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArrayLikeObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isArrayLikeObject.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isBuffer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isBuffer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isFunction$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isFunction.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isObject.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isPlainObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isPlainObject.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isTypedArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isTypedArray.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_safeGet$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_safeGet.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$toPlainObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/toPlainObject.js [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
/**
 * A specialized version of `baseMerge` for arrays and objects which performs
 * deep merges and tracks traversed objects enabling objects with circular
 * references to be merged.
 *
 * @private
 * @param {Object} object The destination object.
 * @param {Object} source The source object.
 * @param {string} key The key of the value to merge.
 * @param {number} srcIndex The index of `source`.
 * @param {Function} mergeFunc The function to merge values.
 * @param {Function} [customizer] The function to customize assigned values.
 * @param {Object} [stack] Tracks traversed source values and their merged
 *  counterparts.
 */ function baseMergeDeep(object, source, key, srcIndex, mergeFunc, customizer, stack) {
    var objValue = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_safeGet$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, key), srcValue = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_safeGet$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(source, key), stacked = stack.get(srcValue);
    if (stacked) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_assignMergeValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, key, stacked);
        return;
    }
    var newValue = customizer ? customizer(objValue, srcValue, key + '', object, source, stack) : undefined;
    var isCommon = newValue === undefined;
    if (isCommon) {
        var isArr = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(srcValue), isBuff = !isArr && (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isBuffer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(srcValue), isTyped = !isArr && !isBuff && (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isTypedArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(srcValue);
        newValue = srcValue;
        if (isArr || isBuff || isTyped) {
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(objValue)) {
                newValue = objValue;
            } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArrayLikeObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(objValue)) {
                newValue = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_copyArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(objValue);
            } else if (isBuff) {
                isCommon = false;
                newValue = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_cloneBuffer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(srcValue, true);
            } else if (isTyped) {
                isCommon = false;
                newValue = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_cloneTypedArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(srcValue, true);
            } else {
                newValue = [];
            }
        } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isPlainObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(srcValue) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArguments$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(srcValue)) {
            newValue = objValue;
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArguments$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(objValue)) {
                newValue = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$toPlainObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(objValue);
            } else if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(objValue) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isFunction$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(objValue)) {
                newValue = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_initCloneObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(srcValue);
            }
        } else {
            isCommon = false;
        }
    }
    if (isCommon) {
        // Recursively merge objects and arrays (susceptible to call stack limits).
        stack.set(srcValue, newValue);
        mergeFunc(newValue, srcValue, srcIndex, customizer, stack);
        stack['delete'](srcValue);
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_assignMergeValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, key, newValue);
}
const __TURBOPACK__default__export__ = baseMergeDeep;
}),
"[project]/frontend/node_modules/lodash-es/_baseMerge.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_Stack$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_Stack.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_assignMergeValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_assignMergeValue.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseFor$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseFor.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseMergeDeep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseMergeDeep.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isObject.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$keysIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/keysIn.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_safeGet$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_safeGet.js [app-client] (ecmascript)");
;
;
;
;
;
;
;
/**
 * The base implementation of `_.merge` without support for multiple sources.
 *
 * @private
 * @param {Object} object The destination object.
 * @param {Object} source The source object.
 * @param {number} srcIndex The index of `source`.
 * @param {Function} [customizer] The function to customize merged values.
 * @param {Object} [stack] Tracks traversed source values and their merged
 *  counterparts.
 */ function baseMerge(object, source, srcIndex, customizer, stack) {
    if (object === source) {
        return;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseFor$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(source, function(srcValue, key) {
        stack || (stack = new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_Stack$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]);
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(srcValue)) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseMergeDeep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, source, key, srcIndex, baseMerge, customizer, stack);
        } else {
            var newValue = customizer ? customizer((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_safeGet$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, key), srcValue, key + '', object, source, stack) : undefined;
            if (newValue === undefined) {
                newValue = srcValue;
            }
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_assignMergeValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, key, newValue);
        }
    }, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$keysIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]);
}
const __TURBOPACK__default__export__ = baseMerge;
}),
"[project]/frontend/node_modules/lodash-es/_createAssigner.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseRest$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseRest.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_isIterateeCall$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_isIterateeCall.js [app-client] (ecmascript)");
;
;
/**
 * Creates a function like `_.assign`.
 *
 * @private
 * @param {Function} assigner The function to assign values.
 * @returns {Function} Returns the new assigner function.
 */ function createAssigner(assigner) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseRest$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(function(object, sources) {
        var index = -1, length = sources.length, customizer = length > 1 ? sources[length - 1] : undefined, guard = length > 2 ? sources[2] : undefined;
        customizer = assigner.length > 3 && typeof customizer == 'function' ? (length--, customizer) : undefined;
        if (guard && (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_isIterateeCall$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(sources[0], sources[1], guard)) {
            customizer = length < 3 ? undefined : customizer;
            length = 1;
        }
        object = Object(object);
        while(++index < length){
            var source = sources[index];
            if (source) {
                assigner(object, source, index, customizer);
            }
        }
        return object;
    });
}
const __TURBOPACK__default__export__ = createAssigner;
}),
"[project]/frontend/node_modules/lodash-es/merge.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseMerge$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseMerge.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_createAssigner$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_createAssigner.js [app-client] (ecmascript)");
;
;
/**
 * This method is like `_.assign` except that it recursively merges own and
 * inherited enumerable string keyed properties of source objects into the
 * destination object. Source properties that resolve to `undefined` are
 * skipped if a destination value exists. Array and plain object properties
 * are merged recursively. Other objects and value types are overridden by
 * assignment. Source objects are applied from left to right. Subsequent
 * sources overwrite property assignments of previous sources.
 *
 * **Note:** This method mutates `object`.
 *
 * @static
 * @memberOf _
 * @since 0.5.0
 * @category Object
 * @param {Object} object The destination object.
 * @param {...Object} [sources] The source objects.
 * @returns {Object} Returns `object`.
 * @example
 *
 * var object = {
 *   'a': [{ 'b': 2 }, { 'd': 4 }]
 * };
 *
 * var other = {
 *   'a': [{ 'c': 3 }, { 'e': 5 }]
 * };
 *
 * _.merge(object, other);
 * // => { 'a': [{ 'b': 2, 'c': 3 }, { 'd': 4, 'e': 5 }] }
 */ var merge = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_createAssigner$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(function(object, source, srcIndex) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseMerge$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, source, srcIndex);
});
const __TURBOPACK__default__export__ = merge;
}),
"[project]/frontend/node_modules/lodash-es/merge.js [app-client] (ecmascript) <export default as merge>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "merge": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$merge$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$merge$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/merge.js [app-client] (ecmascript)");
}),
"[project]/frontend/node_modules/lodash-es/_baseSet.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_assignValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_assignValue.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_castPath$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_castPath.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_isIndex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_isIndex.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isObject.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_toKey$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_toKey.js [app-client] (ecmascript)");
;
;
;
;
;
/**
 * The base implementation of `_.set`.
 *
 * @private
 * @param {Object} object The object to modify.
 * @param {Array|string} path The path of the property to set.
 * @param {*} value The value to set.
 * @param {Function} [customizer] The function to customize path creation.
 * @returns {Object} Returns `object`.
 */ function baseSet(object, path, value, customizer) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object)) {
        return object;
    }
    path = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_castPath$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(path, object);
    var index = -1, length = path.length, lastIndex = length - 1, nested = object;
    while(nested != null && ++index < length){
        var key = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_toKey$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(path[index]), newValue = value;
        if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
            return object;
        }
        if (index != lastIndex) {
            var objValue = nested[key];
            newValue = customizer ? customizer(objValue, key, nested) : undefined;
            if (newValue === undefined) {
                newValue = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(objValue) ? objValue : (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_isIndex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(path[index + 1]) ? [] : {};
            }
        }
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_assignValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(nested, key, newValue);
        nested = nested[key];
    }
    return object;
}
const __TURBOPACK__default__export__ = baseSet;
}),
"[project]/frontend/node_modules/lodash-es/_basePickBy.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseGet$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseGet.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseSet$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseSet.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_castPath$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_castPath.js [app-client] (ecmascript)");
;
;
;
/**
 * The base implementation of  `_.pickBy` without support for iteratee shorthands.
 *
 * @private
 * @param {Object} object The source object.
 * @param {string[]} paths The property paths to pick.
 * @param {Function} predicate The function invoked per property.
 * @returns {Object} Returns the new object.
 */ function basePickBy(object, paths, predicate) {
    var index = -1, length = paths.length, result = {};
    while(++index < length){
        var path = paths[index], value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseGet$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, path);
        if (predicate(value, path)) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseSet$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(result, (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_castPath$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(path, object), value);
        }
    }
    return result;
}
const __TURBOPACK__default__export__ = basePickBy;
}),
"[project]/frontend/node_modules/lodash-es/_basePick.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_basePickBy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_basePickBy.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$hasIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/hasIn.js [app-client] (ecmascript)");
;
;
/**
 * The base implementation of `_.pick` without support for individual
 * property identifiers.
 *
 * @private
 * @param {Object} object The source object.
 * @param {string[]} paths The property paths to pick.
 * @returns {Object} Returns the new object.
 */ function basePick(object, paths) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_basePickBy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, paths, function(value, path) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$hasIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, path);
    });
}
const __TURBOPACK__default__export__ = basePick;
}),
"[project]/frontend/node_modules/lodash-es/_flatRest.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$flatten$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/flatten.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_overRest$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_overRest.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_setToString$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_setToString.js [app-client] (ecmascript)");
;
;
;
/**
 * A specialized version of `baseRest` which flattens the rest array.
 *
 * @private
 * @param {Function} func The function to apply a rest parameter to.
 * @returns {Function} Returns the new function.
 */ function flatRest(func) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_setToString$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_overRest$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(func, undefined, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$flatten$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]), func + '');
}
const __TURBOPACK__default__export__ = flatRest;
}),
"[project]/frontend/node_modules/lodash-es/pick.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_basePick$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_basePick.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_flatRest$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_flatRest.js [app-client] (ecmascript)");
;
;
/**
 * Creates an object composed of the picked `object` properties.
 *
 * @static
 * @since 0.1.0
 * @memberOf _
 * @category Object
 * @param {Object} object The source object.
 * @param {...(string|string[])} [paths] The property paths to pick.
 * @returns {Object} Returns the new object.
 * @example
 *
 * var object = { 'a': 1, 'b': '2', 'c': 3 };
 *
 * _.pick(object, ['a', 'c']);
 * // => { 'a': 1, 'c': 3 }
 */ var pick = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_flatRest$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(function(object, paths) {
    return object == null ? {} : (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_basePick$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, paths);
});
const __TURBOPACK__default__export__ = pick;
}),
"[project]/frontend/node_modules/lodash-es/pick.js [app-client] (ecmascript) <export default as pick>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "pick": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$pick$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$pick$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/pick.js [app-client] (ecmascript)");
}),
"[project]/frontend/node_modules/lodash-es/defaults.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseRest$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseRest.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$eq$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/eq.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_isIterateeCall$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_isIterateeCall.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$keysIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/keysIn.js [app-client] (ecmascript)");
;
;
;
;
/** Used for built-in method references. */ var objectProto = Object.prototype;
/** Used to check objects for own properties. */ var hasOwnProperty = objectProto.hasOwnProperty;
/**
 * Assigns own and inherited enumerable string keyed properties of source
 * objects to the destination object for all destination properties that
 * resolve to `undefined`. Source objects are applied from left to right.
 * Once a property is set, additional values of the same property are ignored.
 *
 * **Note:** This method mutates `object`.
 *
 * @static
 * @since 0.1.0
 * @memberOf _
 * @category Object
 * @param {Object} object The destination object.
 * @param {...Object} [sources] The source objects.
 * @returns {Object} Returns `object`.
 * @see _.defaultsDeep
 * @example
 *
 * _.defaults({ 'a': 1 }, { 'b': 2 }, { 'a': 3 });
 * // => { 'a': 1, 'b': 2 }
 */ var defaults = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseRest$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(function(object, sources) {
    object = Object(object);
    var index = -1;
    var length = sources.length;
    var guard = length > 2 ? sources[2] : undefined;
    if (guard && (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_isIterateeCall$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(sources[0], sources[1], guard)) {
        length = 1;
    }
    while(++index < length){
        var source = sources[index];
        var props = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$keysIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(source);
        var propsIndex = -1;
        var propsLength = props.length;
        while(++propsIndex < propsLength){
            var key = props[propsIndex];
            var value = object[key];
            if (value === undefined || (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$eq$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value, objectProto[key]) && !hasOwnProperty.call(object, key)) {
                object[key] = source[key];
            }
        }
    }
    return object;
});
const __TURBOPACK__default__export__ = defaults;
}),
"[project]/frontend/node_modules/lodash-es/defaults.js [app-client] (ecmascript) <export default as defaults>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "defaults": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$defaults$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$defaults$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/defaults.js [app-client] (ecmascript)");
}),
"[project]/frontend/node_modules/lodash-es/_baseExtremum.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isSymbol$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isSymbol.js [app-client] (ecmascript)");
;
/**
 * The base implementation of methods like `_.max` and `_.min` which accepts a
 * `comparator` to determine the extremum value.
 *
 * @private
 * @param {Array} array The array to iterate over.
 * @param {Function} iteratee The iteratee invoked per iteration.
 * @param {Function} comparator The comparator used to compare values.
 * @returns {*} Returns the extremum value.
 */ function baseExtremum(array, iteratee, comparator) {
    var index = -1, length = array.length;
    while(++index < length){
        var value = array[index], current = iteratee(value);
        if (current != null && (computed === undefined ? current === current && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isSymbol$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(current) : comparator(current, computed))) {
            var computed = current, result = value;
        }
    }
    return result;
}
const __TURBOPACK__default__export__ = baseExtremum;
}),
"[project]/frontend/node_modules/lodash-es/_baseGt.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

/**
 * The base implementation of `_.gt` which doesn't coerce arguments.
 *
 * @private
 * @param {*} value The value to compare.
 * @param {*} other The other value to compare.
 * @returns {boolean} Returns `true` if `value` is greater than `other`,
 *  else `false`.
 */ __turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
function baseGt(value, other) {
    return value > other;
}
const __TURBOPACK__default__export__ = baseGt;
}),
"[project]/frontend/node_modules/lodash-es/max.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseExtremum$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseExtremum.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseGt$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseGt.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$identity$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/identity.js [app-client] (ecmascript)");
;
;
;
/**
 * Computes the maximum value of `array`. If `array` is empty or falsey,
 * `undefined` is returned.
 *
 * @static
 * @since 0.1.0
 * @memberOf _
 * @category Math
 * @param {Array} array The array to iterate over.
 * @returns {*} Returns the maximum value.
 * @example
 *
 * _.max([4, 2, 8, 6]);
 * // => 8
 *
 * _.max([]);
 * // => undefined
 */ function max(array) {
    return array && array.length ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseExtremum$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(array, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$identity$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseGt$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]) : undefined;
}
const __TURBOPACK__default__export__ = max;
}),
"[project]/frontend/node_modules/lodash-es/max.js [app-client] (ecmascript) <export default as max>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "max": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$max$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$max$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/max.js [app-client] (ecmascript)");
}),
"[project]/frontend/node_modules/lodash-es/last.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

/**
 * Gets the last element of `array`.
 *
 * @static
 * @memberOf _
 * @since 0.1.0
 * @category Array
 * @param {Array} array The array to query.
 * @returns {*} Returns the last element of `array`.
 * @example
 *
 * _.last([1, 2, 3]);
 * // => 3
 */ __turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
function last(array) {
    var length = array == null ? 0 : array.length;
    return length ? array[length - 1] : undefined;
}
const __TURBOPACK__default__export__ = last;
}),
"[project]/frontend/node_modules/lodash-es/last.js [app-client] (ecmascript) <export default as last>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "last": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$last$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$last$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/last.js [app-client] (ecmascript)");
}),
"[project]/frontend/node_modules/lodash-es/mapValues.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseAssignValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseAssignValue.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseForOwn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseForOwn.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseIteratee$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseIteratee.js [app-client] (ecmascript)");
;
;
;
/**
 * Creates an object with the same keys as `object` and values generated
 * by running each own enumerable string keyed property of `object` thru
 * `iteratee`. The iteratee is invoked with three arguments:
 * (value, key, object).
 *
 * @static
 * @memberOf _
 * @since 2.4.0
 * @category Object
 * @param {Object} object The object to iterate over.
 * @param {Function} [iteratee=_.identity] The function invoked per iteration.
 * @returns {Object} Returns the new mapped object.
 * @see _.mapKeys
 * @example
 *
 * var users = {
 *   'fred':    { 'user': 'fred',    'age': 40 },
 *   'pebbles': { 'user': 'pebbles', 'age': 1 }
 * };
 *
 * _.mapValues(users, function(o) { return o.age; });
 * // => { 'fred': 40, 'pebbles': 1 } (iteration order is not guaranteed)
 *
 * // The `_.property` iteratee shorthand.
 * _.mapValues(users, 'age');
 * // => { 'fred': 40, 'pebbles': 1 } (iteration order is not guaranteed)
 */ function mapValues(object, iteratee) {
    var result = {};
    iteratee = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseIteratee$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(iteratee, 3);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseForOwn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, function(value, key, object) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseAssignValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(result, key, iteratee(value, key, object));
    });
    return result;
}
const __TURBOPACK__default__export__ = mapValues;
}),
"[project]/frontend/node_modules/lodash-es/mapValues.js [app-client] (ecmascript) <export default as mapValues>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "mapValues": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$mapValues$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$mapValues$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/mapValues.js [app-client] (ecmascript)");
}),
"[project]/frontend/node_modules/lodash-es/_baseZipObject.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

/**
 * This base implementation of `_.zipObject` which assigns values using `assignFunc`.
 *
 * @private
 * @param {Array} props The property identifiers.
 * @param {Array} values The property values.
 * @param {Function} assignFunc The function to assign values.
 * @returns {Object} Returns the new object.
 */ __turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
function baseZipObject(props, values, assignFunc) {
    var index = -1, length = props.length, valsLength = values.length, result = {};
    while(++index < length){
        var value = index < valsLength ? values[index] : undefined;
        assignFunc(result, props[index], value);
    }
    return result;
}
const __TURBOPACK__default__export__ = baseZipObject;
}),
"[project]/frontend/node_modules/lodash-es/zipObject.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_assignValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_assignValue.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseZipObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseZipObject.js [app-client] (ecmascript)");
;
;
/**
 * This method is like `_.fromPairs` except that it accepts two arrays,
 * one of property identifiers and one of corresponding values.
 *
 * @static
 * @memberOf _
 * @since 0.4.0
 * @category Array
 * @param {Array} [props=[]] The property identifiers.
 * @param {Array} [values=[]] The property values.
 * @returns {Object} Returns the new object.
 * @example
 *
 * _.zipObject(['a', 'b'], [1, 2]);
 * // => { 'a': 1, 'b': 2 }
 */ function zipObject(props, values) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseZipObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(props || [], values || [], __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_assignValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]);
}
const __TURBOPACK__default__export__ = zipObject;
}),
"[project]/frontend/node_modules/lodash-es/zipObject.js [app-client] (ecmascript) <export default as zipObject>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "zipObject": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$zipObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$zipObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/zipObject.js [app-client] (ecmascript)");
}),
"[project]/frontend/node_modules/lodash-es/_baseLt.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

/**
 * The base implementation of `_.lt` which doesn't coerce arguments.
 *
 * @private
 * @param {*} value The value to compare.
 * @param {*} other The other value to compare.
 * @returns {boolean} Returns `true` if `value` is less than `other`,
 *  else `false`.
 */ __turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
function baseLt(value, other) {
    return value < other;
}
const __TURBOPACK__default__export__ = baseLt;
}),
"[project]/frontend/node_modules/lodash-es/min.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseExtremum$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseExtremum.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseLt$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseLt.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$identity$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/identity.js [app-client] (ecmascript)");
;
;
;
/**
 * Computes the minimum value of `array`. If `array` is empty or falsey,
 * `undefined` is returned.
 *
 * @static
 * @since 0.1.0
 * @memberOf _
 * @category Math
 * @param {Array} array The array to iterate over.
 * @returns {*} Returns the minimum value.
 * @example
 *
 * _.min([4, 2, 8, 6]);
 * // => 2
 *
 * _.min([]);
 * // => undefined
 */ function min(array) {
    return array && array.length ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseExtremum$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(array, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$identity$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseLt$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]) : undefined;
}
const __TURBOPACK__default__export__ = min;
}),
"[project]/frontend/node_modules/lodash-es/min.js [app-client] (ecmascript) <export default as min>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "min": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$min$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$min$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/min.js [app-client] (ecmascript)");
}),
"[project]/frontend/node_modules/lodash-es/_baseHas.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

/** Used for built-in method references. */ __turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var objectProto = Object.prototype;
/** Used to check objects for own properties. */ var hasOwnProperty = objectProto.hasOwnProperty;
/**
 * The base implementation of `_.has` without support for deep paths.
 *
 * @private
 * @param {Object} [object] The object to query.
 * @param {Array|string} key The key to check.
 * @returns {boolean} Returns `true` if `key` exists, else `false`.
 */ function baseHas(object, key) {
    return object != null && hasOwnProperty.call(object, key);
}
const __TURBOPACK__default__export__ = baseHas;
}),
"[project]/frontend/node_modules/lodash-es/has.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseHas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseHas.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_hasPath$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_hasPath.js [app-client] (ecmascript)");
;
;
/**
 * Checks if `path` is a direct property of `object`.
 *
 * @static
 * @since 0.1.0
 * @memberOf _
 * @category Object
 * @param {Object} object The object to query.
 * @param {Array|string} path The path to check.
 * @returns {boolean} Returns `true` if `path` exists, else `false`.
 * @example
 *
 * var object = { 'a': { 'b': 2 } };
 * var other = _.create({ 'a': _.create({ 'b': 2 }) });
 *
 * _.has(object, 'a');
 * // => true
 *
 * _.has(object, 'a.b');
 * // => true
 *
 * _.has(object, ['a', 'b']);
 * // => true
 *
 * _.has(other, 'a');
 * // => false
 */ function has(object, path) {
    return object != null && (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_hasPath$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, path, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseHas$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]);
}
const __TURBOPACK__default__export__ = has;
}),
"[project]/frontend/node_modules/lodash-es/has.js [app-client] (ecmascript) <export default as has>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "has": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$has$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$has$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/has.js [app-client] (ecmascript)");
}),
"[project]/frontend/node_modules/lodash-es/now.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_root$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_root.js [app-client] (ecmascript)");
;
/**
 * Gets the timestamp of the number of milliseconds that have elapsed since
 * the Unix epoch (1 January 1970 00:00:00 UTC).
 *
 * @static
 * @memberOf _
 * @since 2.4.0
 * @category Date
 * @returns {number} Returns the timestamp.
 * @example
 *
 * _.defer(function(stamp) {
 *   console.log(_.now() - stamp);
 * }, _.now());
 * // => Logs the number of milliseconds it took for the deferred invocation.
 */ var now = function() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_root$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].Date.now();
};
const __TURBOPACK__default__export__ = now;
}),
"[project]/frontend/node_modules/lodash-es/now.js [app-client] (ecmascript) <export default as now>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "now": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$now$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$now$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/now.js [app-client] (ecmascript)");
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/util.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "addBorderNode": ()=>addBorderNode,
    "addDummyNode": ()=>addDummyNode,
    "asNonCompoundGraph": ()=>asNonCompoundGraph,
    "buildLayerMatrix": ()=>buildLayerMatrix,
    "intersectRect": ()=>intersectRect,
    "maxRank": ()=>maxRank,
    "normalizeRanks": ()=>normalizeRanks,
    "notime": ()=>notime,
    "partition": ()=>partition,
    "predecessorWeights": ()=>predecessorWeights,
    "removeEmptyRanks": ()=>removeEmptyRanks,
    "simplify": ()=>simplify,
    "successorWeights": ()=>successorWeights,
    "time": ()=>time
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$uniqueId$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__uniqueId$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/uniqueId.js [app-client] (ecmascript) <export default as uniqueId>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as forEach>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/map.js [app-client] (ecmascript) <export default as map>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$zipObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__zipObject$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/zipObject.js [app-client] (ecmascript) <export default as zipObject>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$range$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__range$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/range.js [app-client] (ecmascript) <export default as range>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isUndefined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__isUndefined$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isUndefined.js [app-client] (ecmascript) <export default as isUndefined>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$min$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__min$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/min.js [app-client] (ecmascript) <export default as min>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$has$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__has$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/has.js [app-client] (ecmascript) <export default as has>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$max$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__max$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/max.js [app-client] (ecmascript) <export default as max>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$now$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__now$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/now.js [app-client] (ecmascript) <export default as now>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/index.js [app-client] (ecmascript) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$graph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/graph.js [app-client] (ecmascript)");
;
;
;
/*
 * Adds a dummy node to the graph and return v.
 */ function addDummyNode(g, type, attrs, name) {
    var v;
    do {
        v = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$uniqueId$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__uniqueId$3e$__["uniqueId"](name);
    }while (g.hasNode(v))
    attrs.dummy = type;
    g.setNode(v, attrs);
    return v;
}
/*
 * Returns a new graph with only simple edges. Handles aggregation of data
 * associated with multi-edges.
 */ function simplify(g) {
    var simplified = new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$graph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Graph"]().setGraph(g.graph());
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.nodes(), function(v) {
        simplified.setNode(v, g.node(v));
    });
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.edges(), function(e) {
        var simpleLabel = simplified.edge(e.v, e.w) || {
            weight: 0,
            minlen: 1
        };
        var label = g.edge(e);
        simplified.setEdge(e.v, e.w, {
            weight: simpleLabel.weight + label.weight,
            minlen: Math.max(simpleLabel.minlen, label.minlen)
        });
    });
    return simplified;
}
function asNonCompoundGraph(g) {
    var simplified = new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$graph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Graph"]({
        multigraph: g.isMultigraph()
    }).setGraph(g.graph());
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.nodes(), function(v) {
        if (!g.children(v).length) {
            simplified.setNode(v, g.node(v));
        }
    });
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.edges(), function(e) {
        simplified.setEdge(e, g.edge(e));
    });
    return simplified;
}
function successorWeights(g) {
    var weightMap = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__["map"](g.nodes(), function(v) {
        var sucs = {};
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.outEdges(v), function(e) {
            sucs[e.w] = (sucs[e.w] || 0) + g.edge(e).weight;
        });
        return sucs;
    });
    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$zipObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__zipObject$3e$__["zipObject"](g.nodes(), weightMap);
}
function predecessorWeights(g) {
    var weightMap = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__["map"](g.nodes(), function(v) {
        var preds = {};
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.inEdges(v), function(e) {
            preds[e.v] = (preds[e.v] || 0) + g.edge(e).weight;
        });
        return preds;
    });
    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$zipObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__zipObject$3e$__["zipObject"](g.nodes(), weightMap);
}
/*
 * Finds where a line starting at point ({x, y}) would intersect a rectangle
 * ({x, y, width, height}) if it were pointing at the rectangle's center.
 */ function intersectRect(rect, point) {
    var x = rect.x;
    var y = rect.y;
    // Rectangle intersection algorithm from:
    // http://math.stackexchange.com/questions/108113/find-edge-between-two-boxes
    var dx = point.x - x;
    var dy = point.y - y;
    var w = rect.width / 2;
    var h = rect.height / 2;
    if (!dx && !dy) {
        throw new Error('Not possible to find intersection inside of the rectangle');
    }
    var sx, sy;
    if (Math.abs(dy) * w > Math.abs(dx) * h) {
        // Intersection is top or bottom of rect.
        if (dy < 0) {
            h = -h;
        }
        sx = h * dx / dy;
        sy = h;
    } else {
        // Intersection is left or right of rect.
        if (dx < 0) {
            w = -w;
        }
        sx = w;
        sy = w * dy / dx;
    }
    return {
        x: x + sx,
        y: y + sy
    };
}
/*
 * Given a DAG with each node assigned "rank" and "order" properties, this
 * function will produce a matrix with the ids of each node.
 */ function buildLayerMatrix(g) {
    var layering = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__["map"](__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$range$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__range$3e$__["range"](maxRank(g) + 1), function() {
        return [];
    });
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.nodes(), function(v) {
        var node = g.node(v);
        var rank = node.rank;
        if (!__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isUndefined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__isUndefined$3e$__["isUndefined"](rank)) {
            layering[rank][node.order] = v;
        }
    });
    return layering;
}
/*
 * Adjusts the ranks for all nodes in the graph such that all nodes v have
 * rank(v) >= 0 and at least one node w has rank(w) = 0.
 */ function normalizeRanks(g) {
    var min = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$min$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__min$3e$__["min"](__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__["map"](g.nodes(), function(v) {
        return g.node(v).rank;
    }));
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.nodes(), function(v) {
        var node = g.node(v);
        if (__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$has$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__has$3e$__["has"](node, 'rank')) {
            node.rank -= min;
        }
    });
}
function removeEmptyRanks(g) {
    // Ranks may not start at 0, so we need to offset them
    var offset = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$min$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__min$3e$__["min"](__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__["map"](g.nodes(), function(v) {
        return g.node(v).rank;
    }));
    var layers = [];
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.nodes(), function(v) {
        var rank = g.node(v).rank - offset;
        if (!layers[rank]) {
            layers[rank] = [];
        }
        layers[rank].push(v);
    });
    var delta = 0;
    var nodeRankFactor = g.graph().nodeRankFactor;
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](layers, function(vs, i) {
        if (__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isUndefined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__isUndefined$3e$__["isUndefined"](vs) && i % nodeRankFactor !== 0) {
            --delta;
        } else if (delta) {
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](vs, function(v) {
                g.node(v).rank += delta;
            });
        }
    });
}
function addBorderNode(g, prefix, rank, order) {
    var node = {
        width: 0,
        height: 0
    };
    if (arguments.length >= 4) {
        node.rank = rank;
        node.order = order;
    }
    return addDummyNode(g, 'border', node, prefix);
}
function maxRank(g) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$max$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__max$3e$__["max"](__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__["map"](g.nodes(), function(v) {
        var rank = g.node(v).rank;
        if (!__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isUndefined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__isUndefined$3e$__["isUndefined"](rank)) {
            return rank;
        }
    }));
}
/*
 * Partition a collection into two groups: `lhs` and `rhs`. If the supplied
 * function returns true for an entry it goes into `lhs`. Otherwise it goes
 * into `rhs.
 */ function partition(collection, fn) {
    var result = {
        lhs: [],
        rhs: []
    };
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](collection, function(value) {
        if (fn(value)) {
            result.lhs.push(value);
        } else {
            result.rhs.push(value);
        }
    });
    return result;
}
/*
 * Returns a new function that wraps `fn` with a timer. The wrapper logs the
 * time it takes to execute the function.
 */ function time(name, fn) {
    var start = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$now$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__now$3e$__["now"]();
    try {
        return fn();
    } finally{
        console.log(name + ' time: ' + (__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$now$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__now$3e$__["now"]() - start) + 'ms');
    }
}
function notime(name, fn) {
    return fn();
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/add-border-segments.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "addBorderSegments": ()=>addBorderSegments
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as forEach>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/util.js [app-client] (ecmascript)");
;
;
;
function addBorderSegments(g) {
    function dfs(v) {
        var children = g.children(v);
        var node = g.node(v);
        if (children.length) {
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](children, dfs);
        }
        if (Object.prototype.hasOwnProperty.call(node, 'minRank')) {
            node.borderLeft = [];
            node.borderRight = [];
            for(var rank = node.minRank, maxRank = node.maxRank + 1; rank < maxRank; ++rank){
                addBorderNode(g, 'borderLeft', '_bl', v, node, rank);
                addBorderNode(g, 'borderRight', '_br', v, node, rank);
            }
        }
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.children(), dfs);
}
function addBorderNode(g, prop, prefix, sg, sgNode, rank) {
    var label = {
        width: 0,
        height: 0,
        rank: rank,
        borderType: prop
    };
    var prev = sgNode[prop][rank - 1];
    var curr = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDummyNode"](g, 'border', label, prefix);
    sgNode[prop][rank] = curr;
    g.setParent(curr, sg);
    if (prev) {
        g.setEdge(prev, curr, {
            weight: 1
        });
    }
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/coordinate-system.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "adjust": ()=>adjust,
    "undo": ()=>undo
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as forEach>");
;
;
function adjust(g) {
    var rankDir = g.graph().rankdir.toLowerCase();
    if (rankDir === 'lr' || rankDir === 'rl') {
        swapWidthHeight(g);
    }
}
function undo(g) {
    var rankDir = g.graph().rankdir.toLowerCase();
    if (rankDir === 'bt' || rankDir === 'rl') {
        reverseY(g);
    }
    if (rankDir === 'lr' || rankDir === 'rl') {
        swapXY(g);
        swapWidthHeight(g);
    }
}
function swapWidthHeight(g) {
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.nodes(), function(v) {
        swapWidthHeightOne(g.node(v));
    });
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.edges(), function(e) {
        swapWidthHeightOne(g.edge(e));
    });
}
function swapWidthHeightOne(attrs) {
    var w = attrs.width;
    attrs.width = attrs.height;
    attrs.height = w;
}
function reverseY(g) {
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.nodes(), function(v) {
        reverseYOne(g.node(v));
    });
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.edges(), function(e) {
        var edge = g.edge(e);
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](edge.points, reverseYOne);
        if (Object.prototype.hasOwnProperty.call(edge, 'y')) {
            reverseYOne(edge);
        }
    });
}
function reverseYOne(attrs) {
    attrs.y = -attrs.y;
}
function swapXY(g) {
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.nodes(), function(v) {
        swapXYOne(g.node(v));
    });
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.edges(), function(e) {
        var edge = g.edge(e);
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](edge.points, swapXYOne);
        if (Object.prototype.hasOwnProperty.call(edge, 'x')) {
            swapXYOne(edge);
        }
    });
}
function swapXYOne(attrs) {
    var x = attrs.x;
    attrs.x = attrs.y;
    attrs.y = x;
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/normalize.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

/**
 * TypeScript type imports:
 *
 * @import { Graph } from '../graphlib/graph.js';
 */ __turbopack_context__.s({
    "run": ()=>run,
    "undo": ()=>undo
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as forEach>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/util.js [app-client] (ecmascript)");
;
;
;
/*
 * Breaks any long edges in the graph into short segments that span 1 layer
 * each. This operation is undoable with the denormalize function.
 *
 * Pre-conditions:
 *
 *    1. The input graph is a DAG.
 *    2. Each node in the graph has a "rank" property.
 *
 * Post-condition:
 *
 *    1. All edges in the graph have a length of 1.
 *    2. Dummy nodes are added where edges have been split into segments.
 *    3. The graph is augmented with a "dummyChains" attribute which contains
 *       the first dummy in each chain of dummy nodes produced.
 */ function run(g) {
    g.graph().dummyChains = [];
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.edges(), function(edge) {
        normalizeEdge(g, edge);
    });
}
/**
 * @param {Graph} g
 */ function normalizeEdge(g, e) {
    var v = e.v;
    var vRank = g.node(v).rank;
    var w = e.w;
    var wRank = g.node(w).rank;
    var name = e.name;
    var edgeLabel = g.edge(e);
    var labelRank = edgeLabel.labelRank;
    if (wRank === vRank + 1) return;
    g.removeEdge(e);
    /**
   * @typedef {Object} Attrs
   * @property {number} width
   * @property {number} height
   * @property {ReturnType<Graph["node"]>} edgeLabel
   * @property {any} edgeObj
   * @property {ReturnType<Graph["node"]>["rank"]} rank
   * @property {string} [dummy]
   * @property {ReturnType<Graph["node"]>["labelpos"]} [labelpos]
   */ /** @type {Attrs | undefined} */ var attrs = undefined;
    var dummy, i;
    for(i = 0, ++vRank; vRank < wRank; ++i, ++vRank){
        edgeLabel.points = [];
        attrs = {
            width: 0,
            height: 0,
            edgeLabel: edgeLabel,
            edgeObj: e,
            rank: vRank
        };
        dummy = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDummyNode"](g, 'edge', attrs, '_d');
        if (vRank === labelRank) {
            attrs.width = edgeLabel.width;
            attrs.height = edgeLabel.height;
            attrs.dummy = 'edge-label';
            attrs.labelpos = edgeLabel.labelpos;
        }
        g.setEdge(v, dummy, {
            weight: edgeLabel.weight
        }, name);
        if (i === 0) {
            g.graph().dummyChains.push(dummy);
        }
        v = dummy;
    }
    g.setEdge(v, w, {
        weight: edgeLabel.weight
    }, name);
}
function undo(g) {
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.graph().dummyChains, function(v) {
        var node = g.node(v);
        var origLabel = node.edgeLabel;
        var w;
        g.setEdge(node.edgeObj, origLabel);
        while(node.dummy){
            w = g.successors(v)[0];
            g.removeNode(v);
            origLabel.points.push({
                x: node.x,
                y: node.y
            });
            if (node.dummy === 'edge-label') {
                origLabel.x = node.x;
                origLabel.y = node.y;
                origLabel.width = node.width;
                origLabel.height = node.height;
            }
            v = w;
            node = g.node(v);
        }
    });
}
}),
"[project]/frontend/node_modules/lodash-es/minBy.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseExtremum$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseExtremum.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseIteratee$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseIteratee.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseLt$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseLt.js [app-client] (ecmascript)");
;
;
;
/**
 * This method is like `_.min` except that it accepts `iteratee` which is
 * invoked for each element in `array` to generate the criterion by which
 * the value is ranked. The iteratee is invoked with one argument: (value).
 *
 * @static
 * @memberOf _
 * @since 4.0.0
 * @category Math
 * @param {Array} array The array to iterate over.
 * @param {Function} [iteratee=_.identity] The iteratee invoked per element.
 * @returns {*} Returns the minimum value.
 * @example
 *
 * var objects = [{ 'n': 1 }, { 'n': 2 }];
 *
 * _.minBy(objects, function(o) { return o.n; });
 * // => { 'n': 1 }
 *
 * // The `_.property` iteratee shorthand.
 * _.minBy(objects, 'n');
 * // => { 'n': 1 }
 */ function minBy(array, iteratee) {
    return array && array.length ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseExtremum$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(array, (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseIteratee$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(iteratee, 2), __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseLt$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]) : undefined;
}
const __TURBOPACK__default__export__ = minBy;
}),
"[project]/frontend/node_modules/lodash-es/minBy.js [app-client] (ecmascript) <export default as minBy>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "minBy": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$minBy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$minBy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/minBy.js [app-client] (ecmascript)");
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/rank/util.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "longestPath": ()=>longestPath,
    "slack": ()=>slack
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as forEach>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$min$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__min$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/min.js [app-client] (ecmascript) <export default as min>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/map.js [app-client] (ecmascript) <export default as map>");
;
;
/*
 * Initializes ranks for the input graph using the longest path algorithm. This
 * algorithm scales well and is fast in practice, it yields rather poor
 * solutions. Nodes are pushed to the lowest layer possible, leaving the bottom
 * ranks wide and leaving edges longer than necessary. However, due to its
 * speed, this algorithm is good for getting an initial ranking that can be fed
 * into other algorithms.
 *
 * This algorithm does not normalize layers because it will be used by other
 * algorithms in most cases. If using this algorithm directly, be sure to
 * run normalize at the end.
 *
 * Pre-conditions:
 *
 *    1. Input graph is a DAG.
 *    2. Input graph node labels can be assigned properties.
 *
 * Post-conditions:
 *
 *    1. Each node will be assign an (unnormalized) "rank" property.
 */ function longestPath(g) {
    var visited = {};
    function dfs(v) {
        var label = g.node(v);
        if (Object.prototype.hasOwnProperty.call(visited, v)) {
            return label.rank;
        }
        visited[v] = true;
        var rank = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$min$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__min$3e$__["min"](__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__["map"](g.outEdges(v), function(e) {
            return dfs(e.w) - g.edge(e).minlen;
        }));
        if (rank === Number.POSITIVE_INFINITY || // return value of _.map([]) for Lodash 3
        rank === undefined || // return value of _.map([]) for Lodash 4
        rank === null) {
            // return value of _.map([null])
            rank = 0;
        }
        return label.rank = rank;
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.sources(), dfs);
}
/*
 * Returns the amount of slack for the given edge. The slack is defined as the
 * difference between the length of the edge and its minimum length.
 */ function slack(g, e) {
    return g.node(e.w).rank - g.node(e.v).rank - g.edge(e).minlen;
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/rank/feasible-tree.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "feasibleTree": ()=>feasibleTree
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as forEach>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$minBy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__minBy$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/minBy.js [app-client] (ecmascript) <export default as minBy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/index.js [app-client] (ecmascript) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$graph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/graph.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$rank$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/rank/util.js [app-client] (ecmascript)");
;
;
;
;
/*
 * Constructs a spanning tree with tight edges and adjusted the input node's
 * ranks to achieve this. A tight edge is one that is has a length that matches
 * its "minlen" attribute.
 *
 * The basic structure for this function is derived from Gansner, et al., "A
 * Technique for Drawing Directed Graphs."
 *
 * Pre-conditions:
 *
 *    1. Graph must be a DAG.
 *    2. Graph must be connected.
 *    3. Graph must have at least one node.
 *    5. Graph nodes must have been previously assigned a "rank" property that
 *       respects the "minlen" property of incident edges.
 *    6. Graph edges must have a "minlen" property.
 *
 * Post-conditions:
 *
 *    - Graph nodes will have their rank adjusted to ensure that all edges are
 *      tight.
 *
 * Returns a tree (undirected graph) that is constructed using only "tight"
 * edges.
 */ function feasibleTree(g) {
    var t = new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$graph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Graph"]({
        directed: false
    });
    // Choose arbitrary node from which to start our tree
    var start = g.nodes()[0];
    var size = g.nodeCount();
    t.setNode(start, {});
    var edge, delta;
    while(tightTree(t, g) < size){
        edge = findMinSlackEdge(t, g);
        delta = t.hasNode(edge.v) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$rank$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["slack"])(g, edge) : -(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$rank$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["slack"])(g, edge);
        shiftRanks(t, g, delta);
    }
    return t;
}
/*
 * Finds a maximal tree of tight edges and returns the number of nodes in the
 * tree.
 */ function tightTree(t, g) {
    function dfs(v) {
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.nodeEdges(v), function(e) {
            var edgeV = e.v, w = v === edgeV ? e.w : edgeV;
            if (!t.hasNode(w) && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$rank$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["slack"])(g, e)) {
                t.setNode(w, {});
                t.setEdge(v, w, {});
                dfs(w);
            }
        });
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](t.nodes(), dfs);
    return t.nodeCount();
}
/*
 * Finds the edge with the smallest slack that is incident on tree and returns
 * it.
 */ function findMinSlackEdge(t, g) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$minBy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__minBy$3e$__["minBy"](g.edges(), function(e) {
        if (t.hasNode(e.v) !== t.hasNode(e.w)) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$rank$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["slack"])(g, e);
        }
    });
}
function shiftRanks(t, g, delta) {
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](t.nodes(), function(v) {
        g.node(v).rank += delta;
    });
}
}),
"[project]/frontend/node_modules/lodash-es/_createFind.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseIteratee$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseIteratee.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArrayLike$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isArrayLike.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$keys$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/keys.js [app-client] (ecmascript)");
;
;
;
/**
 * Creates a `_.find` or `_.findLast` function.
 *
 * @private
 * @param {Function} findIndexFunc The function to find the collection index.
 * @returns {Function} Returns the new find function.
 */ function createFind(findIndexFunc) {
    return function(collection, predicate, fromIndex) {
        var iterable = Object(collection);
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArrayLike$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(collection)) {
            var iteratee = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseIteratee$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(predicate, 3);
            collection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$keys$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(collection);
            predicate = function(key) {
                return iteratee(iterable[key], key, iterable);
            };
        }
        var index = findIndexFunc(collection, predicate, fromIndex);
        return index > -1 ? iterable[iteratee ? collection[index] : index] : undefined;
    };
}
const __TURBOPACK__default__export__ = createFind;
}),
"[project]/frontend/node_modules/lodash-es/toInteger.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$toFinite$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/toFinite.js [app-client] (ecmascript)");
;
/**
 * Converts `value` to an integer.
 *
 * **Note:** This method is loosely based on
 * [`ToInteger`](http://www.ecma-international.org/ecma-262/7.0/#sec-tointeger).
 *
 * @static
 * @memberOf _
 * @since 4.0.0
 * @category Lang
 * @param {*} value The value to convert.
 * @returns {number} Returns the converted integer.
 * @example
 *
 * _.toInteger(3.2);
 * // => 3
 *
 * _.toInteger(Number.MIN_VALUE);
 * // => 0
 *
 * _.toInteger(Infinity);
 * // => 1.7976931348623157e+308
 *
 * _.toInteger('3.2');
 * // => 3
 */ function toInteger(value) {
    var result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$toFinite$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value), remainder = result % 1;
    return result === result ? remainder ? result - remainder : result : 0;
}
const __TURBOPACK__default__export__ = toInteger;
}),
"[project]/frontend/node_modules/lodash-es/findIndex.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseFindIndex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseFindIndex.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseIteratee$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseIteratee.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$toInteger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/toInteger.js [app-client] (ecmascript)");
;
;
;
/* Built-in method references for those with the same name as other `lodash` methods. */ var nativeMax = Math.max;
/**
 * This method is like `_.find` except that it returns the index of the first
 * element `predicate` returns truthy for instead of the element itself.
 *
 * @static
 * @memberOf _
 * @since 1.1.0
 * @category Array
 * @param {Array} array The array to inspect.
 * @param {Function} [predicate=_.identity] The function invoked per iteration.
 * @param {number} [fromIndex=0] The index to search from.
 * @returns {number} Returns the index of the found element, else `-1`.
 * @example
 *
 * var users = [
 *   { 'user': 'barney',  'active': false },
 *   { 'user': 'fred',    'active': false },
 *   { 'user': 'pebbles', 'active': true }
 * ];
 *
 * _.findIndex(users, function(o) { return o.user == 'barney'; });
 * // => 0
 *
 * // The `_.matches` iteratee shorthand.
 * _.findIndex(users, { 'user': 'fred', 'active': false });
 * // => 1
 *
 * // The `_.matchesProperty` iteratee shorthand.
 * _.findIndex(users, ['active', false]);
 * // => 0
 *
 * // The `_.property` iteratee shorthand.
 * _.findIndex(users, 'active');
 * // => 2
 */ function findIndex(array, predicate, fromIndex) {
    var length = array == null ? 0 : array.length;
    if (!length) {
        return -1;
    }
    var index = fromIndex == null ? 0 : (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$toInteger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(fromIndex);
    if (index < 0) {
        index = nativeMax(length + index, 0);
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseFindIndex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(array, (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseIteratee$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(predicate, 3), index);
}
const __TURBOPACK__default__export__ = findIndex;
}),
"[project]/frontend/node_modules/lodash-es/find.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_createFind$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_createFind.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$findIndex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/findIndex.js [app-client] (ecmascript)");
;
;
/**
 * Iterates over elements of `collection`, returning the first element
 * `predicate` returns truthy for. The predicate is invoked with three
 * arguments: (value, index|key, collection).
 *
 * @static
 * @memberOf _
 * @since 0.1.0
 * @category Collection
 * @param {Array|Object} collection The collection to inspect.
 * @param {Function} [predicate=_.identity] The function invoked per iteration.
 * @param {number} [fromIndex=0] The index to search from.
 * @returns {*} Returns the matched element, else `undefined`.
 * @example
 *
 * var users = [
 *   { 'user': 'barney',  'age': 36, 'active': true },
 *   { 'user': 'fred',    'age': 40, 'active': false },
 *   { 'user': 'pebbles', 'age': 1,  'active': true }
 * ];
 *
 * _.find(users, function(o) { return o.age < 40; });
 * // => object for 'barney'
 *
 * // The `_.matches` iteratee shorthand.
 * _.find(users, { 'age': 1, 'active': true });
 * // => object for 'pebbles'
 *
 * // The `_.matchesProperty` iteratee shorthand.
 * _.find(users, ['active', false]);
 * // => object for 'fred'
 *
 * // The `_.property` iteratee shorthand.
 * _.find(users, 'active');
 * // => object for 'barney'
 */ var find = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_createFind$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$findIndex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]);
const __TURBOPACK__default__export__ = find;
}),
"[project]/frontend/node_modules/lodash-es/find.js [app-client] (ecmascript) <export default as find>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "find": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$find$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$find$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/find.js [app-client] (ecmascript)");
}),
"[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/components.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "components": ()=>components
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__each$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as each>");
;
;
/**
 * Finds all [connected components][] in a graph and returns an array of these
 * components. Each component is itself an array that contains the ids of nodes
 * in the component.
 *
 * [connected components]: http://en.wikipedia.org/wiki/Connected_component_(graph_theory)
 *
 * @example
 *
 * ![](https://github.com/dagrejs/graphlib/wiki/images/components.png)
 *
 * ```js
 * graphlib.alg.components(g);
 * // => [ [ 'A', 'B', 'C', 'D' ],
 * //      [ 'E', 'F', 'G' ],
 * //      [ 'H', 'I' ] ]
 * ```
 *
 * @param {Graph} g - The graph to find components in.
 * @returns {NodeID[][]} An array of components, each of which is an array of node IDs.
 *
 * @remarks This function takes `O(|V|)` time.
 */ function components(g) {
    /**
   * @type {Record<NodeID, true>}
   */ var visited = {};
    /**
   * @type {NodeID[][]}
   */ var cmpts = [];
    /**
   * @type {NodeID[]}
   */ var cmpt;
    /**
   * @param {NodeID} v - The node to visit.
   */ function dfs(v) {
        if (Object.prototype.hasOwnProperty.call(visited, v)) return;
        visited[v] = true;
        cmpt.push(v);
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__each$3e$__["each"](g.successors(v), dfs);
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__each$3e$__["each"](g.predecessors(v), dfs);
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__each$3e$__["each"](g.nodes(), function(v) {
        cmpt = [];
        dfs(v);
        if (cmpt.length) {
            cmpts.push(cmpt);
        }
    });
    return cmpts;
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/graphlib/data/priority-queue.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "PriorityQueue": ()=>PriorityQueue
});
;
/**
 * A min-priority queue data structure. This algorithm is derived from Cormen,
 * et al., "Introduction to Algorithms". The basic idea of a min-priority
 * queue is that you can efficiently (in O(1) time) get the smallest key in
 * the queue. Adding and removing elements takes O(log n) time. A key can
 * have its priority decreased in O(log n) time.
 */ class PriorityQueue {
    /**
   * @returns {number} the number of elements in the queue.
   * @remarks Takes `O(1)` time.
   */ size() {
        return this._arr.length;
    }
    /**
   * @returns {string[]} the keys that are in the queue.
   * @remarks Takes `O(n)` time.
   */ keys() {
        return this._arr.map(function(x) {
            return x.key;
        });
    }
    /**
   * @param {Object} key - The key to check for presence in the queue.
   * @returns {boolean} `true` if **key** is in the queue and `false` if not.
   */ has(key) {
        return Object.prototype.hasOwnProperty.call(this._keyIndices, key);
    }
    /**
   * @param {Object} key - The key to get the priority for.
   * @returns {number | undefined} the priority for **key**.
   * If **key** is not present in the queue then this function returns `undefined`.
   * @remarks Takes `O(1)` time.
   */ priority(key) {
        var index = this._keyIndices[key];
        if (index !== undefined) {
            return this._arr[index].priority;
        }
    }
    /**
   * @returns {string} the key for the minimum element in this queue.
   * @throws {Error} if the queue is empty.
   * @remarks Takes `O(1)` time.
   */ min() {
        if (this.size() === 0) {
            throw new Error('Queue underflow');
        }
        return this._arr[0].key;
    }
    /**
   * Inserts a new key into the priority queue.
   *
   * @remarks Takes `O(n)` time.
   *
   * @param {Object} key the key to add. This will be coerced to a `string`.
   * @param {Number} priority the initial priority for the key
   * @returns {boolean} `true` if the key was added and `false` if it was already
   * present in the queue.
   */ add(key, priority) {
        var keyIndices = this._keyIndices;
        key = String(key);
        if (!Object.prototype.hasOwnProperty.call(keyIndices, key)) {
            var arr = this._arr;
            var index = arr.length;
            keyIndices[key] = index;
            arr.push({
                key: key,
                priority: priority
            });
            this._decrease(index);
            return true;
        }
        return false;
    }
    /**
   * Removes and returns the smallest key in the queue.
   * @returns {string} the key with the smallest priority
   * @remarks Takes `O(log n)` time.
   */ removeMin() {
        this._swap(0, this._arr.length - 1);
        var min = this._arr.pop();
        delete this._keyIndices[min.key];
        this._heapify(0);
        return min.key;
    }
    /**
   * Decreases the priority for **key** to **priority**.
   *
   * @param {Object} key the key for which to raise priority
   * @param {Number} priority the new priority for the key
   * @throws {Error} if the new priority is  greater than the previous priority.
   */ decrease(key, priority) {
        var index = this._keyIndices[key];
        if (priority > this._arr[index].priority) {
            throw new Error('New priority is greater than current priority. ' + 'Key: ' + key + ' Old: ' + this._arr[index].priority + ' New: ' + priority);
        }
        this._arr[index].priority = priority;
        this._decrease(index);
    }
    /**
   * @param {number} i - Lower index.
   * @private
   */ _heapify(i) {
        var arr = this._arr;
        var l = 2 * i;
        var r = l + 1;
        var largest = i;
        if (l < arr.length) {
            largest = arr[l].priority < arr[largest].priority ? l : largest;
            if (r < arr.length) {
                largest = arr[r].priority < arr[largest].priority ? r : largest;
            }
            if (largest !== i) {
                this._swap(i, largest);
                this._heapify(largest);
            }
        }
    }
    /**
   * @param {number} index - Index to decrease.
   * @private
   */ _decrease(index) {
        var arr = this._arr;
        var priority = arr[index].priority;
        var parent;
        while(index !== 0){
            parent = index >> 1;
            if (arr[parent].priority < priority) {
                break;
            }
            this._swap(index, parent);
            index = parent;
        }
    }
    /**
   * @param {number} i - First index
   * @param {number} j - Second index
   * @private
   */ _swap(i, j) {
        var arr = this._arr;
        var keyIndices = this._keyIndices;
        var origArrI = arr[i];
        var origArrJ = arr[j];
        arr[i] = origArrJ;
        arr[j] = origArrI;
        keyIndices[origArrJ.key] = i;
        keyIndices[origArrI.key] = j;
    }
    constructor(){
        /**
     * @private
     * @type {Array<{key: string, priority: number}>}
     */ this._arr = [];
        /**
     * @private
     * @type {Record<string, number>}
     */ this._keyIndices = {};
    }
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/dijkstra.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "dijkstra": ()=>dijkstra
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$constant$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__constant$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/constant.js [app-client] (ecmascript) <export default as constant>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$data$2f$priority$2d$queue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/data/priority-queue.js [app-client] (ecmascript)");
;
;
;
var DEFAULT_WEIGHT_FUNC = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$constant$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__constant$3e$__["constant"](1);
/**
 * @typedef {Object} PathEntry
 * @property {number} distance The sum of the weights from `source` to `v`
 * along the shortest path or `Number.POSITIVE_INFINITY` if there is no path
 * from `source`.
 * @property {NodeID} [predecessor] Can be used to walk the individual
 * elements of the path from `source` to `v` in reverse order.
 */ /**
 * This function is an implementation of [Dijkstra's algorithm][] which finds
 * the shortest path from `source` to all other nodes in `g`. This
 * function returns
 *
 * [Dijkstra's algorithm]: http://en.wikipedia.org/wiki/Dijkstra%27s_algorithm
 *
 * @example
 *
 * ![](https://github.com/dagrejs/graphlib/wiki/images/dijkstra-source.png)
 * <!-- SOURCE:
 * http://dagrejs.github.io/project/dagre-d3/latest/demo/interactive-demo.html?graph=digraph%20%7B%0Anode%20%5Bshape%3Dcircle%2C%20style%3D%22fill%3Awhite%3Bstroke%3A%23333%3Bstroke-width%3A1.5px%22%5D%0Aedge%20%5Blabeloffset%3D2%20labelpos%3Dr%5D%0Arankdir%3Dlr%0A%20%20A%20-%3E%20B%5Blabel%3D10%5D%0A%20%20A%20-%3E%20C%5Blabel%3D4%5D%0A%20%20A%20-%3E%20D%5Blabel%3D2%5D%0A%20%20C%20-%3E%20B%5Blabel%3D2%5D%0A%20%20C%20-%3E%20D%5Blabel%3D8%5D%0A%20%20B%20-%3E%20E%5Blabel%3D6%5D%0A%20%20D%20-%3E%20F%5Blabel%3D2%5D%0A%20%20F%20-%3E%20E%5Blabel%3D4%5D%0A%7D
 * -->
 *
 * ```js
 * function weight(e) { return g.edge(e); }
 *
 * graphlib.alg.dijkstra(g, "A", weight);
 * // => { A: { distance: 0 },
 * //      B: { distance: 6, predecessor: 'C' },
 * //      C: { distance: 4, predecessor: 'A' },
 * //      D: { distance: 2, predecessor: 'A' },
 * //      E: { distance: 8, predecessor: 'F' },
 * //      F: { distance: 4, predecessor: 'D' } }
 * ```
 *
 * @remarks It takes `O((|E| + |V|) * log |V|)` time.
 *
 * @param {Graph} g - Input graph.
 * @param {NodeID | number} source - The source node id. Converted to a string.
 * @param {(e: EdgeObj) => number} [weightFn] - Optional function that returns
 * the weight for edge `e`. If no `weightFn` is supplied then each edge is
 * assumed to have a weight of 1.
 * @param {(v: NodeID) => EdgeObj[]} [edgeFn] - Optional function that returns
 * the ids of all edges incident to the node `v` for the purposes of shortest
 * path traversal.
 * By default this function uses the {@link Graph.outEdges} function on the
 * supplied graph.
 * @returns {Record<NodeID, PathEntry>} a map of `v -> { distance, predecessor }`.
 * @throws {Error} If any of the traversed edges has a negative edge weight.
 */ function dijkstra(g, source, weightFn, edgeFn) {
    return runDijkstra(g, String(source), weightFn || DEFAULT_WEIGHT_FUNC, edgeFn || function(v) {
        return g.outEdges(v);
    });
}
/**
 * @param {Graph} g - Input graph.
 * @param {NodeID} source - The source node id.
 * @param {(e: EdgeObj) => number} weightFn - Required weight function.
 * @param {(v: NodeID) => EdgeObj[]} edgeFn - Required edge function.
 */ function runDijkstra(g, source, weightFn, edgeFn) {
    /** @type {Record<NodeID, PathEntry>} */ var results = {};
    var pq = new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$data$2f$priority$2d$queue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PriorityQueue"]();
    /** @type {NodeID} */ var v;
    /** @type {PathEntry} */ var vEntry;
    /** @param {EdgeObj} edge */ var updateNeighbors = function(edge) {
        var w = edge.v !== v ? edge.v : edge.w;
        var wEntry = results[w];
        var weight = weightFn(edge);
        var distance = vEntry.distance + weight;
        if (weight < 0) {
            throw new Error('dijkstra does not allow negative edge weights. ' + 'Bad edge: ' + edge + ' Weight: ' + weight);
        }
        if (distance < wEntry.distance) {
            wEntry.distance = distance;
            wEntry.predecessor = v;
            pq.decrease(w, distance);
        }
    };
    g.nodes().forEach(function(v) {
        var distance = v === source ? 0 : Number.POSITIVE_INFINITY;
        results[v] = {
            distance: distance
        };
        pq.add(v, distance);
    });
    while(pq.size() > 0){
        v = pq.removeMin();
        vEntry = results[v];
        if (vEntry.distance === Number.POSITIVE_INFINITY) {
            break;
        }
        edgeFn(v).forEach(updateNeighbors);
    }
    return results;
}
}),
"[project]/frontend/node_modules/lodash-es/transform.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_arrayEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_arrayEach.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseCreate$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseCreate.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseForOwn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseForOwn.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseIteratee$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseIteratee.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getPrototype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_getPrototype.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isArray.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isBuffer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isBuffer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isFunction$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isFunction.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isObject.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isTypedArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isTypedArray.js [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
/**
 * An alternative to `_.reduce`; this method transforms `object` to a new
 * `accumulator` object which is the result of running each of its own
 * enumerable string keyed properties thru `iteratee`, with each invocation
 * potentially mutating the `accumulator` object. If `accumulator` is not
 * provided, a new object with the same `[[Prototype]]` will be used. The
 * iteratee is invoked with four arguments: (accumulator, value, key, object).
 * Iteratee functions may exit iteration early by explicitly returning `false`.
 *
 * @static
 * @memberOf _
 * @since 1.3.0
 * @category Object
 * @param {Object} object The object to iterate over.
 * @param {Function} [iteratee=_.identity] The function invoked per iteration.
 * @param {*} [accumulator] The custom accumulator value.
 * @returns {*} Returns the accumulated value.
 * @example
 *
 * _.transform([2, 3, 4], function(result, n) {
 *   result.push(n *= n);
 *   return n % 2 == 0;
 * }, []);
 * // => [4, 9]
 *
 * _.transform({ 'a': 1, 'b': 2, 'c': 1 }, function(result, value, key) {
 *   (result[value] || (result[value] = [])).push(key);
 * }, {});
 * // => { '1': ['a', 'c'], '2': ['b'] }
 */ function transform(object, iteratee, accumulator) {
    var isArr = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object), isArrLike = isArr || (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isBuffer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isTypedArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object);
    iteratee = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseIteratee$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(iteratee, 4);
    if (accumulator == null) {
        var Ctor = object && object.constructor;
        if (isArrLike) {
            accumulator = isArr ? new Ctor : [];
        } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object)) {
            accumulator = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isFunction$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(Ctor) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseCreate$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getPrototype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object)) : {};
        } else {
            accumulator = {};
        }
    }
    (isArrLike ? __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_arrayEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] : __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseForOwn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, function(value, index, object) {
        return iteratee(accumulator, value, index, object);
    });
    return accumulator;
}
const __TURBOPACK__default__export__ = transform;
}),
"[project]/frontend/node_modules/lodash-es/transform.js [app-client] (ecmascript) <export default as transform>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "transform": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$transform$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$transform$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/transform.js [app-client] (ecmascript)");
}),
"[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/dijkstra-all.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "dijkstraAll": ()=>dijkstraAll
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$transform$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__transform$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/transform.js [app-client] (ecmascript) <export default as transform>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$dijkstra$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/dijkstra.js [app-client] (ecmascript)");
;
;
;
/**
 * This function finds the shortest path from each node to every other
 * reachable node in the graph. It is similar to
 * {@link dijkstra}, but instead of returning a single-source
 * array, it returns a mapping of of `source -> alg.dijksta(g, source,
 * weightFn, edgeFn)`.
 *
 * @remarks This function takes `O(|V| * (|E| + |V|) * log |V|)` time.
 *
 * @example
 *
 * ![](https://github.com/dagrejs/graphlib/wiki/images/dijkstra-source.png)
 *
 * ```js
 * function weight(e) { return g.edge(e); }
 *
 * graphlib.alg.dijkstraAll(g, function(e) { return g.edge(e); });
 *
 * // => { A:
 * //       { A: { distance: 0 },
 * //         B: { distance: 6, predecessor: 'C' },
 * //         C: { distance: 4, predecessor: 'A' },
 * //         D: { distance: 2, predecessor: 'A' },
 * //         E: { distance: 8, predecessor: 'F' },
 * //         F: { distance: 4, predecessor: 'D' } },
 * //      B:
 * //       { A: { distance: Infinity },
 * //         B: { distance: 0 },
 * //         C: { distance: Infinity },
 * //         D: { distance: Infinity },
 * //         E: { distance: 6, predecessor: 'B' },
 * //         F: { distance: Infinity } },
 * //      C: { ... },
 * //      D: { ... },
 * //      E: { ... },
 * //      F: { ... } }
 * ```
 *
 * @param {Graph} g - Input graph.
 * @param {(e: EdgeObj) => number} [weightFunc] - Optional function that returns
 * the weight for edge `e`. If no `weightFn` is supplied then each edge is
 * assumed to have a weight of 1.
 * @param {(v: NodeID) => EdgeObj[]} [edgeFunc] - Optional function that returns
 * the ids of all edges incident to the node `v` for the purposes of shortest
 * path traversal. By default this function uses the {@link Graph.outEdges}.
 * @returns {Record<NodeID, ReturnType<typeof dijkstra>>} a mapping of of
 * `source -> alg.dijksta(g, source, weightFn, edgeFn)`.
 * @throws {Error} If any of the traversed edges has a negative edge weight.
 */ function dijkstraAll(g, weightFunc, edgeFunc) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$transform$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__transform$3e$__["transform"](g.nodes(), /**
     * @param {Record<NodeID, ReturnType<typeof dijkstra>>} acc
     * @param {NodeID} v
     */ function(acc, v) {
        acc[v] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$dijkstra$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dijkstra"])(g, v, weightFunc, edgeFunc);
    }, {});
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/tarjan.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

/**
 * @import { Graph, NodeID } from '../graph.js';
 */ __turbopack_context__.s({
    "tarjan": ()=>tarjan
});
;
/**
 * This function is an implementation of [Tarjan's algorithm][] which finds
 * all [strongly connected components][] in the directed graph `g`. Each
 * strongly connected component is composed of nodes that can reach all other
 * nodes in the component via directed edges. A strongly connected component
 * can consist of a single node if that node cannot both reach and be reached
 * by any other specific node in the graph. Components of more than one node
 * are guaranteed to have at least one cycle.
 *
 * [Tarjan's algorithm]: http://en.wikipedia.org/wiki/Tarjan's_strongly_connected_components_algorithm
 * [strongly connected components]: http://en.wikipedia.org/wiki/Strongly_connected_component
 *
 * @example
 *
 * ![](https://github.com/dagrejs/graphlib/wiki/images/tarjan.png)
 * <!-- SOURCE:
 * digraph {
 * node [shape=circle, style="fill:white;stroke:#333;stroke-width:1.5px"]
 * edge [lineInterpolate=bundle]
 * rankdir=lr
 *
 * A -> B -> C -> D -> H -> G -> F
 * F -> G
 * D -> C
 * H -> D
 * B -> E -> G
 * E -> A
 * }
 * -->
 *
 * ```js
 * graphlib.alg.tarjan(g);
 * // => [ [ 'F', 'G' ],
 * //      [ 'H', 'D', 'C' ],
 * //      [ 'E', 'B', 'A' ] ]
 * ```
 *
 * @param {Graph} g - The directed graph to analyze.
 * @returns {NodeID[][]} an array of components. Each component is itself an
 * array that contains the ids of all nodes in the component.
 */ function tarjan(g) {
    var index = 0;
    /** @type {NodeID[]} */ var stack = [];
    /**
   * @type {Record<NodeID, { onStack: boolean, lowlink: number, index: number }>}
   */ var visited = {};
    /** @type {NodeID[][]} */ var results = [];
    /**
   * @param {NodeID} v - Node to recursively visit
   */ function dfs(v) {
        var entry = visited[v] = {
            onStack: true,
            lowlink: index,
            index: index++
        };
        stack.push(v);
        g.successors(v).forEach(function(w) {
            if (!Object.prototype.hasOwnProperty.call(visited, w)) {
                dfs(w);
                entry.lowlink = Math.min(entry.lowlink, visited[w].lowlink);
            } else if (visited[w].onStack) {
                entry.lowlink = Math.min(entry.lowlink, visited[w].index);
            }
        });
        if (entry.lowlink === entry.index) {
            /** @type {NodeID[]} */ var cmpt = [];
            /** @type {NodeID} */ var w;
            do {
                w = stack.pop();
                visited[w].onStack = false;
                cmpt.push(w);
            }while (v !== w)
            results.push(cmpt);
        }
    }
    g.nodes().forEach(function(v) {
        if (!Object.prototype.hasOwnProperty.call(visited, v)) {
            dfs(v);
        }
    });
    return results;
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/find-cycles.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "findCycles": ()=>findCycles
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$filter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__filter$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/filter.js [app-client] (ecmascript) <export default as filter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$tarjan$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/tarjan.js [app-client] (ecmascript)");
;
;
;
/**
 * Given a Graph, `g`, this function returns all nodes that
 * are part of a cycle. As there may be more than one cycle in a graph this
 * function return an array of these cycles, where each cycle is itself
 * represented by an array of ids for each node involved in that cycle.
 *
 * @remarks
 *
 * {@link isAcyclic} is more efficient if you only need to
 * determine whether a graph has a cycle or not.
 *
 * @example
 *
 * ```js
 * var g = new graphlib.Graph();
 * g.setNode(1);
 * g.setNode(2);
 * g.setNode(3);
 * g.setEdge(1, 2);
 * g.setEdge(2, 3);
 *
 * graphlib.alg.findCycles(g);
 * // => []
 *
 * g.setEdge(3, 1);
 * graphlib.alg.findCycles(g);
 * // => [ [ '3', '2', '1' ] ]
 *
 * g.setNode(4);
 * g.setNode(5);
 * g.setEdge(4, 5);
 * g.setEdge(5, 4);
 * graphlib.alg.findCycles(g);
 * // => [ [ '3', '2', '1' ], [ '5', '4' ] ]
 * ```
 *
 * @param {Graph} g - The graph to analyze.
 * @returns {NodeID[][]} An array of cycles. Each cycle is itself an array
 * that contains the ids of all nodes in the cycle.
 */ function findCycles(g) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$filter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__filter$3e$__["filter"]((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$tarjan$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tarjan"])(g), function(cmpt) {
        return cmpt.length > 1 || cmpt.length === 1 && g.hasEdge(cmpt[0], cmpt[0]);
    });
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/floyd-warshall.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "floydWarshall": ()=>floydWarshall
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$constant$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__constant$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/constant.js [app-client] (ecmascript) <export default as constant>");
;
;
var DEFAULT_WEIGHT_FUNC = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$constant$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__constant$3e$__["constant"](1);
/**
 * This function is an implementation of the [Floyd-Warshall algorithm][],
 * which finds the shortest path from each node to every other reachable node
 * in the graph. It is similar to {@link dijkstraAll}, but
 * it handles negative edge weights and is more efficient for some types of
 * graphs.
 *
 * [Floyd-Warshall algorithm]: https://en.wikipedia.org/wiki/Floyd-Warshall_algorithm
 *
 * @remarks This algorithm takes `O(|V|^3)` time.
 *
 * @example
 *
 * ![](https://github.com/dagrejs/graphlib/wiki/images/dijkstra-source.png)
 *
 * ```js
 * function weight(e) { return g.edge(e); }
 *
 * graphlib.alg.floydWarshall(g, function(e) { return g.edge(e); });
 *
 * // => { A:
 * //       { A: { distance: 0 },
 * //         B: { distance: 6, predecessor: 'C' },
 * //         C: { distance: 4, predecessor: 'A' },
 * //         D: { distance: 2, predecessor: 'A' },
 * //         E: { distance: 8, predecessor: 'F' },
 * //         F: { distance: 4, predecessor: 'D' } },
 * //      B:
 * //       { A: { distance: Infinity },
 * //         B: { distance: 0 },
 * //         C: { distance: Infinity },
 * //         D: { distance: Infinity },
 * //         E: { distance: 6, predecessor: 'B' },
 * //         F: { distance: Infinity } },
 * //      C: { ... },
 * //      D: { ... },
 * //      E: { ... },
 * //      F: { ... } }
 * ```
 *
 * @param {Graph} g - The graph to analyze.
 * @param {(e: EdgeObj) => number} [weightFn] - Optional function that returns
 * the weight for edge `e`. If no `weightFn` is supplied then each edge is
 * assumed to have a weight of 1.
 * @param {(v: NodeID) => EdgeObj[]} [edgeFn] - Optional function that returns
 * the ids of all edges incident to the node `v` for the purposes of shortest
 * path traversal.
 * By default this function uses the {@link Graph.outEdges} function on the
 * supplied graph.
 * @returns {Record<NodeID, Record<NodeID, PathEntry>>} a map of
 * `source -> { target -> { distance, predecessor }`.
 */ function floydWarshall(g, weightFn, edgeFn) {
    return runFloydWarshall(g, weightFn || DEFAULT_WEIGHT_FUNC, edgeFn || function(v) {
        return g.outEdges(v);
    });
}
/**
 * @param {Graph} g - Input graph.
 * @param {(e: EdgeObj) => number} weightFn - Required weight function.
 * @param {(v: NodeID) => EdgeObj[]} edgeFn - Required edge function.
 */ function runFloydWarshall(g, weightFn, edgeFn) {
    /** @type {Record<NodeID, Record<NodeID, PathEntry>>} */ var results = {};
    var nodes = g.nodes();
    nodes.forEach(function(v) {
        results[v] = {};
        results[v][v] = {
            distance: 0
        };
        nodes.forEach(function(w) {
            if (v !== w) {
                results[v][w] = {
                    distance: Number.POSITIVE_INFINITY
                };
            }
        });
        edgeFn(v).forEach(function(edge) {
            var w = edge.v === v ? edge.w : edge.v;
            var d = weightFn(edge);
            results[v][w] = {
                distance: d,
                predecessor: v
            };
        });
    });
    nodes.forEach(function(k) {
        var rowK = results[k];
        nodes.forEach(function(i) {
            var rowI = results[i];
            nodes.forEach(function(j) {
                var ik = rowI[k];
                var kj = rowK[j];
                var ij = rowI[j];
                var altDistance = ik.distance + kj.distance;
                if (altDistance < ij.distance) {
                    ij.distance = altDistance;
                    ij.predecessor = kj.predecessor;
                }
            });
        });
    });
    return results;
}
}),
"[project]/frontend/node_modules/lodash-es/isString.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseGetTag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseGetTag.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isArray.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObjectLike$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isObjectLike.js [app-client] (ecmascript)");
;
;
;
/** `Object#toString` result references. */ var stringTag = '[object String]';
/**
 * Checks if `value` is classified as a `String` primitive or object.
 *
 * @static
 * @since 0.1.0
 * @memberOf _
 * @category Lang
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is a string, else `false`.
 * @example
 *
 * _.isString('abc');
 * // => true
 *
 * _.isString(1);
 * // => false
 */ function isString(value) {
    return typeof value == 'string' || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObjectLike$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseGetTag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value) == stringTag;
}
const __TURBOPACK__default__export__ = isString;
}),
"[project]/frontend/node_modules/lodash-es/_asciiSize.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseProperty$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseProperty.js [app-client] (ecmascript)");
;
/**
 * Gets the size of an ASCII `string`.
 *
 * @private
 * @param {string} string The string inspect.
 * @returns {number} Returns the string size.
 */ var asciiSize = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseProperty$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])('length');
const __TURBOPACK__default__export__ = asciiSize;
}),
"[project]/frontend/node_modules/lodash-es/_hasUnicode.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

/** Used to compose unicode character classes. */ __turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var rsAstralRange = '\\ud800-\\udfff', rsComboMarksRange = '\\u0300-\\u036f', reComboHalfMarksRange = '\\ufe20-\\ufe2f', rsComboSymbolsRange = '\\u20d0-\\u20ff', rsComboRange = rsComboMarksRange + reComboHalfMarksRange + rsComboSymbolsRange, rsVarRange = '\\ufe0e\\ufe0f';
/** Used to compose unicode capture groups. */ var rsZWJ = '\\u200d';
/** Used to detect strings with [zero-width joiners or code points from the astral planes](http://eev.ee/blog/2015/09/12/dark-corners-of-unicode/). */ var reHasUnicode = RegExp('[' + rsZWJ + rsAstralRange + rsComboRange + rsVarRange + ']');
/**
 * Checks if `string` contains Unicode symbols.
 *
 * @private
 * @param {string} string The string to inspect.
 * @returns {boolean} Returns `true` if a symbol is found, else `false`.
 */ function hasUnicode(string) {
    return reHasUnicode.test(string);
}
const __TURBOPACK__default__export__ = hasUnicode;
}),
"[project]/frontend/node_modules/lodash-es/_unicodeSize.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

/** Used to compose unicode character classes. */ __turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var rsAstralRange = '\\ud800-\\udfff', rsComboMarksRange = '\\u0300-\\u036f', reComboHalfMarksRange = '\\ufe20-\\ufe2f', rsComboSymbolsRange = '\\u20d0-\\u20ff', rsComboRange = rsComboMarksRange + reComboHalfMarksRange + rsComboSymbolsRange, rsVarRange = '\\ufe0e\\ufe0f';
/** Used to compose unicode capture groups. */ var rsAstral = '[' + rsAstralRange + ']', rsCombo = '[' + rsComboRange + ']', rsFitz = '\\ud83c[\\udffb-\\udfff]', rsModifier = '(?:' + rsCombo + '|' + rsFitz + ')', rsNonAstral = '[^' + rsAstralRange + ']', rsRegional = '(?:\\ud83c[\\udde6-\\uddff]){2}', rsSurrPair = '[\\ud800-\\udbff][\\udc00-\\udfff]', rsZWJ = '\\u200d';
/** Used to compose unicode regexes. */ var reOptMod = rsModifier + '?', rsOptVar = '[' + rsVarRange + ']?', rsOptJoin = '(?:' + rsZWJ + '(?:' + [
    rsNonAstral,
    rsRegional,
    rsSurrPair
].join('|') + ')' + rsOptVar + reOptMod + ')*', rsSeq = rsOptVar + reOptMod + rsOptJoin, rsSymbol = '(?:' + [
    rsNonAstral + rsCombo + '?',
    rsCombo,
    rsRegional,
    rsSurrPair,
    rsAstral
].join('|') + ')';
/** Used to match [string symbols](https://mathiasbynens.be/notes/javascript-unicode). */ var reUnicode = RegExp(rsFitz + '(?=' + rsFitz + ')|' + rsSymbol + rsSeq, 'g');
/**
 * Gets the size of a Unicode `string`.
 *
 * @private
 * @param {string} string The string inspect.
 * @returns {number} Returns the string size.
 */ function unicodeSize(string) {
    var result = reUnicode.lastIndex = 0;
    while(reUnicode.test(string)){
        ++result;
    }
    return result;
}
const __TURBOPACK__default__export__ = unicodeSize;
}),
"[project]/frontend/node_modules/lodash-es/_stringSize.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_asciiSize$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_asciiSize.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_hasUnicode$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_hasUnicode.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_unicodeSize$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_unicodeSize.js [app-client] (ecmascript)");
;
;
;
/**
 * Gets the number of symbols in `string`.
 *
 * @private
 * @param {string} string The string to inspect.
 * @returns {number} Returns the string size.
 */ function stringSize(string) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_hasUnicode$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(string) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_unicodeSize$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(string) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_asciiSize$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(string);
}
const __TURBOPACK__default__export__ = stringSize;
}),
"[project]/frontend/node_modules/lodash-es/size.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseKeys$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseKeys.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getTag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_getTag.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArrayLike$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isArrayLike.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isString$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isString.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_stringSize$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_stringSize.js [app-client] (ecmascript)");
;
;
;
;
;
/** `Object#toString` result references. */ var mapTag = '[object Map]', setTag = '[object Set]';
/**
 * Gets the size of `collection` by returning its length for array-like
 * values or the number of own enumerable string keyed properties for objects.
 *
 * @static
 * @memberOf _
 * @since 0.1.0
 * @category Collection
 * @param {Array|Object|string} collection The collection to inspect.
 * @returns {number} Returns the collection size.
 * @example
 *
 * _.size([1, 2, 3]);
 * // => 3
 *
 * _.size({ 'a': 1, 'b': 2 });
 * // => 2
 *
 * _.size('pebbles');
 * // => 7
 */ function size(collection) {
    if (collection == null) {
        return 0;
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArrayLike$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(collection)) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isString$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(collection) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_stringSize$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(collection) : collection.length;
    }
    var tag = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getTag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(collection);
    if (tag == mapTag || tag == setTag) {
        return collection.size;
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseKeys$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(collection).length;
}
const __TURBOPACK__default__export__ = size;
}),
"[project]/frontend/node_modules/lodash-es/size.js [app-client] (ecmascript) <export default as size>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "size": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$size$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$size$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/size.js [app-client] (ecmascript)");
}),
"[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/topsort.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "CycleException": ()=>CycleException,
    "topsort": ()=>topsort
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__each$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as each>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$size$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__size$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/size.js [app-client] (ecmascript) <export default as size>");
;
;
topsort.CycleException = CycleException;
/**
 * An implementation of [topological sorting](https://en.wikipedia.org/wiki/Topological_sorting).
 *
 * @remarks Takes `O(|V| + |E|)` time.
 *
 * @example
 *
 * ![](https://github.com/dagrejs/graphlib/wiki/images/topsort.png)
 *
 * ```js
 * graphlib.alg.topsort(g)
 * // [ '1', '2', '3', '4' ] or [ '1', '3', '2', '4' ]
 * ```
 *
 * @param {Graph} g - The graph to sort.
 * @returns {NodeID[]} an array of nodes
 * such that for each edge `u -> v`, `u` appears before `v` in the array.
 * @throws {CycleException} If the graph has a cycle so that it is impossible
 * to generate a topological sort.
 */ function topsort(g) {
    /** @type {Record<NodeID, true>} */ var visited = {};
    /** @type {Record<NodeID, true>} */ var stack = {};
    /** @type {NodeID[]} */ var results = [];
    /**
   * @param {NodeID} node - Node to recursively visit.
   */ function visit(node) {
        if (Object.prototype.hasOwnProperty.call(stack, node)) {
            throw new CycleException();
        }
        if (!Object.prototype.hasOwnProperty.call(visited, node)) {
            stack[node] = true;
            visited[node] = true;
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__each$3e$__["each"](g.predecessors(node), visit);
            delete stack[node];
            results.push(node);
        }
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__each$3e$__["each"](g.sinks(), visit);
    if (__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$size$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__size$3e$__["size"](visited) !== g.nodeCount()) {
        throw new CycleException();
    }
    return results;
}
/**
 * @class
 */ function CycleException() {}
CycleException.prototype = new Error(); // must be an instance of Error to pass testing
}),
"[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/is-acyclic.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "isAcyclic": ()=>isAcyclic
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$topsort$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/topsort.js [app-client] (ecmascript)");
;
;
/**
 * Given a Graph, `g`, this function returns `true` if the
 * graph has no cycles and returns `false` if it does.
 *
 * @remarks
 * This algorithm returns
 * as soon as it detects the first cycle. You can use
 * {@link ../findCycles} to get the actual list of cycles in the
 * graph.
 *
 * @example
 *
 * ```js
 * var g = new graphlib.Graph();
 * g.setNode(1);
 * g.setNode(2);
 * g.setNode(3);
 * g.setEdge(1, 2);
 * g.setEdge(2, 3);
 *
 * graphlib.alg.isAcyclic(g);
 * // => true
 *
 * g.setEdge(3, 1);
 * graphlib.alg.isAcyclic(g);
 * // => false
 * ```
 *
 * @param {Graph} g - The graph to analyze.
 * @returns {boolean} `true` if the graph is acyclic, `false` otherwise.
 */ function isAcyclic(g) {
    try {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$topsort$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["topsort"])(g);
    } catch (e) {
        if (e instanceof __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$topsort$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CycleException"]) {
            return false;
        }
        throw e;
    }
    return true;
}
}),
"[project]/frontend/node_modules/lodash-es/isArray.js [app-client] (ecmascript) <export default as isArray>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "isArray": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isArray.js [app-client] (ecmascript)");
}),
"[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/dfs.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "dfs": ()=>dfs
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__isArray$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isArray.js [app-client] (ecmascript) <export default as isArray>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__each$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as each>");
;
;
/**
 * A helper that preforms a pre- or post-order traversal on the input graph
 * and returns the nodes in the order they were visited. If the graph is
 * undirected then this algorithm will navigate using neighbors. If the graph
 * is directed then this algorithm will navigate using successors.
 *
 * @param {Graph} g - Input graph.
 * @param {NodeID[] | NodeID} vs - Starting node or array of nodes.
 * @param {'post' | 'pre'} order - The order to use. Must be one of "pre" or "post".
 * @returns {NodeID[]} The nodes in the order they were visited.
 */ function dfs(g, vs, order) {
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__isArray$3e$__["isArray"](vs)) {
        vs = [
            vs
        ];
    }
    /** @type {Parameters<typeof doDfs>[4]} */ var navigation = (g.isDirected() ? g.successors : g.neighbors).bind(g);
    /** @type {Parameters<typeof doDfs>[5]} */ var acc = [];
    /** @type {Parameters<typeof doDfs>[3]} */ var visited = {};
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__each$3e$__["each"](vs, function(v) {
        if (!g.hasNode(v)) {
            throw new Error('Graph does not have node: ' + v);
        }
        doDfs(g, v, order === 'post', visited, navigation, acc);
    });
    return acc;
}
/**
 * @param {Graph} g - Input graph.
 * @param {NodeID} v - The node to visit.
 * @param {boolean} postorder - Whether to do postorder traversal.
 * @param {Record<NodeID, true>} visited - Visited nodes.
 * @param {(node: NodeID) => (NodeID[] | undefined)} navigation - Function to get
 * neighbors/successors.
 * @param {NodeID[]} acc - Accumulator for visited nodes.
 */ function doDfs(g, v, postorder, visited, navigation, acc) {
    if (!Object.prototype.hasOwnProperty.call(visited, v)) {
        visited[v] = true;
        if (!postorder) {
            acc.push(v);
        }
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__each$3e$__["each"](navigation(v), function(w) {
            doDfs(g, w, postorder, visited, navigation, acc);
        });
        if (postorder) {
            acc.push(v);
        }
    }
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/postorder.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "postorder": ()=>postorder
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$dfs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/dfs.js [app-client] (ecmascript)");
;
;
/**
 * This function performs a [postorder traversal][] of the graph `g` starting
 * at the nodes `vs`. For each node visited, `v`,  the function `callback(v)`
 * is called.
 *
 * [postorder traversal]: https://en.wikipedia.org/wiki/Tree_traversal#Depth-first
 *
 * @example
 *
 * ![](https://github.com/dagrejs/graphlib/wiki/images/preorder.png)
 *
 * ```js
 * graphlib.alg.postorder(g, "A");
 * // => One of:
 * // [ "B", "D", "E", C", "A" ]
 * // [ "B", "E", "D", C", "A" ]
 * // [ "D", "E", "C", B", "A" ]
 * // [ "E", "D", "C", B", "A" ]
 * ```
 *
 * @param {Parameters<typeof dfs>[0]} g - The graph to traverse.
 * @param {Parameters<typeof dfs>[1]} vs - Nodes to start the traversal from.
 * @returns {ReturnType<typeof dfs>} The nodes in the order they were visited.
 */ function postorder(g, vs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$dfs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dfs"])(g, vs, 'post');
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/preorder.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "preorder": ()=>preorder
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$dfs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/dfs.js [app-client] (ecmascript)");
;
;
/**
 * This function performs a [preorder traversal][] of the graph `g` starting
 * at the nodes `vs`. For each node visited, `v`,  the function `callback(v)`
 * is called.
 *
 * [preorder traversal]: https://en.wikipedia.org/wiki/Tree_traversal#Depth-first
 *
 * @example
 *
 * ![](https://github.com/dagrejs/graphlib/wiki/images/preorder.png)
 * <!-- SOURCE:
 * http://dagrejs.github.io/project/dagre-d3/latest/demo/interactive-demo.html?graph=digraph%20%7B%0Anode%20%5Bshape%3Dcircle%2C%20style%3D%22fill%3Awhite%3Bstroke%3A%23333%3Bstroke-width%3A1.5px%22%5D%0Aedge%20%5Blabeloffset%3D2%20labelpos%3Dr%5D%0Arankdir%3Dlr%0A%20%20A%20-%3E%20B%0A%20%20A%20-%3E%20C%0A%20%20C%20-%3E%20D%0A%20%20C%20-%3E%20E%0A%7D
 * -->
 *
 * ```js
 * graphlib.alg.preorder(g, "A");
 * // => One of:
 * // [ "A", "B", "C", "D", "E" ]
 * // [ "A", "B", "C", "E", "D" ]
 * // [ "A", "C", "D", "E", "B" ]
 * // [ "A", "C", "E", "D", "B" ]
 * ```
 *
 * @param {Parameters<typeof dfs>[0]} g - The graph to traverse.
 * @param {Parameters<typeof dfs>[1]} vs - Nodes to start the traversal from.
 * @returns {ReturnType<typeof dfs>} The nodes in the order they were visited.
 */ function preorder(g, vs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$dfs$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dfs"])(g, vs, 'pre');
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/prim.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "prim": ()=>prim
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__each$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as each>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$data$2f$priority$2d$queue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/data/priority-queue.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$graph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/graph.js [app-client] (ecmascript)");
;
;
;
;
/**
 * [Prim's algorithm][] takes a connected undirected graph and generates a
 * [minimum spanning tree][]. This function returns the minimum spanning
 * tree as an undirected graph. This algorithm is derived from the description
 * in "Introduction to Algorithms", Third Edition, Cormen, et al., Pg 634.
 *
 * [Prim's algorithm]: https://en.wikipedia.org/wiki/Prim's_algorithm
 * [minimum spanning tree]: https://en.wikipedia.org/wiki/Minimum_spanning_tree
 *
 * @remarks This function takes `O(|E| log |V|)` time.
 *
 * @example
 *
 * ![](https://github.com/dagrejs/graphlib/wiki/images/prim-input.png)
 * <!-- SOURCE:
 * digraph {
 * node [shape=circle, style="fill:white;stroke:#333;stroke-width:1.5px"]
 * edge [labeloffset=2 labelpos=r arrowhead="none"]
 * rankdir=lr
 * A -> B [label=3]
 * A -> D [label=12]
 * B -> C [label=6]
 * B -> D [label=1]
 * C -> D [label=1]
 * D -> E [label=2]
 * C -> E [label=9]
 * }
 * -->
 *
 * ```js
 * function weight(e) { return g(e); }
 * graphlib.alg.prim(g, weight);
 * ```
 *
 * Returns a tree (represented as a Graph) of the following form:
 *
 * ![](https://github.com/dagrejs/graphlib/wiki/images/prim-output.png)
 * <!-- SOURCE:
 * digraph {
 * node [shape=circle, style="fill:white;stroke:#333;stroke-width:1.5px"]
 * edge [labeloffset=2 labelpos=r arrowhead="none"]
 * rankdir=lr
 * A -> B
 * B -> D
 * C -> D
 * D -> E
 * }
 * -->
 *
 * @param {Graph} g - The input undirected connected graph.
 * @param {(e: EdgeObj) => number} weightFunc - Function that returns
 * the weight for edge `e`.
 * @returns {Graph<undefined, undefined, undefined>} The minimum spanning tree
 * as an undirected graph.
 * @throws {Error} If the input graph is not connected.
 */ function prim(g, weightFunc) {
    var result = new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$graph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Graph"]();
    /** @type {Record<NodeID, NodeID>} */ var parents = {};
    var pq = new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$data$2f$priority$2d$queue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PriorityQueue"]();
    /** @type {NodeID} */ var v;
    /**
   * @param {EdgeObj} edge - Edge to examine for possible inclusion in the
   * minimum spanning tree.
   */ function updateNeighbors(edge) {
        var w = edge.v === v ? edge.w : edge.v;
        var pri = pq.priority(w);
        if (pri !== undefined) {
            var edgeWeight = weightFunc(edge);
            if (edgeWeight < pri) {
                parents[w] = v;
                pq.decrease(w, edgeWeight);
            }
        }
    }
    if (g.nodeCount() === 0) {
        return result;
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__each$3e$__["each"](g.nodes(), function(v) {
        pq.add(v, Number.POSITIVE_INFINITY);
        result.setNode(v);
    });
    // Start from an arbitrary node
    pq.decrease(g.nodes()[0], 0);
    var init = false;
    while(pq.size() > 0){
        v = pq.removeMin();
        if (Object.prototype.hasOwnProperty.call(parents, v)) {
            result.setEdge(v, parents[v]);
        } else if (init) {
            throw new Error('Input graph is not connected: ' + g);
        } else {
            init = true;
        }
        g.nodeEdges(v).forEach(updateNeighbors);
    }
    return result;
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/index.js [app-client] (ecmascript) <locals>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$components$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/components.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$dijkstra$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/dijkstra.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$dijkstra$2d$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/dijkstra-all.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$find$2d$cycles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/find-cycles.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$floyd$2d$warshall$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/floyd-warshall.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$is$2d$acyclic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/is-acyclic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$postorder$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/postorder.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$preorder$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/preorder.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$prim$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/prim.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$tarjan$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/tarjan.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$topsort$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/topsort.js [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
}),
"[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/index.js [app-client] (ecmascript) <module evaluation>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$components$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/components.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$dijkstra$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/dijkstra.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$dijkstra$2d$all$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/dijkstra-all.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$find$2d$cycles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/find-cycles.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$floyd$2d$warshall$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/floyd-warshall.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$is$2d$acyclic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/is-acyclic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$postorder$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/postorder.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$preorder$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/preorder.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$prim$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/prim.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$tarjan$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/tarjan.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$topsort$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/topsort.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/index.js [app-client] (ecmascript) <locals>");
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/rank/network-simplex.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "networkSimplex": ()=>networkSimplex
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as forEach>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$find$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__find$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/find.js [app-client] (ecmascript) <export default as find>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$filter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__filter$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/filter.js [app-client] (ecmascript) <export default as filter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$minBy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__minBy$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/minBy.js [app-client] (ecmascript) <export default as minBy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/index.js [app-client] (ecmascript) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$postorder$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/postorder.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$preorder$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/alg/preorder.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/util.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$rank$2f$feasible$2d$tree$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/rank/feasible-tree.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$rank$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/rank/util.js [app-client] (ecmascript)");
;
;
;
;
;
;
// Expose some internals for testing purposes
networkSimplex.initLowLimValues = initLowLimValues;
networkSimplex.initCutValues = initCutValues;
networkSimplex.calcCutValue = calcCutValue;
networkSimplex.leaveEdge = leaveEdge;
networkSimplex.enterEdge = enterEdge;
networkSimplex.exchangeEdges = exchangeEdges;
/*
 * The network simplex algorithm assigns ranks to each node in the input graph
 * and iteratively improves the ranking to reduce the length of edges.
 *
 * Preconditions:
 *
 *    1. The input graph must be a DAG.
 *    2. All nodes in the graph must have an object value.
 *    3. All edges in the graph must have "minlen" and "weight" attributes.
 *
 * Postconditions:
 *
 *    1. All nodes in the graph will have an assigned "rank" attribute that has
 *       been optimized by the network simplex algorithm. Ranks start at 0.
 *
 *
 * A rough sketch of the algorithm is as follows:
 *
 *    1. Assign initial ranks to each node. We use the longest path algorithm,
 *       which assigns ranks to the lowest position possible. In general this
 *       leads to very wide bottom ranks and unnecessarily long edges.
 *    2. Construct a feasible tight tree. A tight tree is one such that all
 *       edges in the tree have no slack (difference between length of edge
 *       and minlen for the edge). This by itself greatly improves the assigned
 *       rankings by shorting edges.
 *    3. Iteratively find edges that have negative cut values. Generally a
 *       negative cut value indicates that the edge could be removed and a new
 *       tree edge could be added to produce a more compact graph.
 *
 * Much of the algorithms here are derived from Gansner, et al., "A Technique
 * for Drawing Directed Graphs." The structure of the file roughly follows the
 * structure of the overall algorithm.
 */ function networkSimplex(g) {
    g = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["simplify"])(g);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$rank$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["longestPath"])(g);
    var t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$rank$2f$feasible$2d$tree$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["feasibleTree"])(g);
    initLowLimValues(t);
    initCutValues(t, g);
    var e, f;
    while(e = leaveEdge(t)){
        f = enterEdge(t, g, e);
        exchangeEdges(t, g, e, f);
    }
}
/*
 * Initializes cut values for all edges in the tree.
 */ function initCutValues(t, g) {
    var vs = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$postorder$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["postorder"](t, t.nodes());
    vs = vs.slice(0, vs.length - 1);
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](vs, function(v) {
        assignCutValue(t, g, v);
    });
}
function assignCutValue(t, g, child) {
    var childLab = t.node(child);
    var parent = childLab.parent;
    t.edge(child, parent).cutvalue = calcCutValue(t, g, child);
}
/*
 * Given the tight tree, its graph, and a child in the graph calculate and
 * return the cut value for the edge between the child and its parent.
 */ function calcCutValue(t, g, child) {
    var childLab = t.node(child);
    var parent = childLab.parent;
    // True if the child is on the tail end of the edge in the directed graph
    var childIsTail = true;
    // The graph's view of the tree edge we're inspecting
    var graphEdge = g.edge(child, parent);
    // The accumulated cut value for the edge between this node and its parent
    var cutValue = 0;
    if (!graphEdge) {
        childIsTail = false;
        graphEdge = g.edge(parent, child);
    }
    cutValue = graphEdge.weight;
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.nodeEdges(child), function(e) {
        var isOutEdge = e.v === child, other = isOutEdge ? e.w : e.v;
        if (other !== parent) {
            var pointsToHead = isOutEdge === childIsTail, otherWeight = g.edge(e).weight;
            cutValue += pointsToHead ? otherWeight : -otherWeight;
            if (isTreeEdge(t, child, other)) {
                var otherCutValue = t.edge(child, other).cutvalue;
                cutValue += pointsToHead ? -otherCutValue : otherCutValue;
            }
        }
    });
    return cutValue;
}
function initLowLimValues(tree, root) {
    if (arguments.length < 2) {
        root = tree.nodes()[0];
    }
    dfsAssignLowLim(tree, {}, 1, root);
}
function dfsAssignLowLim(tree, visited, nextLim, v, parent) {
    var low = nextLim;
    var label = tree.node(v);
    visited[v] = true;
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](tree.neighbors(v), function(w) {
        if (!Object.prototype.hasOwnProperty.call(visited, w)) {
            nextLim = dfsAssignLowLim(tree, visited, nextLim, w, v);
        }
    });
    label.low = low;
    label.lim = nextLim++;
    if (parent) {
        label.parent = parent;
    } else {
        // TODO should be able to remove this when we incrementally update low lim
        delete label.parent;
    }
    return nextLim;
}
function leaveEdge(tree) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$find$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__find$3e$__["find"](tree.edges(), function(e) {
        return tree.edge(e).cutvalue < 0;
    });
}
function enterEdge(t, g, edge) {
    var v = edge.v;
    var w = edge.w;
    // For the rest of this function we assume that v is the tail and w is the
    // head, so if we don't have this edge in the graph we should flip it to
    // match the correct orientation.
    if (!g.hasEdge(v, w)) {
        v = edge.w;
        w = edge.v;
    }
    var vLabel = t.node(v);
    var wLabel = t.node(w);
    var tailLabel = vLabel;
    var flip = false;
    // If the root is in the tail of the edge then we need to flip the logic that
    // checks for the head and tail nodes in the candidates function below.
    if (vLabel.lim > wLabel.lim) {
        tailLabel = wLabel;
        flip = true;
    }
    var candidates = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$filter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__filter$3e$__["filter"](g.edges(), function(edge) {
        return flip === isDescendant(t, t.node(edge.v), tailLabel) && flip !== isDescendant(t, t.node(edge.w), tailLabel);
    });
    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$minBy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__minBy$3e$__["minBy"](candidates, function(edge) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$rank$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["slack"])(g, edge);
    });
}
function exchangeEdges(t, g, e, f) {
    var v = e.v;
    var w = e.w;
    t.removeEdge(v, w);
    t.setEdge(f.v, f.w, {});
    initLowLimValues(t);
    initCutValues(t, g);
    updateRanks(t, g);
}
function updateRanks(t, g) {
    var root = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$find$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__find$3e$__["find"](t.nodes(), function(v) {
        return !g.node(v).parent;
    });
    var vs = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$alg$2f$preorder$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["preorder"](t, root);
    vs = vs.slice(1);
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](vs, function(v) {
        var parent = t.node(v).parent, edge = g.edge(v, parent), flipped = false;
        if (!edge) {
            edge = g.edge(parent, v);
            flipped = true;
        }
        g.node(v).rank = g.node(parent).rank + (flipped ? edge.minlen : -edge.minlen);
    });
}
/*
 * Returns true if the edge is in the tree.
 */ function isTreeEdge(tree, u, v) {
    return tree.hasEdge(u, v);
}
/*
 * Returns true if the specified node is descendant of the root node per the
 * assigned low and lim attributes in the tree.
 */ function isDescendant(tree, vLabel, rootLabel) {
    return rootLabel.low <= vLabel.lim && vLabel.lim <= rootLabel.lim;
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/rank/index.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "rank": ()=>rank
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$rank$2f$feasible$2d$tree$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/rank/feasible-tree.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$rank$2f$network$2d$simplex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/rank/network-simplex.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$rank$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/rank/util.js [app-client] (ecmascript)");
;
;
;
;
/*
 * Assigns a rank to each node in the input graph that respects the "minlen"
 * constraint specified on edges between nodes.
 *
 * This basic structure is derived from Gansner, et al., "A Technique for
 * Drawing Directed Graphs."
 *
 * Pre-conditions:
 *
 *    1. Graph must be a connected DAG
 *    2. Graph nodes must be objects
 *    3. Graph edges must have "weight" and "minlen" attributes
 *
 * Post-conditions:
 *
 *    1. Graph nodes will have a "rank" attribute based on the results of the
 *       algorithm. Ranks can start at any index (including negative), we'll
 *       fix them up later.
 */ function rank(g) {
    switch(g.graph().ranker){
        case 'network-simplex':
            networkSimplexRanker(g);
            break;
        case 'tight-tree':
            tightTreeRanker(g);
            break;
        case 'longest-path':
            longestPathRanker(g);
            break;
        default:
            networkSimplexRanker(g);
    }
}
// A fast and simple ranker, but results are far from optimal.
var longestPathRanker = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$rank$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["longestPath"];
function tightTreeRanker(g) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$rank$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["longestPath"])(g);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$rank$2f$feasible$2d$tree$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["feasibleTree"])(g);
}
function networkSimplexRanker(g) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$rank$2f$network$2d$simplex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["networkSimplex"])(g);
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/nesting-graph.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "cleanup": ()=>cleanup,
    "run": ()=>run
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$max$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__max$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/max.js [app-client] (ecmascript) <export default as max>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$values$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__values$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/values.js [app-client] (ecmascript) <export default as values>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as forEach>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$reduce$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__reduce$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/reduce.js [app-client] (ecmascript) <export default as reduce>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/util.js [app-client] (ecmascript)");
;
;
;
/*
 * A nesting graph creates dummy nodes for the tops and bottoms of subgraphs,
 * adds appropriate edges to ensure that all cluster nodes are placed between
 * these boundries, and ensures that the graph is connected.
 *
 * In addition we ensure, through the use of the minlen property, that nodes
 * and subgraph border nodes to not end up on the same rank.
 *
 * Preconditions:
 *
 *    1. Input graph is a DAG
 *    2. Nodes in the input graph has a minlen attribute
 *
 * Postconditions:
 *
 *    1. Input graph is connected.
 *    2. Dummy nodes are added for the tops and bottoms of subgraphs.
 *    3. The minlen attribute for nodes is adjusted to ensure nodes do not
 *       get placed on the same rank as subgraph border nodes.
 *
 * The nesting graph idea comes from Sander, "Layout of Compound Directed
 * Graphs."
 */ function run(g) {
    var root = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDummyNode"](g, 'root', {}, '_root');
    var depths = treeDepths(g);
    var height = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$max$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__max$3e$__["max"](__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$values$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__values$3e$__["values"](depths)) - 1; // Note: depths is an Object not an array
    var nodeSep = 2 * height + 1;
    g.graph().nestingRoot = root;
    // Multiply minlen by nodeSep to align nodes on non-border ranks.
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.edges(), function(e) {
        g.edge(e).minlen *= nodeSep;
    });
    // Calculate a weight that is sufficient to keep subgraphs vertically compact
    var weight = sumWeights(g) + 1;
    // Create border nodes and link them up
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.children(), function(child) {
        dfs(g, root, nodeSep, weight, height, depths, child);
    });
    // Save the multiplier for node layers for later removal of empty border
    // layers.
    g.graph().nodeRankFactor = nodeSep;
}
function dfs(g, root, nodeSep, weight, height, depths, v) {
    var children = g.children(v);
    if (!children.length) {
        if (v !== root) {
            g.setEdge(root, v, {
                weight: 0,
                minlen: nodeSep
            });
        }
        return;
    }
    var top = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addBorderNode"](g, '_bt');
    var bottom = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addBorderNode"](g, '_bb');
    var label = g.node(v);
    g.setParent(top, v);
    label.borderTop = top;
    g.setParent(bottom, v);
    label.borderBottom = bottom;
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](children, function(child) {
        dfs(g, root, nodeSep, weight, height, depths, child);
        var childNode = g.node(child);
        var childTop = childNode.borderTop ? childNode.borderTop : child;
        var childBottom = childNode.borderBottom ? childNode.borderBottom : child;
        var thisWeight = childNode.borderTop ? weight : 2 * weight;
        var minlen = childTop !== childBottom ? 1 : height - depths[v] + 1;
        g.setEdge(top, childTop, {
            weight: thisWeight,
            minlen: minlen,
            nestingEdge: true
        });
        g.setEdge(childBottom, bottom, {
            weight: thisWeight,
            minlen: minlen,
            nestingEdge: true
        });
    });
    if (!g.parent(v)) {
        g.setEdge(root, top, {
            weight: 0,
            minlen: height + depths[v]
        });
    }
}
function treeDepths(g) {
    var depths = {};
    function dfs(v, depth) {
        var children = g.children(v);
        if (children && children.length) {
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](children, function(child) {
                dfs(child, depth + 1);
            });
        }
        depths[v] = depth;
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.children(), function(v) {
        dfs(v, 1);
    });
    return depths;
}
function sumWeights(g) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$reduce$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__reduce$3e$__["reduce"](g.edges(), function(acc, e) {
        return acc + g.edge(e).weight;
    }, 0);
}
function cleanup(g) {
    var graphLabel = g.graph();
    g.removeNode(graphLabel.nestingRoot);
    delete graphLabel.nestingRoot;
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.edges(), function(e) {
        var edge = g.edge(e);
        if (edge.nestingEdge) {
            g.removeEdge(e);
        }
    });
}
}),
"[project]/frontend/node_modules/lodash-es/_baseAssign.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_copyObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_copyObject.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$keys$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/keys.js [app-client] (ecmascript)");
;
;
/**
 * The base implementation of `_.assign` without support for multiple sources
 * or `customizer` functions.
 *
 * @private
 * @param {Object} object The destination object.
 * @param {Object} source The source object.
 * @returns {Object} Returns `object`.
 */ function baseAssign(object, source) {
    return object && (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_copyObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(source, (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$keys$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(source), object);
}
const __TURBOPACK__default__export__ = baseAssign;
}),
"[project]/frontend/node_modules/lodash-es/_baseAssignIn.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_copyObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_copyObject.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$keysIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/keysIn.js [app-client] (ecmascript)");
;
;
/**
 * The base implementation of `_.assignIn` without support for multiple sources
 * or `customizer` functions.
 *
 * @private
 * @param {Object} object The destination object.
 * @param {Object} source The source object.
 * @returns {Object} Returns `object`.
 */ function baseAssignIn(object, source) {
    return object && (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_copyObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(source, (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$keysIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(source), object);
}
const __TURBOPACK__default__export__ = baseAssignIn;
}),
"[project]/frontend/node_modules/lodash-es/_copySymbols.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_copyObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_copyObject.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getSymbols$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_getSymbols.js [app-client] (ecmascript)");
;
;
/**
 * Copies own symbols of `source` to `object`.
 *
 * @private
 * @param {Object} source The object to copy symbols from.
 * @param {Object} [object={}] The object to copy symbols to.
 * @returns {Object} Returns `object`.
 */ function copySymbols(source, object) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_copyObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(source, (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getSymbols$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(source), object);
}
const __TURBOPACK__default__export__ = copySymbols;
}),
"[project]/frontend/node_modules/lodash-es/_getSymbolsIn.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_arrayPush$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_arrayPush.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getPrototype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_getPrototype.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getSymbols$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_getSymbols.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$stubArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/stubArray.js [app-client] (ecmascript)");
;
;
;
;
/* Built-in method references for those with the same name as other `lodash` methods. */ var nativeGetSymbols = Object.getOwnPropertySymbols;
/**
 * Creates an array of the own and inherited enumerable symbols of `object`.
 *
 * @private
 * @param {Object} object The object to query.
 * @returns {Array} Returns the array of symbols.
 */ var getSymbolsIn = !nativeGetSymbols ? __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$stubArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] : function(object) {
    var result = [];
    while(object){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_arrayPush$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(result, (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getSymbols$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object));
        object = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getPrototype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object);
    }
    return result;
};
const __TURBOPACK__default__export__ = getSymbolsIn;
}),
"[project]/frontend/node_modules/lodash-es/_copySymbolsIn.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_copyObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_copyObject.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getSymbolsIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_getSymbolsIn.js [app-client] (ecmascript)");
;
;
/**
 * Copies own and inherited symbols of `source` to `object`.
 *
 * @private
 * @param {Object} source The object to copy symbols from.
 * @param {Object} [object={}] The object to copy symbols to.
 * @returns {Object} Returns `object`.
 */ function copySymbolsIn(source, object) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_copyObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(source, (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getSymbolsIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(source), object);
}
const __TURBOPACK__default__export__ = copySymbolsIn;
}),
"[project]/frontend/node_modules/lodash-es/_getAllKeysIn.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseGetAllKeys$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseGetAllKeys.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getSymbolsIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_getSymbolsIn.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$keysIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/keysIn.js [app-client] (ecmascript)");
;
;
;
/**
 * Creates an array of own and inherited enumerable property names and
 * symbols of `object`.
 *
 * @private
 * @param {Object} object The object to query.
 * @returns {Array} Returns the array of property names and symbols.
 */ function getAllKeysIn(object) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseGetAllKeys$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$keysIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getSymbolsIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]);
}
const __TURBOPACK__default__export__ = getAllKeysIn;
}),
"[project]/frontend/node_modules/lodash-es/_initCloneArray.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

/** Used for built-in method references. */ __turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var objectProto = Object.prototype;
/** Used to check objects for own properties. */ var hasOwnProperty = objectProto.hasOwnProperty;
/**
 * Initializes an array clone.
 *
 * @private
 * @param {Array} array The array to clone.
 * @returns {Array} Returns the initialized clone.
 */ function initCloneArray(array) {
    var length = array.length, result = new array.constructor(length);
    // Add properties assigned by `RegExp#exec`.
    if (length && typeof array[0] == 'string' && hasOwnProperty.call(array, 'index')) {
        result.index = array.index;
        result.input = array.input;
    }
    return result;
}
const __TURBOPACK__default__export__ = initCloneArray;
}),
"[project]/frontend/node_modules/lodash-es/_cloneDataView.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_cloneArrayBuffer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_cloneArrayBuffer.js [app-client] (ecmascript)");
;
/**
 * Creates a clone of `dataView`.
 *
 * @private
 * @param {Object} dataView The data view to clone.
 * @param {boolean} [isDeep] Specify a deep clone.
 * @returns {Object} Returns the cloned data view.
 */ function cloneDataView(dataView, isDeep) {
    var buffer = isDeep ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_cloneArrayBuffer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(dataView.buffer) : dataView.buffer;
    return new dataView.constructor(buffer, dataView.byteOffset, dataView.byteLength);
}
const __TURBOPACK__default__export__ = cloneDataView;
}),
"[project]/frontend/node_modules/lodash-es/_cloneRegExp.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

/** Used to match `RegExp` flags from their coerced string values. */ __turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var reFlags = /\w*$/;
/**
 * Creates a clone of `regexp`.
 *
 * @private
 * @param {Object} regexp The regexp to clone.
 * @returns {Object} Returns the cloned regexp.
 */ function cloneRegExp(regexp) {
    var result = new regexp.constructor(regexp.source, reFlags.exec(regexp));
    result.lastIndex = regexp.lastIndex;
    return result;
}
const __TURBOPACK__default__export__ = cloneRegExp;
}),
"[project]/frontend/node_modules/lodash-es/_cloneSymbol.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_Symbol$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_Symbol.js [app-client] (ecmascript)");
;
/** Used to convert symbols to primitives and strings. */ var symbolProto = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_Symbol$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] ? __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_Symbol$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].prototype : undefined, symbolValueOf = symbolProto ? symbolProto.valueOf : undefined;
/**
 * Creates a clone of the `symbol` object.
 *
 * @private
 * @param {Object} symbol The symbol object to clone.
 * @returns {Object} Returns the cloned symbol object.
 */ function cloneSymbol(symbol) {
    return symbolValueOf ? Object(symbolValueOf.call(symbol)) : {};
}
const __TURBOPACK__default__export__ = cloneSymbol;
}),
"[project]/frontend/node_modules/lodash-es/_initCloneByTag.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_cloneArrayBuffer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_cloneArrayBuffer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_cloneDataView$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_cloneDataView.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_cloneRegExp$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_cloneRegExp.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_cloneSymbol$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_cloneSymbol.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_cloneTypedArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_cloneTypedArray.js [app-client] (ecmascript)");
;
;
;
;
;
/** `Object#toString` result references. */ var boolTag = '[object Boolean]', dateTag = '[object Date]', mapTag = '[object Map]', numberTag = '[object Number]', regexpTag = '[object RegExp]', setTag = '[object Set]', stringTag = '[object String]', symbolTag = '[object Symbol]';
var arrayBufferTag = '[object ArrayBuffer]', dataViewTag = '[object DataView]', float32Tag = '[object Float32Array]', float64Tag = '[object Float64Array]', int8Tag = '[object Int8Array]', int16Tag = '[object Int16Array]', int32Tag = '[object Int32Array]', uint8Tag = '[object Uint8Array]', uint8ClampedTag = '[object Uint8ClampedArray]', uint16Tag = '[object Uint16Array]', uint32Tag = '[object Uint32Array]';
/**
 * Initializes an object clone based on its `toStringTag`.
 *
 * **Note:** This function only supports cloning values with tags of
 * `Boolean`, `Date`, `Error`, `Map`, `Number`, `RegExp`, `Set`, or `String`.
 *
 * @private
 * @param {Object} object The object to clone.
 * @param {string} tag The `toStringTag` of the object to clone.
 * @param {boolean} [isDeep] Specify a deep clone.
 * @returns {Object} Returns the initialized clone.
 */ function initCloneByTag(object, tag, isDeep) {
    var Ctor = object.constructor;
    switch(tag){
        case arrayBufferTag:
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_cloneArrayBuffer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object);
        case boolTag:
        case dateTag:
            return new Ctor(+object);
        case dataViewTag:
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_cloneDataView$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, isDeep);
        case float32Tag:
        case float64Tag:
        case int8Tag:
        case int16Tag:
        case int32Tag:
        case uint8Tag:
        case uint8ClampedTag:
        case uint16Tag:
        case uint32Tag:
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_cloneTypedArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, isDeep);
        case mapTag:
            return new Ctor;
        case numberTag:
        case stringTag:
            return new Ctor(object);
        case regexpTag:
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_cloneRegExp$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object);
        case setTag:
            return new Ctor;
        case symbolTag:
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_cloneSymbol$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object);
    }
}
const __TURBOPACK__default__export__ = initCloneByTag;
}),
"[project]/frontend/node_modules/lodash-es/_baseIsMap.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getTag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_getTag.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObjectLike$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isObjectLike.js [app-client] (ecmascript)");
;
;
/** `Object#toString` result references. */ var mapTag = '[object Map]';
/**
 * The base implementation of `_.isMap` without Node.js optimizations.
 *
 * @private
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is a map, else `false`.
 */ function baseIsMap(value) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObjectLike$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getTag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value) == mapTag;
}
const __TURBOPACK__default__export__ = baseIsMap;
}),
"[project]/frontend/node_modules/lodash-es/isMap.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseIsMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseIsMap.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseUnary$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseUnary.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_nodeUtil$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_nodeUtil.js [app-client] (ecmascript)");
;
;
;
/* Node.js helper references. */ var nodeIsMap = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_nodeUtil$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] && __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_nodeUtil$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].isMap;
/**
 * Checks if `value` is classified as a `Map` object.
 *
 * @static
 * @memberOf _
 * @since 4.3.0
 * @category Lang
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is a map, else `false`.
 * @example
 *
 * _.isMap(new Map);
 * // => true
 *
 * _.isMap(new WeakMap);
 * // => false
 */ var isMap = nodeIsMap ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseUnary$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(nodeIsMap) : __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseIsMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"];
const __TURBOPACK__default__export__ = isMap;
}),
"[project]/frontend/node_modules/lodash-es/_baseIsSet.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getTag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_getTag.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObjectLike$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isObjectLike.js [app-client] (ecmascript)");
;
;
/** `Object#toString` result references. */ var setTag = '[object Set]';
/**
 * The base implementation of `_.isSet` without Node.js optimizations.
 *
 * @private
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is a set, else `false`.
 */ function baseIsSet(value) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObjectLike$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getTag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value) == setTag;
}
const __TURBOPACK__default__export__ = baseIsSet;
}),
"[project]/frontend/node_modules/lodash-es/isSet.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseIsSet$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseIsSet.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseUnary$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseUnary.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_nodeUtil$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_nodeUtil.js [app-client] (ecmascript)");
;
;
;
/* Node.js helper references. */ var nodeIsSet = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_nodeUtil$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] && __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_nodeUtil$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].isSet;
/**
 * Checks if `value` is classified as a `Set` object.
 *
 * @static
 * @memberOf _
 * @since 4.3.0
 * @category Lang
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is a set, else `false`.
 * @example
 *
 * _.isSet(new Set);
 * // => true
 *
 * _.isSet(new WeakSet);
 * // => false
 */ var isSet = nodeIsSet ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseUnary$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(nodeIsSet) : __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseIsSet$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"];
const __TURBOPACK__default__export__ = isSet;
}),
"[project]/frontend/node_modules/lodash-es/_baseClone.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_Stack$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_Stack.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_arrayEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_arrayEach.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_assignValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_assignValue.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseAssign$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseAssign.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseAssignIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseAssignIn.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_cloneBuffer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_cloneBuffer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_copyArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_copyArray.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_copySymbols$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_copySymbols.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_copySymbolsIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_copySymbolsIn.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getAllKeys$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_getAllKeys.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getAllKeysIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_getAllKeysIn.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getTag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_getTag.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_initCloneArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_initCloneArray.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_initCloneByTag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_initCloneByTag.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_initCloneObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_initCloneObject.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isArray.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isBuffer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isBuffer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isMap.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isObject.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isSet$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isSet.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$keys$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/keys.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$keysIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/keysIn.js [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
/** Used to compose bitmasks for cloning. */ var CLONE_DEEP_FLAG = 1, CLONE_FLAT_FLAG = 2, CLONE_SYMBOLS_FLAG = 4;
/** `Object#toString` result references. */ var argsTag = '[object Arguments]', arrayTag = '[object Array]', boolTag = '[object Boolean]', dateTag = '[object Date]', errorTag = '[object Error]', funcTag = '[object Function]', genTag = '[object GeneratorFunction]', mapTag = '[object Map]', numberTag = '[object Number]', objectTag = '[object Object]', regexpTag = '[object RegExp]', setTag = '[object Set]', stringTag = '[object String]', symbolTag = '[object Symbol]', weakMapTag = '[object WeakMap]';
var arrayBufferTag = '[object ArrayBuffer]', dataViewTag = '[object DataView]', float32Tag = '[object Float32Array]', float64Tag = '[object Float64Array]', int8Tag = '[object Int8Array]', int16Tag = '[object Int16Array]', int32Tag = '[object Int32Array]', uint8Tag = '[object Uint8Array]', uint8ClampedTag = '[object Uint8ClampedArray]', uint16Tag = '[object Uint16Array]', uint32Tag = '[object Uint32Array]';
/** Used to identify `toStringTag` values supported by `_.clone`. */ var cloneableTags = {};
cloneableTags[argsTag] = cloneableTags[arrayTag] = cloneableTags[arrayBufferTag] = cloneableTags[dataViewTag] = cloneableTags[boolTag] = cloneableTags[dateTag] = cloneableTags[float32Tag] = cloneableTags[float64Tag] = cloneableTags[int8Tag] = cloneableTags[int16Tag] = cloneableTags[int32Tag] = cloneableTags[mapTag] = cloneableTags[numberTag] = cloneableTags[objectTag] = cloneableTags[regexpTag] = cloneableTags[setTag] = cloneableTags[stringTag] = cloneableTags[symbolTag] = cloneableTags[uint8Tag] = cloneableTags[uint8ClampedTag] = cloneableTags[uint16Tag] = cloneableTags[uint32Tag] = true;
cloneableTags[errorTag] = cloneableTags[funcTag] = cloneableTags[weakMapTag] = false;
/**
 * The base implementation of `_.clone` and `_.cloneDeep` which tracks
 * traversed objects.
 *
 * @private
 * @param {*} value The value to clone.
 * @param {boolean} bitmask The bitmask flags.
 *  1 - Deep clone
 *  2 - Flatten inherited properties
 *  4 - Clone symbols
 * @param {Function} [customizer] The function to customize cloning.
 * @param {string} [key] The key of `value`.
 * @param {Object} [object] The parent object of `value`.
 * @param {Object} [stack] Tracks traversed objects and their clone counterparts.
 * @returns {*} Returns the cloned value.
 */ function baseClone(value, bitmask, customizer, key, object, stack) {
    var result, isDeep = bitmask & CLONE_DEEP_FLAG, isFlat = bitmask & CLONE_FLAT_FLAG, isFull = bitmask & CLONE_SYMBOLS_FLAG;
    if (customizer) {
        result = object ? customizer(value, key, object, stack) : customizer(value);
    }
    if (result !== undefined) {
        return result;
    }
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value)) {
        return value;
    }
    var isArr = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value);
    if (isArr) {
        result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_initCloneArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value);
        if (!isDeep) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_copyArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value, result);
        }
    } else {
        var tag = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getTag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value), isFunc = tag == funcTag || tag == genTag;
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isBuffer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value)) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_cloneBuffer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value, isDeep);
        }
        if (tag == objectTag || tag == argsTag || isFunc && !object) {
            result = isFlat || isFunc ? {} : (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_initCloneObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value);
            if (!isDeep) {
                return isFlat ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_copySymbolsIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value, (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseAssignIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(result, value)) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_copySymbols$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value, (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseAssign$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(result, value));
            }
        } else {
            if (!cloneableTags[tag]) {
                return object ? value : {};
            }
            result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_initCloneByTag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value, tag, isDeep);
        }
    }
    // Check for circular references and return its corresponding clone.
    stack || (stack = new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_Stack$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]);
    var stacked = stack.get(value);
    if (stacked) {
        return stacked;
    }
    stack.set(value, result);
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isSet$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value)) {
        value.forEach(function(subValue) {
            result.add(baseClone(subValue, bitmask, customizer, subValue, value, stack));
        });
    } else if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value)) {
        value.forEach(function(subValue, key) {
            result.set(key, baseClone(subValue, bitmask, customizer, key, value, stack));
        });
    }
    var keysFunc = isFull ? isFlat ? __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getAllKeysIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] : __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_getAllKeys$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] : isFlat ? __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$keysIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] : __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$keys$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"];
    var props = isArr ? undefined : keysFunc(value);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_arrayEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(props || value, function(subValue, key) {
        if (props) {
            key = subValue;
            subValue = value[key];
        }
        // Recursively populate clone (susceptible to call stack limits).
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_assignValue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(result, key, baseClone(subValue, bitmask, customizer, key, value, stack));
    });
    return result;
}
const __TURBOPACK__default__export__ = baseClone;
}),
"[project]/frontend/node_modules/lodash-es/cloneDeep.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseClone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseClone.js [app-client] (ecmascript)");
;
/** Used to compose bitmasks for cloning. */ var CLONE_DEEP_FLAG = 1, CLONE_SYMBOLS_FLAG = 4;
/**
 * This method is like `_.clone` except that it recursively clones `value`.
 *
 * @static
 * @memberOf _
 * @since 1.0.0
 * @category Lang
 * @param {*} value The value to recursively clone.
 * @returns {*} Returns the deep cloned value.
 * @see _.clone
 * @example
 *
 * var objects = [{ 'a': 1 }, { 'b': 2 }];
 *
 * var deep = _.cloneDeep(objects);
 * console.log(deep[0] === objects[0]);
 * // => false
 */ function cloneDeep(value) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseClone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value, CLONE_DEEP_FLAG | CLONE_SYMBOLS_FLAG);
}
const __TURBOPACK__default__export__ = cloneDeep;
}),
"[project]/frontend/node_modules/lodash-es/cloneDeep.js [app-client] (ecmascript) <export default as cloneDeep>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "cloneDeep": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$cloneDeep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$cloneDeep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/cloneDeep.js [app-client] (ecmascript)");
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/order/add-subgraph-constraints.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "addSubgraphConstraints": ()=>addSubgraphConstraints
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as forEach>");
;
;
function addSubgraphConstraints(g, cg, vs) {
    var prev = {}, rootPrev;
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](vs, function(v) {
        var child = g.parent(v), parent, prevChild;
        while(child){
            parent = g.parent(child);
            if (parent) {
                prevChild = prev[parent];
                prev[parent] = child;
            } else {
                prevChild = rootPrev;
                rootPrev = child;
            }
            if (prevChild && prevChild !== child) {
                cg.setEdge(prevChild, child);
                return;
            }
            child = parent;
        }
    });
/*
  function dfs(v) {
    var children = v ? g.children(v) : g.children();
    if (children.length) {
      var min = Number.POSITIVE_INFINITY,
          subgraphs = [];
      _.each(children, function(child) {
        var childMin = dfs(child);
        if (g.children(child).length) {
          subgraphs.push({ v: child, order: childMin });
        }
        min = Math.min(min, childMin);
      });
      _.reduce(_.sortBy(subgraphs, "order"), function(prev, curr) {
        cg.setEdge(prev.v, curr.v);
        return curr;
      });
      return min;
    }
    return g.node(v).order;
  }
  dfs(undefined);
  */ }
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/order/build-layer-graph.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "buildLayerGraph": ()=>buildLayerGraph
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as forEach>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isUndefined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__isUndefined$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isUndefined.js [app-client] (ecmascript) <export default as isUndefined>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$uniqueId$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__uniqueId$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/uniqueId.js [app-client] (ecmascript) <export default as uniqueId>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/index.js [app-client] (ecmascript) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$graph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/graph.js [app-client] (ecmascript)");
;
;
;
/*
 * Constructs a graph that can be used to sort a layer of nodes. The graph will
 * contain all base and subgraph nodes from the request layer in their original
 * hierarchy and any edges that are incident on these nodes and are of the type
 * requested by the "relationship" parameter.
 *
 * Nodes from the requested rank that do not have parents are assigned a root
 * node in the output graph, which is set in the root graph attribute. This
 * makes it easy to walk the hierarchy of movable nodes during ordering.
 *
 * Pre-conditions:
 *
 *    1. Input graph is a DAG
 *    2. Base nodes in the input graph have a rank attribute
 *    3. Subgraph nodes in the input graph has minRank and maxRank attributes
 *    4. Edges have an assigned weight
 *
 * Post-conditions:
 *
 *    1. Output graph has all nodes in the movable rank with preserved
 *       hierarchy.
 *    2. Root nodes in the movable layer are made children of the node
 *       indicated by the root attribute of the graph.
 *    3. Non-movable nodes incident on movable nodes, selected by the
 *       relationship parameter, are included in the graph (without hierarchy).
 *    4. Edges incident on movable nodes, selected by the relationship
 *       parameter, are added to the output graph.
 *    5. The weights for copied edges are aggregated as need, since the output
 *       graph is not a multi-graph.
 */ function buildLayerGraph(g, rank, relationship) {
    var root = createRootNode(g), result = new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$graph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Graph"]({
        compound: true
    }).setGraph({
        root: root
    }).setDefaultNodeLabel(function(v) {
        return g.node(v);
    });
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.nodes(), function(v) {
        var node = g.node(v), parent = g.parent(v);
        if (node.rank === rank || node.minRank <= rank && rank <= node.maxRank) {
            result.setNode(v);
            result.setParent(v, parent || root);
            // This assumes we have only short edges!
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g[relationship](v), function(e) {
                var u = e.v === v ? e.w : e.v, edge = result.edge(u, v), weight = !__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isUndefined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__isUndefined$3e$__["isUndefined"](edge) ? edge.weight : 0;
                result.setEdge(u, v, {
                    weight: g.edge(e).weight + weight
                });
            });
            if (Object.prototype.hasOwnProperty.call(node, 'minRank')) {
                result.setNode(v, {
                    borderLeft: node.borderLeft[rank],
                    borderRight: node.borderRight[rank]
                });
            }
        }
    });
    return result;
}
function createRootNode(g) {
    var v;
    while(g.hasNode(v = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$uniqueId$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__uniqueId$3e$__["uniqueId"]('_root')));
    return v;
}
}),
"[project]/frontend/node_modules/lodash-es/_baseSortBy.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

/**
 * The base implementation of `_.sortBy` which uses `comparer` to define the
 * sort order of `array` and replaces criteria objects with their corresponding
 * values.
 *
 * @private
 * @param {Array} array The array to sort.
 * @param {Function} comparer The function to define sort order.
 * @returns {Array} Returns `array`.
 */ __turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
function baseSortBy(array, comparer) {
    var length = array.length;
    array.sort(comparer);
    while(length--){
        array[length] = array[length].value;
    }
    return array;
}
const __TURBOPACK__default__export__ = baseSortBy;
}),
"[project]/frontend/node_modules/lodash-es/_compareAscending.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isSymbol$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isSymbol.js [app-client] (ecmascript)");
;
/**
 * Compares values to sort them in ascending order.
 *
 * @private
 * @param {*} value The value to compare.
 * @param {*} other The other value to compare.
 * @returns {number} Returns the sort order indicator for `value`.
 */ function compareAscending(value, other) {
    if (value !== other) {
        var valIsDefined = value !== undefined, valIsNull = value === null, valIsReflexive = value === value, valIsSymbol = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isSymbol$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value);
        var othIsDefined = other !== undefined, othIsNull = other === null, othIsReflexive = other === other, othIsSymbol = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isSymbol$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(other);
        if (!othIsNull && !othIsSymbol && !valIsSymbol && value > other || valIsSymbol && othIsDefined && othIsReflexive && !othIsNull && !othIsSymbol || valIsNull && othIsDefined && othIsReflexive || !valIsDefined && othIsReflexive || !valIsReflexive) {
            return 1;
        }
        if (!valIsNull && !valIsSymbol && !othIsSymbol && value < other || othIsSymbol && valIsDefined && valIsReflexive && !valIsNull && !valIsSymbol || othIsNull && valIsDefined && valIsReflexive || !othIsDefined && valIsReflexive || !othIsReflexive) {
            return -1;
        }
    }
    return 0;
}
const __TURBOPACK__default__export__ = compareAscending;
}),
"[project]/frontend/node_modules/lodash-es/_compareMultiple.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_compareAscending$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_compareAscending.js [app-client] (ecmascript)");
;
/**
 * Used by `_.orderBy` to compare multiple properties of a value to another
 * and stable sort them.
 *
 * If `orders` is unspecified, all values are sorted in ascending order. Otherwise,
 * specify an order of "desc" for descending or "asc" for ascending sort order
 * of corresponding values.
 *
 * @private
 * @param {Object} object The object to compare.
 * @param {Object} other The other object to compare.
 * @param {boolean[]|string[]} orders The order to sort by for each property.
 * @returns {number} Returns the sort order indicator for `object`.
 */ function compareMultiple(object, other, orders) {
    var index = -1, objCriteria = object.criteria, othCriteria = other.criteria, length = objCriteria.length, ordersLength = orders.length;
    while(++index < length){
        var result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_compareAscending$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(objCriteria[index], othCriteria[index]);
        if (result) {
            if (index >= ordersLength) {
                return result;
            }
            var order = orders[index];
            return result * (order == 'desc' ? -1 : 1);
        }
    }
    // Fixes an `Array#sort` bug in the JS engine embedded in Adobe applications
    // that causes it, under certain circumstances, to provide the same value for
    // `object` and `other`. See https://github.com/jashkenas/underscore/pull/1247
    // for more details.
    //
    // This also ensures a stable sort in V8 and other engines.
    // See https://bugs.chromium.org/p/v8/issues/detail?id=90 for more details.
    return object.index - other.index;
}
const __TURBOPACK__default__export__ = compareMultiple;
}),
"[project]/frontend/node_modules/lodash-es/_baseOrderBy.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_arrayMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_arrayMap.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseGet$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseGet.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseIteratee$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseIteratee.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseMap.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseSortBy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseSortBy.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseUnary$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseUnary.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_compareMultiple$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_compareMultiple.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$identity$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/identity.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isArray.js [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
/**
 * The base implementation of `_.orderBy` without param guards.
 *
 * @private
 * @param {Array|Object} collection The collection to iterate over.
 * @param {Function[]|Object[]|string[]} iteratees The iteratees to sort by.
 * @param {string[]} orders The sort orders of `iteratees`.
 * @returns {Array} Returns the new sorted array.
 */ function baseOrderBy(collection, iteratees, orders) {
    if (iteratees.length) {
        iteratees = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_arrayMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(iteratees, function(iteratee) {
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isArray$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(iteratee)) {
                return function(value) {
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseGet$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value, iteratee.length === 1 ? iteratee[0] : iteratee);
                };
            }
            return iteratee;
        });
    } else {
        iteratees = [
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$identity$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
        ];
    }
    var index = -1;
    iteratees = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_arrayMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(iteratees, (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseUnary$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseIteratee$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]));
    var result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(collection, function(value, key, collection) {
        var criteria = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_arrayMap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(iteratees, function(iteratee) {
            return iteratee(value);
        });
        return {
            'criteria': criteria,
            'index': ++index,
            'value': value
        };
    });
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseSortBy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(result, function(object, other) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_compareMultiple$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, other, orders);
    });
}
const __TURBOPACK__default__export__ = baseOrderBy;
}),
"[project]/frontend/node_modules/lodash-es/sortBy.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseFlatten$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseFlatten.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseOrderBy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseOrderBy.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseRest$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseRest.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_isIterateeCall$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_isIterateeCall.js [app-client] (ecmascript)");
;
;
;
;
/**
 * Creates an array of elements, sorted in ascending order by the results of
 * running each element in a collection thru each iteratee. This method
 * performs a stable sort, that is, it preserves the original sort order of
 * equal elements. The iteratees are invoked with one argument: (value).
 *
 * @static
 * @memberOf _
 * @since 0.1.0
 * @category Collection
 * @param {Array|Object} collection The collection to iterate over.
 * @param {...(Function|Function[])} [iteratees=[_.identity]]
 *  The iteratees to sort by.
 * @returns {Array} Returns the new sorted array.
 * @example
 *
 * var users = [
 *   { 'user': 'fred',   'age': 48 },
 *   { 'user': 'barney', 'age': 36 },
 *   { 'user': 'fred',   'age': 30 },
 *   { 'user': 'barney', 'age': 34 }
 * ];
 *
 * _.sortBy(users, [function(o) { return o.user; }]);
 * // => objects for [['barney', 36], ['barney', 34], ['fred', 48], ['fred', 30]]
 *
 * _.sortBy(users, ['user', 'age']);
 * // => objects for [['barney', 34], ['barney', 36], ['fred', 30], ['fred', 48]]
 */ var sortBy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseRest$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(function(collection, iteratees) {
    if (collection == null) {
        return [];
    }
    var length = iteratees.length;
    if (length > 1 && (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_isIterateeCall$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(collection, iteratees[0], iteratees[1])) {
        iteratees = [];
    } else if (length > 2 && (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_isIterateeCall$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(iteratees[0], iteratees[1], iteratees[2])) {
        iteratees = [
            iteratees[0]
        ];
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseOrderBy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(collection, (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseFlatten$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(iteratees, 1), []);
});
const __TURBOPACK__default__export__ = sortBy;
}),
"[project]/frontend/node_modules/lodash-es/sortBy.js [app-client] (ecmascript) <export default as sortBy>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "sortBy": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$sortBy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$sortBy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/sortBy.js [app-client] (ecmascript)");
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/order/cross-count.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "crossCount": ()=>crossCount
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$zipObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__zipObject$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/zipObject.js [app-client] (ecmascript) <export default as zipObject>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/map.js [app-client] (ecmascript) <export default as map>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$flatten$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__flatten$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/flatten.js [app-client] (ecmascript) <export default as flatten>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$sortBy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__sortBy$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/sortBy.js [app-client] (ecmascript) <export default as sortBy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as forEach>");
;
;
/*
 * A function that takes a layering (an array of layers, each with an array of
 * ordererd nodes) and a graph and returns a weighted crossing count.
 *
 * Pre-conditions:
 *
 *    1. Input graph must be simple (not a multigraph), directed, and include
 *       only simple edges.
 *    2. Edges in the input graph must have assigned weights.
 *
 * Post-conditions:
 *
 *    1. The graph and layering matrix are left unchanged.
 *
 * This algorithm is derived from Barth, et al., "Bilayer Cross Counting."
 */ function crossCount(g, layering) {
    var cc = 0;
    for(var i = 1; i < layering.length; ++i){
        cc += twoLayerCrossCount(g, layering[i - 1], layering[i]);
    }
    return cc;
}
function twoLayerCrossCount(g, northLayer, southLayer) {
    // Sort all of the edges between the north and south layers by their position
    // in the north layer and then the south. Map these edges to the position of
    // their head in the south layer.
    var southPos = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$zipObject$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__zipObject$3e$__["zipObject"](southLayer, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__["map"](southLayer, function(v, i) {
        return i;
    }));
    var southEntries = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$flatten$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__flatten$3e$__["flatten"](__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__["map"](northLayer, function(v) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$sortBy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__sortBy$3e$__["sortBy"](__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__["map"](g.outEdges(v), function(e) {
            return {
                pos: southPos[e.w],
                weight: g.edge(e).weight
            };
        }), 'pos');
    }));
    // Build the accumulator tree
    var firstIndex = 1;
    while(firstIndex < southLayer.length)firstIndex <<= 1;
    var treeSize = 2 * firstIndex - 1;
    firstIndex -= 1;
    var tree = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__["map"](new Array(treeSize), function() {
        return 0;
    });
    // Calculate the weighted crossings
    var cc = 0;
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](// @ts-expect-error
    southEntries.forEach(function(entry) {
        var index = entry.pos + firstIndex;
        tree[index] += entry.weight;
        var weightSum = 0;
        while(index > 0){
            if (index % 2) {
                weightSum += tree[index + 1];
            }
            index = index - 1 >> 1;
            tree[index] += entry.weight;
        }
        cc += entry.weight * weightSum;
    }));
    return cc;
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/order/init-order.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "initOrder": ()=>initOrder
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$sortBy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__sortBy$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/sortBy.js [app-client] (ecmascript) <export default as sortBy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as forEach>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$filter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__filter$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/filter.js [app-client] (ecmascript) <export default as filter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$max$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__max$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/max.js [app-client] (ecmascript) <export default as max>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/map.js [app-client] (ecmascript) <export default as map>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$range$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__range$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/range.js [app-client] (ecmascript) <export default as range>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$has$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__has$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/has.js [app-client] (ecmascript) <export default as has>");
;
function initOrder(g) {
    var visited = {};
    var simpleNodes = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$filter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__filter$3e$__["filter"](g.nodes(), function(v) {
        return !g.children(v).length;
    });
    var maxRank = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$max$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__max$3e$__["max"](__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__["map"](simpleNodes, function(v) {
        return g.node(v).rank;
    }));
    var layers = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__["map"](__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$range$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__range$3e$__["range"](maxRank + 1), function() {
        return [];
    });
    function dfs(v) {
        if (__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$has$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__has$3e$__["has"](visited, v)) return;
        visited[v] = true;
        var node = g.node(v);
        layers[node.rank].push(v);
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.successors(v), dfs);
    }
    var orderedVs = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$sortBy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__sortBy$3e$__["sortBy"](simpleNodes, function(v) {
        return g.node(v).rank;
    });
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](orderedVs, dfs);
    return layers;
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/order/barycenter.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "barycenter": ()=>barycenter
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/map.js [app-client] (ecmascript) <export default as map>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$reduce$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__reduce$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/reduce.js [app-client] (ecmascript) <export default as reduce>");
;
;
function barycenter(g, movable) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__["map"](movable, function(v) {
        var inV = g.inEdges(v);
        if (!inV.length) {
            return {
                v: v
            };
        } else {
            var result = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$reduce$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__reduce$3e$__["reduce"](inV, function(acc, e) {
                var edge = g.edge(e), nodeU = g.node(e.v);
                return {
                    sum: acc.sum + edge.weight * nodeU.order,
                    weight: acc.weight + edge.weight
                };
            }, {
                sum: 0,
                weight: 0
            });
            return {
                v: v,
                barycenter: result.sum / result.weight,
                weight: result.weight
            };
        }
    });
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/order/resolve-conflicts.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "resolveConflicts": ()=>resolveConflicts
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as forEach>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isUndefined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__isUndefined$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isUndefined.js [app-client] (ecmascript) <export default as isUndefined>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$filter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__filter$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/filter.js [app-client] (ecmascript) <export default as filter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/map.js [app-client] (ecmascript) <export default as map>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$pick$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__pick$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/pick.js [app-client] (ecmascript) <export default as pick>");
;
;
/*
 * Given a list of entries of the form {v, barycenter, weight} and a
 * constraint graph this function will resolve any conflicts between the
 * constraint graph and the barycenters for the entries. If the barycenters for
 * an entry would violate a constraint in the constraint graph then we coalesce
 * the nodes in the conflict into a new node that respects the contraint and
 * aggregates barycenter and weight information.
 *
 * This implementation is based on the description in Forster, "A Fast and
 * Simple Hueristic for Constrained Two-Level Crossing Reduction," thought it
 * differs in some specific details.
 *
 * Pre-conditions:
 *
 *    1. Each entry has the form {v, barycenter, weight}, or if the node has
 *       no barycenter, then {v}.
 *
 * Returns:
 *
 *    A new list of entries of the form {vs, i, barycenter, weight}. The list
 *    `vs` may either be a singleton or it may be an aggregation of nodes
 *    ordered such that they do not violate constraints from the constraint
 *    graph. The property `i` is the lowest original index of any of the
 *    elements in `vs`.
 */ function resolveConflicts(entries, cg) {
    var mappedEntries = {};
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](entries, function(entry, i) {
        var tmp = mappedEntries[entry.v] = {
            indegree: 0,
            in: [],
            out: [],
            vs: [
                entry.v
            ],
            i: i
        };
        if (!__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isUndefined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__isUndefined$3e$__["isUndefined"](entry.barycenter)) {
            // @ts-expect-error
            tmp.barycenter = entry.barycenter;
            // @ts-expect-error
            tmp.weight = entry.weight;
        }
    });
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](cg.edges(), function(e) {
        var entryV = mappedEntries[e.v];
        var entryW = mappedEntries[e.w];
        if (!__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isUndefined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__isUndefined$3e$__["isUndefined"](entryV) && !__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isUndefined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__isUndefined$3e$__["isUndefined"](entryW)) {
            entryW.indegree++;
            entryV.out.push(mappedEntries[e.w]);
        }
    });
    var sourceSet = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$filter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__filter$3e$__["filter"](mappedEntries, function(entry) {
        // @ts-expect-error
        return !entry.indegree;
    });
    return doResolveConflicts(sourceSet);
}
function doResolveConflicts(sourceSet) {
    var entries = [];
    function handleIn(vEntry) {
        return function(uEntry) {
            if (uEntry.merged) {
                return;
            }
            if (__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isUndefined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__isUndefined$3e$__["isUndefined"](uEntry.barycenter) || __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isUndefined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__isUndefined$3e$__["isUndefined"](vEntry.barycenter) || uEntry.barycenter >= vEntry.barycenter) {
                mergeEntries(vEntry, uEntry);
            }
        };
    }
    function handleOut(vEntry) {
        return function(wEntry) {
            wEntry['in'].push(vEntry);
            if (--wEntry.indegree === 0) {
                sourceSet.push(wEntry);
            }
        };
    }
    while(sourceSet.length){
        var entry = sourceSet.pop();
        entries.push(entry);
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](entry['in'].reverse(), handleIn(entry));
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](entry.out, handleOut(entry));
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__["map"](__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$filter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__filter$3e$__["filter"](entries, function(entry) {
        return !entry.merged;
    }), function(entry) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$pick$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__pick$3e$__["pick"](entry, [
            'vs',
            'i',
            'barycenter',
            'weight'
        ]);
    });
}
function mergeEntries(target, source) {
    var sum = 0;
    var weight = 0;
    if (target.weight) {
        sum += target.barycenter * target.weight;
        weight += target.weight;
    }
    if (source.weight) {
        sum += source.barycenter * source.weight;
        weight += source.weight;
    }
    target.vs = source.vs.concat(target.vs);
    target.barycenter = sum / weight;
    target.weight = weight;
    target.i = Math.min(source.i, target.i);
    source.merged = true;
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/order/sort.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "sort": ()=>sort
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$sortBy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__sortBy$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/sortBy.js [app-client] (ecmascript) <export default as sortBy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as forEach>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$flatten$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__flatten$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/flatten.js [app-client] (ecmascript) <export default as flatten>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$last$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__last$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/last.js [app-client] (ecmascript) <export default as last>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/util.js [app-client] (ecmascript)");
;
;
;
function sort(entries, biasRight) {
    var parts = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["partition"](entries, function(entry) {
        return Object.prototype.hasOwnProperty.call(entry, 'barycenter');
    });
    var sortable = parts.lhs, unsortable = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$sortBy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__sortBy$3e$__["sortBy"](parts.rhs, function(entry) {
        return -entry.i;
    }), vs = [], sum = 0, weight = 0, vsIndex = 0;
    sortable.sort(compareWithBias(!!biasRight));
    vsIndex = consumeUnsortable(vs, unsortable, vsIndex);
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](sortable, function(entry) {
        vsIndex += entry.vs.length;
        vs.push(entry.vs);
        sum += entry.barycenter * entry.weight;
        weight += entry.weight;
        vsIndex = consumeUnsortable(vs, unsortable, vsIndex);
    });
    var result = {
        vs: __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$flatten$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__flatten$3e$__["flatten"](vs)
    };
    if (weight) {
        result.barycenter = sum / weight;
        result.weight = weight;
    }
    return result;
}
function consumeUnsortable(vs, unsortable, index) {
    var last;
    while(unsortable.length && (last = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$last$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__last$3e$__["last"](unsortable)).i <= index){
        unsortable.pop();
        vs.push(last.vs);
        index++;
    }
    return index;
}
function compareWithBias(bias) {
    return function(entryV, entryW) {
        if (entryV.barycenter < entryW.barycenter) {
            return -1;
        } else if (entryV.barycenter > entryW.barycenter) {
            return 1;
        }
        return !bias ? entryV.i - entryW.i : entryW.i - entryV.i;
    };
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/order/sort-subgraph.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "sortSubgraph": ()=>sortSubgraph
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$filter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__filter$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/filter.js [app-client] (ecmascript) <export default as filter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as forEach>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$flatten$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__flatten$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/flatten.js [app-client] (ecmascript) <export default as flatten>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isUndefined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__isUndefined$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/isUndefined.js [app-client] (ecmascript) <export default as isUndefined>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$order$2f$barycenter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/order/barycenter.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$order$2f$resolve$2d$conflicts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/order/resolve-conflicts.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$order$2f$sort$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/order/sort.js [app-client] (ecmascript)");
;
;
;
;
;
function sortSubgraph(g, v, cg, biasRight) {
    var movable = g.children(v);
    var node = g.node(v);
    var bl = node ? node.borderLeft : undefined;
    var br = node ? node.borderRight : undefined;
    var subgraphs = {};
    if (bl) {
        movable = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$filter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__filter$3e$__["filter"](movable, function(w) {
            return w !== bl && w !== br;
        });
    }
    var barycenters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$order$2f$barycenter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["barycenter"])(g, movable);
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](barycenters, function(entry) {
        if (g.children(entry.v).length) {
            var subgraphResult = sortSubgraph(g, entry.v, cg, biasRight);
            subgraphs[entry.v] = subgraphResult;
            if (Object.prototype.hasOwnProperty.call(subgraphResult, 'barycenter')) {
                mergeBarycenters(entry, subgraphResult);
            }
        }
    });
    var entries = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$order$2f$resolve$2d$conflicts$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveConflicts"])(barycenters, cg);
    expandSubgraphs(entries, subgraphs);
    var result = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$order$2f$sort$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sort"])(entries, biasRight);
    if (bl) {
        result.vs = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$flatten$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__flatten$3e$__["flatten"]([
            bl,
            result.vs,
            br
        ]);
        if (g.predecessors(bl).length) {
            var blPred = g.node(g.predecessors(bl)[0]), brPred = g.node(g.predecessors(br)[0]);
            if (!Object.prototype.hasOwnProperty.call(result, 'barycenter')) {
                result.barycenter = 0;
                result.weight = 0;
            }
            result.barycenter = (result.barycenter * result.weight + blPred.order + brPred.order) / (result.weight + 2);
            result.weight += 2;
        }
    }
    return result;
}
function expandSubgraphs(entries, subgraphs) {
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](entries, function(entry) {
        entry.vs = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$flatten$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__flatten$3e$__["flatten"](entry.vs.map(function(v) {
            if (subgraphs[v]) {
                return subgraphs[v].vs;
            }
            return v;
        }));
    });
}
function mergeBarycenters(target, other) {
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$isUndefined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__isUndefined$3e$__["isUndefined"](target.barycenter)) {
        target.barycenter = (target.barycenter * target.weight + other.barycenter * other.weight) / (target.weight + other.weight);
        target.weight += other.weight;
    } else {
        target.barycenter = other.barycenter;
        target.weight = other.weight;
    }
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/order/index.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "order": ()=>order
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$range$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__range$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/range.js [app-client] (ecmascript) <export default as range>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$cloneDeep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__cloneDeep$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/cloneDeep.js [app-client] (ecmascript) <export default as cloneDeep>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/map.js [app-client] (ecmascript) <export default as map>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as forEach>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/index.js [app-client] (ecmascript) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$graph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/graph.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/util.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$order$2f$add$2d$subgraph$2d$constraints$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/order/add-subgraph-constraints.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$order$2f$build$2d$layer$2d$graph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/order/build-layer-graph.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$order$2f$cross$2d$count$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/order/cross-count.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$order$2f$init$2d$order$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/order/init-order.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$order$2f$sort$2d$subgraph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/order/sort-subgraph.js [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
/*
 * Applies heuristics to minimize edge crossings in the graph and sets the best
 * order solution as an order attribute on each node.
 *
 * Pre-conditions:
 *
 *    1. Graph must be DAG
 *    2. Graph nodes must be objects with a "rank" attribute
 *    3. Graph edges must have the "weight" attribute
 *
 * Post-conditions:
 *
 *    1. Graph nodes will have an "order" attribute based on the results of the
 *       algorithm.
 */ function order(g) {
    var maxRank = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["maxRank"](g), downLayerGraphs = buildLayerGraphs(g, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$range$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__range$3e$__["range"](1, maxRank + 1), 'inEdges'), upLayerGraphs = buildLayerGraphs(g, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$range$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__range$3e$__["range"](maxRank - 1, -1, -1), 'outEdges');
    var layering = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$order$2f$init$2d$order$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initOrder"])(g);
    assignOrder(g, layering);
    var bestCC = Number.POSITIVE_INFINITY, best;
    for(var i = 0, lastBest = 0; lastBest < 4; ++i, ++lastBest){
        sweepLayerGraphs(i % 2 ? downLayerGraphs : upLayerGraphs, i % 4 >= 2);
        layering = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLayerMatrix"](g);
        var cc = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$order$2f$cross$2d$count$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["crossCount"])(g, layering);
        if (cc < bestCC) {
            lastBest = 0;
            best = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$cloneDeep$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__cloneDeep$3e$__["cloneDeep"](layering);
            bestCC = cc;
        }
    }
    assignOrder(g, best);
}
function buildLayerGraphs(g, ranks, relationship) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__["map"](ranks, function(rank) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$order$2f$build$2d$layer$2d$graph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLayerGraph"])(g, rank, relationship);
    });
}
function sweepLayerGraphs(layerGraphs, biasRight) {
    var cg = new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$graph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Graph"]();
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](layerGraphs, function(lg) {
        var root = lg.graph().root;
        var sorted = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$order$2f$sort$2d$subgraph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sortSubgraph"])(lg, root, cg, biasRight);
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](sorted.vs, function(v, i) {
            lg.node(v).order = i;
        });
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$order$2f$add$2d$subgraph$2d$constraints$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addSubgraphConstraints"])(lg, cg, sorted.vs);
    });
}
function assignOrder(g, layering) {
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](layering, function(layer) {
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](layer, function(v, i) {
            g.node(v).order = i;
        });
    });
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/parent-dummy-chains.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "parentDummyChains": ()=>parentDummyChains
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as forEach>");
;
;
function parentDummyChains(g) {
    var postorderNums = postorder(g);
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.graph().dummyChains, function(v) {
        var node = g.node(v);
        var edgeObj = node.edgeObj;
        var pathData = findPath(g, postorderNums, edgeObj.v, edgeObj.w);
        var path = pathData.path;
        var lca = pathData.lca;
        var pathIdx = 0;
        var pathV = path[pathIdx];
        var ascending = true;
        while(v !== edgeObj.w){
            node = g.node(v);
            if (ascending) {
                while((pathV = path[pathIdx]) !== lca && g.node(pathV).maxRank < node.rank){
                    pathIdx++;
                }
                if (pathV === lca) {
                    ascending = false;
                }
            }
            if (!ascending) {
                while(pathIdx < path.length - 1 && g.node(pathV = path[pathIdx + 1]).minRank <= node.rank){
                    pathIdx++;
                }
                pathV = path[pathIdx];
            }
            g.setParent(v, pathV);
            v = g.successors(v)[0];
        }
    });
}
// Find a path from v to w through the lowest common ancestor (LCA). Return the
// full path and the LCA.
function findPath(g, postorderNums, v, w) {
    var vPath = [];
    var wPath = [];
    var low = Math.min(postorderNums[v].low, postorderNums[w].low);
    var lim = Math.max(postorderNums[v].lim, postorderNums[w].lim);
    var parent;
    var lca;
    // Traverse up from v to find the LCA
    parent = v;
    do {
        parent = g.parent(parent);
        vPath.push(parent);
    }while (parent && (postorderNums[parent].low > low || lim > postorderNums[parent].lim))
    lca = parent;
    // Traverse from w to LCA
    parent = w;
    while((parent = g.parent(parent)) !== lca){
        wPath.push(parent);
    }
    return {
        path: vPath.concat(wPath.reverse()),
        lca: lca
    };
}
function postorder(g) {
    var result = {};
    var lim = 0;
    function dfs(v) {
        var low = lim;
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.children(v), dfs);
        result[v] = {
            low: low,
            lim: lim++
        };
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.children(), dfs);
    return result;
}
}),
"[project]/frontend/node_modules/lodash-es/forOwn.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseForOwn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseForOwn.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_castFunction$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_castFunction.js [app-client] (ecmascript)");
;
;
/**
 * Iterates over own enumerable string keyed properties of an object and
 * invokes `iteratee` for each property. The iteratee is invoked with three
 * arguments: (value, key, object). Iteratee functions may exit iteration
 * early by explicitly returning `false`.
 *
 * @static
 * @memberOf _
 * @since 0.3.0
 * @category Object
 * @param {Object} object The object to iterate over.
 * @param {Function} [iteratee=_.identity] The function invoked per iteration.
 * @returns {Object} Returns `object`.
 * @see _.forOwnRight
 * @example
 *
 * function Foo() {
 *   this.a = 1;
 *   this.b = 2;
 * }
 *
 * Foo.prototype.c = 3;
 *
 * _.forOwn(new Foo, function(value, key) {
 *   console.log(key);
 * });
 * // => Logs 'a' then 'b' (iteration order is not guaranteed).
 */ function forOwn(object, iteratee) {
    return object && (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseForOwn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_castFunction$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(iteratee));
}
const __TURBOPACK__default__export__ = forOwn;
}),
"[project]/frontend/node_modules/lodash-es/forOwn.js [app-client] (ecmascript) <export default as forOwn>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "forOwn": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forOwn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forOwn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forOwn.js [app-client] (ecmascript)");
}),
"[project]/frontend/node_modules/lodash-es/forIn.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseFor$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_baseFor.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_castFunction$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/_castFunction.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$keysIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/keysIn.js [app-client] (ecmascript)");
;
;
;
/**
 * Iterates over own and inherited enumerable string keyed properties of an
 * object and invokes `iteratee` for each property. The iteratee is invoked
 * with three arguments: (value, key, object). Iteratee functions may exit
 * iteration early by explicitly returning `false`.
 *
 * @static
 * @memberOf _
 * @since 0.3.0
 * @category Object
 * @param {Object} object The object to iterate over.
 * @param {Function} [iteratee=_.identity] The function invoked per iteration.
 * @returns {Object} Returns `object`.
 * @see _.forInRight
 * @example
 *
 * function Foo() {
 *   this.a = 1;
 *   this.b = 2;
 * }
 *
 * Foo.prototype.c = 3;
 *
 * _.forIn(new Foo, function(value, key) {
 *   console.log(key);
 * });
 * // => Logs 'a', 'b', then 'c' (iteration order is not guaranteed).
 */ function forIn(object, iteratee) {
    return object == null ? object : (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_baseFor$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(object, (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$_castFunction$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(iteratee), __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$keysIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]);
}
const __TURBOPACK__default__export__ = forIn;
}),
"[project]/frontend/node_modules/lodash-es/forIn.js [app-client] (ecmascript) <export default as forIn>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "forIn": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forIn.js [app-client] (ecmascript)");
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/position/bk.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "addConflict": ()=>addConflict,
    "alignCoordinates": ()=>alignCoordinates,
    "balance": ()=>balance,
    "findSmallestWidthAlignment": ()=>findSmallestWidthAlignment,
    "findType1Conflicts": ()=>findType1Conflicts,
    "findType2Conflicts": ()=>findType2Conflicts,
    "hasConflict": ()=>hasConflict,
    "horizontalCompaction": ()=>horizontalCompaction,
    "positionX": ()=>positionX,
    "verticalAlignment": ()=>verticalAlignment
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$reduce$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__reduce$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/reduce.js [app-client] (ecmascript) <export default as reduce>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$last$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__last$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/last.js [app-client] (ecmascript) <export default as last>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as forEach>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$range$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__range$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/range.js [app-client] (ecmascript) <export default as range>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$find$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__find$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/find.js [app-client] (ecmascript) <export default as find>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$sortBy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__sortBy$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/sortBy.js [app-client] (ecmascript) <export default as sortBy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$minBy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__minBy$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/minBy.js [app-client] (ecmascript) <export default as minBy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$values$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__values$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/values.js [app-client] (ecmascript) <export default as values>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forIn$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forIn.js [app-client] (ecmascript) <export default as forIn>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$min$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__min$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/min.js [app-client] (ecmascript) <export default as min>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$max$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__max$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/max.js [app-client] (ecmascript) <export default as max>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$mapValues$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__mapValues$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/mapValues.js [app-client] (ecmascript) <export default as mapValues>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/map.js [app-client] (ecmascript) <export default as map>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$merge$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__merge$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/merge.js [app-client] (ecmascript) <export default as merge>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/index.js [app-client] (ecmascript) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$graph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/graph.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/util.js [app-client] (ecmascript)");
;
;
;
;
/*
 * Marks all edges in the graph with a type-1 conflict with the "type1Conflict"
 * property. A type-1 conflict is one where a non-inner segment crosses an
 * inner segment. An inner segment is an edge with both incident nodes marked
 * with the "dummy" property.
 *
 * This algorithm scans layer by layer, starting with the second, for type-1
 * conflicts between the current layer and the previous layer. For each layer
 * it scans the nodes from left to right until it reaches one that is incident
 * on an inner segment. It then scans predecessors to determine if they have
 * edges that cross that inner segment. At the end a final scan is done for all
 * nodes on the current rank to see if they cross the last visited inner
 * segment.
 *
 * This algorithm (safely) assumes that a dummy node will only be incident on a
 * single node in the layers being scanned.
 */ function findType1Conflicts(g, layering) {
    /** @type {{[nodeId: string | number]: {[nodeId: string | number]: true}}} */ var conflicts = {};
    function visitLayer(prevLayer, layer) {
        var // segment.
        k0 = 0, // Tracks the last node in this layer scanned for crossings with a type-1
        // segment.
        scanPos = 0, prevLayerLength = prevLayer.length, lastNode = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$last$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__last$3e$__["last"](layer);
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](layer, function(v, i) {
            var w = findOtherInnerSegmentNode(g, v), k1 = w ? g.node(w).order : prevLayerLength;
            if (w || v === lastNode) {
                __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](layer.slice(scanPos, i + 1), function(scanNode) {
                    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.predecessors(scanNode), function(u) {
                        var uLabel = g.node(u), uPos = uLabel.order;
                        if ((uPos < k0 || k1 < uPos) && !(uLabel.dummy && g.node(scanNode).dummy)) {
                            addConflict(conflicts, u, scanNode);
                        }
                    });
                });
                // @ts-expect-error
                scanPos = i + 1;
                k0 = k1;
            }
        });
        return layer;
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$reduce$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__reduce$3e$__["reduce"](layering, visitLayer);
    return conflicts;
}
function findType2Conflicts(g, layering) {
    /** @type {{[nodeId: string | number]: {[nodeId: string | number]: true}}} */ var conflicts = {};
    function scan(south, southPos, southEnd, prevNorthBorder, nextNorthBorder) {
        var v;
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$range$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__range$3e$__["range"](southPos, southEnd), function(i) {
            v = south[i];
            if (g.node(v).dummy) {
                __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.predecessors(v), function(u) {
                    var uNode = g.node(u);
                    if (uNode.dummy && (uNode.order < prevNorthBorder || uNode.order > nextNorthBorder)) {
                        addConflict(conflicts, u, v);
                    }
                });
            }
        });
    }
    function visitLayer(north, south) {
        var prevNorthPos = -1, nextNorthPos, southPos = 0;
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](south, function(v, southLookahead) {
            if (g.node(v).dummy === 'border') {
                var predecessors = g.predecessors(v);
                if (predecessors.length) {
                    nextNorthPos = g.node(predecessors[0]).order;
                    scan(south, southPos, southLookahead, prevNorthPos, nextNorthPos);
                    // @ts-expect-error
                    southPos = southLookahead;
                    prevNorthPos = nextNorthPos;
                }
            }
            scan(south, southPos, south.length, nextNorthPos, north.length);
        });
        return south;
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$reduce$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__reduce$3e$__["reduce"](layering, visitLayer);
    return conflicts;
}
function findOtherInnerSegmentNode(g, v) {
    if (g.node(v).dummy) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$find$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__find$3e$__["find"](g.predecessors(v), function(u) {
            return g.node(u).dummy;
        });
    }
}
/**
 * Sets `conflicts[v][w] = true`, creating objects if needed.
 *
 * @param {{[nodeId: string | number]: {[nodeId: string | number]: true}}} conflicts - Object to set.
 * @param {string | number} v - First Node ID
 * @param {string | number} w - Second Node ID
 */ function addConflict(conflicts, v, w) {
    if (v > w) {
        var tmp = v;
        v = w;
        w = tmp;
    }
    if (!Object.prototype.hasOwnProperty.call(conflicts, v)) {
        // can't use conflicts[v] = {} since it's unsafe if v = `__proto__`
        Object.defineProperty(conflicts, v, {
            enumerable: true,
            configurable: true,
            value: {},
            writable: true
        });
    }
    var conflictsV = conflicts[v];
    Object.defineProperty(conflictsV, w, {
        enumerable: true,
        configurable: true,
        value: true,
        writable: true
    });
}
function hasConflict(conflicts, v, w) {
    if (v > w) {
        var tmp = v;
        v = w;
        w = tmp;
    }
    return !!conflicts[v] && Object.prototype.hasOwnProperty.call(conflicts[v], w);
}
/*
 * Try to align nodes into vertical "blocks" where possible. This algorithm
 * attempts to align a node with one of its median neighbors. If the edge
 * connecting a neighbor is a type-1 conflict then we ignore that possibility.
 * If a previous node has already formed a block with a node after the node
 * we're trying to form a block with, we also ignore that possibility - our
 * blocks would be split in that scenario.
 */ function verticalAlignment(g, layering, conflicts, neighborFn) {
    var root = {}, align = {}, pos = {};
    // We cache the position here based on the layering because the graph and
    // layering may be out of sync. The layering matrix is manipulated to
    // generate different extreme alignments.
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](layering, function(layer) {
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](layer, function(v, order) {
            root[v] = v;
            align[v] = v;
            pos[v] = order;
        });
    });
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](layering, function(layer) {
        var prevIdx = -1;
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](layer, function(v) {
            var ws = neighborFn(v);
            if (ws.length) {
                ws = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$sortBy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__sortBy$3e$__["sortBy"](ws, function(w) {
                    return pos[w];
                });
                var mp = (ws.length - 1) / 2;
                for(var i = Math.floor(mp), il = Math.ceil(mp); i <= il; ++i){
                    var w = ws[i];
                    if (align[v] === v && prevIdx < pos[w] && !hasConflict(conflicts, v, w)) {
                        align[w] = v;
                        align[v] = root[v] = root[w];
                        prevIdx = pos[w];
                    }
                }
            }
        });
    });
    return {
        root: root,
        align: align
    };
}
function horizontalCompaction(g, layering, root, align, reverseSep) {
    // This portion of the algorithm differs from BK due to a number of problems.
    // Instead of their algorithm we construct a new block graph and do two
    // sweeps. The first sweep places blocks with the smallest possible
    // coordinates. The second sweep removes unused space by moving blocks to the
    // greatest coordinates without violating separation.
    /** @type {Record<import('../../graphlib/graph.js').NodeID, number>} */ var xs = {}, blockG = buildBlockGraph(g, layering, root, reverseSep), borderType = reverseSep ? 'borderLeft' : 'borderRight';
    function iterate(setXsFunc, nextNodesFunc) {
        var stack = blockG.nodes();
        var elem = stack.pop();
        var visited = {};
        while(elem){
            if (visited[elem]) {
                setXsFunc(elem);
            } else {
                visited[elem] = true;
                stack.push(elem);
                stack = stack.concat(nextNodesFunc(elem));
            }
            elem = stack.pop();
        }
    }
    // First pass, assign smallest coordinates
    function pass1(elem) {
        xs[elem] = blockG.inEdges(elem).reduce(function(acc, e) {
            return Math.max(acc, xs[e.v] + blockG.edge(e));
        }, 0);
    }
    // Second pass, assign greatest coordinates
    function pass2(elem) {
        var min = blockG.outEdges(elem).reduce(function(acc, e) {
            return Math.min(acc, xs[e.w] - blockG.edge(e));
        }, Number.POSITIVE_INFINITY);
        var node = g.node(elem);
        if (min !== Number.POSITIVE_INFINITY && node.borderType !== borderType) {
            xs[elem] = Math.max(xs[elem], min);
        }
    }
    iterate(pass1, blockG.predecessors.bind(blockG));
    iterate(pass2, blockG.successors.bind(blockG));
    // Assign x coordinates to all nodes
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](align, function(v) {
        xs[v] = xs[root[v]];
    });
    return xs;
}
function buildBlockGraph(g, layering, root, reverseSep) {
    var blockGraph = new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$graph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Graph"](), graphLabel = g.graph(), sepFn = sep(graphLabel.nodesep, graphLabel.edgesep, reverseSep);
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](layering, function(layer) {
        var u;
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](layer, function(v) {
            var vRoot = root[v];
            blockGraph.setNode(vRoot);
            if (u) {
                var uRoot = root[u], prevMax = blockGraph.edge(uRoot, vRoot);
                blockGraph.setEdge(uRoot, vRoot, Math.max(sepFn(g, v, u), prevMax || 0));
            }
            u = v;
        });
    });
    return blockGraph;
}
/*
 * Returns the alignment that has the smallest width of the given alignments.
 */ function findSmallestWidthAlignment(g, xss) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$minBy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__minBy$3e$__["minBy"](__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$values$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__values$3e$__["values"](xss), function(xs) {
        var max = Number.NEGATIVE_INFINITY;
        var min = Number.POSITIVE_INFINITY;
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forIn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forIn$3e$__["forIn"](xs, function(x, v) {
            var halfWidth = width(g, v) / 2;
            max = Math.max(x + halfWidth, max);
            min = Math.min(x - halfWidth, min);
        });
        return max - min;
    });
}
/*
 * Align the coordinates of each of the layout alignments such that
 * left-biased alignments have their minimum coordinate at the same point as
 * the minimum coordinate of the smallest width alignment and right-biased
 * alignments have their maximum coordinate at the same point as the maximum
 * coordinate of the smallest width alignment.
 */ function alignCoordinates(xss, alignTo) {
    var alignToVals = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$values$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__values$3e$__["values"](alignTo), alignToMin = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$min$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__min$3e$__["min"](alignToVals), alignToMax = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$max$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__max$3e$__["max"](alignToVals);
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"]([
        'u',
        'd'
    ], function(vert) {
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"]([
            'l',
            'r'
        ], function(horiz) {
            var alignment = vert + horiz, xs = xss[alignment], delta;
            if (xs === alignTo) return;
            var xsVals = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$values$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__values$3e$__["values"](xs);
            delta = horiz === 'l' ? alignToMin - __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$min$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__min$3e$__["min"](xsVals) : alignToMax - __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$max$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__max$3e$__["max"](xsVals);
            if (delta) {
                xss[alignment] = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$mapValues$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__mapValues$3e$__["mapValues"](xs, function(x) {
                    return x + delta;
                });
            }
        });
    });
}
function balance(xss, align) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$mapValues$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__mapValues$3e$__["mapValues"](xss.ul, function(ignore, v) {
        if (align) {
            return xss[align.toLowerCase()][v];
        } else {
            var xs = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$sortBy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__sortBy$3e$__["sortBy"](__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__["map"](xss, v));
            return (xs[1] + xs[2]) / 2;
        }
    });
}
function positionX(g) {
    var layering = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLayerMatrix"](g);
    var conflicts = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$merge$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__merge$3e$__["merge"](findType1Conflicts(g, layering), findType2Conflicts(g, layering));
    var xss = {};
    var adjustedLayering;
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"]([
        'u',
        'd'
    ], function(vert) {
        adjustedLayering = vert === 'u' ? layering : __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$values$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__values$3e$__["values"](layering).reverse();
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"]([
            'l',
            'r'
        ], function(horiz) {
            if (horiz === 'r') {
                adjustedLayering = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__["map"](adjustedLayering, function(inner) {
                    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$values$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__values$3e$__["values"](inner).reverse();
                });
            }
            var neighborFn = (vert === 'u' ? g.predecessors : g.successors).bind(g);
            var align = verticalAlignment(g, adjustedLayering, conflicts, neighborFn);
            var xs = horizontalCompaction(g, adjustedLayering, align.root, align.align, horiz === 'r');
            if (horiz === 'r') {
                xs = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$mapValues$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__mapValues$3e$__["mapValues"](xs, function(x) {
                    return -x;
                });
            }
            xss[vert + horiz] = xs;
        });
    });
    var smallestWidth = findSmallestWidthAlignment(g, xss);
    alignCoordinates(xss, smallestWidth);
    return balance(xss, g.graph().align);
}
function sep(nodeSep, edgeSep, reverseSep) {
    return function(g, v, w) {
        var vLabel = g.node(v);
        var wLabel = g.node(w);
        var sum = 0;
        var delta;
        sum += vLabel.width / 2;
        if (Object.prototype.hasOwnProperty.call(vLabel, 'labelpos')) {
            switch(vLabel.labelpos.toLowerCase()){
                case 'l':
                    delta = -vLabel.width / 2;
                    break;
                case 'r':
                    delta = vLabel.width / 2;
                    break;
            }
        }
        if (delta) {
            sum += reverseSep ? delta : -delta;
        }
        delta = 0;
        sum += (vLabel.dummy ? edgeSep : nodeSep) / 2;
        sum += (wLabel.dummy ? edgeSep : nodeSep) / 2;
        sum += wLabel.width / 2;
        if (Object.prototype.hasOwnProperty.call(wLabel, 'labelpos')) {
            switch(wLabel.labelpos.toLowerCase()){
                case 'l':
                    delta = wLabel.width / 2;
                    break;
                case 'r':
                    delta = -wLabel.width / 2;
                    break;
            }
        }
        if (delta) {
            sum += reverseSep ? delta : -delta;
        }
        delta = 0;
        return sum;
    };
}
function width(g, v) {
    return g.node(v).width;
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/position/index.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "position": ()=>position
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forOwn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forOwn$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forOwn.js [app-client] (ecmascript) <export default as forOwn>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as forEach>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$max$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__max$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/max.js [app-client] (ecmascript) <export default as max>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/map.js [app-client] (ecmascript) <export default as map>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/util.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$position$2f$bk$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/position/bk.js [app-client] (ecmascript)");
;
;
;
;
function position(g) {
    g = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["asNonCompoundGraph"](g);
    positionY(g);
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forOwn$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forOwn$3e$__["forOwn"]((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$position$2f$bk$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["positionX"])(g), function(x, v) {
        g.node(v).x = x;
    });
}
function positionY(g) {
    var layering = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLayerMatrix"](g);
    var rankSep = g.graph().ranksep;
    var prevY = 0;
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](layering, function(layer) {
        var maxHeight = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$max$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__max$3e$__["max"](__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$map$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__map$3e$__["map"](layer, function(v) {
            return g.node(v).height;
        }));
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](layer, function(v) {
            g.node(v).y = prevY + maxHeight / 2;
        });
        prevY += maxHeight + rankSep;
    });
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/layout.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "layout": ()=>layout
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/forEach.js [app-client] (ecmascript) <export default as forEach>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$merge$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__merge$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/merge.js [app-client] (ecmascript) <export default as merge>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$pick$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__pick$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/pick.js [app-client] (ecmascript) <export default as pick>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$defaults$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__defaults$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/defaults.js [app-client] (ecmascript) <export default as defaults>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$max$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__max$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/max.js [app-client] (ecmascript) <export default as max>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$last$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__last$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/last.js [app-client] (ecmascript) <export default as last>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$mapValues$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__mapValues$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/lodash-es/mapValues.js [app-client] (ecmascript) <export default as mapValues>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/index.js [app-client] (ecmascript) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$graph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/graph.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$add$2d$border$2d$segments$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/add-border-segments.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$coordinate$2d$system$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/coordinate-system.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$acyclic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/acyclic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$normalize$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/normalize.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$rank$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/rank/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$nesting$2d$graph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/nesting-graph.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$order$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/order/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$parent$2d$dummy$2d$chains$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/parent-dummy-chains.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$position$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/position/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/util.js [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
function layout(g, opts) {
    var time = opts && opts.debugTiming ? __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["time"] : __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notime"];
    time('layout', ()=>{
        var layoutGraph = time('  buildLayoutGraph', ()=>buildLayoutGraph(g));
        time('  runLayout', ()=>runLayout(layoutGraph, time));
        time('  updateInputGraph', ()=>updateInputGraph(g, layoutGraph));
    });
}
function runLayout(g, time) {
    time('    makeSpaceForEdgeLabels', ()=>makeSpaceForEdgeLabels(g));
    time('    removeSelfEdges', ()=>removeSelfEdges(g));
    time('    acyclic', ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$acyclic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["run"](g));
    time('    nestingGraph.run', ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$nesting$2d$graph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["run"](g));
    time('    rank', ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$rank$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rank"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["asNonCompoundGraph"](g)));
    time('    injectEdgeLabelProxies', ()=>injectEdgeLabelProxies(g));
    time('    removeEmptyRanks', ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["removeEmptyRanks"](g));
    time('    nestingGraph.cleanup', ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$nesting$2d$graph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanup"](g));
    time('    normalizeRanks', ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeRanks"](g));
    time('    assignRankMinMax', ()=>assignRankMinMax(g));
    time('    removeEdgeLabelProxies', ()=>removeEdgeLabelProxies(g));
    time('    normalize.run', ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$normalize$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["run"](g));
    time('    parentDummyChains', ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$parent$2d$dummy$2d$chains$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parentDummyChains"])(g));
    time('    addBorderSegments', ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$add$2d$border$2d$segments$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addBorderSegments"])(g));
    time('    order', ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$order$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["order"])(g));
    time('    insertSelfEdges', ()=>insertSelfEdges(g));
    time('    adjustCoordinateSystem', ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$coordinate$2d$system$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["adjust"](g));
    time('    position', ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$position$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["position"])(g));
    time('    positionSelfEdges', ()=>positionSelfEdges(g));
    time('    removeBorderNodes', ()=>removeBorderNodes(g));
    time('    normalize.undo', ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$normalize$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["undo"](g));
    time('    fixupEdgeLabelCoords', ()=>fixupEdgeLabelCoords(g));
    time('    undoCoordinateSystem', ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$coordinate$2d$system$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["undo"](g));
    time('    translateGraph', ()=>translateGraph(g));
    time('    assignNodeIntersects', ()=>assignNodeIntersects(g));
    time('    reversePoints', ()=>reversePointsForReversedEdges(g));
    time('    acyclic.undo', ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$acyclic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["undo"](g));
}
/*
 * Copies final layout information from the layout graph back to the input
 * graph. This process only copies whitelisted attributes from the layout graph
 * to the input graph, so it serves as a good place to determine what
 * attributes can influence layout.
 */ function updateInputGraph(inputGraph, layoutGraph) {
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](inputGraph.nodes(), function(v) {
        var inputLabel = inputGraph.node(v);
        var layoutLabel = layoutGraph.node(v);
        if (inputLabel) {
            inputLabel.x = layoutLabel.x;
            inputLabel.y = layoutLabel.y;
            if (layoutGraph.children(v).length) {
                inputLabel.width = layoutLabel.width;
                inputLabel.height = layoutLabel.height;
            }
        }
    });
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](inputGraph.edges(), function(e) {
        var inputLabel = inputGraph.edge(e);
        var layoutLabel = layoutGraph.edge(e);
        inputLabel.points = layoutLabel.points;
        if (Object.prototype.hasOwnProperty.call(layoutLabel, 'x')) {
            inputLabel.x = layoutLabel.x;
            inputLabel.y = layoutLabel.y;
        }
    });
    inputGraph.graph().width = layoutGraph.graph().width;
    inputGraph.graph().height = layoutGraph.graph().height;
}
var graphNumAttrs = [
    'nodesep',
    'edgesep',
    'ranksep',
    'marginx',
    'marginy'
];
var graphDefaults = {
    ranksep: 50,
    edgesep: 20,
    nodesep: 50,
    rankdir: 'tb'
};
var graphAttrs = [
    'acyclicer',
    'ranker',
    'rankdir',
    'align'
];
var nodeNumAttrs = [
    'width',
    'height'
];
var nodeDefaults = {
    width: 0,
    height: 0
};
var edgeNumAttrs = [
    'minlen',
    'weight',
    'width',
    'height',
    'labeloffset'
];
var edgeDefaults = {
    minlen: 1,
    weight: 1,
    width: 0,
    height: 0,
    labeloffset: 10,
    labelpos: 'r'
};
var edgeAttrs = [
    'labelpos'
];
/*
 * Constructs a new graph from the input graph, which can be used for layout.
 * This process copies only whitelisted attributes from the input graph to the
 * layout graph. Thus this function serves as a good place to determine what
 * attributes can influence layout.
 */ function buildLayoutGraph(inputGraph) {
    var g = new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$graph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Graph"]({
        multigraph: true,
        compound: true
    });
    var graph = canonicalize(inputGraph.graph());
    g.setGraph(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$merge$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__merge$3e$__["merge"]({}, graphDefaults, selectNumberAttrs(graph, graphNumAttrs), __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$pick$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__pick$3e$__["pick"](graph, graphAttrs)));
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](inputGraph.nodes(), function(v) {
        var node = canonicalize(inputGraph.node(v));
        g.setNode(v, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$defaults$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__defaults$3e$__["defaults"](selectNumberAttrs(node, nodeNumAttrs), nodeDefaults));
        g.setParent(v, inputGraph.parent(v));
    });
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](inputGraph.edges(), function(e) {
        var edge = canonicalize(inputGraph.edge(e));
        g.setEdge(e, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$merge$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__merge$3e$__["merge"]({}, edgeDefaults, selectNumberAttrs(edge, edgeNumAttrs), __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$pick$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__pick$3e$__["pick"](edge, edgeAttrs)));
    });
    return g;
}
/*
 * This idea comes from the Gansner paper: to account for edge labels in our
 * layout we split each rank in half by doubling minlen and halving ranksep.
 * Then we can place labels at these mid-points between nodes.
 *
 * We also add some minimal padding to the width to push the label for the edge
 * away from the edge itself a bit.
 */ function makeSpaceForEdgeLabels(g) {
    var graph = g.graph();
    graph.ranksep /= 2;
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.edges(), function(e) {
        var edge = g.edge(e);
        edge.minlen *= 2;
        if (edge.labelpos.toLowerCase() !== 'c') {
            if (graph.rankdir === 'TB' || graph.rankdir === 'BT') {
                edge.width += edge.labeloffset;
            } else {
                edge.height += edge.labeloffset;
            }
        }
    });
}
/*
 * Creates temporary dummy nodes that capture the rank in which each edge's
 * label is going to, if it has one of non-zero width and height. We do this
 * so that we can safely remove empty ranks while preserving balance for the
 * label's position.
 */ function injectEdgeLabelProxies(g) {
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.edges(), function(e) {
        var edge = g.edge(e);
        if (edge.width && edge.height) {
            var v = g.node(e.v);
            var w = g.node(e.w);
            var label = {
                rank: (w.rank - v.rank) / 2 + v.rank,
                e: e
            };
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDummyNode"](g, 'edge-proxy', label, '_ep');
        }
    });
}
function assignRankMinMax(g) {
    var maxRank = 0;
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.nodes(), function(v) {
        var node = g.node(v);
        if (node.borderTop) {
            node.minRank = g.node(node.borderTop).rank;
            node.maxRank = g.node(node.borderBottom).rank;
            // @ts-expect-error
            maxRank = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$max$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__max$3e$__["max"](maxRank, node.maxRank);
        }
    });
    g.graph().maxRank = maxRank;
}
function removeEdgeLabelProxies(g) {
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.nodes(), function(v) {
        var node = g.node(v);
        if (node.dummy === 'edge-proxy') {
            g.edge(node.e).labelRank = node.rank;
            g.removeNode(v);
        }
    });
}
function translateGraph(g) {
    var minX = Number.POSITIVE_INFINITY;
    var maxX = 0;
    var minY = Number.POSITIVE_INFINITY;
    var maxY = 0;
    var graphLabel = g.graph();
    var marginX = graphLabel.marginx || 0;
    var marginY = graphLabel.marginy || 0;
    function getExtremes(attrs) {
        var x = attrs.x;
        var y = attrs.y;
        var w = attrs.width;
        var h = attrs.height;
        minX = Math.min(minX, x - w / 2);
        maxX = Math.max(maxX, x + w / 2);
        minY = Math.min(minY, y - h / 2);
        maxY = Math.max(maxY, y + h / 2);
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.nodes(), function(v) {
        getExtremes(g.node(v));
    });
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.edges(), function(e) {
        var edge = g.edge(e);
        if (Object.prototype.hasOwnProperty.call(edge, 'x')) {
            getExtremes(edge);
        }
    });
    minX -= marginX;
    minY -= marginY;
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.nodes(), function(v) {
        var node = g.node(v);
        node.x -= minX;
        node.y -= minY;
    });
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.edges(), function(e) {
        var edge = g.edge(e);
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](edge.points, function(p) {
            p.x -= minX;
            p.y -= minY;
        });
        if (Object.prototype.hasOwnProperty.call(edge, 'x')) {
            edge.x -= minX;
        }
        if (Object.prototype.hasOwnProperty.call(edge, 'y')) {
            edge.y -= minY;
        }
    });
    graphLabel.width = maxX - minX + marginX;
    graphLabel.height = maxY - minY + marginY;
}
function assignNodeIntersects(g) {
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.edges(), function(e) {
        var edge = g.edge(e);
        var nodeV = g.node(e.v);
        var nodeW = g.node(e.w);
        var p1, p2;
        if (!edge.points) {
            edge.points = [];
            p1 = nodeW;
            p2 = nodeV;
        } else {
            p1 = edge.points[0];
            p2 = edge.points[edge.points.length - 1];
        }
        edge.points.unshift(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["intersectRect"](nodeV, p1));
        edge.points.push(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["intersectRect"](nodeW, p2));
    });
}
function fixupEdgeLabelCoords(g) {
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.edges(), function(e) {
        var edge = g.edge(e);
        if (Object.prototype.hasOwnProperty.call(edge, 'x')) {
            if (edge.labelpos === 'l' || edge.labelpos === 'r') {
                edge.width -= edge.labeloffset;
            }
            switch(edge.labelpos){
                case 'l':
                    edge.x -= edge.width / 2 + edge.labeloffset;
                    break;
                case 'r':
                    edge.x += edge.width / 2 + edge.labeloffset;
                    break;
            }
        }
    });
}
function reversePointsForReversedEdges(g) {
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.edges(), function(e) {
        var edge = g.edge(e);
        if (edge.reversed) {
            edge.points.reverse();
        }
    });
}
function removeBorderNodes(g) {
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.nodes(), function(v) {
        if (g.children(v).length) {
            var node = g.node(v);
            var t = g.node(node.borderTop);
            var b = g.node(node.borderBottom);
            var l = g.node(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$last$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__last$3e$__["last"](node.borderLeft));
            var r = g.node(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$last$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__last$3e$__["last"](node.borderRight));
            node.width = Math.abs(r.x - l.x);
            node.height = Math.abs(b.y - t.y);
            node.x = l.x + node.width / 2;
            node.y = t.y + node.height / 2;
        }
    });
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.nodes(), function(v) {
        if (g.node(v).dummy === 'border') {
            g.removeNode(v);
        }
    });
}
function removeSelfEdges(g) {
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.edges(), function(e) {
        if (e.v === e.w) {
            var node = g.node(e.v);
            if (!node.selfEdges) {
                node.selfEdges = [];
            }
            node.selfEdges.push({
                e: e,
                label: g.edge(e)
            });
            g.removeEdge(e);
        }
    });
}
function insertSelfEdges(g) {
    var layers = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildLayerMatrix"](g);
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](layers, function(layer) {
        var orderShift = 0;
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](layer, function(v, i) {
            var node = g.node(v);
            node.order = i + orderShift;
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](node.selfEdges, function(selfEdge) {
                __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$util$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDummyNode"](g, 'selfedge', {
                    width: selfEdge.label.width,
                    height: selfEdge.label.height,
                    rank: node.rank,
                    order: i + ++orderShift,
                    e: selfEdge.e,
                    label: selfEdge.label
                }, '_se');
            });
            delete node.selfEdges;
        });
    });
}
function positionSelfEdges(g) {
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](g.nodes(), function(v) {
        var node = g.node(v);
        if (node.dummy === 'selfedge') {
            var selfNode = g.node(node.e.v);
            var x = selfNode.x + selfNode.width / 2;
            var y = selfNode.y;
            var dx = node.x - x;
            var dy = selfNode.height / 2;
            g.setEdge(node.e, node.label);
            g.removeNode(v);
            node.label.points = [
                {
                    x: x + 2 * dx / 3,
                    y: y - dy
                },
                {
                    x: x + 5 * dx / 6,
                    y: y - dy
                },
                {
                    x: x + dx,
                    y: y
                },
                {
                    x: x + 5 * dx / 6,
                    y: y + dy
                },
                {
                    x: x + 2 * dx / 3,
                    y: y + dy
                }
            ];
            node.label.x = node.x;
            node.label.y = node.y;
        }
    });
}
function selectNumberAttrs(obj, attrs) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$mapValues$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__mapValues$3e$__["mapValues"](__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$pick$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__pick$3e$__["pick"](obj, attrs), Number);
}
function canonicalize(attrs) {
    var newAttrs = {};
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lodash$2d$es$2f$forEach$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__forEach$3e$__["forEach"](attrs, function(v, k) {
        newAttrs[k.toLowerCase()] = v;
    });
    return newAttrs;
}
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/index.js [app-client] (ecmascript) <locals>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$acyclic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/acyclic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$layout$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/layout.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$normalize$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/normalize.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$rank$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/rank/index.js [app-client] (ecmascript)");
;
;
;
;
;
}),
"[project]/frontend/node_modules/dagre-d3-es/src/dagre/index.js [app-client] (ecmascript) <module evaluation>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$acyclic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/acyclic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$layout$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/layout.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$normalize$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/normalize.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$rank$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/rank/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/index.js [app-client] (ecmascript) <locals>");
}),
"[project]/frontend/node_modules/mermaid/dist/chunks/mermaid.core/dagre-GXQ25YYZ.mjs [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "applyDagreLayoutResult": ()=>applyDagreLayoutResult,
    "getEdgesToRender": ()=>getEdgesToRender,
    "measureDagreLayout": ()=>measureDagreLayout,
    "prepareLayoutForDagre": ()=>prepareLayoutForDagre,
    "render": ()=>render,
    "runDagreLayoutCore": ()=>runDagreLayoutCore
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$2E4U76K2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/mermaid/dist/chunks/mermaid.core/chunk-2E4U76K2.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$L3NEJ4N5$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/mermaid/dist/chunks/mermaid.core/chunk-L3NEJ4N5.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$OSK3NFVY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/mermaid/dist/chunks/mermaid.core/chunk-OSK3NFVY.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$GVQU2GXP$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/mermaid/dist/chunks/mermaid.core/chunk-GVQU2GXP.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$4HAMMTFA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/mermaid/dist/chunks/mermaid.core/chunk-4HAMMTFA.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$P2QGCYS3$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/mermaid/dist/chunks/mermaid.core/chunk-P2QGCYS3.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$GMAD6QVW$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/mermaid/dist/chunks/mermaid.core/chunk-GMAD6QVW.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$PWAF6VOD$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/mermaid/dist/chunks/mermaid.core/chunk-PWAF6VOD.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$75Z2AOVW$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/mermaid/dist/chunks/mermaid.core/chunk-75Z2AOVW.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$DU6HZSFF$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/mermaid/dist/chunks/mermaid.core/chunk-DU6HZSFF.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/mermaid/dist/chunks/mermaid.core/chunk-X3CZISLH.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/mermaid/dist/chunks/mermaid.core/chunk-Y2CYZVJY.mjs [app-client] (ecmascript)");
// src/rendering-util/layout-algorithms/dagre/index.js
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/index.js [app-client] (ecmascript) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$layout$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/dagre/layout.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/index.js [app-client] (ecmascript) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$graph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/dagre-d3-es/src/graphlib/graph.js [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
var clamp = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])((value, min, max)=>Math.max(min, Math.min(max, value)), "clamp");
var getDefaultSelfLoopSide = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function() {
    let rankdir = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "TB";
    switch(rankdir){
        case "BT":
            return "bottom";
        case "LR":
            return "right";
        case "RL":
            return "left";
        case "TB":
        default:
            return "top";
    }
}, "getDefaultSelfLoopSide");
var shouldMergeSelfLoopSegments = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])((diagramType)=>diagramType === "flowchart" || diagramType === "flowchart-v2" || diagramType === "stateDiagram" || diagramType === "er" || diagramType === "classDiagram", "shouldMergeSelfLoopSegments");
var DAGRE_NODE_LAYOUT_PROPERTIES = [
    "x",
    "y",
    "width",
    "height",
    "labelBBox",
    "intersect",
    "calcIntersect",
    "diff",
    "clusterNode"
];
var getSelfLoopSide = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])((graph, node, segments, originalNodeId, rankdir)=>{
    const layoutHints = [];
    const dummyNodeIds = /* @__PURE__ */ new Set();
    segments.forEach((param)=>{
        let { start, end } = param;
        if (start !== originalNodeId) {
            dummyNodeIds.add(start);
        }
        if (end !== originalNodeId) {
            dummyNodeIds.add(end);
        }
    });
    dummyNodeIds.forEach((id)=>{
        const dummyNode = graph.node(id);
        if (typeof (dummyNode === null || dummyNode === void 0 ? void 0 : dummyNode.x) === "number" && typeof (dummyNode === null || dummyNode === void 0 ? void 0 : dummyNode.y) === "number") {
            layoutHints.push(dummyNode);
        }
    });
    if (layoutHints.length === 0) {
        segments.forEach((param)=>{
            let { edge } = param;
            var _edge_points;
            ((_edge_points = edge.points) !== null && _edge_points !== void 0 ? _edge_points : []).forEach((point)=>{
                if (typeof (point === null || point === void 0 ? void 0 : point.x) === "number" && typeof (point === null || point === void 0 ? void 0 : point.y) === "number") {
                    layoutHints.push(point);
                }
            });
        });
    }
    if (layoutHints.length === 0) {
        return getDefaultSelfLoopSide(rankdir);
    }
    const center = layoutHints.reduce((acc, point)=>({
            x: acc.x + point.x / layoutHints.length,
            y: acc.y + point.y / layoutHints.length
        }), {
        x: 0,
        y: 0
    });
    const dx = center.x - node.x;
    const dy = center.y - node.y;
    if (Math.abs(dx) > Math.abs(dy)) {
        return dx > 0 ? "right" : "left";
    }
    if (Math.abs(dy) > 0) {
        return dy > 0 ? "bottom" : "top";
    }
    return getDefaultSelfLoopSide(rankdir);
}, "getSelfLoopSide");
var getSelfLoopPoints = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function(node) {
    let side = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "top", yOffset = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0, labelWidth = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
    const x = node.x;
    const y = node.y - yOffset;
    const halfWidth = node.width / 2;
    const halfHeight = node.height / 2;
    const maxSpan = Math.max(36, Math.min(100, node.width * 0.8));
    const span = clamp(Math.max(labelWidth, node.width * 0.35), 36, maxSpan);
    const depth = clamp(Math.min(node.width, node.height) * 0.45, 24, 48);
    switch(side){
        case "bottom":
            {
                const bottom = y + halfHeight;
                return [
                    {
                        x: x - span / 2,
                        y: bottom
                    },
                    {
                        x: x - span / 2,
                        y: bottom + depth
                    },
                    {
                        x: x + span / 2,
                        y: bottom + depth
                    },
                    {
                        x: x + span / 2,
                        y: bottom
                    }
                ];
            }
        case "right":
            {
                const right = x + halfWidth;
                return [
                    {
                        x: right,
                        y: y - span / 2
                    },
                    {
                        x: right + depth,
                        y: y - span / 2
                    },
                    {
                        x: right + depth,
                        y: y + span / 2
                    },
                    {
                        x: right,
                        y: y + span / 2
                    }
                ];
            }
        case "left":
            {
                const left = x - halfWidth;
                return [
                    {
                        x: left,
                        y: y - span / 2
                    },
                    {
                        x: left - depth,
                        y: y - span / 2
                    },
                    {
                        x: left - depth,
                        y: y + span / 2
                    },
                    {
                        x: left,
                        y: y + span / 2
                    }
                ];
            }
        case "top":
        default:
            {
                const top = y - halfHeight;
                return [
                    {
                        x: x - span / 2,
                        y: top
                    },
                    {
                        x: x - span / 2,
                        y: top - depth
                    },
                    {
                        x: x + span / 2,
                        y: top - depth
                    },
                    {
                        x: x + span / 2,
                        y: top
                    }
                ];
            }
    }
}, "getSelfLoopPoints");
var getSelfLoopLabelPosition = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function(node, points) {
    let side = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "top", yOffset = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0, label = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : {};
    const gap = 4;
    const x = node.x;
    const y = node.y - yOffset;
    var _label_width;
    const labelWidth = (_label_width = label.width) !== null && _label_width !== void 0 ? _label_width : 0;
    var _label_height;
    const labelHeight = (_label_height = label.height) !== null && _label_height !== void 0 ? _label_height : 0;
    switch(side){
        case "bottom":
            return {
                x,
                y: Math.max(...points.map((point)=>point.y)) + labelHeight / 2 + gap
            };
        case "right":
            return {
                x: Math.max(...points.map((point)=>point.x)) + labelWidth / 2 + gap,
                y
            };
        case "left":
            return {
                x: Math.min(...points.map((point)=>point.x)) - labelWidth / 2 - gap,
                y
            };
        case "top":
        default:
            return {
                x,
                y: Math.min(...points.map((point)=>point.y)) - labelHeight / 2 - gap
            };
    }
}, "getSelfLoopLabelPosition");
var getEdgesToRender = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function(graph) {
    let yOffset = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, { mergeSelfLoops = true } = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    var _graph_graph;
    const selfLoopEdgeGroups = /* @__PURE__ */ new Map();
    const edgesToRender = [];
    const rankdir = (_graph_graph = graph.graph()) === null || _graph_graph === void 0 ? void 0 : _graph_graph.rankdir;
    graph.edges().forEach((e)=>{
        const edge = graph.edge(e);
        if (mergeSelfLoops && edge.selfLoop) {
            const key = edge.selfLoop.id;
            if (!selfLoopEdgeGroups.has(key)) {
                selfLoopEdgeGroups.set(key, []);
            }
            selfLoopEdgeGroups.get(key).push({
                edge,
                start: e.v,
                end: e.w
            });
        } else {
            edgesToRender.push({
                edge,
                start: e.v,
                end: e.w
            });
        }
    });
    selfLoopEdgeGroups.forEach((segments)=>{
        if (segments.length !== 3) {
            segments.forEach((segment)=>edgesToRender.push(segment));
            return;
        }
        segments.sort((a, b)=>a.edge.selfLoop.order - b.edge.selfLoop.order);
        const [firstSegment, middleSegment, lastSegment] = segments;
        var _firstSegment_edge_originalEdge, _ref, _ref1;
        const originalEdge = (_ref1 = (_ref = (_firstSegment_edge_originalEdge = firstSegment.edge.originalEdge) !== null && _firstSegment_edge_originalEdge !== void 0 ? _firstSegment_edge_originalEdge : middleSegment.edge.originalEdge) !== null && _ref !== void 0 ? _ref : lastSegment.edge.originalEdge) !== null && _ref1 !== void 0 ? _ref1 : middleSegment.edge;
        const node = graph.node(originalEdge.start);
        if (!node) {
            segments.forEach((segment)=>edgesToRender.push(segment));
            return;
        }
        const label = {
            width: middleSegment.edge.width,
            height: middleSegment.edge.height
        };
        const side = getSelfLoopSide(graph, node, segments, originalEdge.start, rankdir);
        var _label_width;
        const points = getSelfLoopPoints(node, side, yOffset, (_label_width = label.width) !== null && _label_width !== void 0 ? _label_width : 0);
        const labelPosition = getSelfLoopLabelPosition(node, points, side, yOffset, label);
        var _firstSegment_edge_fromCluster, _ref2, _firstSegment_edge_toCluster, _ref3;
        const mergedEdge = {
            ...middleSegment.edge,
            ...originalEdge,
            id: originalEdge.id,
            points,
            start: originalEdge.start,
            end: originalEdge.end,
            x: labelPosition.x,
            y: labelPosition.y,
            width: label.width,
            height: label.height,
            labelStyle: middleSegment.edge.labelStyle,
            fromCluster: (_ref2 = (_firstSegment_edge_fromCluster = firstSegment.edge.fromCluster) !== null && _firstSegment_edge_fromCluster !== void 0 ? _firstSegment_edge_fromCluster : middleSegment.edge.fromCluster) !== null && _ref2 !== void 0 ? _ref2 : lastSegment.edge.fromCluster,
            toCluster: (_ref3 = (_firstSegment_edge_toCluster = firstSegment.edge.toCluster) !== null && _firstSegment_edge_toCluster !== void 0 ? _firstSegment_edge_toCluster : middleSegment.edge.toCluster) !== null && _ref3 !== void 0 ? _ref3 : lastSegment.edge.toCluster
        };
        delete mergedEdge.selfLoop;
        delete mergedEdge.originalEdge;
        edgesToRender.push({
            edge: mergedEdge,
            start: mergedEdge.start,
            end: mergedEdge.end
        });
    });
    return edgesToRender;
}, "getEdgesToRender");
var measureDagreGraph = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(async (param)=>{
    let { element: _elem, graph, diagramType, id, parentCluster, siteConfig } = param;
    const dir = graph.graph().rankdir;
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].trace("Dir in recursive render - dir:", dir);
    const { clusters, edgePaths, edgeLabels, nodes, rootGroups: elem } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$2E4U76K2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createLayoutElementGroups"])(_elem, {
        edgePathsClass: "edgePaths"
    });
    if (!graph.nodes()) {
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].info("No nodes found for", graph);
    } else {
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].info("Recursive render XXX", graph.nodes());
    }
    if (graph.edges().length > 0) {
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].info("Recursive edges", graph.edge(graph.edges()[0]));
    }
    const mergeSelfLoops = shouldMergeSelfLoopSegments(diagramType);
    await Promise.all(graph.nodes().map(async function(v) {
        const node = graph.node(v);
        if (parentCluster !== void 0) {
            const data = JSON.parse(JSON.stringify(parentCluster.clusterData));
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].trace("Setting data for parent cluster XXX\n Node.id = ", v, "\n data=", data.height, "\nParent cluster", parentCluster.height);
            graph.setNode(parentCluster.id, data);
            if (!graph.parent(v)) {
                __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].trace("Setting parent", v, parentCluster.id);
                graph.setParent(v, parentCluster.id, data);
            }
        }
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].info("(Insert) Node XXX" + v + ": " + JSON.stringify(graph.node(v)));
        if (node === null || node === void 0 ? void 0 : node.clusterNode) {
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].info("Cluster identified XBX", v, node.width, graph.node(v));
            const { ranksep, nodesep } = graph.graph();
            node.graph.setGraph({
                ...node.graph.graph(),
                ranksep: ranksep + 25,
                nodesep
            });
            const o = await renderDagreSubgraph({
                element: nodes,
                graph: node.graph,
                diagramType,
                id,
                parentCluster: graph.node(v),
                siteConfig
            });
            const newEl = o.elem;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$4HAMMTFA$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateNodeBounds"])(node, newEl);
            node.diff = o.diff || 0;
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].info("New compound node after recursive render XAX", v, "width", // node,
            node.width, "height", node.height);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$GVQU2GXP$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setNodeElem"])(newEl, node);
        } else {
            if (graph.children(v).length > 0) {
                __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].trace("Cluster - the non recursive path XBX", v, node.id, node, node.width, "Graph:", graph);
                __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].trace((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$2E4U76K2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findNonClusterChild"])(node.id, graph));
                __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$2E4U76K2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clusterDb"].set(node.id, {
                    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$2E4U76K2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findNonClusterChild"])(node.id, graph),
                    node
                });
            } else {
                __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].trace("Node - the non recursive path XAX", v, nodes, graph.node(v), dir);
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$2E4U76K2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["insertMeasuredNode"])(nodes, graph.node(v), {
                    config: siteConfig,
                    dir
                });
            }
        }
    }));
    const processEdges = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(async ()=>{
        const edgePromises = graph.edges().map(async function(e) {
            const edge = graph.edge(e.v, e.w, e.name);
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].info("Edge " + e.v + " -> " + e.w + ": " + JSON.stringify(e));
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].info("Edge " + e.v + " -> " + e.w + ": ", e, " ", JSON.stringify(graph.edge(e)));
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].info("Fix", __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$2E4U76K2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clusterDb"], "ids:", e.v, e.w, "Translating: ", __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$2E4U76K2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clusterDb"].get(e.v), __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$2E4U76K2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clusterDb"].get(e.w));
            if (mergeSelfLoops && edge.selfLoop) {
                var _edge_originalEdge, _edge_originalEdge1, _edge_originalEdge2, _edge_originalEdge3;
                if (edge.selfLoop.order !== 1) {
                    return;
                }
                var _edge_originalEdge_startLabelLeft, _edge_originalEdge_startLabelRight, _edge_originalEdge_endLabelLeft, _edge_originalEdge_endLabelRight;
                const labelEdge = {
                    ...edge.originalEdge,
                    ...edge,
                    id: edge.selfLoop.id,
                    startLabelLeft: (_edge_originalEdge_startLabelLeft = (_edge_originalEdge = edge.originalEdge) === null || _edge_originalEdge === void 0 ? void 0 : _edge_originalEdge.startLabelLeft) !== null && _edge_originalEdge_startLabelLeft !== void 0 ? _edge_originalEdge_startLabelLeft : edge.startLabelLeft,
                    startLabelRight: (_edge_originalEdge_startLabelRight = (_edge_originalEdge1 = edge.originalEdge) === null || _edge_originalEdge1 === void 0 ? void 0 : _edge_originalEdge1.startLabelRight) !== null && _edge_originalEdge_startLabelRight !== void 0 ? _edge_originalEdge_startLabelRight : edge.startLabelRight,
                    endLabelLeft: (_edge_originalEdge_endLabelLeft = (_edge_originalEdge2 = edge.originalEdge) === null || _edge_originalEdge2 === void 0 ? void 0 : _edge_originalEdge2.endLabelLeft) !== null && _edge_originalEdge_endLabelLeft !== void 0 ? _edge_originalEdge_endLabelLeft : edge.endLabelLeft,
                    endLabelRight: (_edge_originalEdge_endLabelRight = (_edge_originalEdge3 = edge.originalEdge) === null || _edge_originalEdge3 === void 0 ? void 0 : _edge_originalEdge3.endLabelRight) !== null && _edge_originalEdge_endLabelRight !== void 0 ? _edge_originalEdge_endLabelRight : edge.endLabelRight
                };
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$OSK3NFVY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["insertEdgeLabel"])(edgeLabels, labelEdge);
                edge.width = labelEdge.width;
                edge.height = labelEdge.height;
                edge.labelStyle = labelEdge.labelStyle;
                return;
            }
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$OSK3NFVY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["insertEdgeLabel"])(edgeLabels, edge);
        });
        await Promise.all(edgePromises);
    }, "processEdges");
    await processEdges();
    const { subGraphTitleTotalMargin } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$GVQU2GXP$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getSubGraphTitleMargins"])(siteConfig);
    return {
        elem,
        graph,
        groups: {
            clusters,
            edgePaths,
            edgeLabels,
            nodes,
            rootGroups: elem
        },
        diagramType,
        id,
        mergeSelfLoops,
        subGraphTitleTotalMargin
    };
}, "measureDagreGraph");
var runDagreGraphLayout = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])((graph)=>{
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].info("############################################# XXX");
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].info("###                Layout                 ### XXX");
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].info("############################################# XXX");
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$dagre$2f$layout$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["layout"])(graph);
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
}, "runDagreGraphLayout");
var normalizeDagreNode = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])((graph, nodeId, subGraphTitleTotalMargin)=>{
    const node = graph.node(nodeId);
    if (!node) {
        return void 0;
    }
    const normalizedNode = {
        ...node
    };
    if (node === null || node === void 0 ? void 0 : node.clusterNode) {
        var _node_y;
        normalizedNode.y = ((_node_y = node.y) !== null && _node_y !== void 0 ? _node_y : 0) + subGraphTitleTotalMargin;
    } else if (graph.children(nodeId).length > 0) {
        var _node_height;
        normalizedNode.height = ((_node_height = node.height) !== null && _node_height !== void 0 ? _node_height : 0) + subGraphTitleTotalMargin;
    } else {
        var _node_y1;
        normalizedNode.y = ((_node_y1 = node.y) !== null && _node_y1 !== void 0 ? _node_y1 : 0) + subGraphTitleTotalMargin / 2;
    }
    return normalizedNode;
}, "normalizeDagreNode");
var applyDagreNodeLayout = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])((targetNode, dagreNode)=>{
    DAGRE_NODE_LAYOUT_PROPERTIES.forEach((property)=>{
        if (dagreNode[property] !== void 0) {
            targetNode[property] = dagreNode[property];
        }
    });
}, "applyDagreNodeLayout");
var normalizeDagreEdge = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])((edge, start, end, edgeOffsetY)=>{
    var _edge_start, _edge_end, _edge_points;
    return {
        ...edge,
        start: (_edge_start = edge.start) !== null && _edge_start !== void 0 ? _edge_start : start,
        end: (_edge_end = edge.end) !== null && _edge_end !== void 0 ? _edge_end : end,
        points: ((_edge_points = edge.points) !== null && _edge_points !== void 0 ? _edge_points : []).map((point)=>({
                ...point,
                y: typeof point.y === "number" ? point.y + edgeOffsetY : point.y
            }))
    };
}, "normalizeDagreEdge");
var applyDagreLayoutResult = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])((data4Layout, measuredLayout)=>{
    const { graph, mergeSelfLoops, subGraphTitleTotalMargin = 0 } = measuredLayout;
    const nodeById = new Map(data4Layout.nodes.map((node)=>[
            node.id,
            node
        ]));
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$2E4U76K2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sortNodesByHierarchy"])(graph).forEach((nodeId)=>{
        const dagreNode = normalizeDagreNode(graph, nodeId, subGraphTitleTotalMargin);
        if (!dagreNode) {
            return;
        }
        applyDagreNodeLayout(graph.node(nodeId), dagreNode);
        const targetNode = nodeById.get(nodeId);
        if (targetNode) {
            applyDagreNodeLayout(targetNode, dagreNode);
        }
    });
    const edgeOffsetY = subGraphTitleTotalMargin / 2;
    data4Layout.edges = getEdgesToRender(graph, edgeOffsetY, {
        mergeSelfLoops
    }).map((param)=>{
        let { edge, start, end } = param;
        return normalizeDagreEdge(edge, start, end, edgeOffsetY);
    });
    return data4Layout;
}, "applyDagreLayoutResult");
var paintDagreLayoutCore = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(async (param)=>{
    let { elem, graph, groups: { clusters, edgePaths }, diagramType, id, mergeSelfLoops, subGraphTitleTotalMargin } = param;
    let diff = 0;
    await Promise.all((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$2E4U76K2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sortNodesByHierarchy"])(graph).map(async function(v) {
        const node = graph.node(v);
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].info("Position XBX => " + v + ": (" + node.x, "," + node.y, ") width: ", node.width, " height: ", node.height);
        if (node === null || node === void 0 ? void 0 : node.clusterNode) {
            node.y += subGraphTitleTotalMargin;
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].info("A tainted cluster node XBX1", v, node.id, node.width, node.height, node.x, node.y, graph.parent(v));
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$2E4U76K2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clusterDb"].get(node.id).node = node;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$GVQU2GXP$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["positionNode"])(node);
        } else {
            if (graph.children(v).length > 0) {
                var _node_labelBBox;
                __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].info("A pure cluster node XBX1", v, node.id, node.x, node.y, node.width, node.height, graph.parent(v));
                node.height += subGraphTitleTotalMargin;
                graph.node(node.parentId);
                const halfPadding = (node === null || node === void 0 ? void 0 : node.padding) / 2 || 0;
                const labelHeight = (node === null || node === void 0 ? void 0 : (_node_labelBBox = node.labelBBox) === null || _node_labelBBox === void 0 ? void 0 : _node_labelBBox.height) || 0;
                const offsetY = labelHeight - halfPadding || 0;
                __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("OffsetY", offsetY, "labelHeight", labelHeight, "halfPadding", halfPadding);
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$L3NEJ4N5$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["insertCluster"])(clusters, node);
                __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$2E4U76K2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clusterDb"].get(node.id).node = node;
            } else {
                const parent = graph.node(node.parentId);
                node.y += subGraphTitleTotalMargin / 2;
                __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].info("A regular node XBX1 - using the padding", node.id, "parent", node.parentId, node.width, node.height, node.x, node.y, "offsetY", node.offsetY, "parent", parent, parent === null || parent === void 0 ? void 0 : parent.offsetY, node);
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$GVQU2GXP$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["positionNode"])(node);
            }
        }
    }));
    const edgeOffsetY = subGraphTitleTotalMargin / 2;
    const edgesToRender = getEdgesToRender(graph, edgeOffsetY, {
        mergeSelfLoops
    });
    edgesToRender.forEach(function(param) {
        let { edge, start, end } = param;
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].info("Edge " + start + " -> " + end + ": " + JSON.stringify(edge), edge);
        edge.points.forEach((point)=>point.y += edgeOffsetY);
        const startNode = graph.node(start);
        const endNode = graph.node(end);
        const paths = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$OSK3NFVY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["insertEdge"])(edgePaths, edge, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$2E4U76K2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clusterDb"], diagramType, startNode, endNode, id);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$OSK3NFVY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["positionEdgeLabel"])(edge, paths);
    });
    graph.nodes().forEach(function(v) {
        const n = graph.node(v);
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].info(v, n.type, n.diff);
        if (n.isGroup) {
            diff = n.diff;
        }
    });
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].warn("Returning from recursive render XAX", elem, diff);
    return {
        elem,
        diff
    };
}, "paintDagreLayoutCore");
var renderDagreSubgraph = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(async (options)=>{
    const measuredLayout = await measureDagreGraph(options);
    runDagreGraphLayout(measuredLayout.graph);
    return await paintDagreLayoutCore(measuredLayout);
}, "renderDagreSubgraph");
var prepareLayoutForDagre = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])((data4Layout)=>{
    var _data4Layout_config, _data4Layout_config_flowchart, _data4Layout_config1, _data4Layout_config2, _data4Layout_config_flowchart1, _data4Layout_config3;
    const graph = new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$graph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Graph"]({
        multigraph: true,
        compound: true
    }).setGraph({
        rankdir: data4Layout.direction,
        // Precedence: an explicit top-level config override (only present when a
        // user sets it - it has no schema default) > the value the diagram's own
        // renderer put on data4Layout (usually derived from that diagram's config)
        // > the flowchart config as a generic fallback. The flowchart keys have
        // schema defaults and therefore always exist, so they must come last or
        // they silently shadow every diagram's own spacing (see #7932).
        nodesep: ((_data4Layout_config = data4Layout.config) === null || _data4Layout_config === void 0 ? void 0 : _data4Layout_config.nodeSpacing) || data4Layout.nodeSpacing || ((_data4Layout_config1 = data4Layout.config) === null || _data4Layout_config1 === void 0 ? void 0 : (_data4Layout_config_flowchart = _data4Layout_config1.flowchart) === null || _data4Layout_config_flowchart === void 0 ? void 0 : _data4Layout_config_flowchart.nodeSpacing),
        ranksep: ((_data4Layout_config2 = data4Layout.config) === null || _data4Layout_config2 === void 0 ? void 0 : _data4Layout_config2.rankSpacing) || data4Layout.rankSpacing || ((_data4Layout_config3 = data4Layout.config) === null || _data4Layout_config3 === void 0 ? void 0 : (_data4Layout_config_flowchart1 = _data4Layout_config3.flowchart) === null || _data4Layout_config_flowchart1 === void 0 ? void 0 : _data4Layout_config_flowchart1.rankSpacing),
        marginx: 8,
        marginy: 8
    }).setDefaultEdgeLabel(function() {
        return {};
    });
    data4Layout.nodes.forEach((node)=>{
        graph.setNode(node.id, {
            ...node
        });
        if (node.parentId) {
            graph.setParent(node.id, node.parentId);
        }
    });
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("Edges:", data4Layout.edges);
    data4Layout.edges.forEach((edge)=>{
        if (edge.start === edge.end) {
            const nodeId = edge.start;
            const specialId1 = nodeId + "---" + nodeId + "---1";
            const specialId2 = nodeId + "---" + nodeId + "---2";
            const node = graph.node(nodeId);
            graph.setNode(specialId1, {
                domId: specialId1,
                id: specialId1,
                parentId: node.parentId,
                labelStyle: "",
                label: "",
                padding: 0,
                shape: "labelRect",
                // shape: 'rect',
                style: "",
                width: 10,
                height: 10
            });
            graph.setParent(specialId1, node.parentId);
            graph.setNode(specialId2, {
                domId: specialId2,
                id: specialId2,
                parentId: node.parentId,
                labelStyle: "",
                padding: 0,
                // shape: 'rect',
                shape: "labelRect",
                label: "",
                style: "",
                width: 10,
                height: 10
            });
            graph.setParent(specialId2, node.parentId);
            const originalEdge = structuredClone(edge);
            const edge1 = structuredClone(edge);
            const edgeMid = structuredClone(edge);
            const edge2 = structuredClone(edge);
            edge1.originalEdge = originalEdge;
            edge1.selfLoop = {
                id: originalEdge.id,
                order: 0
            };
            edgeMid.originalEdge = originalEdge;
            edgeMid.selfLoop = {
                id: originalEdge.id,
                order: 1
            };
            edge2.originalEdge = originalEdge;
            edge2.selfLoop = {
                id: originalEdge.id,
                order: 2
            };
            edge1.label = "";
            edge1.arrowTypeEnd = "none";
            edge1.endLabelLeft = "";
            edge1.endLabelRight = "";
            edge1.startLabelLeft = "";
            edge1.id = nodeId + "-cyclic-special-1";
            edgeMid.startLabelRight = "";
            edgeMid.startLabelLeft = "";
            edgeMid.endLabelLeft = "";
            edgeMid.endLabelRight = "";
            edgeMid.arrowTypeStart = "none";
            edgeMid.arrowTypeEnd = "none";
            edgeMid.id = nodeId + "-cyclic-special-mid";
            edge2.label = "";
            edge2.startLabelRight = "";
            edge2.startLabelLeft = "";
            edge2.arrowTypeStart = "none";
            if (node.isGroup) {
                edge1.fromCluster = nodeId;
                edge2.toCluster = nodeId;
            }
            edge2.id = nodeId + "-cyclic-special-2";
            edge2.arrowTypeStart = "none";
            graph.setEdge(nodeId, specialId1, edge1, nodeId + "-cyclic-special-0");
            graph.setEdge(specialId1, specialId2, edgeMid, nodeId + "-cyclic-special-1");
            graph.setEdge(specialId2, nodeId, edge2, nodeId + "-cyclic-special-2");
        } else {
            graph.setEdge(edge.start, edge.end, {
                ...edge
            }, edge.id);
        }
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$2E4U76K2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["adjustClustersAndEdges"])(graph);
    return {
        graph
    };
}, "prepareLayoutForDagre");
var measureDagreLayout = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(async (data4Layout, param)=>{
    let { element, preparedLayout } = param;
    const prepared = preparedLayout !== null && preparedLayout !== void 0 ? preparedLayout : prepareLayoutForDagre(data4Layout);
    const siteConfig = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$DU6HZSFF$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getConfig2"])();
    const measuredLayout = await measureDagreGraph({
        element,
        graph: prepared.graph,
        diagramType: data4Layout.type,
        id: data4Layout.diagramId,
        parentCluster: void 0,
        siteConfig
    });
    prepared.measuredLayout = measuredLayout;
    return measuredLayout;
}, "measureDagreLayout");
var runDagreLayoutCore = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])((data4Layout, context)=>{
    var _context_preparedLayout;
    const measuredLayout = (_context_preparedLayout = context.preparedLayout) === null || _context_preparedLayout === void 0 ? void 0 : _context_preparedLayout.measuredLayout;
    if (!measuredLayout) {
        throw new Error("runDagreLayoutCore requires measureDagreLayout to run first");
    }
    runDagreGraphLayout(measuredLayout.graph);
    applyDagreLayoutResult(data4Layout, measuredLayout);
    return measuredLayout;
}, "runDagreLayoutCore");
var getDagrePaintNodes = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])((_data4Layout, param)=>{
    let { measure } = param;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$2E4U76K2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sortNodesByHierarchy"])(measure.graph).map((nodeId)=>measure.graph.node(nodeId)).filter(Boolean);
}, "getDagrePaintNodes");
var getDagreEdgeNode = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])((nodeId, _edge, param)=>{
    let { measure } = param;
    return nodeId ? measure.graph.node(nodeId) : void 0;
}, "getDagreEdgeNode");
var render = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$2E4U76K2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createCommonLayoutRenderer"])({
    prepareLayout: prepareLayoutForDagre,
    measureLayout: measureDagreLayout,
    runLayoutCore: runDagreLayoutCore,
    paintOptions: {
        clusterDb: __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$2E4U76K2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clusterDb"],
        getNodes: getDagrePaintNodes,
        getEdgeNode: getDagreEdgeNode,
        skipNode: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])((node, param)=>{
            let { measure } = param;
            return !measure.graph.hasNode(node.id);
        }, "skipNode"),
        isCluster: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])((node, param)=>{
            let { measure } = param;
            var _measure_graph_children;
            return measure.graph.hasNode(node.id) && ((_measure_graph_children = measure.graph.children(node.id)) !== null && _measure_graph_children !== void 0 ? _measure_graph_children : []).length > 0;
        }, "isCluster")
    }
});
;
}),
}]);

//# sourceMappingURL=c3a80_f250ae17._.js.map