import { useState } from "react";
import { pool } from "../lib/data";
import { S, uniqueDeck } from "../lib/helpers";
import { sfx, speak } from "../lib/sound";

const makeDeck = (lv) => {
  const pl = S(pool(lv));
  return uniqueDeck(
    5,
    (idx) => {
      const [e, w] = pl[idx % pl.length];
      let t;
      let guard = 0;
      do {
        t = S(w.split(""));
        guard += 1;
      } while (t.join("") === w && guard < 12);
      return { e, w, t };
    },
    (item) => item.w
  );
};

export default function Game({ lv, onDone }) {
  const [deck] = useState(() => makeDeck(lv));
  const [i, setI] = useState(0);
  const [sc, setSc] = useState(0);
  const [coins, setCoins] = useState(0);
  const [pl, setPl] = useState([]);
  const [st, setSt] = useState("");
  const [miss, setMiss] = useState(false);

  const r = deck[i];

  const checkWord = (nextPl) => {
    if (nextPl.length < r.w.length) return;
    const ok = nextPl.map((x) => r.t[x]).join("") === r.w;
    setSt(ok ? "ok" : "no");
    if (ok) {
      sfx.ok(1);
    } else {
      sfx.no();
    }
    const gained = ok && !miss ? 15 : ok ? 5 : 0;
    const ns = sc + (ok && !miss ? 1 : 0);
    const nc = coins + gained;

    setTimeout(() => {
      if (!ok) {
        setMiss(true);
        setPl([]);
        setSt("");
        return;
      }
      setSc(ns);
      setCoins(nc);
      if (i === deck.length - 1) {
        onDone(ns, { coinsEarned: nc, maxStreak: ns });
        return;
      }
      setI((prev) => prev + 1);
      setPl([]);
      setSt("");
      setMiss(false);
    }, 950);
  };

  const tapTile = (k) => {
    if (st || pl.includes(k)) return;
    sfx.tap();
    const nextPl = [...pl, k];
    setPl(nextPl);
    checkWord(nextPl);
  };

  // Ketuk kotak jawaban untuk membatalkan huruf tersebut saja
  const removeSlot = (slotIdx) => {
    if (st || pl[slotIdx] === undefined) return;
    sfx.tap();
    setPl((prev) => prev.filter((_, idx) => idx !== slotIdx));
  };

  // Tombol bantuan mengisi 1 huruf berikutnya yang benar
  const giveHint = () => {
    if (st || pl.length >= r.w.length) return;
    const targetChar = r.w[pl.length];
    const matchIdx = r.t.findIndex((ch, idx) => ch === targetChar && !pl.includes(idx));
    if (matchIdx === -1) return;
    sfx.coin();
    setMiss(true);
    const nextPl = [...pl, matchIdx];
    setPl(nextPl);
    checkWord(nextPl);
  };

  return (
    <div className="text-center">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-1.5 flex-1">
          {deck.map((_, k) => (
            <span
              key={k}
              className={`h-3 flex-1 rounded-full ${
                k < i ? "bg-emerald-400" : k === i ? "bg-amber-400" : "bg-slate-200"
              }`}
            />
          ))}
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-700 text-xs font-extrabold">
          🪙 {coins}
        </span>
      </div>

      <h2 className="text-xl sm:text-2xl font-extrabold text-sky-800">
        Susun huruf menjadi kata! ({i + 1}/5)
      </h2>

      <div className="my-3 inline-flex flex-col items-center">
        <div className="h-28 w-28 rounded-3xl bg-gradient-to-br from-amber-50 to-orange-50 border-4 border-amber-200 grid place-items-center shadow-inner">
          <span className="text-7xl bob">{r.e}</span>
        </div>
        <button
          type="button"
          onClick={() => { sfx.tap(); speak(r.w); }}
          className="mt-2 px-3.5 py-1 rounded-full bg-sky-100 hover:bg-sky-200 text-sky-700 text-xs font-extrabold active:scale-95 transition"
        >
          🔊 Dengar Kata
        </button>
      </div>

      {/* Kotak Slot Huruf */}
      <div className="flex justify-center gap-1.5 mb-5 flex-wrap">
        {r.w.split("").map((_, k) => {
          const filled = pl[k] !== undefined;
          return (
            <button
              key={k}
              type="button"
              onClick={() => removeSlot(k)}
              disabled={!filled || Boolean(st)}
              className={`h-13 w-10 sm:h-14 sm:w-12 rounded-xl border-3 flex items-center justify-center text-2xl sm:text-3xl font-extrabold transition ${
                st === "ok"
                  ? "bg-emerald-200 border-emerald-500 text-emerald-900 scale-105"
                  : st === "no"
                  ? "bg-rose-200 border-rose-500 text-rose-900 shake"
                  : filled
                  ? "bg-sky-50 border-sky-400 text-sky-900 hover:bg-rose-50 cursor-pointer"
                  : "border-dashed border-sky-300 bg-white text-slate-300"
              }`}
              title={filled ? "Ketuk untuk lepas huruf" : ""}
            >
              {filled ? r.t[pl[k]] : "•"}
            </button>
          );
        })}
      </div>

      {/* Pilihan Huruf */}
      <div className="flex justify-center gap-2 flex-wrap">
        {r.t.map((c, k) => (
          <button
            key={k}
            type="button"
            disabled={pl.includes(k) || Boolean(st)}
            onClick={() => tapTile(k)}
            className="h-13 w-11 sm:h-14 sm:w-12 rounded-xl bg-gradient-to-b from-amber-200 to-amber-400 border-b-4 border-amber-600 text-2xl sm:text-3xl font-extrabold text-amber-950 shadow disabled:opacity-20 active:scale-90 transition"
          >
            {c}
          </button>
        ))}
      </div>

      <div className="flex justify-center gap-2 mt-5">
        <button
          type="button"
          onClick={() => { sfx.tap(); if (!st) setPl([]); }}
          className="px-4 py-2 rounded-full bg-slate-200 hover:bg-slate-300 font-extrabold text-sm text-slate-700 active:scale-95 transition"
        >
          ↺ Ulangi
        </button>
        <button
          type="button"
          onClick={giveHint}
          className="px-4 py-2 rounded-full bg-amber-100 hover:bg-amber-200 font-extrabold text-sm text-amber-800 active:scale-95 transition"
        >
          💡 Bantuan Huruf
        </button>
      </div>

      <p className="mt-3 font-extrabold h-6 text-sm">
        {st === "ok" ? (
          <span className="text-emerald-600">🎉 Benar! Kata "{r.w}" tersusun rapi!</span>
        ) : st === "no" ? (
          <span className="text-rose-600">Belum tepat, coba susun lagi ya!</span>
        ) : (
          <span className="text-slate-400 text-xs">Ketuk kotak jawaban jika ingin melepas huruf</span>
        )}
      </p>
    </div>
  );
}
