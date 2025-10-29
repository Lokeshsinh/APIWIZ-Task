

import React, { useEffect, useState, useRef } from "react";
import ReactFlow, { Background, Controls, ReactFlowProvider } from "reactflow";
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

      // Highlight search
      if (searchQuery) {
        const cleanedQuery = searchQuery.trim().toLowerCase();
        nodes = nodes.map((n) => {
          const path = n.data?.path?.toLowerCase() || "";
          const isMatch = cleanedQuery === path;
          return {
            ...n,
            style: {
              ...n.style,
              background: isMatch ? "red" : n.style.background,
              color: "white",
              border: isMatch ? "2px solid black" : "none",
              transition: "all 0.3s ease",
            },
          };
        });
      }

      setElements({ nodes, edges });
    }
  }, [jsonData, searchQuery]);

  
  const handleDownload = () => {
    const viewport = flowWrapper.current?.querySelector(".react-flow__viewport");
    if (!viewport) return;

    toPng(viewport, {
      backgroundColor: "#ffffff",
      cacheBust: true,
      pixelRatio: 2, 
    })
      .then((dataUrl) => {
        const link = document.createElement("a");
        link.download = "json_tree.png";
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => console.error("Download error:", err));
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
            zoomOnScroll
            zoomOnPinch
          >
            <Controls />
            <Background />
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


