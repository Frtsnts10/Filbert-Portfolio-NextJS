"use client";

import { ElementType, HTMLAttributes, ReactNode } from "react";

interface SpotlightCardProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  children: ReactNode;
}

// Bento surface with a pointer-following glow. The glow itself is pure CSS (see .spotlight in
// globals.css); this only feeds it the cursor position and does nothing for touch input.
export default function SpotlightCard({ as: Tag = "div", className = "", children, onPointerMove, ...rest }: SpotlightCardProps) {
  return (
    <Tag
      {...rest}
      className={`spotlight ${className}`}
      onPointerMove={(e: React.PointerEvent<HTMLElement>) => {
        onPointerMove?.(e);
        if (e.pointerType === "touch") return;
        const el = e.currentTarget;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </Tag>
  );
}
