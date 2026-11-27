(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push([typeof document === "object" ? document.currentScript : undefined, {

"[project]/frontend/node_modules/mermaid/dist/chunks/mermaid.core/chunk-5VM5RSS4.mjs [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "getIconStyles": ()=>getIconStyles
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/mermaid/dist/chunks/mermaid.core/chunk-Y2CYZVJY.mjs [app-client] (ecmascript)");
;
// src/diagrams/globalStyles.ts
var getIconStyles = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(()=>"\n  /* Font Awesome icon styling - consolidated */\n  .label-icon {\n    display: inline-block;\n    height: 1em;\n    overflow: visible;\n    vertical-align: -0.125em;\n  }\n  \n  .node .label-icon path {\n    fill: currentColor;\n    stroke: revert;\n    stroke-width: revert;\n  }\n", "getIconStyles");
;
}),
"[project]/frontend/node_modules/es-toolkit/dist/compat/predicate/isArray.mjs [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

//#region src/compat/predicate/isArray.ts
/**
* Checks if the given value is an array.
*
* This function tests whether the provided value is an array or not.
* It returns `true` if the value is an array, and `false` otherwise.
*
* This function can also serve as a type predicate in TypeScript, narrowing the type of the argument to an array.
*
* @param value - The value to test if it is an array.
* @returns `true` if the value is an array, `false` otherwise.
*
* @example
* const value1 = [1, 2, 3];
* const value2 = 'abc';
* const value3 = () => {};
*
* console.log(isArray(value1)); // true
* console.log(isArray(value2)); // false
* console.log(isArray(value3)); // false
*/ __turbopack_context__.s({
    "isArray": ()=>isArray
});
function isArray(value) {
    return Array.isArray(value);
}
;
}),
"[project]/frontend/node_modules/es-toolkit/dist/compat/object/clone.mjs [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "clone": ()=>clone
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$predicate$2f$isPrimitive$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/es-toolkit/dist/predicate/isPrimitive.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$getTag$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/es-toolkit/dist/compat/_internal/getTag.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$tags$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/es-toolkit/dist/compat/_internal/tags.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$predicate$2f$isArray$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/es-toolkit/dist/compat/predicate/isArray.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$predicate$2f$isTypedArray$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/es-toolkit/dist/compat/predicate/isTypedArray.mjs [app-client] (ecmascript)");
;
;
;
;
;
//#region src/compat/object/clone.ts
/**
* Creates a shallow clone of the given object.
*
* @template T - The type of the object.
* @param obj - The object to clone.
* @returns A shallow clone of the given object.
*
* @example
* // Clone a primitive object
* const num = 29;
* const clonedNum = clone(num);
* console.log(clonedNum); // 29
* console.log(clonedNum === num); // true
*
* @example
* // Clone an array
* const arr = [1, 2, 3];
* const clonedArr = clone(arr);
* console.log(clonedArr); // [1, 2, 3]
* console.log(clonedArr === arr); // false
*
* @example
* // Clone an object
* const obj = { a: 1, b: 'es-toolkit', c: [1, 2, 3] };
* const clonedObj = clone(obj);
* console.log(clonedObj); // { a: 1, b: 'es-toolkit', c: [1, 2, 3] }
* console.log(clonedObj === obj); // false
*/ function clone(obj) {
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$predicate$2f$isPrimitive$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isPrimitive"])(obj)) return obj;
    const tag = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$getTag$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getTag"])(obj);
    if (!isCloneableObject(obj)) return {};
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$predicate$2f$isArray$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isArray"])(obj)) {
        const result = Array.from(obj);
        if (obj.length > 0 && typeof obj[0] === "string" && Object.hasOwn(obj, "index")) {
            result.index = obj.index;
            result.input = obj.input;
        }
        return result;
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$predicate$2f$isTypedArray$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isTypedArray"])(obj)) {
        const typedArray = obj;
        const Ctor = typedArray.constructor;
        return new Ctor(typedArray.buffer, typedArray.byteOffset, typedArray.length);
    }
    if (tag === "[object ArrayBuffer]") return new ArrayBuffer(obj.byteLength);
    if (tag === "[object DataView]") {
        const dataView = obj;
        const buffer = dataView.buffer;
        const byteOffset = dataView.byteOffset;
        const byteLength = dataView.byteLength;
        const clonedBuffer = new ArrayBuffer(byteLength);
        const srcView = new Uint8Array(buffer, byteOffset, byteLength);
        new Uint8Array(clonedBuffer).set(srcView);
        return new DataView(clonedBuffer);
    }
    if (tag === "[object Boolean]" || tag === "[object Number]" || tag === "[object String]") {
        const Ctor = obj.constructor;
        const clone = new Ctor(obj.valueOf());
        if (tag === "[object String]") cloneStringObjectProperties(clone, obj);
        else copyOwnProperties(clone, obj);
        return clone;
    }
    if (tag === "[object Date]") return new Date(Number(obj));
    if (tag === "[object RegExp]") {
        const regExp = obj;
        const clone = new RegExp(regExp.source, regExp.flags);
        clone.lastIndex = regExp.lastIndex;
        return clone;
    }
    if (tag === "[object Symbol]") return Object(Symbol.prototype.valueOf.call(obj));
    if (tag === "[object Map]") {
        const map = obj;
        const result = /* @__PURE__ */ new Map();
        map.forEach((obj, key)=>{
            result.set(key, obj);
        });
        return result;
    }
    if (tag === "[object Set]") {
        const set = obj;
        const result = /* @__PURE__ */ new Set();
        set.forEach((obj)=>{
            result.add(obj);
        });
        return result;
    }
    if (tag === "[object Arguments]") {
        const args = obj;
        const result = {};
        copyOwnProperties(result, args);
        result.length = args.length;
        result[Symbol.iterator] = args[Symbol.iterator];
        return result;
    }
    const result = {};
    copyPrototype(result, obj);
    copyOwnProperties(result, obj);
    copySymbolProperties(result, obj);
    return result;
}
function isCloneableObject(object) {
    switch((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$getTag$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getTag"])(object)){
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$tags$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["argumentsTag"]:
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$tags$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["arrayTag"]:
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$tags$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["arrayBufferTag"]:
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$tags$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dataViewTag"]:
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$tags$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["booleanTag"]:
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$tags$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dateTag"]:
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$tags$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["float32ArrayTag"]:
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$tags$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["float64ArrayTag"]:
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$tags$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["int8ArrayTag"]:
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$tags$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["int16ArrayTag"]:
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$tags$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["int32ArrayTag"]:
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$tags$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mapTag"]:
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$tags$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["numberTag"]:
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$tags$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["objectTag"]:
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$tags$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["regexpTag"]:
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$tags$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setTag"]:
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$tags$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["stringTag"]:
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$tags$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["symbolTag"]:
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$tags$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["uint8ArrayTag"]:
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$tags$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["uint8ClampedArrayTag"]:
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$tags$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["uint16ArrayTag"]:
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$_internal$2f$tags$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["uint32ArrayTag"]:
            return true;
        default:
            return false;
    }
}
function copyOwnProperties(target, source) {
    for(const key in source)if (Object.hasOwn(source, key)) target[key] = source[key];
}
function copySymbolProperties(target, source) {
    const symbols = Object.getOwnPropertySymbols(source);
    for(let i = 0; i < symbols.length; i++){
        const symbol = symbols[i];
        if (Object.prototype.propertyIsEnumerable.call(source, symbol)) target[symbol] = source[symbol];
    }
}
function cloneStringObjectProperties(target, source) {
    const stringLength = source.valueOf().length;
    for(const key in source)if (Object.hasOwn(source, key) && (Number.isNaN(Number(key)) || Number(key) >= stringLength)) target[key] = source[key];
}
function copyPrototype(target, source) {
    const proto = Object.getPrototypeOf(source);
    if (proto !== null) {
        if (typeof source.constructor === "function") Object.setPrototypeOf(target, proto);
    }
}
;
}),
"[project]/frontend/node_modules/khroma/dist/methods/channel.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

/* IMPORT */ __turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$khroma$2f$dist$2f$utils$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/khroma/dist/utils/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$khroma$2f$dist$2f$color$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/khroma/dist/color/index.js [app-client] (ecmascript)");
;
;
/* MAIN */ const channel = (color, channel)=>{
    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$khroma$2f$dist$2f$utils$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].lang.round(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$khroma$2f$dist$2f$color$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].parse(color)[channel]);
};
const __TURBOPACK__default__export__ = channel;
}),
"[project]/frontend/node_modules/khroma/dist/methods/channel.js [app-client] (ecmascript) <export default as channel>": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "channel": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$khroma$2f$dist$2f$methods$2f$channel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$khroma$2f$dist$2f$methods$2f$channel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/khroma/dist/methods/channel.js [app-client] (ecmascript)");
}),
"[project]/frontend/node_modules/mermaid/dist/chunks/mermaid.core/blockDiagram-I7D4REHJ.mjs [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "diagram": ()=>diagram
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$5VM5RSS4$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/mermaid/dist/chunks/mermaid.core/chunk-5VM5RSS4.mjs [app-client] (ecmascript)");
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
// src/diagrams/block/blockDB.ts
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$object$2f$clone$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/es-toolkit/dist/compat/object/clone.mjs [app-client] (ecmascript)");
// src/diagrams/block/styles.ts
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$khroma$2f$dist$2f$methods$2f$channel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__channel$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/khroma/dist/methods/channel.js [app-client] (ecmascript) <export default as channel>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$khroma$2f$dist$2f$methods$2f$rgba$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__rgba$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/khroma/dist/methods/rgba.js [app-client] (ecmascript) <export default as rgba>");
// src/diagrams/block/blockRenderer.ts
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$d3$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/d3/src/index.js [app-client] (ecmascript) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$d3$2d$selection$2f$src$2f$select$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__select$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/d3-selection/src/select.js [app-client] (ecmascript) <export default as select>");
// src/diagrams/block/renderHelpers.ts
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
// src/diagrams/block/parser/block.jison
var parser = function() {
    var o = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function(k, v, o2, l) {
        for(o2 = o2 || {}, l = k.length; l--; o2[k[l]] = v);
        return o2;
    }, "o"), $V0 = [
        1,
        15
    ], $V1 = [
        1,
        7
    ], $V2 = [
        1,
        13
    ], $V3 = [
        1,
        14
    ], $V4 = [
        1,
        19
    ], $V5 = [
        1,
        16
    ], $V6 = [
        1,
        17
    ], $V7 = [
        1,
        18
    ], $V8 = [
        8,
        30
    ], $V9 = [
        8,
        10,
        21,
        28,
        29,
        30,
        31,
        39,
        43,
        46
    ], $Va = [
        1,
        23
    ], $Vb = [
        1,
        24
    ], $Vc = [
        8,
        10,
        15,
        16,
        21,
        28,
        29,
        30,
        31,
        39,
        43,
        46
    ], $Vd = [
        8,
        10,
        15,
        16,
        21,
        27,
        28,
        29,
        30,
        31,
        39,
        43,
        46
    ], $Ve = [
        1,
        49
    ];
    var parser2 = {
        trace: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function trace() {}, "trace"),
        yy: {},
        symbols_: {
            "error": 2,
            "spaceLines": 3,
            "SPACELINE": 4,
            "NL": 5,
            "separator": 6,
            "SPACE": 7,
            "EOF": 8,
            "start": 9,
            "BLOCK_DIAGRAM_KEY": 10,
            "document": 11,
            "stop": 12,
            "statement": 13,
            "link": 14,
            "LINK": 15,
            "START_LINK": 16,
            "LINK_LABEL": 17,
            "STR": 18,
            "nodeStatement": 19,
            "columnsStatement": 20,
            "SPACE_BLOCK": 21,
            "blockStatement": 22,
            "classDefStatement": 23,
            "cssClassStatement": 24,
            "styleStatement": 25,
            "node": 26,
            "SIZE": 27,
            "COLUMNS": 28,
            "id-block": 29,
            "end": 30,
            "NODE_ID": 31,
            "nodeShapeNLabel": 32,
            "dirList": 33,
            "DIR": 34,
            "NODE_DSTART": 35,
            "NODE_DEND": 36,
            "BLOCK_ARROW_START": 37,
            "BLOCK_ARROW_END": 38,
            "classDef": 39,
            "CLASSDEF_ID": 40,
            "CLASSDEF_STYLEOPTS": 41,
            "DEFAULT": 42,
            "class": 43,
            "CLASSENTITY_IDS": 44,
            "STYLECLASS": 45,
            "style": 46,
            "STYLE_ENTITY_IDS": 47,
            "STYLE_DEFINITION_DATA": 48,
            "$accept": 0,
            "$end": 1
        },
        terminals_: {
            2: "error",
            4: "SPACELINE",
            5: "NL",
            7: "SPACE",
            8: "EOF",
            10: "BLOCK_DIAGRAM_KEY",
            15: "LINK",
            16: "START_LINK",
            17: "LINK_LABEL",
            18: "STR",
            21: "SPACE_BLOCK",
            27: "SIZE",
            28: "COLUMNS",
            29: "id-block",
            30: "end",
            31: "NODE_ID",
            34: "DIR",
            35: "NODE_DSTART",
            36: "NODE_DEND",
            37: "BLOCK_ARROW_START",
            38: "BLOCK_ARROW_END",
            39: "classDef",
            40: "CLASSDEF_ID",
            41: "CLASSDEF_STYLEOPTS",
            42: "DEFAULT",
            43: "class",
            44: "CLASSENTITY_IDS",
            45: "STYLECLASS",
            46: "style",
            47: "STYLE_ENTITY_IDS",
            48: "STYLE_DEFINITION_DATA"
        },
        productions_: [
            0,
            [
                3,
                1
            ],
            [
                3,
                2
            ],
            [
                3,
                2
            ],
            [
                6,
                1
            ],
            [
                6,
                1
            ],
            [
                6,
                1
            ],
            [
                9,
                3
            ],
            [
                12,
                1
            ],
            [
                12,
                1
            ],
            [
                12,
                2
            ],
            [
                12,
                2
            ],
            [
                11,
                1
            ],
            [
                11,
                2
            ],
            [
                14,
                1
            ],
            [
                14,
                4
            ],
            [
                13,
                1
            ],
            [
                13,
                1
            ],
            [
                13,
                1
            ],
            [
                13,
                1
            ],
            [
                13,
                1
            ],
            [
                13,
                1
            ],
            [
                13,
                1
            ],
            [
                19,
                3
            ],
            [
                19,
                2
            ],
            [
                19,
                1
            ],
            [
                20,
                1
            ],
            [
                22,
                4
            ],
            [
                22,
                3
            ],
            [
                26,
                1
            ],
            [
                26,
                2
            ],
            [
                33,
                1
            ],
            [
                33,
                2
            ],
            [
                32,
                3
            ],
            [
                32,
                4
            ],
            [
                23,
                3
            ],
            [
                23,
                3
            ],
            [
                24,
                3
            ],
            [
                25,
                3
            ]
        ],
        performAction: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function anonymous(yytext, yyleng, yylineno, yy, yystate, $$, _$) {
            var $0 = $$.length - 1;
            switch(yystate){
                case 4:
                    yy.getLogger().debug("Rule: separator (NL) ");
                    break;
                case 5:
                    yy.getLogger().debug("Rule: separator (Space) ");
                    break;
                case 6:
                    yy.getLogger().debug("Rule: separator (EOF) ");
                    break;
                case 7:
                    yy.getLogger().debug("Rule: hierarchy: ", $$[$0 - 1]);
                    yy.setHierarchy($$[$0 - 1]);
                    break;
                case 8:
                    yy.getLogger().debug("Stop NL ");
                    break;
                case 9:
                    yy.getLogger().debug("Stop EOF ");
                    break;
                case 10:
                    yy.getLogger().debug("Stop NL2 ");
                    break;
                case 11:
                    yy.getLogger().debug("Stop EOF2 ");
                    break;
                case 12:
                    yy.getLogger().debug("Rule: statement: ", $$[$0]);
                    typeof $$[$0].length === "number" ? this.$ = $$[$0] : this.$ = [
                        $$[$0]
                    ];
                    break;
                case 13:
                    yy.getLogger().debug("Rule: statement #2: ", $$[$0 - 1]);
                    this.$ = [
                        $$[$0 - 1]
                    ].concat($$[$0]);
                    break;
                case 14:
                    yy.getLogger().debug("Rule: link: ", $$[$0], yytext);
                    this.$ = {
                        edgeTypeStr: $$[$0],
                        label: ""
                    };
                    break;
                case 15:
                    yy.getLogger().debug("Rule: LABEL link: ", $$[$0 - 3], $$[$0 - 1], $$[$0]);
                    this.$ = {
                        edgeTypeStr: $$[$0],
                        label: $$[$0 - 1]
                    };
                    break;
                case 18:
                    const num = parseInt($$[$0]);
                    const spaceId = yy.generateId();
                    this.$ = {
                        id: spaceId,
                        type: "space",
                        label: "",
                        width: num,
                        children: []
                    };
                    break;
                case 23:
                    yy.getLogger().debug("Rule: (nodeStatement link node) ", $$[$0 - 2], $$[$0 - 1], $$[$0], " typestr: ", $$[$0 - 1].edgeTypeStr);
                    const edgeData = yy.edgeStrToEdgeData($$[$0 - 1].edgeTypeStr);
                    const startEdgeData = yy.edgeStrToEdgeStartData($$[$0 - 1].edgeTypeStr);
                    const lineThickness = yy.edgeStrToThickness($$[$0 - 1].edgeTypeStr);
                    const linePattern = yy.edgeStrToPattern($$[$0 - 1].edgeTypeStr);
                    this.$ = [
                        {
                            id: $$[$0 - 2].id,
                            label: $$[$0 - 2].label,
                            type: $$[$0 - 2].type,
                            directions: $$[$0 - 2].directions
                        },
                        {
                            id: $$[$0 - 2].id + "-" + $$[$0].id,
                            start: $$[$0 - 2].id,
                            end: $$[$0].id,
                            label: $$[$0 - 1].label,
                            type: "edge",
                            thickness: lineThickness,
                            pattern: linePattern,
                            directions: $$[$0].directions,
                            arrowTypeEnd: edgeData,
                            arrowTypeStart: startEdgeData
                        },
                        {
                            id: $$[$0].id,
                            label: $$[$0].label,
                            type: yy.typeStr2Type($$[$0].typeStr),
                            directions: $$[$0].directions
                        }
                    ];
                    break;
                case 24:
                    yy.getLogger().debug("Rule: nodeStatement (abc88 node size) ", $$[$0 - 1], $$[$0]);
                    this.$ = {
                        id: $$[$0 - 1].id,
                        label: $$[$0 - 1].label,
                        type: yy.typeStr2Type($$[$0 - 1].typeStr),
                        directions: $$[$0 - 1].directions,
                        widthInColumns: parseInt($$[$0], 10)
                    };
                    break;
                case 25:
                    yy.getLogger().debug("Rule: nodeStatement (node) ", $$[$0]);
                    this.$ = {
                        id: $$[$0].id,
                        label: $$[$0].label,
                        type: yy.typeStr2Type($$[$0].typeStr),
                        directions: $$[$0].directions,
                        widthInColumns: 1
                    };
                    break;
                case 26:
                    yy.getLogger().debug("APA123", this ? this : "na");
                    yy.getLogger().debug("COLUMNS: ", $$[$0]);
                    this.$ = {
                        type: "column-setting",
                        columns: $$[$0] === "auto" ? -1 : parseInt($$[$0])
                    };
                    break;
                case 27:
                    yy.getLogger().debug("Rule: id-block statement : ", $$[$0 - 2], $$[$0 - 1]);
                    const id2 = yy.generateId();
                    this.$ = {
                        ...$$[$0 - 2],
                        type: "composite",
                        children: $$[$0 - 1]
                    };
                    break;
                case 28:
                    yy.getLogger().debug("Rule: blockStatement : ", $$[$0 - 2], $$[$0 - 1], $$[$0]);
                    const id = yy.generateId();
                    this.$ = {
                        id,
                        type: "composite",
                        label: "",
                        children: $$[$0 - 1]
                    };
                    break;
                case 29:
                    yy.getLogger().debug("Rule: node (NODE_ID separator): ", $$[$0]);
                    this.$ = {
                        id: $$[$0]
                    };
                    break;
                case 30:
                    yy.getLogger().debug("Rule: node (NODE_ID nodeShapeNLabel separator): ", $$[$0 - 1], $$[$0]);
                    this.$ = {
                        id: $$[$0 - 1],
                        label: $$[$0].label,
                        typeStr: $$[$0].typeStr,
                        directions: $$[$0].directions
                    };
                    break;
                case 31:
                    yy.getLogger().debug("Rule: dirList: ", $$[$0]);
                    this.$ = [
                        $$[$0]
                    ];
                    break;
                case 32:
                    yy.getLogger().debug("Rule: dirList: ", $$[$0 - 1], $$[$0]);
                    this.$ = [
                        $$[$0 - 1]
                    ].concat($$[$0]);
                    break;
                case 33:
                    yy.getLogger().debug("Rule: nodeShapeNLabel: ", $$[$0 - 2], $$[$0 - 1], $$[$0]);
                    this.$ = {
                        typeStr: $$[$0 - 2] + $$[$0],
                        label: $$[$0 - 1]
                    };
                    break;
                case 34:
                    yy.getLogger().debug("Rule: BLOCK_ARROW nodeShapeNLabel: ", $$[$0 - 3], $$[$0 - 2], " #3:", $$[$0 - 1], $$[$0]);
                    this.$ = {
                        typeStr: $$[$0 - 3] + $$[$0],
                        label: $$[$0 - 2],
                        directions: $$[$0 - 1]
                    };
                    break;
                case 35:
                case 36:
                    this.$ = {
                        type: "classDef",
                        id: $$[$0 - 1].trim(),
                        css: $$[$0].trim()
                    };
                    break;
                case 37:
                    this.$ = {
                        type: "applyClass",
                        id: $$[$0 - 1].trim(),
                        styleClass: $$[$0].trim()
                    };
                    break;
                case 38:
                    this.$ = {
                        type: "applyStyles",
                        id: $$[$0 - 1].trim(),
                        stylesStr: $$[$0].trim()
                    };
                    break;
            }
        }, "anonymous"),
        table: [
            {
                9: 1,
                10: [
                    1,
                    2
                ]
            },
            {
                1: [
                    3
                ]
            },
            {
                10: $V0,
                11: 3,
                13: 4,
                19: 5,
                20: 6,
                21: $V1,
                22: 8,
                23: 9,
                24: 10,
                25: 11,
                26: 12,
                28: $V2,
                29: $V3,
                31: $V4,
                39: $V5,
                43: $V6,
                46: $V7
            },
            {
                8: [
                    1,
                    20
                ]
            },
            o($V8, [
                2,
                12
            ], {
                13: 4,
                19: 5,
                20: 6,
                22: 8,
                23: 9,
                24: 10,
                25: 11,
                26: 12,
                11: 21,
                10: $V0,
                21: $V1,
                28: $V2,
                29: $V3,
                31: $V4,
                39: $V5,
                43: $V6,
                46: $V7
            }),
            o($V9, [
                2,
                16
            ], {
                14: 22,
                15: $Va,
                16: $Vb
            }),
            o($V9, [
                2,
                17
            ]),
            o($V9, [
                2,
                18
            ]),
            o($V9, [
                2,
                19
            ]),
            o($V9, [
                2,
                20
            ]),
            o($V9, [
                2,
                21
            ]),
            o($V9, [
                2,
                22
            ]),
            o($Vc, [
                2,
                25
            ], {
                27: [
                    1,
                    25
                ]
            }),
            o($V9, [
                2,
                26
            ]),
            {
                19: 26,
                26: 12,
                31: $V4
            },
            {
                10: $V0,
                11: 27,
                13: 4,
                19: 5,
                20: 6,
                21: $V1,
                22: 8,
                23: 9,
                24: 10,
                25: 11,
                26: 12,
                28: $V2,
                29: $V3,
                31: $V4,
                39: $V5,
                43: $V6,
                46: $V7
            },
            {
                40: [
                    1,
                    28
                ],
                42: [
                    1,
                    29
                ]
            },
            {
                44: [
                    1,
                    30
                ]
            },
            {
                47: [
                    1,
                    31
                ]
            },
            o($Vd, [
                2,
                29
            ], {
                32: 32,
                35: [
                    1,
                    33
                ],
                37: [
                    1,
                    34
                ]
            }),
            {
                1: [
                    2,
                    7
                ]
            },
            o($V8, [
                2,
                13
            ]),
            {
                26: 35,
                31: $V4
            },
            {
                31: [
                    2,
                    14
                ]
            },
            {
                17: [
                    1,
                    36
                ]
            },
            o($Vc, [
                2,
                24
            ]),
            {
                10: $V0,
                11: 37,
                13: 4,
                14: 22,
                15: $Va,
                16: $Vb,
                19: 5,
                20: 6,
                21: $V1,
                22: 8,
                23: 9,
                24: 10,
                25: 11,
                26: 12,
                28: $V2,
                29: $V3,
                31: $V4,
                39: $V5,
                43: $V6,
                46: $V7
            },
            {
                30: [
                    1,
                    38
                ]
            },
            {
                41: [
                    1,
                    39
                ]
            },
            {
                41: [
                    1,
                    40
                ]
            },
            {
                45: [
                    1,
                    41
                ]
            },
            {
                48: [
                    1,
                    42
                ]
            },
            o($Vd, [
                2,
                30
            ]),
            {
                18: [
                    1,
                    43
                ]
            },
            {
                18: [
                    1,
                    44
                ]
            },
            o($Vc, [
                2,
                23
            ]),
            {
                18: [
                    1,
                    45
                ]
            },
            {
                30: [
                    1,
                    46
                ]
            },
            o($V9, [
                2,
                28
            ]),
            o($V9, [
                2,
                35
            ]),
            o($V9, [
                2,
                36
            ]),
            o($V9, [
                2,
                37
            ]),
            o($V9, [
                2,
                38
            ]),
            {
                36: [
                    1,
                    47
                ]
            },
            {
                33: 48,
                34: $Ve
            },
            {
                15: [
                    1,
                    50
                ]
            },
            o($V9, [
                2,
                27
            ]),
            o($Vd, [
                2,
                33
            ]),
            {
                38: [
                    1,
                    51
                ]
            },
            {
                33: 52,
                34: $Ve,
                38: [
                    2,
                    31
                ]
            },
            {
                31: [
                    2,
                    15
                ]
            },
            o($Vd, [
                2,
                34
            ]),
            {
                38: [
                    2,
                    32
                ]
            }
        ],
        defaultActions: {
            20: [
                2,
                7
            ],
            23: [
                2,
                14
            ],
            50: [
                2,
                15
            ],
            52: [
                2,
                32
            ]
        },
        parseError: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function parseError(str, hash) {
            if (hash.recoverable) {
                this.trace(str);
            } else {
                var error = new Error(str);
                error.hash = hash;
                throw error;
            }
        }, "parseError"),
        parse: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function parse(input) {
            var self = this, stack = [
                0
            ], tstack = [], vstack = [
                null
            ], lstack = [], table = this.table, yytext = "", yylineno = 0, yyleng = 0, recovering = 0, TERROR = 2, EOF = 1;
            var args = lstack.slice.call(arguments, 1);
            var lexer2 = Object.create(this.lexer);
            var sharedState = {
                yy: {}
            };
            for(var k in this.yy){
                if (Object.prototype.hasOwnProperty.call(this.yy, k)) {
                    sharedState.yy[k] = this.yy[k];
                }
            }
            lexer2.setInput(input, sharedState.yy);
            sharedState.yy.lexer = lexer2;
            sharedState.yy.parser = this;
            if (typeof lexer2.yylloc == "undefined") {
                lexer2.yylloc = {};
            }
            var yyloc = lexer2.yylloc;
            lstack.push(yyloc);
            var ranges = lexer2.options && lexer2.options.ranges;
            if (typeof sharedState.yy.parseError === "function") {
                this.parseError = sharedState.yy.parseError;
            } else {
                this.parseError = Object.getPrototypeOf(this).parseError;
            }
            function popStack(n) {
                stack.length = stack.length - 2 * n;
                vstack.length = vstack.length - n;
                lstack.length = lstack.length - n;
            }
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(popStack, "popStack");
            function lex() {
                var token;
                token = tstack.pop() || lexer2.lex() || EOF;
                if (typeof token !== "number") {
                    if (token instanceof Array) {
                        tstack = token;
                        token = tstack.pop();
                    }
                    token = self.symbols_[token] || token;
                }
                return token;
            }
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(lex, "lex");
            var symbol, preErrorSymbol, state, action, a, r, yyval = {}, p, len, newState, expected;
            while(true){
                state = stack[stack.length - 1];
                if (this.defaultActions[state]) {
                    action = this.defaultActions[state];
                } else {
                    if (symbol === null || typeof symbol == "undefined") {
                        symbol = lex();
                    }
                    action = table[state] && table[state][symbol];
                }
                if (typeof action === "undefined" || !action.length || !action[0]) {
                    var errStr = "";
                    expected = [];
                    for(p in table[state]){
                        if (this.terminals_[p] && p > TERROR) {
                            expected.push("'" + this.terminals_[p] + "'");
                        }
                    }
                    if (lexer2.showPosition) {
                        errStr = "Parse error on line " + (yylineno + 1) + ":\n" + lexer2.showPosition() + "\nExpecting " + expected.join(", ") + ", got '" + (this.terminals_[symbol] || symbol) + "'";
                    } else {
                        errStr = "Parse error on line " + (yylineno + 1) + ": Unexpected " + (symbol == EOF ? "end of input" : "'" + (this.terminals_[symbol] || symbol) + "'");
                    }
                    this.parseError(errStr, {
                        text: lexer2.match,
                        token: this.terminals_[symbol] || symbol,
                        line: lexer2.yylineno,
                        loc: yyloc,
                        expected
                    });
                }
                if (action[0] instanceof Array && action.length > 1) {
                    throw new Error("Parse Error: multiple actions possible at state: " + state + ", token: " + symbol);
                }
                switch(action[0]){
                    case 1:
                        stack.push(symbol);
                        vstack.push(lexer2.yytext);
                        lstack.push(lexer2.yylloc);
                        stack.push(action[1]);
                        symbol = null;
                        if (!preErrorSymbol) {
                            yyleng = lexer2.yyleng;
                            yytext = lexer2.yytext;
                            yylineno = lexer2.yylineno;
                            yyloc = lexer2.yylloc;
                            if (recovering > 0) {
                                recovering--;
                            }
                        } else {
                            symbol = preErrorSymbol;
                            preErrorSymbol = null;
                        }
                        break;
                    case 2:
                        len = this.productions_[action[1]][1];
                        yyval.$ = vstack[vstack.length - len];
                        yyval._$ = {
                            first_line: lstack[lstack.length - (len || 1)].first_line,
                            last_line: lstack[lstack.length - 1].last_line,
                            first_column: lstack[lstack.length - (len || 1)].first_column,
                            last_column: lstack[lstack.length - 1].last_column
                        };
                        if (ranges) {
                            yyval._$.range = [
                                lstack[lstack.length - (len || 1)].range[0],
                                lstack[lstack.length - 1].range[1]
                            ];
                        }
                        r = this.performAction.apply(yyval, [
                            yytext,
                            yyleng,
                            yylineno,
                            sharedState.yy,
                            action[1],
                            vstack,
                            lstack
                        ].concat(args));
                        if (typeof r !== "undefined") {
                            return r;
                        }
                        if (len) {
                            stack = stack.slice(0, -1 * len * 2);
                            vstack = vstack.slice(0, -1 * len);
                            lstack = lstack.slice(0, -1 * len);
                        }
                        stack.push(this.productions_[action[1]][0]);
                        vstack.push(yyval.$);
                        lstack.push(yyval._$);
                        newState = table[stack[stack.length - 2]][stack[stack.length - 1]];
                        stack.push(newState);
                        break;
                    case 3:
                        return true;
                }
            }
            return true;
        }, "parse")
    };
    var lexer = /* @__PURE__ */ function() {
        var lexer2 = {
            EOF: 1,
            parseError: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function parseError(str, hash) {
                if (this.yy.parser) {
                    this.yy.parser.parseError(str, hash);
                } else {
                    throw new Error(str);
                }
            }, "parseError"),
            // resets the lexer, sets new input
            setInput: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function(input, yy) {
                this.yy = yy || this.yy || {};
                this._input = input;
                this._more = this._backtrack = this.done = false;
                this.yylineno = this.yyleng = 0;
                this.yytext = this.matched = this.match = "";
                this.conditionStack = [
                    "INITIAL"
                ];
                this.yylloc = {
                    first_line: 1,
                    first_column: 0,
                    last_line: 1,
                    last_column: 0
                };
                if (this.options.ranges) {
                    this.yylloc.range = [
                        0,
                        0
                    ];
                }
                this.offset = 0;
                return this;
            }, "setInput"),
            // consumes and returns one char from the input
            input: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function() {
                var ch = this._input[0];
                this.yytext += ch;
                this.yyleng++;
                this.offset++;
                this.match += ch;
                this.matched += ch;
                var lines = ch.match(/(?:\r\n?|\n).*/g);
                if (lines) {
                    this.yylineno++;
                    this.yylloc.last_line++;
                } else {
                    this.yylloc.last_column++;
                }
                if (this.options.ranges) {
                    this.yylloc.range[1]++;
                }
                this._input = this._input.slice(1);
                return ch;
            }, "input"),
            // unshifts one char (or a string) into the input
            unput: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function(ch) {
                var len = ch.length;
                var lines = ch.split(/(?:\r\n?|\n)/g);
                this._input = ch + this._input;
                this.yytext = this.yytext.substr(0, this.yytext.length - len);
                this.offset -= len;
                var oldLines = this.match.split(/(?:\r\n?|\n)/g);
                this.match = this.match.substr(0, this.match.length - 1);
                this.matched = this.matched.substr(0, this.matched.length - 1);
                if (lines.length - 1) {
                    this.yylineno -= lines.length - 1;
                }
                var r = this.yylloc.range;
                this.yylloc = {
                    first_line: this.yylloc.first_line,
                    last_line: this.yylineno + 1,
                    first_column: this.yylloc.first_column,
                    last_column: lines ? (lines.length === oldLines.length ? this.yylloc.first_column : 0) + oldLines[oldLines.length - lines.length].length - lines[0].length : this.yylloc.first_column - len
                };
                if (this.options.ranges) {
                    this.yylloc.range = [
                        r[0],
                        r[0] + this.yyleng - len
                    ];
                }
                this.yyleng = this.yytext.length;
                return this;
            }, "unput"),
            // When called from action, caches matched text and appends it on next action
            more: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function() {
                this._more = true;
                return this;
            }, "more"),
            // When called from action, signals the lexer that this rule fails to match the input, so the next matching rule (regex) should be tested instead.
            reject: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function() {
                if (this.options.backtrack_lexer) {
                    this._backtrack = true;
                } else {
                    return this.parseError("Lexical error on line " + (this.yylineno + 1) + ". You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).\n" + this.showPosition(), {
                        text: "",
                        token: null,
                        line: this.yylineno
                    });
                }
                return this;
            }, "reject"),
            // retain first n characters of the match
            less: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function(n) {
                this.unput(this.match.slice(n));
            }, "less"),
            // displays already matched input, i.e. for error messages
            pastInput: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function() {
                var past = this.matched.substr(0, this.matched.length - this.match.length);
                return (past.length > 20 ? "..." : "") + past.substr(-20).replace(/\n/g, "");
            }, "pastInput"),
            // displays upcoming input, i.e. for error messages
            upcomingInput: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function() {
                var next = this.match;
                if (next.length < 20) {
                    next += this._input.substr(0, 20 - next.length);
                }
                return (next.substr(0, 20) + (next.length > 20 ? "..." : "")).replace(/\n/g, "");
            }, "upcomingInput"),
            // displays the character position where the lexing error occurred, i.e. for error messages
            showPosition: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function() {
                var pre = this.pastInput();
                var c = new Array(pre.length + 1).join("-");
                return pre + this.upcomingInput() + "\n" + c + "^";
            }, "showPosition"),
            // test the lexed token: return FALSE when not a match, otherwise return token
            test_match: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function(match, indexed_rule) {
                var token, lines, backup;
                if (this.options.backtrack_lexer) {
                    backup = {
                        yylineno: this.yylineno,
                        yylloc: {
                            first_line: this.yylloc.first_line,
                            last_line: this.last_line,
                            first_column: this.yylloc.first_column,
                            last_column: this.yylloc.last_column
                        },
                        yytext: this.yytext,
                        match: this.match,
                        matches: this.matches,
                        matched: this.matched,
                        yyleng: this.yyleng,
                        offset: this.offset,
                        _more: this._more,
                        _input: this._input,
                        yy: this.yy,
                        conditionStack: this.conditionStack.slice(0),
                        done: this.done
                    };
                    if (this.options.ranges) {
                        backup.yylloc.range = this.yylloc.range.slice(0);
                    }
                }
                lines = match[0].match(/(?:\r\n?|\n).*/g);
                if (lines) {
                    this.yylineno += lines.length;
                }
                this.yylloc = {
                    first_line: this.yylloc.last_line,
                    last_line: this.yylineno + 1,
                    first_column: this.yylloc.last_column,
                    last_column: lines ? lines[lines.length - 1].length - lines[lines.length - 1].match(/\r?\n?/)[0].length : this.yylloc.last_column + match[0].length
                };
                this.yytext += match[0];
                this.match += match[0];
                this.matches = match;
                this.yyleng = this.yytext.length;
                if (this.options.ranges) {
                    this.yylloc.range = [
                        this.offset,
                        this.offset += this.yyleng
                    ];
                }
                this._more = false;
                this._backtrack = false;
                this._input = this._input.slice(match[0].length);
                this.matched += match[0];
                token = this.performAction.call(this, this.yy, this, indexed_rule, this.conditionStack[this.conditionStack.length - 1]);
                if (this.done && this._input) {
                    this.done = false;
                }
                if (token) {
                    return token;
                } else if (this._backtrack) {
                    for(var k in backup){
                        this[k] = backup[k];
                    }
                    return false;
                }
                return false;
            }, "test_match"),
            // return next match in input
            next: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function() {
                if (this.done) {
                    return this.EOF;
                }
                if (!this._input) {
                    this.done = true;
                }
                var token, match, tempMatch, index;
                if (!this._more) {
                    this.yytext = "";
                    this.match = "";
                }
                var rules = this._currentRules();
                for(var i = 0; i < rules.length; i++){
                    tempMatch = this._input.match(this.rules[rules[i]]);
                    if (tempMatch && (!match || tempMatch[0].length > match[0].length)) {
                        match = tempMatch;
                        index = i;
                        if (this.options.backtrack_lexer) {
                            token = this.test_match(tempMatch, rules[i]);
                            if (token !== false) {
                                return token;
                            } else if (this._backtrack) {
                                match = false;
                                continue;
                            } else {
                                return false;
                            }
                        } else if (!this.options.flex) {
                            break;
                        }
                    }
                }
                if (match) {
                    token = this.test_match(match, rules[index]);
                    if (token !== false) {
                        return token;
                    }
                    return false;
                }
                if (this._input === "") {
                    return this.EOF;
                } else {
                    return this.parseError("Lexical error on line " + (this.yylineno + 1) + ". Unrecognized text.\n" + this.showPosition(), {
                        text: "",
                        token: null,
                        line: this.yylineno
                    });
                }
            }, "next"),
            // return next match that has a token
            lex: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function lex() {
                var r = this.next();
                if (r) {
                    return r;
                } else {
                    return this.lex();
                }
            }, "lex"),
            // activates a new lexer condition state (pushes the new lexer condition state onto the condition stack)
            begin: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function begin(condition) {
                this.conditionStack.push(condition);
            }, "begin"),
            // pop the previously active lexer condition state off the condition stack
            popState: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function popState() {
                var n = this.conditionStack.length - 1;
                if (n > 0) {
                    return this.conditionStack.pop();
                } else {
                    return this.conditionStack[0];
                }
            }, "popState"),
            // produce the lexer rule set which is active for the currently active lexer condition state
            _currentRules: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function _currentRules() {
                if (this.conditionStack.length && this.conditionStack[this.conditionStack.length - 1]) {
                    return this.conditions[this.conditionStack[this.conditionStack.length - 1]].rules;
                } else {
                    return this.conditions["INITIAL"].rules;
                }
            }, "_currentRules"),
            // return the currently active lexer condition state; when an index argument is provided it produces the N-th previous condition state, if available
            topState: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function topState(n) {
                n = this.conditionStack.length - 1 - Math.abs(n || 0);
                if (n >= 0) {
                    return this.conditionStack[n];
                } else {
                    return "INITIAL";
                }
            }, "topState"),
            // alias for begin(condition)
            pushState: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function pushState(condition) {
                this.begin(condition);
            }, "pushState"),
            // return the number of states currently on the stack
            stateStackSize: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function stateStackSize() {
                return this.conditionStack.length;
            }, "stateStackSize"),
            options: {},
            performAction: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function anonymous(yy, yy_, $avoiding_name_collisions, YY_START) {
                var YYSTATE = YY_START;
                switch($avoiding_name_collisions){
                    case 0:
                        yy.getLogger().debug("Found block-beta");
                        return 10;
                        //TURBOPACK unreachable
                        ;
                    case 1:
                        yy.getLogger().debug("Found id-block");
                        return 29;
                        //TURBOPACK unreachable
                        ;
                    case 2:
                        yy.getLogger().debug("Found block");
                        return 10;
                        //TURBOPACK unreachable
                        ;
                    case 3:
                        yy.getLogger().debug(".", yy_.yytext);
                        break;
                    case 4:
                        yy.getLogger().debug("_", yy_.yytext);
                        break;
                    case 5:
                        return 5;
                        //TURBOPACK unreachable
                        ;
                    case 6:
                        yy_.yytext = -1;
                        return 28;
                        //TURBOPACK unreachable
                        ;
                    case 7:
                        yy_.yytext = yy_.yytext.replace(/columns\s+/, "");
                        yy.getLogger().debug("COLUMNS (LEX)", yy_.yytext);
                        return 28;
                        //TURBOPACK unreachable
                        ;
                    case 8:
                        this.pushState("md_string");
                        break;
                    case 9:
                        return "MD_STR";
                        //TURBOPACK unreachable
                        ;
                    case 10:
                        this.popState();
                        break;
                    case 11:
                        this.pushState("string");
                        break;
                    case 12:
                        yy.getLogger().debug("LEX: POPPING STR:", yy_.yytext);
                        this.popState();
                        break;
                    case 13:
                        yy.getLogger().debug("LEX: STR end:", yy_.yytext);
                        return "STR";
                        //TURBOPACK unreachable
                        ;
                    case 14:
                        yy_.yytext = yy_.yytext.replace(/space\:/, "");
                        yy.getLogger().debug("SPACE NUM (LEX)", yy_.yytext);
                        return 21;
                        //TURBOPACK unreachable
                        ;
                    case 15:
                        yy_.yytext = "1";
                        yy.getLogger().debug("COLUMNS (LEX)", yy_.yytext);
                        return 21;
                        //TURBOPACK unreachable
                        ;
                    case 16:
                        return 42;
                        //TURBOPACK unreachable
                        ;
                    case 17:
                        return "LINKSTYLE";
                        //TURBOPACK unreachable
                        ;
                    case 18:
                        return "INTERPOLATE";
                        //TURBOPACK unreachable
                        ;
                    case 19:
                        this.pushState("CLASSDEF");
                        return 39;
                        //TURBOPACK unreachable
                        ;
                    case 20:
                        this.popState();
                        this.pushState("CLASSDEFID");
                        return "DEFAULT_CLASSDEF_ID";
                        //TURBOPACK unreachable
                        ;
                    case 21:
                        this.popState();
                        this.pushState("CLASSDEFID");
                        return 40;
                        //TURBOPACK unreachable
                        ;
                    case 22:
                        this.popState();
                        return 41;
                        //TURBOPACK unreachable
                        ;
                    case 23:
                        this.pushState("CLASS");
                        return 43;
                        //TURBOPACK unreachable
                        ;
                    case 24:
                        this.popState();
                        this.pushState("CLASS_STYLE");
                        return 44;
                        //TURBOPACK unreachable
                        ;
                    case 25:
                        this.popState();
                        return 45;
                        //TURBOPACK unreachable
                        ;
                    case 26:
                        this.pushState("STYLE_STMNT");
                        return 46;
                        //TURBOPACK unreachable
                        ;
                    case 27:
                        this.popState();
                        this.pushState("STYLE_DEFINITION");
                        return 47;
                        //TURBOPACK unreachable
                        ;
                    case 28:
                        this.popState();
                        return 48;
                        //TURBOPACK unreachable
                        ;
                    case 29:
                        this.pushState("acc_title");
                        return "acc_title";
                        //TURBOPACK unreachable
                        ;
                    case 30:
                        this.popState();
                        return "acc_title_value";
                        //TURBOPACK unreachable
                        ;
                    case 31:
                        this.pushState("acc_descr");
                        return "acc_descr";
                        //TURBOPACK unreachable
                        ;
                    case 32:
                        this.popState();
                        return "acc_descr_value";
                        //TURBOPACK unreachable
                        ;
                    case 33:
                        this.pushState("acc_descr_multiline");
                        break;
                    case 34:
                        this.popState();
                        break;
                    case 35:
                        return "acc_descr_multiline_value";
                        //TURBOPACK unreachable
                        ;
                    case 36:
                        return 30;
                        //TURBOPACK unreachable
                        ;
                    case 37:
                        this.popState();
                        yy.getLogger().debug("Lex: ((");
                        return "NODE_DEND";
                        //TURBOPACK unreachable
                        ;
                    case 38:
                        this.popState();
                        yy.getLogger().debug("Lex: ((");
                        return "NODE_DEND";
                        //TURBOPACK unreachable
                        ;
                    case 39:
                        this.popState();
                        yy.getLogger().debug("Lex: ))");
                        return "NODE_DEND";
                        //TURBOPACK unreachable
                        ;
                    case 40:
                        this.popState();
                        yy.getLogger().debug("Lex: ((");
                        return "NODE_DEND";
                        //TURBOPACK unreachable
                        ;
                    case 41:
                        this.popState();
                        yy.getLogger().debug("Lex: ((");
                        return "NODE_DEND";
                        //TURBOPACK unreachable
                        ;
                    case 42:
                        this.popState();
                        yy.getLogger().debug("Lex: (-");
                        return "NODE_DEND";
                        //TURBOPACK unreachable
                        ;
                    case 43:
                        this.popState();
                        yy.getLogger().debug("Lex: -)");
                        return "NODE_DEND";
                        //TURBOPACK unreachable
                        ;
                    case 44:
                        this.popState();
                        yy.getLogger().debug("Lex: ((");
                        return "NODE_DEND";
                        //TURBOPACK unreachable
                        ;
                    case 45:
                        this.popState();
                        yy.getLogger().debug("Lex: ]]");
                        return "NODE_DEND";
                        //TURBOPACK unreachable
                        ;
                    case 46:
                        this.popState();
                        yy.getLogger().debug("Lex: (");
                        return "NODE_DEND";
                        //TURBOPACK unreachable
                        ;
                    case 47:
                        this.popState();
                        yy.getLogger().debug("Lex: ])");
                        return "NODE_DEND";
                        //TURBOPACK unreachable
                        ;
                    case 48:
                        this.popState();
                        yy.getLogger().debug("Lex: /]");
                        return "NODE_DEND";
                        //TURBOPACK unreachable
                        ;
                    case 49:
                        this.popState();
                        yy.getLogger().debug("Lex: /]");
                        return "NODE_DEND";
                        //TURBOPACK unreachable
                        ;
                    case 50:
                        this.popState();
                        yy.getLogger().debug("Lex: )]");
                        return "NODE_DEND";
                        //TURBOPACK unreachable
                        ;
                    case 51:
                        this.popState();
                        yy.getLogger().debug("Lex: )");
                        return "NODE_DEND";
                        //TURBOPACK unreachable
                        ;
                    case 52:
                        this.popState();
                        yy.getLogger().debug("Lex: ]>");
                        return "NODE_DEND";
                        //TURBOPACK unreachable
                        ;
                    case 53:
                        this.popState();
                        yy.getLogger().debug("Lex: ]");
                        return "NODE_DEND";
                        //TURBOPACK unreachable
                        ;
                    case 54:
                        yy.getLogger().debug("Lexa: -)");
                        this.pushState("NODE");
                        return 35;
                        //TURBOPACK unreachable
                        ;
                    case 55:
                        yy.getLogger().debug("Lexa: (-");
                        this.pushState("NODE");
                        return 35;
                        //TURBOPACK unreachable
                        ;
                    case 56:
                        yy.getLogger().debug("Lexa: ))");
                        this.pushState("NODE");
                        return 35;
                        //TURBOPACK unreachable
                        ;
                    case 57:
                        yy.getLogger().debug("Lexa: )");
                        this.pushState("NODE");
                        return 35;
                        //TURBOPACK unreachable
                        ;
                    case 58:
                        yy.getLogger().debug("Lex: (((");
                        this.pushState("NODE");
                        return 35;
                        //TURBOPACK unreachable
                        ;
                    case 59:
                        yy.getLogger().debug("Lexa: )");
                        this.pushState("NODE");
                        return 35;
                        //TURBOPACK unreachable
                        ;
                    case 60:
                        yy.getLogger().debug("Lexa: )");
                        this.pushState("NODE");
                        return 35;
                        //TURBOPACK unreachable
                        ;
                    case 61:
                        yy.getLogger().debug("Lexa: )");
                        this.pushState("NODE");
                        return 35;
                        //TURBOPACK unreachable
                        ;
                    case 62:
                        yy.getLogger().debug("Lexc: >");
                        this.pushState("NODE");
                        return 35;
                        //TURBOPACK unreachable
                        ;
                    case 63:
                        yy.getLogger().debug("Lexa: ([");
                        this.pushState("NODE");
                        return 35;
                        //TURBOPACK unreachable
                        ;
                    case 64:
                        yy.getLogger().debug("Lexa: )");
                        this.pushState("NODE");
                        return 35;
                        //TURBOPACK unreachable
                        ;
                    case 65:
                        this.pushState("NODE");
                        return 35;
                        //TURBOPACK unreachable
                        ;
                    case 66:
                        this.pushState("NODE");
                        return 35;
                        //TURBOPACK unreachable
                        ;
                    case 67:
                        this.pushState("NODE");
                        return 35;
                        //TURBOPACK unreachable
                        ;
                    case 68:
                        this.pushState("NODE");
                        return 35;
                        //TURBOPACK unreachable
                        ;
                    case 69:
                        this.pushState("NODE");
                        return 35;
                        //TURBOPACK unreachable
                        ;
                    case 70:
                        this.pushState("NODE");
                        return 35;
                        //TURBOPACK unreachable
                        ;
                    case 71:
                        this.pushState("NODE");
                        return 35;
                        //TURBOPACK unreachable
                        ;
                    case 72:
                        yy.getLogger().debug("Lexa: [");
                        this.pushState("NODE");
                        return 35;
                        //TURBOPACK unreachable
                        ;
                    case 73:
                        this.pushState("BLOCK_ARROW");
                        yy.getLogger().debug("LEX ARR START");
                        return 37;
                        //TURBOPACK unreachable
                        ;
                    case 74:
                        yy.getLogger().debug("Lex: NODE_ID", yy_.yytext);
                        return 31;
                        //TURBOPACK unreachable
                        ;
                    case 75:
                        yy.getLogger().debug("Lex: EOF", yy_.yytext);
                        return 8;
                        //TURBOPACK unreachable
                        ;
                    case 76:
                        this.pushState("md_string");
                        break;
                    case 77:
                        this.pushState("md_string");
                        break;
                    case 78:
                        return "NODE_DESCR";
                        //TURBOPACK unreachable
                        ;
                    case 79:
                        this.popState();
                        break;
                    case 80:
                        yy.getLogger().debug("Lex: Starting string");
                        this.pushState("string");
                        break;
                    case 81:
                        yy.getLogger().debug("LEX ARR: Starting string");
                        this.pushState("string");
                        break;
                    case 82:
                        yy.getLogger().debug("LEX: NODE_DESCR:", yy_.yytext);
                        return "NODE_DESCR";
                        //TURBOPACK unreachable
                        ;
                    case 83:
                        yy.getLogger().debug("LEX POPPING");
                        this.popState();
                        break;
                    case 84:
                        yy.getLogger().debug("Lex: =>BAE");
                        this.pushState("ARROW_DIR");
                        break;
                    case 85:
                        yy_.yytext = yy_.yytext.replace(/^,\s*/, "");
                        yy.getLogger().debug("Lex (right): dir:", yy_.yytext);
                        return "DIR";
                        //TURBOPACK unreachable
                        ;
                    case 86:
                        yy_.yytext = yy_.yytext.replace(/^,\s*/, "");
                        yy.getLogger().debug("Lex (left):", yy_.yytext);
                        return "DIR";
                        //TURBOPACK unreachable
                        ;
                    case 87:
                        yy_.yytext = yy_.yytext.replace(/^,\s*/, "");
                        yy.getLogger().debug("Lex (x):", yy_.yytext);
                        return "DIR";
                        //TURBOPACK unreachable
                        ;
                    case 88:
                        yy_.yytext = yy_.yytext.replace(/^,\s*/, "");
                        yy.getLogger().debug("Lex (y):", yy_.yytext);
                        return "DIR";
                        //TURBOPACK unreachable
                        ;
                    case 89:
                        yy_.yytext = yy_.yytext.replace(/^,\s*/, "");
                        yy.getLogger().debug("Lex (up):", yy_.yytext);
                        return "DIR";
                        //TURBOPACK unreachable
                        ;
                    case 90:
                        yy_.yytext = yy_.yytext.replace(/^,\s*/, "");
                        yy.getLogger().debug("Lex (down):", yy_.yytext);
                        return "DIR";
                        //TURBOPACK unreachable
                        ;
                    case 91:
                        yy_.yytext = "]>";
                        yy.getLogger().debug("Lex (ARROW_DIR end):", yy_.yytext);
                        this.popState();
                        this.popState();
                        return "BLOCK_ARROW_END";
                        //TURBOPACK unreachable
                        ;
                    case 92:
                        yy.getLogger().debug("Lex: LINK", "#" + yy_.yytext + "#");
                        return 15;
                        //TURBOPACK unreachable
                        ;
                    case 93:
                        yy.getLogger().debug("Lex: LINK", yy_.yytext);
                        return 15;
                        //TURBOPACK unreachable
                        ;
                    case 94:
                        yy.getLogger().debug("Lex: LINK", yy_.yytext);
                        return 15;
                        //TURBOPACK unreachable
                        ;
                    case 95:
                        yy.getLogger().debug("Lex: LINK", yy_.yytext);
                        return 15;
                        //TURBOPACK unreachable
                        ;
                    case 96:
                        yy.getLogger().debug("Lex: START_LINK", yy_.yytext);
                        this.pushState("LLABEL");
                        return 16;
                        //TURBOPACK unreachable
                        ;
                    case 97:
                        yy.getLogger().debug("Lex: START_LINK", yy_.yytext);
                        this.pushState("LLABEL");
                        return 16;
                        //TURBOPACK unreachable
                        ;
                    case 98:
                        yy.getLogger().debug("Lex: START_LINK", yy_.yytext);
                        this.pushState("LLABEL");
                        return 16;
                        //TURBOPACK unreachable
                        ;
                    case 99:
                        this.pushState("md_string");
                        break;
                    case 100:
                        yy.getLogger().debug("Lex: Starting string");
                        this.pushState("string");
                        return "LINK_LABEL";
                        //TURBOPACK unreachable
                        ;
                    case 101:
                        this.popState();
                        yy.getLogger().debug("Lex: LINK", "#" + yy_.yytext + "#");
                        return 15;
                        //TURBOPACK unreachable
                        ;
                    case 102:
                        this.popState();
                        yy.getLogger().debug("Lex: LINK", yy_.yytext);
                        return 15;
                        //TURBOPACK unreachable
                        ;
                    case 103:
                        this.popState();
                        yy.getLogger().debug("Lex: LINK", yy_.yytext);
                        return 15;
                        //TURBOPACK unreachable
                        ;
                    case 104:
                        yy.getLogger().debug("Lex: COLON", yy_.yytext);
                        yy_.yytext = yy_.yytext.slice(1);
                        return 27;
                        //TURBOPACK unreachable
                        ;
                }
            }, "anonymous"),
            rules: [
                /^(?:block-beta\b)/,
                /^(?:block:)/,
                /^(?:block\b)/,
                /^(?:[\s]+)/,
                /^(?:[\n]+)/,
                /^(?:((\u000D\u000A)|(\u000A)))/,
                /^(?:columns\s+auto\b)/,
                /^(?:columns\s+[\d]+)/,
                /^(?:["][`])/,
                /^(?:[^`"]+)/,
                /^(?:[`]["])/,
                /^(?:["])/,
                /^(?:["])/,
                /^(?:[^"]*)/,
                /^(?:space[:]\d+)/,
                /^(?:space\b)/,
                /^(?:default\b)/,
                /^(?:linkStyle\b)/,
                /^(?:interpolate\b)/,
                /^(?:classDef\s+)/,
                /^(?:DEFAULT\s+)/,
                /^(?:\w+\s+)/,
                /^(?:[^\n]*)/,
                /^(?:class\s+)/,
                /^(?:(\w+)+((,\s*\w+)*))/,
                /^(?:[^\n]*)/,
                /^(?:style\s+)/,
                /^(?:(\w+)+((,\s*\w+)*))/,
                /^(?:[^\n]*)/,
                /^(?:accTitle\s*:\s*)/,
                /^(?:(?!\n||)*[^\n]*)/,
                /^(?:accDescr\s*:\s*)/,
                /^(?:(?!\n||)*[^\n]*)/,
                /^(?:accDescr\s*\{\s*)/,
                /^(?:[\}])/,
                /^(?:[^\}]*)/,
                /^(?:end\b\s*)/,
                /^(?:\(\(\()/,
                /^(?:\)\)\))/,
                /^(?:[\)]\))/,
                /^(?:\}\})/,
                /^(?:\})/,
                /^(?:\(-)/,
                /^(?:-\))/,
                /^(?:\(\()/,
                /^(?:\]\])/,
                /^(?:\()/,
                /^(?:\]\))/,
                /^(?:\\\])/,
                /^(?:\/\])/,
                /^(?:\)\])/,
                /^(?:[\)])/,
                /^(?:\]>)/,
                /^(?:[\]])/,
                /^(?:-\))/,
                /^(?:\(-)/,
                /^(?:\)\))/,
                /^(?:\))/,
                /^(?:\(\(\()/,
                /^(?:\(\()/,
                /^(?:\{\{)/,
                /^(?:\{)/,
                /^(?:>)/,
                /^(?:\(\[)/,
                /^(?:\()/,
                /^(?:\[\[)/,
                /^(?:\[\|)/,
                /^(?:\[\()/,
                /^(?:\)\)\))/,
                /^(?:\[\\)/,
                /^(?:\[\/)/,
                /^(?:\[\\)/,
                /^(?:\[)/,
                /^(?:<\[)/,
                /^(?:[^\(\[\n\-\)\{\}\s\<\>:=]+)/,
                /^(?:$)/,
                /^(?:["][`])/,
                /^(?:["][`])/,
                /^(?:[^`"]+)/,
                /^(?:[`]["])/,
                /^(?:["])/,
                /^(?:["])/,
                /^(?:[^"]+)/,
                /^(?:["])/,
                /^(?:\]>\s*\()/,
                /^(?:,?\s*right\s*)/,
                /^(?:,?\s*left\s*)/,
                /^(?:,?\s*x\s*)/,
                /^(?:,?\s*y\s*)/,
                /^(?:,?\s*up\s*)/,
                /^(?:,?\s*down\s*)/,
                /^(?:\)\s*)/,
                /^(?:\s*[xo<]?--+[-xo>]\s*)/,
                /^(?:\s*[xo<]?==+[=xo>]\s*)/,
                /^(?:\s*[xo<]?-?\.+-[xo>]?\s*)/,
                /^(?:\s*~~[\~]+\s*)/,
                /^(?:\s*[xo<]?--\s*)/,
                /^(?:\s*[xo<]?==\s*)/,
                /^(?:\s*[xo<]?-\.\s*)/,
                /^(?:["][`])/,
                /^(?:["])/,
                /^(?:\s*[xo<]?--+[-xo>]\s*)/,
                /^(?:\s*[xo<]?==+[=xo>]\s*)/,
                /^(?:\s*[xo<]?-?\.+-[xo>]?\s*)/,
                /^(?::\d+)/
            ],
            conditions: {
                "STYLE_DEFINITION": {
                    "rules": [
                        28
                    ],
                    "inclusive": false
                },
                "STYLE_STMNT": {
                    "rules": [
                        27
                    ],
                    "inclusive": false
                },
                "CLASSDEFID": {
                    "rules": [
                        22
                    ],
                    "inclusive": false
                },
                "CLASSDEF": {
                    "rules": [
                        20,
                        21
                    ],
                    "inclusive": false
                },
                "CLASS_STYLE": {
                    "rules": [
                        25
                    ],
                    "inclusive": false
                },
                "CLASS": {
                    "rules": [
                        24
                    ],
                    "inclusive": false
                },
                "LLABEL": {
                    "rules": [
                        99,
                        100,
                        101,
                        102,
                        103
                    ],
                    "inclusive": false
                },
                "ARROW_DIR": {
                    "rules": [
                        85,
                        86,
                        87,
                        88,
                        89,
                        90,
                        91
                    ],
                    "inclusive": false
                },
                "BLOCK_ARROW": {
                    "rules": [
                        76,
                        81,
                        84
                    ],
                    "inclusive": false
                },
                "NODE": {
                    "rules": [
                        37,
                        38,
                        39,
                        40,
                        41,
                        42,
                        43,
                        44,
                        45,
                        46,
                        47,
                        48,
                        49,
                        50,
                        51,
                        52,
                        53,
                        77,
                        80
                    ],
                    "inclusive": false
                },
                "md_string": {
                    "rules": [
                        9,
                        10,
                        78,
                        79
                    ],
                    "inclusive": false
                },
                "space": {
                    "rules": [],
                    "inclusive": false
                },
                "string": {
                    "rules": [
                        12,
                        13,
                        82,
                        83
                    ],
                    "inclusive": false
                },
                "acc_descr_multiline": {
                    "rules": [
                        34,
                        35
                    ],
                    "inclusive": false
                },
                "acc_descr": {
                    "rules": [
                        32
                    ],
                    "inclusive": false
                },
                "acc_title": {
                    "rules": [
                        30
                    ],
                    "inclusive": false
                },
                "INITIAL": {
                    "rules": [
                        0,
                        1,
                        2,
                        3,
                        4,
                        5,
                        6,
                        7,
                        8,
                        11,
                        14,
                        15,
                        16,
                        17,
                        18,
                        19,
                        23,
                        26,
                        29,
                        31,
                        33,
                        36,
                        54,
                        55,
                        56,
                        57,
                        58,
                        59,
                        60,
                        61,
                        62,
                        63,
                        64,
                        65,
                        66,
                        67,
                        68,
                        69,
                        70,
                        71,
                        72,
                        73,
                        74,
                        75,
                        92,
                        93,
                        94,
                        95,
                        96,
                        97,
                        98,
                        104
                    ],
                    "inclusive": true
                }
            }
        };
        return lexer2;
    }();
    parser2.lexer = lexer;
    function Parser() {
        this.yy = {};
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(Parser, "Parser");
    Parser.prototype = parser2;
    parser2.Parser = Parser;
    return new Parser();
}();
parser.parser = parser;
var block_default = parser;
;
var blockDatabase = /* @__PURE__ */ new Map();
var edgeList = [];
var edgeCount = /* @__PURE__ */ new Map();
var COLOR_KEYWORD = "color";
var FILL_KEYWORD = "fill";
var BG_FILL = "bgFill";
var STYLECLASS_SEP = ",";
var classes = /* @__PURE__ */ new Map();
var diagramId = "";
var sanitizeText = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])((txt)=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$DU6HZSFF$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["common_default"].sanitizeText(txt, (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$DU6HZSFF$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getConfig2"])()), "sanitizeText");
var addStyleClass = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function(id) {
    let styleAttributes = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "";
    let foundClass = classes.get(id);
    if (!foundClass) {
        foundClass = {
            id,
            styles: [],
            textStyles: []
        };
        classes.set(id, foundClass);
    }
    if (styleAttributes !== void 0 && styleAttributes !== null) {
        styleAttributes.split(STYLECLASS_SEP).forEach((attrib)=>{
            const fixedAttrib = attrib.replace(/([^;]*);/, "$1").trim();
            if (RegExp(COLOR_KEYWORD).exec(attrib)) {
                const newStyle1 = fixedAttrib.replace(FILL_KEYWORD, BG_FILL);
                const newStyle2 = newStyle1.replace(COLOR_KEYWORD, FILL_KEYWORD);
                foundClass.textStyles.push(newStyle2);
            }
            foundClass.styles.push(fixedAttrib);
        });
    }
}, "addStyleClass");
var addStyle2Node = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function(id) {
    let styles = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "";
    const foundBlock = blockDatabase.get(id);
    if (styles !== void 0 && styles !== null) {
        foundBlock.styles = styles.split(STYLECLASS_SEP);
    }
}, "addStyle2Node");
var setCssClass = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function(itemIds, cssClassName) {
    itemIds.split(",").forEach(function(id) {
        let foundBlock = blockDatabase.get(id);
        if (foundBlock === void 0) {
            const trimmedId = id.trim();
            foundBlock = {
                id: trimmedId,
                type: "na",
                children: []
            };
            blockDatabase.set(trimmedId, foundBlock);
        }
        if (!foundBlock.classes) {
            foundBlock.classes = [];
        }
        foundBlock.classes.push(cssClassName);
    });
}, "setCssClass");
var populateBlockDatabase = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])((_blockList, parent)=>{
    const blockList = _blockList.flat();
    const children = [];
    const columnSettingBlock = blockList.find((b)=>(b === null || b === void 0 ? void 0 : b.type) === "column-setting");
    var _columnSettingBlock_columns;
    const column = (_columnSettingBlock_columns = columnSettingBlock === null || columnSettingBlock === void 0 ? void 0 : columnSettingBlock.columns) !== null && _columnSettingBlock_columns !== void 0 ? _columnSettingBlock_columns : -1;
    for (const block of blockList){
        if (typeof column === "number" && column > 0 && block.type !== "column-setting" && typeof block.widthInColumns === "number" && block.widthInColumns > column) {
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].warn("Block ".concat(block.id, " width ").concat(block.widthInColumns, " exceeds configured column width ").concat(column));
        }
        if (block.label) {
            block.label = sanitizeText(block.label);
        }
        if (block.type === "classDef") {
            addStyleClass(block.id, block.css);
            continue;
        }
        if (block.type === "applyClass") {
            var _block_styleClass;
            setCssClass(block.id, (_block_styleClass = block === null || block === void 0 ? void 0 : block.styleClass) !== null && _block_styleClass !== void 0 ? _block_styleClass : "");
            continue;
        }
        if (block.type === "applyStyles") {
            if (block === null || block === void 0 ? void 0 : block.stylesStr) {
                addStyle2Node(block.id, block === null || block === void 0 ? void 0 : block.stylesStr);
            }
            continue;
        }
        if (block.type === "column-setting") {
            var _block_columns;
            parent.columns = (_block_columns = block.columns) !== null && _block_columns !== void 0 ? _block_columns : -1;
        } else if (block.type === "edge") {
            var _edgeCount_get;
            const count = ((_edgeCount_get = edgeCount.get(block.id)) !== null && _edgeCount_get !== void 0 ? _edgeCount_get : 0) + 1;
            edgeCount.set(block.id, count);
            block.id = count + "-" + block.id;
            edgeList.push(block);
        } else {
            if (!block.label) {
                if (block.type === "composite") {
                    block.label = "";
                } else {
                    block.label = block.id;
                }
            }
            const existingBlock = blockDatabase.get(block.id);
            if (existingBlock === void 0) {
                blockDatabase.set(block.id, block);
            } else {
                if (block.type !== "na") {
                    existingBlock.type = block.type;
                }
                if (block.label !== block.id) {
                    existingBlock.label = block.label;
                }
            }
            if (block.children) {
                populateBlockDatabase(block.children, block);
            }
            if (block.type === "space") {
                var _block_width;
                const w = (_block_width = block.width) !== null && _block_width !== void 0 ? _block_width : 1;
                for(let j = 0; j < w; j++){
                    const newBlock = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$es$2d$toolkit$2f$dist$2f$compat$2f$object$2f$clone$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clone"])(block);
                    newBlock.id = newBlock.id + "-" + j;
                    blockDatabase.set(newBlock.id, newBlock);
                    children.push(newBlock);
                }
            } else if (existingBlock === void 0) {
                children.push(block);
            }
        }
    }
    parent.children = children;
}, "populateBlockDatabase");
var blocks = [];
var rootBlock = {
    id: "root",
    type: "composite",
    children: [],
    columns: -1
};
var clear2 = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(()=>{
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("Clear called");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$DU6HZSFF$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clear"])();
    rootBlock = {
        id: "root",
        type: "composite",
        children: [],
        columns: -1
    };
    blockDatabase = /* @__PURE__ */ new Map([
        [
            "root",
            rootBlock
        ]
    ]);
    blocks = [];
    classes = /* @__PURE__ */ new Map();
    edgeList = [];
    edgeCount = /* @__PURE__ */ new Map();
    diagramId = "";
}, "clear");
function typeStr2Type(typeStr) {
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("typeStr2Type", typeStr);
    switch(typeStr){
        case "[]":
            return "square";
        case "()":
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("we have a round");
            return "round";
        case "(())":
            return "circle";
        case ">]":
            return "rect_left_inv_arrow";
        case "{}":
            return "diamond";
        case "{{}}":
            return "hexagon";
        case "([])":
            return "stadium";
        case "[[]]":
            return "subroutine";
        case "[()]":
            return "cylinder";
        case "((()))":
            return "doublecircle";
        case "[//]":
            return "lean_right";
        case "[\\\\]":
            return "lean_left";
        case "[/\\]":
            return "trapezoid";
        case "[\\/]":
            return "inv_trapezoid";
        case "<[]>":
            return "block_arrow";
        default:
            return "na";
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(typeStr2Type, "typeStr2Type");
function edgeTypeStr2Type(typeStr) {
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("typeStr2Type", typeStr);
    switch(typeStr){
        case "==":
            return "thick";
        default:
            return "normal";
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(edgeTypeStr2Type, "edgeTypeStr2Type");
function edgeStrToEdgeData(typeStr) {
    const lastChar = typeStr.trim().slice(-1);
    switch(lastChar){
        case "x":
            return "arrow_cross";
        case "o":
            return "arrow_circle";
        case ">":
            return "arrow_point";
        default:
            return "";
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(edgeStrToEdgeData, "edgeStrToEdgeData");
function edgeStrToEdgeStartData(typeStr) {
    const firstChar = typeStr.trim().charAt(0);
    switch(firstChar){
        case "x":
            return "arrow_cross";
        case "o":
            return "arrow_circle";
        case "<":
            return "arrow_point";
        default:
            return "arrow_open";
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(edgeStrToEdgeStartData, "edgeStrToEdgeStartData");
function edgeStrToThickness(typeStr) {
    return typeStr.includes("==") ? "thick" : "normal";
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(edgeStrToThickness, "edgeStrToThickness");
function edgeStrToPattern(typeStr) {
    if (typeStr.includes(".-")) {
        return "dotted";
    }
    return "solid";
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(edgeStrToPattern, "edgeStrToPattern");
var cnt = 0;
var generateId = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(()=>{
    cnt++;
    return "id-" + Math.random().toString(36).substr(2, 12) + "-" + cnt;
}, "generateId");
var setHierarchy = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])((block)=>{
    rootBlock.children = block;
    populateBlockDatabase(block, rootBlock);
    blocks = rootBlock.children;
}, "setHierarchy");
var getColumns = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])((blockId)=>{
    const block = blockDatabase.get(blockId);
    if (!block) {
        return -1;
    }
    if (block.columns) {
        return block.columns;
    }
    if (!block.children) {
        return -1;
    }
    return block.children.length;
}, "getColumns");
var getBlocksFlat = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(()=>{
    return [
        ...blockDatabase.values()
    ];
}, "getBlocksFlat");
var getBlocks = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(()=>{
    return blocks || [];
}, "getBlocks");
var getEdges = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(()=>{
    return edgeList;
}, "getEdges");
var getBlock = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])((id)=>{
    return blockDatabase.get(id);
}, "getBlock");
var setBlock = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])((block)=>{
    blockDatabase.set(block.id, block);
}, "setBlock");
var setDiagramId = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])((id)=>{
    diagramId = id;
}, "setDiagramId");
var getDiagramId = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(()=>diagramId, "getDiagramId");
var getLogger = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"], "getLogger");
var getClasses = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function() {
    return classes;
}, "getClasses");
var db = {
    getConfig: /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$DU6HZSFF$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getConfig"])().block, "getConfig"),
    typeStr2Type,
    edgeTypeStr2Type,
    edgeStrToEdgeData,
    edgeStrToEdgeStartData,
    edgeStrToThickness,
    edgeStrToPattern,
    getLogger,
    getBlocksFlat,
    getBlocks,
    getEdges,
    setHierarchy,
    getBlock,
    setBlock,
    getColumns,
    getClasses,
    clear: clear2,
    generateId,
    setDiagramId,
    getDiagramId
};
var blockDB_default = db;
;
var fade = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])((color, opacity)=>{
    const channel2 = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$khroma$2f$dist$2f$methods$2f$channel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__channel$3e$__["channel"];
    const r = channel2(color, "r");
    const g = channel2(color, "g");
    const b = channel2(color, "b");
    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$khroma$2f$dist$2f$methods$2f$rgba$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__rgba$3e$__["rgba"](r, g, b, opacity);
}, "fade");
var getStyles = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])((options)=>".label {\n    font-family: ".concat(options.fontFamily, ";\n    color: ").concat(options.nodeTextColor || options.textColor, ";\n  }\n  .cluster-label text {\n    fill: ").concat(options.titleColor, ";\n  }\n  .cluster-label span {\n    color: ").concat(options.titleColor, ";\n  }\n\n\n\n  .label text,span {\n    fill: ").concat(options.nodeTextColor || options.textColor, ";\n    color: ").concat(options.nodeTextColor || options.textColor, ";\n  }\n\n  .node rect,\n  .node circle,\n  .node ellipse,\n  .node polygon,\n  .node path {\n    fill: ").concat(options.mainBkg, ";\n    stroke: ").concat(options.nodeBorder, ";\n    stroke-width: 1px;\n  }\n  .flowchart-label text {\n    text-anchor: middle;\n  }\n  // .flowchart-label .text-outer-tspan {\n  //   text-anchor: middle;\n  // }\n  // .flowchart-label .text-inner-tspan {\n  //   text-anchor: start;\n  // }\n\n  .node .label {\n    text-align: center;\n  }\n  .node.clickable {\n    cursor: pointer;\n  }\n\n  .arrowheadPath {\n    fill: ").concat(options.arrowheadColor, ";\n  }\n\n  .edgePaths .path {\n    stroke: ").concat(options.lineColor, ";\n    stroke-width: 2.0px;\n  }\n\n  .flowchart-link {\n    stroke: ").concat(options.lineColor, ";\n    fill: none;\n  }\n\n  .edgeLabel {\n    background-color: ").concat(options.edgeLabelBackground, ";\n    /*\n     * This is for backward compatibility with existing code that didn't\n     * add a `<p>` around edge labels.\n     *\n     * TODO: We should probably remove this in a future release.\n     */\n    p {\n      margin: 0;\n      padding: 0;\n      display: inline;\n    }\n    rect {\n      opacity: 0.5;\n      background-color: ").concat(options.edgeLabelBackground, ";\n      fill: ").concat(options.edgeLabelBackground, ";\n    }\n    text-align: center;\n  }\n\n  /* For html labels only */\n  .labelBkg {\n    background-color: ").concat(options.edgeLabelBackground, ";\n  }\n\n  .node .cluster {\n    // fill: ").concat(fade(options.mainBkg, 0.5), ";\n    fill: ").concat(fade(options.clusterBkg, 0.5), ";\n    stroke: ").concat(fade(options.clusterBorder, 0.2), ";\n    box-shadow: rgba(50, 50, 93, 0.25) 0px 13px 27px -5px, rgba(0, 0, 0, 0.3) 0px 8px 16px -8px;\n    stroke-width: 1px;\n  }\n\n  .cluster text {\n    fill: ").concat(options.titleColor, ";\n  }\n\n  .cluster span {\n    color: ").concat(options.titleColor, ";\n  }\n  /* .cluster div {\n    color: ").concat(options.titleColor, ";\n  } */\n\n  div.mermaidTooltip {\n    position: absolute;\n    text-align: center;\n    max-width: 200px;\n    padding: 2px;\n    font-family: ").concat(options.fontFamily, ";\n    font-size: 12px;\n    background: ").concat(options.tertiaryColor, ";\n    border: 1px solid ").concat(options.border2, ";\n    border-radius: 2px;\n    pointer-events: none;\n    z-index: 100;\n  }\n\n  .flowchartTitleText {\n    text-anchor: middle;\n    font-size: 18px;\n    fill: ").concat(options.textColor, ";\n  }\n  ").concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$5VM5RSS4$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getIconStyles"])(), "\n"), "getStyles");
var styles_default = getStyles;
;
// src/diagrams/block/layout.ts
function calculateBlockPosition(columns, position) {
    if (columns === 0 || !Number.isInteger(columns)) {
        throw new Error("Columns must be an integer !== 0.");
    }
    if (position < 0 || !Number.isInteger(position)) {
        throw new Error("Position must be a non-negative integer." + position);
    }
    if (columns < 0) {
        return {
            px: position,
            py: 0
        };
    }
    if (columns === 1) {
        return {
            px: 0,
            py: position
        };
    }
    const px = position % columns;
    const py = Math.floor(position / columns);
    return {
        px,
        py
    };
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(calculateBlockPosition, "calculateBlockPosition");
var getMaxChildSize = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])((block)=>{
    let maxWidth = 0;
    let maxHeight = 0;
    for (const child of block.children){
        var _child_size;
        const { width, height, x, y } = (_child_size = child.size) !== null && _child_size !== void 0 ? _child_size : {
            width: 0,
            height: 0,
            x: 0,
            y: 0
        };
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("getMaxChildSize abc95 child:", child.id, "width:", width, "height:", height, "x:", x, "y:", y, child.type);
        if (child.type === "space") {
            continue;
        }
        var _child_widthInColumns;
        const normalizedWidth = width / ((_child_widthInColumns = child.widthInColumns) !== null && _child_widthInColumns !== void 0 ? _child_widthInColumns : 1);
        if (normalizedWidth > maxWidth) {
            maxWidth = normalizedWidth;
        }
        if (height > maxHeight) {
            maxHeight = height;
        }
    }
    return {
        width: maxWidth,
        height: maxHeight
    };
}, "getMaxChildSize");
function setBlockSizes(block, db2) {
    let siblingWidth = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0, siblingHeight = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0, padding = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : 8;
    var _block_size, _block_size1, _block_children, _block_size2, _block_size3, _block_size4, _block_size5;
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("setBlockSizes abc95 (start)", block.id, block === null || block === void 0 ? void 0 : (_block_size = block.size) === null || _block_size === void 0 ? void 0 : _block_size.x, "block width =", block === null || block === void 0 ? void 0 : block.size, "siblingWidth", siblingWidth);
    if (!(block === null || block === void 0 ? void 0 : (_block_size1 = block.size) === null || _block_size1 === void 0 ? void 0 : _block_size1.width)) {
        block.size = {
            width: siblingWidth,
            height: siblingHeight,
            x: 0,
            y: 0
        };
    }
    let maxWidth = 0;
    let maxHeight = 0;
    if (((_block_children = block.children) === null || _block_children === void 0 ? void 0 : _block_children.length) > 0) {
        var _block_size6, _block_size7;
        for (const child of block.children){
            setBlockSizes(child, db2, 0, 0, padding);
        }
        const childSize = getMaxChildSize(block);
        maxWidth = childSize.width;
        maxHeight = childSize.height;
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("setBlockSizes abc95 maxWidth of", block.id, ":s children is ", maxWidth, maxHeight);
        for (const child of block.children){
            if (child.size) {
                __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("abc95 Setting size of children of ".concat(block.id, " id=").concat(child.id, " ").concat(maxWidth, " ").concat(maxHeight, " ").concat(JSON.stringify(child.size)));
                var _child_widthInColumns, _child_widthInColumns1;
                child.size.width = maxWidth * ((_child_widthInColumns = child.widthInColumns) !== null && _child_widthInColumns !== void 0 ? _child_widthInColumns : 1) + padding * (((_child_widthInColumns1 = child.widthInColumns) !== null && _child_widthInColumns1 !== void 0 ? _child_widthInColumns1 : 1) - 1);
                child.size.height = maxHeight;
                child.size.x = 0;
                child.size.y = 0;
                __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("abc95 updating size of ".concat(block.id, " children child:").concat(child.id, " maxWidth:").concat(maxWidth, " maxHeight:").concat(maxHeight));
            }
        }
        for (const child of block.children){
            setBlockSizes(child, db2, maxWidth, maxHeight, padding);
        }
        var _block_columns;
        const columns = (_block_columns = block.columns) !== null && _block_columns !== void 0 ? _block_columns : -1;
        let numItems = 0;
        for (const child of block.children){
            var _child_widthInColumns2;
            numItems += (_child_widthInColumns2 = child.widthInColumns) !== null && _child_widthInColumns2 !== void 0 ? _child_widthInColumns2 : 1;
        }
        let xSize = block.children.length;
        if (columns > 0 && columns < numItems) {
            xSize = columns;
        }
        const ySize = Math.ceil(numItems / xSize);
        let width = xSize * (maxWidth + padding) + padding;
        let height = ySize * (maxHeight + padding) + padding;
        if (width < siblingWidth) {
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("Detected to small sibling: abc95 ".concat(block.id, " siblingWidth ").concat(siblingWidth, " siblingHeight ").concat(siblingHeight, " width ").concat(width));
            width = siblingWidth;
            height = siblingHeight;
            const childWidth = (siblingWidth - xSize * padding - padding) / xSize;
            const childHeight = (siblingHeight - ySize * padding - padding) / ySize;
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("Size indata abc88", block.id, "childWidth", childWidth, "maxWidth", maxWidth);
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("Size indata abc88", block.id, "childHeight", childHeight, "maxHeight", maxHeight);
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("Size indata abc88 xSize", xSize, "padding", padding);
            for (const child of block.children){
                if (child.size) {
                    child.size.width = childWidth;
                    child.size.height = childHeight;
                    child.size.x = 0;
                    child.size.y = 0;
                }
            }
        }
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("abc95 (finale calc) ".concat(block.id, " xSize ").concat(xSize, " ySize ").concat(ySize, " columns ").concat(columns).concat(block.children.length, " width=").concat(Math.max(width, ((_block_size6 = block.size) === null || _block_size6 === void 0 ? void 0 : _block_size6.width) || 0)));
        if (width < ((block === null || block === void 0 ? void 0 : (_block_size7 = block.size) === null || _block_size7 === void 0 ? void 0 : _block_size7.width) || 0)) {
            var _block_size8;
            width = (block === null || block === void 0 ? void 0 : (_block_size8 = block.size) === null || _block_size8 === void 0 ? void 0 : _block_size8.width) || 0;
            const num = columns > 0 ? Math.min(block.children.length, columns) : block.children.length;
            if (num > 0) {
                var _block_size9;
                const childWidth = (width - num * padding - padding) / num;
                __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("abc95 (growing to fit) width", block.id, width, (_block_size9 = block.size) === null || _block_size9 === void 0 ? void 0 : _block_size9.width, childWidth);
                for (const child of block.children){
                    if (child.size) {
                        child.size.width = childWidth;
                    }
                }
            }
        }
        block.size = {
            width,
            height,
            x: 0,
            y: 0
        };
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("setBlockSizes abc94 (done)", block.id, block === null || block === void 0 ? void 0 : (_block_size2 = block.size) === null || _block_size2 === void 0 ? void 0 : _block_size2.x, block === null || block === void 0 ? void 0 : (_block_size3 = block.size) === null || _block_size3 === void 0 ? void 0 : _block_size3.width, block === null || block === void 0 ? void 0 : (_block_size4 = block.size) === null || _block_size4 === void 0 ? void 0 : _block_size4.y, block === null || block === void 0 ? void 0 : (_block_size5 = block.size) === null || _block_size5 === void 0 ? void 0 : _block_size5.height);
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(setBlockSizes, "setBlockSizes");
function layoutBlocks(block, db2) {
    let padding = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 8;
    var _block_size, _block_size1, _block_size2, _block_size3, _block_size4, _block_size5;
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("abc85 layout blocks (=>layoutBlocks) ".concat(block.id, " x: ").concat(block === null || block === void 0 ? void 0 : (_block_size = block.size) === null || _block_size === void 0 ? void 0 : _block_size.x, " y: ").concat(block === null || block === void 0 ? void 0 : (_block_size1 = block.size) === null || _block_size1 === void 0 ? void 0 : _block_size1.y, " width: ").concat(block === null || block === void 0 ? void 0 : (_block_size2 = block.size) === null || _block_size2 === void 0 ? void 0 : _block_size2.width));
    var _block_columns;
    const columns = (_block_columns = block.columns) !== null && _block_columns !== void 0 ? _block_columns : -1;
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("layoutBlocks columns abc95", block.id, "=>", columns, block);
    if (block.children && // find max width of children
    block.children.length > 0) {
        var _block_children__size, _block_children_, _block_size6, _block_size7, _block_size8, _block_size9;
        var _block_children__size_width;
        const width = (_block_children__size_width = block === null || block === void 0 ? void 0 : (_block_children_ = block.children[0]) === null || _block_children_ === void 0 ? void 0 : (_block_children__size = _block_children_.size) === null || _block_children__size === void 0 ? void 0 : _block_children__size.width) !== null && _block_children__size_width !== void 0 ? _block_children__size_width : 0;
        const widthOfChildren = block.children.length * width + (block.children.length - 1) * padding;
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("widthOfChildren 88", widthOfChildren, "posX");
        const rowHeights = /* @__PURE__ */ new Map();
        {
            let colPos = 0;
            for (const child of block.children){
                if (!child.size) {
                    continue;
                }
                const { py } = calculateBlockPosition(columns, colPos);
                var _rowHeights_get;
                const currentMax = (_rowHeights_get = rowHeights.get(py)) !== null && _rowHeights_get !== void 0 ? _rowHeights_get : 0;
                if (child.size.height > currentMax) {
                    rowHeights.set(py, child.size.height);
                }
                var _child_widthInColumns;
                let filled = (_child_widthInColumns = child === null || child === void 0 ? void 0 : child.widthInColumns) !== null && _child_widthInColumns !== void 0 ? _child_widthInColumns : 1;
                if (columns > 0) {
                    filled = Math.min(filled, columns - colPos % columns);
                }
                colPos += filled;
            }
        }
        const rowYOffsets = /* @__PURE__ */ new Map();
        {
            let offset = 0;
            const rows = [
                ...rowHeights.keys()
            ].sort((a, b)=>a - b);
            for (const row of rows){
                rowYOffsets.set(row, offset);
                var _rowHeights_get1;
                offset += ((_rowHeights_get1 = rowHeights.get(row)) !== null && _rowHeights_get1 !== void 0 ? _rowHeights_get1 : 0) + padding;
            }
        }
        let columnPos = 0;
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("abc91 block?.size?.x", block.id, block === null || block === void 0 ? void 0 : (_block_size6 = block.size) === null || _block_size6 === void 0 ? void 0 : _block_size6.x);
        let startingPosX = (block === null || block === void 0 ? void 0 : (_block_size7 = block.size) === null || _block_size7 === void 0 ? void 0 : _block_size7.x) ? (block === null || block === void 0 ? void 0 : (_block_size8 = block.size) === null || _block_size8 === void 0 ? void 0 : _block_size8.x) + (-(block === null || block === void 0 ? void 0 : (_block_size9 = block.size) === null || _block_size9 === void 0 ? void 0 : _block_size9.width) / 2 || 0) : -padding;
        let rowPos = 0;
        for (const child of block.children){
            var _parent_size, _parent_size1;
            const parent = block;
            if (!child.size) {
                continue;
            }
            const { width: width2, height } = child.size;
            const { px, py } = calculateBlockPosition(columns, columnPos);
            if (py != rowPos) {
                var _block_size10, _block_size11, _block_size12;
                rowPos = py;
                startingPosX = (block === null || block === void 0 ? void 0 : (_block_size10 = block.size) === null || _block_size10 === void 0 ? void 0 : _block_size10.x) ? (block === null || block === void 0 ? void 0 : (_block_size11 = block.size) === null || _block_size11 === void 0 ? void 0 : _block_size11.x) + (-(block === null || block === void 0 ? void 0 : (_block_size12 = block.size) === null || _block_size12 === void 0 ? void 0 : _block_size12.width) / 2 || 0) : -padding;
                __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("New row in layout for block", block.id, " and child ", child.id, rowPos);
            }
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("abc89 layout blocks (child) id: ".concat(child.id, " Pos: ").concat(columnPos, " (px, py) ").concat(px, ",").concat(py, " (").concat(parent === null || parent === void 0 ? void 0 : (_parent_size = parent.size) === null || _parent_size === void 0 ? void 0 : _parent_size.x, ",").concat(parent === null || parent === void 0 ? void 0 : (_parent_size1 = parent.size) === null || _parent_size1 === void 0 ? void 0 : _parent_size1.y, ") parent: ").concat(parent.id, " width: ").concat(width2).concat(padding));
            if (parent.size) {
                const halfWidth = width2 / 2;
                child.size.x = startingPosX + padding + halfWidth;
                var _child_widthInColumns1;
                __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("abc91 layout blocks (calc) px, pyid:".concat(child.id, " startingPos=X").concat(startingPosX, " new startingPosX").concat(child.size.x, " ").concat(halfWidth, " padding=").concat(padding, " width=").concat(width2, " halfWidth=").concat(halfWidth, " => x:").concat(child.size.x, " y:").concat(child.size.y, " ").concat(child.widthInColumns, " (width * (child?.w || 1)) / 2 ").concat(width2 * ((_child_widthInColumns1 = child === null || child === void 0 ? void 0 : child.widthInColumns) !== null && _child_widthInColumns1 !== void 0 ? _child_widthInColumns1 : 1) / 2));
                startingPosX = child.size.x + halfWidth;
                var _rowYOffsets_get;
                const rowYOffset = (_rowYOffsets_get = rowYOffsets.get(py)) !== null && _rowYOffsets_get !== void 0 ? _rowYOffsets_get : 0;
                var _rowHeights_get2;
                const rowHeight = (_rowHeights_get2 = rowHeights.get(py)) !== null && _rowHeights_get2 !== void 0 ? _rowHeights_get2 : height;
                child.size.y = parent.size.y - parent.size.height / 2 + rowYOffset + rowHeight / 2 + padding;
                var _child_widthInColumns2;
                __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("abc88 layout blocks (calc) px, pyid:".concat(child.id, "startingPosX").concat(startingPosX).concat(padding).concat(halfWidth, "=>x:").concat(child.size.x, "y:").concat(child.size.y).concat(child.widthInColumns, "(width * (child?.w || 1)) / 2").concat(width2 * ((_child_widthInColumns2 = child === null || child === void 0 ? void 0 : child.widthInColumns) !== null && _child_widthInColumns2 !== void 0 ? _child_widthInColumns2 : 1) / 2));
            }
            if (child.children) {
                layoutBlocks(child, db2, padding);
            }
            var _child_widthInColumns3;
            let columnsFilled = (_child_widthInColumns3 = child === null || child === void 0 ? void 0 : child.widthInColumns) !== null && _child_widthInColumns3 !== void 0 ? _child_widthInColumns3 : 1;
            if (columns > 0) {
                columnsFilled = Math.min(columnsFilled, columns - columnPos % columns);
            }
            columnPos += columnsFilled;
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("abc88 columnsPos", child, columnPos);
        }
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("layout blocks (<==layoutBlocks) ".concat(block.id, " x: ").concat(block === null || block === void 0 ? void 0 : (_block_size3 = block.size) === null || _block_size3 === void 0 ? void 0 : _block_size3.x, " y: ").concat(block === null || block === void 0 ? void 0 : (_block_size4 = block.size) === null || _block_size4 === void 0 ? void 0 : _block_size4.y, " width: ").concat(block === null || block === void 0 ? void 0 : (_block_size5 = block.size) === null || _block_size5 === void 0 ? void 0 : _block_size5.width));
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(layoutBlocks, "layoutBlocks");
function findBounds(block) {
    let { minX, minY, maxX, maxY } = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {
        minX: 0,
        minY: 0,
        maxX: 0,
        maxY: 0
    };
    if (block.size && block.id !== "root") {
        const { x, y, width, height } = block.size;
        if (x - width / 2 < minX) {
            minX = x - width / 2;
        }
        if (y - height / 2 < minY) {
            minY = y - height / 2;
        }
        if (x + width / 2 > maxX) {
            maxX = x + width / 2;
        }
        if (y + height / 2 > maxY) {
            maxY = y + height / 2;
        }
    }
    if (block.children) {
        for (const child of block.children){
            ({ minX, minY, maxX, maxY } = findBounds(child, {
                minX,
                minY,
                maxX,
                maxY
            }));
        }
    }
    return {
        minX,
        minY,
        maxX,
        maxY
    };
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(findBounds, "findBounds");
function layout(db2) {
    var _getConfig2_block, _getConfig2;
    const root = db2.getBlock("root");
    if (!root) {
        return;
    }
    var _getConfig2_block_padding;
    const padding = (_getConfig2_block_padding = (_getConfig2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$DU6HZSFF$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getConfig2"])()) === null || _getConfig2 === void 0 ? void 0 : (_getConfig2_block = _getConfig2.block) === null || _getConfig2_block === void 0 ? void 0 : _getConfig2_block.padding) !== null && _getConfig2_block_padding !== void 0 ? _getConfig2_block_padding : 8;
    setBlockSizes(root, db2, 0, 0, padding);
    layoutBlocks(root, db2, padding);
    __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("getBlocks", JSON.stringify(root, null, 2));
    const { minX, minY, maxX, maxY } = findBounds(root);
    const height = maxY - minY;
    const width = maxX - minX;
    return {
        x: minX,
        y: minY,
        width,
        height
    };
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(layout, "layout");
;
function getNodeFromBlock(block, db2) {
    let positioned = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
    var _vertex_classes, _getConfig_block, _getConfig;
    const vertex = block;
    let classStr = "default";
    if (((vertex === null || vertex === void 0 ? void 0 : (_vertex_classes = vertex.classes) === null || _vertex_classes === void 0 ? void 0 : _vertex_classes.length) || 0) > 0) {
        var _vertex_classes1;
        classStr = ((_vertex_classes1 = vertex === null || vertex === void 0 ? void 0 : vertex.classes) !== null && _vertex_classes1 !== void 0 ? _vertex_classes1 : []).join(" ");
    }
    classStr = classStr + " flowchart-label";
    var _vertex_classes2;
    const cssCompiledStyles = ((_vertex_classes2 = vertex === null || vertex === void 0 ? void 0 : vertex.classes) !== null && _vertex_classes2 !== void 0 ? _vertex_classes2 : []).flatMap((className)=>{
        var _db2_getClasses_get;
        var _db2_getClasses_get_styles;
        return (_db2_getClasses_get_styles = (_db2_getClasses_get = db2.getClasses().get(className)) === null || _db2_getClasses_get === void 0 ? void 0 : _db2_getClasses_get.styles) !== null && _db2_getClasses_get_styles !== void 0 ? _db2_getClasses_get_styles : [];
    });
    let radius = 0;
    let shape = "rect";
    let padding;
    switch(vertex.type){
        case "round":
            radius = 5;
            shape = "rect";
            break;
        case "composite":
            radius = 0;
            shape = "composite";
            padding = 0;
            break;
        case "square":
            shape = "rect";
            break;
        case "diamond":
            shape = "question";
            break;
        case "hexagon":
            shape = "hexagon";
            break;
        case "block_arrow":
            shape = "block_arrow";
            break;
        case "odd":
            shape = "rect_left_inv_arrow";
            break;
        case "lean_right":
            shape = "lean_right";
            break;
        case "lean_left":
            shape = "lean_left";
            break;
        case "trapezoid":
            shape = "trapezoid";
            break;
        case "inv_trapezoid":
            shape = "inv_trapezoid";
            break;
        case "rect_left_inv_arrow":
            shape = "rect_left_inv_arrow";
            break;
        case "circle":
            shape = "circle";
            break;
        case "ellipse":
            shape = "ellipse";
            break;
        case "stadium":
            shape = "stadium";
            break;
        case "subroutine":
            shape = "subroutine";
            break;
        case "cylinder":
            shape = "cylinder";
            break;
        case "group":
            shape = "rect";
            break;
        case "doublecircle":
            shape = "doublecircle";
            break;
        default:
            shape = "rect";
    }
    var _vertex_styles;
    const styles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$75Z2AOVW$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getStylesFromArray"])((_vertex_styles = vertex === null || vertex === void 0 ? void 0 : vertex.styles) !== null && _vertex_styles !== void 0 ? _vertex_styles : []);
    const vertexText = vertex.label;
    var _vertex_size;
    const bounds = (_vertex_size = vertex.size) !== null && _vertex_size !== void 0 ? _vertex_size : {
        width: 0,
        height: 0,
        x: 0,
        y: 0
    };
    const dbDiagramId = db2.getDiagramId();
    var _vertex_styles1, _ref, _vertex_widthInColumns;
    const node = {
        labelStyle: styles.labelStyle,
        shape,
        label: vertexText,
        labelText: vertexText,
        rx: radius,
        ry: radius,
        class: classStr,
        cssClasses: classStr,
        cssStyles: (_vertex_styles1 = vertex === null || vertex === void 0 ? void 0 : vertex.styles) !== null && _vertex_styles1 !== void 0 ? _vertex_styles1 : [],
        cssCompiledStyles,
        style: styles.style,
        id: vertex.id,
        domId: dbDiagramId ? "".concat(dbDiagramId, "-").concat(vertex.id) : vertex.id,
        isGroup: false,
        directions: vertex.directions,
        width: bounds.width || void 0,
        height: bounds.height || void 0,
        wrappingWidth: bounds.width || Number.POSITIVE_INFINITY,
        x: bounds.x,
        y: bounds.y,
        positioned,
        intersect: void 0,
        padding: (_ref = padding !== null && padding !== void 0 ? padding : (_getConfig = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$DU6HZSFF$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getConfig"])()) === null || _getConfig === void 0 ? void 0 : (_getConfig_block = _getConfig.block) === null || _getConfig_block === void 0 ? void 0 : _getConfig_block.padding) !== null && _ref !== void 0 ? _ref : 0,
        widthInColumns: (_vertex_widthInColumns = vertex.widthInColumns) !== null && _vertex_widthInColumns !== void 0 ? _vertex_widthInColumns : 1
    };
    return node;
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(getNodeFromBlock, "getNodeFromBlock");
async function calculateBlockSize(elem, block, db2) {
    var _nodeEl_node;
    const node = getNodeFromBlock(block, db2, false);
    if (block.type === "group") {
        return;
    }
    const config = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$DU6HZSFF$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getConfig"])();
    const nodeEl = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$GVQU2GXP$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["insertNode"])(elem, node, {
        config
    });
    var _nodeEl_node_getBBox;
    const boundingBox = (_nodeEl_node_getBBox = (_nodeEl_node = nodeEl.node()) === null || _nodeEl_node === void 0 ? void 0 : _nodeEl_node.getBBox()) !== null && _nodeEl_node_getBBox !== void 0 ? _nodeEl_node_getBBox : {
        width: 0,
        height: 0
    };
    const obj = db2.getBlock(node.id);
    obj.size = {
        width: boundingBox.width,
        height: boundingBox.height,
        x: 0,
        y: 0,
        node: nodeEl
    };
    db2.setBlock(obj);
    nodeEl.remove();
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(calculateBlockSize, "calculateBlockSize");
async function insertBlockPositioned(elem, block, db2) {
    const node = getNodeFromBlock(block, db2, true);
    const obj = db2.getBlock(node.id);
    if (obj.type !== "space") {
        const config = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$DU6HZSFF$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getConfig"])();
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$GVQU2GXP$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["insertNode"])(elem, node, {
            config
        });
        block.intersect = node === null || node === void 0 ? void 0 : node.intersect;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$GVQU2GXP$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["positionNode"])(node);
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(insertBlockPositioned, "insertBlockPositioned");
async function performOperations(elem, blocks2, db2, operation) {
    for (const block of blocks2){
        await operation(elem, block, db2);
        if (block.children) {
            await performOperations(elem, block.children, db2, operation);
        }
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(performOperations, "performOperations");
async function calculateBlockSizes(elem, blocks2, db2) {
    await performOperations(elem, blocks2, db2, calculateBlockSize);
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(calculateBlockSizes, "calculateBlockSizes");
async function insertBlocks(elem, blocks2, db2) {
    await performOperations(elem, blocks2, db2, insertBlockPositioned);
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(insertBlocks, "insertBlocks");
async function insertEdges(elem, edges, blocks2, db2, id) {
    const g = new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$dagre$2d$d3$2d$es$2f$src$2f$graphlib$2f$graph$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Graph"]({
        multigraph: true,
        compound: true
    });
    g.setGraph({
        rankdir: "TB",
        nodesep: 10,
        ranksep: 10,
        marginx: 8,
        marginy: 8
    });
    for (const block of blocks2){
        if (block.size) {
            g.setNode(block.id, {
                width: block.size.width,
                height: block.size.height,
                intersect: block.intersect
            });
        }
    }
    for (const edge of edges){
        if (edge.start && edge.end) {
            const startBlock = db2.getBlock(edge.start);
            const endBlock = db2.getBlock(edge.end);
            if ((startBlock === null || startBlock === void 0 ? void 0 : startBlock.size) && (endBlock === null || endBlock === void 0 ? void 0 : endBlock.size)) {
                const start = startBlock.size;
                const end = endBlock.size;
                const points = [
                    {
                        x: start.x,
                        y: start.y
                    },
                    {
                        x: start.x + (end.x - start.x) / 2,
                        y: start.y + (end.y - start.y) / 2
                    },
                    {
                        x: end.x,
                        y: end.y
                    }
                ];
                const prefixedEdgeId = id ? "".concat(id, "-").concat(edge.id) : edge.id;
                const thicknessClass = edge.thickness === "thick" ? "edge-thickness-thick" : "edge-thickness-normal";
                const patternClass = edge.pattern === "dotted" ? "edge-pattern-dotted" : "edge-pattern-solid";
                const dynamicClasses = "".concat(thicknessClass, " ").concat(patternClass, " flowchart-link LS-a1 LE-b1");
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$OSK3NFVY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["insertEdge"])(elem, {
                    ...edge,
                    id: prefixedEdgeId,
                    arrowTypeEnd: edge.arrowTypeEnd,
                    arrowTypeStart: edge.arrowTypeStart,
                    points,
                    classes: dynamicClasses
                }, {}, "block", g.node(edge.start), g.node(edge.end), id);
                if (edge.label) {
                    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$OSK3NFVY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["insertEdgeLabel"])(elem, {
                        ...edge,
                        label: edge.label,
                        labelStyle: "stroke: #333; stroke-width: 1.5px;fill:none;",
                        arrowTypeEnd: edge.arrowTypeEnd,
                        arrowTypeStart: edge.arrowTypeStart,
                        points,
                        classes: dynamicClasses
                    });
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$OSK3NFVY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["positionEdgeLabel"])({
                        ...edge,
                        x: points[1].x,
                        y: points[1].y
                    }, {
                        originalPath: points
                    });
                }
            }
        }
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(insertEdges, "insertEdges");
// src/diagrams/block/blockRenderer.ts
var getClasses2 = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(function(text, diagObj) {
    return diagObj.db.getClasses();
}, "getClasses");
var draw = /* @__PURE__ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$Y2CYZVJY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["__name"])(async function(text, id, _version, diagObj) {
    var _nodes_node;
    const { securityLevel, block: conf } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$DU6HZSFF$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getConfig"])();
    const db2 = diagObj.db;
    db2.setDiagramId(id);
    let sandboxElement;
    if (securityLevel === "sandbox") {
        sandboxElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$d3$2d$selection$2f$src$2f$select$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__select$3e$__["select"])("#i" + id);
    }
    const root = securityLevel === "sandbox" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$d3$2d$selection$2f$src$2f$select$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__select$3e$__["select"])(sandboxElement.nodes()[0].contentDocument.body) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$d3$2d$selection$2f$src$2f$select$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__select$3e$__["select"])("body");
    const svg = securityLevel === "sandbox" ? root.select('[id="'.concat(id, '"]')) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$d3$2d$selection$2f$src$2f$select$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__select$3e$__["select"])('[id="'.concat(id, '"]'));
    const markers = [
        "point",
        "circle",
        "cross"
    ];
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$OSK3NFVY$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["markers_default"])(svg, markers, diagObj.type, id);
    const bl = db2.getBlocks();
    const blArr = db2.getBlocksFlat();
    const edges = db2.getEdges();
    const nodes = svg.insert("g").attr("class", "block");
    await calculateBlockSizes(nodes, bl, db2);
    const bounds = layout(db2);
    await insertBlocks(nodes, bl, db2);
    await insertEdges(nodes, edges, blArr, db2, id);
    const renderedBounds = (_nodes_node = nodes.node()) === null || _nodes_node === void 0 ? void 0 : _nodes_node.getBBox();
    const bounds2 = renderedBounds && Number.isFinite(renderedBounds.width) && Number.isFinite(renderedBounds.height) ? renderedBounds : bounds;
    if (bounds2) {
        const magicFactor = Math.max(1, Math.round(0.125 * (bounds2.width / bounds2.height)));
        const height = bounds2.height + magicFactor + 10;
        const width = bounds2.width + 10;
        const { useMaxWidth } = conf;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$DU6HZSFF$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["configureSvgSize"])(svg, height, width, !!useMaxWidth);
        __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$chunks$2f$mermaid$2e$core$2f$chunk$2d$X3CZISLH$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["log"].debug("Here Bounds", bounds, bounds2);
        svg.attr("viewBox", "".concat(bounds2.x - 5, " ").concat(bounds2.y - 5, " ").concat(bounds2.width + 10, " ").concat(bounds2.height + 10));
    }
}, "draw");
var blockRenderer_default = {
    draw,
    getClasses: getClasses2
};
// src/diagrams/block/blockDiagram.ts
var diagram = {
    parser: block_default,
    db: blockDB_default,
    renderer: blockRenderer_default,
    styles: styles_default
};
;
}),
}]);

//# sourceMappingURL=c3a80_042b9846._.js.map