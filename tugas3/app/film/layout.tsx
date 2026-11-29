export default function FilmLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="katalog-wrap">
      <aside className="sidebar">
        <h3>Katalog Film</h3>
        <p>Pilih judul untuk melihat sutradara, durasi, dan sinopsis. Layout ini dipakai bersama oleh halaman daftar dan halaman detail.</p>
      </aside>
      <div className="katalog-content">{children}</div>
    </div>
  );
}