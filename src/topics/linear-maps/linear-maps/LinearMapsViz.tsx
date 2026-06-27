"use client";
import { useState } from "react";
import { MatrixInput } from "@/components/visualizations/MatrixInput";
import { InteractiveCanvas } from "@/components/visualizations/InteractiveCanvas";

const W = 400;
const H = 360;
const cx = W / 2;
const cy = H / 2;
const SCALE = 55;

function toSVG(x: number, y: number): [number, number] {
  return [cx + x * SCALE, cy - y * SCALE];
}

export function GridTransformViz() {
  const [matrix, setMatrix] = useState<number[][]>([[1, 0], [0, 1]]);

  function transform(x: number, y: number): [number, number] {
    const [[a, b], [c, d]] = matrix;
    return [a * x + b * y, c * x + d * y];
  }

  const range = [-3, -2, -1, 0, 1, 2, 3];
  const farRange = 5;

  // Before lines (original grid, dashed, very faint)
  const beforeLines: React.ReactElement[] = [];
  range.forEach((k) => {
    const [x1, y1] = toSVG(k, -farRange);
    const [x2, y2] = toSVG(k, farRange);
    beforeLines.push(
      <line key={`bv${k}`} x1={x1} y1={y1} x2={x2} y2={y2}
        stroke="#ffffff" strokeOpacity="0.07" strokeDasharray="3,4" />
    );
    const [hx1, hy1] = toSVG(-farRange, k);
    const [hx2, hy2] = toSVG(farRange, k);
    beforeLines.push(
      <line key={`bh${k}`} x1={hx1} y1={hy1} x2={hx2} y2={hy2}
        stroke="#ffffff" strokeOpacity="0.07" strokeDasharray="3,4" />
    );
  });

  // After lines (transformed grid)
  const afterLinesX: React.ReactElement[] = [];
  const afterLinesY: React.ReactElement[] = [];
  range.forEach((k) => {
    // Transformed vertical lines (x=k, y varies)
    const [tx1, ty1] = transform(k, -farRange);
    const [tx2, ty2] = transform(k, farRange);
    const [sx1, sy1] = toSVG(tx1, ty1);
    const [sx2, sy2] = toSVG(tx2, ty2);
    afterLinesX.push(
      <line key={`av${k}`} x1={sx1} y1={sy1} x2={sx2} y2={sy2}
        stroke="#60a5fa" strokeOpacity="0.55" strokeWidth={k === 0 ? 1.5 : 1} />
    );

    // Transformed horizontal lines (y=k, x varies)
    const [thx1, thy1] = transform(-farRange, k);
    const [thx2, thy2] = transform(farRange, k);
    const [shx1, shy1] = toSVG(thx1, thy1);
    const [shx2, shy2] = toSVG(thx2, thy2);
    afterLinesY.push(
      <line key={`ah${k}`} x1={shx1} y1={shy1} x2={shx2} y2={shy2}
        stroke="#f59e0b" strokeOpacity="0.55" strokeWidth={k === 0 ? 1.5 : 1} />
    );
  });

  const [[a, b], [c, d]] = matrix;
  const det = a * d - b * c;

  // Basis vector images
  const [e1tx, e1ty] = toSVG(a, c);   // A*e1 = first column
  const [e2tx, e2ty] = toSVG(b, d);   // A*e2 = second column

  return (
    <InteractiveCanvas
      title="Линейное отображение: деформация плоскости"
      description="Матрица A действует на каждую точку плоскости"
      controls={
        <div className="space-y-4">
          <MatrixInput rows={2} cols={2} values={matrix} onChange={setMatrix} label="Матрица A" />
          <div className="text-xs text-gray-400 space-y-1 border-t border-gray-700 pt-3">
            <div>
              det(A) ={" "}
              <span className={Math.abs(det) < 0.01 ? "text-red-400 font-bold" : "text-green-400 font-bold"}>
                {det.toFixed(2)}
              </span>
            </div>
            <div className="text-gray-500 text-xs">
              {Math.abs(det) < 0.01
                ? "Вырожденная — плоскость сплющивается!"
                : det > 0
                ? "Ориентация сохраняется"
                : "Ориентация меняется"}
            </div>
            <div className="mt-2 text-gray-500">
              <div>Ae₁ = ({a.toFixed(1)}, {c.toFixed(1)})</div>
              <div>Ae₂ = ({b.toFixed(1)}, {d.toFixed(1)})</div>
            </div>
          </div>
        </div>
      }
      info={<span>Синие: x=const; Оранжевые: y=const. Исходная сетка — пунктир.</span>}
    >
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{ background: "#0f172a" }}>
        {/* Coordinate axes (original) */}
        <line x1={0} y1={cy} x2={W} y2={cy} stroke="#ffffff" strokeOpacity="0.15" />
        <line x1={cx} y1={0} x2={cx} y2={H} stroke="#ffffff" strokeOpacity="0.15" />

        {/* Before grid */}
        {beforeLines}

        {/* After grid */}
        {afterLinesX}
        {afterLinesY}

        {/* Origin */}
        <circle cx={cx} cy={cy} r={4} fill="#ffffff" />

        {/* e1 image */}
        <line x1={cx} y1={cy} x2={e1tx} y2={e1ty} stroke="#ef4444" strokeWidth={2.5} />
        <circle cx={e1tx} cy={e1ty} r={5} fill="#ef4444" />
        <text x={e1tx + 7} y={e1ty - 7} fill="#ef4444" fontSize="12" fontWeight="bold">Ae₁</text>

        {/* e2 image */}
        <line x1={cx} y1={cy} x2={e2tx} y2={e2ty} stroke="#a78bfa" strokeWidth={2.5} />
        <circle cx={e2tx} cy={e2ty} r={5} fill="#a78bfa" />
        <text x={e2tx + 7} y={e2ty - 7} fill="#a78bfa" fontSize="12" fontWeight="bold">Ae₂</text>
      </svg>
    </InteractiveCanvas>
  );
}
