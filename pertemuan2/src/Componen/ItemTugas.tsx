export type Tugas = {
  id: number;
  judul: string;
  selesai: boolean;
};

type ItemTugasProps = {
  tugas: Tugas;
  onUbahStatus: (id: number) => void;
  onHapus: (id: number) => void;
};

function ItemTugas({ tugas, onUbahStatus, onHapus }: ItemTugasProps) {
  return (
    <li className="item">
      <span className={tugas.selesai ? "selesai" : undefined}>
        {tugas.judul}
      </span>
      <button
        className="tombol tombol-kecil"
        type="button"
        onClick={() => onUbahStatus(tugas.id)}
        aria-label={
          tugas.selesai
            ? `Tandai ${tugas.judul} belum selesai`
            : `Tandai ${tugas.judul} selesai`
        }
      >
        {tugas.selesai ? "Batalkan" : "Selesai"}
      </button>
      <button
        className="tombol tombol-merah tombol-kecil"
        type="button"
        onClick={() => onHapus(tugas.id)}
        aria-label={`Hapus ${tugas.judul}`}
      >
        Hapus
      </button>
    </li>
  );
}

export default ItemTugas;
