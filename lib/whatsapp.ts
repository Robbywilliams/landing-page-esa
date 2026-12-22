export const WHATSAPP_NUMBER = "6281916452535";

export const DEFAULT_WHATSAPP_MESSAGE =
  "Halo Esa Mandiri Cipta, saya ingin konsultasi dan meminta penawaran.";

export function buildWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppUrl(productName: string): string {
  return buildWhatsAppUrl(
    `Halo Esa Mandiri Cipta, saya ingin menanyakan produk ${productName}.`
  );
}

export interface QuoteFormPayload {
  nama: string;
  instansi: string;
  whatsapp: string;
  kategori: string;
  pesan: string;
}

export function buildFormWhatsAppUrl(payload: QuoteFormPayload): string {
  const lines = [
    "Halo Esa Mandiri Cipta,",
    `Nama: ${payload.nama.trim()}`,
    `Instansi/Perusahaan: ${payload.instansi.trim()}`,
    `Nomor WhatsApp: ${payload.whatsapp.trim()}`,
    `Kebutuhan: ${payload.kategori}`,
    `Pesan: ${payload.pesan.trim()}`,
  ];
  return buildWhatsAppUrl(lines.join("\n"));
}
