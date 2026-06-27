# Linear Algebra Learning Platform — Guidelines

## Project Philosophy
Not just a textbook — an interactive platform where each concept is explained:
- Intuitively and visually
- Rigorously mathematically
- Through computations and algorithms
- Through geometric interpretation
- Through matrices, coordinates, and linear maps
- From multiple perspectives

## Tech Stack
- Next.js 15 (App Router, SSG)
- TypeScript (strict mode)
- Tailwind CSS
- KaTeX via react-katex
- SVG for 2D visualizations (no heavy 3D deps)
- Node: /Users/vasilymogilin/.nvm/versions/node/v24.15.0/bin/node

## How to Add a New Topic (3 files + 1 line)

1. Create `src/topics/<category>/<topic>/meta.ts` — export TopicMeta
2. Create `src/topics/<category>/<topic>/content.tsx` — export default React component
3. Create `src/topics/<category>/<topic>/index.ts` — re-export both
4. Add `import * as myModule from "./<category>/<topic>"` and push to TOPIC_MODULES in `src/topics/registry.ts`

That's it — navigation, routing, and breadcrumbs are auto-generated.

## Categories

| id | Title | Description |
|----|-------|-------------|
| foundations | Основы | Векторы, линейные комбинации, span, независимость, базис |
| matrices | Матрицы | Операции, системы уравнений, метод Гаусса, ранг |
| linear-maps | Линейные отображения | Определение, матрица отображения, ядро, образ |
| determinants | Определители | Вычисление, геометрический смысл, свойства |
| eigentheory | Собственные значения | Собственные векторы, диагонализация |
| inner-products | Скалярное произведение | Ортогональность, проекции, Грам-Шмидт |

## Topic Template

Each topic MUST have (in order):
1. Motivation — why this concept matters
2. Intuition — geometric/conceptual idea
3. Formal definition — precise mathematical statement
4. Geometric interpretation — visual meaning
5. Key theorems — with proofs
6. Algorithms — step-by-step computation
7. Examples — worked examples
8. Interactive visualization(s)
9. Typical mistakes
10. Exercises
11. Connections to other topics

Not every section is mandatory, but preserve the order.

## Components to Use

```tsx
import { Definition, Theorem, Proof, Example, Note, Algorithm,
         Warning, Intuition, Exercise, M } from "@/components/math/MathBlock";
import { Formula } from "@/components/math/Formula";
import { InteractiveCanvas } from "@/components/visualizations/InteractiveCanvas";
import { ParameterSlider } from "@/components/visualizations/ParameterSlider";
```

### MathBlock components:
- `<Definition title="...">` — blue left border, ОПРЕДЕЛЕНИЕ badge
- `<Theorem title="...">` — green left border, ТЕОРЕМА badge
- `<Proof>` — purple, collapsible, ДОКАЗАТЕЛЬСТВО badge
- `<Example title="...">` — orange, ПРИМЕР badge
- `<Note title="...">` — slate, ЗАМЕЧАНИЕ badge
- `<Algorithm title="..." steps={[...]}>`  — teal, АЛГОРИТМ badge, numbered steps
- `<Warning title="...">` — red/amber, ВНИМАНИЕ badge
- `<Intuition title="...">` — indigo, ИНТУИЦИЯ badge
- `<Exercise number={1}>` — exercise block with number

### Math formula rules:
```tsx
// CORRECT — always string expression:
<M>{"\\vec{v} = (v_1, v_2)"}</M>
<M>{"\\mathbb{R}^n"}</M>

// WRONG — never raw JSX text with backslash:
<M>\vec{v}</M>  // BUILD ERROR

// Block formula:
<Formula display math={"\\vec{u} + \\vec{v} = \\vec{v} + \\vec{u}"} />
```

## TopicMeta shape

```typescript
interface TopicMeta {
  id: string;
  categoryId: CategoryId;
  title: string;
  shortDescription: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  prerequisites: string[];
  relatedTopics: string[];
  tags: string[];
  visualizations: { id: string; title: string; description: string }[];
  definitions: string[];
  theorems: string[];
  proofs: string[];
  algorithms: string[];
  exercises: string[];
  typicalMistakes: string[];
}
```

## Visualization Rules

- All viz components: `"use client"` directive at top
- Use SVG for 2D, pure math for projection if 3D needed
- Always use `InteractiveCanvas` as wrapper
- Controls go in `ParameterSlider` or custom panels
- Interactive matrix inputs: `MatrixInput` component
- No external viz libs (Three.js, D3) — SVG only for consistency
- Viz must update reactively with useState/useCallback

## TypeScript Rules

- Strict mode enabled
- Path alias: `@/` → `src/`
- All components typed, no `any`
- `react-katex` types in `src/types/react-katex.d.ts`

## Critical LaTeX Rules

ALWAYS pass LaTeX as string expressions in JSX:
```tsx
<M>{"\\frac{a}{b}"}</M>    // correct
<M>\frac{a}{b}</M>          // BUILD ERROR
```

The `M` component only accepts a single string child, never an array.

## How to Add Practice Tasks for a New Topic

When creating a new topic, also create a practice task file:

1. Create `src/practice/tasks/<topicId>.ts` — export array of `ProofTask`
2. Import it in `src/practice/registry.ts` and spread into `ALL_TASKS`

**Minimum required tasks per topic:**

| Type | Difficulty | Required |
|------|-----------|----------|
| `definition-recall` | basic | ✓ |
| `theorem-proof` | medium | ✓ |
| `short-proof` | medium | ✓ |
| `proof-completion` | medium | later |
| `proof-debugging` | advanced | later |
| `strategy-choice` | basic | later |

**ProofTask shape:**

```typescript
import type { ProofTask } from "@/practice/types";

export const myTopicTasks: ProofTask[] = [
  {
    id: "topic-def-01",           // unique, kebab-case
    topicId: "my-topic",          // must match TopicMeta.id
    type: "definition-recall",    // see TaskType union
    difficulty: "basic",          // basic | medium | advanced | exam
    prompt: "Дайте определение $f: V \\to W$...",  // LaTeX via $...$
    // for proof-completion only:
    context: "...partial proof text...",
    // for strategy-choice and true-false only:
    options: ["Вариант 1", "Вариант 2"],
    correctOption: 0,
    reveal: {
      hint: "...",                // optional — направление мысли
      proofPlan: "...",           // optional — numbered steps
      fullAnswer: "...",          // required
      commonMistakes: ["..."],    // optional
      examStyle: "...",           // optional — short exam formulation
    },
    tags: ["..."],                // optional
  },
];
```

**TaskType values:** `definition-recall` · `theorem-proof` · `proof-completion` · `proof-debugging` · `strategy-choice` · `short-proof` · `true-false`

**LaTeX in task content:** use `$...$` for inline and `$$...$$` for display math directly in strings — `MathText` component handles rendering. Bold: `**text**`.

**Practice routes:** `/practice` (topic list) · `/practice/[topicId]` (session)

**Progress:** stored in `localStorage` as `practice:{taskId}` — no backend needed.

## Running the dev server

```bash
/Users/vasilymogilin/.nvm/versions/node/v24.15.0/bin/node \
  node_modules/.bin/next dev --port 3001
```

Type check:
```bash
/Users/vasilymogilin/.nvm/versions/node/v24.15.0/bin/node \
  node_modules/.bin/tsc --noEmit
```
