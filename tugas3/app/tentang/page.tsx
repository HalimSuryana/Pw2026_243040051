import type { Metadata } from "next";

export const metadata: Metadata = { title: "Tentang - CineKatalog" };

export default function Tentang() {
  return (
    <section>
      <h1>Tentang</h1>
      <p>CineKatalog adalah proyek latihan Next.js 16 yang memakai App Router, Root Layout, Nested Layout, Dynamic Route, dan Client Component.</p>
      <ul className="plain">
        <li>Framework: Next.js 16 (App Router)</li>
        <li>Bahasa: TypeScript</li>
        <li>Data: file statis lokal</li>
      </ul>
    </section>
  );
}