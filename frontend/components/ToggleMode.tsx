"use client";
import { Flame, FlameIcon, Moon } from "lucide-react";
import React, { useEffect, useState } from "react";

const ToggleMode = () => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("isDarkMode");
    return saved ? JSON.parse(saved) : true;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    localStorage.setItem("isDarkMode", JSON.stringify(isDarkMode));
  }, [isDarkMode]);
  s;
  return (
    <button onClick={() => setIsDarkMode((prev) => !prev)} className="">
      {isDarkMode ? (
        <FlameIcon className="size-12 rounded-full px-2 py-2 dark:text-black bg-secondary-color cursor-pointer shadow-md" />
      ) : (
        <Moon className="size-12 rounded-full px-2 py-2 bg-gray-200 cursor-pointer shadow-md" />
      )}
    </button>
  );
};

export default ToggleMode;
