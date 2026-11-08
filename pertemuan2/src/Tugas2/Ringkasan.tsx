import Kartu from "./Kartu";

interface RingkasanProps {
  masuk: number;
  keluar: number;
}

export default function Ringkasan({ masuk, keluar }: RingkasanProps) {
  return (
    <div>
      <Kartu judul="Saldo saat ini" nilai={masuk - keluar} varian="saldo" />
      <div className="row2">
        <Kartu judul="Pemasukan" nilai={masuk} varian="masuk" />
        <Kartu judul="Pengeluaran" nilai={keluar} varian="keluar" />
      </div>
    </div>
  );
}
