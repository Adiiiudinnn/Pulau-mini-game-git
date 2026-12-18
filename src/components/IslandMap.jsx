import { GAMES } from "../games";
import { AVATARS, STICKERS } from "../lib/data";
import { R } from "../lib/helpers";
import { sfx } from "../lib/sound";

// Kurva Catmull-Rom mulus melewati titik-titik
const smooth = (pts, closed = false) => {
  const n = pts.length;
  const g = (i) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${g(0)}`;
  for (let i = 0; i < (closed ? n : n - 1); i += 1) {
    const a = g(i - 1);
    const b = g(i);
    const c = g(i + 1);
    const e = g(i + 2);
    d += `C${b[0] + (c[0] - a[0]) / 6},${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6},${c[1] - (e[1] - b[1]) / 6} ${c}`;
  }
  return d + (closed ? "Z" : "");
};

const SHORE = [
  [145, 310], [165, 175], [295, 78], [455, 48], [620, 68], [775, 118],
  [875, 235], [895, 385], [815, 515], [645, 558], [475, 540], [325, 530],
  [195, 478], [130, 398],
];
const grow = (k) => SHORE.map(([x, y]) => [510 + (x - 510) * k, 300 + (y - 300) * k]);
const NODES = [
  [215, 435], [158, 305], [250, 165], [415, 118], [468, 275],
  [645, 145], [785, 240], [805, 405], [635, 478], [460, 428],
];
const RIVER = smooth([[408, 62], [398, 175], [525, 235], [600, 320], [562, 425], [595, 542]]);
const LV_META = [
  { label: "Mudah", icon: "🥉", badge: "bg-emerald-400" },
  { label: "Sedang", icon: "🥈", badge: "bg-sky-400" },
  { label: "Sulit", icon: "🥇", badge: "bg-amber-400" },
];

export default function IslandMap({ d, set, onPlay, onOpenProfile, onOpenStickers }) {
  const key = (k) => `${k}-${d.lv}`;
  const got = (lv) => GAMES.filter((_, k) => d.stars[`${k}-${lv}`]).length;
  const firstOpen = GAMES.findIndex((_, k) => !d.stars[key(k)]);
  const next = firstOpen === -1 ? 0 : firstOpen;
  const levelStars = GAMES.reduce((a, _, k) => a + (d.stars[key(k)] || 0), 0);
  const allStars = Object.values(d.stars).reduce((a, b) => a + b, 0);
  const unlockedStickers = STICKERS.filter((st) => allStars >= st.stars).length;
  const avatar = AVATARS.find((a) => a.id === d.avatar) || AVATARS[0];

  const playRandom = () => {
    sfx.tap();
    onPlay(R(GAMES.length));
  };

  return (
    <div className="min-h-screen relative flex flex-col bg-[radial-gradient(circle_at_50%_40%,#67e8f9,#0ea5e9_62%,#0369a1)] text-slate-700 overflow-x-hidden">
      {/* Latar ombak laut SVG */}
      <svg className="fixed inset-0 w-full h-full pointer-events-none opacity-60">
        <defs>
          <pattern id="wv" width="72" height="36" patternUnits="userSpaceOnUse">
            <path d="M0 18q18-12 36 0t36 0" fill="none" stroke="#fff" strokeOpacity=".26" strokeWidth="2.5" />
            <animateTransform attributeName="patternTransform" type="translate" from="0 0" to="72 0" dur="6s" repeatCount="indefinite" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#wv)" />
      </svg>

      {/* Dekorasi langit */}
      <div className="fixed top-14 left-6 text-5xl sm:text-6xl spin-slow select-none pointer-events-none opacity-90">☀️</div>
      <div className="fixed top-16 drift text-5xl opacity-75 select-none pointer-events-none" style={{ animationDelay: "-8s" }}>☁️</div>
      <div className="fixed top-28 drift text-4xl opacity-65 select-none pointer-events-none" style={{ animationDelay: "-24s", animationDuration: "52s" }}>☁️</div>

      {/* Bilah HUD Atas */}
      <header className="relative z-20 max-w-6xl w-full mx-auto px-3 sm:px-5 pt-3 flex flex-wrap items-center justify-between gap-2">
        {/* Kiri: Profil Petualang & Mata Uang */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => { sfx.tap(); onOpenProfile(); }}
            className="flex items-center gap-2 pl-1.5 pr-3.5 py-1.5 rounded-full bg-white/90 hover:bg-white border-2 border-white shadow-lg active:scale-95 transition"
          >
            <span className={`h-9 w-9 rounded-full bg-gradient-to-br ${avatar.bg} grid place-items-center text-xl shadow-inner`}>
              {avatar.e}
            </span>
            <div className="text-left leading-tight">
              <div className="text-xs font-extrabold text-sky-900">{d.playerName || "Petualang"}</div>
              <div className="text-[10px] font-bold text-sky-600">Ganti Teman ▾</div>
            </div>
          </button>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 shadow-md font-extrabold text-sm">
            <span className="text-amber-600" title="Total bintang semua level">⭐ {allStars}/90</span>
            <span className="text-slate-300">|</span>
            <span className="text-yellow-600" title="Koin Pulau">🪙 {d.coins || 0}</span>
          </div>

          <button
            onClick={() => { sfx.tap(); onOpenStickers(); }}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-b from-amber-300 to-amber-500 border-b-3 border-amber-700 text-amber-950 font-extrabold text-sm shadow-md active:scale-95 transition"
          >
            <span>🧳</span>
            <span>Stiker</span>
            <span className="px-1.5 py-0.2 rounded-full bg-white/80 text-xs">{unlockedStickers}/{STICKERS.length}</span>
          </button>
        </div>

        {/* Kanan: Kontrol Suara & Musik */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => set({ sfx: !d.sfx })}
            className={`h-10 px-3 rounded-full font-bold text-sm shadow-md transition active:scale-95 ${
              d.sfx ? "bg-white/90 text-sky-800" : "bg-slate-200/80 text-slate-500"
            }`}
            aria-label="Efek suara"
            title="Efek Suara"
          >
            {d.sfx ? "🔊" : "🔇"}
          </button>
          <button
            onClick={() => set({ music: !d.music })}
            className={`h-10 px-3 rounded-full font-bold text-sm shadow-md transition active:scale-95 ${
              d.music ? "bg-white/90 text-sky-800" : "bg-slate-200/80 text-slate-500"
            }`}
            aria-label="Musik"
            title="Musik Pulau"
          >
            {d.music ? "🎵" : "🚫"}
          </button>
        </div>
      </header>

      {/* Judul & Pemilih Tingkat Kesulitan */}
      <div className="relative z-10 max-w-5xl w-full mx-auto px-3 mt-1.5 flex flex-col md:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl border-3 border-amber-900 bg-gradient-to-b from-amber-500 to-amber-800 px-4 py-1 text-white font-extrabold text-lg sm:text-xl whitespace-nowrap shadow-lg">
            🏝️ Pulau Mini Game
          </div>
          <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 text-xs font-bold text-sky-900 shadow">
            <span>{avatar.e}</span>
            <span>"{avatar.cheer}"</span>
          </div>
        </div>

        {/* Pemilih Level */}
        <div className="flex items-center gap-1.5 bg-sky-950/35 backdrop-blur-sm p-1.5 rounded-2xl shadow-inner">
          {LV_META.map((m, lv) => {
            const active = d.lv === lv;
            return (
              <button
                key={lv}
                onClick={() => { sfx.tap(); set({ lv }); }}
                className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-extrabold text-xs sm:text-sm transition ${
                  active
                    ? "bg-gradient-to-b from-amber-300 to-amber-400 text-amber-950 shadow ring-2 ring-white"
                    : "text-white/90 hover:bg-white/15"
                }`}
              >
                <span>{m.icon}</span>
                <span>{m.label}</span>
                <span className={`px-1.5 rounded-full text-[11px] ${active ? "bg-white/75 text-amber-900" : "bg-black/25 text-white"}`}>
                  {got(lv)}/10
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Peta Pulau Desktop & Tablet Besar (md ke atas) */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-3 py-1">
        <div className="hidden md:block relative w-[min(94vw,calc((100vh-195px)*5/3))] max-w-[920px] aspect-[5/3] select-none">
          <svg viewBox="0 0 1000 600" className="w-full h-full drop-shadow-2xl">
            <defs>
              <linearGradient id="gr" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#bef264" />
                <stop offset="0.55" stopColor="#4ade80" />
                <stop offset="1" stopColor="#22c55e" />
              </linearGradient>
              <linearGradient id="sand" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fef08a" />
                <stop offset="1" stopColor="#fcd34d" />
              </linearGradient>
            </defs>

            {/* Laguna dangkal */}
            <path d={smooth(grow(1.13), true)} fill="#a5f3fc" opacity=".52" />
            {/* Pantai pasir */}
            <path d={smooth(grow(1.03), true)} fill="url(#sand)" stroke="#f59e0b" strokeWidth="5" />
            {/* Bukit hijau utama */}
            <path d={smooth(grow(0.93), true)} fill="url(#gr)" stroke="#16a34a" strokeWidth="5" />
            {/* Bukit kecil dekorasi */}
            <ellipse cx="345" cy="255" rx="75" ry="42" fill="#86efac" opacity="0.45" />
            <ellipse cx="670" cy="315" rx="85" ry="48" fill="#86efac" opacity="0.4" />

            {/* Sungai biru */}
            <path d={RIVER} fill="none" stroke="#0284c7" strokeWidth="28" strokeLinecap="round" />
            <path d={RIVER} fill="none" stroke="#7dd3fc" strokeWidth="14" strokeLinecap="round" />

            {/* Jembatan kayu kecil di atas sungai */}
            <rect x="498" y="218" width="44" height="28" rx="6" transform="rotate(-18 520 232)" fill="#b45309" stroke="#78350f" strokeWidth="3" />

            {/* Jalur petualangan (putih dasar) */}
            <path d={smooth(NODES)} fill="none" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="8" strokeDasharray="14 14" strokeLinecap="round" />

            {/* Jalur emas untuk segmen yang sudah ditempuh */}
            {NODES.slice(0, -1).map((pt, idx) => {
              const cleared = (d.stars[key(idx)] || 0) > 0;
              if (!cleared) return null;
              const nxt = NODES[idx + 1];
              return (
                <line
                  key={idx}
                  x1={pt[0]}
                  y1={pt[1]}
                  x2={nxt[0]}
                  y2={nxt[1]}
                  stroke="#fbbf24"
                  strokeWidth="7"
                  strokeLinecap="round"
                  opacity="0.9"
                />
              );
            })}
          </svg>

          {/* Elemen alam dekoratif */}
          {[
            ["🌴", 32, 52], ["🌴", 58, 35], ["🌴", 72, 65], ["🌴", 19, 77],
            ["🌺", 29, 39], ["🌺", 62, 49], ["🦋", 48, 22], ["🦋", 74, 30],
            ["🐢", 92, 58], ["🦀", 25, 88], ["🐚", 17, 92], ["⛵", 91, 82], ["🐬", 94, 20],
          ].map(([e, x, y], idx) => (
            <span
              key={idx}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none bob text-2xl lg:text-4xl"
              style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${idx * 0.28}s` }}
            >
              {e}
            </span>
          ))}

          {/* 10 Node Pulau Mini Game */}
          {NODES.map(([x, y], k) => {
            const g = GAMES[k];
            const s = d.stars[key(k)] || 0;
            const cur = k === next;
            return (
              <button
                key={k}
                onClick={() => { sfx.tap(); onPlay(k); }}
                aria-label={`${g.n}, ${s} bintang`}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group focus:outline-none z-10"
                style={{ left: `${x / 10}%`, top: `${y / 6}%` }}
              >
                {/* Avatar pemain di pos aktif */}
                {cur && (
                  <div className="absolute -top-10 flex flex-col items-center pointer-events-none">
                    <div className="px-2 py-0.5 rounded-full bg-yellow-300 text-amber-950 text-[10px] font-extrabold shadow whitespace-nowrap">
                      Ayo main!
                    </div>
                    <div className="text-2xl lg:text-3xl bob drop-shadow-md -mt-0.5">{avatar.e}</div>
                  </div>
                )}

                {/* Bintang */}
                <span className="flex gap-0.5 -mb-1 text-xs lg:text-sm drop-shadow">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className={i < s ? "" : "grayscale opacity-45"}>⭐</span>
                  ))}
                </span>

                {/* Ikon Game */}
                <span
                  className="bob text-3xl lg:text-4xl drop-shadow-lg group-hover:scale-115 group-active:scale-90 transition-transform"
                  style={{ animationDelay: `${k * 0.2}s` }}
                >
                  {g.e}
                </span>

                {/* Nomor Pos */}
                <span
                  className={`h-7 w-7 lg:h-8 lg:w-8 text-xs lg:text-sm grid place-items-center rounded-full border-[3px] border-white font-extrabold text-white shadow-lg transition-transform group-hover:scale-110 ${
                    s === 3
                      ? "bg-gradient-to-b from-amber-300 to-amber-500"
                      : cur
                      ? "bg-gradient-to-b from-emerald-400 to-emerald-600 glow-pulse"
                      : "bg-gradient-to-b from-sky-400 to-sky-600"
                  }`}
                >
                  {k + 1}
                </span>

                {/* Nama Game */}
                <span className="mt-0.5 px-2 py-0.5 rounded-full bg-slate-900/70 group-hover:bg-slate-900/90 text-white text-[10px] lg:text-[11px] font-bold whitespace-nowrap shadow">
                  {g.n}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tampilan Mobile & Tablet Kecil Ramah Jempol (< md) */}
        <div className="md:hidden w-full max-w-lg space-y-2.5 my-2">
          <div className="bg-white/85 backdrop-blur rounded-3xl p-3 flex items-center gap-3 shadow-lg border-2 border-white">
            <div className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${avatar.bg} grid place-items-center text-3xl shrink-0`}>
              {avatar.e}
            </div>
            <div className="flex-1">
              <div className="text-xs font-extrabold text-sky-900">{avatar.name}</div>
              <div className="text-xs font-semibold text-slate-600">"{avatar.cheer}"</div>
            </div>
            <div className="text-right shrink-0">
              <div className="text-xs font-extrabold text-amber-600">⭐ {levelStars}/30</div>
              <div className="text-[10px] font-bold text-slate-400">Level ini</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {GAMES.map((g, k) => {
              const s = d.stars[key(k)] || 0;
              const cur = k === next;
              return (
                <button
                  key={k}
                  onClick={() => { sfx.tap(); onPlay(k); }}
                  className={`relative rounded-3xl bg-gradient-to-br ${g.c} p-3.5 text-white text-left shadow-lg border-b-4 border-black/20 active:scale-95 transition ${
                    cur ? "ring-4 ring-yellow-300" : ""
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span className="text-3xl bob" style={{ animationDelay: `${k * 0.15}s` }}>{g.e}</span>
                    <span className="px-2 py-0.5 rounded-full bg-black/20 text-[11px] font-extrabold">#{k + 1}</span>
                  </div>
                  <div className="font-extrabold text-sm leading-tight mt-2 min-h-[34px]">{g.n}</div>
                  <div className="mt-1 text-xs">
                    {[0, 1, 2].map((i) => (
                      <span key={i} className={i < s ? "" : "opacity-35 grayscale"}>⭐</span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </main>

      {/* Footer Aksi */}
      <footer className="relative z-20 max-w-4xl w-full mx-auto px-4 pb-3 pt-1 flex items-center justify-center gap-3">
        <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/85 font-extrabold text-amber-600 shadow">
          <span>⭐ Level {LV_META[d.lv].label}:</span>
          <span>{levelStars} / 30</span>
        </div>

        <button
          onClick={() => { sfx.tap(); onPlay(next); }}
          className="px-8 py-2.5 rounded-2xl border-b-4 border-amber-800 bg-gradient-to-b from-yellow-300 via-amber-400 to-orange-500 text-xl sm:text-2xl font-extrabold text-white shadow-xl active:scale-95 transition hover:brightness-105"
          style={{ textShadow: "0 2px 0 #92400e" }}
        >
          🚀 LANJUT POS #{next + 1}
        </button>

        <button
          onClick={playRandom}
          className="px-4 py-2.5 rounded-2xl border-b-4 border-violet-800 bg-gradient-to-b from-violet-400 to-purple-600 text-sm sm:text-base font-extrabold text-white shadow-lg active:scale-95 transition hover:brightness-105"
          title="Main game acak"
        >
          🎲 Acak
        </button>
      </footer>
    </div>
  );
}
