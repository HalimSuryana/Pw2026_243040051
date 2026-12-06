export type Film = {
  id: number;
  judul: string;
  genre: string;
  tahun: number;
  rating: number;
  ditonton: boolean;
};

const dataAwal: Film[] = [
  { id: 1, judul: 'Avatar', genre: 'Sci-Fi', tahun: 2009, rating: 7.9, ditonton: true },
  { id: 2, judul: 'Avengers: Endgame', genre: 'Aksi', tahun: 2019, rating: 8.4, ditonton: true },
  { id: 3, judul: 'Titanic', genre: 'Drama', tahun: 1997, rating: 7.9, ditonton: true },
  { id: 4, judul: 'The Dark Knight', genre: 'Aksi', tahun: 2008, rating: 9.0, ditonton: true },
  { id: 5, judul: 'Inception', genre: 'Sci-Fi', tahun: 2010, rating: 8.8, ditonton: false },
  { id: 6, judul: 'Interstellar', genre: 'Sci-Fi', tahun: 2014, rating: 8.7, ditonton: false },
  { id: 7, judul: 'Parasite', genre: 'Drama', tahun: 2019, rating: 8.5, ditonton: true },
  { id: 8, judul: 'Joker', genre: 'Drama', tahun: 2019, rating: 8.4, ditonton: false },
  { id: 9, judul: 'Spirited Away', genre: 'Animasi', tahun: 2001, rating: 8.6, ditonton: true },
  { id: 10, judul: 'The Lion King', genre: 'Animasi', tahun: 1994, rating: 8.5, ditonton: false },
  { id: 11, judul: 'Your Name', genre: 'Animasi', tahun: 2016, rating: 8.4, ditonton: false },
  { id: 12, judul: 'Jurassic Park', genre: 'Sci-Fi', tahun: 1993, rating: 8.2, ditonton: true },
  { id: 13, judul: "Harry Potter and the Sorcerer's Stone", genre: 'Fantasi', tahun: 2001, rating: 7.6, ditonton: true },
  { id: 14, judul: 'The Lord of the Rings: The Return of the King', genre: 'Fantasi', tahun: 2003, rating: 9.0, ditonton: false },
];

let dataFilm: Film[] = dataAwal.map((film) => ({ ...film }));

export function getSemuaFilm(): Film[] {
  return dataFilm;
}

export function setSemuaFilm(daftarFilm: Film[]): void {
  dataFilm = daftarFilm;
}