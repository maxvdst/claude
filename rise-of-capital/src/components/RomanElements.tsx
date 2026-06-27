import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

export const RomanColumn: React.FC<{ x: number; y: number; height?: number; color?: string; opacity?: number }> = ({
  x, y, height = 300, color = "#c8b89a", opacity = 1,
}) => (
  <g transform={`translate(${x}, ${y})`} opacity={opacity}>
    {/* Capital */}
    <rect x={-30} y={0} width={60} height={20} fill={color} rx={3} />
    <rect x={-25} y={15} width={50} height={8} fill={color} />
    {/* Shaft with fluting */}
    <rect x={-18} y={23} width={36} height={height} fill={color} rx={2} />
    <line x1={-8} y1={23} x2={-8} y2={23 + height} stroke="rgba(0,0,0,0.15)" strokeWidth={2} />
    <line x1={0} y1={23} x2={0} y2={23 + height} stroke="rgba(0,0,0,0.15)" strokeWidth={2} />
    <line x1={8} y1={23} x2={8} y2={23 + height} stroke="rgba(0,0,0,0.15)" strokeWidth={2} />
    {/* Base */}
    <rect x={-22} y={23 + height} width={44} height={15} fill={color} />
    <rect x={-28} y={23 + height + 12} width={56} height={10} fill={color} />
  </g>
);

export const RomanArch: React.FC<{ x: number; y: number; width?: number; height?: number; color?: string; opacity?: number }> = ({
  x, y, width = 200, height = 180, color = "#9e8a6e", opacity = 1,
}) => {
  const hw = width / 2;
  const archH = height * 0.6;
  return (
    <g transform={`translate(${x}, ${y})`} opacity={opacity}>
      <path
        d={`M ${-hw} ${height} L ${-hw} ${height - archH} Q ${-hw} ${height - height} 0 ${height - height} Q ${hw} ${height - height} ${hw} ${height - archH} L ${hw} ${height}`}
        fill="none"
        stroke={color}
        strokeWidth={20}
      />
    </g>
  );
};

export const Coin: React.FC<{ x: number; y: number; size?: number; value?: string; color?: string; silver?: boolean }> = ({
  x, y, size = 40, value = "$", color = "#D4AF37", silver = false,
}) => {
  const frame = useCurrentFrame();
  const shimmer = interpolate(Math.sin(frame * 0.1) , [-1, 1], [0.85, 1]);
  const c = silver ? "#C0C0C0" : color;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle cx={0} cy={0} r={size} fill={c} opacity={shimmer} />
      <circle cx={0} cy={0} r={size * 0.85} fill="none" stroke={silver ? "#a0a0a0" : "#b8960a"} strokeWidth={2} />
      <text textAnchor="middle" dominantBaseline="central" fontSize={size * 0.7} fill={silver ? "#606060" : "#7a6000"} fontWeight="bold">{value}</text>
    </g>
  );
};

export const Flame: React.FC<{ x: number; y: number; height?: number; color?: string }> = ({
  x, y, height = 80, color = "#ff6b35",
}) => {
  const frame = useCurrentFrame();
  const flicker = Math.sin(frame * 0.3) * 10;
  const flicker2 = Math.sin(frame * 0.5 + 1) * 8;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <path
        d={`M 0 0 Q ${-20 + flicker} ${-height * 0.5} 0 ${-height} Q ${20 + flicker2} ${-height * 0.5} 0 0`}
        fill={color}
        opacity={0.9}
      />
      <path
        d={`M 0 0 Q ${-10 + flicker * 0.5} ${-height * 0.4} 0 ${-height * 0.7} Q ${10 + flicker2 * 0.5} ${-height * 0.4} 0 0`}
        fill="#ffcc02"
        opacity={0.8}
      />
    </g>
  );
};

export const Eagle: React.FC<{ x: number; y: number; size?: number; color?: string; flap?: boolean }> = ({
  x, y, size = 1, color = "#D4AF37", flap = false,
}) => {
  const frame = useCurrentFrame();
  const wingAngle = flap ? Math.sin(frame * 0.2) * 15 : 0;
  return (
    <g transform={`translate(${x}, ${y}) scale(${size})`}>
      {/* Body */}
      <ellipse cx={0} cy={0} rx={25} ry={15} fill={color} />
      {/* Wings */}
      <path d={`M -10 -5 Q -60 ${-40 + wingAngle} -90 ${-20 + wingAngle}`} fill="none" stroke={color} strokeWidth={12} strokeLinecap="round" />
      <path d={`M 10 -5 Q 60 ${-40 + wingAngle} 90 ${-20 + wingAngle}`} fill="none" stroke={color} strokeWidth={12} strokeLinecap="round" />
      {/* Head */}
      <circle cx={22} cy={-8} r={12} fill={color} />
      {/* Beak */}
      <path d="M 30 -10 L 42 -6 L 30 -2" fill="#b8960a" />
    </g>
  );
};

export const LaurelWreath: React.FC<{ x: number; y: number; size?: number }> = ({ x, y, size = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${size})`}>
    {[-70, -55, -40, -25, -10, 10, 25, 40, 55, 70].map((lx, i) => (
      <ellipse
        key={i}
        cx={lx}
        cy={Math.abs(lx) * 0.4 - 20}
        rx={10}
        ry={16}
        fill="#4a7c3f"
        transform={`rotate(${lx * 0.8}, ${lx}, ${Math.abs(lx) * 0.4 - 20})`}
        opacity={0.9}
      />
    ))}
    <circle cx={0} cy={10} r={6} fill="#D4AF37" />
  </g>
);

export const ScrollText: React.FC<{ x: number; y: number; lines: string[]; width?: number; revealFrame?: number }> = ({
  x, y, lines, width = 200, revealFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [revealFrame, revealFrame + 40], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x={-width / 2 - 10} y={-20} width={width + 20} height={lines.length * 28 + 20} fill="#f5e6c8" rx={5} opacity={0.95} />
      {lines.slice(0, Math.ceil(lines.length * progress)).map((line, i) => (
        <text key={i} x={0} y={i * 28} textAnchor="middle" fontSize={16} fill="#2a1a0a" fontFamily="Georgia, serif">
          {line}
        </text>
      ))}
    </g>
  );
};

export const BarChart: React.FC<{
  x: number; y: number;
  data: { label: string; value: number; color: string }[];
  maxValue?: number;
  maxHeight?: number;
  width?: number;
  startFrame?: number;
}> = ({ x, y, data, maxValue = 100, maxHeight = 200, width = 300, startFrame = 0 }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [startFrame, startFrame + 60], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const barW = width / data.length - 10;
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Axis */}
      <line x1={0} y1={0} x2={0} y2={-maxHeight} stroke="rgba(255,255,255,0.4)" strokeWidth={2} />
      <line x1={0} y1={0} x2={width} y2={0} stroke="rgba(255,255,255,0.4)" strokeWidth={2} />
      {data.map((d, i) => {
        const h = (d.value / maxValue) * maxHeight * progress;
        const bx = i * (width / data.length) + 5;
        return (
          <g key={i}>
            <rect x={bx} y={-h} width={barW} height={h} fill={d.color} rx={3} opacity={0.9} />
            <text x={bx + barW / 2} y={20} textAnchor="middle" fontSize={13} fill="rgba(255,255,255,0.7)">{d.label}</text>
            <text x={bx + barW / 2} y={-h - 8} textAnchor="middle" fontSize={13} fill="white" fontWeight="bold">{d.value}</text>
          </g>
        );
      })}
    </g>
  );
};

export const LineChart: React.FC<{
  x: number; y: number;
  points: { x: number; y: number }[];
  width?: number;
  height?: number;
  color?: string;
  startFrame?: number;
  label?: string;
}> = ({ x, y, points, width = 400, height = 200, color = "#D4AF37", startFrame = 0, label }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [startFrame, startFrame + 90], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const visibleCount = Math.ceil(points.length * progress);
  const visiblePoints = points.slice(0, Math.max(visibleCount, 1));
  const pathD = visiblePoints.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x * width} ${-p.y * height}`).join(" ");

  return (
    <g transform={`translate(${x}, ${y})`}>
      <line x1={0} y1={0} x2={0} y2={-height} stroke="rgba(255,255,255,0.3)" strokeWidth={1} />
      <line x1={0} y1={0} x2={width} y2={0} stroke="rgba(255,255,255,0.3)" strokeWidth={1} />
      {label && <text x={width / 2} y={35} textAnchor="middle" fontSize={15} fill="rgba(255,255,255,0.6)">{label}</text>}
      <path d={pathD} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      {visiblePoints.length > 1 && (
        <circle
          cx={visiblePoints[visiblePoints.length - 1].x * width}
          cy={-visiblePoints[visiblePoints.length - 1].y * height}
          r={6} fill={color}
        />
      )}
    </g>
  );
};

export const MapCrack: React.FC<{ x: number; y: number; length?: number; angle?: number; startFrame?: number }> = ({
  x, y, length = 100, angle = 0, startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [startFrame, startFrame + 20], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const rad = (angle * Math.PI) / 180;
  const ex = Math.cos(rad) * length * progress;
  const ey = Math.sin(rad) * length * progress;
  return (
    <line x1={x} y1={y} x2={x + ex} y2={y + ey} stroke="#ff4444" strokeWidth={3} strokeLinecap="round" opacity={0.8} />
  );
};
