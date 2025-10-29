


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
      ? "#6366f1" // purple
      : nodeType === "array"
      ? "#10b981" // green
      : "#f59e0b"; // orange

  nodes.push({
    id: nodeId,
    data: {
      label: path.split(".").pop(),
      value: data,
      type: nodeType,
      path, // ✅ keep full JSON path for search
    },
    position: { x: 0, y: 0 },
    style: {
      background: color,
      color: "white",
      padding: 10,
      borderRadius: 8,
      width: 80,
      textAlign: "center",
    },
  });

  if (parentId) {
    edges.push({
      id: `${parentId}-${nodeId}`,
      source: parentId,
      target: nodeId,
    });
  }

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


export function layoutElements(nodes, edges) {
  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setDefaultEdgeLabel(() => ({}));
  dagreGraph.setGraph({ rankdir: "TB", nodesep: 50, ranksep: 100 });

  nodes.forEach((node) => dagreGraph.setNode(node.id, { width: 100, height: 50 }));
  edges.forEach((edge) => dagreGraph.setEdge(edge.source, edge.target));

  dagre.layout(dagreGraph);

  nodes.forEach((node) => {
    const { x, y } = dagreGraph.node(node.id);
    node.position = { x, y };
  });

  return { nodes, edges };
}





