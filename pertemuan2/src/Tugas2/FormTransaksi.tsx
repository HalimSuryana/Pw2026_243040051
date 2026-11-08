import { useState } from "react";
import type { FormEvent } from "react";
import {
  KATEGORI,
  rupiah,
  formatAngka,
  hariIni,
  ketik,
  parseJumlah,
  type Jenis,
  type Transaksi,
} from "./helper";

interface FormTransaksiProps {
  onTambah: (t: Transaksi) => void;
}

const CEPAT: [number, string][] = [
  [10000, "10rb"],
  [50000, "50rb"],
  [100000, "100rb"],
  [1000000, "1jt"],
];

export default function FormTransaksi({ onTambah }: FormTransaksiProps) {
  const [jenis, setJenis] = useState<Jenis>("keluar");
  const [ket, setKet] = useState("");
  const [jumlah, setJumlah] = useState("");
  const [kat, setKat] = useState(KATEGORI.keluar[0]);
  const [tgl, setTgl] = useState(hariIni());
  const [error, setError] = useState("");

  const nilaiJumlah = parseJumlah(jumlah);
  const tambahCepat = (n: number) => setJumlah(formatAngka(nilaiJumlah + n));

  // Ganti jenis transaksi sekaligus reset kategori ke yang pertama
  const pilihJenis = (j: Jenis) => {
    setJenis(j);
    setKat(KATEGORI[j][0]);
  };

  const kirim = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!ket.trim()) return setError("Isi keterangan transaksi.");
    if (nilaiJumlah <= 0) return setError("Jumlah belum valid. Contoh: 100rb, 1,5jt, atau 25000.");
    onTambah({ id: Date.now(), jenis, ket: ket.trim(), jumlah: nilaiJumlah, kat, tgl });
    setKet("");
    setJumlah("");
    setError("");
  };

  return (
    <form onSubmit={kirim}>
      <div className="f">
        <div className="full seg">
          <button type="button" className={jenis === "keluar" ? "on" : ""} onClick={() => pilihJenis("keluar")}>
            Pengeluaran
          </button>
          <button type="button" className={jenis === "masuk" ? "on" : ""} onClick={() => pilihJenis("masuk")}>
            Pemasukan
          </button>
        </div>

        <div className="full">
          <label htmlFor="ket">Keterangan</label>
          <input id="ket" value={ket} onChange={(e) => setKet(e.target.value)} placeholder="Contoh: makan siang" />
        </div>

        <div className="full">
          <label htmlFor="jml">Jumlah (Rp), bisa ketik 100rb atau 1jt</label>
          <input
            id="jml"
            type="text"
            autoComplete="off"
            placeholder="1.000.000 atau 1jt"
            value={jumlah}
            onChange={(e) => setJumlah(ketik(e.target.value))}
          />
          {nilaiJumlah > 0 && <small className="prev">Tercatat: {rupiah(nilaiJumlah)}</small>}
          <div className="chips">
            {CEPAT.map(([n, l]) => (
              <button type="button" key={l} onClick={() => tambahCepat(n)}>
                +{l}
              </button>
            ))}
            <button type="button" onClick={() => setJumlah("")}>Hapus</button>
          </div>
        </div>

        <div className="full">
          <label htmlFor="kat">Kategori</label>
          <select id="kat" value={kat} onChange={(e) => setKat(e.target.value)}>
            {KATEGORI[jenis].map((k) => (
              <option key={k} value={k}>{k}</option>
            ))}
          </select>
        </div>

        <div className="full">
          <label htmlFor="tgl">Tanggal</label>
          <input id="tgl" type="date" value={tgl} onChange={(e) => setTgl(e.target.value)} />
        </div>
      </div>

      {error && <p className="err" role="alert">{error}</p>}
      <button className="add" type="submit">Simpan transaksi</button>
    </form>
  );
}
