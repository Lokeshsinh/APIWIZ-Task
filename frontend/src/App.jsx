



import React, { useEffect, useState } from "react";
import JsonInput from "./components/JsonInput";
import JsonTree from "./components/JsonTree";
import SearchBar from "./components/SearchBar";
import ThemeToggle from "./components/ThemeToggle";

export const themeContext =  React.createContext();
export default function App() {
  const [jsonData, setJsonData] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDark, setIsDark] = useState(false)



  return (
    <div className="min-h-screen transition-colors duration-300 flex flex-col items-center justify-center">
      <div className="max-w-5xl w-full">
        <div className="flex justify-between items-center mb-6">
          <h1 className={`text-3xl font-bold text-gray-800  ${isDark ? "text-white" : "text-black"} `}>
            JSON Tree Visualizer
          </h1>
          <themeContext.Provider value={{isDark, setIsDark}}>
          <ThemeToggle />
          </themeContext.Provider>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <themeContext.Provider value={{isDark, setIsDark}}>
          <JsonInput setJsonData={setJsonData}   />
          </themeContext.Provider>
        
          <div>
            <themeContext.Provider value={{isDark, setIsDark}}>
            <SearchBar setSearchQuery={setSearchQuery} />
            </themeContext.Provider>
            <JsonTree jsonData={jsonData} searchQuery={searchQuery} />
          </div>
        </div>
      </div>
    </div>
  );
}

