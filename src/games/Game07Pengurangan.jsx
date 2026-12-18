import { useState } from "react";
import Quiz from "../components/Quiz";
import { between, nums, uniqueDeck } from "../lib/helpers";
import { sfx } from "../lib/sound";

function SubVisual({ a, b, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);
  const canShow = a <= 20;

  return (
    <div className="w-full">
      <div className="text-5xl sm:text-6xl font-black text-slate-800 tracking-tight mb-2">
        <span className="text-sky-600">{a}</span> − <span className="text-rose-500">{b}</span> = ?
      </div>
      {canShow && (
        open ? (
          <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-2.5 flex flex-wrap justify-center gap-1.5">
            {Array.from({ length: a }, (_, k) => {
              const taken = k >= a - b;
              return (
                <span
                  key={k}
                  className={`text-xl leading-none transition ${
                    taken ? "opacity-25 grayscale line-through scale-90" : ""
                  }`}
                >
                  ⭐
                </span>
              );
            })}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => { sfx.tap(); setOpen(true); }}
            className="px-3 py-1 rounded-full bg-sky-100 hover:bg-sky-200 text-sky-800 text-xs font-extrabold transition"
          >
            💡 Lihat Bantuan Gambar
          </button>
        )
      )}
    </div>
  );
}

export default function Game({ lv, onDone, autoVoice }) {
  const max = [10, 20, 50][lv];
  const makeDeck = () =>
    uniqueDeck(
      5,
      (idx) => {
        const a = between(Math.ceil(max / 2), max);
        const b = between(1, a);
        const ans = a - b;
        return {
          key: `${a}-${b}`,
          t: "Berapa sisa pengurangannya?",
          q: <SubVisual key={`${a}-${b}-${idx}`} a={a} b={b} defaultOpen={lv === 0} />,
          o: nums(ans, 999, Math.max(3, Math.min(8, Math.ceil(Math.max(4, ans) / 4)))),
          a: ans,
          say: `${a} dikurangi ${b} sama dengan berapa?`,
        };
      },
      (item) => item.key
    );

  return <Quiz makeDeck={makeDeck} onDone={onDone} autoVoice={autoVoice} />;
}
