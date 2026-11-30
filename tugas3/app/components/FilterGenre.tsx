"use client";

import { useState } from "react";
import type { Film } from "../data/film";
import FilmCard from "./FilmCard";

type Props = {
  films: Film[];
  daftarGenre: string[];
};

type Urutan = "rating" | "terbaru" | "judul";

export default function FilterGenre({ films, daftarGenre }: Props) {
  const [aktif, setAktif] = useState<string>("Semua");
  const [cari, setCari] = useState<string>("");
  const [urutan, setUrutan] = useState<Urutan>("rating");

  const kataKunci = cari.trim().toLowerCase();

  const tampil = films
    .filter((f) => aktif === "Semua" || f.genre.includes(aktif))
    .filter(
      (f) =>
        f.judul.toLowerCase().includes(kataKunci) ||
        f.sutradara.toLowerCase().includes(kataKunci)
    )
    .sort((a, b) => {
      if (urutan === "rating") return b.rating - a.rating;
      if (urutan === "terbaru") return b.tahun - a.tahun;
      return a.judul.localeCompare(b.judul);
    });

  const reset = () => {
    setAktif("Semua");
    setCari("");
    setUrutan("rating");
  };

  return (
    <div>
      <div className="toolbar">
        <input
          className="input-cari"
          type="text"
          placeholder="🔍 Cari judul atau sutradara..."
          value={cari}
          onChange={(e) => setCari(e.target.value)}
        />
        <select
          className="select-urut"
          value={urutan}
          onChange={(e) => setUrutan(e.target.value as Urutan)}
        >
          <option value="rating">Rating tertinggi</option>
          <option value="terbaru">Tahun terbaru</option>
          <option value="judul">Judul A–Z</option>
        </select>
      </div>

      <div className="filter">
        {daftarGenre.map((g) => (
          <button
            key={g}
            className={g === aktif ? "chip on" : "chip"}
            onClick={() => setAktif(g)}
          >
            {g}
          </button>
        ))}
      </div>

      <p className="hasil">
        Menampilkan <strong>{tampil.length}</strong> dari {films.length} film
      </p>

      {tampil.length === 0 ? (
        <div className="kosong">
          <div className="ikon">🎞️</div>
          <p>Tidak ada film yang cocok dengan pencarianmu.</p>
          <button className="fav-btn" onClick={reset}>
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="grid">
          {tampil.map((f) => (
            <FilmCard key={f.id} film={f} />
          ))}
        </div>
      )}
    </div>
  );
}