import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, useVideoConfig } from "remotion";
import { StickFigure } from "../components/StickFigure";
import { LaurelWreath, Eagle, Coin } from "../components/RomanElements";
import { Background, ParticleField } from "../components/Background";

export const SceneOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [5, 25], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const subOpacity = interpolate(frame, [20, 40], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const ctaOpacity = interpolate(frame, [fps * 6, fps * 8], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const brandOpacity = interpolate(frame, [fps * 8, fps * 10], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Coin spin
  const coinSpin = interpolate(frame, [0, fps * 14], [0, 360 * 3], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill>
      <Background gradient="linear-gradient(135deg, #0d0d1a 0%, #1a0a2e 40%, #0a1628 100%)">
        <ParticleField count={50} color="#D4AF37" />

        <svg width={1920} height={1080} style={{ position: "absolute" }}>
          {/* Decorative circles */}
          <circle cx={960} cy={540} r={380} fill="none" stroke="rgba(212,175,55,0.1)" strokeWidth={2} />
          <circle cx={960} cy={540} r={340} fill="none" stroke="rgba(212,175,55,0.07)" strokeWidth={1} />

          {/* Eagle */}
          <Eagle x={960} y={160} size={1.4} color="#D4AF37" flap={true} />

          {/* Laurel wreath */}
          <LaurelWreath x={960} y={320} size={2} />

          {/* Main figure */}
          <StickFigure x={960} y={840} scale={1.5} color="#ffffff" accentColor="#D4AF37" hat={true} toga={true} emotion="happy" />

          {/* Spinning coin */}
          <g transform={`translate(1200, 600) rotate(${coinSpin})`}>
            <Coin x={0} y={0} size={45} value="$" color="#D4AF37" />
          </g>

          {/* Key takeaway boxes */}
          {[
            { x: 200, y: 350, text: "Currency debasement\ncauses inflation", delay: fps * 4, color: "#D4AF37" },
            { x: 1700, y: 350, text: "When trust collapses,\nempires fall", delay: fps * 5, color: "#aa88ff" },
            { x: 200, y: 600, text: "Sound money =\nstable society", delay: fps * 6, color: "#80cc80" },
            { x: 1700, y: 600, text: "These lessons still\napply today", delay: fps * 7, color: "#ff8060" },
          ].map((box, i) => {
            const op = interpolate(frame, [box.delay, box.delay + 20], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
            return (
              <g key={i} opacity={op}>
                <rect x={box.x - 120} y={box.y - 55} width={240} height={90} fill="rgba(255,255,255,0.05)" rx={8} stroke={`${box.color}44`} strokeWidth={1} />
                {box.text.split('\n').map((line, j) => (
                  <text key={j} x={box.x} y={box.y - 15 + j * 28} textAnchor="middle" fontSize={17} fill={box.color} fontFamily="Georgia, serif">{line}</text>
                ))}
              </g>
            );
          })}
        </svg>

        {/* Main text */}
        <div style={{ position: "absolute", top: "36%", left: 0, right: 0, textAlign: "center", opacity: titleOpacity }}>
          <div style={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: 52,
            fontWeight: "bold",
            color: "#D4AF37",
            textShadow: "0 0 40px rgba(212,175,55,0.5)",
            letterSpacing: 3,
          }}>
            The Fall of Rome wasn't an accident.
          </div>
        </div>

        <div style={{ position: "absolute", top: "46%", left: 0, right: 0, textAlign: "center", opacity: subOpacity }}>
          <div style={{
            fontFamily: "Georgia, serif",
            fontSize: 26,
            color: "rgba(255,255,255,0.7)",
            maxWidth: 900,
            margin: "0 auto",
            lineHeight: 1.6,
          }}>
            It was the predictable outcome of bad monetary policy, unchecked spending,
            and the systematic destruction of sound money.
          </div>
        </div>

        {/* CTA */}
        <div style={{
          position: "absolute",
          bottom: 180,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: ctaOpacity,
        }}>
          <div style={{
            fontFamily: "Georgia, serif",
            fontSize: 28,
            color: "rgba(255,255,255,0.9)",
          }}>
            Subscribe for more economic history →
          </div>
          <div style={{
            width: 300,
            height: 2,
            background: "linear-gradient(to right, transparent, #D4AF37, transparent)",
            margin: "12px auto 0",
          }} />
        </div>

        {/* Brand */}
        <div style={{
          position: "absolute",
          bottom: 60,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: brandOpacity,
        }}>
          <div style={{
            display: "inline-block",
            background: "rgba(212,175,55,0.15)",
            border: "1px solid rgba(212,175,55,0.5)",
            borderRadius: 6,
            padding: "12px 50px",
            fontFamily: "Georgia, serif",
            fontSize: 26,
            color: "#D4AF37",
            letterSpacing: 5,
            fontWeight: "bold",
          }}>
            RISE OF CAPITAL
          </div>
        </div>
      </Background>
    </AbsoluteFill>
  );
};
