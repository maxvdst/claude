import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { StickFigure } from "../components/StickFigure";
import { Coin } from "../components/RomanElements";
import { Background, SceneTitle, SlideIn } from "../components/Background";

export const SceneFirstSigns: React.FC = () => {
  const frame = useCurrentFrame();

  // News scroll in
  const newsOpacity = interpolate(frame, [15, 35], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Warning pulse
  const pulse = interpolate(Math.sin(frame * 0.15), [-1, 1], [0.8, 1.0]);

  // Dark clouds drifting
  const cloudX = interpolate(frame, [0, 510], [0, -200], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill>
      <Background gradient="linear-gradient(180deg, #0a0a14 0%, #1a100a 40%, #100a1a 100%)">
        <svg width={1920} height={1080} style={{ position: "absolute" }}>
          {/* Dark, ominous sky */}
          <defs>
            <radialGradient id="redglow" cx="50%" cy="30%" r="50%">
              <stop offset="0%" stopColor="rgba(150,30,10,0.3)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>
          </defs>
          <rect x={0} y={0} width={1920} height={1080} fill="url(#redglow)" />

          {/* Ground */}
          <rect x={0} y={830} width={1920} height={250} fill="#0a0808" />
          <line x1={0} y1={830} x2={1920} y2={830} stroke="rgba(200,50,30,0.2)" strokeWidth={2} />

          {/* Worried citizen */}
          <StickFigure x={960} y={830} scale={1.3} color="#ffffff" accentColor="#D4AF37" emotion="worried" hat={true} toga={true} />

          {/* Dark clouds */}
          <g transform={`translate(${cloudX}, 0)`}>
            {[200, 500, 800, 1100, 1400, 1700].map((cx, i) => (
              <ellipse key={i} cx={cx} cy={80 + (i % 3) * 30} rx={120 + (i % 2) * 40} ry={50} fill="#1a0f0a" opacity={0.7} />
            ))}
          </g>

          {/* Warning coins - showing degradation */}
          <g opacity={newsOpacity}>
            <Coin x={650} y={500} size={50} value="Ø" color="#D4AF37" />
            <text x={650} y={570} textAnchor="middle" fontSize={16} fill="rgba(255,255,255,0.6)" fontFamily="Georgia, serif">Old coin</text>
            <text x={650} y={590} textAnchor="middle" fontSize={14} fill="#80c080" fontFamily="Georgia, serif">95% silver</text>

            <text x={960} y={520} textAnchor="middle" fontSize={50} fill="rgba(255,100,50,0.8)">→</text>

            <Coin x={1270} y={500} size={50} value="Ø" color="#c0a020" silver={true} />
            <text x={1270} y={570} textAnchor="middle" fontSize={16} fill="rgba(255,255,255,0.6)" fontFamily="Georgia, serif">New coin</text>
            <text x={1270} y={590} textAnchor="middle" fontSize={14} fill="#ff8080" fontFamily="Georgia, serif">50% silver</text>
          </g>

          {/* Rumor scrolls */}
          {[
            { x: 300, y: 250, text: "\"Emperor needs more gold\"", delay: 20 },
            { x: 1600, y: 300, text: "\"Army unpaid for months\"", delay: 30 },
            { x: 700, y: 200, text: "\"Barbarians at the Rhine\"", delay: 40 },
          ].map((r, i) => {
            const op = interpolate(frame, [r.delay, r.delay + 15], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
            return (
              <g key={i} opacity={op} transform={`scale(${pulse})`} style={{ transformOrigin: `${r.x}px ${r.y}px` }}>
                <rect x={r.x - 130} y={r.y - 25} width={260} height={50} fill="rgba(180,50,30,0.2)" rx={6} stroke="rgba(200,80,50,0.4)" strokeWidth={1} />
                <text x={r.x} y={r.y + 6} textAnchor="middle" fontSize={16} fill="rgba(255,180,150,0.9)" fontFamily="Georgia, serif">{r.text}</text>
              </g>
            );
          })}
        </svg>

        <div style={{ position: "absolute", top: 50, left: 0, right: 0, textAlign: "center" }}>
          <SceneTitle title="Something Feels... Different" subtitle="The first cracks appear" delay={5} />
        </div>

        <div style={{ position: "absolute", bottom: 60, left: 0, right: 0, textAlign: "center" }}>
          <SlideIn from="bottom" delay={60}>
            <div style={{
              background: "rgba(180,50,30,0.2)",
              border: "1px solid rgba(220,80,50,0.4)",
              borderRadius: 8,
              padding: "14px 40px",
              display: "inline-block",
              fontFamily: "Georgia, serif",
              fontSize: 20,
              color: "rgba(255,180,150,0.9)",
            }}>
              Your savings feel less valuable. Prices creep up. You ignore it at first.
            </div>
          </SlideIn>
        </div>
      </Background>
    </AbsoluteFill>
  );
};
