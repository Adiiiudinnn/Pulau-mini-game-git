import { useState, useRef, useEffect, useCallback } from "react";
import { S } from "../lib/helpers";
import { sfx, speak } from "../lib/sound";

const SET = ["ABCDEFGHIJKLMNOPQRSTUVWXYZ", "abcdefghijklmnopqrstuvwxyz", "0123456789"];
const COLORS = [
  { id: "violet", label: "Ungu", hex: "#7c3aed", dot: "bg-violet-600" },
  { id: "sky", label: "Biru", hex: "#0284c7", dot: "bg-sky-600" },
  { id: "rose", label: "Merah Muda", hex: "#e11d48", dot: "bg-rose-500" },
  { id: "emerald", label: "Hijau", hex: "#059669", dot: "bg-emerald-600" },
  { id: "rainbow", label: "Pelangi", hex: "rainbow", dot: "bg-gradient-to-tr from-pink-500 via-amber-400 to-cyan-500" },
];
const RAINBOW_HUES = ["#ef4444", "#f59e0b", "#10b981", "#06b6d4", "#8b5cf6", "#ec4899"];

// Mengukur seberapa baik coretan mengikuti bentuk huruf target
function evaluateTrace(userCanvas, char) {
  const size = 300;
  const maskCanvas = document.createElement("canvas");
  maskCanvas.width = size;
  maskCanvas.height = size;
  const mctx = maskCanvas.getContext("2d");

  mctx.clearRect(0, 0, size, size);
  mctx.font = '800 215px "Baloo 2", system-ui, sans-serif';
  mctx.textAlign = "center";
  mctx.textBaseline = "middle";
  mctx.lineWidth = 26;
  mctx.strokeStyle = "#000";
  mctx.fillStyle = "#000";
  mctx.fillText(char, size / 2, size / 2 + 8);
  mctx.strokeText(char, size / 2, size / 2 + 8);

  const maskData = mctx.getImageData(0, 0, size, size).data;
  const userData = userCanvas.getContext("2d").getImageData(0, 0, size, size).data;

  let targetPixels = 0;
  let coveredPixels = 0;
  let userPixels = 0;

  for (let p = 3; p < maskData.length; p += 4) {
    const isTarget = maskData[p] > 40;
    const isDrawn = userData[p] > 40;
    if (isTarget) targetPixels += 1;
    if (isDrawn) userPixels += 1;
    if (isTarget && isDrawn) coveredPixels += 1;
  }

  const coverage = targetPixels > 0 ? coveredPixels / targetPixels : 0;
  const precision = userPixels > 0 ? coveredPixels / userPixels : 0;
  return { coverage, precision, userPixels };
}

export default function Game({ lv, onDone }) {
  const [hs] = useState(() => S(SET[lv].split("")).slice(0, 5));
  const [i, setI] = useState(0);
  const [sc, setSc] = useState(0);
  const [coins, setCoins] = useState(0);
  const [ink, setInk] = useState(false);
  const [colorId, setColorId] = useState("violet");
  const [feedback, setFeedback] = useState(null);

  const cv = useRef(null);
  const drawing = useRef(false);
  const hueStep = useRef(0);

  const clearCanvas = useCallback(() => {
    const canvas = cv.current;
    if (!canvas) return;
    const c = canvas.getContext("2d");
    c.clearRect(0, 0, 300, 300);
    c.lineWidth = 16;
    c.lineCap = "round";
    c.lineJoin = "round";
  }, []);

  useEffect(() => {
    clearCanvas();
  }, [i, clearCanvas]);

  const getPos = (e) => {
    const b = cv.current.getBoundingClientRect();
    return [((e.clientX - b.left) * 300) / b.width, ((e.clientY - b.top) * 300) / b.height];
  };

  const activeColor = () => {
    if (colorId === "rainbow") {
      const col = RAINBOW_HUES[hueStep.current % RAINBOW_HUES.length];
      hueStep.current += 1;
      return col;
    }
    return COLORS.find((c) => c.id === colorId)?.hex || "#7c3aed";
  };

  const down = (e) => {
    if (feedback?.type === "ok") return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    drawing.current = true;
    const c = cv.current.getContext("2d");
    const [x, y] = getPos(e);
    c.strokeStyle = activeColor();
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + 0.1, y);
    c.stroke();
    setInk(true);
    setFeedback(null);
  };

  const move = (e) => {
    if (!drawing.current) return;
    const c = cv.current.getContext("2d");
    const [x, y] = getPos(e);
    if (colorId === "rainbow") {
      c.strokeStyle = activeColor();
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + 0.5, y + 0.5);
      c.stroke();
    } else {
      c.lineTo(x, y);
      c.stroke();
    }
  };

  const stop = () => {
    drawing.current = false;
  };

  const handleErase = () => {
    sfx.tap();
    clearCanvas();
    setInk(false);
    setFeedback(null);
  };

  const handleCheck = () => {
    if (!ink || feedback?.type === "ok") return;
    const { coverage, precision } = evaluateTrace(cv.current, hs[i]);

    // Memastikan anak benar-benar menelusuri garis huruf
    if (coverage >= 0.28 && precision >= 0.32) {
      const great = coverage >= 0.45 && precision >= 0.5;
      const earned = great ? 15 : 10;
      sfx.ok(great ? 2 : 1);
      const nextScore = sc + 1;
      const nextCoins = coins + earned;
      setSc(nextScore);
      setCoins(nextCoins);
      setFeedback({
        type: "ok",
        msg: great
          ? `🌟 Rapi sekali! +${earned} 🪙`
          : `👍 Bagus! Lanjut berikutnya +${earned} 🪙`,
      });
      setTimeout(() => {
        if (i === hs.length - 1) {
          onDone(nextScore, { coinsEarned: nextCoins, maxStreak: nextScore });
          return;
        }
        setI((prev) => prev + 1);
        setInk(false);
        setFeedback(null);
      }, 950);
    } else {
      sfx.no();
      setFeedback({
        type: "retry",
        msg: "✏️ Coba tebalkan mengikuti garis bayangan hurufnya ya!",
      });
    }
  };

  return (
    <div className="text-center">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-1.5 flex-1">
          {hs.map((_, k) => (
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

      <div className="flex items-center justify-center gap-2">
        <h2 className="text-xl sm:text-2xl font-extrabold text-sky-800">
          Tulis "{hs[i]}" ({i + 1}/5)
        </h2>
        <button
          type="button"
          onClick={() => { sfx.tap(); speak(hs[i]); }}
          className="px-3 py-1 rounded-full bg-sky-100 hover:bg-sky-200 text-sky-700 text-xs font-extrabold active:scale-95 transition"
          title="Dengarkan huruf"
        >
          🔊
        </button>
      </div>
      <p className="text-xs font-bold text-slate-500 mb-3">
        Ikuti bayangan huruf di papan tulis dengan jari atau mouse!
      </p>

      {/* Pilihan warna kuas */}
      <div className="flex justify-center gap-2 mb-3">
        {COLORS.map((col) => (
          <button
            key={col.id}
            type="button"
            onClick={() => { sfx.tap(); setColorId(col.id); }}
            aria-label={`Warna ${col.label}`}
            title={col.label}
            className={`h-8 w-8 rounded-full ${col.dot} border-2 transition ${
              colorId === col.id ? "border-slate-800 scale-115 shadow-md" : "border-white opacity-75"
            }`}
          />
        ))}
      </div>

      {/* Papan Kanvas Menulis */}
      <div className="relative mx-auto w-68 h-68 sm:w-72 sm:h-72 bg-gradient-to-b from-violet-50/50 to-white rounded-3xl border-4 border-violet-300 shadow-inner overflow-hidden">
        {/* Garis bantu buku tulis halus */}
        <div className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-violet-200/70 pointer-events-none" />
        <div className="absolute inset-y-0 left-1/2 border-l-2 border-dashed border-violet-200/60 pointer-events-none" />

        {/* Huruf bayangan */}
        <div className="absolute inset-0 flex items-center justify-center text-[215px] leading-none font-extrabold text-slate-200/90 select-none pointer-events-none">
          {hs[i]}
        </div>

        <canvas
          ref={cv}
          width={300}
          height={300}
          className="absolute inset-0 w-full h-full cursor-crosshair"
          style={{ touchAction: "none" }}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={stop}
          onPointerCancel={stop}
          onPointerLeave={stop}
        />
      </div>

      <div className="flex justify-center gap-3 mt-4">
        <button
          type="button"
          onClick={handleErase}
          className="px-5 py-2.5 rounded-2xl bg-slate-200 hover:bg-slate-300 border-b-4 border-slate-400 font-extrabold text-slate-700 active:scale-95 transition"
        >
          🧽 Hapus
        </button>
        <button
          type="button"
          disabled={!ink || feedback?.type === "ok"}
          onClick={handleCheck}
          className="px-6 py-2.5 rounded-2xl bg-gradient-to-b from-emerald-400 to-emerald-500 border-b-4 border-emerald-700 font-extrabold text-white disabled:opacity-35 active:scale-95 transition shadow"
        >
          Periksa ✅
        </button>
      </div>

      <p className={`mt-3 text-sm font-extrabold min-h-[24px] ${
        feedback?.type === "ok" ? "text-emerald-600" : feedback?.type === "retry" ? "text-rose-600" : "text-slate-400"
      }`}>
        {feedback ? feedback.msg : "Gunakan warna favoritmu untuk menulis!"}
      </p>
    </div>
  );
}
