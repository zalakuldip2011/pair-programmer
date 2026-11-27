(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push([typeof document === "object" ? document.currentScript : undefined, {

"[project]/frontend/node_modules/browser-fs-access/dist/file-save-3189631c.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>e
});
var e = async function(e) {
    let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    Array.isArray(t) && (t = t[0]);
    const n = document.createElement("a");
    let a = e;
    "body" in e && (a = await async function(e, t) {
        const n = e.getReader(), a = new ReadableStream({
            start: (e)=>(async function t() {
                    return n.read().then((param)=>{
                        let { done: n, value: a } = param;
                        if (!n) return e.enqueue(a), t();
                        e.close();
                    });
                })()
        }), r = new Response(a), c = await r.blob();
        return n.releaseLock(), new Blob([
            c
        ], {
            type: t
        });
    }(e.body, e.headers.get("content-type"))), n.download = t.fileName || "Untitled", n.href = URL.createObjectURL(await a);
    const r = ()=>{
        "function" == typeof c && c();
    }, c = t.legacySetup && t.legacySetup(r, ()=>c(reject), n);
    return n.addEventListener("click", ()=>{
        setTimeout(()=>URL.revokeObjectURL(n.href), 3e4), r();
    }), n.click(), null;
};
;
}),
}]);

//# sourceMappingURL=c3a80_browser-fs-access_dist_file-save-3189631c_e84054d9.js.map