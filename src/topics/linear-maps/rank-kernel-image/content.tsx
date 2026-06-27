import {
  Definition,
  Theorem,
  Proof,
  Example,
  Note,
  Algorithm,
  Warning,
  Corollary,
  Exercise,
  M,
} from "@/components/math/MathBlock";
import { Formula } from "@/components/math/Formula";
import { KernelImageViz } from "./RankKernelViz";

export default function RankKernelImageContent() {
  return (
    <div className="space-y-10">

      <section>
        <h2 className="section-heading">1. Мотивация</h2>
        <p className="text-gray-300 leading-relaxed">
          Линейное отображение <M>{"f: \\mathbb{R}^n \\to \\mathbb{R}^m"}</M> может
          «схлопывать» часть пространства в нуль — это <strong>ядро</strong>.
          А то, что получается на выходе — <strong>образ</strong>.
          Ранг — это «сколько информации сохраняется», а теорема о ранге связывает все три понятия.
        </p>
      </section>

      <section>
        <h2 className="section-heading">2. Ядро линейного отображения</h2>

        <Definition title="Ядро (Kernel)">
          <p>
            <strong>Ядром</strong> линейного отображения <M>{"f: V \\to W"}</M> называется:
          </p>
          <Formula display math={"\\ker(f) = \\{\\vec{v} \\in V \\mid f(\\vec{v}) = \\vec{0}\\}"} />
          <p>
            Для матрицы <M>{"A"}</M>: <M>{"\\ker(A) = \\{\\vec{v} \\mid A\\vec{v} = \\vec{0}\\}"}</M> —
            множество решений однородной системы.
          </p>
        </Definition>

        <Theorem title="Ядро является подпространством">
          <p>
            <M>{"\\ker(f)"}</M> — подпространство <M>{"V"}</M>.
          </p>
        </Theorem>

        <Proof>
          <p>
            1. <M>{"f(\\vec{0}) = \\vec{0}"}</M>, значит <M>{"\\vec{0} \\in \\ker(f)"}</M>.
          </p>
          <p>
            2. Если <M>{"f(\\vec{u}) = \\vec{0}"}</M> и <M>{"f(\\vec{v}) = \\vec{0}"}</M>, то{" "}
            <M>{"f(\\vec{u}+\\vec{v}) = f(\\vec{u})+f(\\vec{v}) = \\vec{0}+\\vec{0} = \\vec{0}"}</M>.
          </p>
          <p>
            3. <M>{"f(\\lambda\\vec{v}) = \\lambda f(\\vec{v}) = \\lambda\\vec{0} = \\vec{0}"}</M>.
          </p>
        </Proof>
      </section>

      <section>
        <h2 className="section-heading">3. Образ линейного отображения</h2>

        <Definition title="Образ (Image)">
          <p>
            <strong>Образом</strong> отображения <M>{"f: V \\to W"}</M> называется:
          </p>
          <Formula display math={"\\mathrm{im}(f) = \\{f(\\vec{v}) \\mid \\vec{v} \\in V\\} \\subseteq W"} />
          <p>
            Для матрицы <M>{"A"}</M>: образ — это пространство столбцов (column space) матрицы.
          </p>
        </Definition>

        <Note>
          <M>{"\\mathrm{im}(A)"}</M> — это{" "}
          <M>{"\\mathrm{Span}\\{\\text{столбцы } A\\}"}</M>.
          Вектор <M>{"\\vec{b}"}</M> лежит в образе тогда и только тогда, когда система{" "}
          <M>{"A\\vec{x} = \\vec{b}"}</M> совместна.
        </Note>
      </section>

      <section>
        <h2 className="section-heading">4. Ранг</h2>

        <Definition title="Ранг матрицы">
          <p>
            <strong>Ранг</strong> матрицы <M>{"A"}</M>:
          </p>
          <Formula display math={"\\mathrm{rank}(A) = \\dim(\\mathrm{im}(A))"} />
          <p>
            Равен числу линейно независимых строк = числу линейно независимых столбцов.
          </p>
        </Definition>
      </section>

      <section>
        <h2 className="section-heading">5. Теорема о ранге и дефекте</h2>

        <Theorem title="Rank-Nullity Theorem">
          <p>
            Для линейного отображения <M>{"f: \\mathbb{R}^n \\to \\mathbb{R}^m"}</M>:
          </p>
          <Formula display math={"\\dim(\\ker f) + \\dim(\\mathrm{im}\\, f) = n"} />
          <p>
            Иными словами: <M>{"\\mathrm{nullity}(f) + \\mathrm{rank}(f) = n"}</M>, где <M>{"n"}</M> —
            размерность области определения.
          </p>
        </Theorem>

        <Proof title="Набросок доказательства">
          <p>
            Пусть <M>{"\\ker f"}</M> имеет базис <M>{"\\{u_1,\\ldots,u_k\\}"}</M>,
            <M>{"k = \\mathrm{nullity}(f)"}</M>. Дополним его до базиса всего <M>{"\\mathbb{R}^n"}</M>:
            <M>{"\\{u_1,\\ldots,u_k,\\, w_1,\\ldots,w_r\\}"}</M>.
          </p>
          <p>
            Покажем, что <M>{"\\{f(w_1),\\ldots,f(w_r)\\}"}</M> — базис <M>{"\\mathrm{im}(f)"}</M>:
          </p>
          <p>
            <em>Порождение:</em> Любой <M>{"f(v)"}</M> раскладывается через <M>{"f(w_i)"}</M> и нули.
          </p>
          <p>
            <em>Независимость:</em> Если <M>{"\\sum \\lambda_i f(w_i) = 0"}</M>, то{" "}
            <M>{"f(\\sum \\lambda_i w_i) = 0"}</M>, значит <M>{"\\sum \\lambda_i w_i \\in \\ker f"}</M>,
            откуда <M>{"\\lambda_i = 0"}</M>.
          </p>
          <p>
            Поэтому <M>{"\\dim(\\mathrm{im} f) = r = n - k"}</M>.
          </p>
        </Proof>

        <Corollary title="Следствия">
          <ul className="list-disc list-inside space-y-1 text-gray-300">
            <li>
              <M>{"f"}</M> — инъекция <M>{"\\Leftrightarrow \\ker f = \\{0\\} \\Leftrightarrow \\mathrm{rank}(A) = n"}</M>
            </li>
            <li>
              <M>{"f"}</M> — сюръекция <M>{"\\Leftrightarrow \\mathrm{im}(f) = \\mathbb{R}^m \\Leftrightarrow \\mathrm{rank}(A) = m"}</M>
            </li>
            <li>
              <M>{"f"}</M> — биекция <M>{"\\Leftrightarrow n = m"}</M> и <M>{"\\mathrm{rank}(A) = n"}</M>
            </li>
          </ul>
        </Corollary>
      </section>

      <section>
        <h2 className="section-heading">6. Алгоритм нахождения ядра</h2>

        <Algorithm
          title="Нахождение ker(A) методом Гаусса"
          steps={[
            "Составить однородную систему Av = 0",
            "Привести матрицу A к ступенчатому виду методом Гаусса",
            "Определить свободные переменные (не входящие в ведущие позиции)",
            "Выразить ведущие переменные через свободные",
            "Для каждой свободной переменной получить базисный вектор ядра",
          ]}
        />

        <Example title="Ядро матрицы [[1,2],[2,4]]">
          <p>Система: <M>{"x + 2y = 0"}</M>, <M>{"2x + 4y = 0"}</M>.</p>
          <p>После Гаусса: <M>{"x + 2y = 0"}</M> (вторая строка — нуль).</p>
          <p>Свободная переменная: <M>{"y = t"}</M>. Тогда <M>{"x = -2t"}</M>.</p>
          <p>
            <M>{"\\ker = \\{t(-2, 1) \\mid t \\in \\mathbb{R}\\}"}</M> — прямая в направлении <M>{"(-2,1)"}</M>.
          </p>
          <p>
            rank = 1, nullity = 1, 1 + 1 = 2 ✓
          </p>
        </Example>
      </section>

      <section>
        <h2 className="section-heading">7. Интерактивная визуализация</h2>
        <p className="text-gray-400 mb-4">
          Измените матрицу и наблюдайте, как меняются ядро (синий) и образ (оранжевый).
          При <M>{"\\det \\neq 0"}</M> ядро точечное, образ — вся плоскость.
        </p>
        <KernelImageViz />
      </section>

      <section>
        <h2 className="section-heading">8. Примеры</h2>

        <Example title="Проекция: rank=1, nullity=1">
          <Formula display math={"A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}"} />
          <p>
            <M>{"\\ker(A) = \\{(0,t)\\}"}</M> (ось y), <M>{"\\mathrm{im}(A) = \\{(x,0)\\}"}</M> (ось x).
            rank = 1, nullity = 1.
          </p>
        </Example>

        <Example title="Невырожденная матрица: rank=2, nullity=0">
          <Formula display math={"A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}"} />
          <p>
            <M>{"\\ker(A) = \\{0\\}"}</M>, <M>{"\\mathrm{im}(A) = \\mathbb{R}^2"}</M>. rank = 2, nullity = 0.
          </p>
        </Example>
      </section>

      <section>
        <h2 className="section-heading">9. Типичные ошибки</h2>

        <Warning title="rank + nullity = число СТОЛБЦОВ, не строк">
          <p>
            Теорема: <M>{"\\mathrm{rank}(A) + \\mathrm{nullity}(A) = n"}</M>, где <M>{"n"}</M> — число
            столбцов. Число строк <M>{"m"}</M> здесь не при чём.
          </p>
        </Warning>

        <Warning title="ker ≠ im">
          <p>
            Ядро — в <em>области определения</em> (вход, <M>{"\\mathbb{R}^n"}</M>).
            Образ — в <em>области значений</em> (выход, <M>{"\\mathbb{R}^m"}</M>).
            Это разные пространства.
          </p>
        </Warning>
      </section>

      <section>
        <h2 className="section-heading">10. Упражнения</h2>

        <Exercise number={1}>
          Найдите ядро и образ матрицы{" "}
          <M>{"\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}"}</M>.
          Проверьте теорему о ранге.
        </Exercise>

        <Exercise number={2}>
          Найдите ядро матрицы поворота на <M>{"90°"}</M>. Чему равен её ранг?
        </Exercise>

        <Exercise number={3}>
          Матрица <M>{"A"}</M> имеет размер <M>{"3 \\times 5"}</M> и ранг 2.
          Какова размерность ядра?
        </Exercise>

        <Exercise number={4}>
          Докажите, что если <M>{"\\mathrm{rank}(A) = n"}</M> (число столбцов),
          то система <M>{"A\\vec{x} = \\vec{b}"}</M> имеет не более одного решения.
        </Exercise>
      </section>

    </div>
  );
}
