import { useState, useEffect, useCallback } from "react";
import { sfx, speak } from "../lib/sound";

// Mesin kuis 5 soal pilihan ganda dengan kombo beruntun & shortcut keyboard 1-4.
// makeDeck() / make() mengembalikan { t, q, o, a, say?, after?, hint? }
export default function Quiz({ make, makeDeck, onDone, autoVoice = false }) {
  const [questions] = useState(() =>
    makeDeck ? makeDeck() : Array.from({ length: 5 }, () => make())
  );
  const [i, setI] = useState(0);
  const [sc, setSc] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [coins, setCoins] = useState(0);
  const [pick, setPick] = useState(null);
  const [burst, setBurst] = useState(null);

  const q = questions[i];

  useEffect(() => {
    if (autoVoice && q?.say) speak(q.say);
  }, [i, autoVoice, q?.say]);

  const choose = useCallback(
    (o) => {
      if (pick !== null) return;
      setPick(o);
      const ok = o === q.a;
      const newStreak = ok ? streak + 1 : 0;
      const newMaxStreak = Math.max(maxStreak, newStreak);
      const earned = ok ? 10 + Math.max(0, newStreak - 1) * 5 : 0;
      const newCoins = coins + earned;
      const newScore = sc + (ok ? 1 : 0);

      if (ok) {
        sfx.ok(newStreak);
        setBurst(`+${earned} 🪙${newStreak >= 2 ? ` · 🔥${newStreak}x` : ""}`);
      } else {
        sfx.no();
        setBurst(null);
      }

      setStreak(newStreak);
      setMaxStreak(newMaxStreak);
      setCoins(newCoins);
      setSc(newScore);

      setTimeout(() => {
        if (i === questions.length - 1) {
          onDone(newScore, { coinsEarned: newCoins, maxStreak: newMaxStreak });
          return;
        }
        setPick(null);
        setBurst(null);
        setI((prev) => prev + 1);
      }, ok ? 1050 : 1450);
    },
    [pick, q.a, streak, maxStreak, coins, sc, i, questions.length, onDone]
  );

  // Dukungan tombol keyboard 1-4
  useEffect(() => {
    const onKey = (e) => {
      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < q.o.length) choose(q.o[idx]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [q.o, choose]);

  return (
    <div className="text-center relative">
      {/* Bilah kemajuan + Kombo */}
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-1.5 flex-1">
          {questions.map((_, k) => (
            <span
              key={k}
              className={`h-3 flex-1 rounded-full transition-all ${
                k < i
                  ? "bg-emerald-400"
                  : k === i
                  ? "bg-amber-400 ring-2 ring-amber-200"
                  : "bg-slate-200"
              }`}
            />
          ))}
        </div>
        <div className="flex items-center gap-1.5 text-xs font-extrabold shrink-0">
          {streak >= 2 && (
            <span className="px-2 py-0.5 rounded-full bg-orange-100 text-orange-600 pop">
              🔥 {streak}x
            </span>
          )}
          <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
            🪙 {coins}
          </span>
        </div>
      </div>

      {/* Floating coin burst */}
      {burst && (
        <div className="float-up pointer-events-none absolute right-2 top-8 z-20 px-3 py-1 rounded-full bg-amber-300 text-amber-950 font-extrabold text-sm shadow">
          {burst}
        </div>
      )}

      <div key={i} className="pop">
        <h2 className="text-xl sm:text-2xl font-extrabold text-sky-800 mb-2">{q.t}</h2>
        <div className="min-h-[135px] flex flex-col items-center justify-center mb-2 px-1">
          {pick !== null && q.after ? q.after(pick === q.a) : q.q}
        </div>

        {q.say && (
          <button
            type="button"
            onClick={() => { sfx.tap(); speak(q.say); }}
            className="mb-3 px-4 py-1.5 rounded-full bg-sky-100 hover:bg-sky-200 text-sky-700 font-extrabold text-sm active:scale-95 transition"
          >
            🔊 Dengarkan
          </button>
        )}

        <div className={`grid ${q.o.length === 3 ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-2"} gap-3 mt-1`}>
          {q.o.map((o, idx) => {
            const isCorrect = o === q.a;
            const isPicked = o === pick;
            let cls =
              "bg-white border-sky-300 border-b-[6px] hover:border-sky-400 hover:bg-sky-50/60 active:scale-95";
            if (pick !== null) {
              if (isCorrect) {
                cls = "bg-emerald-300 border-emerald-500 border-b-[6px] scale-[1.03] shadow-md";
              } else if (isPicked) {
                cls = "bg-rose-300 border-rose-500 border-b-[6px] shake";
              } else {
                cls = "bg-white border-slate-200 border-b-4 opacity-45";
              }
            }
            return (
              <button
                key={String(o)}
                type="button"
                onClick={() => choose(o)}
                className={`relative py-3.5 px-3 rounded-2xl border-2 text-xl sm:text-2xl font-extrabold text-slate-700 transition ${cls}`}
              >
                <span className="hidden sm:inline-block absolute top-1.5 left-2.5 text-[10px] font-bold text-slate-400">
                  {idx + 1}
                </span>
                {o}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-4 text-base font-extrabold min-h-[28px]">
        {pick === null ? (
          <span className="text-slate-400 text-xs font-bold">Pilih jawaban yang paling tepat ya!</span>
        ) : pick === q.a ? (
          <span className="text-emerald-600">
            {streak >= 3 ? "🤩 Luar biasa! Kombo beruntun!" : "🎉 Hebat, jawabanmu benar!"}
          </span>
        ) : (
          <span className="text-rose-600">
            💡 Jawaban yang benar: <span className="underline">{q.a}</span>
          </span>
        )}
      </p>
    </div>
  );
}
