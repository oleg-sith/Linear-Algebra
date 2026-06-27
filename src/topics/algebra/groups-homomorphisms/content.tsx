import {
  Definition,
  Theorem,
  Proof,
  Example,
  Note,
  Warning,
  Intuition,
  Corollary,
  Exercise,
  M,
} from "@/components/math/MathBlock";
import { Formula } from "@/components/math/Formula";
import { ZnGroupViz } from "./GroupsViz";

export default function GroupsHomomorphismsContent() {
  return (
    <div className="space-y-10">

      {/* ── 1. Мотивация ─────────────────────────────────────────── */}
      <section>
        <h2 className="section-heading">1. Мотивация</h2>
        <p className="text-gray-300 leading-relaxed">
          Группы — один из фундаментальных объектов математики. Они описывают{" "}
          <strong>симметрии</strong>: повороты многоугольника, перестановки, часовую
          арифметику. В линейной алгебре группы появляются повсюду: множество
          обратимых матриц <M>{"\\mathrm{GL}_n(\\mathbb{R})"}</M> — группа относительно
          умножения, а любое векторное пространство — абелева группа относительно
          сложения.
        </p>
        <p className="text-gray-300 leading-relaxed mt-3">
          В этой теме мы построим язык для описания алгебраических структур:
          определим группы и подгруппы, поймём, как из группы строить новую
          (фактор-группа), и научимся сравнивать группы между собой через гомоморфизмы.
        </p>
      </section>

      {/* ── 2. Бинарная операция ─────────────────────────────────── */}
      <section>
        <h2 className="section-heading">2. Бинарная операция</h2>

        <Definition title="Бинарная операция">
          <p>
            <strong>Бинарная операция</strong> на множестве <M>{"G"}</M> — это отображение
          </p>
          <Formula display math={"\\cdot\\;:\\; G \\times G \\to G"} />
          <p>
            То есть каждой паре элементов <M>{"(a, b) \\in G \\times G"}</M> сопоставляется
            ровно один элемент <M>{"a \\cdot b \\in G"}</M>. Слово «бинарная» означает
            «двуместная» — операция берёт два аргумента.
          </p>
        </Definition>

        <Note>
          Ключевое требование — <strong>замкнутость</strong>: результат операции снова
          лежит в том же множестве{" "}
          <M>{"G"}</M>. Именно поэтому тип отображения — <M>{"G \\times G \\to G"}</M>,
          а не <M>{"G \\times G \\to X"}</M> для какого-то внешнего{" "}
          <M>{"X"}</M>.
        </Note>
      </section>

      {/* ── 3. Группа ────────────────────────────────────────────── */}
      <section>
        <h2 className="section-heading">3. Группа</h2>

        <Definition title="Группа">
          <p>
            <strong>Группой</strong> называется пара <M>{"(G, \\cdot)"}</M> — множество
            с бинарной операцией, удовлетворяющей трём аксиомам:
          </p>
          <ol className="list-decimal list-inside space-y-2 mt-3 text-gray-200">
            <li>
              <strong>Ассоциативность:</strong>{" "}
              <M>{"(g_1 \\cdot g_2) \\cdot g_3 = g_1 \\cdot (g_2 \\cdot g_3)"}</M>{" "}
              для всех <M>{"g_1, g_2, g_3 \\in G"}</M>.
            </li>
            <li>
              <strong>Нейтральный элемент:</strong> существует <M>{"e \\in G"}</M> такой,
              что <M>{"g \\cdot e = e \\cdot g = g"}</M> для всех <M>{"g \\in G"}</M>.
            </li>
            <li>
              <strong>Обратный элемент:</strong> для каждого <M>{"g \\in G"}</M> существует
              <M>{"g^{-1} \\in G"}</M> такой, что <M>{"g \\cdot g^{-1} = g^{-1} \\cdot g = e"}</M>.
            </li>
          </ol>
          <p className="mt-3">
            Если дополнительно <M>{"g_1 \\cdot g_2 = g_2 \\cdot g_1"}</M> для всех
            элементов, группа называется <strong>абелевой</strong> (или коммутативной).
          </p>
        </Definition>

        <Intuition title="Что «делает» группа">
          <p>
            Группа — это множество с операцией, в которой можно «отменить» любое
            действие. Ассоциативность говорит: скобки не важны. Нейтральный элемент —
            «ничегонеделание». Обратный элемент — «отмена».
          </p>
          <p className="mt-2">
            Пример: повороты правильного шестиугольника образуют группу — любой поворот
            можно отменить обратным поворотом, а комбинация поворотов — снова поворот.
          </p>
        </Intuition>

        <Example title="Примеры групп">
          <div className="space-y-3 mt-1">
            <div>
              <span className="text-green-300 font-semibold">
                <M>{"(\\mathbb{Z}, +)"}</M>
              </span>
              {" "}— целые числа со сложением. Нейтральный: 0. Обратный:{" "}
              <M>{"−n"}</M>. Абелева.
            </div>
            <div>
              <span className="text-green-300 font-semibold">
                <M>{"(\\mathbb{R}\\setminus\\{0\\},\\, \\cdot)"}</M>
              </span>
              {" "}— ненулевые вещественные под умножением. Нейтральный: 1.
              Обратный: <M>{"1/x"}</M>. Абелева.
            </div>
            <div>
              <span className="text-green-300 font-semibold">
                <M>{"(\\mathrm{GL}_n(\\mathbb{R}),\\, \\cdot)"}</M>
              </span>
              {" "}— обратимые <M>{"n\\times n"}</M>-матрицы. Нейтральный:{" "}
              <M>{"I_n"}</M>. Обратный: <M>{"A^{-1}"}</M>.{" "}
              <strong>Неабелева</strong> при <M>{"n \\geq 2"}</M>.
            </div>
            <div>
              <span className="text-green-300 font-semibold">
                <M>{"\\{e\\}"}</M>
              </span>
              {" "}— тривиальная группа из одного нейтрального элемента.
            </div>
          </div>
        </Example>

        <Warning title="Ноль нельзя делить">
          <M>{"(\\mathbb{R}, \\cdot)"}</M> не является группой — у нуля нет обратного
          элемента. Именно поэтому в примере мы берём{" "}
          <M>{"\\mathbb{R}\\setminus\\{0\\}"}</M>.
        </Warning>
      </section>

      {/* ── 4. Подгруппа ─────────────────────────────────────────── */}
      <section>
        <h2 className="section-heading">4. Подгруппа</h2>

        <Definition title="Подгруппа">
          <p>
            Непустое подмножество <M>{"H \\subseteq G"}</M> является{" "}
            <strong>подгруппой</strong> группы <M>{"(G, \\cdot)"}</M>, если выполнены
            три условия:
          </p>
          <ol className="list-decimal list-inside space-y-2 mt-3 text-gray-200">
            <li>
              <strong>Замкнутость:</strong>{" "}
              <M>{"\\forall a, b \\in H \\Rightarrow a \\cdot b \\in H"}</M>.
            </li>
            <li>
              <strong>Нейтральный элемент:</strong> <M>{"e \\in H"}</M>.
            </li>
            <li>
              <strong>Обратный элемент:</strong>{" "}
              <M>{"\\forall a \\in H \\Rightarrow a^{-1} \\in H"}</M>.
            </li>
          </ol>
          <p className="mt-3">
            Обозначение: <M>{"H \\leq G"}</M>.
          </p>
        </Definition>

        <Theorem title="Эквивалентный критерий подгруппы">
          <p>
            Непустое <M>{"H \\subseteq G"}</M> является подгруппой тогда и только
            тогда, когда:
          </p>
          <Formula display math={"\\forall a, b \\in H \\Rightarrow a \\cdot b^{-1} \\in H"} />
        </Theorem>

        <Proof title="Критерий подгруппы">
          <p>
            <strong>
              <M>{"(\\Rightarrow)"}</M>
            </strong>{" "}
            Если <M>{"H"}</M> — подгруппа и <M>{"b \\in H"}</M>, то{" "}
            <M>{"b^{-1} \\in H"}</M> (обратный), а затем <M>{"a \\cdot b^{-1} \\in H"}</M>{" "}
            (замкнутость).
          </p>
          <p className="mt-2">
            <strong>
              <M>{"(\\Leftarrow)"}</M>
            </strong>{" "}
            Пусть <M>{"a \\cdot b^{-1} \\in H"}</M> для всех <M>{"a, b \\in H"}</M>.
          </p>
          <p>
            Нейтральный: <M>{"H \\neq \\emptyset"}</M>, берём{" "}
            <M>{"a \\in H"}</M>; тогда <M>{"e = a \\cdot a^{-1} \\in H"}</M>.
          </p>
          <p>
            Обратный: берём <M>{"a \\in H"}</M>; тогда{" "}
            <M>{"a^{-1} = e \\cdot a^{-1} \\in H"}</M>.
          </p>
          <p>
            Замкнутость: для <M>{"a, b \\in H"}</M> имеем <M>{"b^{-1} \\in H"}</M>,
            значит <M>{"a \\cdot (b^{-1})^{-1} = a \\cdot b \\in H"}</M>.
          </p>
        </Proof>

        <Note title="Тривиальные подгруппы">
          В любой группе <M>{"G"}</M> всегда есть две подгруппы:{" "}
          <M>{"\\{e\\} \\leq G"}</M> (тривиальная) и <M>{"G \\leq G"}</M> (несобственная).
          Все остальные называются <strong>собственными нетривиальными</strong>.
        </Note>
      </section>

      {/* ── 5. Пример: nℤ ≤ ℤ ───────────────────────────────────── */}
      <section>
        <h2 className="section-heading">5. Пример: <M>{"n\\mathbb{Z} \\leq \\mathbb{Z}"}</M></h2>

        <p className="text-gray-300 leading-relaxed">
          Для целого <M>{"n \\geq 0"}</M> обозначим{" "}
          <M>{"n\\mathbb{Z} = \\{nk \\mid k \\in \\mathbb{Z}\\}"}</M> — все числа, кратные{" "}
          <M>{"n"}</M>. Это подгруппа <M>{"(\\mathbb{Z}, +)"}</M>.
        </p>

        <Example title="Проверка трёх условий для nℤ">
          <ol className="list-decimal list-inside space-y-2 text-gray-200">
            <li>
              <strong>Замкнутость:</strong>{" "}
              <M>{"nk + nm = n(k+m) \\in n\\mathbb{Z}"}</M>.
            </li>
            <li>
              <strong>Нейтральный:</strong>{" "}
              <M>{"0 = n \\cdot 0 \\in n\\mathbb{Z}"}</M>.
            </li>
            <li>
              <strong>Обратный:</strong>{" "}
              <M>{"-(nk) = n(-k) \\in n\\mathbb{Z}"}</M>.
            </li>
          </ol>
        </Example>

        <p className="text-gray-300 leading-relaxed mt-2">
          Конкретные примеры: <M>{"2\\mathbb{Z} = \\{\\ldots,-4,-2,0,2,4,\\ldots\\}"}</M> —
          чётные числа; <M>{"3\\mathbb{Z} = \\{\\ldots,-6,-3,0,3,6,\\ldots\\}"}</M> — кратные трём;
          <M>{"0\\mathbb{Z} = \\{0\\}"}</M> — тривиальная подгруппа.
        </p>
      </section>

      {/* ── 6. Теорема о подгруппах ℤ ────────────────────────────── */}
      <section>
        <h2 className="section-heading">
          6. Классификация подгрупп <M>{"\\mathbb{Z}"}</M>
        </h2>

        <Theorem title="Все подгруппы ℤ">
          <p>
            Каждая подгруппа <M>{"B \\leq \\mathbb{Z}"}</M> имеет вид{" "}
            <M>{"n\\mathbb{Z}"}</M> для некоторого <M>{"n \\in \\mathbb{N} \\cup \\{0\\}"}</M>.
          </p>
        </Theorem>

        <Proof title="Классификация через деление с остатком">
          <p>
            <strong>Случай 1:</strong> <M>{"B = \\{0\\}"}</M>. Тогда <M>{"B = 0\\mathbb{Z}"}</M>.
          </p>
          <p className="mt-2">
            <strong>Случай 2:</strong>{" "}
            <M>{"B \\neq \\{0\\}"}</M>. Так как <M>{"B"}</M> — подгруппа{" "}
            <M>{"\\mathbb{Z}"}</M> и содержит ненулевой элемент, она содержит и
            положительные числа (если <M>{"b \\in B"}</M>, то <M>{"-b \\in B"}</M>).
            Положим
          </p>
          <Formula display math={"n = \\min\\{b \\in B \\mid b > 0\\}"} />
          <p>
            Покажем, что <M>{"B = n\\mathbb{Z}"}</M>.
          </p>
          <p className="mt-2">
            <M>{"(\\supseteq)"}</M> Так как <M>{"n \\in B"}</M>, то и все{" "}
            <M>{"nk \\in B"}</M> (замкнутость + индукция), значит{" "}
            <M>{"n\\mathbb{Z} \\subseteq B"}</M>.
          </p>
          <p className="mt-2">
            <M>{"(\\subseteq)"}</M> Возьмём произвольный <M>{"m \\in B"}</M>.
            Делим с остатком: <M>{"m = qn + r"}</M>, где{" "}
            <M>{"0 \\leq r < n"}</M>. Тогда
          </p>
          <Formula display math={"r = m - qn \\in B"} />
          <p>
            (так как <M>{"m \\in B"}</M> и <M>{"qn \\in B"}</M>). Но <M>{"n"}</M>{" "}
            — минимальный положительный элемент <M>{"B"}</M>, а{" "}
            <M>{"0 \\leq r < n"}</M>. Значит <M>{"r = 0"}</M>, и{" "}
            <M>{"m = qn \\in n\\mathbb{Z}"}</M>.
          </p>
        </Proof>

        <Note>
          Это красивый результат: у{" "}
          <M>{"\\mathbb{Z}"}</M> ровно столько подгрупп, сколько неотрицательных целых
          чисел — по одной на каждое <M>{"n"}</M>. Другими словами, всё «разнообразие»
          подгрупп <M>{"\\mathbb{Z}"}</M> исчерпывается числами{" "}
          <M>{"0, 1, 2, 3, \\ldots"}</M>
        </Note>
      </section>

      {/* ── 7. Согласованность и фактор-группа ──────────────────── */}
      <section>
        <h2 className="section-heading">
          7. Согласованность эквивалентности и фактор-группа
        </h2>

        <Definition title="Согласованность отношения эквивалентности">
          <p>
            Отношение эквивалентности <M>{"\\sim"}</M> на <M>{"G"}</M> называется{" "}
            <strong>согласованным</strong> с бинарной операцией <M>{"\\cdot"}</M>, если:
          </p>
          <Formula display math={"x \\sim x',\\; y \\sim y' \\implies x \\cdot y \\sim x' \\cdot y'"} />
        </Definition>

        <Intuition title="Зачем нужна согласованность">
          <p>
            Мы хотим определить операцию на <strong>классах эквивалентности</strong>:
          </p>
          <Formula display math={"[x] \\circ [y] := [x \\cdot y]"} />
          <p>
            Но класс <M>{"[x]"}</M> содержит много представителей. Чтобы операция{" "}
            <M>{"[x] \\circ [y]"}</M> была <em>функцией</em> (а не зависела от выбора
            представителя), нужна согласованность. Без неё результат мог бы меняться
            в зависимости от того, какой именно элемент класса мы взяли — а это катастрофа.
          </p>
        </Intuition>

        <Definition label="Def" title="Фактор-группа ℤₙ">
          <p>
            Фиксируем <M>{"n \\geq 1"}</M>. Вводим отношение сравнимости по
            модулю <M>{"n"}</M>:
          </p>
          <Formula display math={"k \\sim k' \\iff n \\mid (k' - k)"} />
          <p>
            Фактор-множество <M>{"\\mathbb{Z}_n = \\mathbb{Z}/\\sim"}</M> содержит{" "}
            <M>{"n"}</M> классов:
          </p>
          <Formula display math={"\\mathbb{Z}_n = \\{[0], [1], \\ldots, [n-1]\\}"} />
          <p>
            Операции на <M>{"\\mathbb{Z}_n"}</M>:
          </p>
          <Formula display math={"[k] + [\\ell] := [k + \\ell], \\qquad [k] \\cdot [\\ell] := [k\\ell]"} />
          <p>
            Пара <M>{"(\\mathbb{Z}_n, +)"}</M> является абелевой группой.
          </p>
        </Definition>

        <Proof title="Согласованность + с отношением mod n">
          <p>
            Пусть <M>{"n \\mid (k' - k)"}</M> и <M>{"n \\mid (\\ell' - \\ell)"}</M>. Тогда:
          </p>
          <Formula display math={"(k' + \\ell') - (k + \\ell) = (k' - k) + (\\ell' - \\ell)"} />
          <p>
            делится на <M>{"n"}</M>. Значит <M>{"[k+\\ell] = [k'+\\ell']"}</M> — операция
            корректна.
          </p>
        </Proof>

        <Example title="ℤ₆ — часовая арифметика">
          <p>
            <M>{"\\mathbb{Z}_6 = \\{[0],[1],[2],[3],[4],[5]\\}"}</M> — как циферблат.
          </p>
          <p>
            <M>{"[4] + [5] = [9] = [3]"}</M> (потому что <M>{"9 = 1 \\cdot 6 + 3"}</M>).
          </p>
          <p>
            <M>{"[2] \\cdot [4] = [8] = [2]"}</M> (потому что <M>{"8 = 1 \\cdot 6 + 2"}</M>).
          </p>
        </Example>
      </section>

      {/* ── 8. Визуализация ──────────────────────────────────────── */}
      <section>
        <h2 className="section-heading">8. Интерактивная визуализация</h2>
        <p className="text-gray-400 mb-2">
          Выберите <M>{"n"}</M> и генератор <M>{"k"}</M>. Синим подсвечена подгруппа{" "}
          <M>{"\\langle [k] \\rangle = \\{[0],[k],[2k],\\ldots\\}"}</M>.
          Стрелки показывают прибавление <M>{"k"}</M>. Попробуйте{" "}
          <M>{"\\gcd(n,k)=1"}</M> — подгруппа совпадёт со всем <M>{"\\mathbb{Z}_n"}</M>.
        </p>
        <ZnGroupViz />
      </section>

      {/* ── 9. Гомоморфизм ───────────────────────────────────────── */}
      <section>
        <h2 className="section-heading">9. Гомоморфизм групп</h2>

        <Definition title="Гомоморфизм">
          <p>
            Отображение <M>{"\\varphi : (G, \\cdot) \\to (H, \\ast)"}</M> называется{" "}
            <strong>гомоморфизмом групп</strong>, если для всех{" "}
            <M>{"g_1, g_2 \\in G"}</M>:
          </p>
          <Formula display math={"\\varphi(g_1 \\cdot g_2) = \\varphi(g_1) \\ast \\varphi(g_2)"} />
        </Definition>

        <Intuition title="Что сохраняет гомоморфизм">
          <p>
            Гомоморфизм сохраняет <strong>структуру операции</strong>: неважно,
            сначала перемножить элементы и применить <M>{"\\varphi"}</M>, или
            сначала применить <M>{"\\varphi"}</M> и перемножить. Результат одинаков.
            Это «перевод» между двумя алгебраическими языками, сохраняющий грамматику.
          </p>
        </Intuition>

        <Note title="Тривиальный гомоморфизм">
          Между любыми группами <M>{"G"}</M> и <M>{"H"}</M> всегда существует гомоморфизм:
          <Formula display math={"\\varphi(g) = e_H \\quad \\forall g \\in G"} />
          Это «нулевое» отображение, отправляющее всё в нейтральный элемент.
          Его ядро — вся группа <M>{"G"}</M>.
        </Note>

        <Example title="Примеры гомоморфизмов">
          <div className="space-y-3">
            <div>
              <span className="text-orange-300 font-semibold">1. Каноническая проекция: </span>
              <M>{"\\varphi : \\mathbb{Z} \\to \\mathbb{Z}_n"}</M>,{" "}
              <M>{"\\varphi(k) = [k]"}</M>.
              Это «взять остаток от деления на <M>{"n"}</M>».
            </div>
            <div>
              <span className="text-orange-300 font-semibold">2. Экспонента: </span>
              <M>{"\\varphi : (\\mathbb{R}, +) \\to (\\mathbb{R}_{>0}, \\cdot)"}</M>,{" "}
              <M>{"\\varphi(x) = e^x"}</M>.
              Проверка: <M>{"e^{x+y} = e^x \\cdot e^y"}</M>. ✓
            </div>
            <div>
              <span className="text-orange-300 font-semibold">3. Определитель: </span>
              <M>{"\\det : (\\mathrm{GL}_n(\\mathbb{R}), \\cdot) \\to (\\mathbb{R}\\setminus\\{0\\}, \\cdot)"}</M>.
              Проверка: <M>{"\\det(AB) = \\det(A) \\cdot \\det(B)"}</M>. ✓
            </div>
            <div>
              <span className="text-orange-300 font-semibold">4. Степенная функция: </span>
              <M>{"\\varphi_n : (\\mathbb{C}^*, \\cdot) \\to (\\mathbb{C}^*, \\cdot)"}</M>,{" "}
              <M>{"\\varphi_n(z) = z^n"}</M>.
            </div>
          </div>
        </Example>
      </section>

      {/* ── 10. Изоморфизм ───────────────────────────────────────── */}
      <section>
        <h2 className="section-heading">10. Изоморфизм</h2>

        <Definition title="Изоморфизм групп">
          <p>
            <strong>Изоморфизм</strong> — это гомоморфизм, являющийся биекцией.
            Эквивалентно: <M>{"\\varphi"}</M> — изоморфизм, если существует обратное
            отображение <M>{"\\varphi^{-1}"}</M>, которое тоже является гомоморфизмом.
          </p>
          <p className="mt-2">
            Обозначение: <M>{"G \\cong H"}</M> — группы <M>{"G"}</M> и <M>{"H"}</M>{" "}
            изоморфны.
          </p>
        </Definition>

        <Intuition title="Что означает изоморфизм">
          Изоморфные группы «одинаковы» с алгебраической точки зрения — они
          отличаются только именами элементов. Все свойства одной группы (порядок,
          количество подгрупп, коммутативность и т.д.) переносятся на другую.
        </Intuition>

        <Theorem title="Свойства изоморфизмов">
          <ol className="list-decimal list-inside space-y-2 text-gray-200">
            <li>
              <strong>Композиция изоморфизмов — изоморфизм.</strong>{" "}
              Если <M>{"\\varphi : G \\xrightarrow{\\sim} H"}</M> и{" "}
              <M>{"\\psi : H \\xrightarrow{\\sim} K"}</M>, то{" "}
              <M>{"\\psi \\circ \\varphi : G \\xrightarrow{\\sim} K"}</M>.
            </li>
            <li>
              <strong>Обратное к изоморфизму — изоморфизм.</strong>{" "}
              Для <M>{"h_1, h_2 \\in H"}</M>:
              <Formula display math={"\\varphi^{-1}(h_1 \\ast h_2) = \\varphi^{-1}(h_1) \\cdot \\varphi^{-1}(h_2)"} />
            </li>
            <li>
              <strong>Тождественное отображение <M>{"\\mathrm{id}_G"}</M> — изоморфизм.</strong>
            </li>
          </ol>
        </Theorem>

        <Corollary title="Изоморфизм — отношение эквивалентности">
          Отношение <M>{"G \\cong H"}</M> на множестве групп является отношением
          эквивалентности: рефлексивность — <M>{"\\mathrm{id}"}</M>, симметричность —
          обратное отображение, транзитивность — композиция.
        </Corollary>

        <Example title="ℤ₂ ≅ {±1}">
          <p>
            Группа <M>{"(\\mathbb{Z}_2, +) = \\{[0],[1]\\}"}</M> изоморфна{" "}
            <M>{"(\\{1,-1\\}, \\cdot)"}</M>. Изоморфизм: <M>{"\\varphi([0]) = 1"}</M>,{" "}
            <M>{"\\varphi([1]) = -1"}</M>.
          </p>
          <p className="mt-1 text-sm text-gray-400">
            Проверка: <M>{"\\varphi([1]+[1]) = \\varphi([0]) = 1 = (-1)(-1) = \\varphi([1])\\cdot\\varphi([1])"}</M>. ✓
          </p>
        </Example>
      </section>

      {/* ── 11. Ядро и образ ─────────────────────────────────────── */}
      <section>
        <h2 className="section-heading">11. Ядро и образ гомоморфизма</h2>

        <Definition title="Ядро и образ">
          <p>Для гомоморфизма <M>{"\\varphi : G \\to H"}</M>:</p>
          <Formula display math={"\\ker \\varphi = \\{g \\in G \\mid \\varphi(g) = e_H\\}"} />
          <Formula display math={"\\mathrm{Im}\\,\\varphi = \\{h \\in H \\mid \\exists g \\in G : \\varphi(g) = h\\}"} />
        </Definition>

        <Theorem title="Ядро и образ — подгруппы">
          <p>
            <M>{"\\ker \\varphi \\leq G"}</M> и{" "}
            <M>{"\\mathrm{Im}\\,\\varphi \\leq H"}</M>.
          </p>
        </Theorem>

        <Proof title="Ядро — подгруппа">
          <p>
            Проверяем критерий: если <M>{"a, b \\in \\ker \\varphi"}</M>, то
            <M>{"\\varphi(a) = e_H"}</M> и <M>{"\\varphi(b) = e_H"}</M>. Тогда:
          </p>
          <Formula display math={"\\varphi(a \\cdot b^{-1}) = \\varphi(a) \\cdot \\varphi(b)^{-1} = e_H \\cdot e_H^{-1} = e_H"} />
          <p>
            Значит <M>{"a \\cdot b^{-1} \\in \\ker \\varphi"}</M>. По критерию подгруппы —{" "}
            <M>{"\\ker \\varphi \\leq G"}</M>.
          </p>
        </Proof>

        <Note title="Почему гомоморфизм необходим">
          Без свойства <M>{"\\varphi(a \\cdot b) = \\varphi(a) \\cdot \\varphi(b)"}</M> мы
          не смогли бы вынести <M>{"\\varphi"}</M> за знак операции и доказать
          замкнутость ядра. Именно гомоморфизм «связывает» операции в двух группах.
        </Note>

        <Example title="Ядра и образы конкретных гомоморфизмов">
          <div className="space-y-3">
            <div>
              <span className="text-orange-300">
                Каноническая проекция <M>{"\\varphi : \\mathbb{Z} \\to \\mathbb{Z}_n"}</M>:
              </span>
              <div className="mt-1">
                <M>{"\\ker \\varphi = n\\mathbb{Z}"}</M> (числа, кратные <M>{"n"}</M>);{" "}
                <M>{"\\mathrm{Im}\\,\\varphi = \\mathbb{Z}_n"}</M> (весь кодомен).
              </div>
            </div>
            <div>
              <span className="text-orange-300">
                Определитель <M>{"\\det : \\mathrm{GL}_n(\\mathbb{R}) \\to \\mathbb{R}^*"}</M>:
              </span>
              <div className="mt-1">
                <M>{"\\ker \\det = \\mathrm{SL}_n(\\mathbb{R})"}</M> (матрицы с определителем 1);{" "}
                <M>{"\\mathrm{Im}\\,\\det = \\mathbb{R}^*"}</M>.
              </div>
            </div>
          </div>
        </Example>
      </section>

      {/* ── 12. Инъективность и сюръективность ──────────────────── */}
      <section>
        <h2 className="section-heading">
          12. Критерии инъективности и сюръективности
        </h2>

        <Theorem title="Инъективность через ядро">
          <p>Гомоморфизм <M>{"\\varphi : G \\to H"}</M>:</p>
          <ol className="list-decimal list-inside space-y-2 mt-2 text-gray-200">
            <li>
              <strong>Инъективен</strong>{" "}
              <M>{"\\iff \\ker \\varphi = \\{e_G\\}"}</M>.
            </li>
            <li>
              <strong>Сюръективен</strong>{" "}
              <M>{"\\iff \\mathrm{Im}\\,\\varphi = H"}</M>.
            </li>
          </ol>
        </Theorem>

        <Proof title="Инъективность ⟺ тривиальное ядро">
          <p>
            <strong>
              <M>{"(\\Rightarrow)"}</M>
            </strong>{" "}
            Если <M>{"\\varphi"}</M> инъективно и <M>{"g \\in \\ker \\varphi"}</M>,
            то <M>{"\\varphi(g) = e_H = \\varphi(e_G)"}</M>. По инъективности{" "}
            <M>{"g = e_G"}</M>.
          </p>
          <p className="mt-2">
            <strong>
              <M>{"(\\Leftarrow)"}</M>
            </strong>{" "}
            Пусть <M>{"\\ker \\varphi = \\{e_G\\}"}</M> и <M>{"\\varphi(g_1) = \\varphi(g_2)"}</M>.
            Тогда:
          </p>
          <Formula display math={"\\varphi(g_1 \\cdot g_2^{-1}) = \\varphi(g_1) \\cdot \\varphi(g_2)^{-1} = e_H"} />
          <p>
            Значит <M>{"g_1 \\cdot g_2^{-1} \\in \\ker \\varphi = \\{e_G\\}"}</M>,
            откуда <M>{"g_1 = g_2"}</M>.
          </p>
        </Proof>

        <Intuition title="Смысл критерия">
          Ядро — это «информация, которую теряет гомоморфизм». Если ядро нетривиально,
          то разные элементы группы <M>{"G"}</M> отображаются в одно и то же место
          (они отличаются на элемент из ядра). Тривиальное ядро означает: ничего не
          теряем — отображение инъективно.
        </Intuition>
      </section>

      {/* ── 13. Типичные ошибки ──────────────────────────────────── */}
      <section>
        <h2 className="section-heading">13. Типичные ошибки</h2>

        <Warning title="Замкнутость не достаточна для подгруппы">
          <p>
            Множество <M>{"\\mathbb{N} = \\{0, 1, 2, \\ldots\\}"}</M> замкнуто
            относительно сложения, но не является подгруппой <M>{"(\\mathbb{Z}, +)"}</M>:
            у положительных чисел нет обратных в <M>{"\\mathbb{N}"}</M>.
          </p>
          <p className="mt-1">
            Всегда проверяйте все три условия: замкнутость, нейтральный, обратный.
          </p>
        </Warning>

        <Warning title="Ядро — не нуль, а подгруппа">
          <p>
            <M>{"\\ker \\varphi"}</M> — это <em>подгруппа</em>, содержащая нейтральный
            элемент <M>{"e_G"}</M>. Например, ядро канонической проекции{" "}
            <M>{"\\mathbb{Z} \\to \\mathbb{Z}_3"}</M> — это{" "}
            <M>{"3\\mathbb{Z} = \\{\\ldots, -6,-3,0,3,6,\\ldots\\}"}</M>, а вовсе
            не <M>{"\\{0\\}"}</M>.
          </p>
        </Warning>

        <Warning title="В неабелевой группе порядок множения важен">
          <p>
            В <M>{"\\mathrm{GL}_2(\\mathbb{R})"}</M> матрицы <M>{"AB \\neq BA"}</M>{" "}
            в общем случае. Поэтому при проверке условий группы или гомоморфизма
            нельзя менять порядок множителей без обоснования.
          </p>
        </Warning>

        <Warning title="Гомоморфизм ≠ изоморфизм">
          <p>
            Тривиальный гомоморфизм <M>{"\\varphi(g) = e_H"}</M> существует между
            любыми группами, но он далеко не всегда является изоморфизмом
            (он ни инъективен, ни сюръективен, если <M>{"|G| > 1"}</M>).
          </p>
        </Warning>
      </section>

      {/* ── 14. Упражнения ───────────────────────────────────────── */}
      <section>
        <h2 className="section-heading">14. Упражнения</h2>

        <Exercise number={1}>
          Проверьте, является ли подгруппой <M>{"(\\mathbb{Z}, +)"}</M>:
          множество <M>{"\\{3k + 1 \\mid k \\in \\mathbb{Z}\\}"}</M>. Если нет,
          какое из трёх условий нарушается?
        </Exercise>

        <Exercise number={2}>
          Найдите все подгруппы <M>{"\\mathbb{Z}_{12}"}</M>. Сколько их?
          Воспользуйтесь визуализацией: при каких <M>{"k"}</M> подгруппа{" "}
          <M>{"\\langle [k] \\rangle"}</M> совпадает с уже найденными?
        </Exercise>

        <Exercise number={3}>
          Покажите, что отображение <M>{"\\varphi : (\\mathbb{R}, +) \\to (\\mathbb{R}_{>0}, \\cdot)"}</M>,
          <M>{"\\varphi(x) = 2^x"}</M>, является изоморфизмом. Найдите обратное.
        </Exercise>

        <Exercise number={4}>
          Пусть <M>{"\\varphi : G \\to H"}</M> и <M>{"\\psi : H \\to K"}</M> —
          гомоморфизмы. Докажите, что <M>{"\\ker \\varphi \\subseteq \\ker(\\psi \\circ \\varphi)"}</M>.
          При каком условии равенство?
        </Exercise>

        <Exercise number={5}>
          Найдите ядро и образ гомоморфизма{" "}
          <M>{"\\varphi : \\mathbb{Z} \\to \\mathbb{Z}_6"}</M>, <M>{"\\varphi(k) = [2k]"}</M>.
          Является ли <M>{"\\varphi"}</M> инъективным? Сюръективным?
        </Exercise>

        <Exercise number={6}>
          Докажите, что <M>{"(\\mathbb{Z}_4, +)"}</M> и <M>{"(\\mathbb{Z}_2 \\times \\mathbb{Z}_2, +)"}</M>{" "}
          не изоморфны, несмотря на то что обе группы имеют 4 элемента.
          <em className="block mt-1 text-gray-500 text-sm">
            Подсказка: посмотрите на порядки элементов.
          </em>
        </Exercise>
      </section>

    </div>
  );
}
