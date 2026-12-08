import { createNote, deleteNote, getNotes, updateNote } from "./actions";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const notes = await getNotes();

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <header className="mb-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
          Modul CRUD
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Catatan Praktikum
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Kelola catatan kuliah, pribadi, dan umum.
        </p>
      </header>

      <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="mb-4 text-lg font-semibold text-slate-900">Tambah Catatan</h2>
        <form action={createNote} className="space-y-4">
          <input
            name="title"
            placeholder="Judul catatan"
            required
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-950 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
          <textarea
            name="content"
            placeholder="Isi catatan"
            required
            rows={4}
            className="w-full resize-y rounded-xl border border-slate-300 px-4 py-3 text-slate-950 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <select
              name="category"
              aria-label="Kategori catatan"
              className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            >
              <option>Umum</option>
              <option>Kuliah</option>
              <option>Pribadi</option>
            </select>
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
            >
              Simpan Catatan
            </button>
          </div>
        </form>
      </section>

      {notes.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
          <p className="font-semibold text-slate-700">Belum ada catatan</p>
          <p className="mt-1 text-sm text-slate-500">
            Tambahkan catatan pertama melalui formulir di atas.
          </p>
        </section>
      ) : (
        <section className="space-y-4">
          {notes.map((note) => (
            <article
              key={note.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                {note.category}
              </span>

              <form action={updateNote} className="mt-4 space-y-3">
                <input type="hidden" name="id" value={note.id} />
                <input
                  name="title"
                  defaultValue={note.title}
                  required
                  aria-label="Judul catatan"
                  className="w-full rounded-lg border-0 border-b border-slate-200 px-1 py-2 text-lg font-bold text-slate-950 outline-none focus:border-blue-500 focus:ring-0"
                />
                <textarea
                  name="content"
                  defaultValue={note.content}
                  required
                  rows={3}
                  aria-label="Isi catatan"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
                <select
                  name="category"
                  defaultValue={note.category}
                  aria-label="Kategori catatan"
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-blue-500"
                >
                  <option>Umum</option>
                  <option>Kuliah</option>
                  <option>Pribadi</option>
                </select>
                <div className="flex items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
                  >
                    Simpan Perubahan
                  </button>
                </div>
              </form>

              <form action={deleteNote} className="mt-3 border-t border-slate-100 pt-3">
                <input type="hidden" name="id" value={note.id} />
                <button
                  type="submit"
                  className="text-sm font-semibold text-red-600 transition hover:text-red-800"
                >
                  Hapus Catatan
                </button>
              </form>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}