"use client";

interface MatrixInputProps {
  rows: number;
  cols: number;
  values: number[][];
  onChange: (values: number[][]) => void;
  label?: string;
}

export function MatrixInput({ rows, cols, values, onChange, label }: MatrixInputProps) {
  function handleChange(r: number, c: number, raw: string) {
    const num = parseFloat(raw);
    const next = values.map((row) => [...row]);
    next[r][c] = isNaN(num) ? 0 : num;
    onChange(next);
  }
  return (
    <div className="space-y-1">
      {label && <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">{label}</p>}
      <div className="inline-block border border-gray-600 rounded-lg overflow-hidden">
        {Array.from({ length: rows }).map((_, r) => (
          <div key={r} className="flex">
            {Array.from({ length: cols }).map((_, c) => (
              <input
                key={c}
                type="number"
                value={values[r][c]}
                onChange={(e) => handleChange(r, c, e.target.value)}
                className="w-16 h-10 text-center bg-gray-800 text-white border-r border-b border-gray-600 last:border-r-0 focus:outline-none focus:bg-gray-700 text-sm"
                step="0.5"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
