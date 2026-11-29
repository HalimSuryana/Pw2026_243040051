"use client";

import { useState } from "react";
import type { Film } from "../data/film";
import FilmCard from "./FilmCard";

type Props = {
  films: Film[];
  daftarGenre: string[];
};

export default function FilterGenre({ films, daftarGenre }: Props) {
  const [aktif, setAktif] = useState<string>("Semua");

  const tampil = aktif === "Semua" ? films : films.filter((f) => f.genre.includes(aktif));

  return (
    <div>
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

      {tampil.length === 0 ? (
        <p className="meta">Tidak ada film untuk genre ini.</p>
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