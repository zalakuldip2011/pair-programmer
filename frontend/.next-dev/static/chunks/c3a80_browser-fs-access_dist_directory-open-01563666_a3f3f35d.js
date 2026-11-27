(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push([typeof document === "object" ? document.currentScript : undefined, {

"[project]/frontend/node_modules/browser-fs-access/dist/directory-open-01563666.js [app-client] (ecmascript)": ((__turbopack_context__) => {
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
    ]), e[0].recursive = e[0].recursive || !1, new Promise((t, r)=>{
        const i = document.createElement("input");
        i.type = "file", i.webkitdirectory = !0;
        const c = (e)=>{
            "function" == typeof a && a(), t(e);
        }, a = e[0].legacySetup && e[0].legacySetup(c, ()=>a(r), i);
        i.addEventListener("change", ()=>{
            let t = Array.from(i.files);
            e[0].recursive ? e[0].recursive && e[0].skipDirectory && (t = t.filter((t)=>t.webkitRelativePath.split("/").every((t)=>!e[0].skipDirectory({
                        name: t,
                        kind: "directory"
                    })))) : t = t.filter((e)=>2 === e.webkitRelativePath.split("/").length), c(t);
        }), i.click();
    });
};
;
}),
}]);

//# sourceMappingURL=c3a80_browser-fs-access_dist_directory-open-01563666_a3f3f35d.js.map