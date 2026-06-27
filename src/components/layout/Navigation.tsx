import Link from "next/link";

export function Navigation() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-800 bg-gray-950/95 backdrop-blur">
      <div className="max-w-screen-xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-white font-semibold">
          <span className="text-xl font-mono">△</span>
          <span>Линейная алгебра</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/topics" className="text-gray-400 hover:text-white transition-colors">
            Темы
          </Link>
          <Link
            href="/practice"
            className="text-gray-400 hover:text-white transition-colors flex items-center gap-1.5"
          >
            <span className="text-xs">✎</span>
            Тренировка
          </Link>
        </nav>
      </div>
    </header>
  );
}
