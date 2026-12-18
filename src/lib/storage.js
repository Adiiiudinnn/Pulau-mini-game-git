const STORAGE_KEY = "pulau-mini-game-v2";
const LEGACY_KEY = "pulau-mini-game";

export const DEFAULT_SAVE = {
  stars: {},
  lv: 0,
  sfx: true,
  music: true,
  autoVoice: false,
  coins: 0,
  avatar: "lion",
  playerName: "Petualang",
  bestStreak: 0,
  gamesPlayed: 0,
  seenStickers: [],
};

export const load = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_KEY);
    if (!raw) return {};
    return JSON.parse(raw) || {};
  } catch {
    return {};
  }
};

export const save = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Abaikan kuota penuh
  }
};
