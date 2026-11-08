import { useState, type FormEvent } from "react";

type FormTugasProps = {
  onTambah: (judul: string) => void;
};

function FormTugas({ onTambah }: FormTugasProps) {
  const [judul, setJudul] = useState("");

  const kirimForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const judulBersih = judul.trim();

    if (!judulBersih) return;

    onTambah(judulBersih);
    setJudul("");
  };

  return (
    <form className="baris" onSubmit={kirimForm}>
      <input
        className="input"
        type="text"
        value={judul}
        onChange={(event) => setJudul(event.target.value)}
        placeholder="Masukkan tugas baru"
        aria-label="Judul tugas baru"
      />
      <button className="tombol" type="submit" disabled={!judul.trim()}>
        Tambah
      </button>
    </form>
  );
}

export default FormTugas;
