import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, useVideoConfig } from "remotion";
import { StickFigure } from "../components/StickFigure";
import { Coin } from "../components/RomanElements";
import { Background, SceneTitle, SlideIn } from "../components/Background";

const TaxCollector: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    {/* Big imposing figure */}
    <StickFigure x={0} y={0} scale={1.5} color="#cc0000" accentColor="#800000" hat={true} emotion="neutral" toga={true} />
    {/* Scroll */}
    <rect x={60} y={-180} width={80} height={50} fill="#f5e6c8" rx={4} />
    <text x={100} y={-150} textAnchor="middle" fontSize={11} fill="#2a1a0a">TAX LIST</text>
  </g>
);

const WeightScale: React.FC<{ x: number; y: number; leftWeight: number; rightWeight: number }> = ({
  x, y, leftWeight, rightWeight,
}) => {
  const tilt = interpolate(leftWeight - rightWeight, [-1, 1], [-15, 15]);
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Pole */}
      <line x1={0} y1={0} x2={0} y2={-100} stroke="#8B6914" strokeWidth={6} strokeLinecap="round" />
      {/* Beam */}
      <line
        x1={-100} y1={-100}
        x2={100} y2={-100}
        stroke="#8B6914" strokeWidth={5} strokeLinecap="round"
        transform={`rotate(${tilt}, 0, -100)`}
      />
      {/* Left pan - citizens */}
      <circle cx={-100} cy={-80} r={25} fill="rgba(212,175,55,0.3)" stroke="#D4AF37" strokeWidth={2} />
      <text x={-100} y={-76} textAnchor="middle" fontSize={11} fill="#D4AF37">Citizen</text>
      {/* Right pan - empire */}
      <circle cx={100} cy={-80} r={40} fill="rgba(200,50,30,0.3)" stroke="#cc3020" strokeWidth={2} />
      <text x={100} y={-76} textAnchor="middle" fontSize={12} fill="#ff8060">EMPIRE</text>
    </g>
  );
};

export const SceneTax: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Tax pile growing
  const taxPileH = interpolate(frame, [10, fps * 15], [0, 150], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Citizen bowing under weight
  const bowAngle = interpolate(frame, [20, fps * 12], [0, -25], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Coins flying to collector
  const coinProgress = interpolate(frame, [fps * 5, fps * 18], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  const flyingCoins = Array.from({ length: 6 }, (_, i) => ({
    startX: 700 + i * 20,
    endX: 1300,
    startY: 750,
    endY: 600,
    progress: Math.max(0, Math.min(1, (coinProgress - i * 0.12) * (1 / 0.35))),
  }));

  const taxTypes = [
    { name: "Land Tax", rate: "33%", delay: 10 },
    { name: "Poll Tax", rate: "Fixed", delay: 25 },
    { name: "Sales Tax", rate: "10%", delay: 40 },
    { name: "Inheritance Tax", rate: "20%", delay: 55 },
    { name: "Compulsory Labor", rate: "Mandatory", delay: 70 },
  ];

  return (
    <AbsoluteFill>
      <Background gradient="linear-gradient(135deg, #0a0808 0%, #150d05 50%, #0a0808 100%)">
        <svg width={1920} height={1080} style={{ position: "absolute" }}>
          {/* Ground */}
          <rect x={0} y={820} width={1920} height={260} fill="#080605" />
          <line x1={0} y1={820} x2={1920} y2={820} stroke="rgba(180,50,30,0.2)" strokeWidth={2} />

          {/* Citizen hunched over */}
          <g transform={`translate(700, 820) rotate(${bowAngle}, 0, -150)`}>
            <StickFigure x={0} y={0} scale={1.2} color="#cccccc" accentColor="#888888" emotion="worried" toga={true} />
          </g>

          {/* Tax collector */}
          <TaxCollector x={1300} y={820} />

          {/* Flying coins */}
          {flyingCoins.map((c, i) => (
            <Coin
              key={i}
              x={c.startX + (c.endX - c.startX) * c.progress}
              y={c.startY + (c.endY - c.startY) * c.progress - Math.sin(c.progress * Math.PI) * 80}
              size={20}
              value="Ø"
              color="#D4AF37"
            />
          ))}

          {/* Tax pile */}
          <rect x={1230} y={820 - taxPileH} width={140} height={taxPileH} fill="rgba(212,175,55,0.25)" rx={4} />
          <text x={1300} y={830 - taxPileH - 10} textAnchor="middle" fontSize={15} fill="#D4AF37">Tax Chest</text>

          {/* Scale */}
          <WeightScale x={960} y={500} leftWeight={-0.6} rightWeight={0.6} />
          <text x={850} y={430} textAnchor="middle" fontSize={14} fill="rgba(255,255,255,0.5)">Your share</text>
          <text x={1080} y={430} textAnchor="middle" fontSize={14} fill="rgba(255,100,80,0.7)">Empire's cut</text>

          {/* Scroll with tax list */}
          <rect x={200} y={300} width={300} height={320} fill="#1e1408" rx={8} stroke="#3a2810" strokeWidth={2} />
          <rect x={205} y={305} width={290} height={310} fill="#241a0c" rx={6} />
          <text x={350} y={340} textAnchor="middle" fontSize={18} fill="#D4AF37" fontFamily="Georgia">TAX DECREE</text>
          <line x1={220} y1={348} x2={480} y2={348} stroke="rgba(212,175,55,0.3)" strokeWidth={1} />

          {taxTypes.slice(0, Math.ceil(taxTypes.length * (frame / (fps * 18)))).map((t, i) => (
            <g key={i}>
              <text x={230} y={380 + i * 42} fontSize={16} fill="rgba(255,220,180,0.9)" fontFamily="Georgia">{t.name}</text>
              <text x={470} y={380 + i * 42} fontSize={16} fill="#ff8060" fontFamily="Georgia" textAnchor="end">{t.rate}</text>
            </g>
          ))}
        </svg>

        <div style={{ position: "absolute", top: 40, left: 0, right: 0, textAlign: "center" }}>
          <SceneTitle title="The Tax Burden Grows" subtitle="The empire feeds on its citizens" delay={5} />
        </div>

        {frame > fps * 16 && (
          <div style={{ position: "absolute", bottom: 50, left: 0, right: 0, textAlign: "center" }}>
            <SlideIn from="bottom" delay={fps * 16}>
              <div style={{
                background: "rgba(150,30,20,0.2)",
                border: "1px solid rgba(200,60,40,0.4)",
                borderRadius: 8,
                padding: "14px 50px",
                display: "inline-block",
                fontFamily: "Georgia, serif",
                fontSize: 20,
                color: "rgba(255,180,150,0.9)",
              }}>
                More taxes to fund a failing military that can't protect you anyway.
              </div>
            </SlideIn>
          </div>
        )}
      </Background>
    </AbsoluteFill>
  );
};
