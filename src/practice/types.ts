export type TaskType =
  | "definition-recall"
  | "theorem-proof"
  | "proof-completion"
  | "proof-debugging"
  | "strategy-choice"
  | "short-proof"
  | "true-false";

export type PracticeDifficulty = "basic" | "medium" | "advanced" | "exam";

export interface RevealContent {
  hint?: string;
  proofPlan?: string;
  fullAnswer: string;
  commonMistakes?: string[];
  examStyle?: string;
}

export interface ProofTask {
  id: string;
  topicId: string;
  type: TaskType;
  difficulty: PracticeDifficulty;
  prompt: string;
  context?: string;
  options?: string[];
  correctOption?: number;
  reveal: RevealContent;
  tags?: string[];
}

export interface TaskProgress {
  taskId: string;
  understood: boolean | null;
  revealedBlocks: string[];
  lastSeen: number;
}

export const TASK_TYPE_LABELS: Record<TaskType, string> = {
  "definition-recall": "Определение",
  "theorem-proof": "Доказательство",
  "proof-completion": "Заполнить пропуск",
  "proof-debugging": "Найти ошибку",
  "strategy-choice": "Стратегия",
  "short-proof": "Мини-задача",
  "true-false": "Верно/Неверно",
};

export const TASK_TYPE_COLORS: Record<TaskType, string> = {
  "definition-recall": "text-blue-400 bg-blue-950/50 border-blue-800",
  "theorem-proof": "text-green-400 bg-green-950/50 border-green-800",
  "proof-completion": "text-yellow-400 bg-yellow-950/50 border-yellow-800",
  "proof-debugging": "text-red-400 bg-red-950/50 border-red-800",
  "strategy-choice": "text-cyan-400 bg-cyan-950/50 border-cyan-800",
  "short-proof": "text-purple-400 bg-purple-950/50 border-purple-800",
  "true-false": "text-orange-400 bg-orange-950/50 border-orange-800",
};

export const DIFFICULTY_LABELS: Record<PracticeDifficulty, string> = {
  basic: "Базовый",
  medium: "Средний",
  advanced: "Продвинутый",
  exam: "Экзамен",
};

export const DIFFICULTY_COLORS: Record<PracticeDifficulty, string> = {
  basic: "text-emerald-400 bg-emerald-950/50 border-emerald-800",
  medium: "text-amber-400 bg-amber-950/50 border-amber-800",
  advanced: "text-orange-400 bg-orange-950/50 border-orange-800",
  exam: "text-red-400 bg-red-950/50 border-red-800",
};
