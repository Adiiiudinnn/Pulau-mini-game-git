// Semua suara & musik dibuat dengan Web Audio API, tanpa file audio eksternal.
export const cfg = { sfx: true, voice: true };

let ctx = null;
let timer = null;
let step = 0;

const getCtx = () => {
  if (typeof window === "undefined") return null;
  ctx ||= new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  return ctx;
};

const tone = (freq, delay = 0, dur = 0.16, type = "sine", vol = 0.14) => {
  try {
    const c = getCtx();
    if (!c) return;
    const osc = c.createOscillator();
    const gain = c.createGain();
    const t = c.currentTime + delay;
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    osc.connect(gain).connect(c.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  } catch {
    // Abaikan jika audio diblokir browser
  }
};

const guard = (fn) => (...args) => {
  if (cfg.sfx) fn(...args);
};

export const sfx = {
  tap: guard(() => tone(560, 0, 0.07, "triangle", 0.11)),
  pop: guard((n = 0) => tone(420 + Math.min(n, 14) * 32, 0, 0.11, "triangle", 0.13)),
  ok: guard((streak = 1) => {
    const boost = Math.min(streak - 1, 5) * 40;
    tone(523 + boost, 0, 0.14, "triangle", 0.15);
    tone(659 + boost, 0.07, 0.16, "triangle", 0.15);
    tone(784 + boost, 0.14, 0.22, "sine", 0.16);
  }),
  no: guard(() => {
    tone(260, 0, 0.14, "triangle", 0.12);
    tone(195, 0.1, 0.22, "sine", 0.12);
  }),
  coin: guard(() => {
    tone(988, 0, 0.08, "sine", 0.11);
    tone(1319, 0.07, 0.18, "sine", 0.12);
  }),
  win: guard(() => {
    [523, 659, 784, 1047, 1319].forEach((f, i) => {
      tone(f, i * 0.09, 0.28, "triangle", 0.15);
    });
  }),
  unlock: guard(() => {
    [587, 740, 880, 1175].forEach((f, i) => {
      tone(f, i * 0.08, 0.3, "sine", 0.14);
    });
  }),
};

// Melodi pulau tropis lembut (C mayor pentatonik) + bass ringan
const MELODY = [523, 659, 784, 659, 587, 659, 523, 392, 440, 523, 659, 587, 523, 440, 392, 440];
const BASS = [262, 0, 196, 0, 220, 0, 196, 0, 175, 0, 262, 0, 196, 0, 262, 0];

export const music = (play) => {
  clearInterval(timer);
  timer = null;
  if (!play) return;
  timer = setInterval(() => {
    const idx = step % MELODY.length;
    step += 1;
    tone(MELODY[idx], 0, 0.34, "sine", 0.025);
    if (BASS[idx]) tone(BASS[idx], 0, 0.48, "triangle", 0.018);
  }, 380);
};

export const speak = (text) => {
  try {
    if (!("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(String(text));
    const voices = speechSynthesis.getVoices();
    const idVoice = voices.find((v) => v.lang?.toLowerCase().startsWith("id"));
    if (idVoice) u.voice = idVoice;
    u.lang = "id-ID";
    u.rate = 0.92;
    u.pitch = 1.06;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  } catch {
    // Abaikan jika Web Speech tidak tersedia
  }
};
