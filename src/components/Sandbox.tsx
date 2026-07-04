"use client";

import React, { useState, useEffect, useRef } from "react";

interface AgentTemplate {
  name: string;
  role: string;
  color: string;
  file: string;
  code: string;
  logs: string[];
}

export default function Sandbox() {
  const [activeTemplate, setActiveTemplate] = useState<number>(0);
  const [activeFileTab, setActiveFileTab] = useState<"code" | "manifest">("code");
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [agentStatus, setAgentStatus] = useState<"IDLE" | "DEPLOYING" | "ACTIVE">("IDLE");
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const templates: AgentTemplate[] = [
    {
      name: "Antigravity Coder",
      role: "Autonomously writes, refactors, and lints TS/Next.js code.",
      color: "hsl(var(--primary))",
      file: "coder_agent.ts",
      code: `import { Antigravity, FileSystem } from "@google/antigravity";

// Spawn Coder Agent instance
const coder = new Antigravity.Agent({
  name: "Antigravity Coder",
  role: "UX Builder",
  workspace: "inherit"
});

// Watch codebase for user prompts
coder.on("task", async (prompt) => {
  console.log("Analyzing task:", prompt.text);
  const patch = await coder.proposePatch({
    instruction: prompt.text,
    files: ["src/components/Navbar.tsx", "src/components/Hero.tsx"]
  });

  await FileSystem.apply(patch);
  console.log("Applied patch successfully!");
  await coder.runCommand("npm run build");
});`,
      logs: [
        "[SYSTEM] Launching Antigravity Coder Container...",
        "[CONFIG] Reading workspace root context (c:\\Users\\sreya\\Desktop\\AG-test)...",
        "[VERIFY] Loading dependencies from package.json... React 19.2.4 detected.",
        "[SECURITY] Checking system access permissions... OK (Workspace-level scope)",
        "[COMPILE] Transpiling typescript model interfaces...",
        "[DEPLOY] Spinning up isolated sandbox VM on Vertex Engine...",
        "[STATUS] Syncing files with branch share context...",
        "[SUCCESS] Agent 'Antigravity Coder' successfully activated at node-coder-8921.",
        "[RUNNING] Awaiting developer prompt or file modifications..."
      ]
    },
    {
      name: "WebMCP Auditor",
      role: "Audits pages for WebMCP compatibility and agent readability.",
      color: "hsl(var(--secondary))",
      file: "auditor_agent.ts",
      code: `import { WebMCP } from "@google/webmcp";
import { ChromeDevTools } from "@google/devtools";

const auditor = new WebMCP.Auditor({
  target: "https://mlk-event.aritrab.me",
  mode: "lighthouse-autopilot"
});

auditor.on("audit:start", async () => {
  const browser = await ChromeDevTools.launch();
  await browser.navigateTo(auditor.target);
  
  // Emulate mobile screens and inspect manifest
  const report = await browser.runLighthouseAudit({
    categories: ["accessibility", "performance", "webmcp-readability"]
  });

  if (report.score < 0.9) {
    await auditor.autoRepair({
      elements: report.failingElements,
      prompt: "Adjust labels to match schema.org context"
    });
  }
});`,
      logs: [
        "[SYSTEM] Bootstrapping WebMCP Auditor Agent...",
        "[NETWORK] Binding Chrome DevTools endpoint...",
        "[CONFIG] Loading WebMCP protocol definitions v1.1.2...",
        "[SECURITY] TLS Encrypted Client Hello (ECH) verified. SNI encrypted.",
        "[LINT] Auditing document hierarchy... Found 1 h1 tag (Perfect).",
        "[TEST] Emulating agent navigation across Sandbox tabs... PASS",
        "[DEPLOY] Launching Chrome Headless instance in Google Cloud Node...",
        "[SUCCESS] WebMCP Auditor is now monitoring mlk-event.aritrab.me.",
        "[RUNNING] Standing by for live traffic audits..."
      ]
    },
    {
      name: "Astra Scanner",
      role: "Monitors layout screens and reports UX shift anomalies.",
      color: "hsl(var(--accent))",
      file: "scanner_agent.ts",
      code: `import { Astra } from "@google/astra";
import { RemoteCompose } from "@google/android17";

const scanner = new Astra.LayoutScanner({
  targetViewport: { width: 1024, height: 768 },
  refreshIntervalMs: 500
});

scanner.on("layout:change", async (snapshot) => {
  // Capture dynamic UI screenshot and inspect shift metrics
  const layoutShift = Astra.calculateCLS(snapshot.previous, snapshot.current);
  
  if (layoutShift > 0.05) {
    console.warn("CLS Limit exceeded! Shift detected:", layoutShift);
    await RemoteCompose.realign({
      elements: snapshot.displacedElements,
      strategy: "neobrutalist-absolute-grid"
    });
  }
});`,
      logs: [
        "[SYSTEM] Initializing Astra Visual Layout Scanner...",
        "[GRAPHICS] Connecting to WebGL/WebGPU context...",
        "[CONFIG] Mapping layout viewports for RemoteCompose...",
        "[TEST] Simulating screen shift metrics on responsive wrapper...",
        "[CHECK] Checking CLS anomaly boundaries... OK (0.01 limit)",
        "[DEPLOY] Activating real-time layout snapshot loops...",
        "[SUCCESS] Astra Scanner listening on responsive layouts.",
        "[RUNNING] Visual shift scanning is ACTIVE..."
      ]
    }
  ];

  const currentTemplate = templates[activeTemplate];

  useEffect(() => {
    setTerminalLogs(["// IDE Terminal ready. Select an agent and click DEPLOY AGENT."]);
    setAgentStatus("IDLE");
    setIsRunning(false);
  }, [activeTemplate]);

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [terminalLogs]);

  const handleDeploy = () => {
    if (isRunning) return;
    setIsRunning(true);
    setAgentStatus("DEPLOYING");
    setTerminalLogs([]);

    let step = 0;
    const interval = setInterval(() => {
      if (step < currentTemplate.logs.length) {
        setTerminalLogs((prev) => [...prev, currentTemplate.logs[step]]);
        step++;
      } else {
        clearInterval(interval);
        setIsRunning(false);
        setAgentStatus("ACTIVE");
      }
    }, 600);
  };

  const getStatusColor = () => {
    switch (agentStatus) {
      case "IDLE": return "hsl(var(--orange))";
      case "DEPLOYING": return "hsl(var(--primary))";
      case "ACTIVE": return "hsl(var(--green))";
    }
  };

  return (
    <section id="sandbox" className="py-20 px-4 bg-paper" style={{ borderBottom: "4px solid hsl(var(--border))" }}>
      <div className="max-w-container">
        <div className="flex flex-col items-start mb-12">
          <span className="neo-badge bg-purple text-white mb-3" style={{ backgroundColor: "hsl(var(--purple))", color: "#fff" }}>
            🖥 AGENT SANDBOX
          </span>
          <h2 className="font-display font-black text-3xl md:text-5xl uppercase tracking-tight">
            Antigravity IDE Playground
          </h2>
          <p className="max-w-xl text-sm md:text-base font-sans mt-2 text-gray-700 dark:text-gray-300">
            Deploy real-time test agents inside the Antigravity 2.0 Web Sandbox. Watch them perform layout scans, code verification, and check network statuses in the emulator terminal below.
          </p>
        </div>

        {/* Templates Selector */}
        <div className="flex flex-col md-flex-row gap-4 mb-8">
          {templates.map((tpl, idx) => (
            <div
              key={idx}
              onClick={() => !isRunning && setActiveTemplate(idx)}
              className="neo-card interactive flex-1 p-6 relative cursor-pointer"
              style={{
                backgroundColor: activeTemplate === idx ? tpl.color : "hsl(var(--background))",
                color: activeTemplate === idx ? "#000" : "hsl(var(--foreground))",
                borderColor: "hsl(var(--border))",
                opacity: isRunning ? 0.6 : 1,
              }}
            >
              <div className="neo-pin"></div>
              <h3 className="font-display font-black text-xl uppercase mb-2">
                {tpl.name}
              </h3>
              <p className="text-xs leading-relaxed opacity-90">
                {tpl.role}
              </p>
            </div>
          ))}
        </div>

        {/* IDE UI Container */}
        <div className="grid grid-cols-1 lg-grid-cols-2 neo-border-lg overflow-hidden" style={{ minHeight: "500px", backgroundColor: "#1e1e1e" }}>
          
          {/* Left panel: Code Editor */}
          <div className="flex flex-col border-b-4 lg:border-b-0 lg:border-r-4 border-black dark:border-white" style={{ backgroundColor: "#151515" }}>
            {/* Editor tab header */}
            <div className="flex bg-black border-b-2 border-black dark:border-white text-gray-400 text-xs font-mono">
              <button
                onClick={() => setActiveFileTab("code")}
                className="px-4 py-3 border-r-2 border-black dark:border-white font-bold"
                style={{
                  backgroundColor: activeFileTab === "code" ? "#1e1e1e" : "#0c0c0c",
                  color: activeFileTab === "code" ? "#fff" : "#999",
                }}
              >
                📝 {currentTemplate.file}
              </button>
              <button
                onClick={() => setActiveFileTab("manifest")}
                className="px-4 py-3 border-r-2 border-black dark:border-white font-bold"
                style={{
                  backgroundColor: activeFileTab === "manifest" ? "#1e1e1e" : "#0c0c0c",
                  color: activeFileTab === "manifest" ? "#fff" : "#999",
                }}
              >
                ⚙ manifest.json
              </button>
            </div>

            {/* Editor Textarea */}
            <div className="flex-1 p-6 font-mono text-xs overflow-x-auto" style={{ color: "#fafafa", lineHeight: "1.6" }}>
              {activeFileTab === "code" ? (
                <pre><code>{currentTemplate.code}</code></pre>
              ) : (
                <pre><code>{`{
  "agent_id": "${currentTemplate.name.toLowerCase().replace(" ", "-")}",
  "version": "2.0.0",
  "engine": "antigravity-v2",
  "security_policy": {
    "network": "restricted",
    "fs": "sandbox-only",
    "encrypted_client_hello": true
  },
  "mcp_tools": [
    "fs:read",
    "fs:patch",
    "terminal:audit",
    "browser:navigate"
  ]
}`}</code></pre>
              )}
            </div>

            {/* Actions Bar */}
            <div className="p-4 bg-black border-t-2 border-black dark:border-white flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ backgroundColor: getStatusColor() }}></span>
                <span className="font-mono text-[10px] font-bold uppercase text-gray-400">
                  STATUS: <span style={{ color: getStatusColor() }}>{agentStatus}</span>
                </span>
              </div>

              <button
                onClick={handleDeploy}
                disabled={isRunning || agentStatus === "ACTIVE"}
                className="neo-btn px-4 py-2 font-display text-xs uppercase"
                style={{
                  backgroundColor: agentStatus === "ACTIVE" ? "hsl(var(--green))" : "hsl(var(--primary))",
                  color: "#000",
                  boxShadow: "2px 2px 0px 0px #000",
                  opacity: isRunning || agentStatus === "ACTIVE" ? 0.7 : 1,
                  cursor: isRunning || agentStatus === "ACTIVE" ? "not-allowed" : "pointer"
                }}
              >
                {agentStatus === "ACTIVE" ? "✓ DEPLOYED" : isRunning ? "⏳ DEPLOYING..." : "⚡ DEPLOY AGENT"}
              </button>
            </div>
          </div>

          {/* Right panel: Terminal Simulator */}
          <div className="flex flex-col bg-black text-white font-mono text-xs p-6" style={{ minHeight: "350px" }}>
            <div className="flex items-center justify-between border-b border-gray-800 pb-3 mb-4">
              <span className="text-gray-500 font-bold uppercase tracking-wider text-[10px]">
                📟 Antigravity Terminal Output
              </span>
              <button 
                onClick={() => setTerminalLogs(["// Terminal reset. Awaiting action."])}
                className="text-gray-500 hover:text-white underline cursor-pointer text-[10px]"
                style={{ background: "none", border: "none" }}
              >
                Clear Output
              </button>
            </div>

            <div className="flex-1 overflow-y-auto flex flex-col gap-2 font-mono text-green-400" style={{ color: "#4ade80" }}>
              {terminalLogs.map((log, index) => {
                let color = "#4ade80";
                if (log.startsWith("[SYSTEM]")) color = "#a333ff";
                if (log.startsWith("[CONFIG]")) color = "#1462ff";
                if (log.startsWith("[SUCCESS]")) color = "#1cc253";
                if (log.startsWith("[SECURITY]")) color = "#ff6600";
                return (
                  <div key={index} style={{ color }}>
                    {log}
                  </div>
                );
              })}
              {isRunning && (
                <div className="flex gap-1 items-center text-white mt-1 animate-pulse">
                  <span>█</span>
                  <span>Executing deployment operations...</span>
                </div>
              )}
              <div ref={terminalEndRef} />
            </div>

            {agentStatus === "ACTIVE" && (
              <div className="mt-4 p-4 neo-border bg-white text-black animate-scale-up" style={{ color: "#000" }}>
                <div className="font-display font-black text-sm uppercase mb-1 border-b border-black pb-1 flex justify-between">
                  <span>🚀 Agent Live Sandbox Node</span>
                  <span className="text-green" style={{ color: "hsl(var(--green))" }}>● ONLINE</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-bold mt-2 font-display">
                  <div className="bg-gray-100 p-2 neo-border-sm">
                    <div>CPU LIMIT</div>
                    <div className="text-purple font-black" style={{ color: "hsl(var(--purple))" }}>0.2% / 10%</div>
                  </div>
                  <div className="bg-gray-100 p-2 neo-border-sm">
                    <div>MEMORY</div>
                    <div className="text-secondary font-black" style={{ color: "hsl(var(--secondary))" }}>42MB / 512MB</div>
                  </div>
                  <div className="bg-gray-100 p-2 neo-border-sm">
                    <div>LINT STATUS</div>
                    <div className="text-green font-black" style={{ color: "hsl(var(--green))" }}>PASS</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
