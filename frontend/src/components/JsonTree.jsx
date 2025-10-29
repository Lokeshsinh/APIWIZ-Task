

// import React, { useEffect, useState } from "react";
// import ReactFlow, { Background, Controls } from "reactflow";
// import { jsonToFlow, layoutElements } from "../utils/jsonToFlow";
// import "reactflow/dist/style.css";

// export default function JsonTree({ jsonData, searchQuery }) {
//   const [elements, setElements] = useState({ nodes: [], edges: [] });

//   useEffect(() => {
//     if (jsonData) {
//       let { nodes, edges } = jsonToFlow(jsonData);
//       ({ nodes, edges } = layoutElements(nodes, edges));

//       // Highlight searched node (by JSON path)
//       if (searchQuery) {
//         const cleanedQuery = searchQuery.trim().toLowerCase();

//         nodes = nodes.map((n) => {
//           const path = n.data?.path?.toLowerCase() || "";
//           const isMatch = cleanedQuery === path;

//           return {
//             ...n,
//             style: {
//               ...n.style,
//               background: isMatch ? "red" : n.style.background,
//               color: "white",
//               border: isMatch ? "2px solid black" : "none",
//               transition: "all 0.3s ease",
//             },
//           };
//         });
//       }

//       setElements({ nodes, edges });
//     }
//   }, [jsonData, searchQuery]);

//   if (!jsonData)
//     return (
//       <div className="text-gray-500 dark:text-gray-400 text-center mt-20">
//         Your tree will appear here
//       </div>
//     );

//   return (
//     <div className="h-[27rem] border rounded-lg overflow-auto scroll-smooth bg-white dark:bg-gray-800">
//       <ReactFlow
//         nodes={elements.nodes}
//         edges={elements.edges}
//         fitView
//         nodesDraggable={false}
//         zoomOnScroll={true}
//         zoomOnPinch={true}
//       >
//         <Controls />
//         <Background />
//       </ReactFlow>
//     </div>
//   );
// }

// import React, { useEffect, useState, useRef } from "react";
// import ReactFlow, { Background, Controls } from "reactflow";
// import { toPng } from "html-to-image";
// import { jsonToFlow, layoutElements } from "../utils/jsonToFlow";
// import "reactflow/dist/style.css";

// export default function JsonTree({ jsonData, searchQuery }) {
//   const [elements, setElements] = useState({ nodes: [], edges: [] });
//   const flowRef = useRef(null); // 🔹 ReactFlow container ref

//   useEffect(() => {
//     if (jsonData) {
//       let { nodes, edges } = jsonToFlow(jsonData);
//       ({ nodes, edges } = layoutElements(nodes, edges));

//       // Highlight searched node (by JSON path)
//       if (searchQuery) {
//         const cleanedQuery = searchQuery.trim().toLowerCase();
//         nodes = nodes.map((n) => {
//           const path = n.data?.path?.toLowerCase() || "";
//           const isMatch = cleanedQuery === path;
//           return {
//             ...n,
//             style: {
//               ...n.style,
//               background: isMatch ? "red" : n.style.background,
//               color: "white",
//               border: isMatch ? "2px solid black" : "none",
//               transition: "all 0.3s ease",
//             },
//           };
//         });
//       }

//       setElements({ nodes, edges });
//     }
//   }, [jsonData, searchQuery]);

//   // 🔹 Download image handler
//   const handleDownload = () => {
//     if (!flowRef.current) return;

//     toPng(flowRef.current, {
//       backgroundColor: "#ffffff",
//       cacheBust: true,
//     })
//       .then((dataUrl) => {
//         const link = document.createElement("a");
//         link.download = "json_tree.png";
//         link.href = dataUrl;
//         link.click();
//       })
//       .catch((err) => {
//         console.error("Error downloading image:", err);
//       });
//   };

//   if (!jsonData)
//     return (
//       <div className="text-gray-500 dark:text-gray-400 text-center mt-20">
//         Your tree will appear here
//       </div>
//     );

//   return (
//     <div className="flex flex-col gap-4">
//       {/* 🔹 ReactFlow Container */}
//       <div
//         ref={flowRef}
//         className="h-[27rem] border rounded-lg overflow-auto scroll-smooth bg-white dark:bg-gray-800"
//       >
//         <ReactFlow
//           nodes={elements.nodes}
//           edges={elements.edges}
//           fitView
//           nodesDraggable={false}
//           zoomOnScroll={true}
//           zoomOnPinch={true}
//         >
//           <Controls />
//           <Background />
//         </ReactFlow>
//       </div>

//       {/* 🔹 Button Below */}
//       <div className="flex justify-center">
//         <button
//           onClick={handleDownload}
//           className="bg-green-600 hover:bg-green-700 text-white text-sm px-5 py-2 rounded-lg shadow-md transition-all"
//         >
//           ⬇️ Download Tree as Image
//         </button>
//       </div>
//     </div>
//   );
// }
// import React, { useEffect, useState, useRef } from "react";
// import ReactFlow, { Background, Controls } from "reactflow";
// import * as htmlToImage from "html-to-image";
// import { jsonToFlow, layoutElements } from "../utils/jsonToFlow";
// import "reactflow/dist/style.css";

// export default function JsonTree({ jsonData, searchQuery }) {
//   const [elements, setElements] = useState({ nodes: [], edges: [] });
//   const flowRef = useRef(null);

//   useEffect(() => {
//     if (jsonData) {
//       let { nodes, edges } = jsonToFlow(jsonData);
//       ({ nodes, edges } = layoutElements(nodes, edges));

//       if (searchQuery) {
//         const cleanedQuery = searchQuery.trim().toLowerCase();
//         nodes = nodes.map((n) => {
//           const path = n.data?.path?.toLowerCase() || "";
//           const isMatch = cleanedQuery === path;
//           return {
//             ...n,
//             style: {
//               ...n.style,
//               background: isMatch ? "red" : n.style.background,
//               color: "white",
//               border: isMatch ? "2px solid black" : "none",
//               transition: "all 0.3s ease",
//             },
//           };
//         });
//       }

//       setElements({ nodes, edges });
//     }
//   }, [jsonData, searchQuery]);

//   // ✅ FIXED Download function that includes lines
//   const handleDownload = async () => {
//     if (!flowRef.current) return;

//     // React Flow renders edges in `.react-flow__renderer`
//     const node = flowRef.current.querySelector(".react-flow__renderer");

//     // Temporarily hide controls (optional)
//     const controls = flowRef.current.querySelector(".react-flow__controls");
//     if (controls) controls.style.display = "none";

//     try {
//       const dataUrl = await htmlToImage.toPng(node, {
//         quality: 1,
//         backgroundColor: "#ffffff",
//         style: { transform: "scale(1)" },
//       });

//       const link = document.createElement("a");
//       link.download = "json_tree.png";
//       link.href = dataUrl;
//       link.click();
//     } catch (err) {
//       console.error("Error downloading image:", err);
//     } finally {
//       if (controls) controls.style.display = "block";
//     }
//   };

//   if (!jsonData)
//     return (
//       <div className="text-gray-500 dark:text-gray-400 text-center mt-20">
//         Your tree will appear here
//       </div>
//     );

//   return (
//     <div className="flex flex-col gap-4">
//       {/* 🔹 ReactFlow Container */}
//       <div
//         ref={flowRef}
//         className="h-[27rem] border rounded-lg overflow-auto scroll-smooth bg-white dark:bg-gray-800 relative"
//       >
//         <ReactFlow
//           nodes={elements.nodes}
//           edges={elements.edges}
//           fitView
//           nodesDraggable={false}
//           zoomOnScroll={true}
//           zoomOnPinch={true}
//         >
//           <Controls />
//           <Background />
//         </ReactFlow>
//       </div>

//       {/* 🔹 Button Below */}
//       <div className="flex justify-center">
//         <button
//           onClick={handleDownload}
//           className="bg-green-600 hover:bg-green-700 text-white text-sm px-5 py-2 rounded-lg shadow-md transition-all"
//         >
//           ⬇️ Download Tree as Image
//         </button>
//       </div>
//     </div>
//   );
// }


// import React, { useEffect, useState, useRef } from "react";
// import ReactFlow, { Background, Controls, ReactFlowProvider } from "reactflow";
// import { toPng } from "html-to-image";
// import { jsonToFlow, layoutElements } from "../utils/jsonToFlow";
// import "reactflow/dist/style.css";

// export default function JsonTree({ jsonData, searchQuery }) {
//   const [elements, setElements] = useState({ nodes: [], edges: [] });
//   const flowWrapper = useRef(null);

//   useEffect(() => {
//     if (jsonData) {
//       let { nodes, edges } = jsonToFlow(jsonData);
//       ({ nodes, edges } = layoutElements(nodes, edges));

//       if (searchQuery) {
//         const cleanedQuery = searchQuery.trim().toLowerCase();
//         nodes = nodes.map((n) => {
//           const path = n.data?.path?.toLowerCase() || "";
//           const isMatch = cleanedQuery === path;
//           return {
//             ...n,
//             style: {
//               ...n.style,
//               background: isMatch ? "red" : n.style.background,
//               color: "white",
//               border: isMatch ? "2px solid black" : "none",
//               transition: "all 0.3s ease",
//             },
//           };
//         });
//       }

//       setElements({ nodes, edges });
//     }
//   }, [jsonData, searchQuery]);

//   // ✅ Capture full flow (including edges)
//   const handleDownload = () => {
//     const flow = flowWrapper.current?.querySelector(".react-flow__viewport");
//     if (!flow) return;

//     toPng(flow, {
//       backgroundColor: "#ffffff",
//       cacheBust: true,
//       pixelRatio: 2, // higher quality
//     })
//       .then((dataUrl) => {
//         const link = document.createElement("a");
//         link.download = "json_tree_connected.png";
//         link.href = dataUrl;
//         link.click();
//       })
//       .catch((err) => console.error("Download error:", err));
//   };

//   if (!jsonData)
//     return (
//       <div className="text-gray-500 text-center mt-20">
//         Your tree will appear here
//       </div>
//     );

//   return (
//     <ReactFlowProvider>
//       <div className="flex flex-col gap-4">
//         {/* Flow Wrapper */}
//         <div
//           ref={flowWrapper}
//           className="h-[27rem] border rounded-lg overflow-auto scroll-smooth bg-white"
//         >
//           <ReactFlow
//             nodes={elements.nodes}
//             edges={elements.edges}
//             fitView
//             nodesDraggable={false}
//             zoomOnScroll
//             zoomOnPinch
//           >
//             <Controls />
//             <Background />
//           </ReactFlow>
//         </div>

//         {/* Download Button */}
//         <div className="flex justify-center">
//           <button
//             onClick={handleDownload}
//             className="bg-green-600 hover:bg-green-700 text-white text-sm px-5 py-2 rounded-lg shadow-md transition-all"
//           >
//             ⬇️ Download Tree with Lines
//           </button>
//         </div>
//       </div>
//     </ReactFlowProvider>
//   );
// }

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


// {
//   "user": {
//     "id": 1,
//     "name": "John Doe",
//     "items": [
//       { "name": "item1" },
//       { "name": "item2" }
//     ]
//   }
// }