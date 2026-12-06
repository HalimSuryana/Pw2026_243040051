import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getDetailFilm } from '@/lib/referensi';

export default async function HalamanDetailReferensi({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params; // Wajib await params di Next.js 16
  const film = await getDetailFilm(id);

  if (!film) {
    notFound(); // menampilkan halaman 404 bawaan Next.js
  }

  return (
    <section className="space-y-5">
      <Link
        href="/referensi"
        className="inline-block rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-slate-800 shadow-sm ring-1 ring-slate-200 transition hover:bg-slate-50"
      >
        ← Kembali ke Referensi Film
      </Link>

      <article className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-200">
        <div className="relative bg-linear-to-br from-emerald-700 via-teal-700 to-cyan-800 p-6 text-white md:p-8">
          <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="rounded-full bg-white/20 px-3 py-1">Rilis {film.release_date}</span>
            <span className="rounded-full bg-amber-300 px-3 py-1 text-slate-900">
              Skor RT {film.rt_score}
            </span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold">{film.title}</h1>
          <p className="text-sm text-emerald-100">{film.original_title}</p>
        </div>

        <div className="space-y-5 p-6 md:p-8">
          <p className="text-sm leading-relaxed text-slate-700">{film.description}</p>
          <dl className="grid gap-3 md:grid-cols-3">
            {[
              { label: 'Sutradara', nilai: film.director },
              { label: 'Produser', nilai: film.producer },
              { label: 'Durasi', nilai: `${film.running_time} menit` },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
                <dt className="text-xs font-semibold text-slate-500">{item.label}</dt>
                <dd className="mt-0.5 text-sm font-bold text-slate-900">{item.nilai}</dd>
              </div>
            ))}
          </dl>
        </div>
      </article>
    </section>
  );
}