import { useState } from "react";
import Quiz from "../components/Quiz";
import { BUAH } from "../lib/data";
import { P, between, nums, uniqueDeck } from "../lib/helpers";
import { sfx } from "../lib/sound";

function FruitBasket({ count, fruit }) {
  const [marked, setMarked] = useState([]);

  const toggle = (idx) => {
    setMarked((prev) => {
      const exists = prev.includes(idx);
      const next = exists ? prev.filter((x) => x !== idx) : [...prev, idx];
      sfx.pop(next.length);
      return next;
    });
  };

  return (
    <div className="w-full">
      <div className="bg-gradient-to-br from-rose-50 to-amber-50 border-2 border-rose-200 rounded-3xl p-3.5">
        <div className="flex flex-wrap justify-center gap-2">
          {Array.from({ length: count }, (_, idx) => {
            const order = marked.indexOf(idx);
            const isMarked = order !== -1;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => toggle(idx)}
                className={`relative h-12 w-12 rounded-2xl grid place-items-center text-3xl transition active:scale-90 ${
                  isMarked
                    ? "bg-emerald-200 ring-2 ring-emerald-500 scale-105"
                    : "bg-white/90 hover:bg-white shadow-sm"
                }`}
                title="Ketuk untuk menghitung"
              >
                {fruit}
                {isMarked && (
                  <span className="absolute -top-1.5 -right-1.5 h-5 min-w-[20px] px-1 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold grid place-items-center">
                    {order + 1}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
      <div className="mt-1.5 text-xs font-bold text-slate-500">
        {marked.length > 0
          ? `Kamu menghitung: ${marked.length} buah 👆`
          : "Tips: Ketuk buah satu per satu sambil berhitung!"}
      </div>
    </div>
  );
}

export default function Game({ lv, onDone, autoVoice }) {
  const max = [6, 12, 20][lv];
  const makeDeck = () =>
    uniqueDeck(
      5,
      (idx) => {
        const n = between(1, max);
        const fruit = P(BUAH);
        return {
          key: `${n}-${idx}`,
          t: "Ada berapa buah di keranjang?",
          q: <FruitBasket key={`${n}-${fruit}-${idx}`} count={n} fruit={fruit} />,
          o: nums(n, max + 3),
          a: n,
        };
      },
      (item) => item.a
    );

  return <Quiz makeDeck={makeDeck} onDone={onDone} autoVoice={autoVoice} />;
}
