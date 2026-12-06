import { NextResponse } from 'next/server';
import { getSemuaFilm, setSemuaFilm } from '@/lib/filmstore';

type KonteksRute = { params: Promise<{ id: string }> };

// GET /api/film/:id
export async function GET(_request: Request, { params }: KonteksRute) {
  const { id } = await params; // Wajib await params di Next.js 16
  const film = getSemuaFilm().find((f) => f.id === Number(id));

  if (!film) {
    return NextResponse.json(
      { pesan: `Film dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }
  return NextResponse.json({ data: film }, { status: 200 });
}

// PATCH /api/film/:id (ubah status ditonton dan/atau rating)
export async function PATCH(request: Request, { params }: KonteksRute) {
  const { id } = await params;
  const film = getSemuaFilm().find((f) => f.id === Number(id));

  if (!film) {
    return NextResponse.json(
      { pesan: `Film dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  try {
    const body = await request.json();

    if (body.ditonton === undefined && body.rating === undefined) {
      return NextResponse.json(
        { pesan: 'Kirim minimal salah satu field: ditonton atau rating.' },
        { status: 400 }
      );
    }

    // Validasi dulu semuanya sebelum mengubah data
    if (body.ditonton !== undefined && typeof body.ditonton !== 'boolean') {
      return NextResponse.json(
        { pesan: 'Field ditonton harus bernilai true atau false.' },
        { status: 400 }
      );
    }
    if (
      body.rating !== undefined &&
      (typeof body.rating !== 'number' || body.rating < 0 || body.rating > 10)
    ) {
      return NextResponse.json(
        { pesan: 'Rating harus angka antara 0 sampai 10.' },
        { status: 400 }
      );
    }

    if (body.ditonton !== undefined) film.ditonton = body.ditonton;
    if (body.rating !== undefined) film.rating = body.rating;

    return NextResponse.json(
      { pesan: 'Data film berhasil diperbarui.', data: film },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }
}

// DELETE /api/film/:id
export async function DELETE(_request: Request, { params }: KonteksRute) {
  const { id } = await params;
  const daftar = getSemuaFilm();
  const ada = daftar.some((f) => f.id === Number(id));

  if (!ada) {
    return NextResponse.json(
      { pesan: `Film dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  setSemuaFilm(daftar.filter((f) => f.id !== Number(id)));
  return NextResponse.json(
    { pesan: `Film dengan ID ${id} berhasil dihapus.` },
    { status: 200 }
  );
}