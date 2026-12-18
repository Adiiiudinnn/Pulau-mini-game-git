# 🏝️ Pulau Mini Game — Petualangan Belajar Anak

**Pulau Mini Game** adalah aplikasi game edukasi interaktif berbasis web untuk anak usia dini hingga sekolah dasar awal. Anak-anak diajak menjelajahi peta pulau harta karun sambil belajar **literasi** (mengenal kata, menyusun huruf, melengkapi kalimat, menulis huruf & angka) dan **numerasi** (berhitung benda, membaca angka, penjumlahan, pengurangan, perkalian, dan soal cerita) secara menyenangkan.

---

## ✨ Fitur Utama

- **🗺️ Peta Pulau Interaktif & Responsif**
  - Tampilan peta pulau berilustrasi SVG dengan sungai, pantai, jembatan, dan jalur emas progres untuk layar tablet/desktop.
  - Tampilan kartu 2 kolom ramah sentuhan (*thumb-friendly*) untuk layar ponsel.
  - Tombol **Lanjut Pos** untuk langsung menuju pos berikutnya dan **Acak** untuk kejutan permainan acak.
- **🎚️ 3 Tingkat Kesulitan**
  - **🥉 Mudah**, **🥈 Sedang**, dan **🥇 Sulit** di setiap mini-game (total **90 bintang** yang bisa dikumpulkan).
- **🧭 Profil & Teman Petualang**
  - Pemain dapat menulis namanya dan memilih 1 dari 6 maskot petualang: *Koko Singa, Lili Kelinci, Dino Biru, Pipi Rubah, Momo Panda,* atau *Robi Pintar*.
- **🧳 Peti Stiker & Sistem Kombo Koin**
  - Setiap jawaban benar memberi **Koin Pulau** dan bonus **Kombo Beruntun** (`🔥`).
  - Bintang yang terkumpul membuka **12 Stiker Harta Karun Pulau** (dari *Kerang Mutiara* hingga *Piala Raja Pulau*).
- **🔊 Musik Tropis, Efek Suara, & Pembaca Soal (`id-ID`)**
  - Musik latar dan efek suara dibuat langsung menggunakan **Web Audio API** (tanpa perlu mengunduh file audio eksternal).
  - Fitur **Dengarkan / Auto-Baca** memanfaatkan **Web Speech API** bahasa Indonesia untuk membacakan soal.
- **💾 Penyimpanan Progres Otomatis**
  - Bintang, koin, avatar, nama pemain, statistik permainan, dan preferensi audio tersimpan otomatis di `localStorage` browser.

---

## 🎮 Daftar 10 Mini-Game

| Pos | Nama Mini-Game | Topik Materi | Cara Bermain |
| :-: | :--- | :--- | :--- |
| 1 | **Tebak Gambar & Kata** | Pengenalan kosakata benda, hewan, buah, dan kendaraan | Memilih kata yang sesuai dengan gambar petunjuk (dilengkapi suara pengucapan kata). |
| 2 | **Susun Huruf Alfabet** | Mengeja dan menyusun huruf menjadi kata | Menyusun huruf acak menjadi kata yang benar; mendukung lepas huruf satuan dan tombol bantuan huruf. |
| 3 | **Lengkapi Kalimat** | Pemahaman kalimat sederhana & konteks kata | Memilih kata yang tepat untuk melengkapi kalimat rumpang dengan emoji petunjuk. |
| 4 | **Hitung Buah** | Berhitung benda konkret (1–20) | Mengetuk buah satu per satu di keranjang untuk berhitung, lalu memilih jumlah totalnya. |
| 5 | **Cocokkan Angka** | Lambang bilangan & nama bilangan (0–25) | Mencocokkan kata bilangan dengan angkanya atau sebaliknya. |
| 6 | **Tebak Penjumlahan** | Operasi hitung penjumlahan | Menyelesaikan soal penjumlahan dengan bantuan visual kelompok buah. |
| 7 | **Tebak Pengurangan** | Operasi hitung pengurangan | Menyelesaikan soal pengurangan dengan bantuan visual bintang yang dicoret/dikurangi. |
| 8 | **Permainan Perkalian** | Konsep dasar perkalian | Menyelesaikan soal perkalian dengan bantuan visual kotak-kotak kelompok benda. |
| 9 | **Menulis Huruf** | Menulis huruf kapital, huruf kecil, dan angka (0–9) | Menebalkan bayangan huruf/angka di kanvas dengan kuas warna-warni (termasuk **Pelangi**) serta evaluasi ketepatan garis otomatis. |
| 10 | **Tantangan Soal Cerita** | Penalaran matematika dalam cerita sehari-hari | Menyelesaikan soal cerita penjumlahan, pengurangan, atau perkalian dengan bantuan petunjuk visual. |

---

## 🛠️ Teknologi yang Digunakan

- **React 19** + **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Oxlint** untuk pemeriksaan kualitas kode
- **Web Audio API** & **Web Speech API** (bawaan browser)

---

## 🚀 Cara Menjalankan di Lokal

Pastikan sudah terpasang **Node.js** (disarankan versi 18 ke atas).

```bash
# 1. Clone repositori
git clone https://github.com/Adiiiudinnn/Pulau-mini-game-git.git
cd Pulau-mini-game-git

# 2. Pasang dependensi
npm install

# 3. Jalankan server pengembangan
npm run dev
```

Buka alamat yang muncul di terminal (biasanya `http://localhost:5173/`).

### Perintah Lainnya

```bash
# Build produksi ke folder dist/
npm run build

# Pratinjau hasil build produksi
npm run preview

# Pemeriksaan linter
npm run lint
```

---

## 📁 Struktur Proyek

```text
pulau-mini-game/
├── index.html                   # Halaman utama & judul aplikasi
├── package.json                 # Konfigurasi proyek & skrip npm
├── public/                      # Aset statis (favicon & ikon)
└── src/
    ├── main.jsx                 # Entry point React
    ├── app.jsx                  # State global, navigasi pulau/game, & modal kemenangan
    ├── index.css                # Konfigurasi Tailwind & animasi CSS kustom
    ├── components/
    │   ├── IslandMap.jsx        # Peta pulau interaktif & tampilan mobile
    │   ├── Quiz.jsx             # Mesin kuis 5 soal, kombo, koin, & shortcut tombol 1–4
    │   ├── ProfileModal.jsx     # Pengaturan nama, pilihan avatar, & statistik
    │   ├── StickerModal.jsx     # Koleksi 12 stiker harta karun pulau
    │   └── Confetti.jsx         # Efek konfeti perayaan
    ├── games/
    │   ├── index.js             # Daftar & metadata 10 mini-game
    │   └── Game01..Game10.jsx   # Implementasi masing-masing mini-game
    └── lib/
        ├── data.js              # Bank kosakata, kalimat, avatar, & daftar stiker
        ├── helpers.js           # Utilitas pengacakan, angka pengecoh, & dek soal unik
        ├── sound.js             # Synthesizer musik/SFX Web Audio & Web Speech
        └── storage.js           # Simpan/muat progres pemain via localStorage
```

---

## ⌨️ Pintasan Keyboard

Pada mini-game pilihan ganda, pemain di komputer/laptop juga dapat menekan tombol angka **`1`**, **`2`**, **`3`**, atau **`4`** di keyboard untuk memilih jawaban dengan cepat.
