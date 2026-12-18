import { useState } from "react";
import { AVATARS } from "../lib/data";
import { sfx } from "../lib/sound";

export default function ProfileModal({ d, set, onClose }) {
  const [name, setName] = useState(d.playerName || "Petualang");
  const [avatar, setAvatar] = useState(d.avatar || "lion");

  const saveProfile = () => {
    sfx.ok(1);
    set({
      playerName: name.trim() || "Petualang",
      avatar,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-40 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="pop bg-white rounded-[2rem] border-4 border-sky-300 shadow-2xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-extrabold text-sky-800">🧭 Profil Petualang</h2>
          <button
            onClick={() => { sfx.tap(); onClose(); }}
            className="h-9 w-9 rounded-full bg-slate-100 hover:bg-slate-200 font-extrabold text-slate-600"
            aria-label="Tutup"
          >
            ✕
          </button>
        </div>

        <label className="block text-sm font-bold text-slate-600 mb-1">Nama Kamu</label>
        <input
          type="text"
          maxLength={16}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Tulis namamu..."
          className="w-full px-4 py-2.5 rounded-2xl border-2 border-sky-200 focus:border-sky-500 outline-none text-lg font-bold text-slate-700 mb-4"
        />

        <p className="text-sm font-bold text-slate-600 mb-2">Pilih Teman Petualangan</p>
        <div className="grid grid-cols-3 gap-2.5 mb-5">
          {AVATARS.map((av) => {
            const active = avatar === av.id;
            return (
              <button
                key={av.id}
                type="button"
                onClick={() => { sfx.tap(); setAvatar(av.id); }}
                className={`rounded-2xl p-3 border-3 transition text-center ${
                  active
                    ? "border-amber-400 bg-amber-50 scale-[1.03] shadow-md"
                    : "border-slate-200 bg-slate-50 hover:border-sky-300"
                }`}
              >
                <div className={`mx-auto h-12 w-12 rounded-full bg-gradient-to-br ${av.bg} grid place-items-center text-3xl shadow-inner`}>
                  {av.e}
                </div>
                <div className="text-xs font-extrabold text-slate-700 mt-1.5 leading-tight">{av.name}</div>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-2 text-center bg-sky-50 rounded-2xl p-3 mb-5 border border-sky-100">
          <div>
            <div className="text-xs font-bold text-slate-500">Koin Pulau</div>
            <div className="text-lg font-extrabold text-amber-600">🪙 {d.coins || 0}</div>
          </div>
          <div>
            <div className="text-xs font-bold text-slate-500">Main Selesai</div>
            <div className="text-lg font-extrabold text-sky-700">🎮 {d.gamesPlayed || 0}</div>
          </div>
          <div>
            <div className="text-xs font-bold text-slate-500">Kombo Terbaik</div>
            <div className="text-lg font-extrabold text-orange-600">🔥 {d.bestStreak || 0}x</div>
          </div>
        </div>

        <button
          onClick={saveProfile}
          className="w-full py-3 rounded-2xl bg-gradient-to-b from-emerald-400 to-emerald-500 border-b-4 border-emerald-700 text-white text-lg font-extrabold shadow-lg active:scale-95 transition"
        >
          Simpan Petualang ✨
        </button>
      </div>
    </div>
  );
}
