import { useState, useEffect } from "react";

export default function GlowBackground({ glow1, glow2, children }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    function handleMouseMove(e) {
      setMousePosition({ x: e.clientX, y: e.clientY });
    }
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative overflow-hidden">
      {/* Mouse Glow */}
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          background: `radial-gradient(
            350px circle at ${mousePosition.x}px ${mousePosition.y}px,
            rgba(230,120,150,0.55), 
            transparent 50%
          )`,
        }}
      />

      {/* Glow Point #1 */}
      <div
        className="absolute w-60 h-60 bg-rose-200 rounded-full blur-3xl opacity-70 animate-pulse"
        style={glow1}
      ></div>

      {/* Glow Point #2 */}
      <div
        className="absolute w-60 h-60 bg-rose-300 rounded-full blur-3xl opacity-70 animate-pulse delay-700"
        style={glow2}
      ></div>

      {/* Actual content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
