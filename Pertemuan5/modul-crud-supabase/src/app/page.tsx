import { getNotes, createNote, updateNote, deleteNote } from "./actions";

export const dynamic = "force-dynamic";

type Note = {
  id: number;
  title: string;
  content: string;
  category: string;
  createdAt: Date;
};

export default async function HomePage() {
  const notes: Note[] = await getNotes();

  return (
    <main className="max-w-xl mx-auto p-6 space-y-6">
      <h1 className="text-xl font-bold">
        Catatan Praktikum (Next.js + Prisma + Supabase)
      </h1>

      {/* Tambah catatan */}
      <form action={createNote} className="border rounded p-4 space-y-3">
        <h2 className="font-semibold">Tambah Catatan Baru</h2>

        <input
          type="text"
          name="title"
          placeholder="Judul catatan..."
          className="w-full border rounded p-2 text-sm"
          required
        />

        <textarea
          name="content"
          placeholder="Tulis isi catatan..."
          rows={3}
          className="w-full border rounded p-2 text-sm"
          required
        />

        <label htmlFor="category" className="sr-only">
          Kategori
        </label>

        <select
          id="category"
          name="category"
          defaultValue="Umum"
          className="w-full border rounded p-2 text-sm"
        >
          <option value="Kuliah">Kuliah</option>
          <option value="Pribadi">Pribadi</option>
          <option value="Umum">Umum</option>
        </select>

        <button
          type="submit"
          className="bg-black text-white px-4 py-2 rounded text-sm"
        >
          Simpan Catatan
        </button>
      </form>

      {/* Daftar catatan */}
      <section className="space-y-3">
        <h2 className="font-semibold">
          Daftar Catatan Tersimpan ({notes.length})
        </h2>

        {notes.length === 0 ? (
          <p className="text-sm text-gray-500">
            Belum ada catatan di database.
          </p>
        ) : (
          notes.map((note) => (
            <div key={note.id} className="border rounded p-4 space-y-3">

              <span className="inline-block bg-gray-200 text-gray-700 px-3 py-1 rounded text-xs">
                {note.category}
              </span>

              {/* Edit catatan */}
              <form action={updateNote} className="space-y-2">
                <input type="hidden" name="id" value={note.id} />

                <input
                  type="text"
                  name="title"
                  defaultValue={note.title}
                  aria-label="Judul catatan"
                  className="w-full border-0 border-b border-gray-300 rounded-none px-0 py-1 font-semibold text-sm focus:outline-none"
                  required
                />

                <textarea
                  name="content"
                  defaultValue={note.content}
                  rows={3}
                  className="w-full border rounded p-2 text-sm"
                  required
                />

                <button
                  type="submit"
                  className="bg-blue-600 text-white px-3 py-2 rounded text-xs"
                >
                  Simpan Perubahan
                </button>
              </form>

              {/* Hapus catatan */}
              <form action={deleteNote}>
                <input type="hidden" name="id" value={note.id} />

                <button
                  type="submit"
                  className="text-red-600 underline text-xs"
                >
                  Hapus Catatan
                </button>
              </form>
            </div>
          ))
        )}
      </section>
    </main>
  );
}