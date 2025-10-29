


import React, { useState, useContext } from "react";
import { themeContext } from "../App";

export default function SearchBar({ setSearchQuery }) {
  const [input, setInput] = useState("");
  const {isDark, setDark} = useContext(themeContext)

  const handleSearch = () => {
    if (!input.trim()) return;
    setSearchQuery(input.trim());
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="flex mb-4">
      <input
        type="text"
        placeholder="$.user.address.city"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyPress}
        className="flex-grow border rounded-l-md px-3 py-2 dark:bg-gray-800 dark:text-gray-200"
      />
      <button
        onClick={handleSearch}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 rounded-r-md"
      >
        Search
      </button>
    </div>
  );
}

