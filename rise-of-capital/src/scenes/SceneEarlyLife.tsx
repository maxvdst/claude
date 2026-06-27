import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, useVideoConfig } from "remotion";
import { StickFigure } from "../components/StickFigure";
import { RomanColumn, RomanArch } from "../components/RomanElements";
import { Background, SceneTitle, SlideIn } from "../components/Background";

const RomanHouse: React.FC<{ x: number; y: number; width?: number; height?: number; color?: string }> = ({
  x, y, width = 280, height = 180, color = "#2a1f3d",
}) => (
  <g transform={`translate(${x}, ${y})`}>
    {/* Walls */}
    <rect x={0} y={-height} width={width} height={height} fill={color} />
    {/* Roof (Roman style - flat with overhang) */}
    <rect x={-15} y={-height - 20} width={width + 30} height={25} fill="#1a1530" />
    {/* Door */}
    <rect x={width / 2 - 25} y={-70} width={50} height={70} fill="#0a0a15" rx={25} />
    {/* Windows */}
    <rect x={30} y={-height + 30} width={45} height={45} fill="rgba(212,175,55,0.2)" rx={4} />
    <rect x={width - 75} y={-height + 30} width={45} height={45} fill="rgba(212,175,55,0.2)" rx={4} />
    {/* Column details */}
    <rect x={20} y={-height} width={12} height={height} fill="rgba(255,255,255,0.08)" />
    <rect x={width - 32} y={-height} width={12} height={height} fill="rgba(255,255,255,0.08)" />
  </g>
);

const Sun: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const frame = useCurrentFrame();
  const rays = Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * Math.PI * 2 + frame * 0.01;
    const len = 40 + Math.sin(frame * 0.1 + i) * 5;
    return {
      x1: Math.cos(angle) * 35,
      y1: Math.sin(angle) * 35,
      x2: Math.cos(angle) * (35 + len),
      y2: Math.sin(angle) * (35 + len),
    };
  });
  return (
    <g transform={`translate(${x}, ${y})`}>
      {rays.map((r, i) => (
        <line key={i} x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2} stroke="#f5c842" strokeWidth={3} opacity={0.5} strokeLinecap="round" />
      ))}
      <circle cx={0} cy={0} r={35} fill="#f5c842" />
      <circle cx={0} cy={0} r={28} fill="#ffdd66" />
    </g>
  );
};

export const SceneEarlyLife: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const figureX = interpolate(frame, [20, 60], [-300, 800], {
    extrapolateRight: "clamp", extrapolateLeft: "clamp",
    easing: (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
  });

  // Child figure running
  const childX = interpolate(frame, [30, 80], [500, 900], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Bread/food appearing
  const foodOpacity = interpolate(frame, [fps * 10, fps * 12], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  const skyColor = "linear-gradient(180deg, #1a0e3a 0%, #2d1b4e 30%, #3d2060 60%, #1a0e3a 100%)";

  return (
    <AbsoluteFill>
      <Background gradient={skyColor}>
        {/* Stars */}
        <svg width={1920} height={1080} style={{ position: "absolute" }}>
          {Array.from({ length: 60 }, (_, i) => {
            const sx = (i * 317) % 1920;
            const sy = (i * 113) % 400;
            const op = 0.3 + (Math.sin(frame * 0.03 + i) + 1) * 0.2;
            return <circle key={i} cx={sx} cy={sy} r={1.5} fill="white" opacity={op} />;
          })}

          {/* Sun rising */}
          <Sun x={300} y={200} />

          {/* Ground */}
          <rect x={0} y={780} width={1920} height={300} fill="#1a1230" />
          <rect x={0} y={770} width={1920} height={20} fill="#2a1f40" />

          {/* Cobblestone road */}
          {Array.from({ length: 20 }, (_, i) => (
            <ellipse key={i} cx={400 + i * 60} cy={830} rx={25} ry={8} fill="#1f1a30" stroke="rgba(255,255,255,0.1)" strokeWidth={1} />
          ))}

          {/* Houses */}
          <RomanHouse x={100} y={780} width={280} height={200} color="#1e1535" />
          <RomanHouse x={1520} y={780} width={300} height={220} color="#1e1535" />

          {/* Columns flanking scene */}
          <RomanColumn x={420} y={300} height={480} color="#2a2040" opacity={0.5} />
          <RomanColumn x={1450} y={300} height={480} color="#2a2040" opacity={0.5} />

          {/* Arch in background */}
          <RomanArch x={760} y={560} width={400} height={250} color="#1e1830" opacity={0.6} />

          {/* Main character */}
          <StickFigure x={figureX} y={780} scale={1.3} color="#ffffff" accentColor="#D4AF37" walking={true} hat={true} toga={true} emotion="happy" />

          {/* Child */}
          <StickFigure x={childX} y={800} scale={0.8} color="#f0e0ff" accentColor="#aa88ff" walking={true} walkOffset={10} emotion="happy" />

          {/* Food/bread item */}
          <g opacity={foodOpacity}>
            <ellipse cx={960} cy={750} rx={40} ry={20} fill="#8B6914" />
            <ellipse cx={960} cy={744} rx={35} ry={15} fill="#a07820" />
            <text x={960} y={720} textAnchor="middle" fontSize={16} fill="rgba(255,255,255,0.6)">Daily Bread: 1 Denarius</text>
          </g>
        </svg>

        {/* Text overlay */}
        <div style={{ position: "absolute", top: 60, left: 0, right: 0, textAlign: "center" }}>
          <SceneTitle title="Life in the Roman Empire" subtitle="3rd Century AD — A Citizen's Story" delay={5} />
        </div>

        {/* Info cards */}
        <div style={{ position: "absolute", bottom: 80, left: 80 }}>
          <SlideIn from="left" delay={40}>
            <div style={{
              background: "rgba(212,175,55,0.12)",
              border: "1px solid rgba(212,175,55,0.35)",
              borderRadius: 8,
              padding: "16px 24px",
              fontFamily: "Georgia, serif",
            }}>
              <div style={{ color: "#D4AF37", fontSize: 18, fontWeight: "bold", marginBottom: 6 }}>Daily Life</div>
              <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 15 }}>You're a Roman citizen in 235 AD</div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 14, marginTop: 4 }}>Stable work • Family in the city</div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 14 }}>Food is affordable • Life is good</div>
            </div>
          </SlideIn>
        </div>

        <div style={{ position: "absolute", bottom: 80, right: 80 }}>
          <SlideIn from="right" delay={60}>
            <div style={{
              background: "rgba(100,80,200,0.12)",
              border: "1px solid rgba(150,120,255,0.35)",
              borderRadius: 8,
              padding: "16px 24px",
              fontFamily: "Georgia, serif",
            }}>
              <div style={{ color: "#aa88ff", fontSize: 18, fontWeight: "bold", marginBottom: 6 }}>Roman Empire</div>
              <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 15 }}>50 million citizens</div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 14, marginTop: 4 }}>Spanning 3 continents</div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 14 }}>Most powerful nation on Earth</div>
            </div>
          </SlideIn>
        </div>
      </Background>
    </AbsoluteFill>
  );
};
