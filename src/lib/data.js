export const PICS = (
  "🐶 ANJING|🐱 KUCING|🐴 KUDA|🐄 SAPI|🦆 BEBEK|🐟 IKAN|🐘 GAJAH|🐔 AYAM|🐸 KODOK|🐰 KELINCI|🦒 JERAPAH|🐒 MONYET|" +
  "🐢 PENYU|🦋 KUPU|🦉 BURUNG|🐝 LEBAH|🦀 KEPITING|🐳 PAUS|🍎 APEL|🍌 PISANG|🍊 JERUK|🍉 SEMANGKA|🍇 ANGGUR|🍓 STROBERI|" +
  "🌽 JAGUNG|🥕 WORTEL|🚗 MOBIL|🚲 SEPEDA|✈️ PESAWAT|🚂 KERETA|⛵ PERAHU|🚀 ROKET|📚 BUKU|🏠 RUMAH|🌳 POHON|🌸 BUNGA|" +
  "🌞 MATAHARI|🌙 BULAN|⭐ BINTANG|⚽ BOLA|👒 TOPI|🎈 BALON|🎸 GITAR|🥁 DRUM"
)
  .split("|")
  .map((s) => s.split(" "));

// level: 0 mudah (kata pendek <= 5 huruf), 1 sedang (semua), 2 sulit (kata panjang >= 6 huruf)
export const pool = (lv) =>
  PICS.filter((p) => (lv === 0 ? p[1].length <= 5 : lv === 2 ? p[1].length >= 6 : true));

// [kalimat, jawaban, pilihan, level, emojiPetunjuk]
export const SENT = [
  ["Kucing suka makan ___.", "ikan", ["ikan", "batu", "sepatu"], 0, "🐱"],
  ["Burung terbang tinggi di ___.", "langit", ["langit", "laut", "tanah"], 0, "🐦"],
  ["Ikan berenang di dalam ___.", "air", ["air", "kardus", "lemari"], 0, "🐟"],
  ["Aku minum air saat merasa ___.", "haus", ["haus", "tidur", "hujan"], 0, "💧"],
  ["Mata dipakai untuk ___.", "melihat", ["melihat", "mencium", "berlari"], 0, "👀"],
  ["Kita tidur di malam ___.", "hari", ["hari", "air", "meja"], 0, "🌙"],
  ["Sepatu dipakai di bagian ___.", "kaki", ["kaki", "tangan", "kepala"], 0, "👟"],
  ["Telinga berguna untuk ___.", "mendengar", ["mendengar", "makan", "melompat"], 0, "👂"],

  ["Matahari terbit di sebelah ___.", "timur", ["timur", "bawah", "dalam"], 1, "🌅"],
  ["Ibu memasak nasi hangat di ___.", "dapur", ["dapur", "kamar", "taman"], 1, "🍳"],
  ["Aku belajar membaca buku di ___.", "sekolah", ["sekolah", "sungai", "awan"], 1, "🏫"],
  ["Sebelum makan, kita harus cuci ___.", "tangan", ["tangan", "piring", "buku"], 1, "🧼"],
  ["Air hujan turun dari ___.", "awan", ["awan", "tanah", "pohon"], 1, "🌧️"],
  ["Dokter bertugas membantu orang ___.", "sakit", ["sakit", "senang", "kenyang"], 1, "🩺"],
  ["Pelangi muncul dengan warna ___.", "indah", ["indah", "gelap", "kosong"], 1, "🌈"],
  ["Lebah menghasilkan cairan manis bernama ___.", "madu", ["madu", "garam", "pasir"], 1, "🍯"],

  ["Kita menyikat gigi supaya tetap ___.", "bersih", ["bersih", "kotor", "hilang"], 2, "🪥"],
  ["Kupu-kupu cantik berasal dari ___.", "ulat", ["ulat", "semut", "lebah"], 2, "🦋"],
  ["Hewan pemakan rumput disebut pemakan ___.", "tumbuhan", ["tumbuhan", "daging", "batu"], 2, "🐄"],
  ["Bendera Indonesia berwarna merah dan ___.", "putih", ["putih", "hijau", "biru"], 2, "🇮🇩"],
  ["Hari setelah hari Senin adalah ___.", "Selasa", ["Selasa", "Minggu", "Jumat"], 2, "📅"],
  ["Planet tempat kita tinggal bernama ___.", "Bumi", ["Bumi", "Bulan", "Bintang"], 2, "🌍"],
  ["Tumbuhan hijau membuat makanan dengan ___.", "matahari", ["matahari", "es batu", "kertas"], 2, "🌱"],
  ["Alat untuk melihat benda jauh di langit adalah ___.", "teleskop", ["teleskop", "sendok", "bantal"], 2, "🔭"],
];

export const NAMA = ["Ani", "Budi", "Citra", "Dodi", "Eka", "Fajar"];

export const BEND = [
  ["apel", "🍎"],
  ["permen", "🍬"],
  ["kelereng", "🔮"],
  ["buku", "📘"],
  ["stiker", "🌟"],
  ["balon", "🎈"],
];

export const BUAH = ["🍎", "🍌", "🍇", "🍓", "🍊", "🍉", "🍒", "🍍"];

export const AVATARS = [
  { id: "lion", name: "Koko Singa", e: "🦁", bg: "from-amber-300 to-orange-400", cheer: "Ayo bertualang, Sobat!" },
  { id: "bunny", name: "Lili Kelinci", e: "🐰", bg: "from-pink-300 to-rose-400", cheer: "Lompat lebih tinggi lagi!" },
  { id: "dino", name: "Dino Biru", e: "🦕", bg: "from-cyan-300 to-sky-500", cheer: "Roar! Kamu pasti bisa!" },
  { id: "fox", name: "Pipi Rubah", e: "🦊", bg: "from-orange-300 to-red-400", cheer: "Cerdik dan semangat terus!" },
  { id: "panda", name: "Momo Panda", e: "🐼", bg: "from-emerald-300 to-teal-500", cheer: "Santai tapi tetap juara!" },
  { id: "robot", name: "Robi Pintar", e: "🤖", bg: "from-violet-300 to-indigo-500", cheer: "Bip bop! Otak siap beraksi!" },
];

export const STICKERS = [
  { id: "shell", e: "🐚", name: "Kerang Mutiara", stars: 1, desc: "Hadiah pertamamu di pantai Pulau Mini!" },
  { id: "crab", e: "🦀", name: "Kepiting Ceria", stars: 3, desc: "Menjaga pasir putih tetap bersih." },
  { id: "compass", e: "🧭", name: "Kompas Emas", stars: 6, desc: "Penunjuk arah penjelajah sejati." },
  { id: "parrot", e: "🦜", name: "Beo Pintar", stars: 10, desc: "Suka menemani belajar kata baru." },
  { id: "dolphin", e: "🐬", name: "Lumba-Lumba", stars: 15, desc: "Melompat riang di sekitar pulau." },
  { id: "treasure", e: "💎", name: "Permata Laut", stars: 20, desc: "Berkilau karena rajin berlatih." },
  { id: "ship", e: "⛵", name: "Kapal Layar", stars: 25, desc: "Siap berlayar ke samudra ilmu!" },
  { id: "crown", e: "👑", name: "Mahkota Bintang", stars: 30, desc: "Semua tantangan satu level selesai!" },
  { id: "rocket", e: "🚀", name: "Roket Angkasa", stars: 45, desc: "Belajarmu melesat setinggi langit!" },
  { id: "unicorn", e: "🦄", name: "Kuda Ajaib", stars: 60, desc: "Penghuni rahasia puncak bukit." },
  { id: "dragon", e: "🐉", name: "Naga Pelangi", stars: 75, desc: "Penjaga perpustakaan kuno pulau." },
  { id: "trophy", e: "🏆", name: "Piala Raja Pulau", stars: 90, desc: "Master Pulau Mini Game! Luar biasa!" },
];
