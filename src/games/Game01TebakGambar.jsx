import Quiz from "../components/Quiz";
import { pool } from "../lib/data";
import { P, S, uniqueDeck } from "../lib/helpers";

export default function Game({ lv, onDone, autoVoice }) {
  const makeDeck = () => {
    const pl = pool(lv);
    return uniqueDeck(
      5,
      () => {
        const [e, w] = P(pl);
        const salah = S(pl.filter((p) => p[1] !== w))
          .slice(0, lv === 0 ? 2 : 3)
          .map((p) => p[1]);
        return {
          key: w,
          t: "Gambar apakah ini?",
          q: (
            <div className="h-32 w-32 rounded-3xl bg-gradient-to-br from-pink-50 to-amber-50 border-4 border-pink-200 shadow-inner grid place-items-center">
              <span className="text-7xl bob">{e}</span>
            </div>
          ),
          o: S([w, ...salah]),
          a: w,
          say: w,
        };
      },
      (item) => item.key
    );
  };

  return <Quiz makeDeck={makeDeck} onDone={onDone} autoVoice={autoVoice} />;
}
