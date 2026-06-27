"use client";

import type { ReactNode } from "react";

interface InteractiveCanvasProps {
  title: string;
  description?: string;
  controls?: ReactNode;
  children: ReactNode;
  info?: ReactNode;
  height?: number;
}

export function InteractiveCanvas({
  title,
  description,
  controls,
  children,
  info,
  height = 360,
}: InteractiveCanvasProps) {
  return (
    <div className="my-8 rounded-xl border border-gray-700 bg-gray-950 overflow-hidden">
      {/* Header */}
      <div className="border-b border-gray-800 px-5 py-3">
        <h3 className="text-sm font-semibold text-gray-200">{title}</h3>
        {description && (
          <p className="text-xs text-gray-500 mt-0.5">{description}</p>
        )}
      </div>

      {/* Body: canvas + controls side-by-side on wide screens */}
      <div className="flex flex-col lg:flex-row">
        {/* SVG / canvas area */}
        <div className="flex-1 flex items-center justify-center bg-gray-900 p-2" style={{ minHeight: height }}>
          {children}
        </div>

        {/* Controls */}
        {controls && (
          <div className="lg:w-64 border-t lg:border-t-0 lg:border-l border-gray-800 p-4 space-y-4">
            {controls}
          </div>
        )}
      </div>

      {/* Info bar */}
      {info && (
        <div className="border-t border-gray-800 px-5 py-3 bg-gray-900/60 text-xs text-gray-400 font-mono space-y-1">
          {info}
        </div>
      )}
    </div>
  );
}
