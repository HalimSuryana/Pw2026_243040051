import Link from "next/link";

export default function NotFound() {
  return (
    <section className="nf">
      <h1>404</h1>
      <p>Halaman atau film yang kamu cari tidak ditemukan.</p>
      <Link href="/" className="cta">Kembali ke Beranda</Link>
    </section>
  );
}