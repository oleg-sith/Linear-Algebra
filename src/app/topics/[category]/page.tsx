import Link from "next/link";
import { notFound } from "next/navigation";
import { getTopicsByCategory, getCategoriesWithTopics } from "@/topics/registry";
import { CATEGORIES, type CategoryId } from "@/topics/types";
import { DIFFICULTY_LABELS, DIFFICULTY_COLORS } from "@/lib/utils";

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return getCategoriesWithTopics().map((c) => ({ category: c.id }));
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const cat = CATEGORIES[category as CategoryId];
  if (!cat) notFound();

  const topics = getTopicsByCategory(category as CategoryId);

  return (
    <main className="max-w-screen-xl mx-auto px-4 py-10">
      <nav className="text-sm text-gray-500 mb-6 flex gap-2">
        <Link href="/topics" className="hover:text-gray-300">Темы</Link>
        <span>/</span>
        <span className="text-gray-300">{cat.title}</span>
      </nav>

      <div className="flex items-center gap-3 mb-2">
        <span className="text-4xl font-mono">{cat.icon}</span>
        <h1 className="text-3xl font-bold text-white">{cat.title}</h1>
      </div>
      <p className="text-gray-400 mb-10">{cat.description}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {topics.map((t) => (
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
            <p className="text-sm text-gray-500 mb-3">{t.meta.shortDescription}</p>
            <div className="text-xs text-gray-600">
              {t.meta.visualizations.length} визуализ. · {t.meta.theorems.length} теор.
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
