import Link from "next/link";
import type { TopicModule } from "@/topics/types";
import { CATEGORIES } from "@/topics/types";
import { getTaskCountByTopic } from "@/practice/registry";
import { DIFFICULTY_LABELS } from "@/practice/types";
import type { PracticeDifficulty } from "@/practice/types";

const TOPIC_DIFFICULTY_MAP: Record<string, PracticeDifficulty> = {
  "linear-combinations": "medium",
  "rank-kernel-image": "advanced",
  "linear-maps": "medium",
  vectors: "basic",
};

interface TopicSelectorProps {
  topics: TopicModule[];
}

export function TopicSelector({ topics }: TopicSelectorProps) {
  const counts = getTaskCountByTopic();

  return (
    <div className="max-w-screen-xl mx-auto px-4 py-12">
      <div className="max-w-2xl mb-10">
        <h1 className="text-3xl font-bold text-white mb-3">Тренировка доказательств</h1>
        <p className="text-gray-400 leading-relaxed">
          Выберите тему и проверьте, насколько хорошо вы понимаете определения, теоремы и доказательства.
          Каждое задание можно решить самостоятельно, а затем раскрыть подсказку, план или полный ответ.
        </p>
      </div>

      {topics.length === 0 ? (
        <p className="text-gray-500">Заданий пока нет. Скоро появятся.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {topics.map((t) => {
            const count = counts[t.meta.id] ?? 0;
            const category = CATEGORIES[t.meta.categoryId];
            const maxDiff = TOPIC_DIFFICULTY_MAP[t.meta.id] ?? "medium";
            return (
              <Link
                key={t.meta.id}
                href={`/practice/${t.meta.id}`}
                className="group rounded-xl border border-gray-800 bg-gray-900 hover:border-gray-600 hover:bg-gray-800/60 p-5 transition-all flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-gray-200 group-hover:text-white transition-colors leading-snug">
                    {t.meta.title}
                  </h3>
                  <span className="text-lg shrink-0">{category?.icon}</span>
                </div>
                <p className="text-xs text-gray-500 line-clamp-2">{t.meta.shortDescription}</p>
                <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-800">
                  <span className="text-xs text-gray-400">{count} заданий</span>
                  <span className="text-xs text-gray-500">до {DIFFICULTY_LABELS[maxDiff]}</span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
