import { NextResponse } from 'next/server';
import { getSemuaFilm, type Film } from '@/lib/filmstore';

// GET /api/film, /api/film?cari=inter, /api/film?genre=Drama, atau /api/film?negara=KR
// Filter boleh digabung, misalnya /api/film?genre=Drama&negara=KR
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get('cari') || '').trim().toLowerCase();
  const genre = (searchParams.get('genre') || '').trim();
  const negara = (searchParams.get('negara') || '').trim();

  let hasil = getSemuaFilm();

  if (kataKunci) {
    hasil = hasil.filter((f) => f.judul.toLowerCase().includes(kataKunci));
  }
  if (genre && genre !== 'Semua') {
    hasil = hasil.filter((f) => f.genre.toLowerCase() === genre.toLowerCase());
  }
  if (negara && negara !== 'Semua') {
    hasil = hasil.filter((f) => f.negara.toLowerCase() === negara.toLowerCase());
  }

  return NextResponse.json({ total: hasil.length, data: hasil }, { status: 200 });
}

// POST /api/film untuk menambah film baru
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const judul = typeof body.judul === 'string' ? body.judul.trim() : '';
    const genre =
      typeof body.genre === 'string' && body.genre.trim() ? body.genre.trim() : 'Lainnya';
    // Kode negara disimpan huruf besar, 'XX' dipakai jika negara tidak diisi
    const negara =
      typeof body.negara === 'string' && body.negara.trim()
        ? body.negara.trim().toUpperCase()
        : 'XX';
    // Poster opsional: hanya path lokal di folder public, misalnya '/poster/film.jpg'
    const poster =
      typeof body.poster === 'string' && body.poster.trim().startsWith('/')
        ? body.poster.trim()
        : undefined;
    const tahun = Number(body.tahun);
    const rating = Number(body.rating ?? 0);
    const tahunMaks = new Date().getFullYear() + 5;

    if (
      !judul ||
      !Number.isInteger(tahun) ||
      tahun < 1888 ||
      tahun > tahunMaks ||
      !Number.isFinite(rating) ||
      rating < 0 ||
      rating > 10
    ) {
      return NextResponse.json(
        {
          pesan: `Judul wajib diisi, tahun harus bilangan bulat 1888 sampai ${tahunMaks}, dan rating harus 0 sampai 10.`,
        },
        { status: 400 }
      );
    }

    const daftar = getSemuaFilm();
    const idBaru = daftar.length > 0 ? Math.max(...daftar.map((f) => f.id)) + 1 : 1;
    const filmBaru: Film = {
      id: idBaru,
      judul,
      genre,
      negara,
      tahun,
      rating,
      ditonton: false,
      poster,
    };
    daftar.push(filmBaru);

    return NextResponse.json(
      { pesan: 'Film berhasil ditambahkan.', data: filmBaru },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }
}