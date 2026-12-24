import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { SITE_INFO } from "@/lib/content";
import { SmoothScroll } from "@/components/SmoothScroll";
import { SplashProvider } from "@/components/SplashNavigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0E1628",
};

export const metadata: Metadata = {
  /* GANTI DENGAN DOMAIN RESMI SAAT DEPLOY */
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://esamandiricipta.com"
  ),
  title:
    "Esa Mandiri Cipta | Pengadaan Barang & Jasa untuk Kantor, Instansi, dan Sekolah di Surabaya",
  description:
    "Mitra pengadaan barang dan jasa di Surabaya: laptop, perangkat IT, CCTV dan sistem keamanan, material bangunan uPVC, wallpaper, plafon, serta perlengkapan kantor untuk perusahaan, instansi, sekolah, dan lembaga.",
  icons: {
    icon: "/favicon.png",
  },
  openGraph: {
    title:
      "Esa Mandiri Cipta | Pengadaan Barang & Jasa untuk Kantor, Instansi, dan Sekolah di Surabaya",
    description:
      "Mitra pengadaan barang dan jasa di Surabaya: laptop, perangkat IT, CCTV dan sistem keamanan, material bangunan uPVC, wallpaper, plafon, serta perlengkapan kantor untuk perusahaan, instansi, sekolah, dan lembaga.",
    locale: "id_ID",
    type: "website",
    siteName: SITE_INFO.name,
    images: [
      {
        url: "/logo-dark.webp",
        width: 688,
        height: 250,
        alt: "Logo Esa Mandiri Cipta",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE_INFO.name,
    description: metadata.description,
    telephone: `+${SITE_INFO.whatsappInternational}`,
    email: SITE_INFO.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "JL Manukan Mukti V Blok XI F No. 10, Tandes",
      addressLocality: "Surabaya",
      addressRegion: "Jawa Timur",
      addressCountry: "ID",
    },
  };

  return (
    <html lang="id" className={poppins.variable}>
      <body className="font-sans antialiased selection:bg-gold selection:text-navy">
        <a href="#main-content" className="skip-link">
          Langsung ke konten utama
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>
          <SplashProvider>
            <Navbar />
            {children}
            <Footer />
            <FloatingWhatsApp />
          </SplashProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
