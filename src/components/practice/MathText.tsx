"use client";

import { InlineMath, BlockMath } from "react-katex";
import "katex/dist/katex.min.css";

type Segment =
  | { type: "display"; content: string }
  | { type: "inline"; content: string }
  | { type: "text"; content: string };

function parseSegments(raw: string): Segment[] {
  const segments: Segment[] = [];
  let remaining = raw;

  while (remaining.length > 0) {
    const displayIdx = remaining.indexOf("$$");
    const inlineIdx = remaining.indexOf("$");

    if (displayIdx !== -1 && (inlineIdx === -1 || displayIdx <= inlineIdx)) {
      if (displayIdx > 0) {
        segments.push({ type: "text", content: remaining.slice(0, displayIdx) });
      }
      const end = remaining.indexOf("$$", displayIdx + 2);
      if (end === -1) {
        segments.push({ type: "text", content: remaining.slice(displayIdx) });
        break;
      }
      segments.push({ type: "display", content: remaining.slice(displayIdx + 2, end) });
      remaining = remaining.slice(end + 2);
    } else if (inlineIdx !== -1) {
      if (inlineIdx > 0) {
        segments.push({ type: "text", content: remaining.slice(0, inlineIdx) });
      }
      const end = remaining.indexOf("$", inlineIdx + 1);
      if (end === -1) {
        segments.push({ type: "text", content: remaining.slice(inlineIdx) });
        break;
      }
      segments.push({ type: "inline", content: remaining.slice(inlineIdx + 1, end) });
      remaining = remaining.slice(end + 1);
    } else {
      segments.push({ type: "text", content: remaining });
      break;
    }
  }

  return segments;
}

function renderTextLine(line: string): React.ReactNode {
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i} className="text-white font-semibold">{part.slice(2, -2)}</strong>;
    }
    return <span key={i}>{part}</span>;
  });
}

function TextBlock({ content }: { content: string }) {
  const lines = content.split("\n");

  // Single line with no newlines → render purely inline, no wrapping block
  if (lines.length === 1) {
    return <>{renderTextLine(content)}</>;
  }

  return (
    <>
      {lines.map((line, i) => {
        const isListItem = /^\d+\.\s/.test(line);
        const isBullet = line.startsWith("- ") || line.startsWith("• ");
        if (isListItem) {
          return <div key={i} className="flex gap-2 mt-1"><span className="text-gray-500 shrink-0">{line.match(/^\d+/)?.[0]}.</span><span>{renderTextLine(line.replace(/^\d+\.\s/, ""))}</span></div>;
        }
        if (isBullet) {
          return <div key={i} className="flex gap-2 mt-1"><span className="text-gray-500 shrink-0">•</span><span>{renderTextLine(line.slice(2))}</span></div>;
        }
        if (line === "") return <div key={i} className="h-2" />;
        return <div key={i}>{renderTextLine(line)}</div>;
      })}
    </>
  );
}

export function MathText({ children }: { children: string }) {
  const segments = parseSegments(children);
  return (
    <span className="leading-relaxed">
      {segments.map((seg, i) => {
        if (seg.type === "display") {
          return (
            <div key={i} className="my-3 overflow-x-auto">
              <BlockMath math={seg.content} />
            </div>
          );
        }
        if (seg.type === "inline") {
          return <InlineMath key={i} math={seg.content} />;
        }
        return <TextBlock key={i} content={seg.content} />;
      })}
    </span>
  );
}
