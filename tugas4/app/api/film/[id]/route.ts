import { NextResponse } from 'next/server';
import { getSemuaFilm, setSemuaFilm } from '@/lib/filmstore';

type Konteks = { params: Promise<{ id: string }> };

function tidakDitemukan(id: string) {
  return NextResponse.json(
    { pesan: `Film dengan ID ${id} tidak ditemukan.` },
    { status: 404 }
  );
}

export async function GET(_request: Request, { params }: Konteks) {
  const { id } = await params;
  const film = getSemuaFilm().find((f) => f.id === Number(id));
  if (!film) return tidakDitemukan(id);
  return NextResponse.json({ data: film }, { status: 200 });
}

export async function PATCH(request: Request, { params }: Konteks) {
  const { id } = await params;
  const film = getSemuaFilm().find((f) => f.id === Number(id));
  if (!film) return tidakDitemukan(id);

  try {
    const body = await request.json();
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json(
        { pesan: 'Format data harus berupa objek JSON.' },
        { status: 400 }
      );
    }

    if (body.ditonton === undefined && body.rating === undefined) {
      return NextResponse.json(
        { pesan: 'Kirim ditonton (boolean) atau rating (0-10).' },
        { status: 400 }
      );
    }
    if (body.ditonton !== undefined && typeof body.ditonton !== 'boolean') {
      return NextResponse.json(
        { pesan: 'Field ditonton harus bernilai true atau false.' },
        { status: 400 }
      );
    }
    if (
      body.rating !== undefined &&
      (typeof body.rating !== 'number' ||
        !Number.isFinite(body.rating) ||
        body.rating < 0 ||
        body.rating > 10)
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

export async function DELETE(_request: Request, { params }: Konteks) {
  const { id } = await params;
  const daftar = getSemuaFilm();
  if (!daftar.some((f) => f.id === Number(id))) return tidakDitemukan(id);

  setSemuaFilm(daftar.filter((f) => f.id !== Number(id)));
  return NextResponse.json({ pesan: `Film dengan ID ${id} berhasil dihapus.` }, { status: 200 });
}