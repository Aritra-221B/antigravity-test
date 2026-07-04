"use client";

import React, { useState } from "react";

interface Session {
  id: string;
  time: string;
  title: string;
  presenter: string;
  track: "AI" | "Android" | "Web" | "Cloud";
  room: string;
  description: string;
  isKeynote?: boolean;
}

export default function Schedule() {
  const [activeTrack, setActiveTrack] = useState<"All" | "AI" | "Android" | "Web" | "Cloud">("All");
  const [starredSessions, setStarredSessions] = useState<string[]>([]);
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);

  const sessions: Session[] = [
    {
      id: "s1",
      time: "10:00 AM - 11:15 AM",
      title: "Keynote: The Agentic Gemini Era",
      presenter: "Sundar Pichai & Leadership Team",
      track: "AI",
      room: "Amphitheatre (Main Stage)",
      description: "Opening keynote focused on deepening AI integration across Google's entire product stack, marking a major shift from generative AI to autonomous, task-executing AI agents.",
      isKeynote: true,
    },
    {
      id: "s2",
      time: "10:30 AM - 11:15 AM",
      title: "WebMCP: Standardizing AI Tool Calling in the Browser",
      presenter: "Chrome Web Standards Team",
      track: "Web",
      room: "Stage 4",
      description: "An in-depth introduction to Model Context Protocol (WebMCP) standard, showing how websites can expose actions and endpoints directly to AI agents using standard markup.",
    },
    {
      id: "s3",
      time: "11:30 AM - 12:15 PM",
      title: "Building Programmatic Agents with Antigravity 2.0 SDK",
      presenter: "Google Antigravity Engineering",
      track: "AI",
      room: "Stage 1 (Code Labs)",
      description: "Hands-on walkthrough of the updated Antigravity SDK. Learn to build agentic workflows, handle recursive failures, and deploy agents to secure Google-hosted nodes.",
    },
    {
      id: "s4",
      time: "11:30 AM - 12:15 PM",
      title: "What's New in Android 17 (Cinnamon Bun)",
      presenter: "Android Developer Relations",
      track: "Android",
      room: "Stage 2",
      description: "Explore the new Android Cinnamon Bun Canary release. Learn about the developer preview sunset, app bubbles for floating window multitasking, and system-wide security enhancements.",
    },
    {
      id: "s5",
      time: "12:00 PM - 12:45 PM",
      title: "Managed Agents API: Orchestrating Autonomous Workers",
      presenter: "Google Cloud Engine Group",
      track: "Cloud",
      room: "Stage 3",
      description: "Scale secure agentic workers in Google-hosted sandbox containers. Review programmatic controls, resource allocation limits, and state recovery parameters.",
    },
    {
      id: "s6",
      time: "01:00 PM - 01:45 PM",
      title: "HTML-in-Canvas: Searchable 3D layouts with WebGPU",
      presenter: "Chrome Graphics Core",
      track: "Web",
      room: "Stage 4",
      description: "Introducing HTML-in-Canvas origin trial. Render interactive DOM structures in WebGL/WebGPU canvases without sacrificing accessibility or web crawler indexing.",
    },
    {
      id: "s7",
      time: "01:30 PM - 02:15 PM",
      title: "Adaptive Layouts with Jetpack Glance & RemoteCompose",
      presenter: "Jetpack Design Team",
      track: "Android",
      room: "Stage 2",
      description: "Build fluid, responsive widget interfaces. Connect data streams across phones, foldables, cars, TVs, and XR screens using unified design primitives.",
    },
    {
      id: "s8",
      time: "02:00 PM - 02:45 PM",
      title: "Project Astra: Real-time Multimodal Visual Processing",
      presenter: "Google DeepMind Core",
      track: "AI",
      room: "Amphitheatre",
      description: "Watch the latest capabilities of Project Astra. Learn how camera feeds, real-time screen captures, and surrounding context feed into Gemini 3.5 Flash for immediate agent feedback.",
    },
    {
      id: "s9",
      time: "02:30 PM - 03:15 PM",
      title: "Chrome DevTools for Agents: Lighthouse Autopilot",
      presenter: "Chrome DevTools Engineers",
      track: "Web",
      room: "Stage 4",
      description: "Debug autonomous agents. Emulate layouts, analyze network performance, trigger form inputs, and let DevTools Lighthouse guide the agent's optimization paths automatically.",
    },
    {
      id: "s10",
      time: "03:00 PM - 03:45 PM",
      title: "AI Scam Shield & Android Notification Protections",
      presenter: "Android Security & Privacy Team",
      track: "Android",
      room: "Stage 2",
      description: "Stave off phishing attacks and scam notifications using on-device AI. Plus, learn about notification memory restrictions that prevent custom views from slowing down systems.",
    },
    {
      id: "s11",
      time: "03:30 PM - 04:15 PM",
      title: "Gemini Spark: Cloud-based 24/7 Agent Orchestration",
      presenter: "Google Cloud AI Team",
      track: "AI",
      room: "Stage 1",
      description: "How to design secure workflows that allow Gemini Spark agents to purchase goods, schedule flights, organize files, and handle emails securely while the user is offline.",
    },
    {
      id: "s12",
      time: "04:00 PM - 04:45 PM",
      title: "Angular Wiz: Navigating WebMCP Interfaces",
      presenter: "Angular Team",
      track: "Web",
      room: "Stage 4",
      description: "Optimize Angular applications for AI agents. Learn about semantic tagging, UI-exposed actions, and standard WebMCP integration practices.",
    },
    {
      id: "s13",
      time: "04:30 PM - 05:15 PM",
      title: "Encrypted Client Hello & Android 17 Networking",
      presenter: "Android Networking Engineers",
      track: "Android",
      room: "Stage 3",
      description: "Explore Encrypted Client Hello (ECH) TLS configurations that secure Server Name Indications (SNI) against network snooping and track DNS overrides.",
    }
  ];

  const filteredSessions = activeTrack === "All"
    ? sessions
    : sessions.filter((s) => s.track === activeTrack);

  const toggleStar = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (starredSessions.includes(id)) {
      setStarredSessions(starredSessions.filter((sid) => sid !== id));
    } else {
      setStarredSessions([...starredSessions, id]);
    }
  };

  const getTrackBadgeColor = (track: Session["track"]) => {
    switch (track) {
      case "AI": return "hsl(var(--primary))";
      case "Android": return "hsl(var(--orange))";
      case "Web": return "hsl(var(--secondary))";
      case "Cloud": return "hsl(var(--purple))";
    }
  };

  return (
    <section id="schedule" className="py-20 px-6 bg-paper" style={{ borderBottom: "4px solid hsl(var(--border))", minHeight: "80vh" }}>
      <div className="max-w-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="neo-badge bg-accent text-white mb-3" style={{ backgroundColor: "hsl(var(--accent))", color: "#fff" }}>
              📅 TRACK SCHEDULER
            </span>
            <h2 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tight">
              Developer Sessions
            </h2>
            <p className="max-w-lg text-sm md:text-base font-sans text-gray-700 dark:text-gray-300 mt-2">
              Browse sessions, filter by developer tracks, and build your schedule by starring keynotes and labs.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-white neo-border-sm p-2 text-black text-xs font-bold font-display" style={{ color: "#000" }}>
            <span>⭐ STARRED:</span>
            <span className="neo-badge bg-primary px-2" style={{ backgroundColor: "hsl(var(--primary))" }}>
              {starredSessions.length}
            </span>
          </div>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap gap-2 mb-10">
          {(["All", "AI", "Android", "Web", "Cloud"] as const).map((track) => (
            <button
              key={track}
              onClick={() => setActiveTrack(track)}
              className="neo-btn font-display font-extrabold text-xs md:text-sm uppercase tracking-wider px-4 py-2"
              style={{
                backgroundColor: activeTrack === track ? "hsl(var(--secondary))" : "hsl(var(--background))",
                color: activeTrack === track ? "#fff" : "hsl(var(--foreground))",
                transform: activeTrack === track ? "translate(2px, 2px)" : "none",
                boxShadow: activeTrack === track ? "2px 2px 0px 0px #000" : "3px 3px 0px 0px #000"
              }}
            >
              {track}
            </button>
          ))}
        </div>

        {/* Sessions Layout */}
        <div className="flex flex-col gap-6">
          {filteredSessions.map((session) => {
            const isStarred = starredSessions.includes(session.id);
            return (
              <div
                key={session.id}
                onClick={() => setSelectedSession(session)}
                className={`neo-card interactive flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative cursor-pointer ${session.isKeynote ? "neo-card-stripe-accent" : ""}`}
                style={{ 
                  backgroundColor: "hsl(var(--background))",
                  borderLeft: session.isKeynote ? "12px solid hsl(var(--accent))" : "4px solid hsl(var(--border))",
                  color: "hsl(var(--foreground))"
                }}
              >
                <div className="flex flex-col md:flex-row gap-4 md:items-center flex-1">
                  {/* Time badge */}
                  <div className="font-display font-extrabold text-sm md:text-base border-2 border-black dark:border-white px-3 py-1 bg-white text-black min-w-[170px] text-center" style={{ color: "#000" }}>
                    🕒 {session.time}
                  </div>

                  {/* Title & Presenter */}
                  <div>
                    <div className="flex flex-wrap gap-2 items-center mb-1">
                      <span
                        className="neo-badge text-[9px] font-black"
                        style={{ backgroundColor: getTrackBadgeColor(session.track), color: "#fff" }}
                      >
                        {session.track}
                      </span>
                      {session.isKeynote && (
                        <span className="neo-badge bg-accent text-[9px] font-black" style={{ backgroundColor: "hsl(var(--accent))", color: "#fff" }}>
                          ✦ KEYNOTE
                        </span>
                      )}
                    </div>
                    <h3 className="font-display font-black text-lg md:text-xl uppercase tracking-tight mb-1">
                      {session.title}
                    </h3>
                    <p className="text-xs text-gray-500 font-sans">
                      <strong>SPEAKER:</strong> {session.presenter} | <strong>ROOM:</strong> {session.room}
                    </p>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex items-center gap-3 w-full md:w-auto justify-between border-t border-gray-200 dark:border-gray-800 md:border-none pt-4 md:pt-0">
                  <button
                    onClick={(e) => toggleStar(session.id, e)}
                    className="neo-btn px-4 py-2 font-display text-xs"
                    style={{
                      backgroundColor: isStarred ? "hsl(var(--primary))" : "#fff",
                      color: "#000",
                      boxShadow: "2px 2px 0px 0px #000",
                      border: "2px solid #000"
                    }}
                  >
                    {isStarred ? "★ STARRED" : "☆ STAR"}
                  </button>
                  <span className="text-xl hidden md:inline">➔</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Session Detail Modal */}
        {selectedSession && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-70 animate-fade-in" style={{ backdropFilter: "blur(4px)" }}>
            <div 
              className="neo-card bg-white max-w-xl w-full p-8 relative animate-scale-up" 
              style={{ color: "#000", backgroundColor: "#fff" }}
            >
              <button 
                onClick={() => setSelectedSession(null)} 
                className="absolute top-4 right-4 neo-btn font-extrabold text-xs px-3 py-1 cursor-pointer bg-white"
                style={{ boxShadow: "2px 2px 0px 0px #000" }}
              >
                ✕ CLOSE
              </button>

              <div className="mb-6 mt-2">
                <span 
                  className="neo-badge text-xs font-black mb-3" 
                  style={{ backgroundColor: getTrackBadgeColor(selectedSession.track), color: "#fff" }}
                >
                  {selectedSession.track} TRACK
                </span>
                <h2 className="font-display font-black text-2xl uppercase tracking-tight mb-1">
                  {selectedSession.title}
                </h2>
                <div className="font-sans text-xs text-gray-500 mt-2 flex flex-col gap-1">
                  <div><strong>🕒 TIME:</strong> {selectedSession.time}</div>
                  <div><strong>🏢 LOCATION:</strong> {selectedSession.room}</div>
                  <div><strong>🗣 PRESENTER:</strong> {selectedSession.presenter}</div>
                </div>
              </div>

              <div className="neo-divider-dashed my-4"></div>

              <div className="mb-6 text-sm text-gray-700 leading-relaxed">
                {selectedSession.description}
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-dashed border-gray-300">
                <button
                  onClick={(e) => {
                    const sid = selectedSession.id;
                    const mockEvent = e as unknown as React.MouseEvent<HTMLButtonElement>;
                    toggleStar(sid, mockEvent);
                  }}
                  className="neo-btn font-display text-xs"
                  style={{
                    backgroundColor: starredSessions.includes(selectedSession.id) ? "hsl(var(--primary))" : "#fff",
                    color: "#000",
                    boxShadow: "2px 2px 0px 0px #000"
                  }}
                >
                  {starredSessions.includes(selectedSession.id) ? "★ BOOKMARKED" : "☆ ADD TO CALENDAR"}
                </button>
                
                <button
                  onClick={() => setSelectedSession(null)}
                  className="neo-btn neo-btn-secondary px-6 py-2"
                >
                  CLOSE
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
