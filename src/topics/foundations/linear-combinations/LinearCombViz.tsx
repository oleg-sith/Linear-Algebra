"use client";
import { useState } from "react";
import { InteractiveCanvas } from "@/components/visualizations/InteractiveCanvas";
import { ParameterSlider } from "@/components/visualizations/ParameterSlider";

const W = 400;
const H = 360;
const cx = W / 2;
const cy = H / 2;
const SCALE = 50;

function toSVG(x: number, y: number): [number, number] {
  return [cx + x * SCALE, cy - y * SCALE];
}

function Arrow({
  x1, y1, x2, y2, color, markerId, strokeWidth = 2, dashed = false, opacity = 1,
}: {
  x1: number; y1: number; x2: number; y2: number;
  color: string; markerId: string; strokeWidth?: number;
  dashed?: boolean; opacity?: number;
}) {
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy);
  if (len < 2) return null;
  const ux = dx / len, uy = dy / len;
  const ex = x2 - ux * 8, ey = y2 - uy * 8;
  return (
    <g opacity={opacity}>
      <defs>
        <marker id={markerId} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L8,3 z" fill={color} />
        </marker>
      </defs>
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={color} strokeWidth={strokeWidth}
        strokeDasharray={dashed ? "5,4" : undefined} markerEnd={`url(#${markerId})`} />
    </g>
  );
}

function Grid() {
  const lines = [];
  for (let i = -4; i <= 4; i++) {
    const [x1, y1] = toSVG(i, -4); const [x2, y2] = toSVG(i, 4);
    lines.push(<line key={`v${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fff" strokeOpacity="0.06" />);
    const [hx1, hy1] = toSVG(-4, i); const [hx2, hy2] = toSVG(4, i);
    lines.push(<line key={`h${i}`} x1={hx1} y1={hy1} x2={hx2} y2={hy2} stroke="#fff" strokeOpacity="0.06" />);
  }
  return <>{lines}</>;
}

export function SpanViz() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(0);
  const [c, setC] = useState(0);
  const [d, setD] = useState(1);
  const [l1, setL1] = useState(1);
  const [l2, setL2] = useState(1);

  const det = a * d - b * c;
  const isDependent = Math.abs(det) < 0.05;

  // result vector = l1*v1 + l2*v2
  const rx = l1 * a + l2 * c;
  const ry = l1 * b + l2 * d;

  const [ox, oy] = [cx, cy];
  const [v1ex, v1ey] = toSVG(a, b);
  const [v2ex, v2ey] = toSVG(c, d);
  const [rex, rey] = toSVG(rx, ry);

  // Span line direction (for dependent case)
  const spanDx = a, spanDy = b;

  return (
    <InteractiveCanvas
      title="Линейная оболочка Span{v₁, v₂}"
      description="λ₁v₁ + λ₂v₂ при разных λ₁, λ₂"
      controls={
        <>
          <div className="text-xs text-blue-400 font-semibold uppercase tracking-wider mb-1">v₁ = (a, b)</div>
          <ParameterSlider label="a" value={a} min={-3} max={3} step={0.5} onChange={setA} format={(v) => v.toFixed(1)} />
          <ParameterSlider label="b" value={b} min={-3} max={3} step={0.5} onChange={setB} format={(v) => v.toFixed(1)} />
          <div className="text-xs text-orange-400 font-semibold uppercase tracking-wider mb-1 mt-2">v₂ = (c, d)</div>
          <ParameterSlider label="c" value={c} min={-3} max={3} step={0.5} onChange={setC} format={(v) => v.toFixed(1)} />
          <ParameterSlider label="d" value={d} min={-3} max={3} step={0.5} onChange={setD} format={(v) => v.toFixed(1)} />
          <div className="text-xs text-green-400 font-semibold uppercase tracking-wider mb-1 mt-2">Коэффициенты</div>
          <ParameterSlider label="λ₁" latex={"\\lambda_1"} value={l1} min={-3} max={3} step={0.1} onChange={setL1} format={(v) => v.toFixed(1)} />
          <ParameterSlider label="λ₂" latex={"\\lambda_2"} value={l2} min={-3} max={3} step={0.1} onChange={setL2} format={(v) => v.toFixed(1)} />
        </>
      }
      info={
        <>
          <div>v₁ = ({a.toFixed(1)}, {b.toFixed(1)}),  v₂ = ({c.toFixed(1)}, {d.toFixed(1)})</div>
          <div>λ₁v₁ + λ₂v₂ = ({rx.toFixed(2)}, {ry.toFixed(2)})</div>
          <div>det = {det.toFixed(2)} → Span = {isDependent ? "прямая (вырождение)" : "всё ℝ²"}</div>
        </>
      }
    >
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{ background: "#0f172a" }}>
        <Grid />
        {/* Axes */}
        <line x1={0} y1={cy} x2={W} y2={cy} stroke="#fff" strokeOpacity="0.2" />
        <line x1={cx} y1={0} x2={cx} y2={H} stroke="#fff" strokeOpacity="0.2" />

        {/* Span shading */}
        {isDependent ? (
          // Draw span as a line through origin in direction v1
          (() => {
            const lenS = Math.sqrt(spanDx * spanDx + spanDy * spanDy);
            if (lenS < 0.01) return null;
            const ux = spanDx / lenS, uy = spanDy / lenS;
            const far = 300;
            const [lx1, ly1] = toSVG(-ux * 5, -uy * 5);
            const [lx2, ly2] = toSVG(ux * 5, uy * 5);
            return <line x1={lx1} y1={ly1} x2={lx2} y2={ly2} stroke="#6366f1" strokeOpacity="0.4" strokeWidth={2} strokeDasharray="6,3" />;
          })()
        ) : (
          <rect x={0} y={0} width={W} height={H} fill="#6366f1" fillOpacity="0.06" />
        )}

        {/* λ1*v1 translated arrow */}
        {(() => {
          const [s1x, s1y] = toSVG(l1 * a, l1 * b);
          return <Arrow x1={ox} y1={oy} x2={s1x} y2={s1y} color="#60a5fa" markerId="sp-v1s" opacity={0.6} dashed />;
        })()}
        {/* λ2*v2 from tip of λ1*v1 */}
        {(() => {
          const [s1x, s1y] = toSVG(l1 * a, l1 * b);
          return <Arrow x1={s1x} y1={s1y} x2={rex} y2={rey} color="#fb923c" markerId="sp-v2s" opacity={0.6} dashed />;
        })()}

        {/* v1, v2 */}
        <Arrow x1={ox} y1={oy} x2={v1ex} y2={v1ey} color="#60a5fa" markerId="sp-v1" strokeWidth={2.5} />
        <Arrow x1={ox} y1={oy} x2={v2ex} y2={v2ey} color="#fb923c" markerId="sp-v2" strokeWidth={2.5} />
        {/* Result */}
        <Arrow x1={ox} y1={oy} x2={rex} y2={rey} color="#4ade80" markerId="sp-res" strokeWidth={3} />

        {/* Labels */}
        <text x={v1ex + 6} y={v1ey - 6} fill="#60a5fa" fontSize="12" fontWeight="bold">v₁</text>
        <text x={v2ex + 6} y={v2ey - 6} fill="#fb923c" fontSize="12" fontWeight="bold">v₂</text>
        <text x={rex + 6} y={rey - 6} fill="#4ade80" fontSize="11">λ₁v₁+λ₂v₂</text>
        <circle cx={ox} cy={oy} r={3} fill="#fff" fillOpacity="0.5" />
      </svg>
    </InteractiveCanvas>
  );
}
