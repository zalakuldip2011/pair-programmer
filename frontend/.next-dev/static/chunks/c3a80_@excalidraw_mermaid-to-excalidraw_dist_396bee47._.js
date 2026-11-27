(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push([typeof document === "object" ? document.currentScript : undefined, {

"[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/constants.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "DEFAULT_FONT_SIZE": ()=>DEFAULT_FONT_SIZE,
    "MERMAID_CONFIG": ()=>MERMAID_CONFIG,
    "SVG_TO_SHAPE_MAPPER": ()=>SVG_TO_SHAPE_MAPPER
});
const DEFAULT_FONT_SIZE = 20;
const SVG_TO_SHAPE_MAPPER = {
    rect: "rectangle",
    circle: "ellipse"
};
const MERMAID_CONFIG = {
    startOnLoad: false,
    flowchart: {
        curve: "linear"
    },
    themeVariables: {
        fontSize: "".concat(DEFAULT_FONT_SIZE, "px")
    },
    maxEdges: 500,
    maxTextSize: 50000
}; //# sourceMappingURL=constants.js.map
}),
"[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/GraphConverter.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "GraphConverter": ()=>GraphConverter
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/constants.js [app-client] (ecmascript)");
;
class GraphConverter {
    constructor({ converter }){
        this.convert = (graph, config)=>{
            return this.converter(graph, {
                ...config,
                fontSize: config.fontSize || __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_FONT_SIZE"]
            });
        };
        this.converter = converter;
    }
} //# sourceMappingURL=GraphConverter.js.map
}),
"[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/interfaces.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "CONTAINER_STYLE_PROPERTY": ()=>CONTAINER_STYLE_PROPERTY,
    "LABEL_STYLE_PROPERTY": ()=>LABEL_STYLE_PROPERTY,
    "VERTEX_TYPE": ()=>VERTEX_TYPE
});
var VERTEX_TYPE;
(function(VERTEX_TYPE) {
    VERTEX_TYPE["ROUND"] = "round";
    VERTEX_TYPE["STADIUM"] = "stadium";
    VERTEX_TYPE["DOUBLECIRCLE"] = "doublecircle";
    VERTEX_TYPE["CIRCLE"] = "circle";
    VERTEX_TYPE["DIAMOND"] = "diamond";
    VERTEX_TYPE["CYLINDER"] = "cylinder";
})(VERTEX_TYPE || (VERTEX_TYPE = {}));
var LABEL_STYLE_PROPERTY;
(function(LABEL_STYLE_PROPERTY) {
    LABEL_STYLE_PROPERTY["COLOR"] = "color";
})(LABEL_STYLE_PROPERTY || (LABEL_STYLE_PROPERTY = {}));
var CONTAINER_STYLE_PROPERTY;
(function(CONTAINER_STYLE_PROPERTY) {
    CONTAINER_STYLE_PROPERTY["FILL"] = "fill";
    CONTAINER_STYLE_PROPERTY["STROKE"] = "stroke";
    CONTAINER_STYLE_PROPERTY["STROKE_WIDTH"] = "stroke-width";
    CONTAINER_STYLE_PROPERTY["STROKE_DASHARRAY"] = "stroke-dasharray";
})(CONTAINER_STYLE_PROPERTY || (CONTAINER_STYLE_PROPERTY = {})); //# sourceMappingURL=interfaces.js.map
}),
"[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/helpers.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "computeExcalidrawArrowType": ()=>computeExcalidrawArrowType,
    "computeExcalidrawVertexLabelStyle": ()=>computeExcalidrawVertexLabelStyle,
    "computeExcalidrawVertexStyle": ()=>computeExcalidrawVertexStyle,
    "getText": ()=>getText
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/interfaces.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$markdown$2d$to$2d$text$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/markdown-to-text/dist/index.js [app-client] (ecmascript)");
;
;
/**
 * Convert mermaid edge type to Excalidraw arrow type
 */ const MERMAID_EDGE_TYPE_MAPPER = {
    arrow_circle: {
        endArrowhead: "circle"
    },
    arrow_cross: {
        endArrowhead: "bar"
    },
    arrow_open: {
        endArrowhead: null,
        startArrowhead: null
    },
    double_arrow_circle: {
        endArrowhead: "circle",
        startArrowhead: "circle"
    },
    double_arrow_cross: {
        endArrowhead: "bar",
        startArrowhead: "bar"
    },
    double_arrow_point: {
        endArrowhead: "arrow",
        startArrowhead: "arrow"
    }
};
const computeExcalidrawArrowType = (mermaidArrowType)=>{
    return MERMAID_EDGE_TYPE_MAPPER[mermaidArrowType];
};
const getText = (element)=>{
    let text = element.text;
    if (element.labelType === "markdown") {
        text = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$markdown$2d$to$2d$text$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["removeMarkdown"])(element.text);
    }
    return removeFontAwesomeIcons(text);
};
/**
 * Remove font awesome icons support from text
 */ const removeFontAwesomeIcons = (input)=>{
    const fontAwesomeRegex = /\s?(fa|fab):[a-zA-Z0-9-]+/g;
    return input.replace(fontAwesomeRegex, "");
};
const computeExcalidrawVertexStyle = (style)=>{
    const excalidrawProperty = {};
    Object.keys(style).forEach((property)=>{
        switch(property){
            case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].FILL:
                {
                    excalidrawProperty.backgroundColor = style[property];
                    excalidrawProperty.fillStyle = "solid";
                    break;
                }
            case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].STROKE:
                {
                    excalidrawProperty.strokeColor = style[property];
                    break;
                }
            case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].STROKE_WIDTH:
                {
                    var _style_property;
                    excalidrawProperty.strokeWidth = Number((_style_property = style[property]) === null || _style_property === void 0 ? void 0 : _style_property.split("px")[0]);
                    break;
                }
            case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].STROKE_DASHARRAY:
                {
                    excalidrawProperty.strokeStyle = "dashed";
                    break;
                }
        }
    });
    return excalidrawProperty;
};
const computeExcalidrawVertexLabelStyle = (style)=>{
    const excalidrawProperty = {};
    Object.keys(style).forEach((property)=>{
        switch(property){
            case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABEL_STYLE_PROPERTY"].COLOR:
                {
                    excalidrawProperty.strokeColor = style[property];
                    break;
                }
        }
    });
    return excalidrawProperty;
}; //# sourceMappingURL=helpers.js.map
}),
"[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/types/flowchart.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "FlowchartToExcalidrawSkeletonConverter": ()=>FlowchartToExcalidrawSkeletonConverter
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$GraphConverter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/GraphConverter.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/helpers.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/interfaces.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/constants.js [app-client] (ecmascript)");
;
const localPoint = (x, y)=>[
        x,
        y
    ];
;
;
;
const SUBGRAPH_LABEL_HORIZONTAL_PADDING = 32;
const SUBGRAPH_LABEL_WIDTH_RATIO = 0.62;
const VERTEX_LABEL_HORIZONTAL_PADDING = 12;
const MIN_VERTEX_LABEL_FONT_SIZE = 12;
const estimateLabelWidth = (text, fontSize)=>{
    return Math.max(20, Math.ceil(text.length * fontSize * SUBGRAPH_LABEL_WIDTH_RATIO));
};
const computeVertexLabelFontSize = (vertexType, text, width, fontSize)=>{
    const safeFontSize = fontSize || __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_FONT_SIZE"];
    if (vertexType !== __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VERTEX_TYPE"].CYLINDER || !text || text.includes("\n")) {
        return safeFontSize;
    }
    const availableWidth = Math.max(20, width - VERTEX_LABEL_HORIZONTAL_PADDING);
    const estimatedWidth = estimateLabelWidth(text, safeFontSize);
    if (estimatedWidth <= availableWidth) {
        return safeFontSize;
    }
    return Math.max(MIN_VERTEX_LABEL_FONT_SIZE, Math.floor(availableWidth / (text.length * SUBGRAPH_LABEL_WIDTH_RATIO)));
};
const computeGroupIds = (graph)=>{
    // Parse the diagram into a tree for rendering and grouping
    const tree = {};
    graph.subGraphs.map((subGraph)=>{
        subGraph.nodeIds.forEach((nodeId)=>{
            tree[subGraph.id] = {
                id: subGraph.id,
                parent: null,
                isLeaf: false
            };
            tree[nodeId] = {
                id: nodeId,
                parent: subGraph.id,
                isLeaf: graph.vertices[nodeId] !== undefined
            };
        });
    });
    const mapper = {};
    [
        ...Object.keys(graph.vertices),
        ...graph.subGraphs.map((c)=>c.id)
    ].forEach((id)=>{
        if (!tree[id]) {
            return;
        }
        let curr = tree[id];
        const groupIds = [];
        if (!curr.isLeaf) {
            groupIds.push("subgraph_group_".concat(curr.id));
        }
        while(true){
            if (curr.parent) {
                groupIds.push("subgraph_group_".concat(curr.parent));
                curr = tree[curr.parent];
            } else {
                break;
            }
        }
        mapper[id] = groupIds;
    });
    return {
        getGroupIds: (elementId)=>{
            return mapper[elementId] || [];
        },
        getParentId: (elementId)=>{
            return tree[elementId] ? tree[elementId].parent : null;
        }
    };
};
const FlowchartToExcalidrawSkeletonConverter = new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$GraphConverter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GraphConverter"]({
    converter: (graph, options)=>{
        const elements = [];
        const fontSize = options.fontSize;
        const { getGroupIds, getParentId } = computeGroupIds(graph);
        // SubGraphs
        graph.subGraphs.reverse().forEach((subGraph)=>{
            const groupIds = getGroupIds(subGraph.id);
            const subGraphText = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getText"])(subGraph);
            const safeFontSize = fontSize || 16;
            const estimatedTextWidth = estimateLabelWidth(subGraphText, safeFontSize);
            const minSubGraphWidth = estimatedTextWidth + SUBGRAPH_LABEL_HORIZONTAL_PADDING * 2;
            const width = Math.max(subGraph.width, minSubGraphWidth);
            const x = subGraph.x - (width - subGraph.width) / 2;
            const containerStyle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["computeExcalidrawVertexStyle"])(subGraph.containerStyle);
            const labelStyle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["computeExcalidrawVertexLabelStyle"])(subGraph.labelStyle);
            const containerElement = {
                id: subGraph.id,
                type: "rectangle",
                groupIds,
                x,
                y: subGraph.y,
                width,
                height: subGraph.height,
                label: {
                    groupIds,
                    text: subGraphText,
                    fontSize,
                    verticalAlign: "top",
                    ...labelStyle
                },
                ...containerStyle
            };
            elements.push(containerElement);
        });
        // Vertices
        Object.values(graph.vertices).forEach((vertex)=>{
            if (!vertex) {
                return;
            }
            const groupIds = getGroupIds(vertex.id);
            const vertexText = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getText"])(vertex);
            const vertexLabelFontSize = computeVertexLabelFontSize(vertex.type, vertexText, vertex.width, fontSize);
            // Compute custom style
            const containerStyle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["computeExcalidrawVertexStyle"])(vertex.containerStyle);
            const labelStyle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["computeExcalidrawVertexLabelStyle"])(vertex.labelStyle);
            let containerElement = {
                id: vertex.id,
                type: "rectangle",
                groupIds,
                x: vertex.x,
                y: vertex.y,
                width: vertex.width,
                height: vertex.height,
                strokeWidth: 2,
                label: {
                    groupIds,
                    text: vertexText,
                    fontSize: vertexLabelFontSize,
                    ...labelStyle
                },
                link: vertex.link || null,
                ...containerStyle
            };
            switch(vertex.type){
                case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VERTEX_TYPE"].STADIUM:
                    {
                        containerElement = {
                            ...containerElement,
                            roundness: {
                                type: 3
                            }
                        };
                        break;
                    }
                case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VERTEX_TYPE"].ROUND:
                    {
                        containerElement = {
                            ...containerElement,
                            roundness: {
                                type: 3
                            }
                        };
                        break;
                    }
                case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VERTEX_TYPE"].DOUBLECIRCLE:
                    {
                        const CIRCLE_MARGIN = 5;
                        // Create new groupId for double circle
                        groupIds.push("doublecircle_".concat(vertex.id, "}"));
                        // Create inner circle element
                        const innerCircle = {
                            type: "ellipse",
                            groupIds,
                            x: vertex.x + CIRCLE_MARGIN,
                            y: vertex.y + CIRCLE_MARGIN,
                            width: vertex.width - CIRCLE_MARGIN * 2,
                            height: vertex.height - CIRCLE_MARGIN * 2,
                            strokeWidth: 2,
                            roundness: {
                                type: 3
                            },
                            label: {
                                groupIds,
                                text: vertexText,
                                fontSize: vertexLabelFontSize,
                                ...labelStyle
                            }
                        };
                        containerElement = {
                            ...containerElement,
                            groupIds,
                            type: "ellipse"
                        };
                        elements.push(innerCircle);
                        break;
                    }
                case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VERTEX_TYPE"].CIRCLE:
                    {
                        containerElement.type = "ellipse";
                        break;
                    }
                case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VERTEX_TYPE"].DIAMOND:
                    {
                        containerElement.type = "diamond";
                        break;
                    }
            }
            elements.push(containerElement);
        });
        // Edges
        graph.edges.forEach((edge)=>{
            let groupIds = [];
            const startParentId = getParentId(edge.start);
            const endParentId = getParentId(edge.end);
            if (startParentId && startParentId === endParentId) {
                groupIds = getGroupIds(startParentId);
            }
            // Get arrow position data
            const { startX, startY, reflectionPoints } = edge;
            // Calculate Excalidraw arrow's points
            const points = reflectionPoints.map((point)=>localPoint(point.x - reflectionPoints[0].x, point.y - reflectionPoints[0].y));
            // Get supported arrow type
            const arrowType = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["computeExcalidrawArrowType"])(edge.type || "arrow_point");
            // Bind start and end vertex to arrow
            const startVertex = elements.find((e)=>e.id === edge.start);
            const endVertex = elements.find((e)=>e.id === edge.end);
            if (!startVertex || !endVertex) {
                return;
            }
            const arrowId = "".concat(edge.start, "_").concat(edge.end);
            const containerElement = {
                id: arrowId,
                type: "arrow",
                groupIds,
                x: startX,
                y: startY,
                // 4 and 2 are the Excalidraw's stroke width of thick and thin respectively
                // TODO: use constant exported from Excalidraw package
                strokeWidth: edge.stroke === "thick" ? 4 : 2,
                strokeStyle: edge.stroke === "dotted" ? "dashed" : undefined,
                points,
                ...edge.text ? {
                    label: {
                        text: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getText"])(edge),
                        fontSize,
                        groupIds
                    }
                } : {},
                roundness: {
                    type: 2
                },
                ...arrowType,
                start: {
                    id: startVertex.id || ""
                },
                end: {
                    id: endVertex.id || ""
                }
            };
            elements.push(containerElement);
        });
        return {
            elements
        };
    }
}); //# sourceMappingURL=flowchart.js.map
}),
"[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/types/graphImage.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "GraphImageConverter": ()=>GraphImageConverter
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$GraphConverter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/GraphConverter.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/node_modules/nanoid/index.browser.js [app-client] (ecmascript) <locals>");
;
;
const GraphImageConverter = new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$GraphConverter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GraphConverter"]({
    converter: (graph)=>{
        const imageId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])();
        const { width, height } = graph;
        const imageElement = {
            type: "image",
            x: 0,
            y: 0,
            width,
            height,
            status: "saved",
            fileId: imageId
        };
        const files = {
            [imageId]: {
                id: imageId,
                mimeType: graph.mimeType,
                dataURL: graph.dataURL
            }
        };
        return {
            files,
            elements: [
                imageElement
            ]
        };
    }
}); //# sourceMappingURL=graphImage.js.map
}),
"[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/transformToExcalidrawSkeleton.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "normalizeText": ()=>normalizeText,
    "transformToExcalidrawArrowSkeleton": ()=>transformToExcalidrawArrowSkeleton,
    "transformToExcalidrawContainerSkeleton": ()=>transformToExcalidrawContainerSkeleton,
    "transformToExcalidrawLineSkeleton": ()=>transformToExcalidrawLineSkeleton,
    "transformToExcalidrawTextSkeleton": ()=>transformToExcalidrawTextSkeleton
});
const point = (x, y)=>[
        x,
        y
    ];
const normalizeText = (text)=>{
    return text.replace(/\\n/g, "\n");
};
const transformToExcalidrawLineSkeleton = (line)=>{
    const lineElement = {
        type: "line",
        x: line.startX,
        y: line.startY,
        points: [
            point(0, 0),
            point(line.endX - line.startX, line.endY - line.startY)
        ],
        width: line.endX - line.startX,
        height: line.endY - line.startY,
        strokeStyle: line.strokeStyle || "solid",
        strokeColor: line.strokeColor || "#000",
        strokeWidth: line.strokeWidth || 1
    };
    if (line.groupId) {
        Object.assign(lineElement, {
            groupIds: [
                line.groupId
            ]
        });
    }
    if (line.id) {
        Object.assign(lineElement, {
            id: line.id
        });
    }
    return lineElement;
};
const transformToExcalidrawTextSkeleton = (element)=>{
    const textElement = {
        type: "text",
        x: element.x,
        y: element.y,
        width: element.width,
        height: element.height,
        text: normalizeText(element.text) || "",
        fontSize: element.fontSize,
        verticalAlign: "top",
        strokeColor: element.color
    };
    if (element.groupId) {
        Object.assign(textElement, {
            groupIds: [
                element.groupId
            ]
        });
    }
    if (element.id) {
        Object.assign(textElement, {
            id: element.id
        });
    }
    return textElement;
};
const transformToExcalidrawContainerSkeleton = (element)=>{
    var _element_label, _element_label1, _element_label2, _element_label3, _element_label4;
    const label = {
        text: normalizeText((element === null || element === void 0 ? void 0 : (_element_label = element.label) === null || _element_label === void 0 ? void 0 : _element_label.text) || ""),
        fontSize: element === null || element === void 0 ? void 0 : (_element_label1 = element.label) === null || _element_label1 === void 0 ? void 0 : _element_label1.fontSize,
        textAlign: (_element_label2 = element.label) === null || _element_label2 === void 0 ? void 0 : _element_label2.textAlign,
        verticalAlign: ((_element_label3 = element.label) === null || _element_label3 === void 0 ? void 0 : _element_label3.verticalAlign) || "middle",
        strokeColor: ((_element_label4 = element.label) === null || _element_label4 === void 0 ? void 0 : _element_label4.color) || "#000",
        ...element.groupId ? {
            groupIds: [
                element.groupId
            ]
        } : {}
    };
    let extraProps = {};
    if (element.type === "rectangle" && element.subtype === "activation") {
        extraProps = {
            backgroundColor: "#e9ecef",
            fillStyle: "solid"
        };
    }
    const container = {
        id: element.id,
        type: element.type,
        x: element.x,
        y: element.y,
        width: element.width,
        height: element.height,
        label,
        strokeStyle: element === null || element === void 0 ? void 0 : element.strokeStyle,
        strokeWidth: element === null || element === void 0 ? void 0 : element.strokeWidth,
        strokeColor: element === null || element === void 0 ? void 0 : element.strokeColor,
        backgroundColor: element === null || element === void 0 ? void 0 : element.bgColor,
        fillStyle: "solid",
        ...extraProps
    };
    if (element.groupId) {
        Object.assign(container, {
            groupIds: [
                element.groupId
            ]
        });
    }
    return container;
};
const transformToExcalidrawArrowSkeleton = (arrow)=>{
    var _arrow_points, _arrow_label, _arrow_label1, _arrow_label2;
    const arrowElement = {
        type: "arrow",
        x: arrow.startX,
        y: arrow.startY,
        points: ((_arrow_points = arrow.points) === null || _arrow_points === void 0 ? void 0 : _arrow_points.map((param)=>{
            let [x, y] = param;
            return point(x, y);
        })) || [
            point(0, 0),
            point(arrow.endX - arrow.startX, arrow.endY - arrow.startY)
        ],
        width: arrow.endX - arrow.startX,
        height: arrow.endY - arrow.startY,
        strokeStyle: (arrow === null || arrow === void 0 ? void 0 : arrow.strokeStyle) || "solid",
        endArrowhead: (arrow === null || arrow === void 0 ? void 0 : arrow.endArrowhead) || null,
        startArrowhead: (arrow === null || arrow === void 0 ? void 0 : arrow.startArrowhead) || null,
        label: {
            text: normalizeText((arrow === null || arrow === void 0 ? void 0 : (_arrow_label = arrow.label) === null || _arrow_label === void 0 ? void 0 : _arrow_label.text) || ""),
            fontSize: 16,
            textAlign: arrow === null || arrow === void 0 ? void 0 : (_arrow_label1 = arrow.label) === null || _arrow_label1 === void 0 ? void 0 : _arrow_label1.textAlign,
            verticalAlign: arrow === null || arrow === void 0 ? void 0 : (_arrow_label2 = arrow.label) === null || _arrow_label2 === void 0 ? void 0 : _arrow_label2.verticalAlign
        },
        roundness: {
            type: 2
        },
        start: arrow.start,
        end: arrow.end
    };
    if (arrow.groupId) {
        Object.assign(arrowElement, {
            groupIds: [
                arrow.groupId
            ]
        });
    }
    return arrowElement;
}; //# sourceMappingURL=transformToExcalidrawSkeleton.js.map
}),
"[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/types/sequence.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "SequenceToExcalidrawSkeletonConvertor": ()=>SequenceToExcalidrawSkeletonConvertor
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/node_modules/nanoid/index.browser.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$GraphConverter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/GraphConverter.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/transformToExcalidrawSkeleton.js [app-client] (ecmascript)");
;
;
;
const GROUP_RECT_PADDING = 10;
const GROUP_LABEL_FONT_SIZE = 16;
const GROUP_LABEL_VERTICAL_OFFSET = 24;
const GROUP_LABEL_HORIZONTAL_OFFSET = 4;
const isTransparentFill = (fill)=>{
    if (!fill) {
        return true;
    }
    const normalizedFill = fill.trim().toLowerCase();
    return normalizedFill === "transparent" || normalizedFill === "none" || normalizedFill === "rgba(0,0,0,0)" || normalizedFill === "rgba(0, 0, 0, 0)";
};
const estimateTextWidth = (text, fontSize)=>{
    return Math.max(20, Math.round(text.length * fontSize * 0.6));
};
const addGroupId = function(element, groupId) {
    let includeLabel = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : true;
    const mutableElement = element;
    var _mutableElement_groupIds;
    const existingGroupIds = (_mutableElement_groupIds = mutableElement.groupIds) !== null && _mutableElement_groupIds !== void 0 ? _mutableElement_groupIds : [];
    if (!existingGroupIds.includes(groupId)) {
        mutableElement.groupIds = [
            ...existingGroupIds,
            groupId
        ];
    }
    if (!includeLabel || !mutableElement.label) {
        return;
    }
    var _mutableElement_label_groupIds;
    const labelGroupIds = (_mutableElement_label_groupIds = mutableElement.label.groupIds) !== null && _mutableElement_label_groupIds !== void 0 ? _mutableElement_label_groupIds : [];
    if (!labelGroupIds.includes(groupId)) {
        mutableElement.label.groupIds = [
            ...labelGroupIds,
            groupId
        ];
    }
};
const SequenceToExcalidrawSkeletonConvertor = new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$GraphConverter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GraphConverter"]({
    converter: (chart)=>{
        const elements = [];
        const activations = [];
        Object.values(chart.nodes).forEach((node)=>{
            if (!node || !node.length) {
                return;
            }
            node.forEach((element)=>{
                let excalidrawElement;
                switch(element.type){
                    case "line":
                        excalidrawElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformToExcalidrawLineSkeleton"])(element);
                        break;
                    case "rectangle":
                    case "ellipse":
                        excalidrawElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformToExcalidrawContainerSkeleton"])(element);
                        break;
                    case "text":
                        excalidrawElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformToExcalidrawTextSkeleton"])(element);
                        break;
                    default:
                        throw "unknown type ".concat(element.type);
                        break;
                }
                if (element.type === "rectangle" && (element === null || element === void 0 ? void 0 : element.subtype) === "activation") {
                    activations.push(excalidrawElement);
                } else {
                    elements.push(excalidrawElement);
                }
            });
        });
        Object.values(chart.lines).forEach((line)=>{
            if (!line) {
                return;
            }
            elements.push((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformToExcalidrawLineSkeleton"])(line));
        });
        Object.values(chart.arrows).forEach((arrow)=>{
            if (!arrow) {
                return;
            }
            elements.push((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformToExcalidrawArrowSkeleton"])(arrow));
            if (arrow.sequenceNumber) {
                elements.push((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformToExcalidrawContainerSkeleton"])(arrow.sequenceNumber));
            }
        });
        elements.push(...activations);
        // loops
        if (chart.loops) {
            const { lines, texts, nodes } = chart.loops;
            lines.forEach((line)=>{
                elements.push((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformToExcalidrawLineSkeleton"])(line));
            });
            texts.forEach((text)=>{
                elements.push((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformToExcalidrawTextSkeleton"])(text));
            });
            nodes.forEach((node)=>{
                elements.push((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformToExcalidrawContainerSkeleton"])(node));
            });
        }
        if (chart.groups) {
            chart.groups.forEach((group)=>{
                const { actorKeys, name } = group;
                let minX = Infinity;
                let minY = Infinity;
                let maxX = 0;
                let maxY = 0;
                if (!actorKeys.length) {
                    return;
                }
                const actors = elements.filter((ele)=>{
                    if (ele.id) {
                        const hyphenIndex = ele.id.indexOf("-");
                        const id = ele.id.substring(0, hyphenIndex);
                        return actorKeys.includes(id);
                    }
                    return false;
                });
                if (!actors.length) {
                    return;
                }
                actors.forEach((actor)=>{
                    if (actor.x === undefined || actor.y === undefined || actor.width === undefined || actor.height === undefined) {
                        return;
                    }
                    minX = Math.min(minX, actor.x);
                    minY = Math.min(minY, actor.y);
                    maxX = Math.max(maxX, actor.x + actor.width);
                    maxY = Math.max(maxY, actor.y + actor.height);
                });
                if (!Number.isFinite(minX) || !Number.isFinite(minY) || !Number.isFinite(maxX) || !Number.isFinite(maxY)) {
                    return;
                }
                // Draw a plain rectangle that hugs the grouped content.
                const groupRectX = minX - GROUP_RECT_PADDING;
                const groupRectY = minY - GROUP_RECT_PADDING;
                const groupRectWidth = maxX - minX + GROUP_RECT_PADDING * 2;
                const groupRectHeight = maxY - minY + GROUP_RECT_PADDING * 2;
                const groupRectId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])();
                const groupId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])();
                const groupRect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformToExcalidrawContainerSkeleton"])({
                    type: "rectangle",
                    x: groupRectX,
                    y: groupRectY,
                    width: groupRectWidth,
                    height: groupRectHeight,
                    bgColor: isTransparentFill(group.fill) ? undefined : group.fill,
                    strokeColor: "#1f1f1f",
                    strokeWidth: 1,
                    id: groupRectId,
                    groupId
                });
                elements.unshift(groupRect);
                elements.forEach((ele)=>{
                    if (ele.id === groupRectId) {
                        return;
                    }
                    if (ele.x === undefined || ele.y === undefined || ele.width === undefined || ele.height === undefined) {
                        return;
                    }
                    if (ele.x >= minX && ele.x + ele.width <= maxX && ele.y >= minY && ele.y + ele.height <= maxY) {
                        addGroupId(ele, groupId);
                    }
                });
                if (name) {
                    const groupLabel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformToExcalidrawTextSkeleton"])({
                        type: "text",
                        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])(),
                        text: name,
                        x: groupRectX + GROUP_LABEL_HORIZONTAL_OFFSET,
                        y: groupRectY - GROUP_LABEL_VERTICAL_OFFSET,
                        width: estimateTextWidth(name, GROUP_LABEL_FONT_SIZE),
                        height: GROUP_LABEL_FONT_SIZE + 8,
                        fontSize: GROUP_LABEL_FONT_SIZE,
                        color: "#1f1f1f",
                        groupId
                    });
                    addGroupId(groupLabel, groupId, false);
                    elements.push(groupLabel);
                }
            });
        }
        return {
            elements
        };
    }
}); //# sourceMappingURL=sequence.js.map
}),
"[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/types/class.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "classToExcalidrawSkeletonConvertor": ()=>classToExcalidrawSkeletonConvertor
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/node_modules/nanoid/index.browser.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/transformToExcalidrawSkeleton.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$GraphConverter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/GraphConverter.js [app-client] (ecmascript)");
;
;
;
const classToExcalidrawSkeletonConvertor = new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$GraphConverter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GraphConverter"]({
    converter: (chart)=>{
        const elements = [];
        chart.nodes.forEach((node)=>{
            if (!node || !node.length) {
                return;
            }
            node.forEach((element)=>{
                let excalidrawElement;
                switch(element.type){
                    case "line":
                        excalidrawElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformToExcalidrawLineSkeleton"])(element);
                        break;
                    case "rectangle":
                    case "ellipse":
                        excalidrawElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformToExcalidrawContainerSkeleton"])(element);
                        break;
                    case "text":
                        excalidrawElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformToExcalidrawTextSkeleton"])(element);
                        break;
                    default:
                        throw "unknown type ".concat(element.type);
                        break;
                }
                elements.push(excalidrawElement);
            });
        });
        Object.values(chart.lines).forEach((line)=>{
            if (!line) {
                return;
            }
            elements.push((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformToExcalidrawLineSkeleton"])(line));
        });
        Object.values(chart.arrows).forEach((arrow)=>{
            if (!arrow) {
                return;
            }
            const excalidrawElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformToExcalidrawArrowSkeleton"])(arrow);
            elements.push(excalidrawElement);
        });
        Object.values(chart.text).forEach((ele)=>{
            const excalidrawElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformToExcalidrawTextSkeleton"])(ele);
            elements.push(excalidrawElement);
        });
        Object.values(chart.namespaces).forEach((namespace)=>{
            const classIds = Object.keys(namespace.classes);
            const children = [
                ...classIds
            ];
            const chartElements = [
                ...chart.lines,
                ...chart.arrows,
                ...chart.text
            ];
            classIds.forEach((classId)=>{
                const childIds = chartElements.filter((ele)=>ele.metadata && ele.metadata.classId === classId).map((ele)=>ele.id);
                if (childIds.length) {
                    children.push(...childIds);
                }
            });
            const frame = {
                type: "frame",
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])(),
                name: namespace.id,
                children
            };
            elements.push(frame);
        });
        return {
            elements
        };
    }
}); //# sourceMappingURL=class.js.map
}),
"[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/types/er.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "erToExcalidrawSkeletonConvertor": ()=>erToExcalidrawSkeletonConvertor
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/transformToExcalidrawSkeleton.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$GraphConverter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/GraphConverter.js [app-client] (ecmascript)");
;
;
const erToExcalidrawSkeletonConvertor = new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$GraphConverter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GraphConverter"]({
    converter: (chart)=>{
        const elements = [];
        chart.nodes.forEach((node)=>{
            if (!node || !node.length) {
                return;
            }
            node.forEach((element)=>{
                let excalidrawElement;
                switch(element.type){
                    case "line":
                        excalidrawElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformToExcalidrawLineSkeleton"])(element);
                        break;
                    case "rectangle":
                    case "ellipse":
                        excalidrawElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformToExcalidrawContainerSkeleton"])(element);
                        break;
                    case "text":
                        excalidrawElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformToExcalidrawTextSkeleton"])(element);
                        break;
                    default:
                        throw "unknown type ".concat(element.type);
                }
                elements.push(excalidrawElement);
            });
        });
        chart.lines.forEach((line)=>{
            elements.push((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformToExcalidrawLineSkeleton"])(line));
        });
        chart.arrows.forEach((arrow)=>{
            elements.push((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformToExcalidrawArrowSkeleton"])(arrow));
        });
        chart.text.forEach((textElement)=>{
            elements.push((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$transformToExcalidrawSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["transformToExcalidrawTextSkeleton"])(textElement));
        });
        return {
            elements
        };
    }
}); //# sourceMappingURL=er.js.map
}),
"[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/types/state.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "stateToExcalidrawSkeletonConvertor": ()=>stateToExcalidrawSkeletonConvertor
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$GraphConverter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/GraphConverter.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/helpers.js [app-client] (ecmascript)");
;
;
const point = (x, y)=>[
        x,
        y
    ];
const DEFAULT_STATE_NODE_LABEL_FONT_SIZE = 16;
const MIN_STATE_NODE_LABEL_FONT_SIZE = 14;
const STATE_NODE_LABEL_FONT_SIZE_STEP = 1;
const DEFAULT_STATE_FILLED_COLOR = "#000000";
const EXCALIDRAW_BOUND_TEXT_PADDING = 5;
const STATE_NODE_LABEL_HORIZONTAL_PADDING = EXCALIDRAW_BOUND_TEXT_PADDING * 2;
const STATE_NODE_LABEL_VERTICAL_PADDING = EXCALIDRAW_BOUND_TEXT_PADDING * 2;
const EXCALIDRAW_LINE_HEIGHT = 1.25;
const STATE_PSEUDO_STATE_SHAPES_WITHOUT_LABEL = new Set([
    "choice",
    "fork",
    "join",
    "stateStart",
    "stateEnd",
    "divider"
]);
const getStateEndGroupIds = (node)=>node.shape === "stateEnd" ? [
        "state_end_group_".concat(node.id)
    ] : undefined;
const getNodeText = (node)=>{
    if (node.shape === "rectWithTitle" && node.description.length) {
        return [
            node.text,
            ...node.description
        ].join("\n");
    }
    return node.text;
};
let labelMeasureContext;
const getLabelMeasureContext = ()=>{
    if (labelMeasureContext !== undefined) {
        return labelMeasureContext;
    }
    if (typeof document === "undefined") {
        labelMeasureContext = null;
        return labelMeasureContext;
    }
    try {
        labelMeasureContext = document.createElement("canvas").getContext("2d");
    } catch (e) {
        labelMeasureContext = null;
    }
    return labelMeasureContext;
};
const measureLabelLineWidthAtFontSize = (line, fontSize)=>{
    const context = getLabelMeasureContext();
    if (!context) {
        return line.length * fontSize * 0.6;
    }
    context.font = "".concat(fontSize, "px Excalifont, sans-serif");
    return context.measureText(line).width;
};
const wrapLabelWord = (word, fontSize, maxWidth)=>{
    if (measureLabelLineWidthAtFontSize(word, fontSize) <= maxWidth) {
        return [
            word
        ];
    }
    const wrappedParts = [];
    let currentPart = "";
    for (const char of word){
        const candidatePart = "".concat(currentPart).concat(char);
        if (currentPart && measureLabelLineWidthAtFontSize(candidatePart, fontSize) > maxWidth) {
            wrappedParts.push(currentPart);
            currentPart = char;
            continue;
        }
        currentPart = candidatePart;
    }
    if (currentPart) {
        wrappedParts.push(currentPart);
    }
    return wrappedParts;
};
const wrapLabelLine = (line, fontSize, maxWidth)=>{
    if (!line.trim()) {
        return line;
    }
    if (measureLabelLineWidthAtFontSize(line, fontSize) <= maxWidth) {
        return line;
    }
    const words = line.split(/\s+/).filter(Boolean);
    const wrappedLines = [];
    let currentLine = "";
    for (const word of words){
        const wrappedWordParts = wrapLabelWord(word, fontSize, maxWidth);
        for (const [wordPartIndex, wordPart] of wrappedWordParts.entries()){
            const separator = currentLine ? wordPartIndex === 0 ? " " : "" : "";
            const candidateLine = currentLine ? "".concat(currentLine).concat(separator).concat(wordPart) : wordPart;
            if (measureLabelLineWidthAtFontSize(candidateLine, fontSize) <= maxWidth) {
                currentLine = candidateLine;
                continue;
            }
            if (currentLine) {
                wrappedLines.push(currentLine);
            }
            currentLine = wordPart;
        }
        if (wrappedWordParts.length > 1) {
            continue;
        }
    }
    wrappedLines.push(currentLine);
    return wrappedLines.join("\n");
};
const getWrappedLabelMetrics = (lines, fontSize, availableWidth)=>{
    const wrappedText = lines.map((line)=>wrapLabelLine(line, fontSize, availableWidth)).join("\n");
    const wrappedLines = wrappedText.split("\n");
    const width = Math.max(...wrappedLines.map((line)=>measureLabelLineWidthAtFontSize(line, fontSize)));
    const height = wrappedLines.length * fontSize * EXCALIDRAW_LINE_HEIGHT;
    return {
        width,
        height
    };
};
const findLargestLabelFontSizeThatFitsBounds = (text, availableWidth, availableHeight, fallbackFontSize)=>{
    const lines = text.split("\n");
    for(let fontSize = DEFAULT_STATE_NODE_LABEL_FONT_SIZE; fontSize >= MIN_STATE_NODE_LABEL_FONT_SIZE; fontSize -= STATE_NODE_LABEL_FONT_SIZE_STEP){
        const { height } = getWrappedLabelMetrics(lines, fontSize, availableWidth);
        if (height <= availableHeight) {
            return fontSize;
        }
    }
    return fallbackFontSize;
};
const getNodeLabelFontSize = (node)=>{
    const text = getNodeText(node);
    if (!text || STATE_PSEUDO_STATE_SHAPES_WITHOUT_LABEL.has(node.shape)) {
        return DEFAULT_STATE_NODE_LABEL_FONT_SIZE;
    }
    const availableWidth = Math.max(1, node.width - STATE_NODE_LABEL_HORIZONTAL_PADDING);
    const availableHeight = Math.max(1, node.height - STATE_NODE_LABEL_VERTICAL_PADDING);
    const lines = text.split("\n");
    if (lines.length > 1) {
        const longestLineWidth = Math.max(...lines.map((line)=>measureLabelLineWidthAtFontSize(line, DEFAULT_STATE_NODE_LABEL_FONT_SIZE)));
        if (longestLineWidth <= availableWidth) {
            return DEFAULT_STATE_NODE_LABEL_FONT_SIZE;
        }
    }
    return findLargestLabelFontSizeThatFitsBounds(text, availableWidth, availableHeight, lines.length === 1 ? DEFAULT_STATE_NODE_LABEL_FONT_SIZE : MIN_STATE_NODE_LABEL_FONT_SIZE);
};
const createLabel = (node)=>{
    if (STATE_PSEUDO_STATE_SHAPES_WITHOUT_LABEL.has(node.shape)) {
        return undefined;
    }
    const text = getNodeText(node);
    if (!text) {
        return undefined;
    }
    return {
        text,
        fontSize: getNodeLabelFontSize(node),
        verticalAlign: node.shape === "rectWithTitle" || node.shape === "roundedWithTitle" ? "top" : "middle",
        ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["computeExcalidrawVertexLabelStyle"])(node.labelStyle)
    };
};
const createContainerElement = (node)=>{
    const baseStyle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["computeExcalidrawVertexStyle"])(node.containerStyle);
    const label = createLabel(node);
    const elementType = node.shape === "choice" ? "diamond" : node.shape === "stateStart" || node.shape === "stateEnd" ? "ellipse" : "rectangle";
    const hasRoundedCorners = node.shape === "rect" || node.shape === "rectWithTitle" || node.shape === "roundedWithTitle";
    const isFilledStateNode = node.shape === "stateStart" || node.shape === "fork" || node.shape === "join";
    const fillColor = baseStyle.backgroundColor || baseStyle.strokeColor || DEFAULT_STATE_FILLED_COLOR;
    const strokeColor = baseStyle.strokeColor || baseStyle.backgroundColor || DEFAULT_STATE_FILLED_COLOR;
    return {
        id: node.id,
        type: elementType,
        ...getStateEndGroupIds(node) ? {
            groupIds: getStateEndGroupIds(node)
        } : {},
        x: node.x,
        y: node.y,
        width: node.width,
        height: node.height,
        ...label ? {
            label
        } : {},
        ...baseStyle,
        ...hasRoundedCorners ? {
            roundness: {
                type: 3
            }
        } : {},
        ...isFilledStateNode ? {
            backgroundColor: fillColor,
            strokeColor,
            fillStyle: "solid"
        } : {}
    };
};
const createDividerLineElement = (node)=>{
    if (!node.dividerLine) {
        return null;
    }
    const baseStyle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["computeExcalidrawVertexStyle"])(node.containerStyle);
    return {
        id: "".concat(node.id, "__divider"),
        type: "line",
        x: node.dividerLine.startX,
        y: node.dividerLine.startY,
        width: node.dividerLine.endX - node.dividerLine.startX,
        height: node.dividerLine.endY - node.dividerLine.startY,
        points: [
            point(0, 0),
            point(node.dividerLine.endX - node.dividerLine.startX, node.dividerLine.endY - node.dividerLine.startY)
        ],
        strokeColor: baseStyle.strokeColor || "#000",
        strokeWidth: baseStyle.strokeWidth || 1
    };
};
const createEndStateInnerEllipse = (node)=>{
    const outerStyle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$helpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["computeExcalidrawVertexStyle"])(node.containerStyle);
    const inset = Math.max(2, Math.min(node.width, node.height) * 0.32);
    const fillColor = node.endInnerColor || outerStyle.strokeColor || outerStyle.backgroundColor || DEFAULT_STATE_FILLED_COLOR;
    return {
        id: "".concat(node.id, "__inner"),
        type: "ellipse",
        groupIds: getStateEndGroupIds(node),
        x: node.x + inset,
        y: node.y + inset,
        width: Math.max(1, node.width - inset * 2),
        height: Math.max(1, node.height - inset * 2),
        backgroundColor: fillColor,
        strokeColor: fillColor,
        fillStyle: "solid",
        strokeWidth: 1
    };
};
const createArrowElement = (edge)=>{
    const points = edge.reflectionPoints.map((currentPoint, index, array)=>{
        const startPoint = array[0];
        if (index === 0) {
            return point(0, 0);
        }
        return point(currentPoint.x - startPoint.x, currentPoint.y - startPoint.y);
    });
    return {
        id: edge.id,
        type: "arrow",
        x: edge.startX,
        y: edge.startY,
        width: edge.endX - edge.startX,
        height: edge.endY - edge.startY,
        points,
        strokeColor: edge.strokeColor || "#000",
        strokeWidth: edge.strokeWidth || 2,
        strokeStyle: edge.strokeStyle || "solid",
        endArrowhead: edge.isNoteEdge ? null : "triangle",
        roundness: {
            type: 2
        },
        start: {
            id: edge.start
        },
        end: {
            id: edge.end
        },
        ...edge.text ? {
            label: {
                text: edge.text,
                fontSize: 16
            }
        } : {}
    };
};
const stateToExcalidrawSkeletonConvertor = new __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$GraphConverter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GraphConverter"]({
    converter: (chart)=>{
        const elements = [];
        chart.nodes.forEach((node)=>{
            if (!node.isRenderable) {
                return;
            }
            const containerElement = createContainerElement(node);
            elements.push(containerElement);
            const dividerLineElement = createDividerLineElement(node);
            if (dividerLineElement) {
                elements.push(dividerLineElement);
            }
            if (node.shape === "stateEnd") {
                elements.push(createEndStateInnerEllipse(node));
            }
        });
        chart.edges.forEach((edge)=>{
            elements.push(createArrowElement(edge));
        });
        return {
            elements
        };
    }
}); //# sourceMappingURL=state.js.map
}),
"[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/utils.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

// Convert mermaid entity codes to text e.g. "#9829;" to "♥"
__turbopack_context__.s({
    "computeEdgePositions": ()=>computeEdgePositions,
    "decodeEntities": ()=>decodeEntities,
    "dedupeConsecutivePoints": ()=>dedupeConsecutivePoints,
    "encodeEntities": ()=>encodeEntities,
    "entityCodesToText": ()=>entityCodesToText,
    "getDecodedEdgePoints": ()=>getDecodedEdgePoints,
    "getPathCoordinates": ()=>getPathCoordinates,
    "getTransformAttr": ()=>getTransformAttr
});
const entityCodesToText = (input)=>{
    input = decodeEntities(input);
    // Append & before the pattern #(\d+); or #([a-z]+); to convert to decimal code
    // so it can be rendered as html character
    // eg #9829; => &#9829;
    const inputWithDecimalCode = input.replace(/#(\d+);/g, "&#$1;").replace(/#([a-z]+);/g, "&$1;");
    // Render the decimal code as html character, eg &#9829; => ♥
    const element = document.createElement("textarea");
    element.innerHTML = inputWithDecimalCode;
    return element.value;
};
const getTransformAttr = (el)=>{
    const transformAttr = el.getAttribute("transform");
    const translateMatch = transformAttr === null || transformAttr === void 0 ? void 0 : transformAttr.match(/translate\(([ \d.-]+),\s*([\d.-]+)\)/);
    let transformX = 0;
    let transformY = 0;
    if (translateMatch) {
        transformX = Number(translateMatch[1]);
        transformY = Number(translateMatch[2]);
    }
    return {
        transformX,
        transformY
    };
};
const encodeEntities = (text)=>{
    let txt = text;
    txt = txt.replace(/style.*:\S*#.*;/g, (s)=>{
        return s.substring(0, s.length - 1);
    });
    txt = txt.replace(/classDef.*:\S*#.*;/g, (s)=>{
        return s.substring(0, s.length - 1);
    });
    txt = txt.replace(/#\w+;/g, (s)=>{
        const innerTxt = s.substring(1, s.length - 1);
        const isInt = /^\+?\d+$/.test(innerTxt);
        if (isInt) {
            return "ﬂ°°".concat(innerTxt, "¶ß");
        }
        return "ﬂ°".concat(innerTxt, "¶ß");
    });
    return txt;
};
const decodeEntities = function(text) {
    return text.replace(/ﬂ°°/g, "#").replace(/ﬂ°/g, "&").replace(/¶ß/g, ";");
};
const DEFAULT_POINT_DEDUPE_THRESHOLD = 0.5;
const dedupeConsecutivePoints = function(points) {
    let threshold = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : DEFAULT_POINT_DEDUPE_THRESHOLD;
    const dedupedPoints = [];
    points.forEach((point)=>{
        const previousPoint = dedupedPoints[dedupedPoints.length - 1];
        if (!previousPoint) {
            dedupedPoints.push(point);
            return;
        }
        const distance = Math.hypot(point[0] - previousPoint[0], point[1] - previousPoint[1]);
        if (distance <= threshold) {
            return;
        }
        dedupedPoints.push(point);
    });
    return dedupedPoints;
};
const getPathCoordinates = (path)=>{
    const dAttr = path.getAttribute("d");
    if (!dAttr) {
        return null;
    }
    const numericTokens = Array.from(dAttr.matchAll(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi), (match)=>Number(match[0]));
    if (numericTokens.length < 4) {
        return null;
    }
    return {
        startX: numericTokens[0],
        startY: numericTokens[1],
        endX: numericTokens[numericTokens.length - 2],
        endY: numericTokens[numericTokens.length - 1]
    };
};
const getDecodedEdgePoints = (edgePath)=>{
    const encodedPoints = edgePath.getAttribute("data-points");
    if (!encodedPoints) {
        const coords = getPathCoordinates(edgePath);
        return coords ? [
            {
                x: coords.startX,
                y: coords.startY
            },
            {
                x: coords.endX,
                y: coords.endY
            }
        ] : [];
    }
    try {
        const decoded = atob(encodedPoints);
        const points = JSON.parse(decoded);
        return Array.isArray(points) ? points.filter((point)=>point && typeof point.x === "number" && typeof point.y === "number" && Number.isFinite(point.x) && Number.isFinite(point.y)) : [];
    } catch (e) {
        return [];
    }
};
const computeEdgePositions = function(pathElement) {
    let offset = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {
        x: 0,
        y: 0
    }, commandsPattern = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "LM";
    // Check if the element is a path else throw an error
    if (pathElement.tagName.toLowerCase() !== "path") {
        throw new Error('Invalid input: Expected an HTMLElement of tag "path", got '.concat(pathElement.tagName));
    }
    // Get the d attribute from the path element else throw an error
    const dAttr = pathElement.getAttribute("d");
    if (!dAttr) {
        throw new Error('Path element does not contain a "d" attribute');
    }
    // Split the d attribute based on the supported SVG path commands.
    // Ex: "M29.383,38.5L29.383,63.5L29.383,83.2"
    // => ["M29.383,38.5", "L29.383,63.5", "L29.383,83.2"]
    const commands = dAttr.split(new RegExp("(?=[".concat(commandsPattern, "])")));
    // Get the start position from the first commands element => [29.383,38.5]
    const startPosition = commands[0].substring(1).split(",").map((coord)=>parseFloat(coord));
    // Get the last position from the last commands element => [29.383,83.2]
    const endPosition = commands[commands.length - 1].substring(1).split(",").map((coord)=>parseFloat(coord));
    // compute the reflection points -> [ {x: 29.383, y: 38.5}, {x: 29.383, y: 83.2} ]
    // These includes the start and end points and also points which are not the same as the previous points
    const reflectionPoints = commands.map((command)=>{
        const commandType = command[0];
        const coords = command.substring(1).split(",").map((coord)=>parseFloat(coord));
        if (commandType === "C") {
            return {
                x: coords[4],
                y: coords[5],
                command: commandType
            };
        }
        return {
            x: coords[0],
            y: coords[1],
            command: commandType
        };
    }).filter((point, index, array)=>{
        // Always include the last point
        if (index === 0 || index === array.length - 1) {
            return true;
        }
        // Exclude the points which are the same as the previous point
        if (point.x === array[index - 1].x && point.y === array[index - 1].y) {
            return false;
        }
        // Exclude the second last point for curves because the end point
        // already captures the rendered segment end.
        if (index === array.length - 2 && point.command === "C") {
            return false;
        }
        // The below check is exclusively for second last point
        if (index === array.length - 2 && (array[index - 1].x === point.x || array[index - 1].y === point.y)) {
            const lastPoint = array[array.length - 1];
            // Get the distance between the last point and second last point using Euclidean distance formula
            const distance = Math.hypot(lastPoint.x - point.x, lastPoint.y - point.y);
            // Include the second last point if the distance between the
            // last point and second last point is > 20.
            // This is to ensure we have a distance for render the edge.
            // 20 seems to be a good enough distance to render the edge
            return distance > 20;
        }
        // Always include if the current point is not the same as the previous point
        return point.x !== array[index - 1].x || point.y !== array[index - 1].y;
    }).map((p)=>{
        // Offset the point by the provided offset
        return {
            x: p.x + offset.x,
            y: p.y + offset.y
        };
    });
    // Return the edge positions
    return {
        startX: startPosition[0] + offset.x,
        startY: startPosition[1] + offset.y,
        endX: endPosition[0] + offset.x,
        endY: endPosition[1] + offset.y,
        reflectionPoints
    };
}; //# sourceMappingURL=utils.js.map
}),
"[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/graphToExcalidraw.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "graphToExcalidraw": ()=>graphToExcalidraw
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$types$2f$flowchart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/types/flowchart.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$types$2f$graphImage$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/types/graphImage.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$types$2f$sequence$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/types/sequence.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$types$2f$class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/types/class.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$types$2f$er$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/types/er.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$types$2f$state$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/converter/types/state.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/utils.js [app-client] (ecmascript)");
;
;
;
;
;
;
;
const normalizeLinearElementPoints = (result)=>{
    return {
        ...result,
        elements: result.elements.map((element)=>{
            if (!("points" in element) || !Array.isArray(element.points)) {
                return element;
            }
            const points = element.points;
            if (points.length < 2) {
                return element;
            }
            const dedupedPoints = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dedupeConsecutivePoints"])(points);
            if (dedupedPoints.length === points.length) {
                return element;
            }
            return {
                ...element,
                points: dedupedPoints
            };
        })
    };
};
const graphToExcalidraw = function(graph) {
    let options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const result = (()=>{
        switch(graph.type){
            case "graphImage":
                {
                    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$types$2f$graphImage$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GraphImageConverter"].convert(graph, options);
                }
            case "flowchart":
                {
                    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$types$2f$flowchart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FlowchartToExcalidrawSkeletonConverter"].convert(graph, options);
                }
            case "sequence":
                {
                    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$types$2f$sequence$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SequenceToExcalidrawSkeletonConvertor"].convert(graph, options);
                }
            case "class":
                {
                    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$types$2f$class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["classToExcalidrawSkeletonConvertor"].convert(graph, options);
                }
            case "erd":
                {
                    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$types$2f$er$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["erToExcalidrawSkeletonConvertor"].convert(graph, options);
                }
            case "state":
                {
                    return __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$converter$2f$types$2f$state$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["stateToExcalidrawSkeletonConvertor"].convert(graph, options);
                }
            default:
                {
                    throw new Error('graphToExcalidraw: unknown graph type "'.concat(graph.type, ', only flowcharts are supported!"'));
                }
        }
    })();
    return normalizeLinearElementPoints(result);
}; //# sourceMappingURL=graphToExcalidraw.js.map
}),
"[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parser/cssUtils.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

/**
 * Cleans CSS property values by removing !important and trimming whitespace
 * This ensures that colors and other CSS values are valid and don't contain
 * CSS priority declarations that could cause issues in rendering.
 *
 * @param value - The CSS value to clean
 * @returns The cleaned CSS value without !important
 *
 * @example
 * cleanCSSValue("red !important") // => "red"
 * cleanCSSValue("  blue  ") // => "blue"
 * cleanCSSValue("#ff0000 !IMPORTANT") // => "#ff0000"
 */ __turbopack_context__.s({
    "cleanCSSStyles": ()=>cleanCSSStyles,
    "cleanCSSValue": ()=>cleanCSSValue,
    "isValidCSSColor": ()=>isValidCSSColor,
    "parseCSSDeclarations": ()=>parseCSSDeclarations,
    "resolveElementTextColor": ()=>resolveElementTextColor
});
const cleanCSSValue = (value)=>{
    return value.replace(/\s*!important\s*$/i, "").trim();
};
const looksLikeDeclarationStart = (input, index)=>{
    let cursor = index;
    while(cursor < input.length && /\s/.test(input[cursor])){
        cursor += 1;
    }
    const propertyStart = cursor;
    while(cursor < input.length && /[a-z-]/i.test(input[cursor])){
        cursor += 1;
    }
    if (cursor === propertyStart) {
        return false;
    }
    while(cursor < input.length && /\s/.test(input[cursor])){
        cursor += 1;
    }
    return input[cursor] === ":";
};
const parseCSSDeclarations = (input)=>{
    const declarations = [];
    let cursor = 0;
    while(cursor < input.length){
        while(cursor < input.length && /[\s;,]/.test(input[cursor])){
            cursor += 1;
        }
        if (cursor >= input.length) {
            break;
        }
        const propertyStart = cursor;
        while(cursor < input.length && input[cursor] !== ":"){
            if (input[cursor] === ";" || input[cursor] === ",") {
                break;
            }
            cursor += 1;
        }
        if (cursor >= input.length || input[cursor] !== ":") {
            break;
        }
        const property = input.substring(propertyStart, cursor).trim().toLowerCase();
        cursor += 1;
        const valueStart = cursor;
        let parenthesesDepth = 0;
        let quote = null;
        while(cursor < input.length){
            const currentChar = input[cursor];
            if (quote) {
                if (currentChar === quote && input[cursor - 1] !== "\\") {
                    quote = null;
                }
                cursor += 1;
                continue;
            }
            if (currentChar === '"' || currentChar === "'") {
                quote = currentChar;
                cursor += 1;
                continue;
            }
            if (currentChar === "(") {
                parenthesesDepth += 1;
                cursor += 1;
                continue;
            }
            if (currentChar === ")") {
                parenthesesDepth = Math.max(0, parenthesesDepth - 1);
                cursor += 1;
                continue;
            }
            if (parenthesesDepth === 0) {
                if (currentChar === ";" || currentChar === ",") {
                    break;
                }
                if (/\s/.test(currentChar) && looksLikeDeclarationStart(input, cursor)) {
                    break;
                }
            }
            cursor += 1;
        }
        const value = cleanCSSValue(input.substring(valueStart, cursor));
        if (property && value) {
            declarations.push({
                property,
                value
            });
        }
        if (cursor < input.length && (input[cursor] === ";" || input[cursor] === ",")) {
            cursor += 1;
        }
    }
    return declarations;
};
const isValidCSSColor = (value)=>{
    const cleanedValue = cleanCSSValue(value);
    if (!cleanedValue) {
        return false;
    }
    if (typeof CSS !== "undefined" && typeof CSS.supports === "function") {
        return CSS.supports("color", cleanedValue);
    }
    if (typeof document !== "undefined") {
        const element = document.createElement("div");
        element.style.color = "";
        element.style.color = cleanedValue;
        return element.style.color !== "";
    }
    return false;
};
const getStyleDeclarationValue = (element, property)=>{
    var _parseCSSDeclarations_find;
    const styleText = element.getAttribute("style");
    if (!styleText) {
        return "";
    }
    return ((_parseCSSDeclarations_find = parseCSSDeclarations(styleText).find((declaration)=>declaration.property === property)) === null || _parseCSSDeclarations_find === void 0 ? void 0 : _parseCSSDeclarations_find.value) || "";
};
const resolveFirstValidCSSColor = function() {
    for(var _len = arguments.length, values = new Array(_len), _key = 0; _key < _len; _key++){
        values[_key] = arguments[_key];
    }
    for (const rawValue of values){
        const value = cleanCSSValue(rawValue || "");
        if (isValidCSSColor(value)) {
            return value;
        }
    }
    return undefined;
};
const resolveElementTextColor = (node, fallbackColor)=>{
    var _textNode_getAttribute, _textNode_style, _textNode_getAttribute1, _textNode_style1;
    const textNode = node.querySelector("text, foreignObject, div, span, p") || node;
    const inlineFill = resolveFirstValidCSSColor((_textNode_getAttribute = textNode.getAttribute) === null || _textNode_getAttribute === void 0 ? void 0 : _textNode_getAttribute.call(textNode, "fill"), getStyleDeclarationValue(textNode, "fill"), (_textNode_style = textNode.style) === null || _textNode_style === void 0 ? void 0 : _textNode_style.fill);
    if (inlineFill) {
        return inlineFill;
    }
    const inlineColor = resolveFirstValidCSSColor((_textNode_getAttribute1 = textNode.getAttribute) === null || _textNode_getAttribute1 === void 0 ? void 0 : _textNode_getAttribute1.call(textNode, "color"), getStyleDeclarationValue(textNode, "color"), (_textNode_style1 = textNode.style) === null || _textNode_style1 === void 0 ? void 0 : _textNode_style1.color);
    if (inlineColor) {
        return inlineColor;
    }
    const explicitFallbackColor = resolveFirstValidCSSColor(fallbackColor);
    if (explicitFallbackColor) {
        return explicitFallbackColor;
    }
    return undefined;
};
const cleanCSSStyles = (styles)=>{
    return styles.flatMap((style)=>parseCSSDeclarations(style).map((param)=>{
            let { property, value } = param;
            return "".concat(property, ":").concat(value);
        })).filter((style)=>style.length > 0);
}; //# sourceMappingURL=cssUtils.js.map
}),
"[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parser/flowchart.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "parseMermaidFlowChartDiagram": ()=>parseMermaidFlowChartDiagram
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/interfaces.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parser/cssUtils.js [app-client] (ecmascript)");
;
;
;
const applyContainerStyleProperty = (style, key, value)=>{
    switch(key){
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].FILL:
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].STROKE:
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isValidCSSColor"])(value)) {
                style[key] = value;
            }
            break;
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].STROKE_WIDTH:
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].STROKE_DASHARRAY:
            style[key] = value;
            break;
    }
};
const applyLabelStyleProperty = (style, key, value)=>{
    if (key === __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABEL_STYLE_PROPERTY"].COLOR && (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isValidCSSColor"])(value)) {
        style[__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABEL_STYLE_PROPERTY"].COLOR] = value;
    }
};
const applyStyleTextToStyles = (styleText, containerStyle, labelStyle)=>{
    if (!styleText) {
        return;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseCSSDeclarations"])(styleText).forEach((param)=>{
        let { property, value } = param;
        applyContainerStyleProperty(containerStyle, property, value);
        applyLabelStyleProperty(labelStyle, property, value);
    });
};
const applyStyleTextToLabelStyle = (styleText, labelStyle)=>{
    if (!styleText) {
        return;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseCSSDeclarations"])(styleText).forEach((param)=>{
        let { property, value } = param;
        if (property === "fill" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isValidCSSColor"])(value)) {
            labelStyle[__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABEL_STYLE_PROPERTY"].COLOR] = value;
            return;
        }
        applyLabelStyleProperty(labelStyle, property, value);
    });
};
const applyElementAttributesToContainerStyle = (element, containerStyle)=>{
    if (!element) {
        return;
    }
    const attrs = [
        [
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].FILL,
            element.getAttribute("fill")
        ],
        [
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].STROKE,
            element.getAttribute("stroke")
        ],
        [
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].STROKE_WIDTH,
            element.getAttribute("stroke-width")
        ],
        [
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].STROKE_DASHARRAY,
            element.getAttribute("stroke-dasharray")
        ]
    ];
    attrs.forEach((param)=>{
        let [key, rawValue] = param;
        const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(rawValue || "");
        if (value) {
            applyContainerStyleProperty(containerStyle, key, value);
        }
    });
};
const applyElementAttributesToLabelStyle = (element, labelStyle)=>{
    if (!element) {
        return;
    }
    const rawColor = element.getAttribute("fill") || element.getAttribute("color");
    const color = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(rawColor || "");
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isValidCSSColor"])(color)) {
        labelStyle[__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABEL_STYLE_PROPERTY"].COLOR] = color;
    }
};
const applyClassStyles = (classId, classes, containerStyle, labelStyle)=>{
    var _classDef_styles, _classDef_textStyles;
    if (!(classes instanceof Map)) {
        return;
    }
    const classDef = classes.get(classId);
    if (!classDef) {
        return;
    }
    (_classDef_styles = classDef.styles) === null || _classDef_styles === void 0 ? void 0 : _classDef_styles.forEach((styleText)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseCSSDeclarations"])(styleText).forEach((param)=>{
            let { property, value } = param;
            applyContainerStyleProperty(containerStyle, property, value);
            applyLabelStyleProperty(labelStyle, property, value);
        });
    });
    (_classDef_textStyles = classDef.textStyles) === null || _classDef_textStyles === void 0 ? void 0 : _classDef_textStyles.forEach((styleText)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseCSSDeclarations"])(styleText).forEach((param)=>{
            let { property, value } = param;
            applyLabelStyleProperty(labelStyle, property, value);
        });
    });
};
const parseSubGraph = (data, containerEl, classes)=>{
    var _data_classes;
    // Extract only node id for better reference
    // e.g. full element id = "flowchart-c1-205" will map to "c1"
    const nodeIds = data.nodes.map((n)=>{
        if (n.startsWith("flowchart-")) {
            return n.split("-")[1];
        }
        return n;
    });
    // Get position
    const el = containerEl.querySelector("[id='".concat(data.id, "']"));
    if (!el) {
        throw new Error("SubGraph element not found");
    }
    const position = computeElementPosition(el, containerEl);
    // Get dimension
    const boundingBox = el.getBBox();
    const dimension = {
        width: boundingBox.width,
        height: boundingBox.height
    };
    const containerStyle = {};
    const labelStyle = {};
    const shapeEl = el.querySelector(":scope > rect, :scope > path, :scope > polygon, :scope > ellipse") || el.querySelector(".cluster > rect, .cluster > path, .cluster > polygon, .cluster > ellipse") || el.querySelector("rect, path, polygon, ellipse");
    applyStyleTextToStyles(el.getAttribute("style"), containerStyle, labelStyle);
    applyStyleTextToStyles(shapeEl === null || shapeEl === void 0 ? void 0 : shapeEl.getAttribute("style"), containerStyle, labelStyle);
    applyElementAttributesToContainerStyle(shapeEl, containerStyle);
    const labelEl = el.querySelector(".cluster-label text, .cluster-label tspan") || el.querySelector("text");
    applyStyleTextToLabelStyle(labelEl === null || labelEl === void 0 ? void 0 : labelEl.getAttribute("style"), labelStyle);
    applyElementAttributesToLabelStyle(labelEl, labelStyle);
    applyClassStyles(data.id, classes, containerStyle, labelStyle);
    (_data_classes = data.classes) === null || _data_classes === void 0 ? void 0 : _data_classes.forEach((classId)=>{
        applyClassStyles(classId, classes, containerStyle, labelStyle);
    });
    return {
        id: data.id,
        nodeIds,
        text: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["entityCodesToText"])(data.title),
        labelType: "text",
        ...position,
        ...dimension,
        containerStyle,
        labelStyle
    };
};
const parseVertex = (vertex, containerEl, classes)=>{
    var _node_parentElement, _vertex_styles;
    // Find Vertex element
    const node = containerEl.querySelector('[id*="'.concat(vertex.domId, '"]'));
    if (!node) {
        return undefined;
    }
    // Check if Vertex attached with link
    let link;
    if (((_node_parentElement = node.parentElement) === null || _node_parentElement === void 0 ? void 0 : _node_parentElement.tagName.toLowerCase()) === "a") {
        link = node.parentElement.getAttribute("xlink:href");
    }
    // Get position
    const position = computeElementPosition(link ? node.parentElement : node, containerEl);
    // Get dimension
    const boundingBox = node.getBBox();
    const dimension = {
        width: boundingBox.width,
        height: boundingBox.height
    };
    // Extract style
    const containerStyle = {};
    const labelStyle = {};
    if (vertex.classes && classes instanceof Map) {
        (Array.isArray(vertex.classes) ? vertex.classes : [
            vertex.classes
        ]).forEach((classId)=>{
            applyClassStyles(classId, classes, containerStyle, labelStyle);
        });
    }
    (_vertex_styles = vertex.styles) === null || _vertex_styles === void 0 ? void 0 : _vertex_styles.forEach((styleText)=>{
        applyStyleTextToStyles(styleText, containerStyle, labelStyle);
    });
    const shapeEl = node.querySelector(".label-container");
    applyStyleTextToStyles(shapeEl === null || shapeEl === void 0 ? void 0 : shapeEl.getAttribute("style"), containerStyle, labelStyle);
    applyElementAttributesToContainerStyle(shapeEl, containerStyle);
    const labelElements = Array.from(node.querySelectorAll(".label, .nodeLabel, .label text, .label tspan, .label span, .label div"));
    labelElements.forEach((element)=>{
        applyStyleTextToLabelStyle(element.getAttribute("style"), labelStyle);
        applyElementAttributesToLabelStyle(element, labelStyle);
    });
    return {
        id: vertex.id,
        labelType: vertex.labelType,
        text: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["entityCodesToText"])(vertex.text || ""),
        type: vertex.type,
        link: link || undefined,
        ...position,
        ...dimension,
        containerStyle,
        labelStyle
    };
};
const parseEdge = (edge, edgeIndex, containerEl)=>{
    // Find edge element
    const node = containerEl.querySelector('[id*="'.concat(edge.id, '"]'));
    if (!node) {
        throw new Error("Edge element not found");
    }
    // Compute edge position data
    const position = computeElementPosition(node, containerEl);
    const edgePositionData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["computeEdgePositions"])(node, position);
    // Remove irrelevant properties
    edge.length = undefined;
    return {
        ...edge,
        ...edgePositionData,
        text: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["entityCodesToText"])(edge.text)
    };
};
// Compute element position
const computeElementPosition = (el, containerEl)=>{
    var _el_parentElement;
    if (!el) {
        throw new Error("Element not found");
    }
    let root = (_el_parentElement = el.parentElement) === null || _el_parentElement === void 0 ? void 0 : _el_parentElement.parentElement;
    const childElement = el.childNodes[0];
    let childPosition = {
        x: 0,
        y: 0
    };
    if (childElement) {
        const { transformX, transformY } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getTransformAttr"])(childElement);
        const boundingBox = childElement.getBBox();
        childPosition = {
            x: Number(childElement.getAttribute("x")) || transformX + boundingBox.x || 0,
            y: Number(childElement.getAttribute("y")) || transformY + boundingBox.y || 0
        };
    }
    const { transformX, transformY } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getTransformAttr"])(el);
    const position = {
        x: transformX + childPosition.x,
        y: transformY + childPosition.y
    };
    while(root && root.id !== containerEl.id){
        if (root.classList.value === "root" && root.hasAttribute("transform")) {
            const { transformX, transformY } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getTransformAttr"])(root);
            position.x += transformX;
            position.y += transformY;
        }
        root = root.parentElement;
    }
    return position;
};
const parseMermaidFlowChartDiagram = (db, containerEl)=>{
    // Get mermaid parsed data from the diagram's database (Mermaid v11 API)
    const verticesData = db.getVertices();
    const edgesData = db.getEdges();
    const subGraphsData = db.getSubGraphs();
    const classesData = db.getClasses();
    // Parse vertices
    const vertices = {};
    // Normalize classesData - it can be a Map or empty object {}
    const normalizedClasses = classesData instanceof Map ? classesData : {};
    // In v11, getVertices() returns a Map
    if (verticesData instanceof Map) {
        verticesData.forEach((vertex, id)=>{
            vertices[id] = parseVertex(vertex, containerEl, normalizedClasses);
        });
    } else if (typeof verticesData === "object" && verticesData !== null) {
        // Fallback for object-based return
        Object.entries(verticesData).forEach((param)=>{
            let [id, vertex] = param;
            vertices[id] = parseVertex(vertex, containerEl, normalizedClasses);
        });
    }
    // Track the count of edges based on the edge id
    const edgeCountMap = new Map();
    const edges = (Array.isArray(edgesData) ? edgesData : []).map((edge)=>{
        // Filter out edges not found in the DOM
        if (!containerEl.querySelector('[id*="'.concat(edge.id, '"]'))) {
            return null;
        }
        // Calculate index for edges between the same two nodes
        const edgeMapKey = "".concat(edge.start, "-").concat(edge.end);
        const count = edgeCountMap.get(edgeMapKey) || 0;
        edgeCountMap.set(edgeMapKey, count + 1);
        return parseEdge(edge, count, containerEl);
    }).filter((edge)=>edge !== null && edge.reflectionPoints.length > 1);
    const subGraphs = (Array.isArray(subGraphsData) ? subGraphsData : []).map((subgraph)=>{
        return parseSubGraph(subgraph, containerEl, normalizedClasses);
    });
    return {
        type: "flowchart",
        subGraphs,
        vertices,
        edges
    };
}; //# sourceMappingURL=flowchart.js.map
}),
"[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/elementSkeleton.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "createArrowSkeletion": ()=>createArrowSkeletion,
    "createArrowSkeletonFromSVG": ()=>createArrowSkeletonFromSVG,
    "createContainerSkeletonFromSVG": ()=>createContainerSkeletonFromSVG,
    "createLineSkeletonFromSVG": ()=>createLineSkeletonFromSVG,
    "createTextSkeleton": ()=>createTextSkeleton,
    "createTextSkeletonFromSVG": ()=>createTextSkeletonFromSVG
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/constants.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parser/cssUtils.js [app-client] (ecmascript)");
;
;
;
const createArrowSkeletonFromSVG = (arrowNode, opts)=>{
    const arrow = {};
    if (opts === null || opts === void 0 ? void 0 : opts.label) {
        arrow.label = {
            text: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["entityCodesToText"])(opts.label),
            fontSize: 16
        };
    }
    const tagName = arrowNode.tagName;
    if (tagName === "line") {
        arrow.startX = Number(arrowNode.getAttribute("x1"));
        arrow.startY = Number(arrowNode.getAttribute("y1"));
        arrow.endX = Number(arrowNode.getAttribute("x2"));
        arrow.endY = Number(arrowNode.getAttribute("y2"));
    } else if (tagName === "path") {
        const dAttr = arrowNode.getAttribute("d");
        if (!dAttr) {
            throw new Error('Path element does not contain a "d" attribute');
        }
        // Split the d attribute based on M (Move To)  and C (Curve) commands
        const commands = dAttr.split(/(?=[LC])/);
        const startPosition = commands[0].substring(1).split(",").map((coord)=>parseFloat(coord));
        const points = [];
        commands.forEach((command)=>{
            const currPoints = command.substring(1).trim().split(" ").map((pos)=>{
                const [x, y] = pos.split(",");
                return [
                    parseFloat(x) - startPosition[0],
                    parseFloat(y) - startPosition[1]
                ];
            });
            points.push(...currPoints);
        });
        const endPosition = points[points.length - 1];
        arrow.startX = startPosition[0];
        arrow.startY = startPosition[1];
        arrow.endX = endPosition[0];
        arrow.endY = endPosition[1];
        arrow.points = points;
    }
    if (opts === null || opts === void 0 ? void 0 : opts.label) {
        // In mermaid the text is positioned above arrow but in Excalidraw
        // its postioned on the arrow hence the elements below it might look cluttered so shifting the arrow by an offset of 10px
        const offset = 10;
        arrow.startY = arrow.startY - offset;
        arrow.endY = arrow.endY - offset;
    }
    const strokeAttr = arrowNode.getAttribute("stroke");
    const strokeColor = (strokeAttr && strokeAttr !== "none" ? strokeAttr : "") || getComputedStyle(arrowNode).stroke || "";
    arrow.strokeColor = strokeColor ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(strokeColor) : null;
    arrow.strokeWidth = Number(arrowNode.getAttribute("stroke-width"));
    arrow.type = "arrow";
    arrow.strokeStyle = (opts === null || opts === void 0 ? void 0 : opts.strokeStyle) || "solid";
    arrow.startArrowhead = (opts === null || opts === void 0 ? void 0 : opts.startArrowhead) || null;
    arrow.endArrowhead = (opts === null || opts === void 0 ? void 0 : opts.endArrowhead) || null;
    return arrow;
};
const createArrowSkeletion = (startX, startY, endX, endY, opts)=>{
    const arrow = {};
    arrow.type = "arrow";
    arrow.startX = startX;
    arrow.startY = startY;
    arrow.endX = endX;
    arrow.endY = endY;
    Object.assign(arrow, {
        ...opts
    });
    return arrow;
};
const createTextSkeleton = (x, y, text, opts)=>{
    const textElement = {
        type: "text",
        x,
        y,
        text,
        width: (opts === null || opts === void 0 ? void 0 : opts.width) || 20,
        height: (opts === null || opts === void 0 ? void 0 : opts.height) || 20,
        fontSize: (opts === null || opts === void 0 ? void 0 : opts.fontSize) || __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_FONT_SIZE"],
        id: opts === null || opts === void 0 ? void 0 : opts.id,
        color: opts === null || opts === void 0 ? void 0 : opts.color,
        groupId: opts === null || opts === void 0 ? void 0 : opts.groupId,
        metadata: opts === null || opts === void 0 ? void 0 : opts.metadata
    };
    return textElement;
};
const createTextSkeletonFromSVG = (textNode, text, opts)=>{
    const node = {};
    const x = Number(textNode.getAttribute("x"));
    const y = Number(textNode.getAttribute("y"));
    node.type = "text";
    node.text = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["entityCodesToText"])(text);
    if (opts === null || opts === void 0 ? void 0 : opts.id) {
        node.id = opts.id;
    }
    if (opts === null || opts === void 0 ? void 0 : opts.groupId) {
        node.groupId = opts.groupId;
    }
    const boundingBox = textNode.getBBox();
    node.width = boundingBox.width;
    node.height = boundingBox.height;
    node.x = x - boundingBox.width / 2;
    node.y = y;
    const fontSize = parseInt(getComputedStyle(textNode).fontSize);
    node.fontSize = fontSize;
    node.color = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveElementTextColor"])(textNode);
    return node;
};
const createContainerSkeletonFromSVG = function(node, type) {
    let opts = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    const container = {};
    container.type = type;
    const { label, subtype, id, groupId } = opts;
    container.id = id;
    if (groupId) {
        container.groupId = groupId;
    }
    if (label) {
        container.label = {
            text: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["entityCodesToText"])(label.text),
            fontSize: 16,
            textAlign: label === null || label === void 0 ? void 0 : label.textAlign,
            verticalAlign: label === null || label === void 0 ? void 0 : label.verticalAlign
        };
    }
    const boundingBox = node.getBBox();
    container.x = boundingBox.x;
    container.y = boundingBox.y;
    container.width = boundingBox.width;
    container.height = boundingBox.height;
    container.subtype = subtype;
    switch(subtype){
        case "highlight":
            const bgColor = node.getAttribute("fill");
            if (bgColor) {
                container.bgColor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(bgColor);
            }
            break;
        case "note":
            container.strokeStyle = "dashed";
            break;
    }
    return container;
};
const createLineSkeletonFromSVG = (lineNode, startX, startY, endX, endY, opts)=>{
    const line = {};
    line.startX = startX;
    line.startY = startY;
    line.endX = endX;
    if (opts === null || opts === void 0 ? void 0 : opts.groupId) {
        line.groupId = opts.groupId;
    }
    if (opts === null || opts === void 0 ? void 0 : opts.id) {
        line.id = opts.id;
    }
    // Make sure lines don't overlap with the nodes, in mermaid it overlaps but isn't visible as its pushed back and containers are non transparent
    line.endY = endY;
    const strokeColor = lineNode.getAttribute("stroke");
    line.strokeColor = strokeColor ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(strokeColor) : null;
    line.strokeWidth = Number(lineNode.getAttribute("stroke-width"));
    line.type = "line";
    return line;
}; //# sourceMappingURL=elementSkeleton.js.map
}),
"[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parser/sequence.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "parseMermaidSequenceDiagram": ()=>parseMermaidSequenceDiagram
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/constants.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/node_modules/nanoid/index.browser.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/elementSkeleton.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parser/cssUtils.js [app-client] (ecmascript)");
;
;
;
;
// Currently mermaid supported these 6 arrow types, the names are taken from mermaidParser.LINETYPE
const SEQUENCE_ARROW_TYPES = {
    0: "SOLID",
    1: "DOTTED",
    3: "SOLID_CROSS",
    4: "DOTTED_CROSS",
    5: "SOLID_OPEN",
    6: "DOTTED_OPEN",
    24: "SOLID_POINT",
    25: "DOTTED_POINT"
};
const MESSAGE_TYPE = {
    SOLID: 0,
    DOTTED: 1,
    NOTE: 2,
    SOLID_CROSS: 3,
    DOTTED_CROSS: 4,
    SOLID_OPEN: 5,
    DOTTED_OPEN: 6,
    LOOP_START: 10,
    LOOP_END: 11,
    ALT_START: 12,
    ALT_ELSE: 13,
    ALT_END: 14,
    OPT_START: 15,
    OPT_END: 16,
    ACTIVE_START: 17,
    ACTIVE_END: 18,
    PAR_START: 19,
    PAR_AND: 20,
    PAR_END: 21,
    RECT_START: 22,
    RECT_END: 23,
    SOLID_POINT: 24,
    DOTTED_POINT: 25,
    AUTONUMBER: 26,
    CRITICAL_START: 27,
    CRITICAL_OPTION: 28,
    CRITICAL_END: 29,
    BREAK_START: 30,
    BREAK_END: 31,
    PAR_OVER_START: 32
};
const getStrokeStyle = (type)=>{
    let strokeStyle;
    switch(type){
        case MESSAGE_TYPE.SOLID:
        case MESSAGE_TYPE.SOLID_CROSS:
        case MESSAGE_TYPE.SOLID_OPEN:
        case MESSAGE_TYPE.SOLID_POINT:
            strokeStyle = "solid";
            break;
        case MESSAGE_TYPE.DOTTED:
        case MESSAGE_TYPE.DOTTED_CROSS:
        case MESSAGE_TYPE.DOTTED_OPEN:
        case MESSAGE_TYPE.DOTTED_POINT:
            strokeStyle = "dotted";
            break;
        default:
            strokeStyle = "solid";
            break;
    }
    return strokeStyle;
};
const attachSequenceNumberToArrow = (node, arrow)=>{
    var _node_nextElementSibling;
    const showSequenceNumber = !!((_node_nextElementSibling = node.nextElementSibling) === null || _node_nextElementSibling === void 0 ? void 0 : _node_nextElementSibling.classList.contains("sequenceNumber"));
    if (showSequenceNumber) {
        var _node_nextElementSibling1;
        const text = (_node_nextElementSibling1 = node.nextElementSibling) === null || _node_nextElementSibling1 === void 0 ? void 0 : _node_nextElementSibling1.textContent;
        if (!text) {
            throw new Error("sequence number not present");
        }
        const height = 30;
        const yOffset = height / 2;
        const xOffset = 10;
        const sequenceNumber = {
            type: "rectangle",
            x: arrow.startX - xOffset,
            y: arrow.startY - yOffset,
            label: {
                text,
                fontSize: 14
            },
            bgColor: "#e9ecef",
            height,
            subtype: "sequence"
        };
        Object.assign(arrow, {
            sequenceNumber
        });
    }
};
const createActorSymbol = (rootNode, text, opts)=>{
    if (!rootNode) {
        throw "root node not found";
    }
    const groupId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])();
    const children = Array.from(rootNode.children);
    const nodeElements = [];
    children.forEach((child, index)=>{
        const id = "".concat(opts === null || opts === void 0 ? void 0 : opts.id, "-").concat(index);
        let ele;
        switch(child.tagName){
            case "line":
                const startX = Number(child.getAttribute("x1"));
                const startY = Number(child.getAttribute("y1"));
                const endX = Number(child.getAttribute("x2"));
                const endY = Number(child.getAttribute("y2"));
                ele = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createLineSkeletonFromSVG"])(child, startX, startY, endX, endY, {
                    groupId,
                    id
                });
                break;
            case "text":
                ele = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createTextSkeletonFromSVG"])(child, text, {
                    groupId,
                    id
                });
                break;
            case "circle":
                ele = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContainerSkeletonFromSVG"])(child, "ellipse", {
                    label: child.textContent ? {
                        text: child.textContent
                    } : undefined,
                    groupId,
                    id
                });
            default:
                ele = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContainerSkeletonFromSVG"])(child, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SVG_TO_SHAPE_MAPPER"][child.tagName], {
                    label: child.textContent ? {
                        text: child.textContent
                    } : undefined,
                    groupId,
                    id
                });
        }
        nodeElements.push(ele);
    });
    return nodeElements;
};
const applyRectStyles = (container, rect)=>{
    const fill = rect.getAttribute("fill");
    const stroke = rect.getAttribute("stroke");
    const strokeWidth = rect.getAttribute("stroke-width");
    const dashArray = rect.getAttribute("stroke-dasharray");
    if (fill && fill !== "none") {
        container.bgColor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(fill);
    }
    if (stroke && stroke !== "none") {
        container.strokeColor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(stroke);
    }
    if (strokeWidth) {
        container.strokeWidth = Number(strokeWidth);
    }
    if (dashArray && dashArray.trim()) {
        container.strokeStyle = "dashed";
    }
};
const parseActor = (actors, containerEl)=>{
    const actorTopNodes = Array.from(containerEl.querySelectorAll(".actor-top"));
    const actorBottomNodes = Array.from(containerEl.querySelectorAll(".actor-bottom"));
    const nodes = [];
    const lines = [];
    const actorMap = {};
    const actorList = actors instanceof Map ? Array.from(actors.values()) : Object.values(actors);
    const actorLineNodes = Array.from(containerEl.querySelectorAll(".actor-line"));
    const resolveActorLineNode = (actor, topRootNode)=>{
        var _topRootNode_parentElement;
        const actorName = actor.name;
        const actorLineNode = actorLineNodes.find((lineNode)=>lineNode.getAttribute("name") === actorName);
        if (actorLineNode) {
            return actorLineNode;
        }
        // Fallback to DOM traversal in case Mermaid changes actor line markup/class.
        const candidateNode = actor.type === "participant" ? (_topRootNode_parentElement = topRootNode.parentElement) === null || _topRootNode_parentElement === void 0 ? void 0 : _topRootNode_parentElement.previousElementSibling : topRootNode.previousElementSibling;
        if (!candidateNode) {
            return null;
        }
        if (candidateNode.tagName === "line") {
            return candidateNode;
        }
        return candidateNode.querySelector("line");
    };
    actorList.forEach((actor)=>{
        const topRootNode = actorTopNodes.find((actorNode)=>actorNode.getAttribute("name") === actor.name);
        const bottomRootNode = actorBottomNodes.find((actorNode)=>actorNode.getAttribute("name") === actor.name);
        if (!topRootNode || !bottomRootNode) {
            throw "root not found";
        }
        const text = actor.description;
        if (actor.type === "participant") {
            // creating top actor node element
            const topNodeElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContainerSkeletonFromSVG"])(topRootNode, "rectangle", {
                id: "".concat(actor.name, "-top"),
                label: {
                    text
                },
                subtype: "actor"
            });
            applyRectStyles(topNodeElement, topRootNode);
            if (!topNodeElement) {
                throw "Top Node element not found!";
            }
            nodes.push([
                topNodeElement
            ]);
            // creating bottom actor node element
            const bottomNodeElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContainerSkeletonFromSVG"])(bottomRootNode, "rectangle", {
                id: "".concat(actor.name, "-bottom"),
                label: {
                    text
                },
                subtype: "actor"
            });
            actorMap[actor.name] = {
                topId: "".concat(actor.name, "-top"),
                bottomId: "".concat(actor.name, "-bottom"),
                bindType: "rectangle"
            };
            applyRectStyles(bottomNodeElement, bottomRootNode);
            nodes.push([
                bottomNodeElement
            ]);
            const lineNode = resolveActorLineNode(actor, topRootNode);
            if ((lineNode === null || lineNode === void 0 ? void 0 : lineNode.tagName) !== "line") {
                throw "Line not found";
            }
            const startX = Number(lineNode.getAttribute("x1"));
            if (!topNodeElement.height) {
                throw "Top node element height is null";
            }
            const startY = topNodeElement.y + topNodeElement.height;
            // Make sure lines don't overlap with the nodes, in mermaid it overlaps but isn't visible as its pushed back and containers are non transparent
            const endY = bottomNodeElement.y;
            const endX = Number(lineNode.getAttribute("x2"));
            const line = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createLineSkeletonFromSVG"])(lineNode, startX, startY, endX, endY);
            lines.push(line);
        } else if (actor.type === "actor") {
            const topNodeElement = createActorSymbol(topRootNode, text, {
                id: "".concat(actor.name, "-top")
            });
            nodes.push(topNodeElement);
            const bottomNodeElement = createActorSymbol(bottomRootNode, text, {
                id: "".concat(actor.name, "-bottom")
            });
            nodes.push(bottomNodeElement);
            const lineNode = resolveActorLineNode(actor, topRootNode);
            if ((lineNode === null || lineNode === void 0 ? void 0 : lineNode.tagName) !== "line") {
                throw "Line not found";
            }
            const startX = Number(lineNode.getAttribute("x1"));
            const startY = Number(lineNode.getAttribute("y1"));
            const endX = Number(lineNode.getAttribute("x2"));
            // Make sure lines don't overlap with the nodes, in mermaid it overlaps but isn't visible as its pushed back and containers are non transparent
            const bottomEllipseNode = bottomNodeElement.find((node)=>node.type === "ellipse");
            if (bottomEllipseNode) {
                const endY = bottomEllipseNode.y;
                const line = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createLineSkeletonFromSVG"])(lineNode, startX, startY, endX, endY);
                lines.push(line);
            }
            const topEllipseNode = topNodeElement.find((node)=>node.type === "ellipse");
            const bottomEllipseActorNode = bottomNodeElement.find((node)=>node.type === "ellipse");
            if ((topEllipseNode === null || topEllipseNode === void 0 ? void 0 : topEllipseNode.id) && (bottomEllipseActorNode === null || bottomEllipseActorNode === void 0 ? void 0 : bottomEllipseActorNode.id)) {
                actorMap[actor.name] = {
                    topId: topEllipseNode.id,
                    bottomId: bottomEllipseActorNode.id,
                    bindType: "ellipse"
                };
            }
        }
    });
    return {
        nodes,
        lines,
        actorMap
    };
};
const computeArrows = (messages, containerEl, actorMap)=>{
    const arrows = [];
    const arrowNodes = Array.from(containerEl.querySelectorAll('[class*="messageLine"]'));
    const supportedMessageTypes = Object.keys(SEQUENCE_ARROW_TYPES);
    const arrowMessages = messages.filter((message)=>supportedMessageTypes.includes(message.type.toString()));
    arrowNodes.forEach((arrowNode, index)=>{
        const message = arrowMessages[index];
        const messageType = SEQUENCE_ARROW_TYPES[message.type];
        const arrow = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createArrowSkeletonFromSVG"])(arrowNode, {
            label: message === null || message === void 0 ? void 0 : message.message,
            strokeStyle: getStrokeStyle(message.type),
            endArrowhead: messageType === "SOLID_OPEN" || messageType === "DOTTED_OPEN" ? null : "arrow"
        });
        // Attach to actors if available
        const from = actorMap[message.from];
        const to = actorMap[message.to];
        if ((from === null || from === void 0 ? void 0 : from.topId) && (to === null || to === void 0 ? void 0 : to.topId)) {
            arrow.start = {
                type: from.bindType || "rectangle",
                id: from.topId
            };
            arrow.end = {
                type: to.bindType || "rectangle",
                id: to.topId
            };
        }
        attachSequenceNumberToArrow(arrowNode, arrow);
        arrows.push(arrow);
    });
    return arrows;
};
const computeNotes = (messages, containerEl)=>{
    const noteNodes = Array.from(containerEl.querySelectorAll(".note")).map((node)=>node.parentElement);
    const noteText = messages.filter((message)=>message.type === MESSAGE_TYPE.NOTE);
    const notes = [];
    noteNodes.forEach((node, index)=>{
        if (!node) {
            return;
        }
        const rect = node.firstChild;
        const text = noteText[index].message;
        const note = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContainerSkeletonFromSVG"])(rect, "rectangle", {
            label: {
                text
            },
            subtype: "note"
        });
        const fill = rect.getAttribute("fill");
        const stroke = rect.getAttribute("stroke");
        const strokeWidth = rect.getAttribute("stroke-width");
        const dashArray = rect.getAttribute("stroke-dasharray");
        if (fill && fill !== "none") {
            note.bgColor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(fill);
        }
        if (stroke && stroke !== "none") {
            note.strokeColor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(stroke);
        }
        if (strokeWidth) {
            note.strokeWidth = Number(strokeWidth);
        }
        if (dashArray && dashArray.trim()) {
            note.strokeStyle = "dashed";
        }
        notes.push(note);
    });
    return notes;
};
const parseActivations = (containerEl)=>{
    const activationNodes = Array.from(containerEl.querySelectorAll("[class*=activation]"));
    const activations = [];
    activationNodes.forEach((node)=>{
        const rect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContainerSkeletonFromSVG"])(node, "rectangle", {
            label: {
                text: ""
            },
            subtype: "activation"
        });
        const applyRectStyles = ()=>{
            const fill = node.getAttribute("fill");
            const stroke = node.getAttribute("stroke");
            const strokeWidth = node.getAttribute("stroke-width");
            const dashArray = node.getAttribute("stroke-dasharray");
            if (fill && fill !== "none") {
                rect.bgColor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(fill);
            }
            if (stroke && stroke !== "none") {
                rect.strokeColor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(stroke);
            }
            if (strokeWidth) {
                rect.strokeWidth = Number(strokeWidth);
            }
            if (dashArray && dashArray.trim()) {
                rect.strokeStyle = "dashed";
            }
        };
        applyRectStyles();
        activations.push(rect);
    });
    return activations;
};
const parseLoops = (messages, containerEl)=>{
    const lineNodes = Array.from(containerEl.querySelectorAll(".loopLine"));
    const lines = [];
    const texts = [];
    const nodes = [];
    lineNodes.forEach((node)=>{
        const startX = Number(node.getAttribute("x1"));
        const startY = Number(node.getAttribute("y1"));
        const endX = Number(node.getAttribute("x2"));
        const endY = Number(node.getAttribute("y2"));
        const line = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createLineSkeletonFromSVG"])(node, startX, startY, endX, endY);
        line.strokeStyle = "dotted";
        line.strokeColor = "#adb5bd";
        line.strokeWidth = 2;
        lines.push(line);
    });
    const loopTextNodes = Array.from(containerEl.querySelectorAll(".loopText"));
    const criticalMessages = messages.filter((message)=>message.type === MESSAGE_TYPE.CRITICAL_START).map((message)=>message.message);
    loopTextNodes.forEach((node)=>{
        var _text_match;
        const text = node.textContent || "";
        const textElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createTextSkeletonFromSVG"])(node, text);
        // The text is rendered between [ ] in DOM hence getting the text excluding the [ ]
        const rawText = ((_text_match = text.match(/\[(.*?)\]/)) === null || _text_match === void 0 ? void 0 : _text_match[1]) || "";
        const isCritical = criticalMessages.includes(rawText);
        // For critical label the coordinates are not accurate in mermaid as there is
        // no padding left hence shifting the text next to critical label by 16px (font size)
        if (isCritical) {
            textElement.x += 16;
        }
        texts.push(textElement);
    });
    const labelBoxes = Array.from(containerEl === null || containerEl === void 0 ? void 0 : containerEl.querySelectorAll(".labelBox"));
    const labelTextNode = Array.from(containerEl === null || containerEl === void 0 ? void 0 : containerEl.querySelectorAll(".labelText"));
    labelBoxes.forEach((labelBox, index)=>{
        var _labelTextNode_index;
        const text = ((_labelTextNode_index = labelTextNode[index]) === null || _labelTextNode_index === void 0 ? void 0 : _labelTextNode_index.textContent) || "";
        const container = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContainerSkeletonFromSVG"])(labelBox, "rectangle", {
            label: {
                text
            }
        });
        container.strokeColor = "#adb5bd";
        container.bgColor = "#e9ecef";
        // So width is calculated based on label
        container.width = undefined;
        nodes.push(container);
    });
    return {
        lines,
        texts,
        nodes
    };
};
const computeHighlights = (containerEl)=>{
    const rects = Array.from(containerEl.querySelectorAll(".rect"))// Only drawing specifically for highlights as the same selector is for grouping as well. For grouping we
    // draw it ourselves
    .filter((node)=>{
        var _node_parentElement;
        return ((_node_parentElement = node.parentElement) === null || _node_parentElement === void 0 ? void 0 : _node_parentElement.tagName) !== "g";
    });
    const nodes = [];
    rects.forEach((rect)=>{
        const node = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContainerSkeletonFromSVG"])(rect, "rectangle", {
            label: {
                text: ""
            },
            subtype: "highlight"
        });
        nodes.push(node);
    });
    return nodes;
};
const parseMermaidSequenceDiagram = (diagram, containerEl)=>{
    // Mermaid already parsed the diagram when creating `diagram`.
    // Re-parsing here can duplicate sequence state (notably boxed participants).
    const mermaidParser = diagram.db;
    const nodes = [];
    const rawGroups = mermaidParser.getBoxes();
    // Clean CSS values from groups to remove !important declarations
    const groups = rawGroups.map((group)=>({
            ...group,
            fill: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(group.fill || "")
        }));
    const bgHightlights = computeHighlights(containerEl);
    const actorData = mermaidParser.getActors();
    const { nodes: actors, lines, actorMap } = parseActor(actorData, containerEl);
    const messages = mermaidParser.getMessages();
    const arrows = computeArrows(messages, containerEl, actorMap);
    const notes = computeNotes(messages, containerEl);
    const activations = parseActivations(containerEl);
    const loops = parseLoops(messages, containerEl);
    nodes.push(bgHightlights);
    nodes.push(...actors);
    nodes.push(notes);
    nodes.push(activations);
    return {
        type: "sequence",
        lines,
        arrows,
        nodes,
        loops,
        groups
    };
}; //# sourceMappingURL=sequence.js.map
}),
"[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parser/class.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "parseMermaidClassDiagram": ()=>parseMermaidClassDiagram
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/node_modules/nanoid/index.browser.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/elementSkeleton.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parser/cssUtils.js [app-client] (ecmascript)");
;
;
;
;
const parseStyleStrings = (styles)=>{
    const styleObj = {};
    if (!styles) {
        return styleObj;
    }
    styles.forEach((style)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseCSSDeclarations"])(style).forEach((param)=>{
            let { property, value } = param;
            if (property && value) {
                styleObj[property] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(value);
            }
        });
    });
    return styleObj;
};
// Taken from mermaidParser.relationType
const RELATION_TYPE = {
    AGGREGATION: 0,
    EXTENSION: 1,
    COMPOSITION: 2,
    DEPENDENCY: 3,
    LOLLIPOP: 4
};
// Taken from mermaidParser.lineType
const LINE_TYPE = {
    LINE: 0,
    DOTTED_LINE: 1
};
// This is the offset to update the arrow head postition for rendering in excalidraw as mermaid calculates the position until the start of arrowhead
const MERMAID_ARROW_HEAD_OFFSET = 16;
const getStrokeStyle = (type)=>{
    let lineType;
    switch(type){
        case LINE_TYPE.LINE:
            lineType = "solid";
            break;
        case LINE_TYPE.DOTTED_LINE:
            lineType = "dotted";
            break;
        default:
            lineType = "solid";
    }
    return lineType;
};
const getArrowhead = (type)=>{
    let arrowhead;
    switch(type){
        case RELATION_TYPE.AGGREGATION:
            arrowhead = "diamond_outline";
            break;
        case RELATION_TYPE.COMPOSITION:
            arrowhead = "diamond";
            break;
        case RELATION_TYPE.EXTENSION:
            arrowhead = "triangle_outline";
            break;
        case "none":
            arrowhead = null;
            break;
        case RELATION_TYPE.DEPENDENCY:
        default:
            arrowhead = "arrow";
            break;
    }
    return arrowhead;
};
const accumulateTranslation = (node, stopAt)=>{
    let tx = 0;
    let ty = 0;
    let current = node;
    while(current && current !== stopAt){
        const { transformX, transformY } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getTransformAttr"])(current);
        tx += transformX;
        ty += transformY;
        current = current.parentElement;
    }
    return {
        tx,
        ty
    };
};
const ARROWHEAD_OFFSET_SHAPES = new Set([
    "triangle_outline",
    "diamond",
    "diamond_outline"
]);
const simplifyRoutePoints = function(points) {
    let tolerance = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0.5;
    if (points.length <= 2) {
        return [
            ...points
        ];
    }
    const simplifiedPoints = [
        points[0]
    ];
    for(let index = 1; index < points.length - 1; index++){
        const previousPoint = simplifiedPoints[simplifiedPoints.length - 1];
        const currentPoint = points[index];
        const nextPoint = points[index + 1];
        const baseX = nextPoint.x - previousPoint.x;
        const baseY = nextPoint.y - previousPoint.y;
        const baseLength = Math.hypot(baseX, baseY);
        if (!baseLength) {
            continue;
        }
        const areaTwice = Math.abs(baseX * (currentPoint.y - previousPoint.y) - baseY * (currentPoint.x - previousPoint.x));
        const distanceFromSegment = areaTwice / baseLength;
        const projection = ((currentPoint.x - previousPoint.x) * baseX + (currentPoint.y - previousPoint.y) * baseY) / (baseLength * baseLength);
        if (distanceFromSegment <= tolerance && projection >= -tolerance && projection <= 1 + tolerance) {
            continue;
        }
        simplifiedPoints.push(currentPoint);
    }
    simplifiedPoints.push(points[points.length - 1]);
    return simplifiedPoints;
};
const getEdgeRoutePoints = (edgePath)=>{
    const routePoints = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dedupeConsecutivePoints"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDecodedEdgePoints"])(edgePath).map((point)=>[
            point.x,
            point.y
        ])).map((param)=>{
        let [x, y] = param;
        return {
            x,
            y
        };
    });
    const renderedPathCoordinates = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPathCoordinates"])(edgePath);
    if (renderedPathCoordinates && routePoints.length >= 2) {
        routePoints[0] = {
            x: renderedPathCoordinates.startX,
            y: renderedPathCoordinates.startY
        };
        routePoints[routePoints.length - 1] = {
            x: renderedPathCoordinates.endX,
            y: renderedPathCoordinates.endY
        };
    }
    return simplifyRoutePoints(routePoints);
};
const movePointAwayFromAdjacent = (point, adjacentPoint, distance)=>{
    const dx = point.x - adjacentPoint.x;
    const dy = point.y - adjacentPoint.y;
    const magnitude = Math.hypot(dx, dy);
    if (!magnitude) {
        return point;
    }
    return {
        x: point.x + dx / magnitude * distance,
        y: point.y + dy / magnitude * distance
    };
};
const setArrowRoutePoints = (arrow, points)=>{
    const dedupedPoints = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dedupeConsecutivePoints"])(points.map((point)=>[
            point.x,
            point.y
        ])).map((param)=>{
        let [x, y] = param;
        return {
            x,
            y
        };
    });
    if (dedupedPoints.length < 2) {
        throw new Error("Arrow route must contain at least two points");
    }
    const startPoint = dedupedPoints[0];
    const endPoint = dedupedPoints[dedupedPoints.length - 1];
    arrow.startX = startPoint.x;
    arrow.startY = startPoint.y;
    arrow.endX = endPoint.x;
    arrow.endY = endPoint.y;
    arrow.points = dedupedPoints.map((point)=>[
            point.x - startPoint.x,
            point.y - startPoint.y
        ]);
};
const adjustArrowPosition = (arrow)=>{
    var _arrow_points;
    const routePoints = (_arrow_points = arrow.points) === null || _arrow_points === void 0 ? void 0 : _arrow_points.map((param)=>{
        let [x, y] = param;
        return {
            x: arrow.startX + x,
            y: arrow.startY + y
        };
    }).filter((point)=>Number.isFinite(point.x) && Number.isFinite(point.y));
    if (!routePoints || routePoints.length < 2) {
        return arrow;
    }
    const updatedPoints = [
        ...routePoints
    ];
    const shouldUpdateStartArrowhead = !!arrow.startArrowhead && ARROWHEAD_OFFSET_SHAPES.has(arrow.startArrowhead);
    const shouldUpdateEndArrowhead = !!arrow.endArrowhead && ARROWHEAD_OFFSET_SHAPES.has(arrow.endArrowhead);
    if (!shouldUpdateStartArrowhead && !shouldUpdateEndArrowhead) {
        return arrow;
    }
    if (shouldUpdateStartArrowhead) {
        updatedPoints[0] = movePointAwayFromAdjacent(updatedPoints[0], updatedPoints[1], MERMAID_ARROW_HEAD_OFFSET);
    }
    if (shouldUpdateEndArrowhead) {
        const lastIndex = updatedPoints.length - 1;
        updatedPoints[lastIndex] = movePointAwayFromAdjacent(updatedPoints[lastIndex], updatedPoints[lastIndex - 1], MERMAID_ARROW_HEAD_OFFSET);
    }
    setArrowRoutePoints(arrow, updatedPoints);
    return arrow;
};
const applyPathStylingToArrow = (edgePath, arrow)=>{
    const strokeColor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(edgePath.getAttribute("stroke") || getComputedStyle(edgePath).stroke || "");
    const strokeWidth = parseFloat(edgePath.getAttribute("stroke-width") || getComputedStyle(edgePath).strokeWidth || "1");
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isValidCSSColor"])(strokeColor) && strokeColor !== "none") {
        arrow.strokeColor = strokeColor;
    }
    if (Number.isFinite(strokeWidth) && strokeWidth > 0) {
        arrow.strokeWidth = strokeWidth;
    }
};
const mergeEdgeRoutePoints = (edgePaths)=>{
    const mergedPoints = [];
    edgePaths.forEach((edgePath)=>{
        getEdgeRoutePoints(edgePath).forEach((point)=>{
            const previousPoint = mergedPoints[mergedPoints.length - 1];
            if (previousPoint && previousPoint.x === point.x && previousPoint.y === point.y) {
                return;
            }
            mergedPoints.push(point);
        });
    });
    return simplifyRoutePoints(mergedPoints);
};
const createArrowFromRoutePoints = (routePoints, primaryEdgePath, opts)=>{
    if (routePoints.length < 2) {
        throw new Error("Class diagram edge ".concat((primaryEdgePath === null || primaryEdgePath === void 0 ? void 0 : primaryEdgePath.id) || "<unknown>", " is missing usable path points"));
    }
    const startPoint = routePoints[0];
    const endPoint = routePoints[routePoints.length - 1];
    const arrow = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createArrowSkeletion"])(startPoint.x, startPoint.y, endPoint.x, endPoint.y, {
        id: (primaryEdgePath === null || primaryEdgePath === void 0 ? void 0 : primaryEdgePath.getAttribute("data-id")) || (primaryEdgePath === null || primaryEdgePath === void 0 ? void 0 : primaryEdgePath.id) || undefined,
        ...opts,
        points: routePoints.map((point)=>[
                point.x - startPoint.x,
                point.y - startPoint.y
            ])
    });
    if (primaryEdgePath) {
        applyPathStylingToArrow(primaryEdgePath, arrow);
    }
    return adjustArrowPosition(arrow);
};
const createPreservedRouteArrowFromEdgePaths = (edgePaths, opts)=>createArrowFromRoutePoints(mergeEdgeRoutePoints(edgePaths), edgePaths[0], opts);
// Standard class relations read better in Excalidraw as direct connections.
// Keep this separate from preserved-route arrows so we can remove/adjust this
// policy later without touching self-loops or note connectors.
const createStraightClassRelationArrowFromEdgePath = (edgePath, opts)=>{
    const routePoints = getEdgeRoutePoints(edgePath);
    return createArrowFromRoutePoints([
        routePoints[0],
        routePoints[routePoints.length - 1]
    ], edgePath, opts);
};
const createArrowFromEdgePath = (edgePath, opts)=>createPreservedRouteArrowFromEdgePaths([
        edgePath
    ], opts);
const getSelfRelationEdgePaths = (classId, containerEl)=>{
    const cyclicPathIds = [
        "".concat(classId, "-cyclic-special-1"),
        "".concat(classId, "-cyclic-special-mid"),
        "".concat(classId, "-cyclic-special-2")
    ];
    return cyclicPathIds.map((pathId)=>containerEl.querySelector('path[id="'.concat(pathId, '"][data-edge="true"]'))).filter((path)=>path !== null);
};
const getArrowRoutePoints = (arrow)=>{
    var _arrow_points;
    return ((_arrow_points = arrow.points) === null || _arrow_points === void 0 ? void 0 : _arrow_points.map((param)=>{
        let [x, y] = param;
        return {
            x: arrow.startX + x,
            y: arrow.startY + y
        };
    }).filter((point)=>Number.isFinite(point.x) && Number.isFinite(point.y))) || [];
};
const getSelfRelationTitlePosition = (arrow, side)=>{
    const routePoints = getArrowRoutePoints(arrow);
    if (routePoints.length < 2) {
        return null;
    }
    const isStart = side === "start";
    const endpoint = isStart ? routePoints[0] : routePoints[routePoints.length - 1];
    const adjacentPoint = isStart ? routePoints[1] : routePoints[routePoints.length - 2];
    const horizontalDirection = adjacentPoint.x === endpoint.x ? isStart ? -1 : 1 : Math.sign(adjacentPoint.x - endpoint.x);
    const verticalDirection = adjacentPoint.y === endpoint.y ? 1 : Math.sign(adjacentPoint.y - endpoint.y);
    return {
        x: endpoint.x + horizontalDirection * 20,
        y: endpoint.y + (verticalDirection >= 0 ? 12 : -28)
    };
};
const getClassTextSection = (textNode, classNode)=>{
    let current = textNode;
    while(current && current !== classNode){
        if (current.classList.contains("annotation-group")) {
            return "header";
        }
        if (current.classList.contains("label-group")) {
            return "header";
        }
        if (current.classList.contains("members-group")) {
            return "members";
        }
        if (current.classList.contains("methods-group")) {
            return "methods";
        }
        current = current.parentElement;
    }
    return "other";
};
const parseClasses = (classes, containerEl, lookUpDomId)=>{
    const nodes = [];
    const lines = [];
    const text = [];
    Object.values(classes).forEach((classNode)=>{
        const { domId, id: classId } = classNode;
        const groupId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])();
        const classStyles = parseStyleStrings(// @ts-ignore
        classNode.styles || classNode.cssStyles);
        // Mermaid v11 generates class groups with ids like "classId-<id>-<n>"
        // but the domId stored on the class might not exactly match. Try a
        // few fallbacks so we can find the correct group.
        let lookedUpId;
        try {
            lookedUpId = lookUpDomId ? lookUpDomId(classId) : undefined;
        } catch (e) {
            lookedUpId = undefined;
        }
        const findByPrefix = (id)=>{
            const regex = new RegExp("^classId-".concat(id, "(?:-|$)"));
            const all = Array.from(containerEl.querySelectorAll("[id]")).filter((el)=>regex.test(el.id));
            return all[0];
        };
        const domNode = lookedUpId && containerEl.querySelector("#".concat(lookedUpId)) || containerEl.querySelector("#".concat(domId)) || containerEl.querySelector("[data-id='".concat(classId, "']")) || findByPrefix(classId);
        if (!domNode) {
            throw Error("DOM Node with id ".concat(domId, " not found"));
        }
        // Prefer the explicit rect if present, otherwise fall back to the group bbox
        const containerSource = domNode.querySelector("rect") || domNode;
        const containerBBox = containerSource.getBBox();
        const { tx: containerTx, ty: containerTy } = accumulateTranslation(containerSource, containerEl);
        const container = {
            type: "rectangle",
            id: classId,
            groupId,
            x: containerBBox.x + containerTx,
            y: containerBBox.y + containerTy,
            width: containerBBox.width,
            height: containerBBox.height,
            metadata: {
                classId
            }
        };
        // Apply styles from rendered shape (fill/stroke/dash)
        const fill = containerSource.getAttribute("fill");
        const stroke = containerSource.getAttribute("stroke");
        const strokeWidth = containerSource.getAttribute("stroke-width");
        const dashArray = containerSource.getAttribute("stroke-dasharray");
        const computed = getComputedStyle(containerSource);
        // Only fall back to computed styles when an explicit attribute exists; otherwise leave undefined for defaults
        const resolvedFill = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(fill || classStyles.fill || (fill ? computed.fill : ""));
        const resolvedStroke = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(stroke || classStyles.stroke || (stroke ? computed.stroke : ""));
        const resolvedStrokeWidth = strokeWidth || classStyles["stroke-width"] || (strokeWidth ? computed.strokeWidth : "");
        const resolvedDash = dashArray || classStyles["stroke-dasharray"] || (dashArray ? computed.strokeDasharray === "none" ? "" : computed.strokeDasharray : "");
        const isMeaningfulColor = (value)=>{
            if (!value) {
                return false;
            }
            if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isValidCSSColor"])(value)) {
                return false;
            }
            const v = value.toLowerCase();
            return !(v === "none" || v === "transparent" || v === "rgba(0, 0, 0, 0)" || v === "black" || v === "#000" || v === "#000000" || v === "rgb(0, 0, 0)" || v === "rgba(0, 0, 0, 1)");
        };
        if (isMeaningfulColor(resolvedFill)) {
            container.bgColor = resolvedFill;
        } else {
            container.bgColor = undefined;
        }
        if (isMeaningfulColor(resolvedStroke)) {
            container.strokeColor = resolvedStroke;
        } else {
            container.strokeColor = undefined;
        }
        if (resolvedStrokeWidth) {
            container.strokeWidth = Number(resolvedStrokeWidth);
        } else {
            container.strokeWidth = undefined;
        }
        if (resolvedDash && resolvedDash.trim().length > 0) {
            container.strokeStyle = "dashed";
        } else {
            container.strokeStyle = undefined;
        }
        nodes.push(container);
        // Divider lines inside the class container (members/methods split)
        const lineNodes = [
            ...Array.from(domNode.querySelectorAll("line")),
            ...Array.from(domNode.querySelectorAll("g.divider path"))
        ];
        lineNodes.forEach((lineNode)=>{
            const { tx, ty } = accumulateTranslation(lineNode, containerEl);
            let startX;
            let startY;
            let endX;
            let endY;
            if (lineNode.tagName.toLowerCase() === "line") {
                startX = Number(lineNode.getAttribute("x1")) + tx;
                startY = Number(lineNode.getAttribute("y1")) + ty;
                endX = Number(lineNode.getAttribute("x2")) + tx;
                endY = Number(lineNode.getAttribute("y2")) + ty;
            } else {
                const bbox = lineNode.getBBox();
                startX = bbox.x + tx;
                endX = bbox.x + bbox.width + tx;
                const centerY = bbox.y + bbox.height / 2 + ty;
                startY = centerY;
                endY = centerY;
            }
            // Skip zero-length lines (happens when class has no members)
            if (startX === endX && startY === endY) {
                return;
            }
            const line = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createLineSkeletonFromSVG"])(// @ts-ignore
            lineNode, startX, startY, endX, endY, {
                groupId,
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])()
            });
            // Only inherit styling when explicitly set; otherwise keep defaults
            if (container.strokeColor) {
                line.strokeColor = container.strokeColor;
            } else {
                line.strokeColor = undefined;
            }
            if (container.strokeWidth !== undefined) {
                line.strokeWidth = container.strokeWidth;
            } else {
                line.strokeWidth = undefined;
            }
            if (container.strokeStyle) {
                line.strokeStyle = container.strokeStyle;
            } else {
                line.strokeStyle = undefined;
            }
            line.metadata = {
                classId
            };
            lines.push(line);
        });
        // Parse text elements (class titles, members, methods)
        const textElements = Array.from(domNode.querySelectorAll("text, foreignObject"));
        const parsedTextElements = [];
        textElements.forEach((textNode)=>{
            var _textNode_textContent;
            const isForeignObject = textNode.tagName.toLowerCase() === "foreignobject";
            const tspans = !isForeignObject ? Array.from(textNode.querySelectorAll("tspan")) : [];
            const rawText = tspans.length ? tspans.map((span)=>{
                var _span_textContent;
                return (_span_textContent = span.textContent) === null || _span_textContent === void 0 ? void 0 : _span_textContent.trim();
            }).filter(Boolean).join("\n") : ((_textNode_textContent = textNode.textContent) === null || _textNode_textContent === void 0 ? void 0 : _textNode_textContent.trim()) || "";
            if (!rawText) {
                return;
            }
            const boundingBox = textNode.getBBox();
            const { ty } = accumulateTranslation(textNode, containerEl);
            let fontSize = parseFloat(getComputedStyle(textNode).fontSize || "");
            if (isForeignObject && (!Number.isFinite(fontSize) || !fontSize)) {
                const inner = textNode.querySelector("div, span, p");
                if (inner) {
                    fontSize = parseFloat(getComputedStyle(inner).fontSize || "");
                }
            }
            if (!Number.isFinite(fontSize) || fontSize <= 0) {
                fontSize = Math.max(12, boundingBox.height * 0.6);
            }
            // Slightly reduce font size to better fit the original box dimensions
            fontSize = fontSize * 0.9;
            const resolvedTextColor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveElementTextColor"])(textNode, classStyles.color);
            parsedTextElements.push({
                section: getClassTextSection(textNode, domNode),
                text: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["entityCodesToText"])(rawText),
                x: boundingBox.x,
                y: boundingBox.y + ty,
                width: container && container.width ? Math.max(container.width - 8, boundingBox.width) : boundingBox.width,
                height: boundingBox.height,
                fontSize,
                color: resolvedTextColor
            });
        });
        const headerTextElements = parsedTextElements.filter((element)=>element.section === "header").sort((a, b)=>a.y - b.y || a.x - b.x);
        if (!container.label) {
            const fallbackHeaderTextElements = headerTextElements.length === 0 && parsedTextElements.length === 1 ? parsedTextElements : headerTextElements;
            if (fallbackHeaderTextElements.length > 0) {
                var _fallbackHeaderTextElements_find;
                container.label = {
                    text: fallbackHeaderTextElements.map((element)=>element.text).join("\n"),
                    fontSize: Math.max(...fallbackHeaderTextElements.map((element)=>element.fontSize)),
                    color: (_fallbackHeaderTextElements_find = fallbackHeaderTextElements.find((element)=>element.color)) === null || _fallbackHeaderTextElements_find === void 0 ? void 0 : _fallbackHeaderTextElements_find.color,
                    verticalAlign: "top"
                };
            }
        }
        parsedTextElements.filter((element)=>{
            if (headerTextElements.length > 0) {
                return element.section !== "header";
            }
            return !(container.label && parsedTextElements.length === 1);
        }).forEach((element)=>{
            const textElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createTextSkeleton"])(((container === null || container === void 0 ? void 0 : container.x) || 0) + 4, element.y, element.text, {
                width: element.width,
                height: element.height,
                fontSize: element.fontSize,
                color: element.color,
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])(),
                groupId,
                metadata: {
                    classId
                }
            });
            text.push(textElement);
        });
    });
    return {
        nodes,
        lines,
        text
    };
};
const parseRelations = (relations, classNodes, containerEl, direction)=>{
    const relationEdges = Array.from(containerEl.querySelectorAll('.edgePaths path[data-edge="true"]:not([id^="edgeNote"]):not([id*="-cyclic-special-"])'));
    // If there are no relations, return empty arrays
    if (relations.length === 0) {
        return {
            arrows: [],
            text: []
        };
    }
    const arrows = [];
    const text = [];
    let relationEdgeIndex = 0;
    relations.forEach((relationNode)=>{
        const { id1, id2, relation } = relationNode;
        const node1 = classNodes.find((node)=>node.id === id1);
        const node2 = classNodes.find((node)=>node.id === id2);
        if (!node1) {
            throw new Error("parseRelations: Cannot find node with id ".concat(id1));
        }
        if (!node2) {
            throw new Error("parseRelations: Cannot find node with id ".concat(id2));
        }
        const strokeStyle = getStrokeStyle(relation.lineType);
        const startArrowhead = getArrowhead(relation.type1);
        const endArrowhead = getArrowhead(relation.type2);
        let arrow;
        if (id1 === id2) {
            const edgePaths = getSelfRelationEdgePaths(id1, containerEl);
            if (!edgePaths.length) {
                throw new Error("parseRelations: Cannot find rendered SVG edge for relation ".concat(id1, " -> ").concat(id2));
            }
            arrow = createPreservedRouteArrowFromEdgePaths(edgePaths, {
                strokeStyle,
                startArrowhead,
                endArrowhead,
                label: relationNode.title ? {
                    text: relationNode.title
                } : undefined,
                start: {
                    type: "rectangle",
                    id: node1.id
                },
                end: {
                    type: "rectangle",
                    id: node2.id
                }
            });
        } else {
            const edgePath = relationEdges[relationEdgeIndex];
            if (!edgePath) {
                throw new Error("parseRelations: Cannot find rendered SVG edge for relation ".concat(id1, " -> ").concat(id2));
            }
            relationEdgeIndex += 1;
            arrow = createStraightClassRelationArrowFromEdgePath(edgePath, {
                strokeStyle,
                startArrowhead,
                endArrowhead,
                label: relationNode.title ? {
                    text: relationNode.title
                } : undefined,
                start: {
                    type: "rectangle",
                    id: node1.id
                },
                end: {
                    type: "rectangle",
                    id: node2.id
                }
            });
        }
        arrows.push(arrow);
        // Add cardianlities and Multiplicities
        const { relationTitle1, relationTitle2 } = relationNode;
        const isSelfRelation = id1 === id2;
        const offsetX = 20;
        const offsetY = 15;
        const directionOffset = 15;
        let x;
        let y;
        if (relationTitle1 && relationTitle1 !== "none") {
            if (isSelfRelation) {
                const position = getSelfRelationTitlePosition(arrow, "start");
                if (position) {
                    x = position.x;
                    y = position.y;
                }
            } else {
                switch(direction){
                    case "TB":
                        x = arrow.startX - offsetX;
                        if (arrow.endX < arrow.startX) {
                            x -= directionOffset;
                        }
                        y = arrow.startY + offsetY;
                        break;
                    case "BT":
                        x = arrow.startX + offsetX;
                        if (arrow.endX > arrow.startX) {
                            x += directionOffset;
                        }
                        y = arrow.startY - offsetY;
                        break;
                    case "LR":
                        x = arrow.startX + offsetX;
                        y = arrow.startY + offsetY;
                        if (arrow.endY > arrow.startY) {
                            y += directionOffset;
                        }
                        break;
                    case "RL":
                        x = arrow.startX - offsetX;
                        y = arrow.startY - offsetY;
                        if (arrow.startY > arrow.endY) {
                            y -= directionOffset;
                        }
                        break;
                    default:
                        x = arrow.startX - offsetX;
                        y = arrow.startY + offsetY;
                }
            }
            x !== null && x !== void 0 ? x : x = arrow.startX - offsetX;
            y !== null && y !== void 0 ? y : y = arrow.startY + offsetY;
            const relationTitleElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createTextSkeleton"])(x, y, relationTitle1, {
                fontSize: 16
            });
            text.push(relationTitleElement);
        }
        if (relationTitle2 && relationTitle2 !== "none") {
            if (isSelfRelation) {
                const position = getSelfRelationTitlePosition(arrow, "end");
                if (position) {
                    x = position.x;
                    y = position.y;
                }
            } else {
                switch(direction){
                    case "TB":
                        x = arrow.endX + offsetX;
                        if (arrow.endX < arrow.startX) {
                            x += directionOffset;
                        }
                        y = arrow.endY - offsetY;
                        break;
                    case "BT":
                        x = arrow.endX - offsetX;
                        if (arrow.endX > arrow.startX) {
                            x -= directionOffset;
                        }
                        y = arrow.endY + offsetY;
                        break;
                    case "LR":
                        x = arrow.endX - offsetX;
                        y = arrow.endY - offsetY;
                        if (arrow.endY > arrow.startY) {
                            y -= directionOffset;
                        }
                        break;
                    case "RL":
                        x = arrow.endX + offsetX;
                        y = arrow.endY + offsetY;
                        if (arrow.startY > arrow.endY) {
                            y += directionOffset;
                        }
                        break;
                    default:
                        x = arrow.endX + offsetX;
                        y = arrow.endY - offsetY;
                }
            }
            x !== null && x !== void 0 ? x : x = arrow.endX + offsetX;
            y !== null && y !== void 0 ? y : y = arrow.endY + offsetY;
            const relationTitleElement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createTextSkeleton"])(x, y, relationTitle2, {
                fontSize: 16
            });
            text.push(relationTitleElement);
        }
    });
    return {
        arrows,
        text
    };
};
const parseNotes = (notes, containerEl, classNodes)=>{
    const noteContainers = [];
    const connectors = [];
    notes.forEach((note, index)=>{
        const { id, text, class: classId } = note;
        const node = containerEl.querySelector("#".concat(id));
        if (!node) {
            throw new Error("Node with id ".concat(id, " not found!"));
        }
        const { transformX, transformY } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getTransformAttr"])(node);
        const rect = node.firstChild;
        const container = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContainerSkeletonFromSVG"])(rect, "rectangle", {
            id,
            subtype: "note",
            label: {
                text
            }
        });
        Object.assign(container, {
            x: container.x + transformX,
            y: container.y + transformY
        });
        noteContainers.push(container);
        if (classId) {
            const classNode = classNodes.find((node)=>node.id === classId);
            if (!classNode) {
                throw new Error("class node with id ".concat(classId, " not found!"));
            }
            const edgePath = containerEl.querySelector('path[id="edgeNote'.concat(index + 1, '"][data-edge="true"]'));
            if (edgePath) {
                connectors.push(createArrowFromEdgePath(edgePath, {
                    strokeStyle: "dotted",
                    startArrowhead: null,
                    endArrowhead: null,
                    start: {
                        id: container.id,
                        type: "rectangle"
                    },
                    end: {
                        id: classNode.id,
                        type: "rectangle"
                    }
                }));
                return;
            }
            const startX = container.x + (container.width || 0) / 2;
            const startY = container.y + (container.height || 0);
            const endX = startX;
            const endY = classNode.y;
            const connector = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createArrowSkeletion"])(startX, startY, endX, endY, {
                strokeStyle: "dotted",
                startArrowhead: null,
                endArrowhead: null,
                start: {
                    id: container.id,
                    type: "rectangle"
                },
                end: {
                    id: classNode.id,
                    type: "rectangle"
                }
            });
            connectors.push(connector);
        }
    });
    return {
        notes: noteContainers,
        connectors
    };
};
const parseMermaidClassDiagram = (diagram, containerEl)=>{
    var _db_getDirection, _db_getNamespaces, _db_getClasses, _db_getRelations, _db_getNotes;
    // In Mermaid v11, use diagram.db instead of parser.yy
    //@ts-ignore - ClassDB type not properly exported
    const db = diagram.db;
    //@ts-ignore
    const direction = ((_db_getDirection = db.getDirection) === null || _db_getDirection === void 0 ? void 0 : _db_getDirection.call(db)) || "TB";
    const nodes = [];
    const lines = [];
    const text = [];
    const classNodes = [];
    //@ts-ignore
    const namespaces = ((_db_getNamespaces = db.getNamespaces) === null || _db_getNamespaces === void 0 ? void 0 : _db_getNamespaces.call(db)) || [];
    //@ts-ignore
    const classesData = ((_db_getClasses = db.getClasses) === null || _db_getClasses === void 0 ? void 0 : _db_getClasses.call(db)) || {};
    // Convert Map to object if necessary
    const classes = classesData instanceof Map ? Object.fromEntries(classesData) : classesData;
    if (classes && Object.keys(classes).length) {
        const lookUpDomId = //@ts-ignore
        typeof db.lookUpDomId === "function" ? db.lookUpDomId.bind(db) : undefined;
        const classData = parseClasses(classes, containerEl, lookUpDomId);
        nodes.push(classData.nodes);
        lines.push(...classData.lines);
        text.push(...classData.text);
        classNodes.push(...classData.nodes);
    }
    //@ts-ignore
    const relations = ((_db_getRelations = db.getRelations) === null || _db_getRelations === void 0 ? void 0 : _db_getRelations.call(db)) || [];
    const { arrows, text: relationTitles } = parseRelations(relations, classNodes, containerEl, direction);
    //@ts-ignore
    const notes = ((_db_getNotes = db.getNotes) === null || _db_getNotes === void 0 ? void 0 : _db_getNotes.call(db)) || [];
    const { notes: noteContainers, connectors } = parseNotes(notes, containerEl, classNodes);
    nodes.push(noteContainers);
    arrows.push(...connectors);
    text.push(...relationTitles);
    return {
        type: "class",
        nodes,
        lines,
        arrows,
        text,
        namespaces
    };
}; //# sourceMappingURL=class.js.map
}),
"[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parser/er.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "parseMermaidERDiagram": ()=>parseMermaidERDiagram
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/node_modules/nanoid/index.browser.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/elementSkeleton.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parser/cssUtils.js [app-client] (ecmascript)");
;
;
;
;
const ERD_TABLE_TEXT_FONT_SIZE = 18;
const parseStyleStrings = (styles)=>{
    const styleObj = {};
    if (!styles) {
        return styleObj;
    }
    styles.forEach((style)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseCSSDeclarations"])(style).forEach((param)=>{
            let { property, value } = param;
            if (property && value) {
                styleObj[property] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(value);
            }
        });
    });
    return styleObj;
};
const parseStrokeWidth = (value)=>{
    if (value === null || value === undefined || value === "") {
        return undefined;
    }
    const numericValue = typeof value === "number" ? value : parseFloat((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(value));
    if (!Number.isFinite(numericValue) || numericValue <= 0) {
        return undefined;
    }
    return numericValue;
};
const accumulateTranslation = (node, stopAt)=>{
    let tx = 0;
    let ty = 0;
    let current = node;
    while(current && current !== stopAt){
        const { transformX, transformY } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getTransformAttr"])(current);
        tx += transformX;
        ty += transformY;
        current = current.parentElement;
    }
    return {
        tx,
        ty
    };
};
const getTextContent = (node)=>{
    var _node_textContent;
    const tspans = Array.from(node.querySelectorAll("tspan"));
    const text = tspans.length ? tspans.map((span)=>{
        var _span_textContent;
        return (_span_textContent = span.textContent) === null || _span_textContent === void 0 ? void 0 : _span_textContent.trim();
    }).filter(Boolean).join("\n") : ((_node_textContent = node.textContent) === null || _node_textContent === void 0 ? void 0 : _node_textContent.trim()) || "";
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["entityCodesToText"])(text);
};
const getFontSize = (node)=>{
    const textNode = node.querySelector("text, foreignObject, div, span, p") || node;
    let fontSize = parseFloat(getComputedStyle(textNode).fontSize || "");
    if (!Number.isFinite(fontSize) || fontSize <= 0) {
        fontSize = Math.max(12, node.getBBox().height * 0.75);
    }
    return fontSize;
};
const parseTextGroup = (group, containerEl, fallbackColor)=>{
    const text = getTextContent(group);
    if (!text) {
        return null;
    }
    const bbox = group.getBBox();
    const { tx, ty } = accumulateTranslation(group, containerEl);
    return {
        className: group.getAttribute("class") || "",
        text,
        x: bbox.x + tx,
        y: bbox.y + ty,
        width: bbox.width,
        height: bbox.height,
        fontSize: getFontSize(group),
        color: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveElementTextColor"])(group, fallbackColor)
    };
};
const getDividerLine = (dividerNode, containerEl, groupId, entityId, fallbackStrokeColor, fallbackStrokeWidth, fallbackStrokeStyle)=>{
    const { tx, ty } = accumulateTranslation(dividerNode, containerEl);
    let startX = 0;
    let startY = 0;
    let endX = 0;
    let endY = 0;
    if (dividerNode.tagName.toLowerCase() === "line") {
        startX = Number(dividerNode.getAttribute("x1")) + tx;
        startY = Number(dividerNode.getAttribute("y1")) + ty;
        endX = Number(dividerNode.getAttribute("x2")) + tx;
        endY = Number(dividerNode.getAttribute("y2")) + ty;
    } else {
        const coords = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPathCoordinates"])(dividerNode);
        if (!coords) {
            return null;
        }
        startX = coords.startX + tx;
        startY = coords.startY + ty;
        endX = coords.endX + tx;
        endY = coords.endY + ty;
    }
    const line = {
        type: "line",
        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])(),
        groupId,
        startX,
        startY,
        endX,
        endY,
        metadata: {
            entityId
        }
    };
    if (fallbackStrokeColor && (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isValidCSSColor"])(fallbackStrokeColor) && fallbackStrokeColor !== "none") {
        line.strokeColor = fallbackStrokeColor;
    }
    if (fallbackStrokeWidth !== undefined) {
        line.strokeWidth = fallbackStrokeWidth;
    }
    if (fallbackStrokeStyle) {
        line.strokeStyle = fallbackStrokeStyle;
    }
    return line;
};
const getCardinalityArrowhead = (arrowType)=>{
    switch(arrowType === null || arrowType === void 0 ? void 0 : arrowType.toLowerCase()){
        case "one":
            return "cardinality_one";
        case "many":
            return "cardinality_many";
        case "only_one":
            return "cardinality_exactly_one";
        case "one_or_more":
            return "cardinality_one_or_many";
        case "zero_or_one":
            return "cardinality_zero_or_one";
        case "zero_or_more":
            return "cardinality_zero_or_many";
        default:
            return null;
    }
};
const getStrokeStyle = (pattern)=>{
    switch(pattern){
        case "dotted":
            return "dotted";
        case "dashed":
            return "dashed";
        default:
            return "solid";
    }
};
const getRelationshipPaths = (edge, containerEl)=>{
    const directPath = containerEl.querySelector('path[id="'.concat(edge.id, '"][data-edge="true"]'));
    if (directPath) {
        return [
            directPath
        ];
    }
    if (edge.start !== edge.end) {
        return [];
    }
    const cyclicPathIds = [
        "".concat(edge.start, "-cyclic-special-1"),
        "".concat(edge.start, "-cyclic-special-mid"),
        "".concat(edge.start, "-cyclic-special-2")
    ];
    return cyclicPathIds.map((pathId)=>containerEl.querySelector('path[id="'.concat(pathId, '"][data-edge="true"]'))).filter((path)=>path !== null);
};
const mergeEdgePoints = (edgePaths)=>{
    const mergedPoints = [];
    edgePaths.forEach((edgePath)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDecodedEdgePoints"])(edgePath).forEach((point)=>{
            const previousPoint = mergedPoints[mergedPoints.length - 1];
            if (previousPoint && previousPoint.x === point.x && previousPoint.y === point.y) {
                return;
            }
            mergedPoints.push(point);
        });
    });
    return mergedPoints;
};
const parseEntity = (entity, containerEl)=>{
    const domNode = containerEl.querySelector('[id="'.concat(entity.id, '"]'));
    if (!domNode) {
        throw new Error("ER entity ".concat(entity.id, " not found in rendered SVG"));
    }
    const groupId = entity.attributes.length ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])() : undefined;
    const bbox = domNode.getBBox();
    const { tx, ty } = accumulateTranslation(domNode, containerEl);
    const nodeStyle = parseStyleStrings([
        ...entity.cssStyles || [],
        ...entity.cssCompiledStyles || []
    ]);
    const fill = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(nodeStyle.fill || "");
    const stroke = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(nodeStyle.stroke || "");
    const strokeWidth = parseStrokeWidth(nodeStyle["stroke-width"]);
    const dashArray = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(nodeStyle["stroke-dasharray"] || "");
    const labelGroups = Array.from(domNode.querySelectorAll("g.label")).map((group)=>parseTextGroup(group, containerEl, nodeStyle.color)).filter((group)=>group !== null);
    const titleGroup = labelGroups.find((group)=>group.className.includes("name")) || labelGroups[0];
    const attributeGroups = labelGroups.filter((group)=>group !== titleGroup);
    const titleText = (titleGroup === null || titleGroup === void 0 ? void 0 : titleGroup.text) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["entityCodesToText"])(entity.alias || entity.label || "");
    const container = {
        type: "rectangle",
        id: entity.id,
        groupId,
        x: bbox.x + tx,
        y: bbox.y + ty,
        width: bbox.width,
        height: bbox.height,
        label: {
            text: titleText,
            fontSize: entity.attributes.length ? ERD_TABLE_TEXT_FONT_SIZE : (titleGroup === null || titleGroup === void 0 ? void 0 : titleGroup.fontSize) || 16,
            color: titleGroup === null || titleGroup === void 0 ? void 0 : titleGroup.color,
            textAlign: "center",
            verticalAlign: entity.attributes.length ? "top" : "middle"
        },
        metadata: {
            entityId: entity.id,
            entityLabel: entity.label,
            entityAlias: entity.alias
        }
    };
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isValidCSSColor"])(fill) && fill !== "none") {
        container.bgColor = fill;
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isValidCSSColor"])(stroke) && stroke !== "none") {
        container.strokeColor = stroke;
    }
    if (strokeWidth && Number.isFinite(strokeWidth) && strokeWidth > 0) {
        container.strokeWidth = strokeWidth;
    }
    if (dashArray && dashArray !== "none") {
        container.strokeStyle = "dashed";
    }
    const lines = Array.from(domNode.querySelectorAll(".divider path, path.divider, line.divider")).map((dividerNode)=>getDividerLine(dividerNode, containerEl, groupId, entity.id, container.strokeColor, container.strokeWidth, container.strokeStyle)).filter((line)=>line !== null);
    const text = attributeGroups.map((group)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createTextSkeleton"])(group.x, group.y, group.text, {
            id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$node_modules$2f$nanoid$2f$index$2e$browser$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])(),
            groupId,
            width: group.width,
            height: group.height,
            fontSize: ERD_TABLE_TEXT_FONT_SIZE,
            color: group.color,
            metadata: {
                entityId: entity.id
            }
        }));
    return {
        container,
        lines,
        text
    };
};
const parseRelationship = (edge, containerEl)=>{
    const edgePaths = getRelationshipPaths(edge, containerEl);
    if (!edgePaths.length) {
        throw new Error("ER relationship ".concat(edge.id, " not found in rendered SVG"));
    }
    const points = mergeEdgePoints(edgePaths);
    if (points.length < 2) {
        throw new Error("ER relationship ".concat(edge.id, " is missing usable path points"));
    }
    const startPoint = points[0];
    const endPoint = points[points.length - 1];
    const edgePath = edgePaths[0];
    const strokeColor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(edgePath.getAttribute("stroke") || getComputedStyle(edgePath).stroke || "");
    const strokeWidth = Number(edgePath.getAttribute("stroke-width") || getComputedStyle(edgePath).strokeWidth || 1);
    const arrow = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$elementSkeleton$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createArrowSkeletion"])(startPoint.x, startPoint.y, endPoint.x, endPoint.y, {
        id: edge.id,
        label: edge.label ? {
            text: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["entityCodesToText"])(edge.label),
            fontSize: 16,
            textAlign: "center"
        } : undefined,
        strokeStyle: getStrokeStyle(edge.pattern),
        startArrowhead: getCardinalityArrowhead(edge.arrowTypeStart),
        endArrowhead: getCardinalityArrowhead(edge.arrowTypeEnd),
        start: {
            type: "rectangle",
            id: edge.start
        },
        end: {
            type: "rectangle",
            id: edge.end
        },
        points: points.map((point)=>[
                point.x - startPoint.x,
                point.y - startPoint.y
            ])
    });
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isValidCSSColor"])(strokeColor) && strokeColor !== "none") {
        arrow.strokeColor = strokeColor;
    }
    if (Number.isFinite(strokeWidth) && strokeWidth > 0) {
        arrow.strokeWidth = strokeWidth;
    }
    return arrow;
};
const parseMermaidERDiagram = (db, containerEl)=>{
    const data = db.getData();
    const entities = data.nodes;
    const edges = data.edges;
    const containers = [];
    const lines = [];
    const text = [];
    entities.forEach((entity)=>{
        const parsedEntity = parseEntity(entity, containerEl);
        containers.push(parsedEntity.container);
        lines.push(...parsedEntity.lines);
        text.push(...parsedEntity.text);
    });
    const arrows = edges.map((edge)=>parseRelationship(edge, containerEl));
    return {
        type: "erd",
        nodes: [
            containers
        ],
        lines,
        arrows,
        text
    };
}; //# sourceMappingURL=er.js.map
}),
"[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parser/state.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "parseMermaidStateDiagram": ()=>parseMermaidStateDiagram
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/interfaces.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parser/cssUtils.js [app-client] (ecmascript)");
;
;
;
const isMeaningfulCSSColor = (value)=>{
    const normalizedValue = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(value || "");
    if (!normalizedValue) {
        return false;
    }
    if (normalizedValue === "none" || normalizedValue === "transparent" || normalizedValue === "rgba(0, 0, 0, 0)" || normalizedValue === "rgba(0,0,0,0)") {
        return false;
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isValidCSSColor"])(normalizedValue);
};
const applyContainerStyleProperty = (style, property, value)=>{
    switch(property){
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].FILL:
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].STROKE:
            if (isMeaningfulCSSColor(value)) {
                style[property] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(value);
            }
            break;
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].STROKE_WIDTH:
        case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].STROKE_DASHARRAY:
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(value)) {
                style[property] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(value);
            }
            break;
    }
};
const applyLabelStyleProperty = (style, property, value)=>{
    if (property === __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABEL_STYLE_PROPERTY"].COLOR && isMeaningfulCSSColor(value)) {
        style[__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABEL_STYLE_PROPERTY"].COLOR] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(value);
    }
};
const applyStyleTextToStyles = (styleText, containerStyle, labelStyle)=>{
    if (!styleText) {
        return;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseCSSDeclarations"])(styleText).forEach((param)=>{
        let { property, value } = param;
        applyContainerStyleProperty(containerStyle, property, value);
        applyLabelStyleProperty(labelStyle, property, value);
    });
};
const applyStyleTextToLabelStyle = (styleText, labelStyle)=>{
    if (!styleText) {
        return;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseCSSDeclarations"])(styleText).forEach((param)=>{
        let { property, value } = param;
        if (property === __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].FILL && isMeaningfulCSSColor(value)) {
            labelStyle[__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABEL_STYLE_PROPERTY"].COLOR] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(value);
            return;
        }
        applyLabelStyleProperty(labelStyle, property, value);
    });
};
const getExplicitStyleProperties = (styleTexts)=>{
    const properties = new Set();
    styleTexts.filter(Boolean).forEach((styleText)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseCSSDeclarations"])(styleText || "").forEach((param)=>{
            let { property } = param;
            properties.add(property);
        });
    });
    return properties;
};
const applyElementAttributesToContainerStyle = (element, containerStyle, explicitProperties)=>{
    if (!element) {
        return;
    }
    const attrs = [
        [
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].FILL,
            element.getAttribute("fill")
        ],
        [
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].STROKE,
            element.getAttribute("stroke")
        ],
        [
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].STROKE_WIDTH,
            element.getAttribute("stroke-width")
        ],
        [
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].STROKE_DASHARRAY,
            element.getAttribute("stroke-dasharray")
        ]
    ];
    attrs.forEach((param)=>{
        let [property, rawValue] = param;
        if (!explicitProperties.has(property)) {
            return;
        }
        if (containerStyle[property]) {
            return;
        }
        const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(rawValue || "");
        if (!value) {
            return;
        }
        applyContainerStyleProperty(containerStyle, property, value);
    });
};
const applyElementAttributesToLabelStyle = (element, labelStyle, explicitProperties)=>{
    if (!element) {
        return;
    }
    const candidates = [
        element,
        ...Array.from(element.querySelectorAll("text, foreignObject, div, span, p"))
    ];
    for (const candidate of candidates){
        if (labelStyle[__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABEL_STYLE_PROPERTY"].COLOR]) {
            break;
        }
        if (explicitProperties.has(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABEL_STYLE_PROPERTY"].COLOR) || explicitProperties.has(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].FILL)) {
            applyStyleTextToLabelStyle(candidate.getAttribute("style"), labelStyle);
            if (labelStyle[__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABEL_STYLE_PROPERTY"].COLOR]) {
                break;
            }
        }
        const color = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(candidate.getAttribute("fill") || candidate.getAttribute("color") || "");
        if ((explicitProperties.has(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABEL_STYLE_PROPERTY"].COLOR) || explicitProperties.has(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].FILL)) && isMeaningfulCSSColor(color)) {
            labelStyle[__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABEL_STYLE_PROPERTY"].COLOR] = color;
        }
    }
};
const accumulateTranslation = (node, stopAt)=>{
    let tx = 0;
    let ty = 0;
    let current = node;
    while(current && current !== stopAt){
        const { transformX, transformY } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getTransformAttr"])(current);
        tx += transformX;
        ty += transformY;
        current = current.parentElement;
    }
    return {
        tx,
        ty
    };
};
const getAbsoluteBounds = (node, containerEl)=>{
    const bbox = node.getBBox();
    const { tx, ty } = accumulateTranslation(node, containerEl);
    return {
        x: bbox.x + tx,
        y: bbox.y + ty,
        width: bbox.width,
        height: bbox.height
    };
};
const getDividerLine = (nodeEl, containerEl)=>{
    const dividerLine = nodeEl.querySelector("line.divider");
    if (!dividerLine) {
        return undefined;
    }
    const { tx, ty } = accumulateTranslation(dividerLine, containerEl);
    return {
        startX: Number(dividerLine.getAttribute("x1")) + tx,
        startY: Number(dividerLine.getAttribute("y1")) + ty,
        endX: Number(dividerLine.getAttribute("x2")) + tx,
        endY: Number(dividerLine.getAttribute("y2")) + ty
    };
};
const getShapeArea = (element)=>{
    const bounds = element.getBBox();
    return Math.abs(bounds.width * bounds.height);
};
const getExplicitStyleValue = (element, property)=>{
    const styleText = element.getAttribute("style");
    if (!styleText) {
        return undefined;
    }
    const declaration = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseCSSDeclarations"])(styleText).find((entry)=>entry.property === property);
    if (!declaration) {
        return undefined;
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(declaration.value);
};
const pickShapeElement = (elements, strategy)=>{
    const candidates = elements.map((element)=>({
            element,
            area: getShapeArea(element)
        })).filter((param)=>{
        let { area } = param;
        return Number.isFinite(area) && area > 0;
    });
    if (candidates.length === 0) {
        return null;
    }
    const sortedCandidates = candidates.sort((left, right)=>strategy === "largest" ? right.area - left.area : left.area - right.area);
    return sortedCandidates[0].element;
};
const getElementShapeColor = (element, explicitProperties)=>{
    if (!element) {
        return undefined;
    }
    if (!explicitProperties.has(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].FILL) && !explicitProperties.has(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].STROKE)) {
        return undefined;
    }
    const fill = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(element.getAttribute("fill") || getExplicitStyleValue(element, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].FILL) || "");
    const stroke = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(element.getAttribute("stroke") || getExplicitStyleValue(element, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].STROKE) || "");
    if (isMeaningfulCSSColor(fill)) {
        return fill;
    }
    if (isMeaningfulCSSColor(stroke)) {
        return stroke;
    }
    return undefined;
};
const getEndStateInnerColor = (nodeEl, explicitProperties)=>{
    const shapeElements = Array.from(nodeEl.querySelectorAll("circle, ellipse, path"));
    const innerShapeElement = pickShapeElement(shapeElements, "smallest");
    return getElementShapeColor(innerShapeElement, explicitProperties);
};
const trimSharedTrailingLineIndentation = (lines)=>{
    if (lines.length < 2) {
        return lines;
    }
    const trailingLines = lines.slice(1);
    const commonIndent = trailingLines.filter((line)=>line.trim().length > 0).reduce((minIndent, line)=>{
        var _line_match;
        var _line_match__length;
        const indent = (_line_match__length = (_line_match = line.match(/^\s*/)) === null || _line_match === void 0 ? void 0 : _line_match[0].length) !== null && _line_match__length !== void 0 ? _line_match__length : 0;
        return Math.min(minIndent, indent);
    }, Number.POSITIVE_INFINITY);
    if (!Number.isFinite(commonIndent) || commonIndent <= 0) {
        return lines.map((line)=>line.trimEnd());
    }
    return [
        lines[0].trimEnd(),
        ...trailingLines.map((line)=>line.replace(new RegExp("^\\s{0,".concat(commonIndent, "}")), "").trimEnd())
    ];
};
const getStateLabelText = (node)=>{
    const labelLines = Array.isArray(node.label) ? node.label.map((entry)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["entityCodesToText"])(entry)) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["entityCodesToText"])(node.label || "").split("\n");
    const labelText = trimSharedTrailingLineIndentation(labelLines).join("\n");
    return labelText;
};
const getStateDescription = (node)=>{
    if (!node.description) {
        return [];
    }
    const description = Array.isArray(node.description) ? node.description : [
        node.description
    ];
    return description.map((entry)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["entityCodesToText"])(entry)).filter((entry)=>entry.length > 0);
};
const createNodeElementResolver = (containerEl)=>{
    const usedElements = new Set();
    const markAndReturn = (element)=>{
        if (element) {
            usedElements.add(element);
        }
        return element;
    };
    const getNextUnusedCandidate = (elements)=>{
        const candidate = elements.find((element)=>!usedElements.has(element));
        return markAndReturn(candidate || null);
    };
    return (node)=>{
        const selectors = [
            "[id='".concat(node.domId, "']"),
            "[id='".concat(node.id, "']"),
            "[data-id='".concat(node.id, "']")
        ];
        for (const selector of selectors){
            const element = containerEl.querySelector(selector);
            if (element) {
                return markAndReturn(element);
            }
        }
        // Mermaid generates random ids for anonymous divider sections during parse
        // and regenerates them during render, so exact ids do not always line up.
        switch(node.shape){
            case "divider":
                return getNextUnusedCandidate(Array.from(containerEl.querySelectorAll("g.statediagram-cluster-alt")));
            case "stateStart":
                return getNextUnusedCandidate(Array.from(containerEl.querySelectorAll("g.node.default")).filter((element)=>element.querySelector("circle.state-start")));
            case "stateEnd":
                return getNextUnusedCandidate(Array.from(containerEl.querySelectorAll("g.node.default")).filter((element)=>!element.querySelector("circle.state-start")));
            default:
                return null;
        }
    };
};
const findShapeElement = (nodeEl, shape)=>{
    switch(shape){
        case "roundedWithTitle":
            return nodeEl.querySelector("rect.outer") || nodeEl.querySelector("rect") || nodeEl;
        case "divider":
            return nodeEl.querySelector("rect.divider") || nodeEl.querySelector("rect") || nodeEl;
        case "rectWithTitle":
            return nodeEl.querySelector("rect.outer") || nodeEl.querySelector("rect") || nodeEl;
        case "stateStart":
            return pickShapeElement(Array.from(nodeEl.querySelectorAll("circle, ellipse, path")), "largest") || nodeEl;
        case "stateEnd":
            return pickShapeElement(Array.from(nodeEl.querySelectorAll("circle, ellipse, path")), "largest") || nodeEl;
        case "choice":
        case "fork":
        case "join":
        case "note":
        case "rect":
        default:
            return nodeEl.querySelector("rect, path, circle, ellipse, polygon") || nodeEl;
    }
};
const parseStateNode = (node, containerEl, resolveNodeElement)=>{
    const nodeEl = resolveNodeElement(node);
    if (!nodeEl) {
        throw new Error('State node element not found for "'.concat(node.id, '"'));
    }
    const shapeEl = findShapeElement(nodeEl, node.shape);
    const containerStyle = {};
    const labelStyle = {};
    const explicitStyleTexts = [
        node.labelStyle,
        ...node.cssCompiledStyles || [],
        ...node.cssStyles || []
    ];
    const explicitStyleProperties = getExplicitStyleProperties(explicitStyleTexts);
    explicitStyleTexts.filter(Boolean).forEach((styleText)=>{
        applyStyleTextToStyles(styleText, containerStyle, labelStyle);
    });
    applyElementAttributesToContainerStyle(shapeEl, containerStyle, explicitStyleProperties);
    applyElementAttributesToLabelStyle(nodeEl, labelStyle, explicitStyleProperties);
    const bounds = getAbsoluteBounds(shapeEl, containerEl);
    return {
        id: node.id,
        shape: node.shape,
        text: getStateLabelText(node),
        description: getStateDescription(node),
        x: bounds.x,
        y: bounds.y,
        width: bounds.width,
        height: bounds.height,
        parentId: node.parentId,
        position: node.position,
        containerStyle,
        labelStyle,
        dividerLine: node.shape === "rectWithTitle" ? getDividerLine(nodeEl, containerEl) : undefined,
        endInnerColor: node.shape === "stateEnd" ? getEndStateInnerColor(nodeEl, explicitStyleProperties) : undefined,
        isRenderable: node.shape !== "noteGroup"
    };
};
const parseStateEdge = (edge, containerEl)=>{
    var _edge_classes;
    const edgeEl = containerEl.querySelector("[id='".concat(edge.id, "']"));
    if (!edgeEl) {
        return null;
    }
    const { tx, ty } = accumulateTranslation(edgeEl, containerEl);
    const edgePositionData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["computeEdgePositions"])(edgeEl, {
        x: tx,
        y: ty
    }, "MCL");
    if (edgePositionData.reflectionPoints.length < 2) {
        return null;
    }
    const edgeStyle = {};
    const applyEdgeStyleProperty = (property, value)=>{
        switch(property){
            case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].STROKE:
                if (isMeaningfulCSSColor(value)) {
                    edgeStyle.strokeColor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(value);
                }
                break;
            case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].STROKE_WIDTH:
                {
                    const strokeWidth = parseFloat((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(value));
                    if (Number.isFinite(strokeWidth) && strokeWidth > 0) {
                        edgeStyle.strokeWidth = strokeWidth;
                    }
                    break;
                }
            case __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$interfaces$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTAINER_STYLE_PROPERTY"].STROKE_DASHARRAY:
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cleanCSSValue"])(value)) {
                    edgeStyle.strokeStyle = "dashed";
                }
                break;
        }
    };
    [
        edge.style
    ].filter(Boolean).forEach((styleText)=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$cssUtils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseCSSDeclarations"])(styleText || "").forEach((param)=>{
            let { property, value } = param;
            applyEdgeStyleProperty(property, value);
        });
    });
    const isNoteEdge = edge.arrowhead === "none" || ((_edge_classes = edge.classes) === null || _edge_classes === void 0 ? void 0 : _edge_classes.includes("note-edge"));
    return {
        id: edge.id,
        start: edge.start,
        end: edge.end,
        text: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["entityCodesToText"])(edge.label || ""),
        ...edgePositionData,
        strokeColor: edgeStyle.strokeColor,
        strokeWidth: edgeStyle.strokeWidth,
        strokeStyle: isNoteEdge ? "dashed" : edgeStyle.strokeStyle,
        isNoteEdge
    };
};
const parseMermaidStateDiagram = (db, containerEl)=>{
    const { nodes, edges } = db.getData();
    const resolveNodeElement = createNodeElementResolver(containerEl);
    return {
        type: "state",
        nodes: nodes.map((node)=>parseStateNode(node, containerEl, resolveNodeElement)),
        edges: edges.map((edge)=>parseStateEdge(edge, containerEl)).filter((edge)=>edge !== null)
    };
}; //# sourceMappingURL=state.js.map
}),
"[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/mermaidExecutionQueue.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

// Module-scoped tail promise shared by this bundle's Mermaid callers.
__turbopack_context__.s({
    "runMermaidTaskSequentially": ()=>runMermaidTaskSequentially
});
let mermaidTaskQueue = Promise.resolve();
const runMermaidTaskSequentially = (task)=>{
    const run = mermaidTaskQueue.then(task, task);
    mermaidTaskQueue = run.then(()=>undefined, ()=>undefined);
    return run;
}; //# sourceMappingURL=mermaidExecutionQueue.js.map
}),
"[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parseMermaid.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "parseMermaid": ()=>parseMermaid
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$mermaid$2e$core$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$module__evaluation$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/mermaid/dist/mermaid.core.mjs [app-client] (ecmascript) <module evaluation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$mermaid$2e$core$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/frontend/node_modules/mermaid/dist/mermaid.core.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/constants.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$flowchart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parser/flowchart.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$sequence$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parser/sequence.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parser/class.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$er$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parser/er.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$state$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parser/state.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$mermaidExecutionQueue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/mermaidExecutionQueue.js [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
// Track initialization state to avoid redundant mermaid.initialize() calls
// which can cause performance issues during streaming
let lastConfigHash = null;
let renderCounter = 0;
const hashConfig = (config)=>{
    return JSON.stringify(config);
};
// Fallback to Svg
const convertSvgToGraphImage = (svgContainer)=>{
    // Extract SVG width and height
    // TODO: make width and height change dynamically based on user's screen dimension
    const svgEl = svgContainer.querySelector("svg");
    if (!svgEl) {
        throw new Error("SVG element not found");
    }
    const rect = svgEl.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    // Set width and height explictly since in firefox it gets set to 0
    // if the width and height are not expilcitly set
    // eg in some cases like er Diagram, gnatt, width and height is set as 100%
    // which sets the dimensions as 0 in firefox and thus the diagram isn't rendered
    svgEl.setAttribute("width", "".concat(width));
    svgEl.setAttribute("height", "".concat(height));
    // Convert SVG to image
    const mimeType = "image/svg+xml";
    const decoded = unescape(encodeURIComponent(svgEl.outerHTML));
    const base64 = btoa(decoded);
    const dataURL = "data:image/svg+xml;base64,".concat(base64);
    const graphImage = {
        type: "graphImage",
        mimeType,
        dataURL,
        width,
        height
    };
    return graphImage;
};
const parseMermaid = async function(definition) {
    let config = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MERMAID_CONFIG"];
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$mermaidExecutionQueue$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["runMermaidTaskSequentially"])(async ()=>{
        var _config_themeVariables, // Clean up any previous container with the same ID (shouldn't exist due to unique IDs, but defensive)
        _document_getElementById;
        var _config_themeVariables_fontSize;
        const resolvedFontSize = (_config_themeVariables_fontSize = (_config_themeVariables = config.themeVariables) === null || _config_themeVariables === void 0 ? void 0 : _config_themeVariables.fontSize) !== null && _config_themeVariables_fontSize !== void 0 ? _config_themeVariables_fontSize : __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MERMAID_CONFIG"].themeVariables.fontSize;
        // Only re-initialize mermaid if config has changed (performance optimization)
        const mergedConfig = {
            ...__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MERMAID_CONFIG"],
            ...config,
            fontSize: resolvedFontSize,
            themeVariables: {
                ...__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MERMAID_CONFIG"].themeVariables,
                ...config.themeVariables,
                fontSize: resolvedFontSize
            }
        };
        const configHash = hashConfig(mergedConfig);
        if (configHash !== lastConfigHash) {
            __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$mermaid$2e$core$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].initialize(mergedConfig);
            lastConfigHash = configHash;
        }
        // Parse the diagram definition
        // Note: mermaidAPI.getDiagramFromText is deprecated but there's no public
        // alternative that provides access to diagram.db (needed for extracting nodes/edges).
        // See: https://github.com/mermaid-js/mermaid/issues/XXX
        const diagram = await __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$mermaid$2e$core$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].mermaidAPI.getDiagramFromText((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["encodeEntities"])(definition));
        // Use unique render IDs to avoid conflicts when streaming (performance optimization)
        const renderId = "mermaid-to-excalidraw-".concat(renderCounter++);
        // Use an off-screen container so Mermaid's temporary DOM insertions don't shift layout.
        const svgContainer = document.createElement("div");
        svgContainer.setAttribute("style", "opacity: 0; position: fixed; z-index: -1; left: -99999px; top: -99999px;");
        const containerId = "".concat(renderId, "-container");
        svgContainer.id = containerId;
        (_document_getElementById = document.getElementById(containerId)) === null || _document_getElementById === void 0 ? void 0 : _document_getElementById.remove();
        document.body.appendChild(svgContainer);
        try {
            // Render the SVG diagram to be able to query DOM elements
            const { svg } = await __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f$mermaid$2f$dist$2f$mermaid$2e$core$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].render(renderId, definition, svgContainer);
            // Append SVG to DOM temporarily to allow querying element dimensions/positions
            svgContainer.innerHTML = svg;
            let data;
            try {
                switch(diagram.type){
                    case "flowchart-v2":
                    case "graph":
                        {
                            data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$flowchart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseMermaidFlowChartDiagram"])(diagram.db, svgContainer);
                            break;
                        }
                    case "sequence":
                        {
                            data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$sequence$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseMermaidSequenceDiagram"])(diagram, svgContainer);
                            break;
                        }
                    case "class":
                    case "classDiagram":
                        {
                            data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$class$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseMermaidClassDiagram"])(diagram, svgContainer);
                            break;
                        }
                    case "er":
                        {
                            data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$er$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseMermaidERDiagram"])(diagram.db, svgContainer);
                            break;
                        }
                    case "state":
                    case "stateDiagram":
                        {
                            data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parser$2f$state$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseMermaidStateDiagram"])(diagram.db, svgContainer);
                            break;
                        }
                    default:
                        {
                            data = convertSvgToGraphImage(svgContainer);
                        }
                }
            } catch (error) {
                console.error("Error processing Mermaid diagram:", error);
                data = convertSvgToGraphImage(svgContainer);
            }
            return data;
        } finally{
            svgContainer.remove();
        }
    });
}; //# sourceMappingURL=parseMermaid.js.map
}),
"[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/index.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "parseMermaidToExcalidraw": ()=>parseMermaidToExcalidraw
});
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/constants.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$graphToExcalidraw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/graphToExcalidraw.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parseMermaid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/node_modules/@excalidraw/mermaid-to-excalidraw/dist/parseMermaid.js [app-client] (ecmascript)");
;
;
;
const parseMermaidToExcalidraw = async (definition, config)=>{
    var _mermaidConfig_themeVariables;
    const mermaidConfig = config || {};
    var _mermaidConfig_themeVariables_fontSize;
    const fontSize = parseInt((_mermaidConfig_themeVariables_fontSize = (_mermaidConfig_themeVariables = mermaidConfig.themeVariables) === null || _mermaidConfig_themeVariables === void 0 ? void 0 : _mermaidConfig_themeVariables.fontSize) !== null && _mermaidConfig_themeVariables_fontSize !== void 0 ? _mermaidConfig_themeVariables_fontSize : "") || __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_FONT_SIZE"];
    const parsedMermaidData = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$parseMermaid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parseMermaid"])(definition, {
        ...mermaidConfig,
        themeVariables: {
            ...mermaidConfig.themeVariables
        }
    });
    // Only font size supported for excalidraw elements
    const excalidrawElements = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$node_modules$2f40$excalidraw$2f$mermaid$2d$to$2d$excalidraw$2f$dist$2f$graphToExcalidraw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["graphToExcalidraw"])(parsedMermaidData, {
        fontSize
    });
    return excalidrawElements;
};
;
 //# sourceMappingURL=index.js.map
}),
}]);

//# sourceMappingURL=c3a80_%40excalidraw_mermaid-to-excalidraw_dist_396bee47._.js.map