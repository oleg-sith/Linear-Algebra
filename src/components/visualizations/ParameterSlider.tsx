"use client";

import { M } from "@/components/math/Formula";

interface ParameterSliderProps {
  label: string;
  latex?: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  format?: (v: number) => string;
}

export function ParameterSlider({
  label,
  latex,
  value,
  min,
  max,
  step = 0.01,
  onChange,
  format,
}: ParameterSliderProps) {
  const display = format ? format(value) : value.toFixed(2);

  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between items-center text-sm">
        <span className="text-gray-300">
          {latex ? (
            <>
              <M>{latex}</M>
              <span className="text-gray-500 ml-1">({label})</span>
            </>
          ) : (
            label
          )}
        </span>
        <span className="font-mono text-yellow-300 min-w-[4rem] text-right">
          {display}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full accent-blue-400 cursor-pointer"
      />
      <div className="flex justify-between text-xs text-gray-600">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}
