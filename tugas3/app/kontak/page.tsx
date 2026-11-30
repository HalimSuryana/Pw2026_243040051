import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Kontak - CineKatalog" };

const kontak = [
  { ikon: "✉️", judul: "Email", isi: "halo@cinekatalog.example", href: "mailto:halo@cinekatalog.example" },
  { ikon: "📸", judul: "Instagram", isi: "@cinekatalog.example", href: "https://instagram.com" },
  { ikon: "📍", judul: "Lokasi", isi: "Bandung, Jawa Barat", href: "/tentang" },
];

const faq = [
  { tanya: "Apakah katalog ini gratis?", jawab: "Ya, seluruh isi katalog dapat dilihat tanpa biaya." },
  { tanya: "Bagaimana mengusulkan film baru?", jawab: "Kirim judul film yang kamu rekomendasikan lewat email kami." },
  { tanya: "Apakah data film selalu diperbarui?", jawab: "Data masih berupa contoh statis untuk keperluan belajar." },
];

export default function Kontak() {
  return (
    <div className="halaman">
      <section className="hero kecil">
        <span className="badge">💬 Hubungi Kami</span>
        <h1>
          Mari <span className="sorot">Terhubung</span>
        </h1>
        <p>
          Punya rekomendasi film, saran, atau pertanyaan? Pilih salah satu
          saluran di bawah ini, dan kami akan senang membantu.
        </p>
      </section>

      <section className="blok">
        <h2>Saluran Kontak</h2>
        <div className="kartu-3">
          {kontak.map((k) => (
            <Link key={k.judul} href={k.href} className="info-card kontak-card">
              <div className="ikon">{k.ikon}</div>
              <h3>{k.judul}</h3>
              <p>{k.isi}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="blok">
        <h2>Pertanyaan Umum</h2>
        <div className="faq">
          {faq.map((f) => (
            <div key={f.tanya} className="faq-item">
              <strong>{f.tanya}</strong>
              <p>{f.jawab}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="ajakan">
        <h2>Ingin lihat koleksi kami dulu?</h2>
        <p>Jelajahi katalog film dan temukan tontonan berikutnya.</p>
        <Link href="/film" className="cta">Buka Katalog</Link>
      </section>
    </div>
  );
}