"use client";

import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Check if dark mode is active in the document element
    const isDark = document.documentElement.classList.contains("dark");
    setIsDarkMode(isDark);
  }, []);

  const toggleDarkMode = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    if (nextDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="sticky top-0 z-50 neo-border w-full py-4 px-6 bg-primary flex items-center justify-between" style={{ borderTop: "none", borderLeft: "none", borderRight: "none", backgroundColor: "hsl(var(--primary))", color: "#000" }}>
      <div className="flex items-center gap-4">
        <span 
          className="font-display font-extrabold text-2xl uppercase tracking-wider cursor-pointer bg-white px-3 py-1 neo-border-sm neo-shadow-sm hover:translate-y-[-2px] hover:translate-x-[-2px] transition-transform duration-100"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{ color: "#000" }}
        >
          Google I/O '26
        </span>
      </div>

      <div className="hidden md-flex-row items-center gap-6">
        {["Keynotes", "Developer", "Sandbox", "Schedule"].map((item) => (
          <button
            key={item}
            onClick={() => scrollToSection(item.toLowerCase())}
            className="font-display font-bold uppercase text-sm px-3 py-1 bg-white neo-border-sm neo-shadow-sm cursor-pointer hover:translate-y-[-2px] hover:translate-x-[-2px] transition-all duration-100"
            style={{ color: "#000" }}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={toggleDarkMode}
          className="neo-btn font-display font-extrabold text-xs px-4 py-2 uppercase bg-white cursor-pointer"
          style={{ 
            boxShadow: "3px 3px 0px 0px #000",
            backgroundColor: isDarkMode ? "hsl(var(--purple))" : "hsl(var(--accent))",
            color: "#fff"
          }}
          aria-label="Toggle theme"
        >
          {isDarkMode ? "☀ LIGHT" : "☾ DARK"}
        </button>
      </div>
    </nav>
  );
}
