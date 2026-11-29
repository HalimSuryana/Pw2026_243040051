import Link from "next/link";

export default function Beranda() {
  return (
    <section>
      <h1>Selamat Datang di CineKatalog</h1>
      <p>Jelajahi katalog film pilihan, dari sci-fi, drama, hingga horor, baik film dunia maupun film Indonesia.</p>
      <Link href="/film" className="cta">Lihat Katalog Film →</Link>
    </section>
  );
}