"use client";

import React, { useState, useEffect } from "react";

export default function Hero() {
  const [email, setEmail] = useState("");
  const [registered, setRegistered] = useState(false);
  const [ticketNumber, setTicketNumber] = useState("");
  const [error, setError] = useState("");
  
  // Target date: May 19, 2027 (Google I/O 2027)
  const targetDate = new Date("2027-05-19T10:00:00-07:00").getTime();
  
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 65)); // wait, (1000 * 60 * 60) / (1000 * 60)
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({
        days,
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds,
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("EMAIL REQUIRED!");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("INVALID EMAIL FORMAT!");
      return;
    }

    setError("");
    // Generate a random ticket number
    const rand = Math.floor(100000 + Math.random() * 900000);
    setTicketNumber(`IO26-${rand}`);
    setRegistered(true);
  };

  const tickerText = " • REGISTER FOR GOOGLE I/O 2026 • THE FUTURE IS AGENTIC • GEMINI 3 APIS • ANDROID 17 DEVS • ANTIGRAVITY 2.0 • TENSOR G5 EXCLUSIVE ";
  const tickerArray = Array(8).fill(tickerText);

  return (
    <section className="relative py-16 px-4 bg-paper" style={{ minHeight: "85vh", overflow: "hidden" }}>
      {/* Ticker marquee at the top */}
      <div className="marquee-container neo-border bg-accent py-3 mb-12" style={{ backgroundColor: "hsl(var(--accent))", color: "#fff" }}>
        <div className="marquee-content">
          {tickerArray.map((text, idx) => (
            <span key={idx} className="marquee-item text-lg tracking-widest px-4">
              {text}
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-container flex flex-col items-center text-center">
        {/* Badge */}
        <div className="neo-badge bg-orange mb-6 text-sm" style={{ backgroundColor: "hsl(var(--orange))", color: "#fff" }}>
          ★ GOOGLE DEVELOPERS EVENT 2026 ★
        </div>

        {/* Hero Title */}
        <div className="relative mb-10 px-4 py-8 bg-white neo-border neo-shadow" style={{ color: "#000", maxWidth: "900px" }}>
          <div className="neo-pin"></div>
          <h1 className="font-display font-black text-4xl md:text-6xl tracking-tight leading-none uppercase mb-2">
            GOOGLE I/O 2026
          </h1>
          <h2 className="font-display font-black text-2xl md:text-4xl text-secondary uppercase" style={{ color: "hsl(var(--secondary))" }}>
            The Future is Agentic
          </h2>
          <p className="mt-4 max-w-2xl m-auto text-base md:text-lg font-sans text-gray-700">
            Join developers worldwide as we unlock the next generation of autonomous frameworks, neural architecture, and the newly released Antigravity 2.0.
          </p>
        </div>

        {/* Live Countdown Grid */}
        <div className="w-full max-w-4xl mb-12">
          <h3 className="font-display text-xl uppercase mb-6 tracking-wide">
            ⏱ LIVE ROAD TO NEXT-GEN I/O
          </h3>
          <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-4 gap-6">
            {[
              { label: "DAYS", value: timeLeft.days, bg: "hsl(var(--primary))" },
              { label: "HOURS", value: timeLeft.hours, bg: "hsl(var(--secondary))", textLight: true },
              { label: "MINUTES", value: timeLeft.minutes, bg: "hsl(var(--accent))", textLight: true },
              { label: "SECONDS", value: timeLeft.seconds, bg: "hsl(var(--green))", textLight: true },
            ].map((col, idx) => (
              <div 
                key={idx} 
                className="neo-card flex flex-col items-center justify-center py-6"
                style={{ 
                  backgroundColor: col.bg, 
                  color: col.textLight ? "#fff" : "#000",
                  borderColor: "hsl(var(--border))"
                }}
              >
                <span className="font-display font-black text-5xl tracking-tight">
                  {String(col.value).padStart(2, "0")}
                </span>
                <span className="font-display font-bold text-xs mt-2 tracking-widest uppercase">
                  {col.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Registration */}
        <div className="w-full max-w-xl">
          {!registered ? (
            <form onSubmit={handleRegister} className="neo-card bg-white p-8 relative" style={{ color: "#000" }}>
              <div className="neo-pin"></div>
              <h3 className="font-display text-xl mb-2 text-left uppercase">
                Claim Your Virtual Ticket
              </h3>
              <p className="text-sm text-left mb-6 text-gray-600">
                Register now to receive access to the developer sandbox, agent templates, and live keynote keycodes.
              </p>

              <div className="flex flex-col gap-4">
                <div className="text-left w-full">
                  <label className="neo-label text-xs">Developer Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                    }}
                    placeholder="sreya@google.com"
                    className="neo-input w-full"
                    style={{ borderColor: error ? "hsl(var(--accent))" : "hsl(var(--border))" }}
                  />
                  {error && (
                    <span className="font-display font-extrabold text-xs text-accent mt-2 block" style={{ color: "hsl(var(--accent))" }}>
                      ⚠ {error}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  className="neo-btn neo-btn-primary w-full py-3 mt-2 text-center"
                >
                  ⚡ SECURE PASS
                </button>
              </div>
            </form>
          ) : (
            <div className="neo-card bg-green p-8 text-white relative animate-fade-in" style={{ backgroundColor: "hsl(var(--green))", color: "#fff" }}>
              <div className="neo-pin" style={{ backgroundColor: "#fff" }}></div>
              <span className="neo-badge bg-white text-black mb-4 inline-block font-extrabold" style={{ color: "#000" }}>
                ✓ REGISTERED
              </span>
              <h3 className="font-display text-2xl uppercase mb-2">
                Your Ticket is Confirmed!
              </h3>
              <p className="text-sm mb-6 text-green-100">
                Show this virtual developer credential during Sandbox entry and Agent deployments.
              </p>
              
              <div className="neo-border bg-white p-4 text-black text-left flex flex-col gap-2 relative" style={{ color: "#000" }}>
                <div className="font-display font-black text-lg tracking-wider border-b-2 border-dashed border-gray-300 pb-2 flex justify-between">
                  <span>GOOGLE I/O '26</span>
                  <span className="text-secondary">{ticketNumber}</span>
                </div>
                <div className="font-sans text-xs mt-2 flex flex-col gap-1">
                  <div><strong>HOLDER:</strong> {email}</div>
                  <div><strong>TIER:</strong> DEV / EXPERIMENTER</div>
                  <div><strong>ACCESS CODE:</strong> <code className="bg-primary px-2 font-bold" style={{ backgroundColor: "hsl(var(--primary))", color: "#000" }}>AGENT-IO-2026</code></div>
                </div>
              </div>

              <button
                onClick={() => {
                  setRegistered(false);
                  setEmail("");
                }}
                className="mt-6 font-display font-bold text-xs uppercase underline cursor-pointer hover:text-gray-200"
                style={{ background: "none", border: "none" }}
              >
                Register another email
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
