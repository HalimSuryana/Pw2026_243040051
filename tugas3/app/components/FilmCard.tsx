import Link from "next/link";
import type { Film } from "../data/film";

export default function FilmCard({ film }: { film: Film }) {
  return (
    <Link href={`/film/${film.id}`} className="card">
      <div className="poster" style={{ background: film.warna }}>
        {film.judul.charAt(0)}
      </div>
      <h3>{film.judul}</h3>
      <p className="meta">
        {film.genre.join(", ")} • {film.tahun}
      </p>
    </Link>
  );
}