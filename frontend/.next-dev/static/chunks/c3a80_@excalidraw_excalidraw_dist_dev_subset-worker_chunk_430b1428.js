(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push([typeof document === "object" ? document.currentScript : undefined, {

"[project]/frontend/node_modules/@excalidraw/excalidraw/dist/dev/subset-worker.chunk.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "WorkerUrl": ()=>WorkerUrl
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$excalidraw$2f$dist$2f$dev$2f$chunk$2d$OKSO7T74$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/excalidraw/dist/dev/chunk-OKSO7T74.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$excalidraw$2f$dist$2f$dev$2f$chunk$2d$AWQI2HM3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/excalidraw/dist/dev/chunk-AWQI2HM3.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$excalidraw$2f$dist$2f$dev$2f$chunk$2d$XDFCUUT6$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/excalidraw/dist/dev/chunk-XDFCUUT6.js [app-client] (ecmascript)");
const __TURBOPACK__import$2e$meta__ = {
    get url () {
        return `file://${__turbopack_context__.P("frontend/node_modules/@excalidraw/excalidraw/dist/dev/subset-worker.chunk.js")}`;
    }
};
;
;
;
// subset/subset-worker.chunk.ts
var WorkerUrl = __TURBOPACK__import$2e$meta__.url ? new URL(__TURBOPACK__import$2e$meta__.url) : void 0;
if (typeof window === "undefined" && typeof self !== "undefined") {
    self.onmessage = async (e)=>{
        switch(e.data.command){
            case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$excalidraw$2f$dist$2f$dev$2f$chunk$2d$OKSO7T74$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Commands"].Subset:
                const buffer = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$excalidraw$2f$dist$2f$dev$2f$chunk$2d$OKSO7T74$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["subsetToBinary"])(e.data.arrayBuffer, e.data.codePoints);
                self.postMessage(buffer, {
                    transfer: [
                        buffer
                    ]
                });
                break;
        }
    };
}
;
 //# sourceMappingURL=subset-worker.chunk.js.map
}),
}]);

//# sourceMappingURL=c3a80_%40excalidraw_excalidraw_dist_dev_subset-worker_chunk_430b1428.js.map