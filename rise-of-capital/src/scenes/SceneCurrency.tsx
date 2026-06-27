import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, useVideoConfig } from "remotion";
import { Coin } from "../components/RomanElements";
import { Background, SceneTitle, SlideIn } from "../components/Background";

const SilverBar: React.FC<{ x: number; y: number; fill: number; label: string; delay?: number }> = ({
  x, y, fill, label, delay = 0,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [delay, delay + 40], [0, fill], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const barH = 180;
  const filledH = barH * progress;

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Container */}
      <rect x={-35} y={-barH} width={70} height={barH} fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)" strokeWidth={2} rx={4} />
      {/* Fill */}
      <rect x={-33} y={-barH + (barH - filledH)} width={66} height={filledH} fill={fill > 0.5 ? "#C0C0C0" : "#808060"} rx={3} />
      {/* Percentage text */}
      <text x={0} y={20} textAnchor="middle" fontSize={18} fill="white" fontWeight="bold">{Math.round(fill * 100)}%</text>
      {/* Label */}
      <text x={0} y={40} textAnchor="middle" fontSize={14} fill="rgba(255,255,255,0.65)">{label}</text>
    </g>
  );
};

export const SceneCurrency: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Coin comparison animation
  const compareProgress = interpolate(frame, [20, 60], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Silver content bars
  const emperors = [
    { name: "Augustus\n27 BC", silver: 0.95, delay: 10 },
    { name: "Nero\n54 AD", silver: 0.90, delay: 20 },
    { name: "Marcus A.\n161 AD", silver: 0.75, delay: 30 },
    { name: "Septimius\n193 AD", silver: 0.50, delay: 40 },
    { name: "Gallienus\n260 AD", silver: 0.05, delay: 50 },
  ];

  // Arrow animation
  const arrowOpacity = interpolate(frame, [fps * 15, fps * 17], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill>
      <Background gradient="linear-gradient(135deg, #0a0d1a 0%, #0d1525 50%, #0a0d1a 100%)">
        <svg width={1920} height={1080} style={{ position: "absolute" }}>
          {/* Title area decorative line */}
          <line x1={200} y1={180} x2={1720} y2={180} stroke="rgba(212,175,55,0.2)" strokeWidth={1} />

          {/* Silver debasement bars */}
          {emperors.map((e, i) => (
            <SilverBar
              key={i}
              x={400 + i * 280}
              y={580}
              fill={e.silver}
              label={e.name.split('\n')[0]}
              delay={e.delay}
            />
          ))}

          {/* Year labels */}
          {emperors.map((e, i) => (
            <text key={i} x={400 + i * 280} y={630} textAnchor="middle" fontSize={13} fill="rgba(255,255,255,0.5)" fontFamily="Georgia, serif">
              {e.name.split('\n')[1]}
            </text>
          ))}

          {/* Downward trend arrow */}
          <g opacity={arrowOpacity}>
            <line x1={350} y1={430} x2={1580} y2={530} stroke="rgba(255,80,50,0.7)" strokeWidth={4} strokeDasharray="12 6" />
            <polygon points="1580,530 1560,510 1590,510" fill="rgba(255,80,50,0.8)" />
          </g>

          {/* Old vs new coin comparison */}
          <g opacity={compareProgress}>
            {/* Old coin cluster */}
            <Coin x={280} y={300} size={55} value="Ø" color="#D4AF37" />
            <text x={280} y={380} textAnchor="middle" fontSize={16} fill="#D4AF37">Pure Silver</text>
            <text x={280} y={400} textAnchor="middle" fontSize={14} fill="rgba(255,255,255,0.6)">Denarius 50 BC</text>

            {/* VS */}
            <text x={960} y={320} textAnchor="middle" fontSize={40} fill="rgba(255,255,255,0.3)" fontFamily="Georgia">VS</text>

            {/* New debased coin */}
            <Coin x={1640} y={300} size={55} value="Ø" color="#808050" silver={true} />
            <text x={1640} y={380} textAnchor="middle" fontSize={16} fill="#ff8080">5% Silver</text>
            <text x={1640} y={400} textAnchor="middle" fontSize={14} fill="rgba(255,255,255,0.6)">Antoninianus 260 AD</text>

            {/* Same face value note */}
            <rect x={750} y={410} width={420} height={50} fill="rgba(200,80,50,0.15)" rx={6} stroke="rgba(200,80,50,0.35)" strokeWidth={1} />
            <text x={960} y={440} textAnchor="middle" fontSize={18} fill="rgba(255,180,150,0.9)" fontFamily="Georgia">Same face value. Very different worth.</text>
          </g>

          {/* Percentage drop label */}
          <text x={960} y={720} textAnchor="middle" fontSize={14} fill="rgba(255,255,255,0.4)" fontFamily="Georgia">Silver content of the Denarius over time →</text>
        </svg>

        <div style={{ position: "absolute", top: 40, left: 0, right: 0, textAlign: "center" }}>
          <SceneTitle title="The Debasement of the Denarius" subtitle="How Rome secretly stole from its citizens" delay={5} />
        </div>

        <div style={{ position: "absolute", bottom: 50, left: 0, right: 0, textAlign: "center" }}>
          <SlideIn from="bottom" delay={fps * 20}>
            <div style={{
              background: "rgba(200,50,30,0.2)",
              border: "1px solid rgba(220,80,50,0.4)",
              borderRadius: 8,
              padding: "14px 50px",
              display: "inline-block",
              fontFamily: "Georgia, serif",
              fontSize: 20,
              color: "rgba(255,200,180,0.9)",
            }}>
              In 50 years: 95% silver → 5% silver. Same coin. Same name. Different value.
            </div>
          </SlideIn>
        </div>
      </Background>
    </AbsoluteFill>
  );
};
