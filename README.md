# Landing Page Esa Mandiri Cipta

Website landing page satu halaman untuk **Esa Mandiri Cipta**, mitra pengadaan barang dan jasa untuk kebutuhan kantor, instansi, sekolah, dan lembaga di Surabaya.

## Tech Stack

- Next.js (App Router, TypeScript, static export)
- Tailwind CSS
- Motion (`motion`)
- GSAP + ScrollTrigger (`gsap`)
- Lenis (`lenis`)
- Lucide Icons (`lucide-react`)

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Build Statis

```bash
npm run build
```

Hasil static export akan dibuat di folder `out/`.

## Deploy ke Vercel atau Cloudflare Pages

- **Vercel**: hubungkan repositori proyek ini atau jalankan `npx vercel`. Karena proyek memakai `output: "export"`, folder hasil build berada di `out/`.
- **Cloudflare Pages**: atur build command menjadi `npm run build` dan build output directory menjadi `out`.

## Mengganti Aset

- **Logo**: aset logo berada di `public/logo-light.webp` (latar terang/navbar) dan `public/logo-dark.webp` (latar gelap/footer), dioptimalkan dari file sumber `public/logo_white.png` dan `public/logo_dark.png`.
- **Foto produk**: gambar produk untuk setiap kategori berada di `public/images/products/` dan terhubung melalui `lib/content.ts`.
- **Data teks & kontak**: seluruh teks dan data produk tersimpan di `lib/content.ts`.
