// Tipe data dan fungsi bantu yang dipakai di banyak komponen

export type Jenis = "masuk" | "keluar";

export interface Transaksi {
  id: number;
  jenis: Jenis;
  ket: string;
  jumlah: number;
  kat: string;
  tgl: string;
}

// Daftar kategori berbeda untuk pemasukan dan pengeluaran
export const KATEGORI: Record<Jenis, string[]> = {
  masuk: ["Gaji", "Bonus", "Uang saku", "Usaha", "Hadiah", "Lainnya"],
  keluar: ["Makanan", "Transportasi", "Belanja", "Tagihan", "Hiburan", "Lainnya"],
};

// 1000000 -> "1.000.000" (manual, supaya selalu pakai titik)
export const formatAngka = (n: number | string): string =>
  String(Math.round(Number(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

export const rupiah = (n: number): string =>
  (n < 0 ? "-Rp " : "Rp ") + formatAngka(Math.abs(n));

export const hariIni = (): string => new Date().toISOString().slice(0, 10);

// Saat mengetik angka biasa, otomatis diberi titik ribuan
export function ketik(v: string): string {
  if (/^[\d.]+$/.test(v)) {
    const digit = v.replace(/\./g, "");
    return digit ? formatAngka(digit) : "";
  }
  return v;
}

// Mengubah "100rb", "1,5jt", "Rp 25.000" atau "25000" menjadi angka
export function parseJumlah(teks: string): number {
  const s = String(teks).toLowerCase().replace(/rp|\s/g, "");
  const m = s.match(/^([\d.,]+)(rb|ribu|k|jt|juta)?$/);
  if (!m) return 0;
  const unit = m[2];
  if (!unit) return Number(m[1].replace(/[.,]/g, "")) || 0;
  const angka = parseFloat(m[1].replace(",", ".")) || 0;
  const kali = unit === "jt" || unit === "juta" ? 1000000 : 1000;
  return Math.round(angka * kali);
}
