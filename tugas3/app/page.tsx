import Link from "next/link";
import { filmList } from "./data/film";
import { daftarGenre } from "./data/genre";
import FilmCard from "./components/FilmCard";

export default function Beranda() {
  const unggulan = [...filmList].sort((a, b) => b.rating - a.rating).slice(0, 3);
  const genreList = daftarGenre.filter((g) => g !== "Semua");
  const rataRata = (filmList.reduce((t, f) => t + f.rating, 0) / filmList.length).toFixed(1);

  return (
    <div className="beranda">
      {/* Hero */}
      <section className="hero">
        <span className="badge">🎬 Katalog Film Pilihan</span>
        <h1>
          Temukan Film <span className="sorot">Favoritmu</span> Berikutnya
        </h1>
        <p>
          Jelajahi koleksi film dunia dan Indonesia, dari sci-fi yang bikin mikir
          sampai horor yang bikin merinding. Lihat sutradara, durasi, dan sinopsis
          dalam satu tempat.
        </p>
        <div className="hero-aksi">
          <Link href="/film" className="cta">Jelajahi Katalog →</Link>
          <Link href="/tentang" className="cta-outline">Tentang Kami</Link>
        </div>
      </section>

      {/* Statistik */}
      <section className="stat-wrap">
        <div className="stat">
          <strong>{filmList.length}</strong>
          <span>Film</span>
        </div>
        <div className="stat">
          <strong>{genreList.length}</strong>
          <span>Genre</span>
        </div>
        <div className="stat">
          <strong>★ {rataRata}</strong>
          <span>Rata-rata rating</span>
        </div>
      </section>

      {/* Film unggulan */}
      <section className="blok">
        <div className="blok-head">
          <h2>Film Rating Tertinggi</h2>
          <Link href="/film" className="back">Lihat semua →</Link>
        </div>
        <div className="grid">
          {unggulan.map((f) => (
            <FilmCard key={f.id} film={f} />
          ))}
        </div>
      </section>

      {/* Genre */}
      <section className="blok">
        <h2>Genre Tersedia</h2>
        <div className="filter">
          {genreList.map((g) => (
            <Link key={g} href="/film" className="chip">
              {g}
            </Link>
          ))}
        </div>
      </section>

      {/* Ajakan */}
      <section className="ajakan">
        <h2>Siap mulai menonton?</h2>
        <p>Buka katalog, pilih film, lalu tambahkan ke watchlist-mu.</p>
        <Link href="/film" className="cta">Buka Katalog</Link>
      </section>
    </div>
  );
}