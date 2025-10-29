// import { createSlice } from "@reduxjs/toolkit";

// const jsonSlice = createSlice({
//   name: "json",
//   initialState: {
//     jsonData: null,
//     nodes: [],
//     edges: [],
//     searchQuery: "",
//     highlightNodeId: null,
//   },
//   reducers: {
//     setJsonData: (state, action) => {
//       state.jsonData = action.payload;
//     },
//     setNodesAndEdges: (state, action) => {
//       state.nodes = action.payload.nodes;
//       state.edges = action.payload.edges;
//     },
//     clearAll: (state) => {
//       state.jsonData = null;
//       state.nodes = [];
//       state.edges = [];
//       state.searchQuery = "";
//       state.highlightNodeId = null;
//     },
//   },
// });

// export const { setJsonData, setNodesAndEdges, clearAll } = jsonSlice.actions;
// export default jsonSlice.reducer;


import dagre from "dagre";

let id = 0;
const genId = () => `node_${id++}`;

export function jsonToFlow(data, parentId = null, path = "$") {
  const nodes = [];
  const edges = [];

  const nodeType = Array.isArray(data)
    ? "array"
    : typeof data === "object" && data !== null
    ? "object"
    : "primitive";

  const nodeId = genId();

  const color =
    nodeType === "object"
      ? "#6366F1"
      : nodeType === "array"
      ? "#10B981"
      : "#F59E0B";

  nodes.push({
    id: nodeId,
    data: { label: path, type: nodeType },
    position: { x: 0, y: 0 },
    style: {
      background: color,
      color: "white",
      padding: 10,
      borderRadius: 6,
      textAlign: "center",
      fontSize: 12,
    },
  });

  if (parentId)
    edges.push({
      id: `${parentId}-${nodeId}`,
      source: parentId,
      target: nodeId,
    });

  if (typeof data === "object" && data !== null) {
    for (const key in data) {
      const newPath = Array.isArray(data)
        ? `${path}[${key}]`
        : `${path}.${key}`;
      const { nodes: childNodes, edges: childEdges } = jsonToFlow(
        data[key],
        nodeId,
        newPath
      );
      nodes.push(...childNodes);
      edges.push(...childEdges);
    }
  }

  return { nodes, edges };
}

export function applyLayout(nodes, edges, direction = "TB") {
  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setDefaultEdgeLabel(() => ({}));

  const nodeWidth = 180;
  const nodeHeight = 50;
  dagreGraph.setGraph({ rankdir: direction });

  nodes.forEach((node) =>
    dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight })
  );
  edges.forEach((edge) =>
    dagreGraph.setEdge(edge.source, edge.target)
  );

  dagre.layout(dagreGraph);

  const layoutedNodes = nodes.map((node) => {
    const nodeWithPos = dagreGraph.node(node.id);
    node.position = {
      x: nodeWithPos.x - nodeWidth / 2,
      y: nodeWithPos.y - nodeHeight / 2,
    };
    return node;
  });

  return { nodes: layoutedNodes, edges };
}

