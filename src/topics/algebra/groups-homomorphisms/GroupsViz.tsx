"use client";

import { useState, useCallback } from "react";
import { InteractiveCanvas } from "@/components/visualizations/InteractiveCanvas";
import { ParameterSlider } from "@/components/visualizations/ParameterSlider";

// ── helpers ──────────────────────────────────────────────────────────────────

function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) { [a, b] = [b, a % b]; }
  return a;
}

function computeOrbit(n: number, k: number): number[] {
  const orbit: number[] = [];
  let cur = 0;
  do {
    orbit.push(cur);
    cur = (cur + k) % n;
  } while (cur !== 0);
  return orbit;
}

function elementPos(i: number, n: number, cx: number, cy: number, R: number) {
  const angle = (2 * Math.PI * i) / n - Math.PI / 2;
  return { x: cx + R * Math.cos(angle), y: cy + R * Math.sin(angle) };
}

// ── arrow between two points on the circle ───────────────────────────────────

function OrbitArrow({
  p1, p2, cx, cy, color,
}: {
  p1: { x: number; y: number };
  p2: { x: number; y: number };
  cx: number; cy: number;
  color: string;
}) {
  // Midpoint pulled slightly toward center for a gentle curve
  const mx = (p1.x + p2.x) / 2;
  const my = (p1.y + p2.y) / 2;
  const dx = mx - cx, dy = my - cy;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  const pull = 22;
  const qx = mx - (dx / len) * pull;
  const qy = my - (dy / len) * pull;

  const id = `arrow-${Math.round(p1.x)}-${Math.round(p2.x)}`;
  return (
    <g>
      <defs>
        <marker id={id} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L0,6 L6,3 z" fill={color} />
        </marker>
      </defs>
      <path
        d={`M${p1.x},${p1.y} Q${qx},${qy} ${p2.x},${p2.y}`}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        markerEnd={`url(#${id})`}
        strokeOpacity={0.75}
      />
    </g>
  );
}

// ── main visualization ────────────────────────────────────────────────────────

export function ZnGroupViz() {
  const [n, setN] = useState(6);
  const [rawK, setRawK] = useState(2);

  const k = Math.min(rawK, n - 1);
  const g = gcd(n, k);
  const orbit = computeOrbit(n, k);
  const subgroupOrder = orbit.length; // = n / gcd(n, k)

  const cx = 170, cy = 170, R = 130;
  const nodeR = n <= 8 ? 18 : 14;
  const fontSize = n <= 8 ? 11 : 9;

  const handleN = useCallback((v: number) => {
    const newN = Math.round(v);
    setN(newN);
    setRawK((prev) => Math.min(prev, newN - 1));
  }, []);

  const handleK = useCallback((v: number) => setRawK(Math.round(v)), []);

  const orbitSet = new Set(orbit);

  return (
    <InteractiveCanvas
      title="Циклическая группа ℤₙ и её подгруппы"
      description="Подгруппа ⟨[k]⟩ = {[0], [k], [2k], …} подсвечена синим. Стрелки показывают прибавление k."
      height={340}
      controls={
        <>
          <ParameterSlider
            label="n (модуль)"
            value={n}
            min={2}
            max={12}
            step={1}
            onChange={handleN}
            format={(v) => String(Math.round(v))}
          />
          <ParameterSlider
            label="k (генератор)"
            value={k}
            min={1}
            max={n - 1}
            step={1}
            onChange={handleK}
            format={(v) => String(Math.round(v))}
          />
          <div className="mt-2 text-xs text-gray-400 space-y-1 font-mono">
            <div>gcd({n}, {k}) = <span className="text-yellow-300">{g}</span></div>
            <div>|⟨[{k}]⟩| = <span className="text-blue-300">{subgroupOrder}</span></div>
            <div className="text-gray-500">= {n} / {g}</div>
          </div>
        </>
      }
      info={
        <div className="space-y-1">
          <div>
            <span className="text-gray-500">ℤ{n}: </span>
            {"{"}
            {Array.from({ length: n }, (_, i) => (
              <span key={i} className={orbitSet.has(i) ? "text-blue-300" : "text-gray-400"}>
                [{i}]{i < n - 1 ? ", " : ""}
              </span>
            ))}
            {"}"}
          </div>
          <div>
            <span className="text-gray-500">⟨[{k}]⟩ = </span>
            <span className="text-blue-300">
              {"{"}{orbit.map((v) => `[${v}]`).join(", ")}{"}"}
            </span>
            {g === 1 && <span className="text-green-400 ml-2">← весь ℤ{n} (k взаимно прост с n)</span>}
            {g > 1 && (
              <span className="text-yellow-400 ml-2">
                ≅ ℤ{subgroupOrder}
              </span>
            )}
          </div>
        </div>
      }
    >
      <svg viewBox="0 0 340 340" width={340} height={340}>
        {/* Orbit arrows */}
        {orbit.map((elem, idx) => {
          const next = orbit[(idx + 1) % orbit.length];
          const p1 = elementPos(elem, n, cx, cy, R);
          const p2 = elementPos(next, n, cx, cy, R);
          return (
            <OrbitArrow
              key={idx}
              p1={p1}
              p2={p2}
              cx={cx}
              cy={cy}
              color="#3b82f6"
            />
          );
        })}

        {/* Non-orbit node connections (faint background ring) */}
        {Array.from({ length: n }, (_, i) => {
          if (orbitSet.has(i)) return null;
          const p1 = elementPos(i, n, cx, cy, R);
          const p2 = elementPos((i + 1) % n, n, cx, cy, R);
          return (
            <line
              key={`bg-${i}`}
              x1={p1.x} y1={p1.y}
              x2={p2.x} y2={p2.y}
              stroke="#374151"
              strokeWidth={0.5}
              strokeDasharray="3,3"
            />
          );
        })}

        {/* Nodes */}
        {Array.from({ length: n }, (_, i) => {
          const { x, y } = elementPos(i, n, cx, cy, R);
          const inOrbit = orbitSet.has(i);
          return (
            <g key={i}>
              <circle
                cx={x} cy={y} r={nodeR}
                fill={inOrbit ? "#1e3a5f" : "#111827"}
                stroke={inOrbit ? "#3b82f6" : "#374151"}
                strokeWidth={inOrbit ? 2 : 1}
              />
              <text
                x={x} y={y}
                textAnchor="middle"
                dominantBaseline="central"
                fill={inOrbit ? "#93c5fd" : "#6b7280"}
                fontSize={fontSize}
                fontFamily="monospace"
                fontWeight={inOrbit ? "bold" : "normal"}
              >
                [{i}]
              </text>
            </g>
          );
        })}

        {/* Center label */}
        <text
          x={cx} y={cy}
          textAnchor="middle"
          dominantBaseline="central"
          fill="#374151"
          fontSize={14}
          fontFamily="monospace"
        >
          ℤ{n}
        </text>
      </svg>
    </InteractiveCanvas>
  );
}
