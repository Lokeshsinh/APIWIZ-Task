import React, { useState, useContext } from "react";
import { themeContext } from "../App";

export default function JsonInput({ setJsonData }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const {isDark, setISDark} = useContext(themeContext)


  const handleGenerate = () => {
    try {
      const parsed = JSON.parse(text);
      setJsonData(parsed);
      setError("");
    } catch (err) {
      setError("Invalid JSON format");
    }
  };

  const resetJson = () => {
    setText("")
  }

  return (
    <div>
      <label className={`block mb-2 ${ isDark ?"text-gray-300": "text-white-300"}`}>
        Paste or type JSON data
      </label>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        // className="w-full h-80 border rounded-lg p-3 font-mono text-sm bg-white dark:bg-gray-800 dark:text-gray-200"
        className="w-full h-80 border rounded-l-md px-3 py-2 dark:bg-gray-800 dark:text-gray-200"
      />
      {error && <p className="text-red-500 mt-1">{error}</p>}
      <button
        onClick={handleGenerate}
        className="mt-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
      >
        Generate Tree
      </button>
      <button onClick={resetJson} className="mt-3 ml-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md">
        Reset Json
      </button>
    </div>
  );
}
