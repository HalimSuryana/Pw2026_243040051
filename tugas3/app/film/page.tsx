import type { Metadata } from "next";
import { filmList } from "../data/film";
import { daftarGenre } from "../data/genre";
import FilterGenre from "../components/FilterGenre";

export const metadata: Metadata = { title: "Katalog Film - CineKatalog" };

export default function DaftarFilm() {
  return (
    <section>
      <div className="judul-halaman">
        <h1>Katalog Film</h1>
        <p>
          Cari, saring, dan urutkan film favoritmu. Klik kartu untuk melihat
          detailnya.
        </p>
      </div>
      <FilterGenre films={filmList} daftarGenre={daftarGenre} />
    </section>
  );
}
