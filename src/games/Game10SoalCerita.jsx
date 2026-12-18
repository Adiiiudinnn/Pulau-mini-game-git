import { useState } from "react";
import Quiz from "../components/Quiz";
import { BEND, NAMA } from "../lib/data";
import { P, between, nums, uniqueDeck } from "../lib/helpers";
import { sfx } from "../lib/sound";

function StoryCard({ text, emoji, visual }) {
  const [showHint, setShowHint] = useState(false);

  return (
    <div className="w-full">
      <div className="bg-violet-50 border-2 border-violet-200 rounded-3xl p-4">
        <div className="text-4xl mb-1.5">{emoji}</div>
        <p className="text-lg sm:text-xl font-bold text-slate-700 leading-relaxed">{text}</p>
      </div>
      {visual && (
        <div className="mt-2">
          {showHint ? (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl px-3 py-2 text-sm font-bold text-amber-900">
              {visual}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => { sfx.tap(); setShowHint(true); }}
              className="px-3 py-1 rounded-full bg-violet-100 hover:bg-violet-200 text-violet-800 text-xs font-extrabold transition"
            >
              💡 Petunjuk Cerita
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default function Game({ lv, onDone, autoVoice }) {
  const m = [6, 12, 25][lv];

  const makeDeck = () =>
    uniqueDeck(
      5,
      (idx) => {
        const n = P(NAMA);
        const [item, itemEmoji] = P(BEND);
        const k = lv === 0 ? idx % 2 : idx % 3;
        let s;
        let a;
        let visual;

        if (k === 0) {
          const x = between(2, m);
          const y = between(1, m);
          s = `${n} punya ${x} ${item}. Ibu memberi ${y} ${item} lagi. Berapa ${item} ${n} sekarang?`;
          a = x + y;
          visual = `${itemEmoji} ${x} + ${y} = ?`;
        } else if (k === 1) {
          const x = between(Math.ceil(m / 2), m);
          const y = between(1, x - 1);
          s = `${n} punya ${x} ${item}. ${n} memberi ${y} ${item} kepada adik. Berapa sisa ${item} ${n}?`;
          a = x - y;
          visual = `${itemEmoji} ${x} − ${y} = ?`;
        } else {
          const x = between(2, lv === 2 ? 9 : 5);
          const y = between(2, lv === 2 ? 9 : 5);
          s = `Ada ${x} kotak hadiah. Setiap kotak berisi ${y} ${item}. Berapa jumlah ${item} semuanya?`;
          a = x * y;
          visual = `${itemEmoji} ${x} kotak × ${y} = ?`;
        }

        return {
          key: `${k}-${a}-${item}`,
          t: "Tantangan cerita!",
          q: <StoryCard key={`${idx}-${s}`} text={s} emoji={itemEmoji} visual={visual} />,
          o: nums(a, 999, 4),
          a,
          say: s,
        };
      },
      (item) => item.key
    );

  return <Quiz makeDeck={makeDeck} onDone={onDone} autoVoice={autoVoice} />;
}
