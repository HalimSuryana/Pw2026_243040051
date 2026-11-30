import Link from "next/link";
import type { Film } from "../data/film";

export default function FilmCard({ film }: { film: Film }) {
  return (
    <Link href={`/film/${film.id}`} className="card">
      <div className="poster" style={{ background: film.warna }}>
        <span className="rating-badge">★ {film.rating}</span>
        {film.judul.charAt(0)}
      </div>
      <h3>{film.judul}</h3>
      <p className="meta">
        {film.tahun} • {film.durasi}
      </p>
      <div className="tags">
        {film.genre.map((g) => (
          <span key={g} className="tag">
            {g}
          </span>
        ))}
      </div>
    </Link>
  );
}