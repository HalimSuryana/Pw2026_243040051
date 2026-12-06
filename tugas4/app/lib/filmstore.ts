export type Film = {
  id: number;
  judul: string;
  genre: string;
  negara: string; // kode negara ISO 2 huruf, misalnya 'US', 'KR', 'JP'
  tahun: number;
  rating: number;
  ditonton: boolean;
  poster?: string; // path gambar di folder public, misalnya '/poster/parasite.jpg'
};

const dataAwal: Film[] = [
  // Amerika Serikat, Inggris, dan Selandia Baru
  { id: 1, judul: 'Avatar', genre: 'Sci-Fi', negara: 'US', tahun: 2009, rating: 7.9, ditonton: true, poster: '/poster/avatar.jpg' },
  { id: 2, judul: 'Avengers: Endgame', genre: 'Aksi', negara: 'US', tahun: 2019, rating: 8.4, ditonton: true, poster: '/poster/avengers-endgame.jpg' },
  { id: 3, judul: 'Titanic', genre: 'Drama', negara: 'US', tahun: 1997, rating: 7.9, ditonton: true, poster: '/poster/titanic.jpg' },
  { id: 4, judul: 'The Dark Knight', genre: 'Aksi', negara: 'US', tahun: 2008, rating: 9.0, ditonton: true, poster: '/poster/the-dark-knight.jpg' },
  { id: 5, judul: 'Inception', genre: 'Sci-Fi', negara: 'US', tahun: 2010, rating: 8.8, ditonton: false, poster: '/poster/inception.jpg' },
  { id: 6, judul: 'Interstellar', genre: 'Sci-Fi', negara: 'US', tahun: 2014, rating: 8.7, ditonton: false, poster: '/poster/interstellar.jpg' },
  { id: 7, judul: 'Parasite', genre: 'Drama', negara: 'KR', tahun: 2019, rating: 8.5, ditonton: true, poster: '/poster/parasite.jpg' },
  { id: 8, judul: 'Joker', genre: 'Drama', negara: 'US', tahun: 2019, rating: 8.4, ditonton: false, poster: '/poster/joker.jpg' },
  { id: 9, judul: 'Spirited Away', genre: 'Animasi', negara: 'JP', tahun: 2001, rating: 8.6, ditonton: true, poster: '/poster/spirited-away.jpg' },
  { id: 10, judul: 'The Lion King', genre: 'Animasi', negara: 'US', tahun: 1994, rating: 8.5, ditonton: false, poster: '/poster/the-lion-king.jpg' },
  { id: 11, judul: 'Your Name', genre: 'Animasi', negara: 'JP', tahun: 2016, rating: 8.4, ditonton: false, poster: '/poster/your-name.jpg' },
  { id: 12, judul: 'Jurassic Park', genre: 'Sci-Fi', negara: 'US', tahun: 1993, rating: 8.2, ditonton: true, poster: '/poster/jurassic-park.jpg' },
  { id: 13, judul: "Harry Potter and the Sorcerer's Stone", genre: 'Fantasi', negara: 'GB', tahun: 2001, rating: 7.6, ditonton: true, poster: '/poster/harry-potter.jpg' },
  { id: 14, judul: 'The Lord of the Rings: The Return of the King', genre: 'Fantasi', negara: 'NZ', tahun: 2003, rating: 9.0, ditonton: false, poster: '/poster/lotr-return-of-the-king.jpg' },

  // Film mancanegara tambahan (rating perkiraan, bisa kamu ubah lewat tombol rating)
  { id: 15, judul: 'Train to Busan', genre: 'Horor', negara: 'KR', tahun: 2016, rating: 7.6, ditonton: false, poster: '/poster/train-to-busan.jpg' },
  { id: 16, judul: 'Oldboy', genre: 'Aksi', negara: 'KR', tahun: 2003, rating: 8.3, ditonton: false, poster: '/poster/oldboy.jpg' },
  { id: 17, judul: "Howl's Moving Castle", genre: 'Animasi', negara: 'JP', tahun: 2004, rating: 8.2, ditonton: false, poster: '/poster/howls-moving-castle.jpg' },
  { id: 18, judul: '3 Idiots', genre: 'Drama', negara: 'IN', tahun: 2009, rating: 8.4, ditonton: false, poster: '/poster/3-idiots.jpg' },
  { id: 19, judul: 'Dangal', genre: 'Drama', negara: 'IN', tahun: 2016, rating: 8.3, ditonton: false, poster: '/poster/dangal.jpg' },
  { id: 20, judul: 'Amélie', genre: 'Drama', negara: 'FR', tahun: 2001, rating: 8.3, ditonton: false, poster: '/poster/amelie.jpg' },
  { id: 21, judul: 'The Intouchables', genre: 'Drama', negara: 'FR', tahun: 2011, rating: 8.5, ditonton: false, poster: '/poster/the-intouchables.jpg' },
  { id: 22, judul: 'Pengabdi Setan', genre: 'Horor', negara: 'ID', tahun: 2017, rating: 6.5, ditonton: false, poster: '/poster/pengabdi-setan.jpg' },
  { id: 23, judul: 'The Raid', genre: 'Aksi', negara: 'ID', tahun: 2011, rating: 7.6, ditonton: false, poster: '/poster/the-raid.jpg' },
  { id: 24, judul: 'City of God', genre: 'Drama', negara: 'BR', tahun: 2002, rating: 8.6, ditonton: false, poster: '/poster/city-of-god.jpg' },
  { id: 25, judul: 'The Lives of Others', genre: 'Drama', negara: 'DE', tahun: 2006, rating: 8.4, ditonton: false, poster: '/poster/the-lives-of-others.jpg' },
  { id: 26, judul: "Pan's Labyrinth", genre: 'Fantasi', negara: 'ES', tahun: 2006, rating: 8.2, ditonton: false, poster: '/poster/pans-labyrinth.jpg' },
  { id: 27, judul: 'Life Is Beautiful', genre: 'Drama', negara: 'IT', tahun: 1997, rating: 8.6, ditonton: false, poster: '/poster/life-is-beautiful.jpg' },
  { id: 28, judul: 'Crouching Tiger, Hidden Dragon', genre: 'Aksi', negara: 'CN', tahun: 2000, rating: 7.9, ditonton: false, poster: '/poster/crouching-tiger.jpg' },
];

let dataFilm: Film[] = dataAwal.map((film) => ({ ...film }));

export function getSemuaFilm(): Film[] {
  return dataFilm;
}

export function setSemuaFilm(daftarFilm: Film[]): void {
  dataFilm = daftarFilm;
}