import Link from "next/link";
import { getCategoriesWithTopics } from "@/topics/registry";
import { DIFFICULTY_LABELS, DIFFICULTY_COLORS } from "@/lib/utils";

export default function HomePage() {
  const categories = getCategoriesWithTopics();

  return (
    <main>
      {/* Hero */}
      <section className="max-w-screen-xl mx-auto px-4 pt-20 pb-16 text-center">
        <div className="text-7xl mb-6 font-mono">△</div>
        <h1 className="text-5xl font-bold text-white mb-4">
          Линейная алгебра
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
          Интерактивная образовательная платформа. Каждая тема —
          строгая математика, живые визуализации и несколько точек зрения.
        </p>
        <Link
          href="/topics"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
        >
          Начать изучение →
        </Link>
      </section>

      {/* Feature cards */}
      <section className="max-w-screen-xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            {
              icon: "∿",
              title: "Строгая математика",
              desc: "Точные определения, теоремы, доказательства — на уровне первого курса математики.",
            },
            {
              icon: "◈",
              title: "Интерактивные визуализации",
              desc: "Меняйте параметры в реальном времени и наблюдайте геометрический смысл алгебраических операций.",
            },
            {
              icon: "⊕",
              title: "Несколько точек зрения",
              desc: "Геометрическая, координатная, абстрактная — каждая тема раскрывается с разных сторон.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-gray-800 bg-gray-900/50 p-6"
            >
              <div className="text-3xl mb-3 font-mono">{f.icon}</div>
              <h3 className="font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-gray-400">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Topics preview */}
        <h2 className="text-2xl font-bold text-white mb-6">Разделы</h2>
        <div className="space-y-8">
          {categories.map((cat) => (
            <div key={cat.id}>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl font-mono">{cat.icon}</span>
                <div>
                  <h3 className="text-lg font-semibold text-white">{cat.title}</h3>
                  <p className="text-sm text-gray-500">{cat.description}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {cat.topics.map((t) => (
                  <Link
                    key={t.meta.id}
                    href={`/topics/${t.meta.categoryId}/${t.meta.id}`}
                    className="group rounded-lg border border-gray-800 bg-gray-900 hover:border-gray-600 hover:bg-gray-800/80 p-4 transition-all"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-medium text-gray-200 group-hover:text-white transition-colors">
                        {t.meta.title}
                      </h4>
                      <span
                        className={`shrink-0 text-xs px-1.5 py-0.5 rounded ${DIFFICULTY_COLORS[t.meta.difficulty]}`}
                      >
                        {DIFFICULTY_LABELS[t.meta.difficulty]}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                      {t.meta.shortDescription}
                    </p>
                    <p className="text-xs text-gray-600 mt-2">
                      {t.meta.visualizations.length} визуализ.{" · "}
                      {t.meta.theorems.length} теор.
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
