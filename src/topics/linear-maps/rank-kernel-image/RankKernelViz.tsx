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

export function KernelImageViz() {
  const [matrix, setMatrix] = useState<number[][]>([[1, 0], [0, 0]]);

  const [[a, b], [c, d]] = matrix;
  const det = a * d - b * c;

  // Compute rank
  let rank = 0;
  if (Math.abs(det) > 0.01) {
    rank = 2;
  } else if (Math.abs(a) > 0.01 || Math.abs(b) > 0.01 || Math.abs(c) > 0.01 || Math.abs(d) > 0.01) {
    rank = 1;
  }
  const nullity = 2 - rank;

  // Kernel: vectors v such that Av = 0
  // For rank=2: kernel = {0}
  // For rank=1: kernel is a line; direction = (-b, a) if (a,b) is first row, or null space of rows
  // For rank=0: kernel = all of R²

  // Image direction (for rank=1): image is span of columns that are nonzero
  // Column 1: (a,c), Column 2: (b,d)
  let imageDir: [number, number] = [0, 0];
  if (rank === 1) {
    // image is the column space: pick nonzero column
    if (Math.abs(a) > 0.01 || Math.abs(c) > 0.01) {
      imageDir = [a, c];
    } else {
      imageDir = [b, d];
    }
  }

  // Kernel direction for rank=1: null space
  // Av = 0: [a,b;c,d][x;y]=0 => ax+by=0, cx+dy=0
  // Kernel direction: (b, -a) or (-d, c) (perpendicular to rows... let's solve)
  let kernelDir: [number, number] = [0, 0];
  if (rank === 1) {
    // Row 1: ax + by = 0 => x = -b, y = a (if (a,b)≠0)
    if (Math.abs(a) > 0.01 || Math.abs(b) > 0.01) {
      kernelDir = [-b, a];
    } else if (Math.abs(c) > 0.01 || Math.abs(d) > 0.01) {
      kernelDir = [-d, c];
    }
  }

  const [ox, oy] = [cx, cy];

  return (
    <InteractiveCanvas
      title="Ядро и образ матрицы"
      description="Визуальный смысл ker(A) и im(A) для матрицы 2×2"
      controls={
        <div className="space-y-4">
          <MatrixInput rows={2} cols={2} values={matrix} onChange={setMatrix} label="Матрица A" />
          <div className="text-xs space-y-2 border-t border-gray-700 pt-3">
            <div className="text-gray-400">
              det = <span className={Math.abs(det) < 0.01 ? "text-red-400 font-bold" : "text-green-400 font-bold"}>{det.toFixed(2)}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-blue-500 inline-block" />
              <span className="text-blue-400">Ядро (ker): dim = {nullity}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-orange-400 inline-block" />
              <span className="text-orange-400">Образ (im): dim = {rank}</span>
            </div>
            <div className="text-gray-500 mt-1">rank + nullity = {rank} + {nullity} = 2 ✓</div>
          </div>
        </div>
      }
      info={
        <>
          <div>rank(A) = {rank},  nullity(A) = {nullity}</div>
          <div>
            {rank === 0 && "Нулевая матрица: ker = ℝ², im = {0}"}
            {rank === 1 && "Вырожденная: ker — прямая, im — прямая"}
            {rank === 2 && "Невырожденная: ker = {0}, im = ℝ²"}
          </div>
        </>
      }
    >
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} style={{ background: "#0f172a" }}>
        <Grid />
        {/* Axes */}
        <line x1={0} y1={cy} x2={W} y2={cy} stroke="#fff" strokeOpacity="0.2" />
        <line x1={cx} y1={0} x2={cx} y2={H} stroke="#fff" strokeOpacity="0.2" />

        {/* Image visualization */}
        {rank === 2 && (
          <rect x={0} y={0} width={W} height={H} fill="#f97316" fillOpacity="0.07" />
        )}
        {rank === 1 && imageDir[0] !== 0 || rank === 1 && imageDir[1] !== 0 ? (
          (() => {
            const len = Math.sqrt(imageDir[0] ** 2 + imageDir[1] ** 2);
            if (len < 0.01) return null;
            const ux = imageDir[0] / len, uy = imageDir[1] / len;
            const [x1, y1] = toSVG(-ux * 5, -uy * 5);
            const [x2, y2] = toSVG(ux * 5, uy * 5);
            return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#f97316" strokeWidth={2.5} strokeOpacity="0.7" />;
          })()
        ) : null}
        {rank === 0 && (
          <circle cx={ox} cy={oy} r={5} fill="#f97316" />
        )}

        {/* Kernel visualization */}
        {rank === 0 && (
          <rect x={0} y={0} width={W} height={H} fill="#60a5fa" fillOpacity="0.07" />
        )}
        {rank === 1 && kernelDir[0] !== 0 || rank === 1 && kernelDir[1] !== 0 ? (
          (() => {
            const len = Math.sqrt(kernelDir[0] ** 2 + kernelDir[1] ** 2);
            if (len < 0.01) return null;
            const ux = kernelDir[0] / len, uy = kernelDir[1] / len;
            const [x1, y1] = toSVG(-ux * 5, -uy * 5);
            const [x2, y2] = toSVG(ux * 5, uy * 5);
            return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#60a5fa" strokeWidth={2.5} strokeOpacity="0.7" strokeDasharray="6,3" />;
          })()
        ) : null}
        {rank === 2 && (
          <circle cx={ox} cy={oy} r={5} fill="#60a5fa" />
        )}

        {/* Origin */}
        <circle cx={ox} cy={oy} r={4} fill="#ffffff" />

        {/* Labels */}
        {rank === 1 && (
          <>
            {(() => {
              const ilen = Math.sqrt(imageDir[0] ** 2 + imageDir[1] ** 2);
              if (ilen < 0.01) return null;
              const [lx, ly] = toSVG(imageDir[0] / ilen * 2.5, imageDir[1] / ilen * 2.5);
              return <text x={lx + 8} y={ly} fill="#f97316" fontSize="12" fontWeight="bold">im(A)</text>;
            })()}
            {(() => {
              const klen = Math.sqrt(kernelDir[0] ** 2 + kernelDir[1] ** 2);
              if (klen < 0.01) return null;
              const [lx, ly] = toSVG(kernelDir[0] / klen * 2.5, kernelDir[1] / klen * 2.5);
              return <text x={lx + 8} y={ly} fill="#60a5fa" fontSize="12" fontWeight="bold">ker(A)</text>;
            })()}
          </>
        )}
        {rank === 2 && (
          <>
            <text x={W - 60} y={20} fill="#f97316" fontSize="11" fontWeight="bold">im = R²</text>
            <text x={ox + 8} y={oy - 10} fill="#60a5fa" fontSize="11" fontWeight="bold">ker = {"{0}"}</text>
          </>
        )}
        {rank === 0 && (
          <>
            <text x={ox + 8} y={oy - 10} fill="#f97316" fontSize="11" fontWeight="bold">im = {"{0}"}</text>
            <text x={W - 60} y={20} fill="#60a5fa" fontSize="11" fontWeight="bold">ker = R²</text>
          </>
        )}
      </svg>
    </InteractiveCanvas>
  );
}
