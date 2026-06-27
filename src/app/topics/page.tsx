import Link from "next/link";
import { getCategoriesWithTopics } from "@/topics/registry";
import { DIFFICULTY_LABELS, DIFFICULTY_COLORS } from "@/lib/utils";

export const metadata = {
  title: "Все темы — Линейная алгебра",
};

export default function TopicsPage() {
  const categories = getCategoriesWithTopics();

  return (
    <main className="max-w-screen-xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-white mb-2">Все темы</h1>
      <p className="text-gray-400 mb-10">
        {categories.reduce((n, c) => n + c.topics.length, 0)} тем в{" "}
        {categories.length} разделах
      </p>

      <div className="space-y-12">
        {categories.map((cat) => (
          <section key={cat.id}>
            <div className="flex items-center gap-3 mb-5">
              <span className="text-3xl font-mono">{cat.icon}</span>
              <div>
                <Link
                  href={`/topics/${cat.id}`}
                  className="text-xl font-bold text-white hover:text-blue-400 transition-colors"
                >
                  {cat.title}
                </Link>
                <p className="text-sm text-gray-500">{cat.description}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {cat.topics.map((t) => (
                <Link
                  key={t.meta.id}
                  href={`/topics/${t.meta.categoryId}/${t.meta.id}`}
                  className="group rounded-xl border border-gray-800 bg-gray-900 hover:border-gray-600 p-5 transition-all"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-gray-200 group-hover:text-white">
                      {t.meta.title}
                    </h3>
                    <span
                      className={`shrink-0 text-xs px-1.5 py-0.5 rounded ${DIFFICULTY_COLORS[t.meta.difficulty]}`}
                    >
                      {DIFFICULTY_LABELS[t.meta.difficulty]}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mb-3">
                    {t.meta.shortDescription}
                  </p>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {t.meta.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-1.5 py-0.5 rounded bg-gray-800 text-gray-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="text-xs text-gray-600">
                    {t.meta.visualizations.length} визуализ.{" · "}
                    {t.meta.definitions.length} опр.{" · "}
                    {t.meta.theorems.length} теор.
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
