import Quiz from "../components/Quiz";
import { between, kata, nums, uniqueDeck } from "../lib/helpers";

export default function Game({ lv, onDone, autoVoice }) {
  const max = lv === 0 ? 10 : lv === 1 ? 15 : 25;
  const makeDeck = () =>
    uniqueDeck(
      5,
      () => {
        const n = between(0, max);
        const dariKata = lv === 0 || Math.random() < 0.55;
        return dariKata
          ? {
              key: `k-${n}`,
              t: "Cocokkan kata dengan angkanya!",
              q: (
                <div className="px-6 py-4 rounded-3xl bg-violet-50 border-2 border-violet-200">
                  <div className="text-4xl sm:text-5xl font-black text-violet-700 tracking-wide">
                    {kata(n)}
                  </div>
                </div>
              ),
              o: nums(n, max),
              a: n,
              say: kata(n),
            }
          : {
              key: `n-${n}`,
              t: "Apa nama bilangan ini?",
              q: (
                <div className="h-28 w-28 rounded-3xl bg-cyan-50 border-4 border-cyan-200 grid place-items-center">
                  <span className="text-6xl font-black text-cyan-700">{n}</span>
                </div>
              ),
              o: nums(n, max).map(kata),
              a: kata(n),
              say: kata(n),
            };
      },
      (item) => item.a
    );

  return <Quiz makeDeck={makeDeck} onDone={onDone} autoVoice={autoVoice} />;
}
