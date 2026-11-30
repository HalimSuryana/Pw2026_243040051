import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getFilmById } from "../../data/film";
import WatchlistButton from "../../components/WatchlistButton";

type Props = { params: Promise<{ id: string }> };

export const instant = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const film = getFilmById(id);
  return { title: film ? `${film.judul} - CineKatalog` : "Tidak ditemukan" };
}

export default async function DetailFilm({ params }: Props) {
  const { id } = await params;
  const film = getFilmById(id);

  if (!film) {
    notFound();
  }

  return (
    <article>
      <Link href="/film" className="back">
        ← Kembali ke katalog
      </Link>
      <div className="detail">
        <div className="poster big" style={{ background: film.warna }}>
          {film.judul.charAt(0)}
        </div>
        <div>
          <h1>{film.judul}</h1>
          <p className="meta">
            {film.genre.join(", ")} • {film.tahun} • ★ {film.rating}
          </p>
          <p>{film.sinopsis}</p>
          <ul className="plain">
            <li>
              <strong>Sutradara:</strong> {film.sutradara}
            </li>
            <li>
              <strong>Durasi:</strong> {film.durasi}
            </li>
          </ul>
          <WatchlistButton />
        </div>
      </div>
    </article>
  );
}
