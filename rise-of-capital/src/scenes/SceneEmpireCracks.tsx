import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, useVideoConfig } from "remotion";
import { StickFigure } from "../components/StickFigure";
import { Flame, MapCrack } from "../components/RomanElements";
import { Background, SceneTitle, SlideIn } from "../components/Background";


const SoldierGroup: React.FC<{ x: number; y: number; count?: number; color?: string }> = ({ x, y, count = 3, color = "#8888ff" }) => (
  <g>
    {Array.from({ length: count }, (_, i) => (
      <StickFigure key={i} x={x + i * 60} y={y} scale={0.7} color={color} accentColor={color} emotion="neutral" />
    ))}
  </g>
);

export const SceneEmpireCracks: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Map reveal
  const mapOpacity = interpolate(frame, [10, 40], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Barbarian army moves in
  const barbX = interpolate(frame, [fps * 15, fps * 35], [200, 600], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: (t) => t * t,
  });

  // Shake effect for crisis
  const shake = frame > fps * 25 ? Math.sin(frame * 0.4) * 3 : 0;

  // Crisis counter
  const crisisCount = Math.min(Math.floor(frame / (fps * 4)), 5);

  const crises = [
    "235-284 AD: Crisis of the Third Century",
    "26 emperors in 50 years",
    "Army mutinies unpaid soldiers",
    "Trade routes collapse",
    "Cities shrink, farms abandoned",
  ];

  return (
    <AbsoluteFill>
      <Background gradient="linear-gradient(135deg, #0f0505 0%, #1a0d05 50%, #050510 100%)">
        <svg width={1920} height={1080} style={{ position: "absolute" }}>
          {/* Simplified Roman Empire map */}
          <g opacity={mapOpacity} transform={`translate(${shake}, 0)`}>
            {/* Ocean */}
            <rect x={200} y={200} width={1500} height={700} fill="#0a0f2a" rx={20} />

            {/* Empire territory */}
            <path
              d="M 400 300 Q 600 250 900 270 Q 1200 260 1450 320 Q 1600 380 1580 500 Q 1560 620 1400 680 Q 1200 740 900 730 Q 650 720 480 660 Q 340 600 350 480 Q 360 370 400 300"
              fill="rgba(80,60,100,0.6)"
              stroke="rgba(212,175,55,0.5)"
              strokeWidth={3}
            />

            {/* Rome marker */}
            <circle cx={850} cy={480} r={15} fill="#D4AF37" />
            <text x={850} y={520} textAnchor="middle" fontSize={15} fill="#D4AF37" fontWeight="bold">ROME</text>

            {/* Crack lines appearing */}
            {frame > fps * 8 && <MapCrack x={400} y={350} length={120} angle={45} startFrame={fps * 8} />}
            {frame > fps * 12 && <MapCrack x={1300} y={350} length={100} angle={135} startFrame={fps * 12} />}
            {frame > fps * 16 && <MapCrack x={900} y={280} length={150} angle={90} startFrame={fps * 16} />}
            {frame > fps * 20 && <MapCrack x={500} y={600} length={130} angle={30} startFrame={fps * 20} />}
            {frame > fps * 24 && <MapCrack x={1200} y={600} length={110} angle={160} startFrame={fps * 24} />}

            {/* Barbarian arrows */}
            {frame > fps * 10 && (
              <>
                <line x1={300} y1={300} x2={400 + barbX * 0.3} y2={380} stroke="rgba(255,60,30,0.8)" strokeWidth={4} />
                <polygon points={`${400 + barbX * 0.3},380 ${380 + barbX * 0.3},360 ${420 + barbX * 0.3},360`} fill="rgba(255,60,30,0.8)" />
                <text x={290} y={285} fontSize={14} fill="rgba(255,120,80,0.8)" fontFamily="Georgia">Visigoths</text>

                <line x1={1700} y1={280} x2={1550} y2={360} stroke="rgba(255,60,30,0.8)" strokeWidth={4} />
                <polygon points="1550,360 1570,340 1570,380" fill="rgba(255,60,30,0.8)" />
                <text x={1680} y={265} fontSize={14} fill="rgba(255,120,80,0.8)" fontFamily="Georgia">Huns</text>

                <line x1={960} y1={150} x2={960} y2={290} stroke="rgba(255,60,30,0.8)" strokeWidth={4} />
                <polygon points="960,290 945,270 975,270" fill="rgba(255,60,30,0.8)" />
                <text x={920} y={135} fontSize={14} fill="rgba(255,120,80,0.8)" fontFamily="Georgia">Vandals</text>
              </>
            )}

            {/* Flames at border */}
            {frame > fps * 20 && (
              <>
                <Flame x={380} y={380} height={60} color="#ff5030" />
                <Flame x={1450} y={380} height={60} color="#ff5030" />
                <Flame x={800} y={280} height={50} color="#ff5030" />
              </>
            )}

            {/* Soldier groups */}
            <SoldierGroup x={700} y={550} count={3} color="#8888ff" />
            <SoldierGroup x={1050} y={550} count={3} color="#8888ff" />
          </g>
        </svg>

        {/* Crisis list */}
        <div style={{
          position: "absolute",
          right: 60,
          top: "50%",
          transform: "translateY(-50%)",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}>
          {crises.slice(0, crisisCount).map((c, i) => (
            <SlideIn key={i} from="right" delay={0}>
              <div style={{
                background: "rgba(180,30,20,0.2)",
                border: "1px solid rgba(220,60,40,0.35)",
                borderRadius: 6,
                padding: "10px 20px",
                fontFamily: "Georgia, serif",
                fontSize: 16,
                color: "rgba(255,180,150,0.9)",
                maxWidth: 320,
              }}>
                ⚠ {c}
              </div>
            </SlideIn>
          ))}
        </div>

        <div style={{ position: "absolute", top: 40, left: 0, right: 0, textAlign: "center" }}>
          <SceneTitle title="The Empire Fractures" subtitle="Crisis of the Third Century" delay={5} />
        </div>

        {frame > fps * 32 && (
          <div style={{ position: "absolute", bottom: 50, left: 0, right: 0, textAlign: "center" }}>
            <SlideIn from="bottom" delay={fps * 32}>
              <div style={{
                fontFamily: "Georgia, serif",
                fontSize: 20,
                color: "rgba(255,200,150,0.85)",
                background: "rgba(0,0,0,0.5)",
                padding: "14px 50px",
                borderRadius: 8,
                display: "inline-block",
              }}>
                Your world is crumbling — but the worst is yet to come.
              </div>
            </SlideIn>
          </div>
        )}
      </Background>
    </AbsoluteFill>
  );
};
