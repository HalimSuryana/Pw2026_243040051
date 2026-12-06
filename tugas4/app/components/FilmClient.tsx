'use client';

import { useEffect, useState } from 'react';
import type { Film } from '@/lib/filmstore';

const GENRE_LIST = ['Semua', 'Aksi', 'Drama', 'Sci-Fi', 'Animasi', 'Fantasi'];

// Warna gradasi "poster" untuk setiap genre
const WARNA_GENRE: Record<string, string> = {
  Aksi: 'from-red-700 via-orange-600 to-amber-500',
  Drama: 'from-purple-800 via-fuchsia-700 to-pink-600',
  'Sci-Fi': 'from-sky-700 via-indigo-700 to-violet-800',
  Animasi: 'from-emerald-600 via-teal-600 to-cyan-600',
  Fantasi: 'from-amber-600 via-yellow-600 to-lime-600',
};
const WARNA_DEFAULT = 'from-slate-700 via-slate-600 to-slate-500';

export default function FilmClient() {
  const [daftarFilm, setDaftarFilm] = useState<Film[]>([]);
  const [cari, setCari] = useState('');
  const [filterGenre, setFilterGenre] = useState('Semua');
  const [judul, setJudul] = useState('');
  const [genre, setGenre] = useState('Aksi');
  const [tahun, setTahun] = useState('');
  const [rating, setRating] = useState('');
  const [bukaForm, setBukaForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState('');
  const [pesanSukses, setPesanSukses] = useState('');

  async function muatFilm(kata: string = cari, gen: string = filterGenre) {
    setLoading(true);
    setPesanError('');
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set('cari', kata.trim());
      if (gen !== 'Semua') params.set('genre', gen);

      const res = await fetch(`/api/film?${params.toString()}`);
      if (!res.ok) throw new Error('Gagal memuat daftar film.');
      const json = await res.json();
      setDaftarFilm(json.data);
    } catch (err) {
      setPesanError(err instanceof Error ? err.message : 'Terjadi kesalahan.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    async function ambilAwal() {
      try {
        const res = await fetch('/api/film');
        if (!res.ok) throw new Error('Gagal memuat daftar film.');
        const json = await res.json();
        setDaftarFilm(json.data);
      } catch (err) {
        setPesanError(err instanceof Error ? err.message : 'Terjadi kesalahan.');
      } finally {
        setLoading(false);
      }
    }
    ambilAwal();
  }, []);

  function tampilkanSukses(pesan: string) {
    setPesanSukses(pesan);
    setTimeout(() => setPesanSukses(''), 3000);
  }

  async function handleTambah(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPesanError('');

    const res = await fetch('/api/film', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        judul,
        genre,
        tahun: Number(tahun),
        rating: Number(rating || 0),
      }),
    });
    const json = await res.json();

    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal menambahkan film.');
      return;
    }
    setJudul('');
    setTahun('');
    setRating('');
    setBukaForm(false);
    tampilkanSukses(json.pesan);
    muatFilm(cari, filterGenre);
  }

  async function handleToggleDitonton(film: Film) {
    const res = await fetch(`/api/film/${film.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ditonton: !film.ditonton }),
    });
    if (!res.ok) {
      const json = await res.json();
      setPesanError(json.pesan || 'Gagal mengubah status film.');
      return;
    }
    muatFilm(cari, filterGenre);
  }

  async function handleUbahRating(film: Film, perubahan: number) {
    // Dibulatkan 1 desimal dan dibatasi 0 sampai 10
    const ratingBaru = Math.min(10, Math.max(0, Math.round((film.rating + perubahan) * 10) / 10));
    const res = await fetch(`/api/film/${film.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rating: ratingBaru }),
    });
    if (!res.ok) {
      const json = await res.json();
      setPesanError(json.pesan || 'Gagal mengubah rating.');
      return;
    }
    muatFilm(cari, filterGenre);
  }

  async function handleHapus(film: Film) {
    if (!window.confirm(`Hapus film "${film.judul}"?`)) return;

    const res = await fetch(`/api/film/${film.id}`, { method: 'DELETE' });
    if (!res.ok) {
      const json = await res.json();
      setPesanError(json.pesan || 'Gagal menghapus film.');
      return;
    }
    tampilkanSukses(`Film "${film.judul}" berhasil dihapus.`);
    muatFilm(cari, filterGenre);
  }

  const totalDitonton = daftarFilm.filter((f) => f.ditonton).length;
  const inputClass =
    'rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200';

  return (
    <div className="space-y-6">
      {/* Hero + Ringkasan */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-slate-900 via-indigo-950 to-slate-900 p-6 text-white shadow-lg md:p-10">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-fuchsia-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-sky-500/25 blur-3xl" />
        <div className="relative flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-300">
              Koleksi Film Terpopuler Dunia
            </p>
            <h1 className="mt-2 text-3xl font-extrabold md:text-4xl">Katalog Film</h1>
            <p className="mt-2 text-sm text-slate-300">
              Kelola daftar tontonanmu: tambah film, ubah rating, tandai yang sudah ditonton, dan
              hapus. Semua lewat Route Handler{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-amber-200">/api/film</code>.
            </p>
          </div>
          <div className="flex w-full gap-3 md:w-auto">
            {[
              { nilai: daftarFilm.length, label: 'TOTAL FILM' },
              { nilai: totalDitonton, label: 'SUDAH DITONTON' },
              { nilai: daftarFilm.length - totalDitonton, label: 'BELUM' },
            ].map((s) => (
              <div
                key={s.label}
                className="flex-1 rounded-2xl bg-white/10 px-3 py-3 text-center ring-1 ring-white/15 backdrop-blur md:min-w-24 md:flex-none md:px-4"
              >
                <div className="text-2xl font-extrabold">{s.nilai}</div>
                <div className="text-[10px] font-bold tracking-wider text-slate-300">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Toolbar: cari, filter, tombol tambah */}
      <section className="space-y-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 md:p-5">
        <div className="flex flex-wrap gap-2">
          <div className="relative min-w-60 flex-1">
            <svg
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="text"
              placeholder="Cari judul film, misalnya inception..."
              value={cari}
              onChange={(e) => setCari(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') muatFilm(cari, filterGenre);
              }}
              className={`${inputClass} w-full pl-10`}
            />
          </div>
          <button
            onClick={() => muatFilm(cari, filterGenre)}
            className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Cari
          </button>
          <button
            onClick={() => setBukaForm(!bukaForm)}
            className="rounded-xl bg-linear-to-r from-amber-400 to-orange-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:brightness-105"
          >
            {bukaForm ? 'Tutup Form' : '+ Tambah Film'}
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {GENRE_LIST.map((gen) => (
            <button
              key={gen}
              onClick={() => {
                setFilterGenre(gen);
                muatFilm(cari, gen);
              }}
              className={`rounded-full border px-4 py-1.5 text-xs font-bold transition ${
                filterGenre === gen
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-slate-500'
              }`}
            >
              {gen}
            </button>
          ))}
        </div>

        {/* Form Tambah (POST) */}
        {bukaForm && (
          <form
            onSubmit={handleTambah}
            className="space-y-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4"
          >
            <h2 className="text-sm font-bold text-slate-900">
              Tambah Film Baru <span className="font-medium text-slate-500">(POST /api/film)</span>
            </h2>
            <div className="grid gap-3 md:grid-cols-5">
              <input
                type="text"
                placeholder="Judul film"
                value={judul}
                onChange={(e) => setJudul(e.target.value)}
                className={`${inputClass} md:col-span-2`}
              />
              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className={inputClass}
              >
                {GENRE_LIST.slice(1).map((gen) => (
                  <option key={gen} value={gen}>
                    {gen}
                  </option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Tahun rilis"
                value={tahun}
                onChange={(e) => setTahun(e.target.value)}
                className={inputClass}
              />
              <input
                type="number"
                step="0.1"
                placeholder="Rating (0-10)"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                className={inputClass}
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
            >
              Simpan Film
            </button>
          </form>
        )}
      </section>

      {pesanSukses && (
        <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          {pesanSukses}
        </p>
      )}
      {pesanError && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {pesanError}
        </p>
      )}

      {/* Daftar Kartu Film */}
      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div key={n} className="h-80 animate-pulse rounded-2xl bg-slate-200" />
          ))}
        </div>
      ) : daftarFilm.length === 0 ? (
        <div className="rounded-2xl bg-white p-10 text-center shadow-sm ring-1 ring-slate-200">
          <p className="text-lg font-bold text-slate-800">Film tidak ditemukan</p>
          <p className="mt-1 text-sm text-slate-500">
            Coba kata kunci lain atau pilih genre &quot;Semua&quot;.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {daftarFilm.map((film) => (
            <article
              key={film.id}
              className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Poster gradasi */}
              <div
                className={`relative h-40 bg-linear-to-br ${WARNA_GENRE[film.genre] ?? WARNA_DEFAULT}`}
              >
                <span className="pointer-events-none absolute -bottom-6 -right-2 select-none text-[9rem] font-black leading-none text-white/15">
                  {film.judul.charAt(0).toUpperCase()}
                </span>
                <span className="absolute left-3 top-3 rounded-full bg-black/30 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white backdrop-blur">
                  {film.genre}
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-white px-2.5 py-1 text-xs font-extrabold text-slate-900 shadow">
                  ★ {film.rating.toFixed(1)}
                </span>
                <span
                  className={`absolute bottom-3 left-3 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                    film.ditonton
                      ? 'bg-emerald-400 text-emerald-950'
                      : 'bg-white/90 text-slate-700'
                  }`}
                >
                  {film.ditonton ? '✓ Sudah ditonton' : 'Belum ditonton'}
                </span>
              </div>

              {/* Info + aksi */}
              <div className="flex flex-1 flex-col justify-between gap-4 p-4">
                <div className="space-y-2">
                  <h3 className="line-clamp-2 min-h-12 text-base font-bold leading-snug text-slate-900">
                    {film.judul}
                  </h3>
                  <p className="text-xs font-medium text-slate-500">Rilis {film.tahun}</p>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-amber-400"
                      style={{ width: `${film.rating * 10}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={() => handleToggleDitonton(film)}
                    className="w-full rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-700"
                  >
                    {film.ditonton ? 'Tandai Belum Ditonton' : 'Tandai Sudah Ditonton'} (PATCH)
                  </button>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => handleUbahRating(film, -0.5)}
                      className="rounded-lg border border-slate-300 px-2 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      − 0.5
                    </button>
                    <button
                      onClick={() => handleUbahRating(film, 0.5)}
                      className="rounded-lg border border-slate-300 px-2 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      + 0.5
                    </button>
                    <button
                      onClick={() => handleHapus(film)}
                      className="rounded-lg bg-red-50 px-2 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}