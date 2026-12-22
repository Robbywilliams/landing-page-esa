import type { Metadata } from "next";
import { FullCatalogView } from "@/components/FullCatalogView";

export const metadata: Metadata = {
  title:
    "Katalog Produk | Esa Mandiri Cipta - Pengadaan Barang & Jasa Surabaya",
  description:
    "Katalog lengkap produk pengadaan Esa Mandiri Cipta di Surabaya: laptop, komputer, perangkat IT, CCTV, smart door lock, akses kontrol, uPVC, wallpaper, plafon, serta ATK dan perlengkapan kantor.",
};

export default function ProdukPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <FullCatalogView />
    </main>
  );
}
