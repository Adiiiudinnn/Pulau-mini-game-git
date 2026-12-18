import { useState } from "react";
import Quiz from "../components/Quiz";
import { between, nums, uniqueDeck } from "../lib/helpers";
import { sfx } from "../lib/sound";

function AddVisual({ a, b, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);
  const canShow = a <= 12 && b <= 12;

  return (
    <div className="w-full">
      <div className="text-5xl sm:text-6xl font-black text-slate-800 tracking-tight mb-2">
        <span className="text-emerald-600">{a}</span> + <span className="text-amber-500">{b}</span> = ?
      </div>
      {canShow && (
        open ? (
          <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-2.5 flex items-center justify-center gap-3 flex-wrap">
            <div className="flex flex-wrap justify-center gap-1 max-w-[140px]">
              {Array.from({ length: a }, (_, k) => (
                <span key={k} className="text-lg leading-none">🍏</span>
              ))}
            </div>
            <span className="font-black text-emerald-700 text-xl">+</span>
            <div className="flex flex-wrap justify-center gap-1 max-w-[140px]">
              {Array.from({ length: b }, (_, k) => (
                <span key={k} className="text-lg leading-none">🍊</span>
              ))}
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => { sfx.tap(); setOpen(true); }}
            className="px-3 py-1 rounded-full bg-emerald-100 hover:bg-emerald-200 text-emerald-800 text-xs font-extrabold transition"
          >
            💡 Lihat Bantuan Gambar
          </button>
        )
      )}
    </div>
  );
}

export default function Game({ lv, onDone, autoVoice }) {
  const max = [5, 10, 20][lv];
  const makeDeck = () =>
    uniqueDeck(
      5,
      (idx) => {
        const a = between(1, max);
        const b = between(1, max);
        const ans = a + b;
        return {
          key: `${a}+${b}`,
          t: "Berapa hasil penjumlahannya?",
          q: <AddVisual key={`${a}-${b}-${idx}`} a={a} b={b} defaultOpen={lv === 0} />,
          o: nums(ans, 999, Math.max(3, Math.min(8, Math.ceil(ans / 4)))),
          a: ans,
          say: `${a} ditambah ${b} sama dengan berapa?`,
        };
      },
      (item) => item.key
    );

  return <Quiz makeDeck={makeDeck} onDone={onDone} autoVoice={autoVoice} />;
}
