"use client";

import { useState } from "react";
import { MathText } from "./MathText";

interface RevealBlockProps {
  label: string;
  content: string;
  variant: "hint" | "plan" | "answer" | "mistakes" | "exam";
}

const STYLES = {
  hint:    { border: "border-blue-500/30",   bg: "bg-blue-500/5",   label: "text-blue-300",   icon: "💡" },
  plan:    { border: "border-yellow-500/30", bg: "bg-yellow-500/5", label: "text-yellow-300", icon: "📋" },
  answer:  { border: "border-green-500/30",  bg: "bg-green-500/5",  label: "text-green-300",  icon: "✓" },
  mistakes:{ border: "border-red-500/30",    bg: "bg-red-500/5",    label: "text-red-300",    icon: "⚠" },
  exam:    { border: "border-purple-500/30", bg: "bg-purple-500/5", label: "text-purple-300", icon: "🎓" },
};

export function RevealBlock({ label, content, variant }: RevealBlockProps) {
  const [open, setOpen] = useState(false);
  const s = STYLES[variant];

  return (
    <div className={`border ${s.border} rounded-lg overflow-hidden transition-all`}>
      <button
        onClick={() => setOpen((v) => !v)}
        className={`w-full flex items-center gap-2 px-4 py-3 text-sm font-medium text-left hover:${s.bg} transition-colors`}
      >
        <span className="text-base leading-none">{s.icon}</span>
        <span className={s.label}>{label}</span>
        <span className="ml-auto text-gray-500 text-xs">{open ? "▲" : "▼"}</span>
      </button>
      {open && (
        <div className={`px-4 pb-4 pt-1 text-sm text-gray-200 ${s.bg}`}>
          <MathText>{content}</MathText>
        </div>
      )}
    </div>
  );
}
