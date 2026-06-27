import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { StickFigure } from "../components/StickFigure";
import { Background, SceneTitle, SlideIn } from "../components/Background";

const Tablet: React.FC<{ x: number; y: number; text: string[]; delay?: number }> = ({ x, y, text, delay = 0 }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [delay, delay + 20], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  return (
    <g transform={`translate(${x}, ${y})`} opacity={opacity}>
      <rect x={-60} y={-80} width={120} height={100} fill="#2a1f0a" rx={4} stroke="#5a4020" strokeWidth={2} />
      <rect x={-52} y={-72} width={104} height={84} fill="#3a2a0f" rx={2} />
      {text.map((t, i) => (
        <text key={i} x={0} y={-52 + i * 18} textAnchor="middle" fontSize={11} fill="#8a7040" fontFamily="serif">{t}</text>
      ))}
    </g>
  );
};

const Scroll: React.FC<{ x: number; y: number; open?: boolean }> = ({ x, y, open = true }) => {
  const frame = useCurrentFrame();
  const unroll = open ? interpolate(frame, [10, 40], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" }) : 0;
  const width = 20 + unroll * 140;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x={0} y={-30} width={width} height={60} fill="#f5e6c8" rx={3} />
      <rect x={-8} y={-35} width={16} height={70} fill="#c4a060" rx={8} />
      <rect x={width - 8} y={-35} width={16} height={70} fill="#c4a060" rx={8} />
      {unroll > 0.5 && (
        <>
          <text x={width / 2} y={-8} textAnchor="middle" fontSize={12} fill="#5a3a10" fontFamily="serif">Historia</text>
          <text x={width / 2} y={8} textAnchor="middle" fontSize={12} fill="#5a3a10" fontFamily="serif">Economica</text>
        </>
      )}
    </g>
  );
};

export const SceneSchool: React.FC = () => {
  const frame = useCurrentFrame();

  const teacherX = 700;
  const figureX = interpolate(frame, [0, 30], [-100, 1000], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Writing animation on board
  const writeProgress = interpolate(frame, [20, 80], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const textItems = ["TRADE", "TAXES", "GRAIN", "SILVER", "LAW"];
  const visibleItems = Math.ceil(textItems.length * writeProgress);

  return (
    <AbsoluteFill>
      <Background gradient="linear-gradient(135deg, #0e1a0a 0%, #1a2a10 50%, #0a180e 100%)">
        <svg width={1920} height={1080} style={{ position: "absolute" }}>
          {/* Floor */}
          <rect x={0} y={850} width={1920} height={230} fill="#0a0e08" />
          <line x1={0} y1={850} x2={1920} y2={850} stroke="rgba(212,175,55,0.15)" strokeWidth={2} />

          {/* Chalkboard / stone tablet (large) */}
          <rect x={550} y={200} width={820} height={500} fill="#0d1a0a" rx={8} stroke="#2a4020" strokeWidth={3} />
          <rect x={560} y={210} width={800} height={480} fill="#0f1f0b" rx={6} />

          {/* Writing on board */}
          <text x={700} y={280} fontSize={22} fill="rgba(212,175,55,0.8)" fontFamily="Georgia, serif">Roman Economic Curriculum</text>
          <line x1={620} y1={295} x2={1280} y2={295} stroke="rgba(212,175,55,0.3)" strokeWidth={1} />

          {textItems.slice(0, visibleItems).map((item, i) => (
            <g key={i}>
              <text x={650} y={340 + i * 55} fontSize={28} fill="rgba(255,255,255,0.85)" fontFamily="Georgia, serif">
                {`${i + 1}. ${item}`}
              </text>
              <text x={820} y={340 + i * 55} fontSize={20} fill="rgba(150,200,150,0.7)" fontFamily="Georgia, serif">
                {{
                  TRADE: "— The lifeblood of empire",
                  TAXES: "— Revenue for the army",
                  GRAIN: "— Bread keeps the peace",
                  SILVER: "— Denarius is sound money",
                  LAW: "— Order enables commerce",
                }[item]}
              </text>
            </g>
          ))}

          {/* Teacher stick figure */}
          <StickFigure x={teacherX} y={850} scale={1.2} color="#ffffff" accentColor="#D4AF37" hat={true} toga={true} emotion="happy" />

          {/* Pointer stick */}
          <line x1={teacherX + 80} y1={700} x2={teacherX + 200} y2={320} stroke="#8B6914" strokeWidth={5} strokeLinecap="round" />

          {/* Student - you */}
          <StickFigure x={figureX} y={870} scale={0.9} color="#e0f0ff" accentColor="#88aaff" walking={false} emotion="neutral" />

          {/* Tablets on desks */}
          <Tablet x={900} y={830} text={["Hist.", "Rom.", "I"]} delay={15} />
          <Tablet x={1050} y={830} text={["Econ.", "Bas.", "II"]} delay={25} />
          <Tablet x={1200} y={830} text={["Leg.", "Rom.", "III"]} delay={35} />

          {/* Scroll */}
          <Scroll x={820} y={820} open={true} />

          {/* Sunlight through window */}
          <defs>
            <linearGradient id="sunbeam" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(245,200,66,0.15)" />
              <stop offset="100%" stopColor="rgba(245,200,66,0)" />
            </linearGradient>
          </defs>
          <polygon points="1650,0 1850,0 1350,700" fill="url(#sunbeam)" />
        </svg>

        <div style={{ position: "absolute", top: 50, left: 0, right: 0, textAlign: "center" }}>
          <SceneTitle title="The Education of a Roman Citizen" subtitle="You learn the ways of empire" delay={5} />
        </div>

        <div style={{ position: "absolute", bottom: 50, left: 0, right: 0, textAlign: "center" }}>
          <SlideIn from="bottom" delay={50}>
            <div style={{
              fontFamily: "Georgia, serif",
              fontSize: 22,
              color: "rgba(180,230,180,0.8)",
              fontStyle: "italic",
            }}>
              "The Denarius has been solid money for 400 years — it always will be."
            </div>
          </SlideIn>
        </div>
      </Background>
    </AbsoluteFill>
  );
};
