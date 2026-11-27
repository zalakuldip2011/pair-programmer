(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push([typeof document === "object" ? document.currentScript : undefined, {

"[project]/frontend/node_modules/browser-fs-access/dist/file-save-745eba88.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "default": ()=>e
});
var e = async function(e) {
    let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [
        {}
    ], a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : null, i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1, n = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : null;
    Array.isArray(t) || (t = [
        t
    ]), t[0].fileName = t[0].fileName || "Untitled";
    const s = [];
    let c = null;
    if (e instanceof Blob && e.type ? c = e.type : e.headers && e.headers.get("content-type") && (c = e.headers.get("content-type")), t.forEach((e, t)=>{
        s[t] = {
            description: e.description || "",
            accept: {}
        }, e.mimeTypes ? (0 === t && c && e.mimeTypes.push(c), e.mimeTypes.map((a)=>{
            s[t].accept[a] = e.extensions || [];
        })) : c && (s[t].accept[c] = e.extensions || []);
    }), a) try {
        await a.getFile();
    } catch (e) {
        if (a = null, i) throw e;
    }
    const r = a || await window.showSaveFilePicker({
        suggestedName: t[0].fileName,
        id: t[0].id,
        startIn: t[0].startIn,
        types: s,
        excludeAcceptAllOption: t[0].excludeAcceptAllOption || !1
    });
    !a && n && n();
    const l = await r.createWritable();
    if ("stream" in e) {
        const t = e.stream();
        return await t.pipeTo(l), r;
    }
    return "body" in e ? (await e.body.pipeTo(l), r) : (await l.write(await e), await l.close(), r);
};
;
}),
}]);

//# sourceMappingURL=c3a80_browser-fs-access_dist_file-save-745eba88_d46000cf.js.map