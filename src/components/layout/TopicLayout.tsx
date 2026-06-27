import type { ReactNode } from "react";
import Link from "next/link";
import type { TopicMeta } from "@/topics/types";
import { CATEGORIES } from "@/topics/types";
import { getTasksByTopic } from "@/practice/registry";

interface TopicLayoutProps {
  meta: TopicMeta;
  children: ReactNode;
}

const DIFFICULTY_LABEL: Record<string, string> = {
  beginner: "Начальный",
  intermediate: "Средний",
  advanced: "Продвинутый",
};

const DIFFICULTY_COLOR: Record<string, string> = {
  beginner: "text-emerald-400 bg-emerald-950/50 border-emerald-800",
  intermediate: "text-amber-400 bg-amber-950/50 border-amber-800",
  advanced: "text-red-400 bg-red-950/50 border-red-800",
};

export function TopicLayout({ meta, children }: TopicLayoutProps) {
  const category = CATEGORIES[meta.categoryId];
  const practiceCount = getTasksByTopic(meta.id).length;

  return (
    <div className="max-w-screen-xl mx-auto px-4 py-8 flex gap-8">
      {/* Sidebar */}
      <aside className="hidden xl:block w-64 shrink-0">
        <div className="sticky top-20 space-y-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-gray-500 mb-2">Раздел</p>
            <Link
              href={`/topics/${meta.categoryId}`}
              className="text-sm text-blue-400 hover:text-blue-300"
            >
              {category?.icon} {category?.title}
            </Link>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-gray-500 mb-2">Уровень</p>
            <span
              className={`text-xs px-2 py-1 rounded border ${DIFFICULTY_COLOR[meta.difficulty]}`}
            >
              {DIFFICULTY_LABEL[meta.difficulty]}
            </span>
          </div>

          {meta.prerequisites.length > 0 && (
            <div>
              <p className="text-xs uppercase tracking-widest text-gray-500 mb-2">
                Предварительные знания
              </p>
              <ul className="space-y-1">
                {meta.prerequisites.map((p) => (
                  <li key={p} className="text-sm text-gray-400">• {p}</li>
                ))}
              </ul>
            </div>
          )}

          {meta.definitions.length > 0 && (
            <div>
              <p className="text-xs uppercase tracking-widest text-gray-500 mb-2">Определения</p>
              <ul className="space-y-1">
                {meta.definitions.map((d) => (
                  <li key={d} className="text-xs text-gray-500 font-mono">{d}</li>
                ))}
              </ul>
            </div>
          )}

          {meta.theorems.length > 0 && (
            <div>
              <p className="text-xs uppercase tracking-widest text-gray-500 mb-2">Теоремы</p>
              <ul className="space-y-1">
                {meta.theorems.map((t) => (
                  <li key={t} className="text-xs text-gray-500 font-mono">{t}</li>
                ))}
              </ul>
            </div>
          )}

          {meta.tags.length > 0 && (
            <div>
              <p className="text-xs uppercase tracking-widest text-gray-500 mb-2">Теги</p>
              <div className="flex flex-wrap gap-1">
                {meta.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-1.5 py-0.5 rounded bg-gray-800 text-gray-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {practiceCount > 0 && (
            <div className="pt-2">
              <Link
                href={`/practice/${meta.id}`}
                className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg bg-blue-600/20 border border-blue-600/40 text-blue-300 hover:bg-blue-600/30 hover:border-blue-500/60 text-sm font-medium transition-all"
              >
                <span>✎</span>
                <span>Тренировка</span>
                <span className="text-xs text-blue-400/70 ml-auto">{practiceCount}</span>
              </Link>
            </div>
          )}
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href="/topics" className="hover:text-gray-300">Темы</Link>
          <span>/</span>
          <Link href={`/topics/${meta.categoryId}`} className="hover:text-gray-300">
            {category?.title}
          </Link>
          <span>/</span>
          <span className="text-gray-300">{meta.title}</span>
        </nav>

        {/* Title */}
        <h1 className="text-3xl font-bold text-white mb-3">{meta.title}</h1>
        <p className="text-gray-400 text-lg mb-8">{meta.shortDescription}</p>

        {/* Content */}
        <div className="prose-linalg">{children}</div>
      </main>
    </div>
  );
}
