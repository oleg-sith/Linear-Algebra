import {
  Definition,
  Theorem,
  Proof,
  Example,
  Note,
  Algorithm,
  Warning,
  Intuition,
  Exercise,
  M,
} from "@/components/math/MathBlock";
import { Formula } from "@/components/math/Formula";
import { VectorAdditionViz, ScalarMultViz } from "./VectorsViz";

export default function VectorsContent() {
  return (
    <div className="space-y-10">

      <section>
        <h2 className="section-heading">1. Мотивация</h2>
        <p className="text-gray-300 leading-relaxed">
          Физике нужны объекты с <em>направлением</em> и <em>величиной</em>: скорость, сила, ускорение.
          Координата точки говорит «где», вектор говорит «куда и насколько».
          Линейная алгебра начинается именно с векторов — как только мы умеем складывать
          и масштабировать, открывается огромный мир: системы уравнений, преобразования,
          геометрия в произвольном числе измерений.
        </p>
        <Note>
          Слово «вектор» от лат. <em>vector</em> — «переносчик». Вектор переносит вас из
          одной точки в другую.
        </Note>
      </section>

      <section>
        <h2 className="section-heading">2. Интуиция</h2>
        <Intuition title="Вектор ≠ точка">
          <p>
            Точка <M>{"P = (3, 2)"}</M> — это <strong>место</strong> на плоскости.
          </p>
          <p>
            Вектор <M>{"\\vec{v} = (3, 2)"}</M> — это <strong>стрелка</strong>: смещение
            на 3 единицы вправо и 2 вверх. Одна и та же стрелка может начинаться в любой точке.
          </p>
          <p>
            Разница принципиальная: вектор — это <em>разность</em> двух точек,
            а не сама точка.
          </p>
        </Intuition>
      </section>

      <section>
        <h2 className="section-heading">3. Формальное определение</h2>

        <Definition title="Вектор в ℝⁿ">
          <p>
            <strong>Вектором</strong> в <M>{"\\mathbb{R}^n"}</M> называется упорядоченный набор{" "}
            <M>{"n"}</M> вещественных чисел:
          </p>
          <Formula display math={"\\vec{v} = (v_1,\\, v_2,\\, \\ldots,\\, v_n) \\in \\mathbb{R}^n"} />
          <p>
            Числа <M>{"v_1, \\ldots, v_n"}</M> называются <strong>координатами</strong> или{" "}
            <strong>компонентами</strong> вектора.
          </p>
        </Definition>

        <Definition title="Нулевой вектор">
          <p>
            <strong>Нулевой вектор</strong> <M>{"\\vec{0} = (0, 0, \\ldots, 0)"}</M> — вектор,
            все координаты которого равны нулю. Он не имеет направления.
          </p>
        </Definition>
      </section>

      <section>
        <h2 className="section-heading">4. Геометрическая интерпретация</h2>
        <p className="text-gray-300 leading-relaxed">
          В <M>{"\\mathbb{R}^2"}</M> вектор <M>{"(v_x, v_y)"}</M> — это стрелка из начала координат
          в точку <M>{"(v_x, v_y)"}</M>. В <M>{"\\mathbb{R}^3"}</M> добавляется третья координата —
          высота. Геометрически ключевое свойство: <em>параллельные стрелки одинаковой длины
          задают один и тот же вектор</em> (свободный вектор).
        </p>
      </section>

      <section>
        <h2 className="section-heading">5. Операции с векторами</h2>

        <Definition title="Сложение векторов">
          <Formula display math={"\\vec{u} + \\vec{v} = (u_1 + v_1,\\; u_2 + v_2,\\; \\ldots,\\; u_n + v_n)"} />
          <p>
            Геометрически: правило параллелограмма или «кончик первой стрелки — начало второй».
          </p>
        </Definition>

        <Definition title="Умножение на скаляр">
          <Formula display math={"\\lambda \\vec{v} = (\\lambda v_1,\\; \\lambda v_2,\\; \\ldots,\\; \\lambda v_n)"} />
          <p>
            При <M>{"\\lambda > 1"}</M> — растяжение, при <M>{"0 < \\lambda < 1"}</M> — сжатие,
            при <M>{"\\lambda < 0"}</M> — отражение и масштаб.
          </p>
        </Definition>

        <Theorem title="Аксиомы векторного пространства ℝⁿ">
          <p>Для всех <M>{"\\vec{u}, \\vec{v}, \\vec{w} \\in \\mathbb{R}^n"}</M> и <M>{"\\lambda, \\mu \\in \\mathbb{R}"}</M>:</p>
          <ol className="list-decimal list-inside space-y-1 text-gray-300 mt-2">
            <li><M>{"\\vec{u} + \\vec{v} = \\vec{v} + \\vec{u}"}</M> (коммутативность)</li>
            <li><M>{"(\\vec{u} + \\vec{v}) + \\vec{w} = \\vec{u} + (\\vec{v} + \\vec{w})"}</M> (ассоциативность)</li>
            <li><M>{"\\vec{v} + \\vec{0} = \\vec{v}"}</M> (нейтральный элемент)</li>
            <li><M>{"\\vec{v} + (-\\vec{v}) = \\vec{0}"}</M> (обратный элемент)</li>
            <li><M>{"\\lambda(\\vec{u} + \\vec{v}) = \\lambda\\vec{u} + \\lambda\\vec{v}"}</M> (дистрибутивность)</li>
            <li><M>{"(\\lambda + \\mu)\\vec{v} = \\lambda\\vec{v} + \\mu\\vec{v}"}</M></li>
            <li><M>{"(\\lambda\\mu)\\vec{v} = \\lambda(\\mu\\vec{v})"}</M></li>
            <li><M>{"1 \\cdot \\vec{v} = \\vec{v}"}</M></li>
          </ol>
        </Theorem>

        <Algorithm
          title="Сложение двух векторов"
          steps={[
            "Записать оба вектора в координатной форме: u = (u₁, u₂), v = (v₁, v₂)",
            "Сложить соответствующие координаты: u + v = (u₁ + v₁, u₂ + v₂)",
            "Проверить: нарисовать правило параллелограмма для контроля",
          ]}
        />

        <Algorithm
          title="Умножение вектора на скаляр"
          steps={[
            "Взять вектор v = (v₁, v₂, ..., vₙ) и скаляр λ",
            "Умножить каждую координату: λv = (λv₁, λv₂, ..., λvₙ)",
            "При λ < 0 — вектор меняет направление на противоположное",
          ]}
        />
      </section>

      <section>
        <h2 className="section-heading">6. Норма вектора</h2>

        <Definition title="Евклидова норма">
          <p>
            <strong>Нормой</strong> (длиной, модулем) вектора{" "}
            <M>{"\\vec{v} = (v_1, \\ldots, v_n)"}</M> называется:
          </p>
          <Formula display math={"\\|\\vec{v}\\| = \\sqrt{v_1^2 + v_2^2 + \\cdots + v_n^2}"} />
        </Definition>

        <Proof title="Из теоремы Пифагора">
          <p>
            В <M>{"\\mathbb{R}^2"}</M>: вектор <M>{"(v_x, v_y)"}</M> — гипотенуза прямоугольного
            треугольника с катетами <M>{"v_x"}</M> и <M>{"v_y"}</M>. По теореме Пифагора:
          </p>
          <Formula display math={"\\|\\vec{v}\\|^2 = v_x^2 + v_y^2 \\implies \\|\\vec{v}\\| = \\sqrt{v_x^2 + v_y^2}"} />
          <p>
            В <M>{"\\mathbb{R}^3"}</M> применяем теорему Пифагора дважды: сначала для проекции
            на плоскость <M>{"xy"}</M>, затем с третьей координатой:
          </p>
          <Formula display math={"\\|\\vec{v}\\| = \\sqrt{v_x^2 + v_y^2 + v_z^2}"} />
          <p>
            Для общего <M>{"n"}</M> — по индукции.
          </p>
        </Proof>

        <Algorithm
          title="Нормализация вектора (получение единичного вектора)"
          steps={[
            "Вычислить норму: ‖v‖ = √(v₁² + v₂² + ... + vₙ²)",
            "Проверить, что ‖v‖ ≠ 0 (нулевой вектор нормализовать нельзя)",
            "Разделить каждую координату на норму: v̂ = v / ‖v‖",
            "Проверка: ‖v̂‖ должно равняться 1",
          ]}
        />

        <Example title="Нормализация вектора (3, 4)">
          <p>
            Норма: <M>{"\\|(3,4)\\| = \\sqrt{3^2 + 4^2} = \\sqrt{9+16} = \\sqrt{25} = 5"}</M>
          </p>
          <p>
            Единичный вектор:{" "}
            <M>{"\\hat{v} = \\frac{1}{5}(3,4) = \\left(\\frac{3}{5},\\, \\frac{4}{5}\\right) = (0.6,\\, 0.8)"}</M>
          </p>
        </Example>
      </section>

      <section>
        <h2 className="section-heading">7. Интерактивные визуализации</h2>
        <VectorAdditionViz />
        <ScalarMultViz />
      </section>

      <section>
        <h2 className="section-heading">8. Типичные ошибки</h2>

        <Warning title="Вектор — это не точка">
          <p>
            <M>{"(3, 4)"}</M> как <em>точка</em> — это конкретное место в пространстве.
            Как <em>вектор</em> — это смещение «3 вправо, 4 вверх». Запись одинакова, смысл разный.
            В контексте линейной алгебры мы почти всегда говорим о векторах (стрелках из начала координат).
          </p>
        </Warning>

        <Warning title="Нулевой вектор — тоже вектор">
          <p>
            Нередко забывают, что <M>{"\\vec{0} \\in \\mathbb{R}^n"}</M> — полноправный элемент
            векторного пространства. Он нейтральный: <M>{"\\vec{v} + \\vec{0} = \\vec{v}"}</M>.
            У него нет направления, но он существует.
          </p>
        </Warning>

        <Warning title="Нормализация: делить на ‖v‖, а не на ‖v‖²">
          <p>
            Ошибка: <M>{"\\hat{v} = v / \\|v\\|^2"}</M> — неверно! Правильно:{" "}
            <M>{"\\hat{v} = v / \\|v\\|"}</M>. Тогда <M>{"\\|\\hat{v}\\| = 1"}</M>.
          </p>
        </Warning>
      </section>

      <section>
        <h2 className="section-heading">9. Упражнения</h2>

        <Exercise number={1}>
          Найдите сумму векторов <M>{"(2,-1)"}</M> и <M>{"(-3,4)"}</M>. Нарисуйте правило параллелограмма.
        </Exercise>

        <Exercise number={2}>
          Вычислите <M>{"3 \\cdot (1,-2,1)"}</M> и найдите норму результата.
        </Exercise>

        <Exercise number={3}>
          Найдите единичный вектор в направлении <M>{"(3,4)"}</M>.
        </Exercise>

        <Exercise number={4}>
          Докажите, что <M>{"\\|\\lambda \\vec{v}\\| = |\\lambda| \\cdot \\|\\vec{v}\\|"}</M> для любых
          вектора <M>{"\\vec{v}"}</M> и скаляра <M>{"\\lambda"}</M>.
        </Exercise>

        <Exercise number={5}>
          При каких значениях <M>{"\\lambda"}</M> вектор <M>{"\\lambda(1,1)"}</M> имеет норму 5?
        </Exercise>
      </section>

    </div>
  );
}
