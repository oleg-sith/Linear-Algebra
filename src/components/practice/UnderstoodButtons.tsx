"use client";

import { useState, useEffect } from "react";
import type { TaskProgress } from "@/practice/types";

function loadProgress(taskId: string): TaskProgress | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(`practice:${taskId}`);
    return raw ? (JSON.parse(raw) as TaskProgress) : null;
  } catch {
    return null;
  }
}

function saveProgress(progress: TaskProgress) {
  if (typeof window === "undefined") return;
  localStorage.setItem(`practice:${progress.taskId}`, JSON.stringify(progress));
}

interface UnderstoodButtonsProps {
  taskId: string;
  onNext?: () => void;
}

export function UnderstoodButtons({ taskId, onNext }: UnderstoodButtonsProps) {
  const [understood, setUnderstood] = useState<boolean | null>(null);

  useEffect(() => {
    const saved = loadProgress(taskId);
    setUnderstood(saved?.understood ?? null);
  }, [taskId]);

  function mark(value: boolean) {
    const progress: TaskProgress = {
      taskId,
      understood: value,
      revealedBlocks: [],
      lastSeen: Date.now(),
    };
    saveProgress(progress);
    setUnderstood(value);
    if (value && onNext) {
      setTimeout(onNext, 400);
    }
  }

  return (
    <div className="border-t border-gray-800 pt-4 mt-2">
      <p className="text-xs text-gray-500 mb-3 text-center">Вы разобрались с этим заданием?</p>
      <div className="flex gap-3 justify-center">
        <button
          onClick={() => mark(true)}
          className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
            understood === true
              ? "bg-green-700 text-green-100 border border-green-500"
              : "bg-green-950/40 text-green-400 border border-green-800 hover:bg-green-900/40"
          }`}
        >
          ✓ Да, понял
        </button>
        <button
          onClick={() => mark(false)}
          className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
            understood === false
              ? "bg-red-800 text-red-100 border border-red-500"
              : "bg-red-950/40 text-red-400 border border-red-900 hover:bg-red-900/30"
          }`}
        >
          ✗ Нет, повторить
        </button>
      </div>
      {understood === true && (
        <p className="text-center text-xs text-green-500 mt-2">Отмечено как понятое</p>
      )}
      {understood === false && (
        <p className="text-center text-xs text-red-400 mt-2">Вернитесь к теории и попробуйте ещё раз</p>
      )}
    </div>
  );
}
