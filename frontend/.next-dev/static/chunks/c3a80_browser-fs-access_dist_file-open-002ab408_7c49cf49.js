(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push([typeof document === "object" ? document.currentScript : undefined, {

"[project]/frontend/node_modules/browser-fs-access/dist/file-open-002ab408.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>t
});
const e = async (e)=>{
    const t = await e.getFile();
    return t.handle = e, t;
};
var t = async function() {
    let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [
        {}
    ];
    Array.isArray(t) || (t = [
        t
    ]);
    const i = [];
    t.forEach((e, t)=>{
        i[t] = {
            description: e.description || "",
            accept: {}
        }, e.mimeTypes ? e.mimeTypes.map((a)=>{
            i[t].accept[a] = e.extensions || [];
        }) : i[t].accept["*/*"] = e.extensions || [];
    });
    const a = await window.showOpenFilePicker({
        id: t[0].id,
        startIn: t[0].startIn,
        types: i,
        multiple: t[0].multiple || !1,
        excludeAcceptAllOption: t[0].excludeAcceptAllOption || !1
    }), c = await Promise.all(a.map(e));
    return t[0].multiple ? c : c[0];
};
;
}),
}]);

//# sourceMappingURL=c3a80_browser-fs-access_dist_file-open-002ab408_7c49cf49.js.map