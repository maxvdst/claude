import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

interface BackgroundProps {
  gradient: string;
  children?: React.ReactNode;
  vignette?: boolean;
}

export const Background: React.FC<BackgroundProps> = ({ gradient, children, vignette = true }) => (
  <AbsoluteFill style={{ background: gradient }}>
    {children}
    {vignette && (
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.7) 100%)",
          pointerEvents: "none",
        }}
      />
    )}
  </AbsoluteFill>
);

export const ParticleField: React.FC<{ count?: number; color?: string }> = ({ count = 30, color = "#D4AF37" }) => {
  const frame = useCurrentFrame();
  const particles = Array.from({ length: count }, (_, i) => {
    const seed = i * 137.508;
    const x = ((seed * 31) % 1920);
    const y = ((seed * 17) % 1080);
    const speed = 0.2 + (i % 5) * 0.1;
    const size = 1 + (i % 3);
    const drift = Math.sin(frame * speed * 0.03 + i) * 20;
    const opacity = 0.1 + (Math.sin(frame * speed * 0.05 + i * 0.5) + 1) * 0.15;
    return { x: (x + drift) % 1920, y, size, opacity };
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={1920} height={1080}>
        {particles.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.size} fill={color} opacity={p.opacity} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

export const FadeIn: React.FC<{ children: React.ReactNode; duration?: number; delay?: number }> = ({
  children, duration = 20, delay = 0,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  return <div style={{ opacity }}>{children}</div>;
};

export const SlideIn: React.FC<{ children: React.ReactNode; from?: "left" | "right" | "bottom" | "top"; duration?: number; delay?: number }> = ({
  children, from = "bottom", duration = 25, delay = 0,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });
  const dist = 80;
  const tx = from === "left" ? -dist * (1 - progress) : from === "right" ? dist * (1 - progress) : 0;
  const ty = from === "top" ? -dist * (1 - progress) : from === "bottom" ? dist * (1 - progress) : 0;
  return (
    <div style={{ transform: `translate(${tx}px, ${ty}px)`, opacity: progress }}>
      {children}
    </div>
  );
};

export const SceneTitle: React.FC<{ title: string; subtitle?: string; delay?: number }> = ({ title, subtitle, delay = 10 }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [delay, delay + 20], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const y = interpolate(frame, [delay, delay + 20], [20, 0], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  return (
    <div style={{ opacity, transform: `translateY(${y}px)` }}>
      <div style={{
        fontFamily: "'Georgia', 'Times New Roman', serif",
        fontSize: 52,
        fontWeight: "bold",
        color: "#D4AF37",
        textShadow: "0 2px 20px rgba(212,175,55,0.5), 0 0 40px rgba(212,175,55,0.2)",
        letterSpacing: 2,
        textAlign: "center",
      }}>{title}</div>
      {subtitle && (
        <div style={{
          fontFamily: "'Georgia', serif",
          fontSize: 26,
          color: "rgba(255,255,255,0.75)",
          textAlign: "center",
          marginTop: 8,
          letterSpacing: 1,
        }}>{subtitle}</div>
      )}
    </div>
  );
};
