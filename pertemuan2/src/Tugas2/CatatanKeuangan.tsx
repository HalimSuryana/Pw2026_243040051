import { useState, useEffect, useMemo } from "react";
import Ringkasan from "./Ringkasan";
import FormTransaksi from "./FormTransaksi";
import ItemTransaksi from "./ItemTransaksi";
import type { Transaksi } from "./helper";

const KEY = "catatan-keuangan-v1";

type Filter = "semua" | "masuk" | "keluar";

function muat(): Transaksi[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]") as Transaksi[];
  } catch {
    return [];
  }
}

// Komponen utama: menyimpan state semua transaksi lalu mengirimnya ke komponen anak lewat props
export default function CatatanKeuangan() {
  const [data, setData] = useState<Transaksi[]>(muat);
  const [filter, setFilter] = useState<Filter>("semua");

  // Simpan ke localStorage setiap data berubah
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch {
      
    }
  }, [data]);

  const { masuk, keluar } = useMemo(
    () => ({
      masuk: data.filter((d) => d.jenis === "masuk").reduce((a, d) => a + d.jumlah, 0),
      keluar: data.filter((d) => d.jenis === "keluar").reduce((a, d) => a + d.jumlah, 0),
    }),
    [data]
  );

  const tambah = (t: Transaksi) =>
    setData((prev) => [t, ...prev].sort((a, b) => b.tgl.localeCompare(a.tgl) || b.id - a.id));
  const hapus = (id: number) => setData((prev) => prev.filter((d) => d.id !== id));

  const tampil = data.filter((d) => filter === "semua" || d.jenis === filter);

  const tab = (v: Filter, label: string) => (
    <button className={filter === v ? "on" : ""} onClick={() => setFilter(v)}>
      {label}
    </button>
  );

  return (
    <main className="wrap">
      <h1>Catatan Keuangan Mini</h1>
      <p className="sub">Catat pemasukan dan pengeluaran harianmu.</p>

      <Ringkasan masuk={masuk} keluar={keluar} />
      <FormTransaksi onTambah={tambah} />

      <div className="list">
        <div className="tabs">
          {tab("semua", "Semua")}
          {tab("masuk", "Pemasukan")}
          {tab("keluar", "Pengeluaran")}
        </div>
        {tampil.length === 0 ? (
          <p className="empty">Belum ada transaksi. Tambahkan yang pertama di atas.</p>
        ) : (
          tampil.map((d) => <ItemTransaksi key={d.id} data={d} onHapus={hapus} />)
        )}
      </div>
    </main>
  );
}
