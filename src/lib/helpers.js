export const R = (n) => Math.floor(Math.random() * n);

export const P = (a) => a[R(a.length)];

export const S = (a) => {
  const arr = [...a];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = R(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

export const between = (a, b) => a + R(b - a + 1);

// 4 pilihan angka unik di sekitar jawaban
export const nums = (a, M = 999, sp = 4) => {
  const s = new Set([a]);
  let guard = 0;
  while (s.size < 4 && guard < 120) {
    guard += 1;
    const v = a + R(sp * 2 + 1) - sp;
    if (v >= 0 && v <= M) s.add(v);
  }
  let fallback = 0;
  while (s.size < 4) {
    if (fallback !== a && fallback <= M) s.add(fallback);
    fallback += 1;
  }
  return S([...s]);
};

const SATUAN = ["", "SATU", "DUA", "TIGA", "EMPAT", "LIMA", "ENAM", "TUJUH", "DELAPAN", "SEMBILAN"];

export const kata = (n) => {
  if (n === 0) return "NOL";
  if (n < 10) return SATUAN[n];
  if (n === 10) return "SEPULUH";
  if (n === 11) return "SEBELAS";
  if (n < 20) return `${SATUAN[n - 10]} BELAS`;
  if (n < 100) {
    const puluh = Math.floor(n / 10);
    const sisa = n % 10;
    return `${SATUAN[puluh]} PULUH${sisa ? ` ${SATUAN[sisa]}` : ""}`;
  }
  return String(n);
};

// Membuat daftar n soal unik berdasarkan kunci
export const uniqueDeck = (count, makeItem, getKey = (item) => item.key ?? item.a) => {
  const list = [];
  const seen = new Set();
  let tries = 0;
  while (list.length < count && tries < count * 20) {
    tries += 1;
    const item = makeItem(list.length);
    const key = getKey(item);
    if (!seen.has(key)) {
      seen.add(key);
      list.push(item);
    }
  }
  while (list.length < count) {
    list.push(makeItem(list.length));
  }
  return list;
};
