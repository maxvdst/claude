import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, useVideoConfig } from "remotion";
import { StickFigure } from "../components/StickFigure";
import { Coin } from "../components/RomanElements";
import { Background, ParticleField, SceneTitle, SlideIn } from "../components/Background";

const PriceTag: React.FC<{ x: number; y: number; item: string; price: string; old?: string; delay?: number; angry?: boolean }> = ({
  x, y, item, price, old, delay = 0, angry = false,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [delay, delay + 15], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const bounce = angry ? Math.sin(frame * 0.3) * 4 : 0;
  return (
    <g transform={`translate(${x}, ${y + bounce})`} opacity={opacity}>
      <rect x={-70} y={-60} width={140} height={80} fill={angry ? "rgba(180,40,20,0.25)" : "rgba(30,50,80,0.4)"} rx={8} stroke={angry ? "rgba(220,60,40,0.5)" : "rgba(100,150,220,0.3)"} strokeWidth={2} />
      <text x={0} y={-30} textAnchor="middle" fontSize={16} fill="rgba(255,255,255,0.9)">{item}</text>
      {old && (
        <text x={0} y={-8} textAnchor="middle" fontSize={13} fill="rgba(120,200,120,0.7)" textDecoration="line-through">{old}</text>
      )}
      <text x={0} y={12} textAnchor="middle" fontSize={18} fill={angry ? "#ff8060" : "#D4AF37"} fontWeight="bold">{price}</text>
    </g>
  );
};

const InflationArrow: React.FC<{ x: number; y: number; startFrame: number }> = ({ x, y, startFrame }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [startFrame, startFrame + 40], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const endY = y - 150 * progress;
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={endY} stroke="#ff5030" strokeWidth={5} strokeLinecap="round" />
      {progress > 0.5 && <polygon points={`${x},${endY} ${x - 10},${endY + 20} ${x + 10},${endY + 20}`} fill="#ff5030" />}
    </g>
  );
};

export const SceneInflation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Chaos intensifies
  const chaosLevel = interpolate(frame, [0, fps * 40], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Merchant frustrated
  const merchantShake = chaosLevel > 0.6 ? Math.sin(frame * 0.5) * 6 : 0;

  // Panic flee
  const fleeX = interpolate(frame, [fps * 50, fps * 60], [800, 2200], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Coins falling
  const coins = Array.from({ length: 8 }, (_, i) => ({
    x: 300 + i * 180,
    startY: interpolate(frame, [fps * 30 + i * 5, fps * 60 + i * 5], [-50, 900], { extrapolateRight: "clamp", extrapolateLeft: "clamp" }),
    delay: fps * 30 + i * 5,
  }));

  const bgColor = interpolate(chaosLevel, [0, 1], [0, 30]);

  const priceItems = [
    { item: "Bread", old: "1 Den.", price: "50 Den.", delay: 10, x: 280, y: 350 },
    { item: "Wheat", old: "2 Den.", price: "120 Den.", delay: 25, x: 580, y: 400 },
    { item: "Olive Oil", old: "5 Den.", price: "300 Den.", delay: 40, x: 880, y: 350 },
    { item: "Wine", old: "3 Den.", price: "200 Den.", delay: 55, x: 1180, y: 400 },
    { item: "Boots", old: "15 Den.", price: "800 Den.", delay: 70, x: 1480, y: 350 },
    { item: "Cloak", old: "20 Den.", price: "1,200 Den.", delay: 85, x: 1730, y: 400 },
  ];

  return (
    <AbsoluteFill>
      <Background gradient={`linear-gradient(135deg, #${Math.round(bgColor).toString(16).padStart(2, "0")}0505 0%, #1a0505 50%, #0f0308 100%)`}>
        <ParticleField count={20} color="#ff4030" />

        <svg width={1920} height={1080} style={{ position: "absolute" }}>
          {/* Ground */}
          <rect x={0} y={830} width={1920} height={250} fill="#0a0505" />
          <line x1={0} y1={830} x2={1920} y2={830} stroke="rgba(200,50,30,0.25)" strokeWidth={2} />

          {/* Market stalls (background) */}
          {[200, 600, 1000, 1400, 1800].map((sx, i) => (
            <g key={i}>
              <rect x={sx - 80} y={600} width={160} height={230} fill="#1a0d0a" />
              <polygon points={`${sx - 100},600 ${sx + 100},600 ${sx + 80},560 ${sx - 80},560`} fill="#2a1510" />
              <line x1={sx - 100} y1={600} x2={sx + 100} y2={600} stroke="#D4AF37" strokeWidth={3} opacity={0.3} />
            </g>
          ))}

          {/* Price tags on items */}
          {priceItems.map((p, i) => (
            <PriceTag key={i} x={p.x} y={p.y} item={p.item} old={p.old} price={p.price} delay={p.delay} angry={frame > p.delay + 20} />
          ))}

          {/* Inflation arrows */}
          {frame > fps * 10 && <InflationArrow x={400} y={700} startFrame={fps * 10} />}
          {frame > fps * 15 && <InflationArrow x={700} y={700} startFrame={fps * 15} />}
          {frame > fps * 20 && <InflationArrow x={1000} y={700} startFrame={fps * 20} />}
          {frame > fps * 25 && <InflationArrow x={1300} y={700} startFrame={fps * 25} />}

          {/* Frustrated merchant */}
          <StickFigure x={960 + merchantShake} y={830} scale={1.2} color="#ffffff" accentColor="#D4AF37" emotion={chaosLevel > 0.5 ? "shocked" : "worried"} toga={true} />

          {/* Citizen fleeing */}
          {frame > fps * 50 && (
            <StickFigure x={fleeX} y={830} scale={1.1} color="#e0e0ff" accentColor="#8888ff" walking={true} walkOffset={0} />
          )}

          {/* Falling coins */}
          {frame > fps * 30 && coins.map((c, i) => (
            <Coin key={i} x={c.x} y={c.startY} size={25} value="Ø" color="#c09000" />
          ))}

          {/* Big price graph overlay */}
          {frame > fps * 35 && (
            <g opacity={interpolate(frame, [fps * 35, fps * 40], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" })}>
              {/* Graph box */}
              <rect x={650} y={150} width={620} height={300} fill="rgba(0,0,0,0.6)" rx={10} stroke="rgba(255,80,50,0.4)" strokeWidth={2} />
              <text x={960} y={185} textAnchor="middle" fontSize={18} fill="#ff8060">Price of Bread (Denarii)</text>
              {/* Simple price line going up dramatically */}
              <polyline
                points="680,410 730,408 780,405 830,400 880,390 930,370 980,330 1030,270 1080,200 1130,180 1180,170 1230,168"
                fill="none"
                stroke="#ff5030"
                strokeWidth={4}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={`${interpolate(frame, [fps * 35, fps * 55], [0, 700], { extrapolateRight: "clamp", extrapolateLeft: "clamp" })} 1000`}
              />
              <text x={680} y={430} fontSize={13} fill="rgba(255,255,255,0.4)">235 AD</text>
              <text x={1200} y={430} fontSize={13} fill="rgba(255,255,255,0.4)">284 AD</text>
            </g>
          )}
        </svg>

        <div style={{ position: "absolute", top: 40, left: 0, right: 0, textAlign: "center" }}>
          <SceneTitle title="Prices Explode" subtitle="Inflation hits 15,000% in 50 years" delay={5} />
        </div>

        {/* Crisis text boxes */}
        {frame > fps * 42 && (
          <div style={{ position: "absolute", bottom: 60, left: 0, right: 0, textAlign: "center" }}>
            <SlideIn from="bottom" delay={fps * 42}>
              <div style={{
                background: "rgba(180,30,20,0.25)",
                border: "1px solid rgba(220,60,40,0.5)",
                borderRadius: 8,
                padding: "16px 50px",
                display: "inline-block",
                fontFamily: "Georgia, serif",
                fontSize: 22,
                color: "rgba(255,180,150,0.95)",
              }}>
                Your salary doubled. Prices tripled. You are poorer than last year.
              </div>
            </SlideIn>
          </div>
        )}
      </Background>
    </AbsoluteFill>
  );
};
