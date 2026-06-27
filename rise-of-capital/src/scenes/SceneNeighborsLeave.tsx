import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, useVideoConfig } from "remotion";
import { StickFigure } from "../components/StickFigure";
import { Background, SceneTitle, SlideIn } from "../components/Background";

const AbandonedHouse: React.FC<{ x: number; y: number; decay?: number }> = ({ x, y, decay = 0 }) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect x={-60} y={-120} width={120} height={120} fill="#1a1015" opacity={1 - decay * 0.3} />
    <rect x={-70} y={-130} width={140} height={20} fill="#120c10" opacity={1 - decay * 0.4} />
    {/* Broken window */}
    <rect x={-40} y={-100} width={30} height={30} fill="#0a0808" opacity={0.8} />
    {decay > 0.3 && (
      <>
        <line x1={-40} y1={-100} x2={-10} y2={-70} stroke="#2a1010" strokeWidth={2} opacity={0.6} />
        <line x1={-10} y1={-100} x2={-40} y2={-70} stroke="#2a1010" strokeWidth={2} opacity={0.6} />
      </>
    )}
    {/* Overgrowth */}
    {decay > 0.5 && (
      <>
        <line x1={-50} y1={0} x2={-40} y2={-30} stroke="#2a4020" strokeWidth={3} strokeLinecap="round" />
        <line x1={-30} y1={0} x2={-20} y2={-40} stroke="#2a4020" strokeWidth={3} strokeLinecap="round" />
        <line x1={40} y1={0} x2={50} y2={-25} stroke="#2a4020" strokeWidth={3} strokeLinecap="round" />
      </>
    )}
    {/* For Sale sign */}
    {decay > 0.2 && (
      <g>
        <rect x={5} y={-80} width={55} height={30} fill="#8B6914" opacity={0.8} />
        <text x={32} y={-60} textAnchor="middle" fontSize={11} fill="#f5e6c8">DESERTED</text>
      </g>
    )}
  </g>
);

const CartWithFamily: React.FC<{ x: number; y: number; direction?: 1 | -1 }> = ({ x, y, direction = 1 }) => {
  const frame = useCurrentFrame();
  const wobble = Math.sin(frame * 0.2) * 3;
  return (
    <g transform={`translate(${x}, ${y + wobble}) scale(${direction}, 1)`}>
      {/* Cart */}
      <rect x={-50} y={-60} width={100} height={50} fill="#5a3a10" rx={4} />
      <circle cx={-35} cy={-5} r={18} fill="#3a2008" stroke="#5a3a10" strokeWidth={3} />
      <circle cx={35} cy={-5} r={18} fill="#3a2008" stroke="#5a3a10" strokeWidth={3} />
      {/* Wheel spokes */}
      {[0, 60, 120, 180, 240, 300].map((angle, i) => (
        <line
          key={i}
          x1={-35 + Math.cos((angle + frame * 3) * Math.PI / 180) * 15}
          y1={-5 + Math.sin((angle + frame * 3) * Math.PI / 180) * 15}
          x2={-35 + Math.cos((angle + frame * 3 + 180) * Math.PI / 180) * 15}
          y2={-5 + Math.sin((angle + frame * 3 + 180) * Math.PI / 180) * 15}
          stroke="#2a1408" strokeWidth={2}
        />
      ))}
      {[0, 60, 120, 180, 240, 300].map((angle, i) => (
        <line
          key={i}
          x1={35 + Math.cos((angle + frame * 3) * Math.PI / 180) * 15}
          y1={-5 + Math.sin((angle + frame * 3) * Math.PI / 180) * 15}
          x2={35 + Math.cos((angle + frame * 3 + 180) * Math.PI / 180) * 15}
          y2={-5 + Math.sin((angle + frame * 3 + 180) * Math.PI / 180) * 15}
          stroke="#2a1408" strokeWidth={2}
        />
      ))}
      {/* Items on cart */}
      <rect x={-40} y={-90} width={30} height={30} fill="#3a2808" rx={2} />
      <rect x={-5} y={-85} width={25} height={25} fill="#2a3010" rx={2} />
      <circle cx={30} cy={-75} r={12} fill="#2a1808" />
      {/* Oxen */}
      <line x1={-50} y1={-30} x2={-100} y2={-35} stroke="#5a3a10" strokeWidth={5} strokeLinecap="round" />
      <ellipse cx={-110} cy={-35} rx={20} ry={12} fill="#4a2a10" />
    </g>
  );
};

export const SceneNeighborsLeave: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Multiple families leaving - staggered
  const family1X = interpolate(frame, [0, fps * 40], [400, 2400], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const family2X = interpolate(frame, [fps * 8, fps * 55], [500, 2400], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const family3X = interpolate(frame, [fps * 20, fps * 65], [350, 2400], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Walking figures leaving
  const walker1X = interpolate(frame, [fps * 5, fps * 45], [450, 2300], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const walker2X = interpolate(frame, [fps * 15, fps * 60], [600, 2300], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // You stay, lonely
  const loneliness = interpolate(frame, [fps * 30, fps * 60], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Sky darkening
  const skyDark = interpolate(frame, [fps * 20, fps * 60], [0, 0.6], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Population counter
  const popPct = Math.round(100 - interpolate(frame, [0, fps * 60], [0, 40], { extrapolateRight: "clamp", extrapolateLeft: "clamp" }));

  // Empty street growing
  const emptyWidth = interpolate(frame, [fps * 15, fps * 55], [0, 1920], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill>
      <Background gradient={`linear-gradient(180deg, #${Math.round(skyDark * 15).toString(16).padStart(2, "0")}0810 0%, #1a1010 60%, #080608 100%)`}>
        <svg width={1920} height={1080} style={{ position: "absolute" }}>
          {/* Ground */}
          <rect x={0} y={820} width={1920} height={260} fill="#080506" />

          {/* Empty road */}
          <rect x={0} y={770} width={emptyWidth} height={60} fill="#0a0808" opacity={0.5} />

          {/* Abandoned houses */}
          <AbandonedHouse x={200} y={820} decay={interpolate(frame, [fps * 10, fps * 40], [0, 0.8], { extrapolateRight: "clamp", extrapolateLeft: "clamp" })} />
          <AbandonedHouse x={450} y={820} decay={interpolate(frame, [fps * 20, fps * 50], [0, 0.9], { extrapolateRight: "clamp", extrapolateLeft: "clamp" })} />
          <AbandonedHouse x={1550} y={820} decay={interpolate(frame, [fps * 15, fps * 45], [0, 0.7], { extrapolateRight: "clamp", extrapolateLeft: "clamp" })} />
          <AbandonedHouse x={1750} y={820} decay={interpolate(frame, [fps * 25, fps * 55], [0, 0.85], { extrapolateRight: "clamp", extrapolateLeft: "clamp" })} />

          {/* Families leaving */}
          <CartWithFamily x={family1X} y={800} direction={1} />
          <CartWithFamily x={family2X} y={800} direction={1} />
          <CartWithFamily x={family3X} y={810} direction={1} />

          {/* Walking figures */}
          <StickFigure x={walker1X} y={820} scale={0.9} color="#ddccaa" accentColor="#aa8844" walking={true} emotion="worried" />
          <StickFigure x={walker2X} y={820} scale={0.85} color="#ccbbaa" accentColor="#997744" walking={true} walkOffset={8} emotion="worried" />

          {/* You — standing alone watching */}
          <StickFigure x={960} y={820} scale={1.2} color="#ffffff" accentColor="#D4AF37" emotion={loneliness > 0.5 ? "worried" : "neutral"} toga={true} />

          {/* Wave goodbye */}
          {frame > fps * 10 && frame < fps * 30 && (
            <g transform={`translate(960, 820)`}>
              <line x1={85} y1={-200} x2={130} y2={-240} stroke="white" strokeWidth={6} strokeLinecap="round" />
            </g>
          )}

          {/* Population meter */}
          <rect x={1600} y={200} width={240} height={320} fill="rgba(0,0,0,0.5)" rx={8} stroke="rgba(212,175,55,0.2)" strokeWidth={1} />
          <text x={1720} y={230} textAnchor="middle" fontSize={16} fill="rgba(212,175,55,0.8)">City Population</text>
          <text x={1720} y={310} textAnchor="middle" fontSize={60} fill={popPct < 70 ? "#ff6040" : "#D4AF37"} fontWeight="bold">{popPct}%</text>
          <text x={1720} y={350} textAnchor="middle" fontSize={14} fill="rgba(255,255,255,0.5)">of peak level</text>

          {/* Down arrow */}
          <line x1={1720} y1={370} x2={1720} y2={480} stroke="rgba(255,80,50,0.6)" strokeWidth={3} />
          <polygon points="1720,490 1708,472 1732,472" fill="rgba(255,80,50,0.6)" />

          {/* Distant horizon showing empty fields */}
          <rect x={0} y={300} width={1920} height={200} fill="rgba(0,0,0,0.3)" />
          {Array.from({ length: 8 }, (_, i) => (
            <g key={i} opacity={0.25}>
              <rect x={i * 240} y={380} width={180} height={80} fill="#1a1510" rx={3} />
              <text x={i * 240 + 90} y={330} textAnchor="middle" fontSize={12} fill="rgba(255,255,255,0.3)">abandoned farm</text>
            </g>
          ))}
        </svg>

        <div style={{ position: "absolute", top: 40, left: 0, right: 0, textAlign: "center" }}>
          <SceneTitle title="Everyone Is Leaving" subtitle="The great Roman exodus" delay={5} />
        </div>

        {frame > fps * 35 && (
          <div style={{ position: "absolute", bottom: 50, left: 0, right: 0, textAlign: "center" }}>
            <SlideIn from="bottom" delay={fps * 35}>
              <div style={{
                background: "rgba(0,0,0,0.6)",
                border: "1px solid rgba(180,50,30,0.4)",
                borderRadius: 8,
                padding: "14px 50px",
                display: "inline-block",
                fontFamily: "Georgia, serif",
                fontSize: 20,
                color: "rgba(255,200,180,0.9)",
              }}>
                Your neighbors fled to the countryside. Your street is half empty. Trade has stopped.
              </div>
            </SlideIn>
          </div>
        )}

        {loneliness > 0.7 && (
          <div style={{
            position: "absolute",
            top: "45%",
            left: "50%",
            transform: "translateX(-50%)",
            opacity: loneliness - 0.7,
          }}>
            <div style={{
              fontFamily: "Georgia, serif",
              fontSize: 32,
              color: "rgba(255,255,255,0.4)",
              textAlign: "center",
              fontStyle: "italic",
            }}>
              You are almost alone now.
            </div>
          </div>
        )}
      </Background>
    </AbsoluteFill>
  );
};
