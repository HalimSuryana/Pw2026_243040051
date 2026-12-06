import Link from 'next/link';
import { getDaftarFilm } from '@/lib/referensi';

// Skor 90 ke atas hijau, selain itu kuning
function warnaSkor(skor: string) {
  return Number(skor) >= 90 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800';
}

export default async function HalamanReferensi() {
  // Server Component: data diambil langsung di server tanpa useState / useEffect
  const daftarFilm = await getDaftarFilm(6);

  return (
    <section className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-emerald-700 via-teal-700 to-cyan-800 p-6 text-white shadow-lg md:p-8">
        <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-200">
          Server Component | API Publik Gratis
        </p>
        <h1 className="mt-2 text-2xl font-extrabold md:text-3xl">Referensi Film</h1>
        <p className="mt-1 text-sm text-emerald-50">
          Data diambil di Server Component dari ghibliapi.vercel.app/films. Klik kartu untuk
          melihat detail.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {daftarFilm.map((film) => (
          <Link
            key={film.id}
            href={`/referensi/${film.id}`}
            className="group flex flex-col justify-between gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500">{film.release_date}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${warnaSkor(film.rt_score)}`}
                >
                  RT {film.rt_score}
                </span>
              </div>
              <h2 className="text-lg font-bold leading-snug text-slate-900 group-hover:text-teal-700">
                {film.title}
              </h2>
              <p className="text-xs text-slate-500">{film.original_title}</p>
            </div>
            <p className="border-t border-slate-100 pt-3 text-xs text-slate-600">
              Sutradara: <span className="font-semibold">{film.director}</span> | {film.running_time}{' '}
              menit
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}