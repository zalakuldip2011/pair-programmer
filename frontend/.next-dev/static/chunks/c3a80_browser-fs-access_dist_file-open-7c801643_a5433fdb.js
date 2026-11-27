(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push([typeof document === "object" ? document.currentScript : undefined, {

"[project]/frontend/node_modules/browser-fs-access/dist/file-open-7c801643.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>e
});
var e = async function() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [
        {}
    ];
    return Array.isArray(e) || (e = [
        e
    ]), new Promise((t, n)=>{
        const a = document.createElement("input");
        a.type = "file";
        const i = [
            ...e.map((e)=>e.mimeTypes || []),
            ...e.map((e)=>e.extensions || [])
        ].join();
        a.multiple = e[0].multiple || !1, a.accept = i || "";
        const c = (e)=>{
            "function" == typeof l && l(), t(e);
        }, l = e[0].legacySetup && e[0].legacySetup(c, ()=>l(n), a);
        a.addEventListener("change", ()=>{
            c(a.multiple ? Array.from(a.files) : a.files[0]);
        }), a.click();
    });
};
;
}),
}]);

//# sourceMappingURL=c3a80_browser-fs-access_dist_file-open-7c801643_a5433fdb.js.map