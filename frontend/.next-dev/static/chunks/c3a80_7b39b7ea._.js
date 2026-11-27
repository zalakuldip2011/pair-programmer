(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push([typeof document === "object" ? document.currentScript : undefined, {

"[project]/frontend/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "_": ()=>_define_property
});
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
;
}),
"[project]/frontend/node_modules/lib0/mutex.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

/**
 * Mutual exclude for JavaScript.
 *
 * @module mutex
 */ /**
 * @callback mutex
 * @param {function():void} cb Only executed when this mutex is not in the current stack
 * @param {function():void} [elseCb] Executed when this mutex is in the current stack
 */ /**
 * Creates a mutual exclude function with the following property:
 *
 * ```js
 * const mutex = createMutex()
 * mutex(() => {
 *   // This function is immediately executed
 *   mutex(() => {
 *     // This function is not executed, as the mutex is already active.
 *   })
 * })
 * ```
 *
 * @return {mutex} A mutual exclude function
 * @public
 */ __turbopack_context__.s({
    "createMutex": ()=>createMutex
});
const createMutex = ()=>{
    let token = true;
    return (f, g)=>{
        if (token) {
            token = false;
            try {
                f();
            } finally{
                token = true;
            }
        } else if (g !== undefined) {
            g();
        }
    };
};
}),
"[project]/frontend/node_modules/y-monaco/src/y-monaco.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "MonacoBinding": ()=>MonacoBinding
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$yjs$2f$dist$2f$yjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/yjs/dist/yjs.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$monaco$2d$editor$2f$esm$2f$vs$2f$editor$2f$editor$2e$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/monaco-editor/esm/vs/editor/editor.api.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lib0$2f$error$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lib0/error.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lib0$2f$mutex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/lib0/mutex.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$y$2d$protocols$2f$awareness$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/y-protocols/awareness.js [app-client] (ecmascript)"); // eslint-disable-line
;
;
;
;
;
class RelativeSelection {
    /**
   * @param {Y.RelativePosition} start
   * @param {Y.RelativePosition} end
   * @param {monaco.SelectionDirection} direction
   */ constructor(start, end, direction){
        this.start = start;
        this.end = end;
        this.direction = direction;
    }
}
/**
 * @param {monaco.editor.IStandaloneCodeEditor} editor
 * @param {monaco.editor.ITextModel} monacoModel
 * @param {Y.Text} type
 */ const createRelativeSelection = (editor, monacoModel, type)=>{
    const sel = editor.getSelection();
    if (sel !== null) {
        const startPos = sel.getStartPosition();
        const endPos = sel.getEndPosition();
        const start = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$yjs$2f$dist$2f$yjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createRelativePositionFromTypeIndex"](type, monacoModel.getOffsetAt(startPos));
        const end = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$yjs$2f$dist$2f$yjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createRelativePositionFromTypeIndex"](type, monacoModel.getOffsetAt(endPos));
        return new RelativeSelection(start, end, sel.getDirection());
    }
    return null;
};
/**
 * @param {monaco.editor.IEditor} editor
 * @param {Y.Text} type
 * @param {RelativeSelection} relSel
 * @param {Y.Doc} doc
 * @return {null|monaco.Selection}
 */ const createMonacoSelectionFromRelativeSelection = (editor, type, relSel, doc)=>{
    const start = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$yjs$2f$dist$2f$yjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createAbsolutePositionFromRelativePosition"](relSel.start, doc);
    const end = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$yjs$2f$dist$2f$yjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createAbsolutePositionFromRelativePosition"](relSel.end, doc);
    if (start !== null && end !== null && start.type === type && end.type === type) {
        const model = editor.getModel();
        const startPos = model.getPositionAt(start.index);
        const endPos = model.getPositionAt(end.index);
        return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$monaco$2d$editor$2f$esm$2f$vs$2f$editor$2f$editor$2e$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Selection"].createWithDirection(startPos.lineNumber, startPos.column, endPos.lineNumber, endPos.column, relSel.direction);
    }
    return null;
};
class MonacoBinding {
    destroy() {
        this._monacoChangeHandler.dispose();
        this._monacoDisposeHandler.dispose();
        this.ytext.unobserve(this._ytextObserver);
        this.doc.off('beforeAllTransactions', this._beforeTransaction);
        if (this.awareness) {
            this.awareness.off('change', this._rerenderDecorations);
        }
    }
    /**
   * @param {Y.Text} ytext
   * @param {monaco.editor.ITextModel} monacoModel
   * @param {Set<monaco.editor.IStandaloneCodeEditor>} [editors]
   * @param {Awareness?} [awareness]
   */ constructor(ytext, monacoModel, editors = new Set(), awareness = null){
        this.doc = ytext.doc;
        this.ytext = ytext;
        this.monacoModel = monacoModel;
        this.editors = editors;
        this.mux = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lib0$2f$mutex$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createMutex"])();
        /**
     * @type {Map<monaco.editor.IStandaloneCodeEditor, RelativeSelection>}
     */ this._savedSelections = new Map();
        this._beforeTransaction = ()=>{
            this.mux(()=>{
                this._savedSelections = new Map();
                editors.forEach((editor)=>{
                    if (editor.getModel() === monacoModel) {
                        const rsel = createRelativeSelection(editor, monacoModel, ytext);
                        if (rsel !== null) {
                            this._savedSelections.set(editor, rsel);
                        }
                    }
                });
            });
        };
        this.doc.on('beforeAllTransactions', this._beforeTransaction);
        this._decorations = new Map();
        this._rerenderDecorations = ()=>{
            editors.forEach((editor)=>{
                if (awareness && editor.getModel() === monacoModel) {
                    // render decorations
                    const currentDecorations = this._decorations.get(editor) || [];
                    /**
           * @type {Array<monaco.editor.IModelDeltaDecoration>}
           */ const newDecorations = [];
                    awareness.getStates().forEach((state, clientID)=>{
                        if (clientID !== this.doc.clientID && state.selection != null && state.selection.anchor != null && state.selection.head != null) {
                            const anchorAbs = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$yjs$2f$dist$2f$yjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createAbsolutePositionFromRelativePosition"](state.selection.anchor, this.doc);
                            const headAbs = __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$yjs$2f$dist$2f$yjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createAbsolutePositionFromRelativePosition"](state.selection.head, this.doc);
                            if (anchorAbs !== null && headAbs !== null && anchorAbs.type === ytext && headAbs.type === ytext) {
                                let start, end, afterContentClassName, beforeContentClassName;
                                if (anchorAbs.index < headAbs.index) {
                                    start = monacoModel.getPositionAt(anchorAbs.index);
                                    end = monacoModel.getPositionAt(headAbs.index);
                                    afterContentClassName = 'yRemoteSelectionHead yRemoteSelectionHead-' + clientID;
                                    beforeContentClassName = null;
                                } else {
                                    start = monacoModel.getPositionAt(headAbs.index);
                                    end = monacoModel.getPositionAt(anchorAbs.index);
                                    afterContentClassName = null;
                                    beforeContentClassName = 'yRemoteSelectionHead yRemoteSelectionHead-' + clientID;
                                }
                                newDecorations.push({
                                    range: new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$monaco$2d$editor$2f$esm$2f$vs$2f$editor$2f$editor$2e$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Range"](start.lineNumber, start.column, end.lineNumber, end.column),
                                    options: {
                                        className: 'yRemoteSelection yRemoteSelection-' + clientID,
                                        afterContentClassName,
                                        beforeContentClassName
                                    }
                                });
                            }
                        }
                    });
                    this._decorations.set(editor, editor.deltaDecorations(currentDecorations, newDecorations));
                } else {
                    // ignore decorations
                    this._decorations.delete(editor);
                }
            });
        };
        /**
     * @param {Y.YTextEvent} event
     */ this._ytextObserver = (event)=>{
            this.mux(()=>{
                let index = 0;
                event.delta.forEach((op)=>{
                    if (op.retain !== undefined) {
                        index += op.retain;
                    } else if (op.insert !== undefined) {
                        const pos = monacoModel.getPositionAt(index);
                        const range = new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$monaco$2d$editor$2f$esm$2f$vs$2f$editor$2f$editor$2e$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Selection"](pos.lineNumber, pos.column, pos.lineNumber, pos.column);
                        const insert = op.insert;
                        monacoModel.applyEdits([
                            {
                                range,
                                text: insert
                            }
                        ]);
                        index += insert.length;
                    } else if (op.delete !== undefined) {
                        const pos = monacoModel.getPositionAt(index);
                        const endPos = monacoModel.getPositionAt(index + op.delete);
                        const range = new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$monaco$2d$editor$2f$esm$2f$vs$2f$editor$2f$editor$2e$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Selection"](pos.lineNumber, pos.column, endPos.lineNumber, endPos.column);
                        monacoModel.applyEdits([
                            {
                                range,
                                text: ''
                            }
                        ]);
                    } else {
                        throw __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$lib0$2f$error$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["unexpectedCase"]();
                    }
                });
                this._savedSelections.forEach((rsel, editor)=>{
                    const sel = createMonacoSelectionFromRelativeSelection(editor, ytext, rsel, this.doc);
                    if (sel !== null) {
                        editor.setSelection(sel);
                    }
                });
            });
            this._rerenderDecorations();
        };
        ytext.observe(this._ytextObserver);
        {
            const ytextValue = ytext.toString();
            if (monacoModel.getValue() !== ytextValue) {
                monacoModel.setValue(ytextValue);
            }
        }
        this._monacoChangeHandler = monacoModel.onDidChangeContent((event)=>{
            // apply changes from right to left
            this.mux(()=>{
                this.doc.transact(()=>{
                    event.changes.sort((change1, change2)=>change2.rangeOffset - change1.rangeOffset).forEach((change)=>{
                        ytext.delete(change.rangeOffset, change.rangeLength);
                        ytext.insert(change.rangeOffset, change.text);
                    });
                }, this);
            });
        });
        this._monacoDisposeHandler = monacoModel.onWillDispose(()=>{
            this.destroy();
        });
        if (awareness) {
            editors.forEach((editor)=>{
                editor.onDidChangeCursorSelection(()=>{
                    if (editor.getModel() === monacoModel) {
                        const sel = editor.getSelection();
                        if (sel === null) {
                            return;
                        }
                        let anchor = monacoModel.getOffsetAt(sel.getStartPosition());
                        let head = monacoModel.getOffsetAt(sel.getEndPosition());
                        if (sel.getDirection() === __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$monaco$2d$editor$2f$esm$2f$vs$2f$editor$2f$editor$2e$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectionDirection"].RTL) {
                            const tmp = anchor;
                            anchor = head;
                            head = tmp;
                        }
                        awareness.setLocalStateField('selection', {
                            anchor: __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$yjs$2f$dist$2f$yjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createRelativePositionFromTypeIndex"](ytext, anchor),
                            head: __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$yjs$2f$dist$2f$yjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createRelativePositionFromTypeIndex"](ytext, head)
                        });
                    }
                });
                awareness.on('change', this._rerenderDecorations);
            });
            this.awareness = awareness;
        }
    }
}
}),
}]);

//# sourceMappingURL=c3a80_7b39b7ea._.js.map