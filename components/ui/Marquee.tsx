import { ReactNode } from "react";

// Endless horizontal ticker. Content is rendered twice so the loop is seamless; pauses on hover.
export default function Marquee({ children, reverse = false, duration = 40 }: { children: ReactNode; reverse?: boolean; duration?: number }) {
  return (
    <div className="marquee" style={{ ["--dur" as string]: `${duration}s` }}>
      <div className={`marquee__track ${reverse ? "marquee__track--reverse" : ""}`}>
        <div className="marquee__group">{children}</div>
        <div className="marquee__group" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
