import type { ProofTask } from "../types";

export const rankKernelImageTasks: ProofTask[] = [
  // ── ОПРЕДЕЛЕНИЯ ────────────────────────────────────────────────────────────
  {
    id: "rki-def-kernel",
    topicId: "rank-kernel-image",
    type: "definition-recall",
    difficulty: "basic",
    prompt: "Дайте определение ядра линейного отображения $f: V \\to W$.",
    reveal: {
      hint: "Ядро — это прообраз нулевого вектора. Запишите его как подмножество $V$.",
      fullAnswer:
        "$$\\ker f = \\{\\, v \\in V \\mid f(v) = 0 \\,\\}$$\n\nЯдро — это подпространство $V$ (это нужно доказывать отдельно!).",
      commonMistakes: [
        "Путать ядро с образом: ядро $\\subseteq V$, образ $\\subseteq W$.",
        "Писать «ядро — это нулевой вектор» — ядро **всегда** содержит $0$, но может быть больше.",
        "Забывать доказывать, что ядро — подпространство, а не просто подмножество.",
      ],
      examStyle: "$\\ker f = f^{-1}(\\{0\\}) \\subseteq V$.",
    },
    tags: ["ядро", "определение"],
  },

  {
    id: "rki-def-image",
    topicId: "rank-kernel-image",
    type: "definition-recall",
    difficulty: "basic",
    prompt: "Дайте определение образа линейного отображения $f: V \\to W$.",
    reveal: {
      hint: "Образ — это множество всех значений $f$.",
      fullAnswer:
        "$$\\operatorname{Im} f = f(V) = \\{\\, f(v) \\mid v \\in V \\,\\}$$\n\nОбраз — это подпространство $W$.",
      commonMistakes: [
        "Путать образ с ядром (направление: образ $\\subseteq W$).",
        "Думать, что образ — это само пространство $W$ — отображение может быть не сюръективным.",
      ],
      examStyle: "$\\operatorname{Im} f = \\{f(v) \\mid v \\in V\\} \\subseteq W$.",
    },
    tags: ["образ", "определение"],
  },

  // ── ДОКАЗАТЕЛЬСТВО: ядро — подпространство ────────────────────────────────
  {
    id: "rki-proof-kernel-subspace",
    topicId: "rank-kernel-image",
    type: "theorem-proof",
    difficulty: "medium",
    prompt:
      "Докажите, что ядро линейного отображения $f: V \\to W$ является подпространством $V$.",
    reveal: {
      hint: "Нужно проверить три условия подпространства: нулевой вектор, замкнутость при сложении, при умножении на скаляр.",
      proofPlan:
        "1. Показать $0 \\in \\ker f$.\n2. Если $u, v \\in \\ker f$, то $u + v \\in \\ker f$.\n3. Если $v \\in \\ker f$ и $\\lambda \\in \\mathbb{R}$, то $\\lambda v \\in \\ker f$.",
      fullAnswer:
        "**Доказательство.** Обозначим $K = \\ker f$.\n\n**1.** $f(0) = 0$ по линейности ($f(0) = f(0 \\cdot 0) = 0 \\cdot f(0) = 0$), значит $0 \\in K$.\n\n**2.** Пусть $u, v \\in K$, т.е. $f(u) = 0$ и $f(v) = 0$. Тогда:\n$$f(u + v) = f(u) + f(v) = 0 + 0 = 0,$$\nзначит $u + v \\in K$.\n\n**3.** Пусть $v \\in K$ и $\\lambda \\in \\mathbb{R}$. Тогда:\n$$f(\\lambda v) = \\lambda f(v) = \\lambda \\cdot 0 = 0,$$\nзначит $\\lambda v \\in K$.\n\nСледовательно, $\\ker f$ — подпространство $V$. $\\square$",
      commonMistakes: [
        "Забыть проверить наличие нулевого вектора (пункт 1).",
        "Не использовать линейность $f$ явно — это ключевое место доказательства.",
      ],
      examStyle:
        "$f(0)=0$; $f(u+v)=f(u)+f(v)=0$; $f(\\lambda v)=\\lambda f(v)=0$. Все три условия выполнены.",
    },
    tags: ["ядро", "подпространство", "доказательство"],
  },

  // ── ТЕОРЕМА О РАНГЕ ───────────────────────────────────────────────────────
  {
    id: "rki-theorem-rank",
    topicId: "rank-kernel-image",
    type: "theorem-proof",
    difficulty: "advanced",
    prompt:
      "Сформулируйте и докажите **теорему о ранге** (теорему о размерности): для линейного отображения $f: V \\to W$ конечномерного пространства $V$\n$$\\dim V = \\dim \\ker f + \\dim \\operatorname{Im} f.$$",
    reveal: {
      hint: "Выберите базис ядра, дополните до базиса $V$. Покажите, что образы дополнительных векторов образуют базис $\\operatorname{Im} f$.",
      proofPlan:
        "1. Пусть $\\dim \\ker f = k$, базис ядра $(e_1,\\ldots,e_k)$.\n2. Дополним до базиса $V$: $(e_1,\\ldots,e_k, e_{k+1},\\ldots,e_n)$.\n3. Утверждение: $(f(e_{k+1}),\\ldots,f(e_n))$ — базис $\\operatorname{Im} f$.\n4. Доказать, что они порождают $\\operatorname{Im} f$.\n5. Доказать их линейную независимость.",
      fullAnswer:
        "**Доказательство.** Пусть $\\dim V = n$, $\\dim \\ker f = k$. Выберем базис ядра $(e_1,\\ldots,e_k)$ и дополним до базиса $V$: $(e_1,\\ldots,e_k,e_{k+1},\\ldots,e_n)$.\n\n**Шаг 1: порождённость.** Любой $w \\in \\operatorname{Im} f$ имеет вид $w = f(v)$ для некоторого $v = \\sum_{i=1}^n \\lambda_i e_i$. Тогда:\n$$w = f(v) = \\sum_{i=1}^k \\lambda_i \\underbrace{f(e_i)}_{=0} + \\sum_{i=k+1}^n \\lambda_i f(e_i) = \\sum_{i=k+1}^n \\lambda_i f(e_i).$$\nЗначит, $(f(e_{k+1}),\\ldots,f(e_n))$ порождает $\\operatorname{Im} f$.\n\n**Шаг 2: линейная независимость.** Пусть $\\sum_{i=k+1}^n \\mu_i f(e_i) = 0$. По линейности $f\\!\\left(\\sum_{i=k+1}^n \\mu_i e_i\\right) = 0$, значит $\\sum_{i=k+1}^n \\mu_i e_i \\in \\ker f$. Но $\\ker f = \\operatorname{span}(e_1,\\ldots,e_k)$, поэтому:\n$$\\sum_{i=k+1}^n \\mu_i e_i = \\sum_{i=1}^k \\alpha_i e_i \\implies \\sum_{i=1}^k (-\\alpha_i) e_i + \\sum_{i=k+1}^n \\mu_i e_i = 0.$$\nТак как $(e_1,\\ldots,e_n)$ — базис, все коэффициенты нули: $\\mu_i = 0$.\n\nСледовательно, $\\dim \\operatorname{Im} f = n - k$, то есть $\\dim V = \\dim \\ker f + \\dim \\operatorname{Im} f$. $\\square$",
      commonMistakes: [
        "Пропускать доказательство порождённости или независимости — нужны оба шага.",
        "Не обосновывать, что $f(e_i) = 0$ для $i \\leq k$ — это следует из $e_i \\in \\ker f$.",
        "Забыть, что дополнение базиса ядра до базиса $V$ возможно в конечномерном пространстве.",
      ],
      examStyle:
        "Базис ядра → дополнить до базиса → образы дополнительных векторов = базис образа → подсчёт размерностей.",
    },
    tags: ["теорема о ранге", "размерность", "ядро", "образ"],
  },

  // ── ЗАПОЛНИТЬ ПРОПУСК ──────────────────────────────────────────────────────
  {
    id: "rki-completion-injective",
    topicId: "rank-kernel-image",
    type: "proof-completion",
    difficulty: "medium",
    prompt:
      "Закончите доказательство. Что написать вместо **[?]**?\n\n**Утверждение:** $f: V \\to W$ инъективно тогда и только тогда, когда $\\ker f = \\{0\\}$.\n\n**Доказательство ($\\Rightarrow$).** Пусть $f$ инъективно. Если $v \\in \\ker f$, то $f(v) = 0 = f(0)$, а по инъективности $v = 0$. Значит $\\ker f = \\{0\\}$.\n\n**Доказательство ($\\Leftarrow$).** Пусть $\\ker f = \\{0\\}$. Покажем инъективность. Пусть $f(u) = f(v)$. Тогда **[?]**",
    reveal: {
      hint: "Используйте линейность: $f(u) - f(v) = f(u - v)$. Что это даёт в сочетании с $\\ker f = \\{0\\}$?",
      fullAnswer:
        "Пусть $f(u) = f(v)$. По линейности:\n$$f(u - v) = f(u) - f(v) = 0,$$\nзначит $u - v \\in \\ker f = \\{0\\}$, то есть $u - v = 0$, то есть $u = v$. Отображение инъективно. $\\square$",
      commonMistakes: [
        "Не применять линейность — ключевой шаг именно в том, что $f(u-v) = f(u)-f(v)$.",
      ],
    },
    tags: ["инъективность", "ядро"],
  },

  // ── МИНИ-ЗАДАЧА ───────────────────────────────────────────────────────────
  {
    id: "rki-short-surjective",
    topicId: "rank-kernel-image",
    type: "short-proof",
    difficulty: "exam",
    prompt:
      "Пусть $f: V \\to W$ — линейное отображение, $\\dim V = \\dim W = n < \\infty$. Докажите, что следующие условия эквивалентны:\n(i) $f$ инъективно;\n(ii) $f$ сюръективно;\n(iii) $f$ биективно.",
    reveal: {
      hint: "Используйте теорему о ранге. Что происходит с $\\dim \\ker f$ и $\\dim \\operatorname{Im} f$ при $\\dim V = \\dim W$?",
      proofPlan:
        "1. По теореме о ранге: $\\dim \\ker f + \\dim \\operatorname{Im} f = n$.\n2. $f$ инъективно $\\Leftrightarrow$ $\\ker f = \\{0\\}$ $\\Leftrightarrow$ $\\dim \\ker f = 0$.\n3. Из п.2: $\\dim \\operatorname{Im} f = n = \\dim W$.\n4. $\\dim \\operatorname{Im} f = \\dim W$ и $\\operatorname{Im} f \\subseteq W$ $\\Rightarrow$ $\\operatorname{Im} f = W$ $\\Rightarrow$ сюръективность.",
      fullAnswer:
        "**Доказательство.** По теореме о ранге:\n$$\\dim \\ker f + \\dim \\operatorname{Im} f = n.$$\n\n**(i) $\\Rightarrow$ (ii).** $f$ инъективно $\\Rightarrow$ $\\ker f = \\{0\\}$ $\\Rightarrow$ $\\dim \\ker f = 0$ $\\Rightarrow$ $\\dim \\operatorname{Im} f = n$. Поскольку $\\operatorname{Im} f \\subseteq W$ и $\\dim \\operatorname{Im} f = \\dim W = n$, получаем $\\operatorname{Im} f = W$, то есть $f$ сюръективно.\n\n**(ii) $\\Rightarrow$ (i).** $f$ сюръективно $\\Rightarrow$ $\\operatorname{Im} f = W$ $\\Rightarrow$ $\\dim \\operatorname{Im} f = n$ $\\Rightarrow$ $\\dim \\ker f = 0$ $\\Rightarrow$ $\\ker f = \\{0\\}$ $\\Rightarrow$ $f$ инъективно.\n\n**(i) + (ii) $\\Rightarrow$ (iii).** Очевидно.\n**(iii) $\\Rightarrow$ (i), (ii).** Очевидно. $\\square$",
      commonMistakes: [
        "Не использовать теорему о ранге — без неё доказательство невозможно.",
        "Не обосновать $\\operatorname{Im} f = W$ из $\\dim \\operatorname{Im} f = \\dim W$ — нужно знать, что подпространство размерности $n$ в $n$-мерном пространстве совпадает со всем пространством.",
      ],
      examStyle:
        "Теорема о ранге: инъективность $\\Leftrightarrow$ $\\dim \\ker = 0$ $\\Leftrightarrow$ $\\dim \\operatorname{Im} = n$ $\\Leftrightarrow$ сюръективность.",
    },
    tags: ["инъективность", "сюръективность", "биективность", "теорема о ранге"],
  },
];
