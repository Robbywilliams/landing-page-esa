export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface ProductDetail {
  id: string;
  name: string;
  category: string;
  summary: string;
  image: string;
  imageAlt: string;
  priceRange: string;
  priceUnitNote: string;
  highlights: string[];
  specs: ProductSpecRow[];
}

export interface CatalogSubItem extends ProductDetail {
  details: string[];
}

export interface CatalogCategory {
  id: string;
  label: string;
  shortLabel: string;
  summary: string;
  iconName: "cpu" | "shield" | "building" | "briefcase";
  items: CatalogSubItem[];
}

export interface ServiceItem {
  title: string;
  description: string;
  iconName: "message" | "truck" | "wrench";
}

export interface SegmentItem {
  name: string;
  description: string;
  iconName: "building2" | "landmark" | "graduationCap" | "users" | "briefcase";
}

export interface ReasonItem {
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const MARKET_PRICE_DISCLAIMER =
  "Estimasi kisaran harga pasar di Indonesia. Harga penawaran resmi menyesuaikan merek, spesifikasi detail, dan jumlah unit pengadaan.";

export const SITE_INFO = {
  name: "Esa Mandiri Cipta",
  tagline:
    "Mitra Pengadaan Barang & Jasa Terpercaya untuk Kebutuhan Kantor, Instansi, dan Institusi",
  address: "JL Manukan Mukti V Blok XI F No. 10, Tandes, Surabaya",
  phoneDisplay: "081916452535",
  whatsappInternational: "6281916452535",
  email: "ubaychumaydi08@gmail.com",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=JL%20Manukan%20Mukti%20V%20Blok%20XI%20F%20No.%2010%2C%20Tandes%2C%20Surabaya&t=&z=16&ie=UTF8&iwloc=&output=embed",
  mapsDirectUrl:
    "https://www.google.com/maps/search/?api=1&query=JL+Manukan+Mukti+V+Blok+XI+F+No.+10,+Tandes,+Surabaya",
  copyright: "© 2026 Esa Mandiri Cipta. Seluruh hak dilindungi.",
};

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Beranda", href: "/" },
  { label: "Tentang", href: "/#tentang" },
  { label: "Produk", href: "/produk" },
  { label: "Layanan", href: "/#layanan" },
  { label: "Alur", href: "/#alur" },
  { label: "Kontak", href: "/#kontak" },
];

export const HERO_CONTENT = {
  title:
    "Pengadaan barang dan jasa untuk kantor, instansi, dan institusi, dari satu mitra.",
  subtitle:
    "Elektronik dan perangkat IT, sistem keamanan, material bangunan, dan perlengkapan kantor. Kami bantu dari konsultasi sampai barang siap dipakai.",
  primaryCta: "Minta Penawaran",
  secondaryCta: "Lihat Produk",
  categories: [
    "Elektronik & IT",
    "Sistem Keamanan",
    "Material Bangunan",
    "Perlengkapan Kantor",
  ],
};

export const ABOUT_CONTENT = {
  sectionTitle: "Tentang Kami",
  heading: "Memudahkan pengadaan, mendukung operasional Anda.",
  description:
    "Esa Mandiri Cipta adalah usaha yang bergerak di bidang pengadaan barang dan jasa, khususnya perangkat elektronik, sistem keamanan (termasuk CCTV), material bangunan, dan perlengkapan kantor bagi perusahaan, instansi, sekolah, dan lembaga.",
  nameMeanings: [
    {
      term: "ESA",
      meaning:
        "Utuh dan tunggal. Satu komitmen untuk fokus, konsisten, dan sungguh-sungguh melayani setiap kebutuhan pelanggan.",
    },
    {
      term: "MANDIRI",
      meaning:
        "Profesional dan bertanggung jawab. Berdiri di atas kemampuan sendiri dan menjaga kepercayaan dalam setiap pekerjaan.",
    },
    {
      term: "CIPTA",
      meaning:
        "Karya dan solusi. Menghadirkan pengadaan yang tepat guna dan memberi nilai nyata bagi pelanggan.",
    },
  ],
  closingLine: "Satu komitmen. Bekerja mandiri. Menciptakan solusi.",
};

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  {
    id: "elektronik-it",
    label: "Elektronik & Perangkat IT",
    shortLabel: "Elektronik & IT",
    summary:
      "Perangkat kerja yang andal untuk menunjang produktivitas kantor, sekolah, dan instansi.",
    iconName: "cpu",
    items: [
      {
        id: "katalog-laptop",
        name: "Laptop",
        category: "Elektronik & Perangkat IT",
        summary:
          "Laptop operasional kantor dan kegiatan belajar mengajar dengan beragam pilihan merek serta spesifikasi.",
        image: "/images/products/laptop.webp",
        imageAlt: "Laptop operasional kantor dan pembelajaran",
        priceRange: "Rp 4.000.000 - Rp 14.000.000",
        priceUnitNote: "per unit (estimasi pasar entry-level hingga mid-range bisnis)",
        details: [
          "Operasional kantor",
          "Kegiatan belajar mengajar",
          "Berbagai pilihan merek dan spesifikasi",
        ],
        highlights: [
          "Operasional kantor",
          "Kegiatan belajar mengajar",
          "Berbagai pilihan merek dan spesifikasi",
        ],
        specs: [
          { label: "Penggunaan", value: "Administrasi, presentasi, dan kegiatan belajar mengajar" },
          { label: "Memori & Storage", value: "RAM 8 GB - 16 GB, SSD 256 GB - 512 GB" },
          { label: "Layar", value: "14 inci - 15,6 inci Full HD anti-glare" },
          { label: "Pengadaan", value: "Bisa satuan maupun pengadaan banyak unit untuk lab/kantor" },
        ],
      },
      {
        id: "komputer",
        name: "Komputer",
        category: "Elektronik & Perangkat IT",
        summary:
          "PC desktop dan all-in-one untuk kebutuhan administrasi, pelayanan, dan ruang kerja kantor.",
        image: "/images/products/komputer.webp",
        imageAlt: "PC desktop all-in-one kantor lengkap dengan keyboard dan mouse",
        priceRange: "Rp 5.000.000 - Rp 15.000.000",
        priceUnitNote: "per unit (estimasi PC desktop / All-in-One standar hingga bisnis)",
        details: [
          "PC desktop dan all-in-one",
          "Unit untuk kebutuhan administrasi dan kantor",
          "Spesifikasi disesuaikan kebutuhan",
        ],
        highlights: [
          "PC desktop dan all-in-one",
          "Unit untuk kebutuhan administrasi dan kantor",
          "Spesifikasi disesuaikan kebutuhan",
        ],
        specs: [
          { label: "Tipe Perangkat", value: "Desktop Tower, Mini PC, dan All-in-One (AIO)" },
          { label: "Ukuran Layar AIO", value: "21,5 inci hingga 24 inci Full HD" },
          { label: "Memori & Storage", value: "RAM 8 GB - 16 GB, SSD 256 GB - 512 GB" },
          { label: "Kelengkapan", value: "Keyboard, mouse, dan opsi penyesuaian spesifikasi kantor" },
        ],
      },
      {
        id: "katalog-perangkat-pendukung",
        name: "Perangkat Pendukung",
        category: "Elektronik & Perangkat IT",
        summary:
          "Monitor, printer, scanner, aksesori komputer, dan perangkat jaringan untuk menunjang produktivitas.",
        image: "/images/products/perangkat-pendukung.webp",
        imageAlt: "Monitor kantor, printer multifungsi, scanner, dan perangkat jaringan",
        priceRange: "Rp 1.100.000 - Rp 5.000.000",
        priceUnitNote: "per unit (estimasi monitor, printer, scanner, atau jaringan)",
        details: [
          "Monitor, printer, dan scanner",
          "Aksesori dan periferal",
          "Perangkat jaringan pendukung",
        ],
        highlights: [
          "Monitor, printer, dan scanner",
          "Aksesori dan periferal",
          "Perangkat jaringan pendukung",
        ],
        specs: [
          { label: "Monitor", value: "21,5 - 27 inci panel IPS (estimasi Rp 1,1 - 4,5 jt)" },
          { label: "Printer", value: "Ink tank cetak-scan-copy atau laser monokrom (Rp 1,8 - 4,5 jt)" },
          { label: "Scanner", value: "Document scanner ADF/flatbed untuk arsip (Rp 2,5 - 5 jt+)" },
          { label: "Jaringan & Periferal", value: "Router, switch, kabel LAN, keyboard, mouse, dan UPS" },
        ],
      },
      {
        id: "printer-scanner",
        name: "Printer & Scanner Kantor",
        category: "Elektronik & Perangkat IT",
        summary:
          "Printer ink tank all-in-one hemat tinta dan document scanner ADF untuk operasional cetak dan digitalisasi arsip.",
        image: "/images/products/printer-scanner.webp",
        imageAlt: "Printer ink tank multifungsi dan scanner dokumen ADF untuk kantor",
        priceRange: "Rp 1.500.000 - Rp 7.000.000",
        priceUnitNote: "per unit (estimasi ink tank standar hingga seri ADF duplex bisnis)",
        details: [
          "Printer ink tank print, scan, dan copy",
          "Document scanner kecepatan tinggi",
          "Hemat biaya cetak harian kantor",
        ],
        highlights: [
          "Print, scan, dan copy hemat tinta",
          "Opsi WiFi, ADF, dan cetak dua sisi otomatis",
          "Cocok untuk tata usaha, sekolah, dan instansi",
        ],
        specs: [
          { label: "Printer Ink Tank", value: "All-in-One EcoTank/Smart Tank/G-Series (Rp 1,5 - 3,5 jt)" },
          { label: "Seri Bisnis ADF", value: "Dilengkapi Auto Document Feeder & duplex (Rp 4 - 7 jt)" },
          { label: "Konektivitas", value: "USB, WiFi, LAN, dan dukungan cetak nirkabel kantor" },
          { label: "Konsumsi Tinta", value: "Sistem botol isi ulang hemat biaya per halaman" },
        ],
      },
      {
        id: "proyektor-layar",
        name: "Proyektor & Layar Presentasi",
        category: "Elektronik & Perangkat IT",
        summary:
          "Proyektor ruang rapat dan kelas berdaya terang tinggi lengkap dengan opsi layar tripod atau wall screen.",
        image: "/images/products/proyektor-layar.webp",
        imageAlt: "Proyektor presentasi ruang rapat bersama layar proyeksi",
        priceRange: "Rp 4.500.000 - Rp 14.000.000",
        priceUnitNote: "per unit (estimasi 3.200 - 4.500 lumens XGA hingga Full HD)",
        details: [
          "Proyektor ruang rapat dan ruang kelas",
          "Kecerahan 3.200 hingga 4.500 lumens",
          "Opsi layar tripod, wall screen, dan bracket plafon",
        ],
        highlights: [
          "Terang di ruang rapat maupun kelas",
          "Pilihan layar tripod dan gantung dinding",
          "Tersedia jasa pemasangan plafon dan kabel HDMI",
        ],
        specs: [
          { label: "Kecerahan", value: "3.200 - 4.500 ANSI Lumens untuk ruangan bercahaya" },
          { label: "Resolusi", value: "XGA, WXGA, hingga Full HD 1080p" },
          { label: "Koneksi", value: "HDMI, VGA, USB, dan opsi wireless display" },
          { label: "Aksesori", value: "Layar 70 - 100 inci (tripod/manual/motorized) dan bracket" },
        ],
      },
      {
        id: "jaringan-ups",
        name: "Perangkat Jaringan & UPS",
        category: "Elektronik & Perangkat IT",
        summary:
          "Router bisnis, switch LAN, access point WiFi, dan UPS 1200VA untuk menjaga kestabilan jaringan serta daya PC kantor.",
        image: "/images/products/jaringan-ups.webp",
        imageAlt: "Router bisnis, switch jaringan LAN, dan unit UPS cadangan daya kantor",
        priceRange: "Rp 1.400.000 - Rp 6.000.000",
        priceUnitNote: "per unit/paket (UPS 1200VA mulai Rp 1,4 jt, perangkat jaringan bervariasi)",
        details: [
          "UPS cadangan daya PC dan server kecil",
          "Router, switch LAN, dan access point WiFi",
          "Menjaga operasional kerja saat listrik padam",
        ],
        highlights: [
          "UPS AVR pelindung lonjakan listrik",
          "Stabil untuk jaringan WiFi kantor dan lab",
          "Tersedia opsi instalasi titik jaringan LAN",
        ],
        specs: [
          { label: "UPS Kantor", value: "Kapasitas 650VA - 1200VA Line Interactive dengan AVR (Rp 1,4 - 2,4 jt)" },
          { label: "Switch & Router", value: "Gigabit Switch 8 - 24 port dan router manajemen bandwidth" },
          { label: "Access Point", value: "Dual-band ceiling/wall mount untuk jangkauan luas" },
          { label: "Aplikasi", value: "Ruang server mini, lab komputer sekolah, dan meja kerja" },
        ],
      },
    ],
  },
  {
    id: "sistem-keamanan",
    label: "Sistem Keamanan & Kontrol Akses",
    shortLabel: "Sistem Keamanan",
    summary:
      "Melindungi aset dan ruang penting dengan teknologi akses yang modern dan praktis.",
    iconName: "shield",
    items: [
      {
        id: "smart-door-lock",
        name: "Smart Door Lock",
        category: "Sistem Keamanan & Kontrol Akses",
        summary:
          "Kunci pintu digital untuk ruang kantor, ruang pimpinan, kelas, dan area terbatas.",
        image: "/images/products/smart-door-lock.webp",
        imageAlt: "Kunci pintu digital smart door lock dengan keypad dan sidik jari",
        priceRange: "Rp 600.000 - Rp 4.500.000",
        priceUnitNote: "per unit (belum termasuk variasi pintu khusus / instalasi)",
        details: [
          "Kunci pintu digital untuk ruang kantor, kelas, dan area terbatas",
        ],
        highlights: [
          "Kunci pintu digital untuk ruang kantor, kelas, dan area terbatas",
          "Akses cepat dengan PIN, sidik jari, kartu, dan kunci cadangan",
        ],
        specs: [
          { label: "Metode Buka Kunci", value: "Sidik jari, kode PIN, kartu RFID, dan kunci mekanis" },
          { label: "Kecocokan Pintu", value: "Pintu kayu, aluminium, hingga pintu kantor/ruang arsip" },
          { label: "Sumber Daya", value: "Baterai AA dengan port daya darurat USB" },
          { label: "Layanan", value: "Tersedia jasa pemasangan hingga siap digunakan" },
        ],
      },
      {
        id: "fingerprint-face-id",
        name: "Fingerprint & Face ID",
        category: "Sistem Keamanan & Kontrol Akses",
        summary:
          "Perangkat akses ruangan dan absensi karyawan/staf berbasis sidik jari serta pengenalan wajah.",
        image: "/images/products/fingerprint-face-id.webp",
        imageAlt: "Mesin absensi dan akses biometrik sidik jari serta Face ID",
        priceRange: "Rp 800.000 - Rp 3.500.000",
        priceUnitNote: "per unit (estimasi standalone hingga terminal Face ID jaringan)",
        details: [
          "Akses ruangan dan absensi dengan sidik jari atau pengenalan wajah yang cepat dan akurat",
        ],
        highlights: [
          "Akses ruangan dan absensi dengan sidik jari atau pengenalan wajah yang cepat dan akurat",
          "Mendukung pencatatan kehadiran kantor, sekolah, maupun instansi",
        ],
        specs: [
          { label: "Biometrik", value: "Sidik jari optik, pengenalan wajah (Face ID), kartu, dan PIN" },
          { label: "Konektivitas", value: "TCP/IP (LAN), USB flashdisk, dan opsi WiFi" },
          { label: "Integrasi", value: "Dapat dihubungkan ke sistem absensi maupun kunci akses pintu" },
          { label: "Pemasangan", value: "Tersedia instalasi dan panduan penggunaan awal" },
        ],
      },
      {
        id: "cctv",
        name: "CCTV",
        category: "Sistem Keamanan & Kontrol Akses",
        summary:
          "Kamera pengawas indoor dan outdoor untuk memantau serta merekam area kantor, sekolah, dan fasilitas.",
        image: "/images/products/cctv.webp",
        imageAlt: "Kamera pengawas CCTV dome indoor dan bullet outdoor",
        priceRange: "Rp 1.500.000 - Rp 12.000.000",
        priceUnitNote: "per paket (estimasi 2 titik, 4 titik, hingga 8+ titik kamera)",
        details: [
          "Kamera pengawas untuk memantau dan merekam area kantor, sekolah, dan fasilitas",
        ],
        highlights: [
          "Kamera pengawas untuk memantau dan merekam area kantor, sekolah, dan fasilitas",
          "Pilihan paket 2, 4, 8 titik atau lebih sesuai luas area",
        ],
        specs: [
          { label: "Tipe Kamera", value: "Dome (dalam ruangan) dan Bullet tahan cuaca (luar ruangan)" },
          { label: "Resolusi Umum", value: "2 MP Full HD hingga 5 MP dengan fitur night vision" },
          { label: "Kelengkapan Paket", value: "Kamera, DVR/NVR, harddisk perekam, kabel, dan adaptor" },
          { label: "Instalasi", value: "Tersedia jasa penarikan kabel, pemasangan, dan konfigurasi" },
        ],
      },
      {
        id: "kontrol-akses",
        name: "Kontrol Akses",
        category: "Sistem Keamanan & Kontrol Akses",
        summary:
          "Sistem pengaturan hak akses pintu ruangan agar ruang server, arsip, dan area penting lebih terlindungi.",
        image: "/images/products/kontrol-akses.webp",
        imageAlt: "Perangkat sistem kontrol akses pintu RFID keypad dan kunci magnetik",
        priceRange: "Rp 1.600.000 - Rp 3.500.000",
        priceUnitNote: "per titik pintu (estimasi paket reader, kunci elektrik, dan adaptor)",
        details: [
          "Pengaturan hak akses ruangan agar area penting lebih terlindungi",
        ],
        highlights: [
          "Pengaturan hak akses ruangan agar area penting lebih terlindungi",
          "Cocok untuk ruang arsip, ruang server, laboratorium, dan kantor",
        ],
        specs: [
          { label: "Komponen Utama", value: "Reader kartu/PIN/biometrik, magnetic lock atau dropbolt" },
          { label: "Kelengkapan", value: "Tombol keluar (exit button), power supply, dan braket pintu" },
          { label: "Tipe Pintu", value: "Pintu kaca frameless, aluminium, maupun pintu kayu" },
          { label: "Instalasi", value: "Termasuk opsi survei lokasi dan pemasangan hingga siap pakai" },
        ],
      },
      {
        id: "video-intercom",
        name: "Video Intercom & Bel Pintu",
        category: "Sistem Keamanan & Kontrol Akses",
        summary:
          "Sistem interkom kamera dan monitor dalam ruangan untuk verifikasi tamu di resepsionis, gerbang, dan ruang pimpinan.",
        image: "/images/products/video-intercom.webp",
        imageAlt: "Monitor layar video intercom dalam ruangan dan unit kamera bel pintu",
        priceRange: "Rp 1.300.000 - Rp 5.500.000",
        priceUnitNote: "per paket kit (analog 2-wire hingga sistem IP PoE & aplikasi)",
        details: [
          "Komunikasi dua arah dengan tampilan kamera",
          "Dapat dihubungkan ke pembuka kunci pintu",
          "Cocok untuk resepsionis, kantor, dan gerbang gedung",
        ],
        highlights: [
          "Monitor layar sentuh & kamera pintu outdoor",
          "Opsi sistem analog maupun IP terhubung ponsel",
          "Tersedia jasa pemasangan hingga berfungsi penuh",
        ],
        specs: [
          { label: "Paket Standar", value: "1 Indoor Monitor 7 inci + 1 Outdoor Camera (Rp 1,3 - 2 jt)" },
          { label: "Paket IP / PoE", value: "Koneksi jaringan LAN/WiFi dan pantauan aplikasi (Rp 3 - 5,5 jt)" },
          { label: "Fitur Utama", value: "Audio dua arah, night vision, dan tombol buka pintu jarak jauh" },
          { label: "Instalasi", value: "Pemasangan kabel, integrasi kunci elektrik, dan uji fungsi" },
        ],
      },
      {
        id: "alarm-sensor",
        name: "Alarm & Sensor Keamanan",
        category: "Sistem Keamanan & Kontrol Akses",
        summary:
          "Paket panel alarm, sensor gerak PIR, dan sensor magnetik pintu/jendela untuk perlindungan ruangan di luar jam kerja.",
        image: "/images/products/alarm-sensor.webp",
        imageAlt: "Panel hub alarm keamanan nirkabel dengan sensor gerak dan sensor pintu",
        priceRange: "Rp 600.000 - Rp 2.500.000",
        priceUnitNote: "per paket starter (hub alarm, sensor pintu, sensor gerak, dan sirine)",
        details: [
          "Deteksi pintu terbuka dan gerakan mencurigakan",
          "Notifikasi langsung ke ponsel serta sirine lokasi",
          "Pemasangan rapi nirkabel untuk kantor dan gudang",
        ],
        highlights: [
          "Sensor gerak PIR & sensor magnetik pintu",
          "Sirine peringatan & notifikasi aplikasi",
          "Dapat diperluas jumlah sensor sesuai ruangan",
        ],
        specs: [
          { label: "Komponen Paket", value: "Panel hub utama, sensor pintu/jendela, sensor gerak PIR, dan remote" },
          { label: "Konektivitas", value: "WiFi / GSM dengan notifikasi instan ke ponsel penanggung jawab" },
          { label: "Daya Cadangan", value: "Baterai internal cadangan agar tetap aktif saat listrik padam" },
          { label: "Aplikasi", value: "Ruang kasir, gudang penyimpanan, ruang arsip, dan ruko kantor" },
        ],
      },
    ],
  },
  {
    id: "material-bangunan",
    label: "Material Bangunan",
    shortLabel: "Material Bangunan",
    summary:
      "Material pendukung pembangunan dan perawatan gedung kantor, sekolah, dan fasilitas lembaga.",
    iconName: "building",
    items: [
      {
        id: "upvc",
        name: "uPVC",
        category: "Material Bangunan",
        summary:
          "Profil kusen, pintu, jendela, serta pipa dan fitting uPVC yang tahan cuaca dan minim perawatan.",
        image: "/images/products/upvc.webp",
        imageAlt: "Profil kusen, pintu, jendela, dan pipa uPVC untuk gedung kantor",
        priceRange: "Rp 150.000 - Rp 3.600.000",
        priceUnitNote: "kusen Rp 150-500 rb/m', pintu set Rp 1,5-3,6 jt/unit",
        details: ["Pintu dan jendela", "Kusen dan profil", "Pipa dan fitting"],
        highlights: ["Pintu dan jendela", "Kusen dan profil", "Pipa dan fitting"],
        specs: [
          { label: "Kusen & Profil", value: "Profil multi-chamber tahan rayap dan korosi (Rp 150 - 300 rb/m')" },
          { label: "Jendela & Pintu", value: "Model casement/geser dan daun pintu set (Rp 1,5 - 3,6 jt/unit)" },
          { label: "Pipa & Fitting", value: "Tersedia berbagai diameter untuk kebutuhan gedung" },
          { label: "Aplikasi", value: "Renovasi gedung kantor, ruang kelas, dan fasilitas umum" },
        ],
      },
      {
        id: "wallpaper",
        name: "Wallpaper",
        category: "Material Bangunan",
        summary:
          "Wallpaper dinding dengan beragam motif dan warna untuk ruang rapat, lobi, kantor, dan ruang kelas.",
        image: "/images/products/wallpaper.webp",
        imageAlt: "Gulungan wallpaper dinding tekstur netral untuk ruang kantor dan rapat",
        priceRange: "Rp 70.000 - Rp 450.000",
        priceUnitNote: "per roll (estimasi standar 0,53x10m hingga ukuran proyek)",
        details: [
          "Untuk kantor dan ruang kelas",
          "Beragam motif dan warna",
          "Cocok untuk ruang rapat, lobi, dan area publik",
        ],
        highlights: [
          "Untuk kantor dan ruang kelas",
          "Beragam motif dan warna",
          "Cocok untuk ruang rapat, lobi, dan area publik",
        ],
        specs: [
          { label: "Bahan", value: "Vinyl bertekstur tahan lap dan mudah dibersihkan" },
          { label: "Ukuran Roll Umum", value: "0,53 m x 10 m (±5 m2) atau roll lebar 1,06 m x 15 m" },
          { label: "Motif", value: "Polos bertekstur, garis modern, geometris, dan serat alami" },
          { label: "Opsi Layanan", value: "Pengadaan material sekaligus jasa pemasangan di lokasi" },
        ],
      },
      {
        id: "plafon",
        name: "Plafon",
        category: "Material Bangunan",
        summary:
          "Material plafon gypsum dan PVC beserta rangka hollow dan perlengkapan pendukung untuk gedung operasional.",
        image: "/images/products/plafon.webp",
        imageAlt: "Plafon gypsum dan PVC modern dengan pencahayaan rapi pada ruang kantor",
        priceRange: "Rp 130.000 - Rp 270.000",
        priceUnitNote: "per m2 terpasang (material lembaran mulai Rp 30.000/m)",
        details: [
          "Untuk kantor, sekolah, dan gedung",
          "Berbagai jenis dan ukuran",
          "Rangka dan perlengkapan pendukung",
        ],
        highlights: [
          "Untuk kantor, sekolah, dan gedung",
          "Berbagai jenis dan ukuran",
          "Rangka dan perlengkapan pendukung",
        ],
        specs: [
          { label: "Plafon Gypsum", value: "Papan 9 mm + rangka hollow (estimasi Rp 130 - 250 rb/m2)" },
          { label: "Plafon PVC", value: "Tahan lembap & anti rayap (estimasi Rp 200 - 270 rb/m2 terpasang)" },
          { label: "Perlengkapan", value: "Rangka hollow, list profil, sekrup, dan aksesoris pemasangan" },
          { label: "Aplikasi", value: "Ruang kerja, aula sekolah, koridor, dan lobi instansi" },
        ],
      },
      {
        id: "lantai-vinyl-spc",
        name: "Lantai Vinyl & SPC",
        category: "Material Bangunan",
        summary:
          "Pelapis lantai vinyl plank dan SPC sistem klik bermotif kayu modern yang tahan air, anti rayap, dan mudah dirawat.",
        image: "/images/products/lantai-vinyl-spc.webp",
        imageAlt: "Papan lantai SPC dan vinyl motif kayu modern dengan sambungan klik",
        priceRange: "Rp 120.000 - Rp 350.000",
        priceUnitNote: "per m2 (material vinyl/SPC mulai Rp 120 rb/m2 hingga opsi terpasang)",
        details: [
          "Lantai vinyl 2-3 mm dan SPC klik 4-5 mm",
          "Tahan air, anti rayap, dan permukaan anti gores",
          "Cocok untuk ruang pimpinan, ruang rapat, dan lobi",
        ],
        highlights: [
          "Tahan air & anti rayap untuk interior kantor",
          "Pemasangan cepat dengan sistem klik presisi",
          "Pilihan motif kayu natural hingga modern",
        ],
        specs: [
          { label: "Vinyl Plank", value: "Ketebalan 2 - 3 mm sistem lem (material Rp 90 - 175 rb/m2)" },
          { label: "SPC Click", value: "Ketebalan 4 - 5 mm + underlayer foam (Rp 230 - 350 rb/m2 terpasang)" },
          { label: "Aksesori", value: "Plint dinding, list transisi, dan lem khusus lantai" },
          { label: "Layanan", value: "Tersedia pengadaan material saja maupun borongan pasang" },
        ],
      },
      {
        id: "partisi-kantor",
        name: "Partisi Gypsum & Kaca Kantor",
        category: "Material Bangunan",
        summary:
          "Sekat ruang kerja dari partisi gypsum rangka hollow maupun partisi kaca tempered aluminium untuk penataan ruangan modern.",
        image: "/images/products/partisi-kantor.webp",
        imageAlt: "Partisi ruangan kantor kombinasi kaca rangka aluminium dan dinding gypsum",
        priceRange: "Rp 180.000 - Rp 950.000",
        priceUnitNote: "per m2 (partisi gypsum Rp 180-300 rb/m2, kaca tempered Rp 450-950 rb/m2)",
        details: [
          "Partisi gypsum dua sisi rangka hollow galvanis",
          "Partisi kaca tempered rangka aluminium modern",
          "Menata ruang rapat, ruang staf, dan ruang pelayanan",
        ],
        highlights: [
          "Opsi partisi gypsum kedap suara atau kaca bening",
          "Rangka galvanis & aluminium kokoh dan rapi",
          "Tersedia survei ukuran dan pemasangan lokasi",
        ],
        specs: [
          { label: "Partisi Gypsum", value: "Papan 9 mm 2 sisi + rangka hollow galvanis (Rp 180 - 300 rb/m2)" },
          { label: "Partisi Kaca", value: "Kaca tempered 10 - 12 mm rangka aluminium (Rp 450 - 950 rb/m2)" },
          { label: "Finishing", value: "Opsi rockwool peredam, sticker sandblast kaca, dan pengecatan" },
          { label: "Aplikasi", value: "Pembuatan ruang rapat, ruang kepala bagian, dan sekat kelas" },
        ],
      },
      {
        id: "cat-bangunan",
        name: "Cat Interior & Eksterior",
        category: "Material Bangunan",
        summary:
          "Cat tembok kemasan pail 20-25 kg untuk perawatan interior ruangan maupun perlindungan dinding luar tahan cuaca.",
        image: "/images/products/cat-bangunan.webp",
        imageAlt: "Kemasan pail cat tembok interior dan eksterior bersama rol serta kuas",
        priceRange: "Rp 450.000 - Rp 2.500.000",
        priceUnitNote: "per pail 20-25 kg (kelas standar interior hingga weathershield premium)",
        details: [
          "Cat interior mudah dibersihkan dan cepat kering",
          "Cat eksterior tahan panas, hujan, dan jamur",
          "Tersedia cat dasar (primer/sealer) dan perlengkapan cat",
        ],
        highlights: [
          "Kemasan pail ekonomis untuk proyek gedung",
          "Pilihan interior washable & eksterior tahan cuaca",
          "Tersedia cat dasar, kuas, rol, dan dempul",
        ],
        specs: [
          { label: "Interior Standar", value: "Pail 20 - 25 kg warna putih dan tinting (Rp 450 - 750 rb/pail)" },
          { label: "Eksterior Premium", value: "Tahan cuaca, anti lumut, dan warna awet (Rp 1,2 - 2,5 jt/pail)" },
          { label: "Perlengkapan", value: "Cat dasar alkali sealer, plamir, rol, kuas, dan bak cat" },
          { label: "Pengadaan", value: "Melayani pembelian proyek sekolah, instansi, dan renovasi kantor" },
        ],
      },
    ],
  },
  {
    id: "perlengkapan-kantor",
    label: "Perlengkapan Kantor",
    shortLabel: "Perlengkapan Kantor",
    summary:
      "Dari kebutuhan harian hingga perlengkapan pendukung kegiatan instansi dan lembaga.",
    iconName: "briefcase",
    items: [
      {
        id: "atk",
        name: "Alat Tulis Kantor (ATK)",
        category: "Perlengkapan Kantor",
        summary:
          "Kertas HVS, pulpen, map, buku, stapler, dan kebutuhan tulis-menulis rutin kantor maupun instansi.",
        image: "/images/products/atk.webp",
        imageAlt: "Paket alat tulis kantor berisi kertas A4, pulpen, buku catatan, dan klip",
        priceRange: "Rp 42.000 - Rp 60.000 / rim",
        priceUnitNote: "kertas HVS; paket ATK bulanan menyesuaikan daftar item",
        details: [
          "Kertas, pulpen, map, buku, dan kebutuhan tulis-menulis harian",
        ],
        highlights: [
          "Kertas, pulpen, map, buku, dan kebutuhan tulis-menulis harian",
          "Tersedia pengadaan rutin bulanan maupun per termin instansi",
        ],
        specs: [
          { label: "Kertas Fotokopi", value: "HVS A4/F4 70-75 gsm (estimasi Rp 42 - 60 rb/rim)" },
          { label: "Alat Tulis", value: "Pulpen, pensil, spidol, stabilo, dan buku catatan" },
          { label: "Kelengkapan Meja", value: "Stapler, isi staples, binder clip, lakban, dan map" },
          { label: "Pembelian", value: "Bisa disesuaikan daftar belanja rutin kantor/sekolah" },
        ],
      },
      {
        id: "administrasi-arsip",
        name: "Administrasi & Arsip",
        category: "Perlengkapan Kantor",
        summary:
          "Folder, box file, ordner, stempel, dan perlengkapan pengelolaan dokumen instansi.",
        image: "/images/products/administrasi-arsip.webp",
        imageAlt: "Box file arsip, folder dokumen ordner, dan perlengkapan stempel kantor",
        priceRange: "Rp 15.000 - Rp 60.000",
        priceUnitNote: "per buah (estimasi box arsip, box file, hingga ordner folio)",
        details: [
          "Folder, box file, stempel, dan perlengkapan pengelolaan dokumen",
        ],
        highlights: [
          "Folder, box file, stempel, dan perlengkapan pengelolaan dokumen",
          "Membantu penataan arsip administrasi lebih rapi dan tahan lama",
        ],
        specs: [
          { label: "Box File & Arsip", value: "Plastik/kardus arsip A4 & F4 (estimasi Rp 15 - 60 rb/buah)" },
          { label: "Ordner / Map", value: "Lever arch file folio, business file, dan map gantung" },
          { label: "Administrasi", value: "Stempel, bantalan tinta, buku agenda, dan pembatas indeks" },
          { label: "Volume", value: "Tersedia pembelian lusinan maupun paket pengarsipan ruang" },
        ],
      },
      {
        id: "peralatan-ruang-kerja",
        name: "Peralatan Ruang Kerja",
        category: "Perlengkapan Kantor",
        summary:
          "Perlengkapan pendukung aktivitas harian di meja kerja, ruang rapat, dan ruang kelas.",
        image: "/images/products/peralatan-ruang-kerja.webp",
        imageAlt: "Set peralatan ruang kerja termasuk desk organizer, rak surat, dan kalkulator",
        priceRange: "Rp 35.000 - Rp 150.000",
        priceUnitNote: "per buah/set (estimasi organizer meja, letter tray, dan alat bantu)",
        details: [
          "Perlengkapan pendukung aktivitas di kantor, kelas, dan ruang rapat",
        ],
        highlights: [
          "Perlengkapan pendukung aktivitas di kantor, kelas, dan ruang rapat",
          "Menunjang kerapian meja staf dan kelengkapan ruang rapat",
        ],
        specs: [
          { label: "Penataan Meja", value: "Desk organizer, letter tray 3 susun (Rp 35 - 110 rb)" },
          { label: "Alat Bantu Kerja", value: "Kalkulator kantor, perforator, gunting, dan cutter" },
          { label: "Ruang Rapat", value: "Perlengkapan papan tulis, spidol boardmarker, dan penghapus" },
          { label: "Ketersediaan", value: "Dapat digabung dalam satu paket pengadaan kantor" },
        ],
      },
      {
        id: "kebutuhan-sekolah-lembaga",
        name: "Kebutuhan Sekolah & Lembaga",
        category: "Perlengkapan Kantor",
        summary:
          "Perlengkapan operasional ruang kelas, tata usaha, dan kegiatan belajar bagi sekolah serta yayasan.",
        image: "/images/products/kebutuhan-sekolah-lembaga.webp",
        imageAlt: "Perlengkapan operasional sekolah berupa papan tulis magnetik dan alat kelas",
        priceRange: "Rp 35.000 - Rp 350.000",
        priceUnitNote: "per pak / unit (buku pak mulai Rp 35 rb, papan tulis & set kelas bervariasi)",
        details: [
          "Perlengkapan operasional bagi institusi pendidikan dan lembaga terkait",
        ],
        highlights: [
          "Perlengkapan operasional bagi institusi pendidikan dan lembaga terkait",
          "Menunjang operasional ruang kelas, ruang guru, dan tata usaha",
        ],
        specs: [
          { label: "Kebutuhan Kelas", value: "Papan tulis magnetik, spidol, penghapus, dan alat peraga dasar" },
          { label: "Buku & Kertas", value: "Buku tulis pak, buku administrasi sekolah, dan kertas ujian" },
          { label: "Tata Usaha", value: "Perlengkapan arsip siswa, map rapor, dan ATK staf" },
          { label: "Skema Pengadaan", value: "Menyesuaikan kebutuhan tahun ajaran dan anggaran sekolah" },
        ],
      },
      {
        id: "furnitur-kantor",
        name: "Meja & Kursi Kerja Kantor",
        category: "Perlengkapan Kantor",
        summary:
          "Meja kerja staf, meja rapat, dan kursi kerja ergonomis untuk penataan ruang kantor baru maupun peremajaan unit kerja.",
        image: "/images/products/furnitur-kantor.webp",
        imageAlt: "Kursi kerja ergonomis jaring hitam bersama meja kerja kantor modern",
        priceRange: "Rp 600.000 - Rp 4.500.000",
        priceUnitNote: "per unit (kursi staf mulai Rp 350 rb, meja kerja & set ergonomis Rp 600 rb - 4,5 jt)",
        details: [
          "Kursi staf hidrolik dan kursi ergonomis mesh",
          "Meja kerja staf 1 biro, meja rapat, dan workstation",
          "Desain kokoh untuk penggunaan kerja harian",
        ],
        highlights: [
          "Kursi ergonomis & meja kerja staf",
          "Pilihan ukuran dan warna menyesuaikan ruangan",
          "Pengiriman dan perakitan langsung ke lokasi",
        ],
        specs: [
          { label: "Kursi Kerja", value: "Kursi staf hidrolik (Rp 350 - 900 rb) & ergonomis mesh (Rp 1 - 3,5 jt)" },
          { label: "Meja Kantor", value: "Meja staf 120 cm (Rp 600 rb - 1,5 jt) hingga meja rapat/direksi" },
          { label: "Material", value: "Rangka besi powder coating dan top table tahan gores" },
          { label: "Pengadaan", value: "Melayani pengadaan satuan hingga paket ruang kerja lengkap" },
        ],
      },
      {
        id: "lemari-arsip-brankas",
        name: "Lemari Arsip & Brankas",
        category: "Perlengkapan Kantor",
        summary:
          "Filing cabinet besi 4 laci, lemari arsip 2 pintu geser/ayun, dan brankas pengaman dokumen penting instansi.",
        image: "/images/products/lemari-arsip-brankas.webp",
        imageAlt: "Lemari arsip besi 4 laci bersama brankas digital pengaman dokumen kantor",
        priceRange: "Rp 1.100.000 - Rp 2.500.000",
        priceUnitNote: "per unit (filing cabinet 4 laci Rp 1,1-1,8 jt, lemari arsip besi Rp 1,3-2,5 jt)",
        details: [
          "Filing cabinet besi 4 laci dengan kunci sentral",
          "Lemari arsip plat besi pintu geser atau kaca",
          "Opsi brankas digital untuk dokumen berharga",
        ],
        highlights: [
          "Plat besi anti rayap dan tahan lama",
          "Kunci pengaman untuk dokumen administrasi",
          "Tersedia ukuran 2 pintu, 4 laci, dan brankas",
        ],
        specs: [
          { label: "Filing Cabinet", value: "Besi 4 laci rel halus dengan central lock (Rp 1,1 - 1,8 jt)" },
          { label: "Lemari Arsip", value: "2 pintu ayun/geser full plat atau kombinasi kaca (Rp 1,3 - 2,5 jt)" },
          { label: "Brankas Kantor", value: "Kunci digital PIN dan kunci darurat untuk arsip penting" },
          { label: "Aplikasi", value: "Ruang tata usaha, keuangan, HRD, dan ruang arsip instansi" },
        ],
      },
    ],
  },
];

export const SERVICES_CONTENT = {
  sectionTitle: "Layanan Jasa Pendukung",
  heading:
    "Pendampingan menyeluruh agar setiap pengadaan berjalan lancar dan siap digunakan.",
  items: [
    {
      title: "Konsultasi Kebutuhan",
      description:
        "Membantu menentukan produk, jumlah, dan spesifikasi sesuai kebutuhan dan anggaran.",
      iconName: "message",
    },
    {
      title: "Pengadaan & Pengiriman",
      description:
        "Pengadaan barang sesuai kesepakatan dan pengiriman ke lokasi Anda.",
      iconName: "truck",
    },
    {
      title: "Instalasi & Pemasangan",
      description:
        "Pemasangan perangkat dan material, termasuk CCTV dan sistem keamanan, hingga siap digunakan.",
      iconName: "wrench",
    },
  ] satisfies ServiceItem[],
};

export const SEGMENTS_CONTENT = {
  sectionTitle: "Siapa yang Kami Layani",
  items: [
    {
      name: "Perusahaan",
      description: "Kebutuhan operasional dan perangkat kerja karyawan.",
      iconName: "building2",
    },
    {
      name: "Instansi",
      description: "Pemenuhan kebutuhan barang dan jasa kantor instansi.",
      iconName: "landmark",
    },
    {
      name: "Sekolah",
      description: "Perangkat belajar, administrasi, dan keamanan sekolah.",
      iconName: "graduationCap",
    },
    {
      name: "Lembaga",
      description: "Yayasan dan lembaga terkait dengan kebutuhan operasional.",
      iconName: "users",
    },
    {
      name: "Kantor",
      description:
        "Kantor usaha yang membutuhkan perangkat dan perlengkapan kerja.",
      iconName: "briefcase",
    },
  ] satisfies SegmentItem[],
};

export const WHY_US_CONTENT = {
  sectionTitle: "Mengapa Esa Mandiri Cipta",
  items: [
    {
      title: "Satu Pintu",
      description:
        "Elektronik, keamanan, material bangunan, dan perlengkapan kantor dari satu mitra.",
    },
    {
      title: "Sesuai Kebutuhan",
      description:
        "Produk dan spesifikasi disesuaikan dengan kebutuhan dan anggaran.",
    },
    {
      title: "Transparan & Akuntabel",
      description:
        "Penawaran yang jelas dan administrasi pengadaan yang tertib.",
    },
    {
      title: "Terpercaya",
      description:
        "Pendampingan sebelum dan sesudah pembelian dengan layanan responsif.",
    },
  ] satisfies ReasonItem[],
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Konsultasi",
    description: "Memahami kebutuhan, jumlah, dan anggaran Anda.",
  },
  {
    number: "02",
    title: "Penawaran",
    description: "Penawaran harga dan spesifikasi yang jelas.",
  },
  {
    number: "03",
    title: "Pengadaan",
    description: "Barang disiapkan sesuai kesepakatan.",
  },
  {
    number: "04",
    title: "Pengiriman",
    description: "Barang dikirim dan dipasang sampai siap pakai.",
  },
  {
    number: "05",
    title: "Serah Terima",
    description: "Barang diterima dan dipastikan sesuai kesepakatan.",
  },
];

export const VISION_MISSION_CONTENT = {
  vision:
    "Menjadi mitra pengadaan barang dan jasa yang terpercaya dan profesional, serta menjadi pilihan utama bagi perusahaan, instansi, sekolah, dan lembaga dalam memenuhi kebutuhan operasional mereka.",
  missions: [
    "Menyediakan produk elektronik, sistem keamanan, material bangunan, dan perlengkapan kantor yang berkualitas dan sesuai kebutuhan.",
    "Memberikan layanan pengadaan yang cepat, transparan, dan akuntabel.",
    "Membangun hubungan jangka panjang melalui kepercayaan dan layanan yang responsif.",
    "Terus berkembang mengikuti kebutuhan pelanggan dan perkembangan teknologi.",
  ],
  target:
    "Menjadi penyedia pengadaan barang dan jasa yang terpercaya di bidang elektronik, sistem keamanan, material bangunan, dan perlengkapan kantor, serta terus memperluas jangkauan layanan ke berbagai instansi dan lembaga.",
};

export const CTA_BANNER_CONTENT = {
  title: "Mari bekerja sama.",
  description:
    "Hubungi kami untuk memenuhi kebutuhan pengadaan barang dan jasa Anda.",
  buttonLabel: "Chat WhatsApp Sekarang",
};

export const FORM_CATEGORIES = [
  "Elektronik & IT",
  "Sistem Keamanan",
  "Material Bangunan",
  "Perlengkapan Kantor",
  "Lainnya",
] as const;

// Pilihan 1 barang unggulan dari tiap kategori untuk ditampilkan di landing page (/)
const FEATURED_ITEM_IDS = [
  "katalog-laptop",
  "cctv",
  "upvc",
  "atk",
] as const;

export function getCuratedHomeProducts(): CatalogSubItem[] {
  const allItems = CATALOG_CATEGORIES.flatMap((cat) => cat.items);
  return FEATURED_ITEM_IDS.map((id) =>
    allItems.find((item) => item.id === id)
  ).filter((item): item is CatalogSubItem => Boolean(item));
}

export function getTotalProductCount(): number {
  return CATALOG_CATEGORIES.reduce((sum, cat) => sum + cat.items.length, 0);
}
