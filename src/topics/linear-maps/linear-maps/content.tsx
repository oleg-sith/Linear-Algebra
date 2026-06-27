import {
  Definition,
  Theorem,
  Proof,
  Example,
  Note,
  Algorithm,
  Warning,
  Exercise,
  M,
} from "@/components/math/MathBlock";
import { Formula } from "@/components/math/Formula";
import { GridTransformViz } from "./LinearMapsViz";

export default function LinearMapsContent() {
  return (
    <div className="space-y-10">

      <section>
        <h2 className="section-heading">1. Мотивация</h2>
        <p className="text-gray-300 leading-relaxed">
          Системы уравнений, повороты, проекции, масштабирования — всё это{" "}
          <em>линейные отображения</em>. Они сохраняют «линейную структуру» пространства:
          прямые переходят в прямые, начало координат остаётся на месте (если не аффинное).
          Ключевое открытие: каждое такое отображение можно записать матрицей.
        </p>
      </section>

      <section>
        <h2 className="section-heading">2. Определение линейного отображения</h2>

        <Definition title="Линейное отображение">
          <p>
            Отображение <M>{"f: \\mathbb{R}^n \\to \\mathbb{R}^m"}</M> называется{" "}
            <strong>линейным</strong>, если для всех{" "}
            <M>{"\\vec{u}, \\vec{v} \\in \\mathbb{R}^n"}</M> и{" "}
            <M>{"\\lambda \\in \\mathbb{R}"}</M>:
          </p>
          <ol className="list-decimal list-inside space-y-1 text-gray-300 mt-2">
            <li>
              <strong>Аддитивность:</strong>{" "}
              <M>{"f(\\vec{u} + \\vec{v}) = f(\\vec{u}) + f(\\vec{v})"}</M>
            </li>
            <li>
              <strong>Однородность:</strong>{" "}
              <M>{"f(\\lambda \\vec{v}) = \\lambda f(\\vec{v})"}</M>
            </li>
          </ol>
          <p className="mt-2">
            Вместе это эквивалентно одному условию:{" "}
            <M>{"f(\\lambda \\vec{u} + \\mu \\vec{v}) = \\lambda f(\\vec{u}) + \\mu f(\\vec{v})"}</M>.
          </p>
        </Definition>

        <Note>
          Из линейности автоматически следует <M>{"f(\\vec{0}) = \\vec{0}"}</M>.
          Если <M>{"f(\\vec{0}) \\neq \\vec{0}"}</M>, отображение <em>не линейно</em>.
        </Note>
      </section>

      <section>
        <h2 className="section-heading">3. Матрица линейного отображения</h2>

        <Theorem title="Отображение определяется образами базисных векторов">
          <p>
            Пусть <M>{"\\vec{e}_1 = (1,0,\\ldots,0)"}</M>, …,{" "}
            <M>{"\\vec{e}_n = (0,\\ldots,0,1)"}</M> — стандартный базис{" "}
            <M>{"\\mathbb{R}^n"}</M>. Тогда для любого{" "}
            <M>{"\\vec{v} = (v_1, \\ldots, v_n)"}</M>:
          </p>
          <Formula display math={"f(\\vec{v}) = v_1 f(\\vec{e}_1) + v_2 f(\\vec{e}_2) + \\cdots + v_n f(\\vec{e}_n)"} />
          <p>
            То есть линейное отображение <em>полностью определяется</em> образами базисных векторов.
          </p>
        </Theorem>

        <Proof>
          <p>
            Запишем <M>{"\\vec{v} = v_1 \\vec{e}_1 + \\cdots + v_n \\vec{e}_n"}</M>.
            Применяем линейность:
          </p>
          <Formula display math={"f(\\vec{v}) = f\\!\\left(\\sum_{i=1}^n v_i \\vec{e}_i\\right) = \\sum_{i=1}^n f(v_i \\vec{e}_i) = \\sum_{i=1}^n v_i f(\\vec{e}_i)"} />
        </Proof>

        <Definition title="Матрица линейного отображения">
          <p>
            Матрица <M>{"A \\in \\mathbb{R}^{m \\times n}"}</M> отображения{" "}
            <M>{"f: \\mathbb{R}^n \\to \\mathbb{R}^m"}</M> — это матрица, столбцы которой
            — образы стандартных базисных векторов:
          </p>
          <Formula display math={"A = \\bigl[\\, f(\\vec{e}_1) \\mid f(\\vec{e}_2) \\mid \\cdots \\mid f(\\vec{e}_n) \\,\\bigr]"} />
          <p>
            Тогда <M>{"f(\\vec{v}) = A\\vec{v}"}</M> (умножение матрицы на вектор-столбец).
          </p>
        </Definition>
      </section>

      <section>
        <h2 className="section-heading">4. Умножение матрицы на вектор</h2>

        <Definition title="Матрично-векторное умножение">
          <p>
            Для <M>{"A \\in \\mathbb{R}^{m \\times n}"}</M> и{" "}
            <M>{"\\vec{v} \\in \\mathbb{R}^n"}</M>:
          </p>
          <Formula display math={"(A\\vec{v})_i = \\sum_{j=1}^n A_{ij} v_j"} />
          <p>
            То есть <M>{"i"}</M>-я компонента результата — скалярное произведение{" "}
            <M>{"i"}</M>-й строки матрицы <M>{"A"}</M> и вектора <M>{"\\vec{v}"}</M>.
          </p>
        </Definition>

        <Example title="Умножение 2×2 матрицы на вектор">
          <Formula display math={"\\begin{pmatrix} 2 & -1 \\\\ 1 & 3 \\end{pmatrix} \\begin{pmatrix} 4 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 2 \\cdot 4 + (-1) \\cdot 1 \\\\ 1 \\cdot 4 + 3 \\cdot 1 \\end{pmatrix} = \\begin{pmatrix} 7 \\\\ 7 \\end{pmatrix}"} />
        </Example>

        <Algorithm
          title="Умножение матрицы A (m×n) на вектор v (n×1)"
          steps={[
            "Результат — вектор размера m×1",
            "Для каждой строки i от 1 до m: взять скалярное произведение i-й строки A и вектора v",
            "Записать результат в i-ю компоненту выходного вектора",
          ]}
        />
      </section>

      <section>
        <h2 className="section-heading">5. Примеры линейных отображений</h2>

        <Example title="Поворот на угол θ">
          <Formula display math={"R_\\theta = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}"} />
          <p>
            Поворот на <M>{"90°"}</M>: <M>{"R_{90°} = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}"}</M>.
          </p>
        </Example>

        <Example title="Проекция на ось x">
          <Formula display math={"P_x = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}"} />
          <p>
            <M>{"P_x(x, y) = (x, 0)"}</M> — «забывает» вторую координату.
          </p>
        </Example>

        <Example title="Отражение относительно оси x">
          <Formula display math={"\\text{Refl}_x = \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}"} />
        </Example>
      </section>

      <section>
        <h2 className="section-heading">6. Состав отображений = произведение матриц</h2>

        <Theorem title="Матрица композиции — произведение матриц">
          <p>
            Если <M>{"f: \\mathbb{R}^n \\to \\mathbb{R}^k"}</M> имеет матрицу{" "}
            <M>{"A"}</M>, а <M>{"g: \\mathbb{R}^k \\to \\mathbb{R}^m"}</M> — матрицу{" "}
            <M>{"B"}</M>, то отображение <M>{"g \\circ f"}</M> имеет матрицу{" "}
            <M>{"BA"}</M>.
          </p>
        </Theorem>

        <Warning title="Матрицы не коммутируют">
          <p>
            В общем случае <M>{"AB \\neq BA"}</M>. Порядок умножения важен — он совпадает
            с порядком применения отображений справа налево: <M>{"(BA)\\vec{v} = B(A\\vec{v})"}</M>.
          </p>
        </Warning>
      </section>

      <section>
        <h2 className="section-heading">7. Интерактивная визуализация</h2>
        <p className="text-gray-400 mb-4">
          Измените матрицу и наблюдайте, как деформируется координатная сетка.
          Красный вектор — куда уходит <M>{"\\vec{e}_1"}</M>, фиолетовый — куда уходит <M>{"\\vec{e}_2"}</M>.
        </p>
        <GridTransformViz />
      </section>

      <section>
        <h2 className="section-heading">8. Типичные ошибки</h2>

        <Warning title="f(x,y) = (x+1, y) — НЕ линейное">
          <p>
            Проверка: <M>{"f(\\vec{0}) = f(0,0) = (1,0) \\neq (0,0)"}</M>.
            Это аффинное, но не линейное отображение — сдвиг нарушает однородность.
          </p>
        </Warning>

        <Warning title="Порядок умножения матриц">
          <p>
            «Применить <M>{"A"}</M>, потом <M>{"B"}</M>» записывается как <M>{"BA\\vec{v}"}</M>,
            а не <M>{"AB\\vec{v}"}</M>.
          </p>
        </Warning>
      </section>

      <section>
        <h2 className="section-heading">9. Упражнения</h2>

        <Exercise number={1}>
          Найдите матрицу поворота на <M>{"45°"}</M>. Вычислите образ вектора <M>{"(1,0)"}</M>.
        </Exercise>

        <Exercise number={2}>
          Является ли <M>{"f(x,y) = (2x - y,\\; x + 3y)"}</M> линейным отображением? Найдите его матрицу.
        </Exercise>

        <Exercise number={3}>
          Найдите матрицу отображения «проекция на прямую <M>{"y = x"}</M>».
        </Exercise>

        <Exercise number={4}>
          Вычислите <M>{"R_{90°} \\cdot R_{90°}"}</M>. Что это за отображение?
        </Exercise>
      </section>

    </div>
  );
}
