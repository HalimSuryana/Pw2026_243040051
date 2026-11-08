import { rupiah } from "./helper";

interface KartuProps {
  judul: string;
  nilai: number;
  varian: "saldo" | "masuk" | "keluar";
}

// Kartu angka yang dipakai ulang untuk saldo, pemasukan, dan pengeluaran
export default function Kartu({ judul, nilai, varian }: KartuProps) {
  if (varian === "saldo") {
    return (
      <div className="bal">
        <small>{judul}</small>
        <div className="n">{rupiah(nilai)}</div>
      </div>
    );
  }
  return (
    <div className="mini">
      <small>{judul}</small>
      <b className={varian === "masuk" ? "in" : "out"}>{rupiah(nilai)}</b>
    </div>
  );
}
