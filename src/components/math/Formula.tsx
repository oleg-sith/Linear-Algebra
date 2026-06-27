"use client";

import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";

interface FormulaProps {
  math?: string;
  children?: string;
  display?: boolean;
  className?: string;
}

export function Formula({ math, children, display = false, className }: FormulaProps) {
  const src = math ?? children ?? "";
  if (display) {
    return (
      <div className={`my-4 overflow-x-auto ${className ?? ""}`}>
        <BlockMath math={src} />
      </div>
    );
  }
  return <InlineMath math={src} />;
}

// Inline math: always pass latex as a string expression: <M>{"\\frac{1}{2}"}</M>
export function M({ children }: { children: string }) {
  return <InlineMath math={children} />;
}
