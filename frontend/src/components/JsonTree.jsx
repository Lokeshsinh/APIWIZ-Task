
import React, { useEffect, useState, useRef } from "react";
import ReactFlow, {
  Background,
  Controls,
  ReactFlowProvider,
} from "reactflow";
import { toPng } from "html-to-image";
import { jsonToFlow, layoutElements } from "../utils/jsonToFlow";
import "reactflow/dist/style.css";

export default function JsonTree({ jsonData, searchQuery }) {
  const [elements, setElements] = useState({ nodes: [], edges: [] });
  const flowWrapper = useRef(null);

  useEffect(() => {
    if (jsonData) {
      let { nodes, edges } = jsonToFlow(jsonData);
      ({ nodes, edges } = layoutElements(nodes, edges));


      if (searchQuery) {
        const cleanedQuery = searchQuery.trim().toLowerCase();
        nodes = nodes.map((n) => {
          const path = n.data?.path?.toLowerCase() || "";
          const isMatch = cleanedQuery === path;
          return {
            ...n,
            style: {
              ...n.style,
              background: isMatch ? "#ef4444" : n.style.background,
              border: isMatch ? "2px solid #000" : "none",
              transition: "all 0.3s ease",
            },
          };
        });
      }

      setElements({ nodes, edges });
    }
  }, [jsonData, searchQuery]);

  const handleDownload = async () => {
    const flow = flowWrapper.current?.querySelector(".react-flow__renderer");
    if (!flow) return;

    try {
      const dataUrl = await toPng(flow, {
        backgroundColor: "#ffffff",
        pixelRatio: 2,
        cacheBust: true,
        style: {
          transform: "scale(1)",
          transformOrigin: "top left",
        },
      });

      const link = document.createElement("a");
      link.download = "json_tree.png";
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  if (!jsonData)
    return (
      <div className="text-gray-500 text-center mt-20">
        Your tree will appear here
      </div>
    );

  return (
    <ReactFlowProvider>
      <div className="flex flex-col gap-4">
        <div
          ref={flowWrapper}
          className="h-[25rem] border rounded-lg overflow-auto scroll-smooth bg-white"
        >
          <ReactFlow
            nodes={elements.nodes}
            edges={elements.edges}
            fitView
            nodesDraggable={false}
            edgesUpdatable={false}
            elementsSelectable={false}
            zoomOnScroll
            zoomOnPinch
            defaultEdgeOptions={{
              animated: false,
              style: { stroke: "#475569", strokeWidth: 2 },
            }}
          >
            <Background />
            <Controls />
          </ReactFlow>
        </div>

        <div className="flex justify-center">
          <button
            onClick={handleDownload}
            className="bg-green-600 hover:bg-green-700 text-white text-sm px-5 py-2 rounded-lg shadow-md transition-all"
          >
            Download JSON Tree
          </button>
        </div>
      </div>
    </ReactFlowProvider>
  );
}




