import type { Metadata } from "next";
import { filmList } from "../data/film";
import { daftarGenre } from "../data/genre";
import FilterGenre from "../components/FilterGenre";

export const metadata: Metadata = { title: "Katalog Film - CineKatalog" };

export default function DaftarFilm() {
  return (
    <section>
      <h1>Daftar Film</h1>
      <FilterGenre films={filmList} daftarGenre={daftarGenre} />
    </section>
  );
}