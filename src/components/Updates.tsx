"use client";

import React, { useState } from "react";

interface UpdateItem {
  title: string;
  badge: string;
  badgeBg: string;
  badgeText: string;
  highlight: string;
  description: string;
  details: string[];
  codeSample?: string;
}

export default function Updates() {
  const [activeTab, setActiveTab] = useState<"ai" | "android" | "web" | "hardware">("ai");
  const [selectedItem, setSelectedItem] = useState<UpdateItem | null>(null);

  const categories = {
    ai: {
      label: "🤖 AI & Agents",
      items: [
        {
          title: "Gemini 3.5 Flash",
          badge: "New Model",
          badgeBg: "hsl(var(--primary))",
          badgeText: "#000",
          highlight: "4x Speed Upgrade & Agentic Focus",
          description: "Optimized for lightning-fast execution and long-running autonomous workflows.",
          details: [
            "Outperforms predecessors in coding and agentic reasoning benchmarks.",
            "Drastically reduced token latency to power instantaneous agent responses.",
            "Integrated with Project Astra for real-time camera, screen, and audio processing."
          ],
          codeSample: `import { gemini } from '@google/ai';\n\nconst agent = await gemini.initAgent({\n  model: 'gemini-3.5-flash',\n  temperature: 0.2,\n  capabilities: ['web-search', 'code-execution']\n});`
        },
        {
          title: "Gemini Spark",
          badge: "24/7 Agent",
          badgeBg: "hsl(var(--accent))",
          badgeText: "#fff",
          highlight: "Personal Background Clouds",
          description: "An autonomous cloud agent running 24/7 in the background.",
          details: [
            "Handles scheduling, automated ticket purchasing, and smart research summaries.",
            "Integrates into Chrome via WebMCP to complete multi-step tasks across web pages.",
            "Continuous state tracking with secure sandboxed execution environments."
          ]
        },
        {
          title: "Antigravity 2.0",
          badge: "Agent Platform",
          badgeBg: "hsl(var(--purple))",
          badgeText: "#fff",
          highlight: "Programmatic Orchestration SDK",
          description: "Google's flagship agent-first development platform.",
          details: [
            "Includes a fully rebuilt Programmatic SDK for complex agent orchestration.",
            "Managed Agents API runs agents in secure, Google-hosted remote nodes.",
            "Built-in state synchronization and automated error self-healing capabilities."
          ],
          codeSample: `import { Antigravity } from '@google/antigravity';\n\nconst space = new Antigravity.Workspace();\nconst agent = await space.spawnAgent({\n  role: 'Coder',\n  permissions: ['fs:read', 'terminal:run']\n});`
        }
      ]
    },
    android: {
      label: "📱 Android 17",
      items: [
        {
          title: "Android Canary",
          badge: "OS Release",
          badgeBg: "hsl(var(--orange))",
          badgeText: "#fff",
          highlight: "Codename: Cinnamon Bun",
          description: "Discontinuing traditional Developer Previews in favor of always-on Canary testing.",
          details: [
            "Continuous OTA updates for faster developer validation cycle.",
            "Adaptive-first standards with Jetpack Glance & RemoteCompose.",
            "Unified layouts across mobile, foldables, cars, TVs, and XR."
          ]
        },
        {
          title: "AI Scam Shield",
          badge: "Security",
          badgeBg: "hsl(var(--green))",
          badgeText: "#fff",
          highlight: "Notification Scrutiny",
          description: "On-device AI detection to prevent notification hijack and messaging fraud.",
          details: [
            "Identifies and flags malicious message contents before they display.",
            "Notification memory restrictions block custom views from stealing system resources.",
            "Session-only location sharing with revokable 'Temporary Location' buttons."
          ]
        },
        {
          title: "Encrypted Hello",
          badge: "Privacy",
          badgeBg: "hsl(var(--secondary))",
          badgeText: "#fff",
          highlight: "TLS extension SNI Encryption",
          description: "Encrypted Client Hello (ECH) prevents SNI network snooping.",
          details: [
            "Blocks ISP tracking of hostnames visited during secure connections.",
            "System Contact Picker limits application visibility to selected numbers.",
            "WebGPU standard blocking options for Chrome Dev tools under high security mode."
          ]
        }
      ]
    },
    web: {
      label: "🌐 Web & DevTools",
      items: [
        {
          title: "WebMCP Protocol",
          badge: "Standard",
          badgeBg: "hsl(var(--secondary))",
          badgeText: "#fff",
          highlight: "Model Context Protocol for Web",
          description: "Standardizing how web applications expose forms and APIs to AI agents.",
          details: [
            "Allows AI assistants to crawl, fill, and submit forms safely.",
            "Allows developers to declare AI capabilities directly in HTML head tags.",
            "Supported natively in Chrome 140+ and Angular Wiz frameworks."
          ],
          codeSample: `<!-- Exposing tools to agents -->\n<link rel="mcp-manifest" href="/tools-manifest.json">\n<meta name="agent:action" content="book-flight">`
        },
        {
          title: "Chrome Agent-DevTools",
          badge: "DevTools",
          badgeBg: "hsl(var(--primary))",
          badgeText: "#000",
          highlight: "Lighthouse Autopilot",
          description: "A developer tool suite specifically built to debug and profile agent actions.",
          details: [
            "AI agents can trigger DevTools API to emulate layout dimensions and network speeds.",
            "Integrates Lighthouse metrics directly with LLM diagnostic prompts.",
            "Visualized command sequence tracking with breakpoint stepping for agent prompts."
          ]
        },
        {
          title: "HTML-in-Canvas",
          badge: "Graphics",
          badgeBg: "hsl(var(--accent))",
          badgeText: "#fff",
          highlight: "WebGPU Origin Trial",
          description: "Embed real DOM structure inside a hardware-accelerated 3D canvas.",
          details: [
            "Allows high performance 3D overlays without losing text searchability or screenreader access.",
            "Perfect for immersive 3D store fronts and agent visual interfaces.",
            "Renders directly to WebGL/WebGPU context with full layout synchronization."
          ]
        }
      ]
    },
    hardware: {
      label: "🔌 Hardware",
      items: [
        {
          title: "Tensor G5",
          badge: "Custom Silicon",
          badgeBg: "hsl(var(--purple))",
          badgeText: "#fff",
          highlight: "Google's 1st Fully In-House SoC",
          description: "Moving from Samsung to TSMC 3nm Node to optimize thermal efficiency.",
          details: [
            "Google designed custom micro-architecture for TPU acceleration.",
            "Dramatically reduced heat throttling on compute-heavy local agent execution.",
            "Shipped on Pixel 10 and optimized for Android 17 kernel 6.12 upgrade."
          ]
        },
        {
          title: "Pixel 11 Sneak Peek",
          badge: "Future Device",
          badgeBg: "hsl(var(--orange))",
          badgeText: "#fff",
          highlight: "Tensor G6 on TSMC 2nm",
          description: "Early validation of the upcoming Pixel 11 line.",
          details: [
            "Features the futuristic TSMC 2nm process node for extreme energy density.",
            "Pixel Glow notification lighting around the physical frame.",
            "Includes Pixel 11 Pro Fold with a wide 8-inch high-brightness inner screen."
          ]
        },
        {
          title: "Smart Eyewear",
          badge: "Wearables",
          badgeBg: "hsl(var(--green))",
          badgeText: "#fff",
          highlight: "Warby Parker & Gentle Monster Co-Lab",
          description: "Audio-focused smart glasses powered by Gemini Live.",
          details: [
            "Directional open-ear acoustics for real-time translation and voice assistance.",
            "No camera styling for comfortable and discrete everyday wear.",
            "Integration with Android XR developer interfaces."
          ]
        }
      ]
    }
  };

  return (
    <section id="keynotes" className="py-20 px-4 neo-border-lg" style={{ backgroundColor: "hsl(var(--background))", borderLeft: "none", borderRight: "none" }}>
      <div className="max-w-container">
        <div className="flex flex-col items-start mb-12">
          <span className="neo-badge bg-primary mb-3" style={{ backgroundColor: "hsl(var(--primary))", color: "#000" }}>
            🔍 ANNOUNCEMENTS BROWSER
          </span>
          <h2 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tight">
            I/O 2026 Key Highlights
          </h2>
          <p className="max-w-xl text-sm md:text-base font-sans mt-2 text-gray-700 dark:text-gray-300">
            Explore the developer announcements direct from the official Google I/O dataset. Click any highlight to view code examples and technical specs.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap gap-3 mb-10">
          {(Object.keys(categories) as Array<keyof typeof categories>).map((key) => (
            <button
              key={key}
              onClick={() => {
                setActiveTab(key);
                setSelectedItem(null);
              }}
              className="neo-btn font-display font-extrabold text-sm md:text-base tracking-wider"
              style={{
                backgroundColor: activeTab === key ? "hsl(var(--primary))" : "hsl(var(--background))",
                color: activeTab === key ? "#000" : "hsl(var(--foreground))",
                transform: activeTab === key ? "translate(2px, 2px)" : "none",
                boxShadow: activeTab === key ? "2px 2px 0px 0px #000" : "var(--shadow-offset) var(--shadow-offset) 0px 0px #000"
              }}
            >
              {categories[key].label}
            </button>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-3 gap-8">
          {categories[activeTab].items.map((item, idx) => (
            <div
              key={idx}
              className="neo-card interactive flex flex-col justify-between neo-card-stripe-primary relative cursor-pointer"
              onClick={() => setSelectedItem(item)}
              style={{ minHeight: "320px", color: "hsl(var(--foreground))" }}
            >
              <div className="neo-pin"></div>
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="neo-badge text-[10px] font-black"
                    style={{ backgroundColor: item.badgeBg, color: item.badgeText }}
                  >
                    {item.badge}
                  </span>
                </div>
                <h3 className="font-display font-black text-2xl mb-1 uppercase tracking-tight">
                  {item.title}
                </h3>
                <h4 className="font-sans font-bold text-xs uppercase mb-4 text-secondary" style={{ color: "hsl(var(--secondary))" }}>
                  {item.highlight}
                </h4>
                <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  {item.description}
                </p>
              </div>
              
              <div className="border-t-2 border-black dark:border-white pt-4 mt-6 flex justify-between items-center">
                <span className="font-display font-black text-xs uppercase text-accent" style={{ color: "hsl(var(--accent))" }}>
                  ⚡ Read Full Specs
                </span>
                <span className="text-xl">➔</span>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Modal/Overlay */}
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-70 animate-fade-in" style={{ backdropFilter: "blur(4px)" }}>
            <div 
              className="neo-card bg-white max-w-2xl w-full p-8 relative animate-scale-up" 
              style={{ color: "#000", backgroundColor: "#fff", maxHeight: "90vh", overflowY: "auto" }}
            >
              <button 
                onClick={() => setSelectedItem(null)} 
                className="absolute top-4 right-4 neo-btn font-extrabold text-xs px-3 py-1 cursor-pointer bg-white"
                style={{ boxShadow: "2px 2px 0px 0px #000" }}
              >
                ✕ CLOSE
              </button>

              <div className="mb-6 mt-2">
                <span 
                  className="neo-badge text-xs font-black mb-3" 
                  style={{ backgroundColor: selectedItem.badgeBg, color: selectedItem.badgeText }}
                >
                  {selectedItem.badge}
                </span>
                <h2 className="font-display font-black text-3xl uppercase tracking-tight mb-1">
                  {selectedItem.title}
                </h2>
                <h4 className="font-display font-bold text-sm text-secondary uppercase tracking-wider">
                  {selectedItem.highlight}
                </h4>
              </div>

              <div className="neo-divider-dashed my-4"></div>

              <div className="mb-6">
                <h5 className="font-display font-black text-xs uppercase mb-3 text-orange" style={{ color: "hsl(var(--orange))" }}>
                  📋 TECHNICAL SPECIFICATIONS
                </h5>
                <ul className="list-none flex flex-col gap-3">
                  {selectedItem.details.map((detail, idx) => (
                    <li key={idx} className="flex gap-2 items-start text-sm">
                      <span className="text-green font-bold" style={{ color: "hsl(var(--green))" }}>✔</span>
                      <span className="text-gray-700">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedItem.codeSample && (
                <div className="mb-6">
                  <h5 className="font-display font-black text-xs uppercase mb-3 text-purple" style={{ color: "hsl(var(--purple))" }}>
                    ⌨ DEVELOPER CODE SNIPPET
                  </h5>
                  <pre className="neo-border bg-black text-green-400 p-4 font-mono text-xs overflow-x-auto" style={{ color: "#4ade80", backgroundColor: "#000" }}>
                    <code>{selectedItem.codeSample}</code>
                  </pre>
                </div>
              )}

              <div className="flex justify-end pt-4 border-t border-dashed border-gray-300">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="neo-btn neo-btn-primary px-6 py-2"
                >
                  GOT IT
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
