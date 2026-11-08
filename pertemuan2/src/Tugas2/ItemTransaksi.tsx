import { rupiah, type Transaksi } from "./helper";

interface ItemTransaksiProps {
  data: Transaksi;
  onHapus: (id: number) => void;
}

// Satu baris transaksi di dalam daftar
export default function ItemTransaksi({ data, onHapus }: ItemTransaksiProps) {
  const masuk = data.jenis === "masuk";
  return (
    <div className="item">
      <div className="t">
        <b>{data.ket}</b>
        <small>{data.kat} · {data.tgl}</small>
      </div>
      <span className={"amt " + (masuk ? "in" : "out")}>
        {masuk ? "+" : "−"}
        {rupiah(data.jumlah)}
      </span>
      <button className="del" aria-label={"Hapus " + data.ket} onClick={() => onHapus(data.id)}>
        ×
      </button>
    </div>
  );
}
