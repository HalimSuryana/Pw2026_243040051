
"use client";

import { useEffect, useState, useTransition } from "react";
import {
  getBarang,
  searchBarang,
  createBarang,
  updateBarang,
  deleteBarang,
} from "@/actions";

type Barang = Awaited<ReturnType<typeof getBarang>>[number];

export default function Home() {
  const [barang, setBarang] = useState<Barang[]>([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [isPending, startTransition] = useTransition();

  async function loadBarang() {
    const data = await getBarang();
    setBarang(data);
    setLoading(false);
  }

  useEffect(() => {
    void getBarang().then((data) => {
      setBarang(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      startTransition(async () => {
        const data = keyword.trim()
          ? await searchBarang(keyword.trim())
          : await getBarang();

        setBarang(data);
      });
    }, 300);

    return () => clearTimeout(timer);
  }, [keyword]);

  async function handleCreate(formData: FormData) {
    await createBarang(formData);
    await loadBarang();
  }

  async function handleUpdate(formData: FormData) {
    await updateBarang(formData);
    await loadBarang();
  }

  async function handleDelete(formData: FormData) {
    if (!confirm("Yakin ingin menghapus barang ini?")) return;

    await deleteBarang(formData);
    await loadBarang();
  }

  return (
    <main className="min-h-screen bg-slate-100 p-5 md:p-8">
      <div className="mx-auto max-w-6xl">

        <header className="mb-7 rounded-lg bg-blue-800 p-6 text-white">
          <h1 className="text-2xl font-bold">
            Inventaris Barang Laboratorium
          </h1>
          <p className="mt-1 text-sm text-blue-100">
            Sistem Informasi Inventaris Laboratorium Komputer
          </p>
        </header>

        <section className="mb-6 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-lg font-semibold text-slate-800">
            Tambah Barang
          </h2>

          <form action={handleCreate} className="grid gap-4 md:grid-cols-2">
            <input name="nama" placeholder="Nama barang" required className="input-form" />
            <input name="kategori" placeholder="Kategori barang" required className="input-form" />
            <input name="deskripsi" placeholder="Deskripsi barang" required className="input-form" />
            <input name="stok" type="number" min="0" placeholder="Jumlah stok" required className="input-form" />
            <input name="kondisi" placeholder="Kondisi barang" required className="input-form" />
            <input name="tanggalMasuk" type="date" required className="input-form" />

            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input name="tersedia" type="checkbox" defaultChecked />
              Barang tersedia
            </label>

            <button type="submit" className="rounded-md bg-blue-700 px-5 py-3 font-medium text-white hover:bg-blue-800">
              + Simpan Barang
            </button>
          </form>
        </section>

        <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5">
            <h2 className="mb-4 text-lg font-semibold text-slate-800">
              Daftar Inventaris Barang
            </h2>

            <input
              type="search"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Cari nama atau kategori barang..."
              className="input-form"
            />

            <div className="mt-3 flex justify-between text-sm text-slate-500">
              <span>
                {isPending ? "Mencari..." : `Hasil: ${barang.length} barang`}
              </span>
              {keyword && (
                <button
                  type="button"
                  onClick={() => setKeyword("")}
                  className="text-blue-700 hover:underline"
                >
                  Hapus pencarian
                </button>
              )}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-slate-100 text-slate-700">
                  <th className="border border-slate-200 p-3 text-left">Nama</th>
                  <th className="border border-slate-200 p-3 text-left">Kategori</th>
                  <th className="border border-slate-200 p-3 text-center">Stok</th>
                  <th className="border border-slate-200 p-3 text-left">Kondisi</th>
                  <th className="border border-slate-200 p-3 text-left">Status</th>
                  <th className="border border-slate-200 p-3 text-center">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {barang.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="border border-slate-200 p-3 font-medium text-slate-800">
                      {item.nama}
                    </td>
                    <td className="border border-slate-200 p-3 text-slate-600">
                      {item.kategori}
                    </td>
                    <td className="border border-slate-200 p-3 text-center">
                      {item.stok}
                    </td>
                    <td className="border border-slate-200 p-3">
                      {item.kondisi}
                    </td>
                    <td className="border border-slate-200 p-3">
                      <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                        item.tersedia
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}>
                        {item.tersedia ? "Tersedia" : "Tidak tersedia"}
                      </span>
                    </td>

                    <td className="border border-slate-200 p-3 text-center">
                      <details className="text-left">
                        <summary className="cursor-pointer text-blue-700">
                          Kelola
                        </summary>

                        <form action={handleUpdate} className="mt-3 grid min-w-48 gap-2">
                          <input type="hidden" name="id" value={item.id} />
                          <input name="nama" defaultValue={item.nama} required className="input-form" />
                          <input name="kategori" defaultValue={item.kategori} required className="input-form" />
                          <input name="deskripsi" defaultValue={item.deskripsi} required className="input-form" />
                          <input name="stok" type="number" min="0" defaultValue={item.stok} required className="input-form" />
                          <input name="kondisi" defaultValue={item.kondisi} required className="input-form" />
                          <input
                            name="tanggalMasuk"
                            type="date"
                            defaultValue={item.tanggalMasuk.toISOString().slice(0, 10)}
                            required
                            className="input-form"
                          />

                          <label className="flex items-center gap-2">
                            <input name="tersedia" type="checkbox" defaultChecked={item.tersedia} />
                            Tersedia
                          </label>

                          <button className="rounded bg-green-600 p-2 text-white hover:bg-green-700">
                            Simpan Perubahan
                          </button>
                        </form>

                        <form action={handleDelete} className="mt-2">
                          <input type="hidden" name="id" value={item.id} />
                          <button className="w-full rounded bg-red-600 p-2 text-white hover:bg-red-700">
                            Hapus Barang
                          </button>
                        </form>
                      </details>
                    </td>
                  </tr>
                ))}

                {!loading && barang.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-slate-500">
                      {keyword
                        ? "Barang yang dicari tidak ditemukan."
                        : "Belum ada data barang."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <footer className="mt-6 text-center text-sm text-slate-500">
          Sistem Informasi Inventaris Barang Laboratorium Komputer
        </footer>
      </div>
    </main>
  );
}
