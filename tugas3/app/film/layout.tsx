import type { ReactNode } from "react";
import { filmList } from "../data/film";
import { daftarGenre } from "../data/genre";

export default function FilmLayout({ children }: { children: ReactNode }) {
  const jumlahGenre = daftarGenre.length - 1;

  return (
    <div className="katalog-wrap">
      <aside className="sidebar">
        <h3>🎬 Katalog Film</h3>
        <p>
          Pilih judul untuk melihat sutradara, durasi, dan sinopsis. Layout ini
          dipakai bersama oleh halaman daftar dan halaman detail.
        </p>
        <div className="sidebar-stat">
          <div>
            <strong>{filmList.length}</strong>
            <span>Film</span>
          </div>
          <div>
            <strong>{jumlahGenre}</strong>
            <span>Genre</span>
          </div>
        </div>
      </aside>
      <div className="katalog-content">{children}</div>
    </div>
  );
}