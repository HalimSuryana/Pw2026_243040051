import { useState } from "react";

function Penghitung() {
  const [jumlah, setJumlah] = useState(0);

  return (
    <p>
      Penghitung: {jumlah}{" "}
      <button
        className="tombol tombol-kecil"
        type="button"
        onClick={() => setJumlah((nilaiSaatIni) => nilaiSaatIni + 1)}
      >
        Tambah hitungan
      </button>
    </p>
  );
}

export default Penghitung;
