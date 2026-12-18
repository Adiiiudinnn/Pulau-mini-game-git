import { useState, useEffect } from "react";
import { GAMES } from "./games";
import IslandMap from "./components/IslandMap";
import ProfileModal from "./components/ProfileModal";
import StickerModal from "./components/StickerModal";
import Confetti from "./components/Confetti";
import { STICKERS, AVATARS } from "./lib/data";
import { DEFAULT_SAVE, load, save } from "./lib/storage";
import { cfg, sfx, music } from "./lib/sound";

const LV = [
  ["🥉", "Mudah"],
  ["🥈", "Sedang"],
  ["🥇", "Sulit"],
];

function Stars({ n }) {
  return (
    <span>
      {[0, 1, 2].map((k) => (
        <span key={k} className={k < n ? "" : "grayscale opacity-35"}>
          ⭐
        </span>
      ))}
    </span>
  );
}

export default function App() {
  const [d, setD] = useState(() => ({ ...DEFAULT_SAVE, ...load() }));
  const [g, setG] = useState(null);
  const [res, setRes] = useState(null);
  const [run, setRun] = useState(0);
  const [audioReady, setAudioReady] = useState(false);
  const [modal, setModal] = useState(null); // "profile" | "stickers" | null

  const set = (patch) => setD((prev) => ({ ...prev, ...patch }));

  useEffect(() => {
    save(d);
    cfg.sfx = d.sfx;
  }, [d]);

  useEffect(() => {
    music(audioReady && d.music);
    return () => music(false);
  }, [audioReady, d.music]);

  const key = (k) => `${k}-${d.lv}`;
  const avatar = AVATARS.find((a) => a.id === d.avatar) || AVATARS[0];
  const allStars = Object.values(d.stars).reduce((a, b) => a + b, 0);

  const startGame = (idx) => {
    setG(idx);
    setRes(null);
    setRun((r) => r + 1);
  };

  const done = (sc, meta = {}) => {
    const s = sc >= 5 ? 3 : sc >= 3 ? 2 : sc >= 1 ? 1 : 0;
    const prevStars = d.stars[key(g)] || 0;
    const bestStarsForPos = Math.max(prevStars, s);
    const nextStarsMap = { ...d.stars, [key(g)]: bestStarsForPos };
    const nextTotalStars = Object.values(nextStarsMap).reduce((a, b) => a + b, 0);

    const newlyUnlocked = STICKERS.filter(
      (st) => allStars < st.stars && nextTotalStars >= st.stars
    );

    const coinsEarned = (meta.coinsEarned ?? sc * 10) + (s === 3 ? 20 : s > 0 ? 10 : 0);
    const maxStreak = meta.maxStreak ?? 0;

    set({
      stars: nextStarsMap,
      coins: (d.coins || 0) + coinsEarned,
      gamesPlayed: (d.gamesPlayed || 0) + 1,
      bestStreak: Math.max(d.bestStreak || 0, maxStreak),
    });

    setRes({ sc, s, coinsEarned, newlyUnlocked });
    if (newlyUnlocked.length > 0) {
      sfx.unlock();
    } else if (s > 0) {
      sfx.win();
    } else {
      sfx.no();
    }
  };

  const Game = g !== null ? GAMES[g].C : null;

  return (
    <div onPointerDown={() => setAudioReady(true)} className="min-h-screen relative">
      {g === null ? (
        <IslandMap
          d={d}
          set={set}
          onPlay={startGame}
          onOpenProfile={() => setModal("profile")}
          onOpenStickers={() => setModal("stickers")}
        />
      ) : (
        <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-sky-400 via-sky-200 to-amber-100 text-slate-700">
          {/* Dekorasi langit & laut latar dalam game */}
          <div className="fixed top-4 left-6 text-5xl sm:text-6xl spin-slow select-none pointer-events-none">☀️</div>
          {[0, 1, 2].map((k) => (
            <div
              key={k}
              className="fixed drift text-5xl sm:text-6xl opacity-80 select-none pointer-events-none"
              style={{
                top: `${6 + k * 10}%`,
                animationDelay: `${-k * 13}s`,
                animationDuration: `${38 + k * 9}s`,
              }}
            >
              ☁️
            </div>
          ))}

          {/* Bilah atas di dalam game */}
          <header className="relative z-10 max-w-lg mx-auto px-4 pt-4 flex items-center justify-between gap-2">
            <button
              onClick={() => { sfx.tap(); setG(null); setRes(null); }}
              className="px-4 py-2 rounded-full bg-white/90 hover:bg-white shadow font-extrabold text-sky-800 active:scale-95 transition"
            >
              ← Pulau
            </button>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => { sfx.tap(); set({ autoVoice: !d.autoVoice }); }}
                className={`h-10 px-3 rounded-full text-xs font-extrabold shadow transition ${
                  d.autoVoice ? "bg-emerald-400 text-white" : "bg-white/85 text-slate-600"
                }`}
                title="Bacakan soal otomatis"
              >
                {d.autoVoice ? "🗣️ Auto" : "🗣️ Manual"}
              </button>
              <button
                onClick={() => set({ sfx: !d.sfx })}
                className="h-10 w-10 rounded-full bg-white/85 text-lg shadow"
                aria-label="Efek suara"
              >
                {d.sfx ? "🔊" : "🔇"}
              </button>
              <button
                onClick={() => set({ music: !d.music })}
                className="h-10 w-10 rounded-full bg-white/85 text-lg shadow"
                aria-label="Musik"
              >
                {d.music ? "🎵" : "🚫"}
              </button>
            </div>
          </header>

          {/* Kartu Permainan */}
          <main className="relative z-10 max-w-lg mx-auto px-4 pt-3 pb-36">
            <div className="flex items-center justify-between mb-2.5 px-1">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{GAMES[g].e}</span>
                <div>
                  <h1 className="font-extrabold text-sky-950 text-base sm:text-lg leading-tight">
                    {GAMES[g].n}
                  </h1>
                  <div className="text-xs font-bold text-sky-800/80">
                    Pos #{g + 1} · {LV[d.lv][0]} {LV[d.lv][1]}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 shadow-xs text-xs font-extrabold text-amber-600">
                <span>{avatar.e}</span>
                <span>🪙 {d.coins || 0}</span>
              </div>
            </div>

            <div className="bg-white/95 backdrop-blur rounded-[2rem] p-5 shadow-2xl border-4 border-white">
              <div key={run}>
                <Game lv={d.lv} onDone={done} autoVoice={d.autoVoice} />
              </div>
            </div>
          </main>

          {/* Ombak laut bagian bawah */}
          <div className="fixed bottom-0 inset-x-0 h-24 bg-gradient-to-b from-cyan-300/90 to-blue-600 pointer-events-none overflow-hidden">
            <div className="text-3xl whitespace-nowrap wave">{"🌊".repeat(40)}</div>
            <div className="absolute top-3 drift text-4xl" style={{ animationDuration: "24s" }}>⛵</div>
            <div className="absolute top-7 drift text-3xl" style={{ animationDuration: "32s", animationDelay: "-10s" }}>🐬</div>
          </div>

          {/* Modal Hasil Akhir Permainan */}
          {res && (
            <div className="fixed inset-0 z-30 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-5 overflow-hidden">
              {res.s > 0 && <Confetti count={20} />}
              <div className="pop bg-white rounded-[2rem] border-4 border-amber-300 p-7 text-center max-w-sm w-full relative z-40 shadow-2xl">
                <div className="text-6xl mb-1">
                  {res.s === 3 ? "🏆" : res.s > 0 ? "🎉" : "💪"}
                </div>
                <h2 className="text-3xl font-extrabold text-sky-800">
                  {res.s === 3 ? "Luar Biasa!" : res.s > 0 ? "Bagus Sekali!" : "Ayo Semangat!"}
                </h2>
                <p className="text-4xl my-2.5">
                  <Stars n={res.s} />
                </p>
                <p className="font-extrabold text-slate-600">
                  Benar <span className="text-emerald-600">{res.sc}</span> dari 5 soal
                </p>
                <div className="inline-block mt-2 mb-4 px-4 py-1 rounded-full bg-amber-100 text-amber-800 font-extrabold text-sm">
                  +{res.coinsEarned} 🪙 Koin Pulau!
                </div>

                {res.newlyUnlocked?.length > 0 && (
                  <div className="mb-4 p-3 rounded-2xl bg-gradient-to-r from-amber-50 to-yellow-100 border-2 border-amber-300">
                    <div className="text-xs font-extrabold text-amber-800 uppercase tracking-wide">
                      🎁 Stiker Baru Terbuka!
                    </div>
                    <div className="flex justify-center gap-3 mt-1">
                      {res.newlyUnlocked.map((st) => (
                        <div key={st.id} className="flex items-center gap-1.5 font-extrabold text-slate-800">
                          <span className="text-2xl">{st.e}</span>
                          <span className="text-sm">{st.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  {g < GAMES.length - 1 && res.s > 0 && (
                    <button
                      onClick={() => { sfx.tap(); startGame(g + 1); }}
                      className="w-full py-3 rounded-2xl bg-gradient-to-b from-amber-400 to-orange-500 border-b-4 border-orange-700 text-white font-extrabold shadow-md active:scale-95 transition"
                    >
                      Lanjut ke Pos #{g + 2} ➡️
                    </button>
                  )}
                  <button
                    onClick={() => { sfx.tap(); setRes(null); setRun((r) => r + 1); }}
                    className="w-full py-3 rounded-2xl bg-gradient-to-b from-emerald-400 to-emerald-500 border-b-4 border-emerald-700 text-white font-extrabold shadow-md active:scale-95 transition"
                  >
                    🔄 Main Lagi
                  </button>
                  <button
                    onClick={() => { sfx.tap(); setG(null); setRes(null); }}
                    className="w-full py-2.5 rounded-2xl bg-slate-200 hover:bg-slate-300 text-slate-700 font-extrabold active:scale-95 transition"
                  >
                    🏝️ Kembali ke Pulau
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {modal === "profile" && (
        <ProfileModal d={d} set={set} onClose={() => setModal(null)} />
      )}
      {modal === "stickers" && (
        <StickerModal totalStars={allStars} onClose={() => setModal(null)} />
      )}
    </div>
  );
}
