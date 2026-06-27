"use client";
import { useState } from "react";
import type { ReactNode } from "react";
import { InlineMath, BlockMath } from "react-katex";
import "katex/dist/katex.min.css";

export function M({ children }: { children: string }) {
  return <InlineMath math={children} />;
}

export function Formula({ math, display = false }: { math: string; display?: boolean }) {
  if (display) return <div className="my-4 overflow-x-auto"><BlockMath math={math} /></div>;
  return <InlineMath math={math} />;
}

function Badge({ label, color }: { label: string; color: string }) {
  return (
    <span
      className="text-xs font-bold tracking-widest px-2 py-0.5 rounded mr-2"
      style={{ backgroundColor: color + "33", color }}
    >
      {label}
    </span>
  );
}

export function Definition({ title, label, children }: { title?: string; label?: string; children: ReactNode }) {
  return (
    <div className="my-6 border-l-4 border-blue-500 bg-blue-950/30 rounded-r-lg p-4">
      <div className="flex items-center mb-2">
        <Badge label="ОПРЕДЕЛЕНИЕ" color="#3b82f6" />
        {label && <span className="text-xs text-gray-400 font-mono mr-2">({label})</span>}
        {title && <span className="text-blue-300 font-semibold">{title}</span>}
      </div>
      <div className="text-gray-200 space-y-2 leading-relaxed">{children}</div>
    </div>
  );
}

export function Theorem({ title, label, children }: { title?: string; label?: string; children: ReactNode }) {
  return (
    <div className="my-6 border-l-4 border-green-500 bg-green-950/30 rounded-r-lg p-4">
      <div className="flex items-center mb-2">
        <Badge label="ТЕОРЕМА" color="#22c55e" />
        {label && <span className="text-xs text-gray-400 font-mono mr-2">({label})</span>}
        {title && <span className="text-green-300 font-semibold">{title}</span>}
      </div>
      <div className="text-gray-200 space-y-2 leading-relaxed">{children}</div>
    </div>
  );
}

export function Proof({ title, children }: { title?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="my-4 bg-purple-950/40 border border-purple-800/40 rounded-lg overflow-hidden">
      <button
        className="w-full flex items-center px-4 py-3 text-left hover:bg-purple-900/20 transition-colors"
        onClick={() => setOpen((v) => !v)}
      >
        <Badge label="ДОКАЗАТЕЛЬСТВО" color="#a855f7" />
        {title && <span className="text-purple-300 text-sm font-semibold">{title}</span>}
        <span className="ml-auto text-purple-400 text-sm">{open ? "▲" : "▶"}</span>
      </button>
      {open && (
        <div className="px-4 pb-4 text-gray-300 space-y-2 leading-relaxed">
          {children}
          <div className="mt-4 text-right text-gray-500 font-serif text-lg select-none">∎</div>
        </div>
      )}
    </div>
  );
}

export function Example({ title, label, children }: { title?: string; label?: string; children: ReactNode }) {
  return (
    <div className="my-6 bg-orange-950/30 border border-orange-800/40 rounded-lg p-4">
      <div className="flex items-center mb-2">
        <Badge label="ПРИМЕР" color="#f97316" />
        {label && <span className="text-xs text-gray-400 font-mono mr-2">({label})</span>}
        {title && <span className="text-orange-300 font-semibold">{title}</span>}
      </div>
      <div className="text-gray-200 space-y-2 leading-relaxed">{children}</div>
    </div>
  );
}

export function Note({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="my-6 border-l-4 border-slate-500 bg-slate-800/40 rounded-r-lg p-4">
      <div className="flex items-center mb-2">
        <Badge label="ЗАМЕЧАНИЕ" color="#94a3b8" />
        {title && <span className="text-slate-300 font-semibold">{title}</span>}
      </div>
      <div className="text-gray-300 space-y-2 leading-relaxed">{children}</div>
    </div>
  );
}

export function Algorithm({ title, steps }: { title?: string; steps: string[] }) {
  return (
    <div className="my-6 bg-teal-950/30 border border-teal-700/40 rounded-lg p-4">
      <div className="flex items-center mb-3">
        <Badge label="АЛГОРИТМ" color="#14b8a6" />
        {title && <span className="text-teal-300 font-semibold">{title}</span>}
      </div>
      <ol className="space-y-2">
        {steps.map((step, i) => (
          <li key={i} className="flex gap-3 text-gray-200">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-700 text-teal-100 text-xs flex items-center justify-center font-bold">
              {i + 1}
            </span>
            <span className="leading-relaxed">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Warning({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="my-6 bg-red-950/30 border-l-4 border-red-500 rounded-r-lg p-4">
      <div className="flex items-center mb-2">
        <Badge label="ВНИМАНИЕ" color="#ef4444" />
        {title && <span className="text-red-300 font-semibold">{title}</span>}
      </div>
      <div className="text-gray-200 space-y-2 leading-relaxed">{children}</div>
    </div>
  );
}

export function Intuition({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="my-6 bg-indigo-950/30 border-l-4 border-indigo-500 rounded-r-lg p-4">
      <div className="flex items-center mb-2">
        <Badge label="ИНТУИЦИЯ" color="#6366f1" />
        {title && <span className="text-indigo-300 font-semibold">{title}</span>}
      </div>
      <div className="text-gray-200 space-y-2 leading-relaxed">{children}</div>
    </div>
  );
}

export function Exercise({ number, children }: { number: number; children: ReactNode }) {
  return (
    <div className="my-4 flex gap-3 text-gray-200">
      <span className="flex-shrink-0 font-bold text-gray-400 min-w-[1.5rem]">{number}.</span>
      <div className="leading-relaxed">{children}</div>
    </div>
  );
}

export function Corollary({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="my-4 border-l-4 border-cyan-500 bg-cyan-950/20 rounded-r-lg p-4">
      <div className="flex items-center mb-2">
        <Badge label="СЛЕДСТВИЕ" color="#06b6d4" />
        {title && <span className="text-cyan-300 font-semibold">{title}</span>}
      </div>
      <div className="text-gray-200 space-y-2 leading-relaxed">{children}</div>
    </div>
  );
}

export function Var({ children }: { children: ReactNode }) {
  return <span className="font-mono italic text-yellow-300">{children}</span>;
}
