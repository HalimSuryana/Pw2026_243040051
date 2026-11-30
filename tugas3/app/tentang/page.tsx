import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Tentang - CineKatalog" };

const misi = [
  { ikon: "🎞️", judul: "Koleksi Terkurasi", teks: "Film dunia dan Indonesia dipilih agar mudah ditemukan, dari sci-fi sampai horor." },
  { ikon: "🔎", judul: "Informasi Jelas", teks: "Setiap film punya sutradara, durasi, rating, dan sinopsis dalam satu halaman." },
  { ikon: "⭐", judul: "Watchlist Pribadi", teks: "Tandai film yang ingin kamu tonton nanti dengan satu klik." },
];

const fitur = [
  { nama: "Root Layout", ket: "Navbar dan footer dipakai di semua halaman." },
  { nama: "Active Link", ket: "Menu aktif ditandai memakai usePathname()." },
  { nama: "Nested Layout", ket: "Sidebar khusus untuk halaman katalog film." },
  { nama: "Dynamic Route", ket: "Satu file /film/[id] untuk semua detail film." },
  { nama: "not-found", ket: "Halaman 404 untuk URL atau film yang tidak ada." },
  { nama: "Client Component", ket: "Filter genre dan tombol watchlist yang interaktif." },
];

const teknologi = ["Next.js 16", "React 19", "TypeScript", "App Router", "CSS"];

export default function Tentang() {
  return (
    <div className="halaman">
      <section className="hero kecil">
        <span className="badge">ℹ️ Tentang Proyek</span>
        <h1>
          Apa itu <span className="sorot">CineKatalog</span>?
        </h1>
        <p>
          CineKatalog adalah aplikasi katalog film sederhana yang dibuat sebagai
          tugas terstruktur mata kuliah Pemrograman Web, untuk mempraktikkan
          konsep inti Next.js App Router.
        </p>
      </section>

      <section className="blok">
        <h2>Tujuan Kami</h2>
        <div className="kartu-3">
          {misi.map((m) => (
            <div key={m.judul} className="info-card">
              <div className="ikon">{m.ikon}</div>
              <h3>{m.judul}</h3>
              <p>{m.teks}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="blok">
        <h2>Fitur Next.js yang Dipakai</h2>
        <div className="kartu-2">
          {fitur.map((f) => (
            <div key={f.nama} className="fitur-item">
              <strong>{f.nama}</strong>
              <span>{f.ket}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="blok">
        <h2>Teknologi</h2>
        <div className="filter">
          {teknologi.map((t) => (
            <span key={t} className="chip on">{t}</span>
          ))}
        </div>
      </section>

      <section className="ajakan">
        <h2>Ada saran atau pertanyaan?</h2>
        <p>Kami senang mendengar masukan darimu.</p>
        <Link href="/kontak" className="cta">Hubungi Kami</Link>
      </section>
    </div>
  );
}