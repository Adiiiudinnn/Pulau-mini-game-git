import Quiz from "../components/Quiz";
import { SENT } from "../lib/data";
import { S, uniqueDeck } from "../lib/helpers";

export default function Game({ lv, onDone, autoVoice }) {
  const makeDeck = () => {
    const filtered = S(
      SENT.filter((x) => (lv === 0 ? x[3] === 0 : lv === 1 ? x[3] <= 1 : x[3] >= 1))
    );
    return uniqueDeck(
      5,
      (idx) => {
        const [s, a, o, , emoji] = filtered[idx % filtered.length];
        const parts = s.split("___");
        return {
          key: s,
          t: "Lengkapi kalimatnya!",
          q: (
            <div className="bg-lime-50 border-2 border-lime-200 rounded-3xl p-4 w-full">
              <div className="text-4xl mb-2">{emoji || "📝"}</div>
              <p className="text-xl sm:text-2xl font-bold text-slate-700 leading-relaxed">
                {parts[0]}
                <span className="inline-block min-w-[78px] px-2 mx-1 border-b-4 border-dashed border-lime-500 text-lime-700">
                  ?
                </span>
                {parts[1]}
              </p>
            </div>
          ),
          after: (ok) => (
            <div
              className={`border-2 rounded-3xl p-4 w-full ${
                ok ? "bg-emerald-50 border-emerald-300" : "bg-amber-50 border-amber-300"
              }`}
            >
              <div className="text-4xl mb-2">{emoji || "📝"}</div>
              <p className="text-xl sm:text-2xl font-bold text-slate-700 leading-relaxed">
                {parts[0]}
                <span className="px-2.5 py-0.5 mx-1 rounded-xl bg-emerald-200 text-emerald-900 font-extrabold">
                  {a}
                </span>
                {parts[1]}
              </p>
            </div>
          ),
          o: S(o),
          a,
          say: s.replace("___", "titik titik"),
        };
      },
      (item) => item.key
    );
  };

  return <Quiz makeDeck={makeDeck} onDone={onDone} autoVoice={autoVoice} />;
}
