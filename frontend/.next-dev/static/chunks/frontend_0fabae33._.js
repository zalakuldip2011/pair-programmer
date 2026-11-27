(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push([typeof document === "object" ? document.currentScript : undefined, {

"[project]/frontend/lib/whiteboardSync.ts [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "readWhiteboardElements": ()=>readWhiteboardElements,
    "readWhiteboardFiles": ()=>readWhiteboardFiles,
    "updateWhiteboardElements": ()=>updateWhiteboardElements,
    "updateWhiteboardFiles": ()=>updateWhiteboardFiles
});
function readWhiteboardElements(sharedElements) {
    return [
        ...sharedElements.entries()
    ].flatMap((param)=>{
        let [id, value] = param;
        try {
            const stored = JSON.parse(value);
            if (stored.element && stored.element.id === id && Number.isFinite(stored.order)) {
                return [
                    {
                        ...stored,
                        id
                    }
                ];
            }
        } catch (error) {
            console.error("Could not read whiteboard element ".concat(id, ":"), error);
        }
        return [];
    }).sort((left, right)=>left.order - right.order || left.id.localeCompare(right.id)).map((param)=>{
        let { element } = param;
        return element;
    });
}
function updateWhiteboardElements(ydoc, sharedElements, nextElements) {
    ydoc.transact(()=>{
        const seenIds = new Set();
        nextElements.forEach((element, order)=>{
            seenIds.add(element.id);
            const value = JSON.stringify({
                order,
                element
            });
            if (sharedElements.get(element.id) !== value) {
                sharedElements.set(element.id, value);
            }
        });
        for (const [id, value] of sharedElements.entries()){
            if (seenIds.has(id)) continue;
            try {
                const stored = JSON.parse(value);
                if (!stored.element.isDeleted) {
                    sharedElements.set(id, JSON.stringify({
                        order: stored.order,
                        element: {
                            ...stored.element,
                            isDeleted: true
                        }
                    }));
                }
            } catch (error) {
                console.error("Could not update whiteboard element ".concat(id, ":"), error);
            }
        }
    }, "whiteboard");
}
function readWhiteboardFiles(sharedFiles) {
    const files = {};
    for (const [id, value] of sharedFiles.entries()){
        try {
            const file = JSON.parse(value);
            if (typeof file === "object" && file !== null && "id" in file && file.id === id && "dataURL" in file && typeof file.dataURL === "string" && "mimeType" in file && typeof file.mimeType === "string" && "created" in file && typeof file.created === "number" && Number.isFinite(file.created)) {
                files[id] = file;
            }
        } catch (error) {
            console.error("Could not read whiteboard file ".concat(id, ":"), error);
        }
    }
    return files;
}
function updateWhiteboardFiles(ydoc, sharedFiles, files) {
    ydoc.transact(()=>{
        for (const [id, file] of Object.entries(files)){
            if (file.id !== id) continue;
            const serialized = JSON.stringify(file);
            if (sharedFiles.get(id) !== serialized) {
                sharedFiles.set(id, serialized);
            }
        }
    }, "whiteboard-files");
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/frontend/components/Whiteboard.tsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": ()=>Whiteboard
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$excalidraw$2f$dist$2f$dev$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/excalidraw/dist/dev/index.js [app-client] (ecmascript) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$excalidraw$2f$dist$2f$dev$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/excalidraw/dist/dev/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$excalidraw$2f$dist$2f$dev$2f$chunk$2d$4FTI6OG3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/excalidraw/dist/dev/chunk-4FTI6OG3.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$whiteboardSync$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/whiteboardSync.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const initialElements = [];
function Whiteboard(param) {
    let { ydoc, readOnly = false } = param;
    _s();
    const [elements, setElements] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialElements);
    const [ready, setReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const applyingRemoteChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const ignoredSceneChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const apiRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const legacyWhiteboard = ydoc.getText("whiteboard");
    const sharedElements = ydoc.getMap("whiteboard-elements");
    const sharedFiles = ydoc.getMap("whiteboard-files");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Whiteboard.useEffect": ()=>{
            const load = {
                "Whiteboard.useEffect.load": ()=>{
                    var _apiRef_current, _apiRef_current1;
                    if (sharedElements.size === 0 && legacyWhiteboard.length > 0) {
                        try {
                            const legacyElements = JSON.parse(legacyWhiteboard.toString());
                            if (Array.isArray(legacyElements)) {
                                ydoc.transact({
                                    "Whiteboard.useEffect.load": ()=>{
                                        legacyElements.forEach({
                                            "Whiteboard.useEffect.load": (element, order)=>{
                                                if (element && typeof element.id === "string") {
                                                    sharedElements.set(element.id, JSON.stringify({
                                                        order,
                                                        element
                                                    }));
                                                }
                                            }
                                        }["Whiteboard.useEffect.load"]);
                                    }
                                }["Whiteboard.useEffect.load"], "whiteboard-migration");
                            }
                        } catch (error) {
                            console.error("Could not migrate shared whiteboard:", error);
                        }
                    }
                    const currentElements = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$whiteboardSync$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["readWhiteboardElements"])(sharedElements);
                    const currentFiles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$whiteboardSync$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["readWhiteboardFiles"])(sharedFiles);
                    ignoredSceneChange.current = JSON.stringify(currentElements);
                    setElements(currentElements);
                    (_apiRef_current = apiRef.current) === null || _apiRef_current === void 0 ? void 0 : _apiRef_current.addFiles(Object.values(currentFiles));
                    (_apiRef_current1 = apiRef.current) === null || _apiRef_current1 === void 0 ? void 0 : _apiRef_current1.updateScene({
                        elements: currentElements
                    });
                    setReady(true);
                }
            }["Whiteboard.useEffect.load"];
            const handleChange = {
                "Whiteboard.useEffect.handleChange": ()=>{
                    applyingRemoteChange.current = true;
                    load();
                    applyingRemoteChange.current = false;
                }
            }["Whiteboard.useEffect.handleChange"];
            load();
            sharedElements.observe(handleChange);
            sharedFiles.observe(handleChange);
            return ({
                "Whiteboard.useEffect": ()=>{
                    sharedElements.unobserve(handleChange);
                    sharedFiles.unobserve(handleChange);
                }
            })["Whiteboard.useEffect"];
        }
    }["Whiteboard.useEffect"], [
        legacyWhiteboard,
        sharedElements,
        sharedFiles,
        ydoc
    ]);
    function handleChange(nextElements, _appState, _files) {
        setElements(nextElements);
        if (!ready || applyingRemoteChange.current || readOnly) return;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$whiteboardSync$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateWhiteboardFiles"])(ydoc, sharedFiles, _files);
        const serialized = JSON.stringify(nextElements);
        if (ignoredSceneChange.current === serialized) {
            ignoredSceneChange.current = null;
            return;
        }
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$whiteboardSync$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateWhiteboardElements"])(ydoc, sharedElements, nextElements);
    }
    async function downloadWhiteboard() {
        const blob = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$excalidraw$2f$dist$2f$dev$2f$chunk$2d$4FTI6OG3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["exportToBlob"])({
            elements,
            appState: {
                exportBackground: true
            },
            files: {},
            mimeType: "image/png"
        });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "pair-program-whiteboard.png";
        link.click();
        URL.revokeObjectURL(url);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative h-full min-h-[420px] w-full",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$excalidraw$2f$dist$2f$dev$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Excalidraw"], {
                initialData: {
                    elements
                },
                viewModeEnabled: readOnly,
                onChange: handleChange,
                excalidrawAPI: (api)=>{
                    apiRef.current = api;
                    const currentFiles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$whiteboardSync$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["readWhiteboardFiles"])(sharedFiles);
                    api.addFiles(Object.values(currentFiles));
                    api.updateScene({
                        elements: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$whiteboardSync$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["readWhiteboardElements"])(sharedElements)
                    });
                },
                UIOptions: {
                    canvasActions: {
                        saveToActiveFile: false,
                        loadScene: false
                    }
                }
            }, void 0, false, {
                fileName: "[project]/frontend/components/Whiteboard.tsx",
                lineNumber: 126,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: downloadWhiteboard,
                className: "absolute right-4 top-4 z-10 rounded bg-white px-3 py-2 text-sm font-medium text-gray-800 shadow hover:bg-gray-100",
                children: "Export PNG"
            }, void 0, false, {
                fileName: "[project]/frontend/components/Whiteboard.tsx",
                lineNumber: 146,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/components/Whiteboard.tsx",
        lineNumber: 125,
        columnNumber: 5
    }, this);
}
_s(Whiteboard, "4rL8xZg5L/PoQcU2nfhMH5fEIVI=");
_c = Whiteboard;
var _c;
__turbopack_context__.k.register(_c, "Whiteboard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/frontend/components/Whiteboard.tsx [app-client] (ecmascript, next/dynamic entry)": ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/frontend/components/Whiteboard.tsx [app-client] (ecmascript)"));
}),
}]);

//# sourceMappingURL=frontend_0fabae33._.js.map