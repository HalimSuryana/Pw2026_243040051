export type Film = {
  id: string;
  judul: string;
  genre: string[];
  tahun: number;
  sutradara: string;
  durasi: string;
  rating: number;
  warna: string;
  sinopsis: string;
};

export const filmList: Film[] = [
  { id: "1", judul: "Inception", genre: ["Sci-Fi", "Aksi"], tahun: 2010, sutradara: "Christopher Nolan", durasi: "148 menit", rating: 8.8, warna: "#1d4ed8", sinopsis: "Seorang pencuri yang mencuri rahasia lewat mimpi diberi tugas mustahil: menanamkan sebuah ide ke dalam pikiran target." },
  { id: "2", judul: "Interstellar", genre: ["Sci-Fi", "Drama"], tahun: 2014, sutradara: "Christopher Nolan", durasi: "169 menit", rating: 8.7, warna: "#0f766e", sinopsis: "Saat Bumi mulai tak layak huni, sekelompok astronot melintasi lubang cacing untuk mencari planet baru bagi umat manusia." },
  { id: "3", judul: "The Dark Knight", genre: ["Aksi", "Thriller"], tahun: 2008, sutradara: "Christopher Nolan", durasi: "152 menit", rating: 9.0, warna: "#374151", sinopsis: "Batman menghadapi Joker, penjahat kacau yang menguji batas moral Gotham dan para pelindungnya." },
  { id: "4", judul: "Parasite", genre: ["Thriller", "Drama"], tahun: 2019, sutradara: "Bong Joon-ho", durasi: "132 menit", rating: 8.5, warna: "#4d7c0f", sinopsis: "Keluarga miskin menyusup bekerja di rumah keluarga kaya, hingga hubungan kedua keluarga berubah menjadi tak terduga." },
  { id: "5", judul: "Laskar Pelangi", genre: ["Drama"], tahun: 2008, sutradara: "Riri Riza", durasi: "124 menit", rating: 7.8, warna: "#b45309", sinopsis: "Sepuluh murid dan dua guru berjuang mempertahankan sekolah sederhana mereka di Belitung demi mimpi dan pendidikan." },
  { id: "6", judul: "Pengabdi Setan", genre: ["Horor"], tahun: 2017, sutradara: "Joko Anwar", durasi: "107 menit", rating: 6.5, warna: "#991b1b", sinopsis: "Sebuah keluarga di rumah terpencil mulai diteror kejadian mengerikan setelah sang ibu meninggal dunia." },
];

export function getFilmById(id: string): Film | undefined {
  return filmList.find((f) => f.id === id);
}