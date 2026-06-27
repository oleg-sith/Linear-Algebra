import {
  Definition,
  Theorem,
  Proof,
  Example,
  Note,
  Warning,
  Exercise,
  M,
} from "@/components/math/MathBlock";
import { Formula } from "@/components/math/Formula";
import { SpanViz } from "./LinearCombViz";

export default function LinearCombinationsContent() {
  return (
    <div className="space-y-10">

      <section>
        <h2 className="section-heading">1. Мотивация</h2>
        <p className="text-gray-300 leading-relaxed">
          Допустим, у нас есть два вектора <M>{"\\vec{v}_1"}</M> и <M>{"\\vec{v}_2"}</M>.
          Какие точки мы можем достичь, если складываем произвольные копии этих векторов?
          Этот вопрос — о <strong>линейной оболочке</strong> — фундаментален для понимания
          размерности, базиса и решения систем уравнений.
        </p>
      </section>

      <section>
        <h2 className="section-heading">2. Линейная комбинация</h2>

        <Definition title="Линейная комбинация">
          <p>
            Пусть <M>{"\\vec{v}_1, \\ldots, \\vec{v}_k \\in \\mathbb{R}^n"}</M> — набор векторов,
            а <M>{"\\lambda_1, \\ldots, \\lambda_k \\in \\mathbb{R}"}</M> — скаляры.
            Вектор
          </p>
          <Formula display math={"\\vec{w} = \\lambda_1 \\vec{v}_1 + \\lambda_2 \\vec{v}_2 + \\cdots + \\lambda_k \\vec{v}_k"} />
          <p>
            называется <strong>линейной комбинацией</strong> векторов <M>{"\\vec{v}_1, \\ldots, \\vec{v}_k"}</M>{" "}
            с коэффициентами <M>{"\\lambda_1, \\ldots, \\lambda_k"}</M>.
          </p>
        </Definition>

        <Example title="Конкретная линейная комбинация">
          <p>
            Пусть <M>{"\\vec{v}_1 = (1, 0)"}</M>, <M>{"\\vec{v}_2 = (0, 1)"}</M>.
            Вектор <M>{"(3, -2) = 3\\vec{v}_1 + (-2)\\vec{v}_2"}</M> — линейная комбинация
            с коэффициентами 3 и −2.
          </p>
        </Example>
      </section>

      <section>
        <h2 className="section-heading">3. Линейная оболочка (Span)</h2>

        <Definition title="Линейная оболочка">
          <p>
            <strong>Линейной оболочкой</strong> (span) набора векторов{" "}
            <M>{"\\vec{v}_1, \\ldots, \\vec{v}_k"}</M> называется множество всех их
            линейных комбинаций:
          </p>
          <Formula display math={"\\mathrm{Span}(\\vec{v}_1, \\ldots, \\vec{v}_k) = \\{\\lambda_1 \\vec{v}_1 + \\cdots + \\lambda_k \\vec{v}_k \\mid \\lambda_i \\in \\mathbb{R}\\}"} />
        </Definition>

        <Theorem title="Span является подпространством">
          <p>
            Для любого набора векторов{" "}
            <M>{"\\vec{v}_1, \\ldots, \\vec{v}_k \\in \\mathbb{R}^n"}</M>{" "}
            множество <M>{"\\mathrm{Span}(\\vec{v}_1, \\ldots, \\vec{v}_k)"}</M>{" "}
            является подпространством <M>{"\\mathbb{R}^n"}</M>, то есть:
          </p>
          <ul className="list-disc list-inside space-y-1 text-gray-300 mt-2">
            <li>Содержит нулевой вектор</li>
            <li>Замкнут относительно сложения</li>
            <li>Замкнут относительно умножения на скаляр</li>
          </ul>
        </Theorem>

        <Proof title="Span — подпространство">
          <p>
            1. <M>{"\\vec{0} = 0 \\cdot \\vec{v}_1 + \\cdots + 0 \\cdot \\vec{v}_k \\in \\mathrm{Span}"}</M>.
          </p>
          <p>
            2. Если <M>{"\\vec{u} = \\sum \\lambda_i \\vec{v}_i"}</M> и{" "}
            <M>{"\\vec{w} = \\sum \\mu_i \\vec{v}_i"}</M>, то{" "}
            <M>{"\\vec{u} + \\vec{w} = \\sum (\\lambda_i + \\mu_i) \\vec{v}_i \\in \\mathrm{Span}"}</M>.
          </p>
          <p>
            3. <M>{"\\alpha \\vec{u} = \\sum (\\alpha \\lambda_i) \\vec{v}_i \\in \\mathrm{Span}"}</M>.
          </p>
        </Proof>
      </section>

      <section>
        <h2 className="section-heading">4. Конкретные случаи</h2>

        <Example title="Один ненулевой вектор — прямая">
          <p>
            <M>{"\\mathrm{Span}\\{(1, 2)\\} = \\{\\lambda(1,2) \\mid \\lambda \\in \\mathbb{R}\\}"}</M> —
            это прямая <M>{"y = 2x"}</M> через начало координат.
          </p>
        </Example>

        <Example title="Два независимых вектора — вся плоскость">
          <p>
            <M>{"\\mathrm{Span}\\{(1, 0), (0, 1)\\} = \\mathbb{R}^2"}</M>.
            Любой вектор <M>{"(x, y) = x(1,0) + y(0,1)"}</M>.
          </p>
        </Example>

        <Example title="Два параллельных вектора — прямая">
          <p>
            <M>{"\\mathrm{Span}\\{(1, 2), (2, 4)\\}"}</M> — та же прямая <M>{"y = 2x"}</M>,
            потому что <M>{"(2,4) = 2(1,2)"}</M> — лишний вектор ничего не добавляет.
          </p>
        </Example>

        <Note>
          Ключевой вопрос: <em>добавляет ли новый вектор «новое направление»?</em>{" "}
          Если нет — он линейно зависим от остальных и span не расширяется.
        </Note>
      </section>

      <section>
        <h2 className="section-heading">5. Линейная зависимость и независимость</h2>

        <Definition title="Линейная независимость">
          <p>
            Векторы <M>{"\\vec{v}_1, \\ldots, \\vec{v}_k"}</M> называются{" "}
            <strong>линейно независимыми</strong>, если уравнение
          </p>
          <Formula display math={"\\lambda_1 \\vec{v}_1 + \\cdots + \\lambda_k \\vec{v}_k = \\vec{0}"} />
          <p>имеет только тривиальное решение <M>{"\\lambda_1 = \\cdots = \\lambda_k = 0"}</M>.</p>
          <p>
            Если существует нетривиальное решение — векторы{" "}
            <strong>линейно зависимы</strong>.
          </p>
        </Definition>

        <Theorem title="Критерий зависимости в ℝ² через определитель">
          <p>
            Векторы <M>{"\\vec{v}_1 = (a, b)"}</M> и <M>{"\\vec{v}_2 = (c, d)"}</M>{" "}
            линейно зависимы тогда и только тогда, когда:
          </p>
          <Formula display math={"\\det \\begin{pmatrix} a & c \\\\ b & d \\end{pmatrix} = ad - bc = 0"} />
        </Theorem>
      </section>

      <section>
        <h2 className="section-heading">6. Интерактивная визуализация</h2>
        <p className="text-gray-400 mb-4">
          Перемещайте векторы и меняйте коэффициенты. Если <M>{"\\det = 0"}</M>,
          векторы параллельны — span сжимается в прямую.
        </p>
        <SpanViz />
      </section>

      <section>
        <h2 className="section-heading">7. Примеры</h2>

        <Example title="Span{(1,1),(0,2)}">
          <p>Эти векторы независимы: det = 1·2 − 1·0 = 2 ≠ 0.</p>
          <p>
            Поэтому <M>{"\\mathrm{Span}\\{(1,1),(0,2)\\} = \\mathbb{R}^2"}</M>.
            Проверим для <M>{"(3, -1)"}</M>: нужно <M>{"\\lambda_1(1,1) + \\lambda_2(0,2) = (3,-1)"}</M>.
            Система: <M>{"\\lambda_1 = 3"}</M>, <M>{"\\lambda_1 + 2\\lambda_2 = -1"}</M> → <M>{"\\lambda_2 = -2"}</M>.
          </p>
        </Example>

        <Example title="Span{(1,2)} — прямая">
          <p>
            <M>{"\\mathrm{Span}\\{(1,2)\\} = \\{t(1,2) \\mid t \\in \\mathbb{R}\\}"}</M>.
            Геометрически — прямая <M>{"y = 2x"}</M>.
            Вектор <M>{"(2, 5)"}</M> <em>не лежит</em> в этой оболочке.
          </p>
        </Example>
      </section>

      <section>
        <h2 className="section-heading">8. Типичные ошибки</h2>

        <Warning title="Span ≠ набор самих векторов">
          <p>
            <M>{"\\mathrm{Span}\\{(1,0)\\}"}</M> — это <em>бесконечная прямая</em>,
            а не просто точка <M>{"(1,0)"}</M>. Span — это <em>все</em> линейные комбинации.
          </p>
        </Warning>

        <Warning title="Два ненулевых вектора могут быть зависимы">
          <p>
            Пример: <M>{"(1,2)"}</M> и <M>{"(2,4)"}</M> — оба ненулевые, но{" "}
            <M>{"(2,4) = 2(1,2)"}</M>, значит зависимы. Span — прямая, не плоскость.
          </p>
        </Warning>
      </section>

      <section>
        <h2 className="section-heading">9. Упражнения</h2>

        <Exercise number={1}>
          Лежит ли вектор <M>{"(1,3)"}</M> в <M>{"\\mathrm{Span}\\{(1,1),(0,2)\\}"}</M>? Найдите коэффициенты.
        </Exercise>

        <Exercise number={2}>
          Опишите геометрически <M>{"\\mathrm{Span}\\{(1,2)\\}"}</M> и{" "}
          <M>{"\\mathrm{Span}\\{(1,0,0),(0,1,0)\\}"}</M>.
        </Exercise>

        <Exercise number={3}>
          Линейно ли зависимы векторы <M>{"(1,2)"}</M> и <M>{"(2,4)"}</M>? А <M>{"(1,2)"}</M> и <M>{"(2,3)"}</M>?
        </Exercise>

        <Exercise number={4}>
          Докажите, что <M>{"\\mathrm{Span}\\{(1,0),(0,1)\\} = \\mathbb{R}^2"}</M>.
        </Exercise>
      </section>

    </div>
  );
}
