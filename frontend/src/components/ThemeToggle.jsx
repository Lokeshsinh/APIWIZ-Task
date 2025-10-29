
import React, { useState, useEffect, useContext } from "react";
import { themeContext } from "../App";


export default function ThemeToggle() {

  const {isDark, setIsDark} = useContext(themeContext)

  useEffect(() => {
     if (isDark) {
      document.body.style.backgroundColor = "black";
      document.body.style.color = "white";
    } else {
      document.body.style.backgroundColor = "white";
      document.body.style.color = "black";
    }
  }, [isDark]);

  return (
    <label className="flex items-center cursor-pointer select-none">
      <span className={`mr-3 font-medium ${isDark ? "text-white" : "text-black"}`}>
        {isDark ? "Dark" : "Light"} Mode
      </span>

      
      <input
        type="checkbox"
        checked={isDark}
        onChange={() => setIsDark(!isDark)}
        className="sr-only"
      />

      
      <div
        className={`w-12 h-6 rounded-full transition-colors duration-300 ${
          isDark ? "bg-blue-600" : "bg-gray-300"
        } relative`}
      >
       
        <div
          className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-all duration-300 ${
            isDark ? "translate-x-6" : "translate-x-0"
          }`}
        />
      </div>
    </label>
  );
}





