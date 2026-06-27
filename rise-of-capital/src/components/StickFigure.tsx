import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

interface StickFigureProps {
  x?: number;
  y?: number;
  scale?: number;
  color?: string;
  accentColor?: string;
  walking?: boolean;
  emotion?: "neutral" | "worried" | "happy" | "shocked";
  walkOffset?: number;
  flip?: boolean;
  hat?: boolean;
  toga?: boolean;
}

export const StickFigure: React.FC<StickFigureProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  color = "#ffffff",
  accentColor = "#D4AF37",
  walking = false,
  emotion = "neutral",
  walkOffset = 0,
  flip = false,
  hat = false,
  toga = false,
}) => {
  const frame = useCurrentFrame();
  const t = (frame + walkOffset) / 10;

  const legSwing = walking ? Math.sin(t) * 22 : 0;
  const armSwing = walking ? Math.sin(t) * 18 : 0;
  const bodyBob = walking ? Math.abs(Math.sin(t)) * 3 : 0;

  // Worried: slight shake
  const shake =
    emotion === "worried" ? Math.sin(frame * 0.5) * 2 : 0;
  const shockScale =
    emotion === "shocked"
      ? interpolate(frame % 20, [0, 5, 10], [1, 1.05, 1], {
          extrapolateRight: "clamp",
        })
      : 1;

  const sw = 6; // stroke width base
  const r = 50; // head radius

  return (
    <g
      transform={`translate(${x + shake}, ${y - bodyBob}) scale(${
        flip ? -scale * shockScale : scale * shockScale
      }, ${scale * shockScale})`}
    >
      {/* Head */}
      <circle cx={0} cy={-r - 120} r={r} fill={color} stroke={color} strokeWidth={sw} />

      {/* Eyes */}
      {emotion === "worried" && (
        <>
          <circle cx={-15} cy={-r - 128} r={5} fill="#1a1a2e" />
          <circle cx={15} cy={-r - 128} r={5} fill="#1a1a2e" />
          {/* worried brows */}
          <line x1={-22} y1={-r - 140} x2={-8} y2={-r - 145} stroke="#1a1a2e" strokeWidth={3} strokeLinecap="round" />
          <line x1={8} y1={-r - 145} x2={22} y2={-r - 140} stroke="#1a1a2e" strokeWidth={3} strokeLinecap="round" />
        </>
      )}
      {emotion === "shocked" && (
        <>
          <circle cx={-15} cy={-r - 128} r={7} fill="#1a1a2e" />
          <circle cx={15} cy={-r - 128} r={7} fill="#1a1a2e" />
          <ellipse cx={0} cy={-r - 110} rx={10} ry={8} fill="#1a1a2e" />
        </>
      )}
      {emotion === "happy" && (
        <>
          <circle cx={-15} cy={-r - 128} r={5} fill="#1a1a2e" />
          <circle cx={15} cy={-r - 128} r={5} fill="#1a1a2e" />
          <path d={`M -15 -${r + 112} Q 0 -${r + 103} 15 -${r + 112}`} fill="none" stroke="#1a1a2e" strokeWidth={3} strokeLinecap="round" />
        </>
      )}
      {emotion === "neutral" && (
        <>
          <circle cx={-14} cy={-r - 127} r={5} fill="#1a1a2e" />
          <circle cx={14} cy={-r - 127} r={5} fill="#1a1a2e" />
        </>
      )}

      {/* Hair tuft */}
      <path d="M -8 -168 Q 0 -182 8 -168" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" />

      {/* Neck */}
      <line x1={0} y1={-70} x2={0} y2={-50} stroke={color} strokeWidth={sw} strokeLinecap="round" />

      {/* Toga/tie accent */}
      {toga ? (
        <path d={`M -20 -50 L 0 -20 L 20 -50`} fill={accentColor} opacity={0.9} />
      ) : (
        <path d={`M -5 -50 L 0 -30 L 5 -50`} fill={accentColor} opacity={0.9} />
      )}

      {/* Body */}
      <line x1={0} y1={-50} x2={0} y2={60} stroke={color} strokeWidth={sw} strokeLinecap="round" />

      {/* Arms */}
      <line
        x1={0} y1={-20}
        x2={-70} y2={30 + armSwing}
        stroke={color} strokeWidth={sw} strokeLinecap="round"
      />
      <line
        x1={0} y1={-20}
        x2={70} y2={30 - armSwing}
        stroke={color} strokeWidth={sw} strokeLinecap="round"
      />

      {/* Legs */}
      <line
        x1={0} y1={60}
        x2={-40} y2={150 + legSwing}
        stroke={color} strokeWidth={sw} strokeLinecap="round"
      />
      <line
        x1={0} y1={60}
        x2={40} y2={150 - legSwing}
        stroke={color} strokeWidth={sw} strokeLinecap="round"
      />

      {/* Feet */}
      <line
        x1={-40} y1={150 + legSwing}
        x2={-65 - (walking ? legSwing * 0.3 : 0)} y2={155 + legSwing}
        stroke={color} strokeWidth={sw} strokeLinecap="round"
      />
      <line
        x1={40} y1={150 - legSwing}
        x2={65 + (walking ? legSwing * 0.3 : 0)} y2={155 - legSwing}
        stroke={color} strokeWidth={sw} strokeLinecap="round"
      />

      {/* Roman hat (laurel) */}
      {hat && (
        <>
          <ellipse cx={0} cy={-165} rx={55} ry={12} fill="none" stroke={accentColor} strokeWidth={4} />
          <circle cx={-40} cy={-160} r={6} fill={accentColor} />
          <circle cx={-20} cy={-172} r={6} fill={accentColor} />
          <circle cx={0} cy={-175} r={7} fill={accentColor} />
          <circle cx={20} cy={-172} r={6} fill={accentColor} />
          <circle cx={40} cy={-160} r={6} fill={accentColor} />
        </>
      )}
    </g>
  );
};
