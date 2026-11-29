import type { Metadata } from "next";

export const metadata: Metadata = { title: "Kontak - CineKatalog" };

export default function Kontak() {
  return (
    <section>
      <h1>Kontak</h1>
      <p>Punya rekomendasi film untuk ditambahkan ke katalog? Hubungi kami.</p>
      <ul className="plain">
        <li>Email: halo@cinekatalog.example</li>
        <li>Instagram: @cinekatalog.example</li>
      </ul>
    </section>
  );
}