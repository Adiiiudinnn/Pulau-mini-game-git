import { useState } from "react";
import Quiz from "../components/Quiz";
import { between, nums, uniqueDeck } from "../lib/helpers";
import { sfx } from "../lib/sound";

function MulVisual({ a, b, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);
  const canShow = a <= 6 && b <= 6;

  return (
    <div className="w-full">
      <div className="text-5xl sm:text-6xl font-black text-slate-800 tracking-tight mb-2">
        <span className="text-fuchsia-600">{a}</span> × <span className="text-purple-600">{b}</span> = ?
      </div>
      {canShow && (
        open ? (
          <div className="bg-fuchsia-50 border-2 border-fuchsia-200 rounded-2xl p-2.5 flex flex-wrap justify-center gap-2">
            {Array.from({ length: a }, (_, g) => (
              <div key={g} className="bg-white border border-fuchsia-300 rounded-xl px-2 py-1 flex gap-0.5 shadow-xs">
                {Array.from({ length: b }, (_, k) => (
                  <span key={k} className="text-sm leading-none">🍬</span>
                ))}
              </div>
            ))}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => { sfx.tap(); setOpen(true); }}
            className="px-3 py-1 rounded-full bg-fuchsia-100 hover:bg-fuchsia-200 text-fuchsia-800 text-xs font-extrabold transition"
          >
            💡 Lihat Kelompok Gambar
          </button>
        )
      )}
    </div>
  );
}

export default function Game({ lv, onDone, autoVoice }) {
  const [a1, b1] = [
    [2, 5],
    [2, 9],
    [2, 12],
  ][lv];

  const makeDeck = () =>
    uniqueDeck(
      5,
      (idx) => {
        const a = between(a1, b1);
        const b = between(lv === 2 ? 2 : 1, b1);
        const ans = a * b;
        return {
          key: `${a}x${b}`,
          t: "Berapa hasil perkaliannya?",
          q: <MulVisual key={`${a}-${b}-${idx}`} a={a} b={b} defaultOpen={lv === 0} />,
          o: nums(ans, 999, Math.max(4, Math.min(10, Math.ceil(ans / 4)))),
          a: ans,
          say: `${a} dikali ${b} sama dengan berapa?`,
        };
      },
      (item) => item.key
    );

  return <Quiz makeDeck={makeDeck} onDone={onDone} autoVoice={autoVoice} />;
}
