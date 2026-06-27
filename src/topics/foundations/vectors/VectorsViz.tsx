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
  x1,
  y1,
  x2,
  y2,
  color,
  markerId,
  dashed = false,
  opacity = 1,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  markerId: string;
  dashed?: boolean;
  opacity?: number;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy);
  if (len < 2) return null;
  // Shorten endpoint slightly so arrowhead sits at tip
  const ux = dx / len;
  const uy = dy / len;
  const ex = x2 - ux * 8;
  const ey = y2 - uy * 8;

  return (
    <g opacity={opacity}>
      <defs>
        <marker
          id={markerId}
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="3"
          orient="auto"
        >
          <path d="M0,0 L0,6 L8,3 z" fill={color} />
        </marker>
      </defs>
      <line
        x1={x1}
        y1={y1}
        x2={ex}
        y2={ey}
        stroke={color}
        strokeWidth={2}
        strokeDasharray={dashed ? "5,4" : undefined}
        markerEnd={`url(#${markerId})`}
      />
    </g>
  );
}

function Grid() {
  const lines = [];
  for (let i = -4; i <= 4; i++) {
    const [gx1, gy1] = toSVG(i, -4);
    const [gx2, gy2] = toSVG(i, 4);
    lines.push(
      <line key={`v${i}`} x1={gx1} y1={gy1} x2={gx2} y2={gy2} stroke="#ffffff" strokeOpacity="0.06" />
    );
    const [hx1, hy1] = toSVG(-4, i);
    const [hx2, hy2] = toSVG(4, i);
    lines.push(
      <line key={`h${i}`} x1={hx1} y1={hy1} x2={hx2} y2={hy2} stroke="#ffffff" strokeOpacity="0.06" />
    );
  }
  return <>{lines}</>;
}

function Axes() {
  return (
    <>
      <line x1={0} y1={cy} x2={W} y2={cy} stroke="#ffffff" strokeOpacity="0.2" />
      <line x1={cx} y1={0} x2={cx} y2={H} stroke="#ffffff" strokeOpacity="0.2" />
      <text x={W - 8} y={cy - 4} fill="#9ca3af" fontSize="11" textAnchor="end">x</text>
      <text x={cx + 6} y={10} fill="#9ca3af" fontSize="11">y</text>
    </>
  );
}

export function VectorAdditionViz() {
  const [ux, setUx] = useState(2);
  const [uy, setUy] = useState(1);
  const [vx, setVx] = useState(-1);
  const [vy, setVy] = useState(2);

  const [ox, oy] = [cx, cy]; // origin in SVG
  const [uEx, uEy] = toSVG(ux, uy);
  const [vEx, vEy] = toSVG(vx, vy);
  const [sumEx, sumEy] = toSVG(ux + vx, uy + vy);

  // v translated to tip of u
  const [vtx, vty] = toSVG(ux + vx, uy + vy); // tip of sum
  const [vStartX, vStartY] = toSVG(ux, uy); // start of v from tip of u

  return (
    <InteractiveCanvas
      title="Сложение векторов"
      description="u + v по правилу параллелограмма"
      controls={
        <>
          <div className="text-xs text-blue-400 font-semibold uppercase tracking-wider mb-1">Вектор u</div>
          <ParameterSlider label="ux" latex={"u_x"} value={ux} min={-3} max={3} step={0.5} onChange={setUx} format={(v) => v.toFixed(1)} />
          <ParameterSlider label="uy" latex={"u_y"} value={uy} min={-3} max={3} step={0.5} onChange={setUy} format={(v) => v.toFixed(1)} />
          <div className="text-xs text-orange-400 font-semibold uppercase tracking-wider mb-1 mt-2">Вектор v</div>
          <ParameterSlider label="vx" latex={"v_x"} value={vx} min={-3} max={3} step={0.5} onChange={setVx} format={(v) => v.toFixed(1)} />
          <ParameterSlider label="vy" latex={"v_y"} value={vy} min={-3} max={3} step={0.5} onChange={setVy} format={(v) => v.toFixed(1)} />
        </>
      }
      info={
        <>
          <div>u = ({ux.toFixed(1)}, {uy.toFixed(1)})</div>
          <div>v = ({vx.toFixed(1)}, {vy.toFixed(1)})</div>
          <div>u + v = ({(ux + vx).toFixed(1)}, {(uy + vy).toFixed(1)})</div>
        </>
      }
    >
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{ background: "#0f172a" }}>
        <Grid />
        <Axes />
        {/* Parallelogram (faint) */}
        <polygon
          points={`${ox},${oy} ${uEx},${uEy} ${sumEx},${sumEy} ${vEx},${vEy}`}
          fill="#6366f1"
          fillOpacity="0.08"
          stroke="#6366f1"
          strokeOpacity="0.2"
          strokeDasharray="4,3"
        />
        {/* v translated to tip of u */}
        <Arrow x1={uEx} y1={uEy} x2={vtx} y2={vty} color="#fb923c" markerId="arr-vt" dashed opacity={0.5} />
        {/* u */}
        <Arrow x1={ox} y1={oy} x2={uEx} y2={uEy} color="#60a5fa" markerId="arr-u" />
        {/* v */}
        <Arrow x1={ox} y1={oy} x2={vEx} y2={vEy} color="#fb923c" markerId="arr-v" />
        {/* u+v */}
        <Arrow x1={ox} y1={oy} x2={sumEx} y2={sumEy} color="#a78bfa" markerId="arr-sum" />
        {/* Labels */}
        <text x={uEx + 6} y={uEy - 6} fill="#60a5fa" fontSize="12" fontWeight="bold">u</text>
        <text x={vEx + 6} y={vEy - 6} fill="#fb923c" fontSize="12" fontWeight="bold">v</text>
        <text x={sumEx + 6} y={sumEy - 6} fill="#a78bfa" fontSize="12" fontWeight="bold">u+v</text>
        {/* Origin */}
        <circle cx={ox} cy={oy} r={3} fill="#ffffff" fillOpacity="0.5" />
        {vStartX !== undefined && vty !== undefined && <text x={vStartX + 4} y={vStartY - 4} fill="#fb923c" fontSize="10" fillOpacity="0.5">v</text>}
      </svg>
    </InteractiveCanvas>
  );
}

export function ScalarMultViz() {
  const [vx, setVx] = useState(1.5);
  const [vy, setVy] = useState(1);
  const [lambda, setLambda] = useState(2);

  const [ox, oy] = [cx, cy];
  const [vEx, vEy] = toSVG(vx, vy);
  const [lvEx, lvEy] = toSVG(lambda * vx, lambda * vy);
  const norm = Math.sqrt((lambda * vx) ** 2 + (lambda * vy) ** 2);

  return (
    <InteractiveCanvas
      title="Умножение вектора на скаляр"
      description="λ · v растягивает, сжимает или отражает вектор"
      controls={
        <>
          <div className="text-xs text-blue-400 font-semibold uppercase tracking-wider mb-1">Вектор v</div>
          <ParameterSlider label="vx" latex={"v_x"} value={vx} min={-3} max={3} step={0.5} onChange={setVx} format={(v) => v.toFixed(1)} />
          <ParameterSlider label="vy" latex={"v_y"} value={vy} min={-3} max={3} step={0.5} onChange={setVy} format={(v) => v.toFixed(1)} />
          <div className="text-xs text-green-400 font-semibold uppercase tracking-wider mb-1 mt-2">Скаляр</div>
          <ParameterSlider label="lambda" latex={"\\lambda"} value={lambda} min={-3} max={3} step={0.1} onChange={setLambda} format={(v) => v.toFixed(1)} />
        </>
      }
      info={
        <>
          <div>v = ({vx.toFixed(1)}, {vy.toFixed(1)})</div>
          <div>λ = {lambda.toFixed(1)}</div>
          <div>λv = ({(lambda * vx).toFixed(2)}, {(lambda * vy).toFixed(2)})</div>
          <div>|λv| = {norm.toFixed(3)}</div>
        </>
      }
    >
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{ background: "#0f172a" }}>
        <Grid />
        <Axes />
        {/* λv */}
        <Arrow x1={ox} y1={oy} x2={lvEx} y2={lvEy} color="#4ade80" markerId="arr-lv" />
        {/* v */}
        <Arrow x1={ox} y1={oy} x2={vEx} y2={vEy} color="#60a5fa" markerId="arr-v2" />
        {/* Labels */}
        <text x={vEx + 6} y={vEy - 6} fill="#60a5fa" fontSize="12" fontWeight="bold">v</text>
        <text x={lvEx + 6} y={lvEy - 6} fill="#4ade80" fontSize="12" fontWeight="bold">λv</text>
        <circle cx={ox} cy={oy} r={3} fill="#ffffff" fillOpacity="0.5" />
      </svg>
    </InteractiveCanvas>
  );
}
