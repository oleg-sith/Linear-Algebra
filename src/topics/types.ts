import type { ComponentType } from "react";

export type Difficulty = "beginner" | "intermediate" | "advanced";

export type CategoryId =
  | "foundations"
  | "matrices"
  | "linear-maps"
  | "determinants"
  | "eigentheory"
  | "inner-products"
  | "algebra";

export interface VisualizationMeta {
  id: string;
  title: string;
  description: string;
}

export interface TopicMeta {
  id: string;
  categoryId: CategoryId;
  title: string;
  shortDescription: string;
  difficulty: Difficulty;
  prerequisites: string[];
  relatedTopics: string[];
  tags: string[];
  visualizations: VisualizationMeta[];
  definitions: string[];
  theorems: string[];
  proofs: string[];
  algorithms: string[];
  exercises: string[];
  typicalMistakes: string[];
}

export interface TopicModule {
  meta: TopicMeta;
  Content: ComponentType;
}

export interface Category {
  id: CategoryId;
  title: string;
  description: string;
  icon: string;
  order: number;
}

export const CATEGORIES: Record<CategoryId, Category> = {
  foundations: {
    id: "foundations",
    title: "Основы",
    description: "Векторы, линейные комбинации, span, независимость, базис",
    icon: "⟨v⟩",
    order: 1,
  },
  matrices: {
    id: "matrices",
    title: "Матрицы",
    description: "Операции с матрицами, системы уравнений, метод Гаусса, ранг",
    icon: "[A]",
    order: 2,
  },
  "linear-maps": {
    id: "linear-maps",
    title: "Линейные отображения",
    description: "Определение, матрица отображения, ядро и образ",
    icon: "f(v)",
    order: 3,
  },
  determinants: {
    id: "determinants",
    title: "Определители",
    description: "Вычисление, геометрический смысл, свойства",
    icon: "det",
    order: 4,
  },
  eigentheory: {
    id: "eigentheory",
    title: "Собственные значения",
    description: "Собственные векторы, диагонализация",
    icon: "λv",
    order: 5,
  },
  "inner-products": {
    id: "inner-products",
    title: "Скалярное произведение",
    description: "Ортогональность, проекции, Грам–Шмидт",
    icon: "⟨u,v⟩",
    order: 6,
  },
  algebra: {
    id: "algebra",
    title: "Алгебраические структуры",
    description: "Группы, подгруппы, гомоморфизмы, фактор-группы",
    icon: "⊛",
    order: 7,
  },
};
