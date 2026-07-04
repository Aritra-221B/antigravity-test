import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Google I/O 2026: The Future Is Agentic",
  description: "Official developer hub for Google I/O 2026. Explore Gemini 3.5 models, Android 17 Cinnamon Bun, WebMCP standards, and deploy agents in the Antigravity 2.0 Sandbox.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
