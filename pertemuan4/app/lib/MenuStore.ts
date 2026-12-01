export interface MenuItem {
  id: number;
  nama: string;
  kategori: string;
  harga: number;
  tersedia: boolean;
}

declare global {
  var daftarMenuStore: MenuItem[] | undefined;
}

const dataAwal: MenuItem[] = [
  {
    id: 1,
    nama: "Es Kopi Susu Latte",
    kategori: "Kopi",
    harga: 22000,
    tersedia: true,
  },
  {
    id: 2,
    nama: "Americano Dingin",
    kategori: "Kopi",
    harga: 18000,
    tersedia: true,
  },
  {
    id: 3,
    nama: "Croissant Mentega",
    kategori: "Camilan",
    harga: 20000,
    tersedia: false,
  },
];

if (!globalThis.daftarMenuStore) {
  globalThis.daftarMenuStore = [...dataAwal];
}

export function getSemuaMenu(): MenuItem[] {
  return globalThis.daftarMenuStore ?? [];
}

export function setSemuaMenu(daftarBaru: MenuItem[]): void {
  globalThis.daftarMenuStore = daftarBaru;
}