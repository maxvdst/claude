import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, useVideoConfig } from "remotion";
import { StickFigure } from "../components/StickFigure";
import { Flame, RomanColumn } from "../components/RomanElements";
import { Background } from "../components/Background";

const Smoke: React.FC<{ x: number; y: number; size?: number }> = ({ x, y, size = 1 }) => {
  const frame = useCurrentFrame();
  return (
    <g transform={`translate(${x}, ${y})`}>
      {[0, 1, 2, 3].map((i) => {
        const t = (frame * 0.015 + i * 0.25) % 1;
        const cy = -t * 200 * size;
        const cx = Math.sin(t * 5 + i) * 20 * size;
        const r = (10 + t * 40) * size;
        const op = (1 - t) * 0.4;
        return <circle key={i} cx={cx} cy={cy} r={r} fill="#333" opacity={op} />;
      })}
    </g>
  );
};

const FallingDebris: React.FC<{ x: number; startY: number; delay: number }> = ({ x, startY, delay }) => {
  const frame = useCurrentFrame();
  const t = Math.max(0, frame - delay) / 30;
  const y = startY + t * t * 200;
  const rot = t * 180;
  if (y > 900) return null;
  return (
    <rect
      x={x}
      y={y}
      width={15}
      height={8}
      fill="#5a3a10"
      opacity={0.7}
      transform={`rotate(${rot}, ${x + 7}, ${y + 4})`}
    />
  );
};

export const SceneSackOfRome: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Screen shake
  const shakeX = frame > fps * 3 ? Math.sin(frame * 0.7) * 8 : 0;
  const shakeY = frame > fps * 3 ? Math.cos(frame * 0.5) * 5 : 0;

  // Red sky intensifies
  const redIntensity = interpolate(frame, [0, fps * 15], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Figure running in panic
  const panicX = interpolate(frame, [fps * 5, fps * 16], [900, 2100], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: (t) => t * t,
  });

  // Columns falling
  const col1Rot = interpolate(frame, [fps * 6, fps * 10], [0, -60], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const col2Rot = interpolate(frame, [fps * 8, fps * 13], [0, 50], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Title slam
  const titleScale = interpolate(frame, [0, 12], [3, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });
  const titleOpacity = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill>
      <Background gradient={`linear-gradient(135deg, #${Math.round(redIntensity * 25 + 5).toString(16).padStart(2, "0")}0303 0%, #200505 50%, #100208 100%)`} vignette={false}>
        <AbsoluteFill style={{
          background: `rgba(200, 30, 10, ${redIntensity * 0.3})`,
          pointerEvents: "none",
        }} />

        <svg
          width={1920}
          height={1080}
          style={{ position: "absolute" }}
          transform={`translate(${shakeX}, ${shakeY})`}
        >
          {/* Burning sky background */}
          <defs>
            <radialGradient id="fireGlow" cx="50%" cy="80%" r="60%">
              <stop offset="0%" stopColor="rgba(255,100,20,0.5)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>
          </defs>
          <rect x={0} y={0} width={1920} height={1080} fill="url(#fireGlow)" />

          {/* Ground */}
          <rect x={0} y={800} width={1920} height={280} fill="#0a0404" />

          {/* Burning buildings */}
          <rect x={100} y={450} width={280} height={350} fill="#1a0808" />
          <rect x={700} y={500} width={240} height={300} fill="#1a0808" />
          <rect x={1400} y={430} width={300} height={370} fill="#1a0808" />
          <rect x={1700} y={520} width={200} height={280} fill="#1a0808" />

          {/* Flames everywhere */}
          <Flame x={200} y={450} height={200} color="#ff5020" />
          <Flame x={280} y={470} height={150} color="#ff6030" />
          <Flame x={780} y={500} height={180} color="#ff4020" />
          <Flame x={1480} y={430} height={220} color="#ff5020" />
          <Flame x={1560} y={460} height={160} color="#ff6030" />
          <Flame x={1780} y={520} height={140} color="#ff4020" />

          {/* Smoke plumes */}
          <Smoke x={250} y={400} size={1.2} />
          <Smoke x={800} y={480} size={1.0} />
          <Smoke x={1500} y={400} size={1.3} />

          {/* Falling debris */}
          {Array.from({ length: 12 }, (_, i) => (
            <FallingDebris
              key={i}
              x={200 + i * 130}
              startY={100 + (i % 3) * 50}
              delay={(i % 4) * 8}
            />
          ))}

          {/* Crumbling columns */}
          <g transform={`translate(500, 800) rotate(${col1Rot}, 0, 0)`}>
            <RomanColumn x={0} y={-400} height={400} color="#2a2020" opacity={0.8} />
          </g>
          <g transform={`translate(1350, 800) rotate(${col2Rot}, 0, 0)`}>
            <RomanColumn x={0} y={-450} height={450} color="#2a2020" opacity={0.8} />
          </g>

          {/* Panicking citizen */}
          <StickFigure
            x={panicX}
            y={800}
            scale={1.2}
            color="#ffffff"
            accentColor="#D4AF37"
            walking={true}
            emotion="shocked"
            toga={true}
          />

          {/* Barbarian invaders coming from left */}
          {frame > fps * 3 && [200, 300, 420].map((bx, i) => (
            <StickFigure
              key={i}
              x={bx + frame * 4}
              y={800}
              scale={1.1}
              color="#8B4513"
              accentColor="#cc4400"
              walking={true}
              walkOffset={i * 5}
              emotion="neutral"
            />
          ))}

          {/* Ember particles */}
          {Array.from({ length: 20 }, (_, i) => {
            const seed = i * 97;
            const ex = ((seed * 31 + frame * (2 + i % 3)) % 1920);
            const ey = 100 + (seed * 17 + frame * (1 + i % 2)) % 700;
            const op = 0.3 + Math.sin(frame * 0.1 + i) * 0.3;
            return <circle key={i} cx={ex} cy={ey} r={2 + i % 3} fill="#ff8020" opacity={op} />;
          })}
        </svg>

        {/* ROME FALLS title */}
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
            fontSize: 110,
            fontWeight: "bold",
            color: "#ff3010",
            textShadow: "0 0 80px rgba(255,80,20,0.9), 0 0 30px rgba(255,50,10,0.7)",
            letterSpacing: 8,
          }}>
            ROME FALLS
          </div>
          <div style={{
            fontFamily: "Georgia, serif",
            fontSize: 30,
            color: "rgba(255,200,150,0.8)",
            marginTop: 10,
            letterSpacing: 4,
          }}>
            410 AD — The Eternal City Burns
          </div>
        </div>

        {/* Vignette */}
        <AbsoluteFill style={{
          background: "radial-gradient(ellipse at center, transparent 20%, rgba(0,0,0,0.85) 100%)",
          pointerEvents: "none",
        }} />
      </Background>
    </AbsoluteFill>
  );
};
