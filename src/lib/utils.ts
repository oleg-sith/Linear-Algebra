import type { Difficulty } from "@/topics/types";

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  beginner: "Начальный",
  intermediate: "Средний",
  advanced: "Продвинутый",
};

export const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  beginner: "text-emerald-400 bg-emerald-950/50",
  intermediate: "text-amber-400 bg-amber-950/50",
  advanced: "text-red-400 bg-red-950/50",
};
