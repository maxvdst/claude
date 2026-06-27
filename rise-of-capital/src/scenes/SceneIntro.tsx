import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, useVideoConfig } from "remotion";
import { StickFigure } from "../components/StickFigure";
import { RomanColumn, Eagle, LaurelWreath } from "../components/RomanElements";
import { Background, ParticleField } from "../components/Background";

export const SceneIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title reveal
  const titleOpacity = interpolate(frame, [20, 50], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const titleScale = interpolate(frame, [20, 50], [0.85, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Subtitle
  const subOpacity = interpolate(frame, [55, 80], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Figure walk in
  const figureX = interpolate(frame, [0, 60], [-200, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });

  // Column fade in
  const columnOpacity = interpolate(frame, [10, 50], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Eagle fly in
  const eagleX = interpolate(frame, [40, 80], [1200, 960], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const eagleY = interpolate(frame, [40, 80], [200, 180], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Rise of Capital lower third
  const brandOpacity = interpolate(frame, [fps * 18, fps * 20], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill>
      <Background gradient="linear-gradient(135deg, #0d0d1a 0%, #1a0a2e 40%, #0a1628 100%)">
        <ParticleField count={40} color="#D4AF37" />

        {/* Columns */}
        <svg width={1920} height={1080} style={{ position: "absolute" }}>
          <g opacity={columnOpacity}>
            <RomanColumn x={150} y={100} height={700} color="#2a2240" opacity={0.6} />
            <RomanColumn x={250} y={150} height={650} color="#2a2240" opacity={0.4} />
            <RomanColumn x={1700} y={100} height={700} color="#2a2240" opacity={0.6} />
            <RomanColumn x={1600} y={150} height={650} color="#2a2240" opacity={0.4} />

            {/* Ground line */}
            <line x1={0} y1={850} x2={1920} y2={850} stroke="rgba(212,175,55,0.2)" strokeWidth={2} />

            {/* Eagle */}
            <Eagle x={eagleX} y={eagleY} size={1.2} color="#D4AF37" flap={true} />

            {/* Laurel wreath above title */}
            <LaurelWreath x={960} y={280} size={1.5} />

            {/* Main stick figure */}
            <StickFigure x={960 + figureX} y={830} scale={1.4} color="#ffffff" accentColor="#D4AF37" hat={true} toga={true} />
          </g>
        </svg>

        {/* Title */}
        <div style={{
          position: "absolute",
          top: "30%",
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: titleOpacity,
          transform: `scale(${titleScale})`,
        }}>
          <div style={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: 34,
            color: "rgba(255,255,255,0.6)",
            letterSpacing: 8,
            textTransform: "uppercase",
            marginBottom: 10,
          }}>
            RISE OF CAPITAL PRESENTS
          </div>
          <div style={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: 80,
            fontWeight: "bold",
            color: "#ffffff",
            textShadow: "0 0 60px rgba(212,175,55,0.6), 0 4px 30px rgba(0,0,0,0.8)",
            lineHeight: 1.1,
            letterSpacing: 3,
          }}>
            Your Life During
          </div>
          <div style={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: 80,
            fontWeight: "bold",
            color: "#D4AF37",
            textShadow: "0 0 60px rgba(212,175,55,0.8), 0 4px 30px rgba(0,0,0,0.8)",
            lineHeight: 1.1,
            letterSpacing: 3,
          }}>
            the Fall of Rome
          </div>
        </div>

        {/* Subtitle */}
        <div style={{
          position: "absolute",
          top: "60%",
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: subOpacity,
        }}>
          <div style={{
            fontFamily: "Georgia, serif",
            fontSize: 28,
            color: "rgba(255,255,255,0.65)",
            letterSpacing: 4,
          }}>
            An Economic History
          </div>
          {/* Decorative line */}
          <div style={{
            width: 200,
            height: 2,
            background: "linear-gradient(to right, transparent, #D4AF37, transparent)",
            margin: "12px auto 0",
          }} />
        </div>

        {/* Brand lower third */}
        <div style={{
          position: "absolute",
          bottom: 40,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: brandOpacity,
        }}>
          <div style={{
            display: "inline-block",
            background: "rgba(212,175,55,0.15)",
            border: "1px solid rgba(212,175,55,0.4)",
            borderRadius: 4,
            padding: "8px 30px",
            fontFamily: "Georgia, serif",
            fontSize: 20,
            color: "#D4AF37",
            letterSpacing: 3,
          }}>
            RISE OF CAPITAL
          </div>
        </div>
      </Background>
    </AbsoluteFill>
  );
};
