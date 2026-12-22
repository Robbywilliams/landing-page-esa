# Brief Landing Page: Esa Mandiri Cipta

> Dokumen ini adalah instruksi lengkap untuk AI yang akan membangun website landing page Esa Mandiri Cipta. Ikuti brief ini secara persis. Semua konten, warna, dan identitas diambil dari company profile resmi perusahaan.

---

## 1. Ringkasan Proyek

| Item | Isi |
|---|---|
| Nama bisnis | Esa Mandiri Cipta |
| Jenis usaha | Pengadaan barang dan jasa |
| Tagline | Mitra Pengadaan Barang & Jasa Terpercaya untuk Kebutuhan Kantor, Instansi, dan Institusi |
| Lokasi | JL Manukan Mukti V Blok XI F No. 10, Tandes, Surabaya |
| Jenis halaman | Landing page satu halaman (single page), responsif, kaya animasi |
| Tech stack | Next.js, Tailwind CSS, Motion, GSAP + ScrollTrigger, Lenis (detail di bagian 8) |
| Bahasa | Bahasa Indonesia |
| Tujuan utama | Membuat calon pelanggan (perusahaan, instansi, sekolah, lembaga) menghubungi via WhatsApp untuk konsultasi dan meminta penawaran |
| Audiens | Staf pengadaan, bagian umum/HRD, kepala sekolah, pengurus yayasan, pemilik usaha |

**Aksi konversi utama (CTA):** tombol WhatsApp "Minta Penawaran" ke nomor 081916452535.
**Aksi sekunder:** "Lihat Produk" (scroll ke bagian produk) dan kirim email.

---

## 2. Identitas Visual (wajib diikuti)

### Palet warna

| Nama | Hex | Penggunaan |
|---|---|---|
| Emas Esa | `#C8A14A` | Warna utama, tombol CTA, garis aksen, ikon |
| Emas Muda | `#E8D399` | Aksen, sorotan, hover |
| Navy Pekat | `#0E1628` | Latar gelap dan teks pada latar terang |
| Krem | `#FAF7F0` | Latar terang |
| Putih | `#FFFFFF` | Teks di atas latar navy |

Gunakan sebagai CSS variables di `:root`. Boleh menambah satu turunan navy yang sedikit lebih terang (misal `#16213A`) untuk variasi permukaan kartu pada section gelap, tetapi jangan menambah warna aksen baru.

### Tipografi
- Font: **Poppins** (Google Fonts), bobot 300, 400, 600, 700.
- Judul: Poppins Bold. Isi: Poppins Regular dan Light.
- Fallback: `system-ui, -apple-system, "Segoe UI", sans-serif`.
- Panjang baris isi maksimal sekitar 70 karakter. Gunakan skala tipografi yang jelas (judul hero besar, judul section sedang, isi 16-18px).

### Logo
- Ikon bangunan klasik berpilar dengan huruf "E" (atap segitiga emas, badan huruf E, alas trapesium emas), diikuti teks "ESA" besar dan "MANDIRI CIPTA" berwarna emas di bawahnya.
- Versi terang (teks navy) untuk latar krem, versi gelap (teks putih) untuk latar navy.
- Pengguna akan menyediakan file logo. Jika belum ada, buat placeholder berupa teks "ESA / MANDIRI CIPTA" dengan gaya serupa dan beri komentar `<!-- GANTI DENGAN FILE LOGO -->`.

### Suasana desain
Profesional, tepercaya, dan rapi, sesuai karakter mitra pengadaan untuk instansi. Kesan: kokoh seperti bangunan klasik pada logo, bukan ramai atau main-main. Dominan navy dan krem, emas dipakai hemat sebagai penanda penting.

---

## 3. Arahan Desain

1. **Satu hal yang paling diingat:** hero bernuansa navy dengan logo dan garis emas diagonal tipis (mengacu sampul company profile). Bagian lain dibuat tenang dan disiplin.
2. **Hindari tampilan template generik:** jangan membuat semua konten menjadi kartu identik dengan bayangan yang sama, jangan memberi label huruf kapital kecil di atas setiap judul, jangan menambahkan panah "→" di setiap tombol, jangan memberi nomor 01/02/03 kecuali pada konten yang memang berurutan (hanya "Alur Pengadaan").
3. **Variasikan layout antar section** (split kiri-kanan, grid, daftar, garis waktu) agar tidak monoton. Selang-seling latar navy dan krem untuk memberi ritme.
4. **Ilustrasi:** tidak ada foto stok yang pasti. Gunakan ikon garis sederhana (misalnya Lucide) berwarna emas, atau tempatkan slot gambar dengan atribut `alt` jelas dan komentar `<!-- GANTI DENGAN FOTO PRODUK -->`.
5. **Gerak (motion):** halaman ini boleh kaya animasi, tetapi setiap animasi harus punya tujuan (memandu mata, menunjukkan urutan, atau merespons aksi pengguna). Detail lengkap ada di **bagian 8.2 Panduan Animasi**. Prinsipnya: satu momen pembuka yang paling berkesan di hero, animasi yang mengikuti scroll hanya pada konten yang memang berurutan (Alur Pengadaan), dan sisanya tenang. Jangan memberi efek fade-and-slide identik pada setiap section dan setiap kartu. Hormati `prefers-reduced-motion`.
6. **Aksesibilitas:** kontras teks memadai (jangan teks emas `#C8A14A` kecil di atas krem), fokus keyboard terlihat, tag semantik (`header`, `nav`, `main`, `section`, `footer`), `alt` pada semua gambar.

---

## 4. Struktur Halaman dan Konten

Gunakan teks berikut apa adanya (boleh dirapikan sedikit untuk kejelasan, jangan menambah klaim yang tidak ada di company profile).

### 4.1 Navbar (sticky)
- Kiri: logo.
- Menu: Tentang, Produk, Layanan, Alur, Kontak.
- Kanan: tombol **Hubungi Kami** (WhatsApp).
- Mobile: menu hamburger dengan panel yang bisa dibuka dan ditutup.

### 4.2 Hero (latar navy)
- **Judul:** Pengadaan barang dan jasa untuk kantor, instansi, dan institusi, dari satu mitra.
- **Subjudul:** Elektronik dan perangkat IT, sistem keamanan, material bangunan, dan perlengkapan kantor. Kami bantu dari konsultasi sampai barang siap dipakai.
- **CTA utama:** Minta Penawaran (WhatsApp). **CTA sekunder:** Lihat Produk.
- Elemen visual: logo versi gelap, garis emas diagonal tipis, lingkaran transparan lembut di latar (mengacu sampul company profile).
- Baris ringkas di bawah hero berisi 4 kategori: Elektronik & IT, Sistem Keamanan, Material Bangunan, Perlengkapan Kantor.

### 4.3 Tentang Kami (latar krem)
- **Judul:** Memudahkan pengadaan, mendukung operasional Anda.
- **Isi:** Esa Mandiri Cipta adalah usaha yang bergerak di bidang pengadaan barang dan jasa, khususnya perangkat elektronik, sistem keamanan (termasuk CCTV), material bangunan, dan perlengkapan kantor bagi perusahaan, instansi, sekolah, dan lembaga.
- **Makna nama** (tiga blok berdampingan, boleh sebagai satu baris dengan pemisah garis tipis):
  - **ESA:** Utuh dan tunggal. Satu komitmen untuk fokus, konsisten, dan sungguh-sungguh melayani setiap kebutuhan pelanggan.
  - **MANDIRI:** Profesional dan bertanggung jawab. Berdiri di atas kemampuan sendiri dan menjaga kepercayaan dalam setiap pekerjaan.
  - **CIPTA:** Karya dan solusi. Menghadirkan pengadaan yang tepat guna dan memberi nilai nyata bagi pelanggan.
- Kalimat penutup: *Satu komitmen. Bekerja mandiri. Menciptakan solusi.*

### 4.4 Produk Unggulan (latar navy)
Tiga lini andalan, tampilkan paling menonjol:
1. **Laptop**
   - Laptop untuk operasional kantor
   - Laptop untuk kegiatan belajar mengajar
   - Berbagai pilihan merek dan spesifikasi
2. **Perangkat Pendukung**
   - Monitor, printer, dan scanner
   - Aksesori dan periferal komputer
   - Perangkat jaringan pendukung
3. **Material Bangunan**
   - uPVC: pintu, jendela, kusen, dan pipa
   - Wallpaper untuk dinding
   - Plafon dan perlengkapannya

Tiap lini memiliki tautan "Tanya produk ini" yang membuka WhatsApp dengan pesan otomatis (lihat bagian 6).

### 4.5 Katalog Lengkap per Kategori (latar krem)
Gunakan tab atau accordion dengan empat kategori:

**Elektronik & Perangkat IT** (Perangkat kerja yang andal untuk menunjang produktivitas kantor, sekolah, dan instansi.)
- Komputer: PC desktop dan all-in-one; unit untuk kebutuhan administrasi dan kantor; spesifikasi disesuaikan kebutuhan
- Laptop: operasional kantor; kegiatan belajar mengajar; berbagai pilihan merek dan spesifikasi
- Perangkat Pendukung: monitor, printer, scanner; aksesori dan periferal; perangkat jaringan pendukung

**Sistem Keamanan & Kontrol Akses** (Melindungi aset dan ruang penting dengan teknologi akses yang modern dan praktis.)
- Smart Door Lock: kunci pintu digital untuk ruang kantor, kelas, dan area terbatas
- Fingerprint & Face ID: akses ruangan dan absensi dengan sidik jari atau pengenalan wajah yang cepat dan akurat
- CCTV: kamera pengawas untuk memantau dan merekam area kantor, sekolah, dan fasilitas
- Kontrol Akses: pengaturan hak akses ruangan agar area penting lebih terlindungi

**Material Bangunan** (Material pendukung pembangunan dan perawatan gedung kantor, sekolah, dan fasilitas lembaga.)
- uPVC: pintu dan jendela; kusen dan profil; pipa dan fitting
- Wallpaper: untuk kantor dan ruang kelas; beragam motif dan warna; cocok untuk ruang rapat, lobi, dan area publik
- Plafon: untuk kantor, sekolah, dan gedung; berbagai jenis dan ukuran; rangka dan perlengkapan pendukung

**Perlengkapan Kantor** (Dari kebutuhan harian hingga perlengkapan pendukung kegiatan instansi dan lembaga.)
- Alat Tulis Kantor (ATK): kertas, pulpen, map, buku, dan kebutuhan tulis-menulis harian
- Administrasi & Arsip: folder, box file, stempel, dan perlengkapan pengelolaan dokumen
- Peralatan Ruang Kerja: perlengkapan pendukung aktivitas di kantor, kelas, dan ruang rapat
- Kebutuhan Sekolah & Lembaga: perlengkapan operasional bagi institusi pendidikan dan lembaga terkait

### 4.6 Layanan Jasa Pendukung (latar navy)
**Judul:** Pendampingan menyeluruh agar setiap pengadaan berjalan lancar dan siap digunakan.
- **Konsultasi Kebutuhan:** Membantu menentukan produk, jumlah, dan spesifikasi sesuai kebutuhan dan anggaran.
- **Pengadaan & Pengiriman:** Pengadaan barang sesuai kesepakatan dan pengiriman ke lokasi Anda.
- **Instalasi & Pemasangan:** Pemasangan perangkat dan material, termasuk CCTV dan sistem keamanan, hingga siap digunakan.

### 4.7 Siapa yang Kami Layani (latar krem)
Lima segmen, tampilkan sebagai daftar ringkas atau baris ikon:
- **Perusahaan:** Kebutuhan operasional dan perangkat kerja karyawan.
- **Instansi:** Pemenuhan kebutuhan barang dan jasa kantor instansi.
- **Sekolah:** Perangkat belajar, administrasi, dan keamanan sekolah.
- **Lembaga:** Yayasan dan lembaga terkait dengan kebutuhan operasional.
- **Kantor:** Kantor usaha yang membutuhkan perangkat dan perlengkapan kerja.

### 4.8 Mengapa Esa Mandiri Cipta (latar navy)
- **Satu Pintu:** Elektronik, keamanan, material bangunan, dan perlengkapan kantor dari satu mitra.
- **Sesuai Kebutuhan:** Produk dan spesifikasi disesuaikan dengan kebutuhan dan anggaran.
- **Transparan & Akuntabel:** Penawaran yang jelas dan administrasi pengadaan yang tertib.
- **Terpercaya:** Pendampingan sebelum dan sesudah pembelian dengan layanan responsif.

### 4.9 Alur Pengadaan (latar krem) — di sini penomoran boleh dipakai karena memang berurutan
Tampilkan sebagai garis waktu horizontal (desktop) atau vertikal (mobile), 5 langkah:
1. **Konsultasi:** Memahami kebutuhan, jumlah, dan anggaran Anda.
2. **Penawaran:** Penawaran harga dan spesifikasi yang jelas.
3. **Pengadaan:** Barang disiapkan sesuai kesepakatan.
4. **Pengiriman:** Barang dikirim dan dipasang sampai siap pakai.
5. **Serah Terima:** Barang diterima dan dipastikan sesuai kesepakatan.

### 4.10 Visi, Misi, dan Target (latar krem atau navy, dua kolom)
**Visi:** Menjadi mitra pengadaan barang dan jasa yang terpercaya dan profesional, serta menjadi pilihan utama bagi perusahaan, instansi, sekolah, dan lembaga dalam memenuhi kebutuhan operasional mereka.

**Misi:**
- Menyediakan produk elektronik, sistem keamanan, material bangunan, dan perlengkapan kantor yang berkualitas dan sesuai kebutuhan.
- Memberikan layanan pengadaan yang cepat, transparan, dan akuntabel.
- Membangun hubungan jangka panjang melalui kepercayaan dan layanan yang responsif.
- Terus berkembang mengikuti kebutuhan pelanggan dan perkembangan teknologi.

**Target kami:** Menjadi penyedia pengadaan barang dan jasa yang terpercaya di bidang elektronik, sistem keamanan, material bangunan, dan perlengkapan kantor, serta terus memperluas jangkauan layanan ke berbagai instansi dan lembaga.

### 4.11 Banner CTA (latar navy, garis emas)
- **Judul:** Mari bekerja sama.
- **Isi:** Hubungi kami untuk memenuhi kebutuhan pengadaan barang dan jasa Anda.
- **Tombol:** Chat WhatsApp Sekarang.

### 4.12 Kontak dan Formulir (latar krem)
- **Alamat:** JL Manukan Mukti V Blok XI F No. 10, Tandes, Surabaya
- **Telepon / WhatsApp:** 081916452535
- **Email:** ubaychumaydi08@gmail.com
- **Peta:** embed Google Maps dengan kata kunci alamat di atas (iframe, `loading="lazy"`).
- **Formulir permintaan penawaran** (tanpa backend): kolom Nama, Instansi/Perusahaan, Nomor WhatsApp, Kategori kebutuhan (dropdown: Elektronik & IT, Sistem Keamanan, Material Bangunan, Perlengkapan Kantor, Lainnya), dan Pesan. Tombol **Kirim via WhatsApp** menyusun pesan dari isian formulir dan membuka `wa.me` (lihat bagian 6). Validasi sederhana pada kolom wajib dengan pesan error yang jelas (misalnya "Isi nama Anda agar kami tahu siapa yang dihubungi").

### 4.13 Footer (latar navy)
- Logo versi gelap, tagline, tautan menu cepat, kontak singkat.
- Teks hak cipta: © 2026 Esa Mandiri Cipta. Seluruh hak dilindungi.

---

## 5. Elemen Tambahan

- **Tombol WhatsApp mengambang** di pojok kanan bawah (mobile dan desktop), warna emas, dengan label yang bisa dibaca pembaca layar ("Chat WhatsApp").
- **Tombol kembali ke atas** muncul setelah scroll jauh (opsional).
- **Smooth scroll** memakai Lenis (lihat bagian 8), termasuk pada tautan menu, dengan offset agar judul section tidak tertutup navbar sticky.

---

## 6. Integrasi WhatsApp

Nomor WA format internasional: `6281916452535`.

- Tombol umum:
  `https://wa.me/6281916452535?text=Halo%20Esa%20Mandiri%20Cipta%2C%20saya%20ingin%20konsultasi%20dan%20meminta%20penawaran.`
- Tombol per lini produk: ubah teks pesan, misalnya
  `Halo Esa Mandiri Cipta, saya ingin menanyakan produk Laptop.`
- Formulir: susun teks dengan `encodeURIComponent`, contoh:
  ```
  Halo Esa Mandiri Cipta,
  Nama: {nama}
  Instansi/Perusahaan: {instansi}
  Kebutuhan: {kategori}
  Pesan: {pesan}
  ```
  lalu buka `https://wa.me/6281916452535?text=...` di tab baru dengan `rel="noopener"`.

---

## 7. SEO dan Metadata

- `<title>`: Esa Mandiri Cipta | Pengadaan Barang & Jasa untuk Kantor, Instansi, dan Sekolah di Surabaya
- `meta description`: Mitra pengadaan barang dan jasa di Surabaya: laptop, perangkat IT, CCTV dan sistem keamanan, material bangunan uPVC, wallpaper, plafon, serta perlengkapan kantor untuk perusahaan, instansi, sekolah, dan lembaga.
- Open Graph: judul, deskripsi, gambar (logo/hero), `og:locale` = `id_ID`.
- `lang="id"` pada tag `<html>`.
- Satu `<h1>` saja (di hero), hierarki `h2`/`h3` rapi.
- Schema.org JSON-LD tipe `LocalBusiness`: nama, alamat (Tandes, Surabaya), telepon, email.
- Favicon: ikon bangunan pada logo (versi emas/navy).

---

## 8. Spesifikasi Teknis

### 8.1 Tech stack (wajib dipakai)

| Kebutuhan | Teknologi | Catatan |
|---|---|---|
| Framework | **Next.js** (App Router, TypeScript) | Gunakan static export (`output: "export"`) agar bisa di-host statis |
| Styling | **Tailwind CSS** | Palet warna dan font didefinisikan di konfigurasi tema (lihat bagian 2) |
| Animasi komponen | **Motion** (paket `motion`, sebelumnya Framer Motion) | Animasi masuk, hover, tab/accordion, menu mobile, transisi antar elemen |
| Animasi scroll | **GSAP + ScrollTrigger** | Hanya untuk garis waktu Alur Pengadaan, parallax halus, dan efek terikat scroll lainnya |
| Smooth scroll | **Lenis** | Disinkronkan dengan ScrollTrigger (`lenis.on("scroll", ScrollTrigger.update)`) |
| Ikon | **Lucide** (`lucide-react`) | Gaya garis, warna emas |
| Font | **Poppins** via `next/font/google` | Bobot 300, 400, 600, 700 |
| Hosting | Vercel atau Cloudflare Pages | Gratis, mendukung domain sendiri |

Aturan penggunaan:
- Jangan memakai library animasi lain di luar daftar ini.
- Pakai Motion untuk animasi yang terkait state komponen React, dan GSAP hanya untuk yang bergantung pada posisi scroll. Jangan menganimasikan elemen yang sama dengan dua library sekaligus.
- Semua komponen animasi GSAP/Lenis harus berupa client component (`"use client"`) dan membersihkan dirinya saat unmount (`gsap.context().revert()`, `lenis.destroy()`).

### 8.2 Panduan animasi

**Momen utama (satu saja): pembuka hero.** Urutan sekali jalan saat halaman dimuat: garis emas diagonal tergambar dari sudut, logo muncul, lalu judul, subjudul, dan tombol CTA muncul berurutan dengan jeda singkat. Total durasi di bawah 1,8 detik. CTA harus sudah bisa diklik tanpa menunggu animasi selesai.

**Animasi terikat scroll (GSAP ScrollTrigger):**
- **Alur Pengadaan:** garis penghubung lima langkah terisi warna emas mengikuti scroll, dan tiap langkah menyala saat garis mencapainya. Ini satu-satunya bagian yang memakai penomoran.
- **Produk Unggulan:** parallax sangat halus pada latar atau ikon (pergeseran kecil, jangan berlebihan).
- Pada mobile, sederhanakan menjadi animasi masuk biasa bila terasa berat.

**Animasi merespons aksi (Motion):**
- Tombol: perubahan warna ke Emas Muda dan sedikit pergeseran saat hover, indikator jelas saat fokus keyboard.
- Katalog tab/accordion: panel membuka dengan transisi tinggi dan opacity yang halus, indikator tab bergeser mengikuti tab aktif (`layoutId`).
- Menu mobile: panel masuk dari samping atau atas, dengan tautan muncul berurutan singkat.
- Formulir: pesan error muncul dengan transisi kecil, tombol kirim menunjukkan keadaan terkirim.
- Tombol WhatsApp mengambang: muncul setelah pengguna scroll melewati hero, dengan denyut halus yang berhenti setelah beberapa kali agar tidak mengganggu.

**Animasi masuk section lain:** variasikan, jangan seragam. Contoh: teks judul muncul per baris, daftar layanan masuk bergantian dari sisi berbeda, angka atau ikon muncul dengan skala kecil. Setiap elemen hanya beranimasi satu kali (`once: true`).

**Aturan performa dan keselamatan:**
- Animasikan hanya `transform` dan `opacity`. Hindari menganimasikan `width`, `height`, `top`, `left`, atau `box-shadow` besar.
- Gunakan `will-change` seperlunya dan hapus setelah animasi selesai.
- Target 60 fps di laptop dan HP kelas menengah. Audiens (staf instansi dan sekolah) kemungkinan memakai perangkat lama.
- **Wajib** menangani `prefers-reduced-motion: reduce`: matikan parallax, animasi terikat scroll, dan smooth scroll Lenis; ganti animasi masuk dengan tampilan langsung atau fade pendek. Konten tidak boleh tersembunyi bila JavaScript gagal dimuat.
- Jangan menggunakan animasi yang menunda konten penting, tombol WhatsApp, atau informasi kontak.
- Jangan mengunci scroll (scroll-jacking) dan jangan membuat bagian yang memaksa pengguna menunggu animasi selesai.

### 8.3 Struktur proyek yang disarankan

```
esa-mandiri-cipta/
├─ app/
│  ├─ layout.tsx          # font, metadata, JSON-LD
│  ├─ page.tsx            # menyusun semua section
│  └─ globals.css         # Tailwind + variabel warna
├─ components/
│  ├─ Navbar.tsx
│  ├─ Hero.tsx
│  ├─ About.tsx
│  ├─ FeaturedProducts.tsx
│  ├─ Catalog.tsx         # tab/accordion
│  ├─ Services.tsx
│  ├─ Segments.tsx
│  ├─ WhyUs.tsx
│  ├─ ProcessTimeline.tsx # GSAP ScrollTrigger
│  ├─ VisionMission.tsx
│  ├─ CtaBanner.tsx
│  ├─ Contact.tsx         # formulir + peta
│  ├─ Footer.tsx
│  ├─ FloatingWhatsApp.tsx
│  └─ SmoothScroll.tsx    # provider Lenis
├─ lib/
│  ├─ content.ts          # seluruh teks dari bagian 4 (satu sumber data)
│  └─ whatsapp.ts         # fungsi penyusun tautan wa.me
├─ public/
│  ├─ logo-light.svg
│  ├─ logo-dark.svg
│  └─ favicon.ico
└─ tailwind.config.ts
```

Simpan semua teks dan data produk di `lib/content.ts` agar mudah diubah tanpa menyentuh komponen.

### 8.4 Ketentuan umum
- Mobile-first, breakpoint utama sekitar 640px dan 1024px.
- Gunakan `next/image` untuk gambar (WebP/SVG bila memungkinkan), `loading="lazy"` kecuali hero.
- Tidak memakai localStorage atau layanan pihak ketiga selain Google Fonts dan embed peta.
- Target skor Lighthouse di atas 90 untuk Performance, Accessibility, dan SEO.
- Kode ditulis dengan TypeScript, rapi, dan diberi komentar pada bagian yang perlu diganti pengguna (logo, foto, nomor, tautan).
- Sertakan `README.md` singkat berisi cara menjalankan (`npm install`, `npm run dev`), cara build (`npm run build`), dan cara deploy ke Vercel atau Cloudflare Pages.

---

## 9. Hal yang Tidak Boleh Dilakukan

- Jangan mengarang data yang tidak ada di company profile: tahun berdiri, jumlah klien, nama klien, testimoni, sertifikasi, angka statistik, harga, atau nama merek mitra.
- Jangan memakai warna di luar palet tanpa alasan kuat.
- Jangan mengubah teks kontak.
- Jangan membuat bagian "Testimoni", "Klien Kami", atau "Portofolio" sebelum pengguna menyediakan datanya (lihat bagian 10).

---

## 10. Bagian Opsional (aktifkan jika data tersedia)

Company profile belum memuat hal berikut. Jika pengguna menambahkannya nanti, sisipkan sebagai section baru:
- Legalitas usaha (NIB, NPWP, izin usaha) sebagai lencana kepercayaan di footer atau section "Tentang".
- Daftar klien atau portofolio proyek.
- Merek produk yang disediakan.
- Foto produk dan dokumentasi pemasangan CCTV.
- Testimoni pelanggan.
- Tahun berdiri atau pengalaman.

---

## 11. Checklist Sebelum Selesai

- [ ] Semua teks sesuai bagian 4 dan kontak benar
- [ ] Palet warna dan font Poppins diterapkan
- [ ] Tombol WhatsApp (navbar, hero, produk, banner, mengambang, formulir) berfungsi
- [ ] Tampilan rapi di layar 360px, 768px, dan 1440px
- [ ] Menu mobile bisa dibuka dan ditutup
- [ ] Stack sesuai bagian 8.1 (Next.js, Tailwind, Motion, GSAP, Lenis) tanpa library animasi tambahan
- [ ] Animasi hero, garis waktu Alur Pengadaan, tab katalog, dan menu mobile berjalan mulus
- [ ] Animasi hanya memakai `transform` dan `opacity`; tidak ada scroll-jacking
- [ ] Mode `prefers-reduced-motion` mematikan parallax, animasi scroll, dan Lenis
- [ ] Build statis berhasil (`npm run build`) dan README tersedia
- [ ] Kontras teks cukup, fokus keyboard terlihat
- [ ] Meta SEO, Open Graph, dan JSON-LD terpasang
- [ ] Komentar penanda untuk logo dan foto yang harus diganti
