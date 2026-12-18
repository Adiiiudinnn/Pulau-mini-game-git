import { STICKERS } from "../lib/data";
import { sfx } from "../lib/sound";

export default function StickerModal({ totalStars, onClose }) {
  const unlockedCount = STICKERS.filter((st) => totalStars >= st.stars).length;

  return (
    <div className="fixed inset-0 z-40 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="pop bg-gradient-to-b from-amber-50 to-white rounded-[2rem] border-4 border-amber-400 shadow-2xl max-w-xl w-full max-h-[88vh] flex flex-col overflow-hidden">
        <div className="p-5 pb-3 bg-gradient-to-r from-amber-400 to-orange-400 text-white flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-extrabold drop-shadow-sm">🧳 Peti Stiker Pulau</h2>
            <p className="text-xs font-bold text-amber-50">
              Terkumpul {unlockedCount} dari {STICKERS.length} harta karun ({totalStars} ⭐)
            </p>
          </div>
          <button
            onClick={() => { sfx.tap(); onClose(); }}
            className="h-9 w-9 rounded-full bg-white/25 hover:bg-white/40 font-extrabold text-white"
            aria-label="Tutup"
          >
            ✕
          </button>
        </div>

        <div className="p-4 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 gap-3">
          {STICKERS.map((st) => {
            const unlocked = totalStars >= st.stars;
            return (
              <div
                key={st.id}
                onClick={() => unlocked && sfx.coin()}
                className={`rounded-2xl p-3 border-2 text-center transition ${
                  unlocked
                    ? "bg-white border-amber-300 shadow-md hover:scale-[1.03] cursor-pointer"
                    : "bg-slate-100/90 border-slate-200 opacity-70"
                }`}
              >
                <div className={`text-5xl my-1 ${unlocked ? "bob" : "grayscale opacity-35"}`}>
                  {st.e}
                </div>
                <div className="font-extrabold text-sm text-slate-800">{st.name}</div>
                {unlocked ? (
                  <p className="text-[11px] font-semibold text-slate-500 mt-1 leading-snug">{st.desc}</p>
                ) : (
                  <div className="mt-1.5 inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-700 text-[11px] font-extrabold">
                    Butuh {st.stars} ⭐
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="p-4 pt-3 border-t border-amber-100 bg-white flex justify-center">
          <button
            onClick={() => { sfx.tap(); onClose(); }}
            className="w-full max-w-xs py-2.5 rounded-2xl bg-gradient-to-b from-sky-400 to-sky-600 border-b-4 border-sky-800 text-white font-extrabold active:scale-95 transition"
          >
            Kembali ke Pulau
          </button>
        </div>
      </div>
    </div>
  );
}
