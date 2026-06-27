import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/layout/Navigation";

export const metadata: Metadata = {
  title: "Линейная алгебра — Интерактивная платформа",
  description:
    "Строгая математика, интерактивные визуализации и несколько точек зрения на каждую тему линейной алгебры.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className="min-h-screen bg-gray-950 text-gray-100 antialiased">
        <Navigation />
        {children}
      </body>
    </html>
  );
}
