
"use server";

import { prisma } from "@/app/lib/prisma";
import { revalidatePath } from "next/cache";

// READ: Mengambil seluruh data barang
export async function getBarang() {
  return await prisma.barang.findMany({
    orderBy: { createdAt: "desc" },
  });
}

// SEARCH: Mencari berdasarkan nama atau kategori
export async function searchBarang(keyword: string) {
  return await prisma.barang.findMany({
    where: {
      OR: [
        {
          nama: {
            contains: keyword,
            mode: "insensitive",
          },
        },
        {
          kategori: {
            contains: keyword,
            mode: "insensitive",
          },
        },
      ],
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

// CREATE: Menambahkan barang
export async function createBarang(formData: FormData) {
  const nama = String(formData.get("nama") || "").trim();
  const kategori = String(formData.get("kategori") || "").trim();
  const deskripsi = String(formData.get("deskripsi") || "").trim();
  const stok = Number(formData.get("stok"));
  const kondisi = String(formData.get("kondisi") || "").trim();
  const tersedia = formData.get("tersedia") === "on";
  const tanggalMasuk = new Date(String(formData.get("tanggalMasuk")));

  if (
    !nama ||
    !kategori ||
    !deskripsi ||
    !kondisi ||
    !Number.isInteger(stok) ||
    stok < 0 ||
    isNaN(tanggalMasuk.getTime())
  ) return;

  await prisma.barang.create({
    data: {
      nama,
      kategori,
      deskripsi,
      stok,
      kondisi,
      tersedia,
      tanggalMasuk,
    },
  });

  revalidatePath("/");
}

// UPDATE: Mengubah barang
export async function updateBarang(formData: FormData) {
  const id = Number(formData.get("id"));
  const nama = String(formData.get("nama") || "").trim();
  const kategori = String(formData.get("kategori") || "").trim();
  const deskripsi = String(formData.get("deskripsi") || "").trim();
  const stok = Number(formData.get("stok"));
  const kondisi = String(formData.get("kondisi") || "").trim();
  const tersedia = formData.get("tersedia") === "on";
  const tanggalMasuk = new Date(String(formData.get("tanggalMasuk")));

  if (
    !Number.isInteger(id) ||
    id <= 0 ||
    !nama ||
    !kategori ||
    !deskripsi ||
    !kondisi ||
    !Number.isInteger(stok) ||
    stok < 0 ||
    isNaN(tanggalMasuk.getTime())
  ) return;

  await prisma.barang.update({
    where: { id },
    data: {
      nama,
      kategori,
      deskripsi,
      stok,
      kondisi,
      tersedia,
      tanggalMasuk,
    },
  });

  revalidatePath("/");
}

// DELETE: Menghapus barang
export async function deleteBarang(formData: FormData) {
  const id = Number(formData.get("id"));

  if (!Number.isInteger(id) || id <= 0) return;

  await prisma.barang.delete({
    where: { id },
  });

  revalidatePath("/");
}
