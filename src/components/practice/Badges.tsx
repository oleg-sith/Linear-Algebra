import type { TaskType, PracticeDifficulty } from "@/practice/types";
import {
  TASK_TYPE_LABELS,
  TASK_TYPE_COLORS,
  DIFFICULTY_LABELS,
  DIFFICULTY_COLORS,
} from "@/practice/types";

export function TaskTypeBadge({ type }: { type: TaskType }) {
  return (
    <span className={`text-xs px-2 py-0.5 rounded border ${TASK_TYPE_COLORS[type]}`}>
      {TASK_TYPE_LABELS[type]}
    </span>
  );
}

export function DifficultyBadge({ difficulty }: { difficulty: PracticeDifficulty }) {
  return (
    <span className={`text-xs px-2 py-0.5 rounded border ${DIFFICULTY_COLORS[difficulty]}`}>
      {DIFFICULTY_LABELS[difficulty]}
    </span>
  );
}
