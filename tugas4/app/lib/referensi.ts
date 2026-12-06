// Fungsi pengambil data dari API publik gratis Studio Ghibli (tanpa API Key).
// Dipanggil langsung oleh Server Component (bukan lewat Route Handler).

export type FilmGhibli = {
  id: string; // berupa UUID, bukan angka
  title: string;
  original_title: string;
  description: string;
  director: string;
  producer: string;
  release_date: string;
  running_time: string;
  rt_score: string;
};

const BASE_URL = 'https://ghibliapi.vercel.app/films';

export async function getDaftarFilm(limit = 6): Promise<FilmGhibli[]> {
  const res = await fetch(BASE_URL, { cache: 'no-store' });

  if (!res.ok) {
    throw new Error('Gagal mengambil data dari API publik Studio Ghibli.');
  }

  const hasil: FilmGhibli[] = await res.json();
  return hasil.slice(0, limit);
}

// Mengembalikan null jika film tidak ditemukan (404), agar halaman bisa memanggil notFound()
export async function getDetailFilm(id: string): Promise<FilmGhibli | null> {
  const res = await fetch(`${BASE_URL}/${encodeURIComponent(id)}`, { cache: 'no-store' });

  if (res.status === 404) {
    return null;
  }
  if (!res.ok) {
    throw new Error('Gagal mengambil detail film dari API publik Studio Ghibli.');
  }

  return res.json();
}