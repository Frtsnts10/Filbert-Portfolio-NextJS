"use client";

import { ReactNode } from "react";

interface TerminalWindowProps {
  title?: string;
  children: ReactNode;
  className?: string;
  accentColor?: string;
  showTrafficLights?: boolean;
}

export default function TerminalWindow({
  title = "terminal",
  children,
  className = "",
  accentColor = "#8b5cf6",
  showTrafficLights = true,
}: TerminalWindowProps) {
  return (
    <div className={`terminal-chrome ${className}`}>
      {/* Title bar */}
      <div className="terminal-titlebar">
        {showTrafficLights && (
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="traffic-dot red" />
            <span className="traffic-dot yellow" />
            <span className="traffic-dot green" />
          </div>
        )}
        <span
          className="ml-3 text-xs flex-1 text-center truncate"
          style={{
            fontFamily: "var(--font-mono)",
            color: "rgba(255,255,255,0.3)",
          }}
        >
          {title}
        </span>
        {/* Spacer for centering */}
        {showTrafficLights && <div className="w-12" aria-hidden="true" />}
      </div>

      {/* Content */}
      <div className="relative flex-1">{children}</div>
    </div>
  );
}
