"use client";

import React from "react";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full py-16 px-6 bg-black neo-border" style={{ borderLeft: "none", borderRight: "none", borderBottom: "none", backgroundColor: "#000", color: "#fff" }}>
      <div className="max-w-container flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
        <div className="flex flex-col items-start gap-4">
          <span className="font-display font-black text-3xl uppercase tracking-wider bg-white text-black px-4 py-2 neo-border-sm" style={{ color: "#000" }}>
            GOOGLE I/O '26
          </span>
          <p className="font-sans text-xs text-gray-400 max-w-sm leading-relaxed">
            A celebration of the declaration of the Agentic Gemini Era. Built with Next.js and pure Neobrutalist design tokens.
          </p>
          <div className="flex flex-wrap gap-2 text-xs font-display font-black">
            <span className="neo-badge bg-orange text-white" style={{ backgroundColor: "hsl(var(--orange))" }}>
              THEME: AGENTIC ERA
            </span>
            <span className="neo-badge bg-purple text-white" style={{ backgroundColor: "hsl(var(--purple))" }}>
              ANTIGRAVITY 2.0
            </span>
          </div>
        </div>

        {/* Links Column */}
        <div className="flex flex-wrap gap-12">
          <div className="flex flex-col gap-3">
            <span className="font-display font-black text-sm uppercase tracking-wider text-primary" style={{ color: "hsl(var(--primary))" }}>
              📚 Resources
            </span>
            <a 
              href="https://developers.google.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="font-sans text-xs text-gray-400 hover:text-white hover:underline transition-colors"
            >
              Google Developers Hub
            </a>
            <a 
              href="https://cloud.google.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="font-sans text-xs text-gray-400 hover:text-white hover:underline transition-colors"
            >
              Google Cloud & Vertex AI
            </a>
            <a 
              href="https://github.com/google" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="font-sans text-xs text-gray-400 hover:text-white hover:underline transition-colors"
            >
              Google Open Source GitHub
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-display font-black text-sm uppercase tracking-wider text-accent" style={{ color: "hsl(var(--accent))" }}>
              ⚡ Community
            </span>
            <a 
              href="https://gdg.community.dev" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="font-sans text-xs text-gray-400 hover:text-white hover:underline transition-colors"
            >
              Developer Groups (GDG)
            </a>
            <a 
              href="https://medium.com/google-developers" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="font-sans text-xs text-gray-400 hover:text-white hover:underline transition-colors"
            >
              Google Developers Blog
            </a>
          </div>
        </div>

        {/* Back to top button */}
        <button
          onClick={handleScrollToTop}
          className="neo-btn bg-white text-black font-display font-extrabold text-xs uppercase px-4 py-3 cursor-pointer self-start md:self-auto"
          style={{ 
            color: "#000",
            backgroundColor: "#fff",
            boxShadow: "4px 4px 0px 0px hsl(var(--primary))",
            borderColor: "#fff"
          }}
        >
          ▲ BACK TO TOP
        </button>
      </div>

      <div className="max-w-container neo-divider-dashed my-8" style={{ borderColor: "#333" }}></div>

      <div className="max-w-container flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-500 font-mono gap-4">
        <span>© 2026 GOOGLE EVENT INC. DELEGATED TO ANTIGRAVITY AGENT SERVICE.</span>
        <span>LOCATION: SANDBOX-IO2026 // TIME DEPLOYED: 2026-07-04</span>
      </div>
    </footer>
  );
}
