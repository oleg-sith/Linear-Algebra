"use client";

import { useState } from "react";
import Link from "next/link";
import type { ProofTask } from "@/practice/types";
import { TaskCard } from "./TaskCard";

interface PracticeSessionProps {
  tasks: ProofTask[];
  topicTitle: string;
  topicId: string;
  categoryId: string;
}

export function PracticeSession({ tasks, topicTitle, topicId, categoryId }: PracticeSessionProps) {
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);

  if (tasks.length === 0) {
    return (
      <div className="text-center py-24 text-gray-500">
        <p className="text-4xl mb-4">📭</p>
        <p className="text-lg">Заданий для этой темы пока нет.</p>
        <Link href="/practice" className="mt-4 inline-block text-blue-400 hover:text-blue-300 text-sm">
          ← К выбору тем
        </Link>
      </div>
    );
  }

  if (done) {
    return (
      <div className="max-w-md mx-auto text-center py-24 space-y-6">
        <div className="text-5xl">🎉</div>
        <h2 className="text-2xl font-bold text-white">Все задания пройдены!</h2>
        <p className="text-gray-400">Тема: {topicTitle}</p>
        <div className="flex flex-col gap-3">
          <button
            onClick={() => { setIndex(0); setDone(false); }}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors"
          >
            Пройти ещё раз
          </button>
          <Link
            href="/practice"
            className="px-6 py-3 border border-gray-700 hover:border-gray-500 text-gray-300 rounded-lg font-medium transition-colors"
          >
            ← К выбору тем
          </Link>
          <Link
            href={`/topics/${categoryId}/${topicId}`}
            className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
          >
            Вернуться к теории
          </Link>
        </div>
      </div>
    );
  }

  const task = tasks[index];

  function goNext() {
    if (index < tasks.length - 1) {
      setIndex(index + 1);
    } else {
      setDone(true);
    }
  }

  function goPrev() {
    if (index > 0) setIndex(index - 1);
  }

  return (
    <div className="max-w-screen-md mx-auto px-4 py-8">
      {/* Back link */}
      <div className="mb-6">
        <Link href="/practice" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
          ← Все темы
        </Link>
      </div>

      <h1 className="text-2xl font-bold text-white mb-8">{topicTitle}</h1>

      <TaskCard
        key={task.id}
        task={task}
        index={index}
        total={tasks.length}
        onNext={goNext}
        onPrev={goPrev}
      />
    </div>
  );
}
