"use client";

import type { ProofTask } from "@/practice/types";
import { MathText } from "./MathText";
import { RevealBlock } from "./RevealBlock";
import { TaskTypeBadge, DifficultyBadge } from "./Badges";
import { UnderstoodButtons } from "./UnderstoodButtons";

interface TaskCardProps {
  task: ProofTask;
  index: number;
  total: number;
  onNext: () => void;
  onPrev: () => void;
}

export function TaskCard({ task, index, total, onNext, onPrev }: TaskCardProps) {
  const progress = (index / total) * 100;

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* Header: badges + progress */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex gap-2 flex-wrap">
            <TaskTypeBadge type={task.type} />
            <DifficultyBadge difficulty={task.difficulty} />
          </div>
          <span className="text-sm text-gray-500">
            {index + 1} / {total}
          </span>
        </div>
        <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Prompt */}
      <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 space-y-4">
        <div className="text-gray-100 text-base leading-relaxed">
          <MathText>{task.prompt}</MathText>
        </div>

        {/* Context block (for proof-completion) */}
        {task.context && (
          <div className="bg-gray-950 border border-gray-700 rounded-lg p-4 font-mono text-sm text-gray-300 whitespace-pre-wrap">
            {task.context}
          </div>
        )}

        {/* Options (for strategy-choice, true-false) */}
        {task.options && (
          <ol className="space-y-2 mt-2">
            {task.options.map((opt, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                <span className="shrink-0 w-5 h-5 rounded bg-gray-800 flex items-center justify-center text-xs text-gray-500 font-mono">
                  {i + 1}
                </span>
                <MathText>{opt}</MathText>
              </li>
            ))}
          </ol>
        )}
      </div>

      {/* Reveal blocks */}
      <div className="space-y-2">
        {task.reveal.hint && (
          <RevealBlock label="Показать подсказку" content={task.reveal.hint} variant="hint" />
        )}
        {task.reveal.proofPlan && (
          <RevealBlock label="Показать план доказательства" content={task.reveal.proofPlan} variant="plan" />
        )}
        <RevealBlock label="Показать полный ответ" content={task.reveal.fullAnswer} variant="answer" />
        {task.reveal.commonMistakes && task.reveal.commonMistakes.length > 0 && (
          <RevealBlock
            label="Типичные ошибки"
            content={task.reveal.commonMistakes.map((m, i) => `${i + 1}. ${m}`).join("\n")}
            variant="mistakes"
          />
        )}
        {task.reveal.examStyle && (
          <RevealBlock label="Экзаменационная формулировка" content={task.reveal.examStyle} variant="exam" />
        )}
      </div>

      {/* Understood verdict */}
      <UnderstoodButtons taskId={task.id} onNext={index < total - 1 ? onNext : undefined} />

      {/* Navigation */}
      <div className="flex justify-between pt-2">
        <button
          onClick={onPrev}
          disabled={index === 0}
          className="px-4 py-2 text-sm text-gray-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          ← Предыдущее
        </button>
        <button
          onClick={onNext}
          disabled={index === total - 1}
          className="px-4 py-2 text-sm text-gray-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          Следующее →
        </button>
      </div>
    </div>
  );
}
