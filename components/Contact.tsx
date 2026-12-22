"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { FORM_CATEGORIES, SITE_INFO } from "@/lib/content";
import { buildFormWhatsAppUrl, buildWhatsAppUrl } from "@/lib/whatsapp";

interface FormErrors {
  nama?: string;
  instansi?: string;
  whatsapp?: string;
  pesan?: string;
}

type CopyField = "phone" | "email" | null;

export function Contact() {
  const reducedMotion = useReducedMotion();

  const [nama, setNama] = useState("");
  const [instansi, setInstansi] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [kategori, setKategori] = useState<string>(FORM_CATEGORIES[0]);
  const [pesan, setPesan] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<CopyField>(null);

  const handleCopy = async (field: Exclude<CopyField, null>, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      // Abaikan jika browser menolak akses clipboard
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!nama.trim()) {
      next.nama = "Isi nama Anda agar kami tahu siapa yang dihubungi.";
    }
    if (!instansi.trim()) {
      next.instansi = "Isi nama instansi, sekolah, lembaga, atau perusahaan.";
    }
    if (!whatsapp.trim()) {
      next.whatsapp = "Isi nomor WhatsApp aktif yang dapat kami hubungi.";
    } else if (!/^[0-9+\-\s]{8,18}$/.test(whatsapp.trim())) {
      next.whatsapp = "Masukkan nomor WhatsApp yang valid (minimal 8 digit).";
    }
    if (!pesan.trim()) {
      next.pesan = "Tuliskan kebutuhan barang, jumlah, atau pertanyaan Anda.";
    }
    return next;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmittedUrl(null);
      return;
    }

    const url = buildFormWhatsAppUrl({
      nama,
      instansi,
      whatsapp,
      kategori,
      pesan,
    });

    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="kontak"
      className="relative overflow-x-clip bg-gradient-to-b from-[#0E1628] via-[#152340] to-[#0E1628] py-12 text-white sm:py-20 lg:py-24"
    >
      {/* Pendar cahaya emas halus yang menyatukan transisi dari section atas ke footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_45%,rgba(200,161,74,0.11),transparent_72%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header editorial 2 kolom di atas gradasi Navy */}
        <div className="grid gap-5 border-b border-white/15 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-0.5 w-8 bg-gold" />
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-light">
                Kontak &amp; Penawaran
              </p>
            </div>
            <h2 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Hubungi kami atau ajukan permintaan penawaran.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm leading-relaxed text-[#D6DCE5] sm:text-base">
              Sampaikan kebutuhan pengadaan kantor, instansi, sekolah, atau
              perusahaan Anda melalui formulir atau kontak langsung di bawah.
            </p>
          </div>
        </div>

        {/* Kartu Split Terpadu: Panel Navy Surface (Kiri) + Formulir Modern Krem Hangat (Kanan) */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 overflow-hidden rounded-3xl border border-gold/30 bg-cream text-navy shadow-[0_32px_80px_rgba(4,8,18,0.52)]"
        >
          <div className="grid lg:grid-cols-12">
            {/* Kolom Kiri: Panel Navy Informasi Kontak & Peta */}
            <div className="relative flex flex-col justify-between bg-navy-surface p-5 text-white sm:p-9 lg:col-span-5">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold via-gold-light to-transparent"
              />

              <div>
                <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-6">
                  <img
                    src="/logo-dark.webp"
                    alt="Logo Esa Mandiri Cipta"
                    width={144}
                    height={36}
                    className="h-9 w-auto object-contain"
                  />
                  <span className="rounded-full border border-gold/35 bg-navy px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-gold-light">
                    Surabaya
                  </span>
                </div>

                {/* Daftar 3 kanal kontak dengan tombol salin cepat */}
                <div className="mt-7 space-y-5">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-navy text-gold-light">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-gold-light">
                        Alamat Kantor
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#D6DCE5]">
                        {SITE_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 border-t border-white/10 pt-5">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-navy text-gold-light">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-gold-light">
                        Telepon / WhatsApp
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-2.5">
                        <a
                          href={buildWhatsAppUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center text-sm font-semibold text-white underline decoration-gold/70 decoration-2 underline-offset-4 transition-colors hover:text-gold-light"
                        >
                          {SITE_INFO.phoneDisplay}
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy("phone", SITE_INFO.phoneDisplay)
                          }
                          aria-label="Salin nomor WhatsApp"
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 bg-navy px-3.5 py-1.5 text-xs font-semibold text-[#D6DCE5] transition-colors hover:border-gold hover:text-gold-light"
                        >
                          {copiedField === "phone" ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
                              <span>Tersalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Salin</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 border-t border-white/10 pt-5">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-navy text-gold-light">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-gold-light">
                        Email
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-2.5">
                        <a
                          href={`mailto:${SITE_INFO.email}`}
                          className="inline-flex min-h-[44px] items-center break-all text-sm font-semibold text-white underline decoration-gold/70 decoration-2 underline-offset-4 transition-colors hover:text-gold-light"
                        >
                          {SITE_INFO.email}
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopy("email", SITE_INFO.email)}
                          aria-label="Salin alamat email"
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 bg-navy px-3.5 py-1.5 text-xs font-semibold text-[#D6DCE5] transition-colors hover:border-gold hover:text-gold-light"
                        >
                          {copiedField === "email" ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-gold-light" aria-hidden="true" />
                              <span>Tersalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Salin</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Peta Lokasi Terbingkai Modern */}
              <div className="mt-8 overflow-hidden rounded-2xl border border-white/15 bg-navy">
                <div className="aspect-[16/9] w-full bg-navy">
                  <iframe
                    title="Peta lokasi Esa Mandiri Cipta di Tandes, Surabaya"
                    src={SITE_INFO.mapsEmbedUrl}
                    width={600}
                    height={338}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs">
                  <span className="font-medium text-[#D6DCE5]">
                    Tandes, Surabaya
                  </span>
                  <a
                    href={SITE_INFO.mapsDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-gold-light underline decoration-gold/60 underline-offset-4 transition-colors hover:text-white"
                  >
                    <span>Buka Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Kolom Kanan: Formulir Permintaan Penawaran Modern */}
            <div className="bg-cream p-5 sm:p-9 lg:col-span-7 lg:p-11">
              <div className="border-b border-navy/15 pb-5 sm:pb-6">
                <h3 className="text-xl font-bold tracking-tight text-navy sm:text-2xl">
                  Formulir Permintaan Penawaran
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#3A455B]">
                  Isi detail kebutuhan Anda di bawah ini. Pesan akan langsung
                  disusun rapi untuk dikirim melalui WhatsApp.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-6">
                {/* Pilihan Kategori Interaktif (menggantikan dropdown standar) */}
                <div>
                  <span
                    id="quote-kategori-label"
                    className="block text-xs font-bold uppercase tracking-[0.12em] text-[#3A455B]"
                  >
                    Kategori Kebutuhan
                  </span>
                  <div
                    role="radiogroup"
                    aria-labelledby="quote-kategori-label"
                    className="mt-2.5 flex flex-wrap gap-2"
                  >
                    {FORM_CATEGORIES.map((category) => {
                      const selected = kategori === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => setKategori(category)}
                          className={`relative min-h-[44px] rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:px-4 ${
                            selected
                              ? "border-navy text-gold-light"
                              : "border-navy/15 bg-white text-navy hover:border-navy/40 hover:bg-white/90"
                          }`}
                        >
                          {selected && (
                            <motion.span
                              layoutId="contact-category-pill"
                              aria-hidden="true"
                              transition={
                                reducedMotion
                                  ? { duration: 0 }
                                  : {
                                      type: "spring",
                                      stiffness: 420,
                                      damping: 32,
                                    }
                              }
                              className="absolute inset-0 rounded-full bg-navy"
                            />
                          )}
                          <span className="relative z-10">{category}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Input Nama Lengkap */}
                <div>
                  <label
                    htmlFor="quote-nama"
                    className="block text-xs font-bold uppercase tracking-[0.12em] text-[#3A455B]"
                  >
                    Nama Lengkap <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="quote-nama"
                    name="nama"
                    type="text"
                    autoComplete="name"
                    placeholder="Nama lengkap Anda"
                    value={nama}
                    onChange={(e) => {
                      setNama(e.target.value);
                      if (errors.nama) {
                        setErrors((p) => ({ ...p, nama: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.nama)}
                    aria-describedby={errors.nama ? "error-nama" : undefined}
                    className="mt-2 block min-h-[48px] w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-base text-navy placeholder:text-[#3A455B]/65 transition-all duration-200 hover:border-navy/35 focus:border-navy focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/35 sm:text-sm"
                  />
                  <AnimatePresence>
                    {errors.nama && (
                      <motion.p
                        id="error-nama"
                        role="alert"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9B1C1C]"
                      >
                        <AlertCircle
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.nama}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Input Instansi & Nomor WhatsApp */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-instansi"
                      className="block text-xs font-bold uppercase tracking-[0.12em] text-[#3A455B]"
                    >
                      Instansi / Perusahaan <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="quote-instansi"
                      name="instansi"
                      type="text"
                      autoComplete="organization"
                      placeholder="Perusahaan, instansi, atau sekolah"
                      value={instansi}
                      onChange={(e) => {
                        setInstansi(e.target.value);
                        if (errors.instansi) {
                          setErrors((p) => ({ ...p, instansi: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.instansi)}
                      aria-describedby={
                        errors.instansi ? "error-instansi" : undefined
                      }
                      className="mt-2 block min-h-[48px] w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-base text-navy placeholder:text-[#3A455B]/65 transition-all duration-200 hover:border-navy/35 focus:border-navy focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/35 sm:text-sm"
                    />
                    <AnimatePresence>
                      {errors.instansi && (
                        <motion.p
                          id="error-instansi"
                          role="alert"
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9B1C1C]"
                        >
                          <AlertCircle
                            className="h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errors.instansi}</span>
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-whatsapp"
                      className="block text-xs font-bold uppercase tracking-[0.12em] text-[#3A455B]"
                    >
                      Nomor WhatsApp <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="quote-whatsapp"
                      name="whatsapp"
                      type="tel"
                      autoComplete="tel"
                      placeholder="08xxxxxxxxxx"
                      value={whatsapp}
                      onChange={(e) => {
                        setWhatsapp(e.target.value);
                        if (errors.whatsapp) {
                          setErrors((p) => ({ ...p, whatsapp: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.whatsapp)}
                      aria-describedby={
                        errors.whatsapp ? "error-whatsapp" : undefined
                      }
                      className="mt-2 block min-h-[48px] w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-base text-navy placeholder:text-[#3A455B]/65 transition-all duration-200 hover:border-navy/35 focus:border-navy focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/35 sm:text-sm"
                    />
                    <AnimatePresence>
                      {errors.whatsapp && (
                        <motion.p
                          id="error-whatsapp"
                          role="alert"
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9B1C1C]"
                        >
                          <AlertCircle
                            className="h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errors.whatsapp}</span>
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Textarea Detail Kebutuhan */}
                <div>
                  <label
                    htmlFor="quote-pesan"
                    className="block text-xs font-bold uppercase tracking-[0.12em] text-[#3A455B]"
                  >
                    Pesan / Detail Kebutuhan <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="quote-pesan"
                    name="pesan"
                    rows={4}
                    placeholder="Tuliskan jenis barang atau jasa, perkiraan jumlah unit, dan lokasi pengiriman"
                    value={pesan}
                    onChange={(e) => {
                      setPesan(e.target.value);
                      if (errors.pesan) {
                        setErrors((p) => ({ ...p, pesan: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.pesan)}
                    aria-describedby={errors.pesan ? "error-pesan" : undefined}
                    className="mt-2 block w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-base leading-relaxed text-navy placeholder:text-[#3A455B]/65 transition-all duration-200 hover:border-navy/35 focus:border-navy focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/35 sm:text-sm"
                  />
                  <AnimatePresence>
                    {errors.pesan && (
                      <motion.p
                        id="error-pesan"
                        role="alert"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9B1C1C]"
                      >
                        <AlertCircle
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.pesan}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Tombol Submit + Info */}
                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="mv-btn mv-btn-gold-on-light inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full border border-gold bg-gold px-7 py-3 text-sm font-bold text-navy sm:w-auto sm:text-base"
                  >
                    <MessageCircle
                      className="h-5 w-5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      {submittedUrl
                        ? "Kirim Ulang via WhatsApp"
                        : "Kirim via WhatsApp"}
                    </span>
                  </button>

                  <p className="text-xs text-[#3A455B]">
                    Pesan langsung tersusun di WhatsApp
                  </p>
                </div>

                {/* Notifikasi Status Setelah Submit */}
                <AnimatePresence>
                  {submittedUrl && (
                    <motion.div
                      role="status"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-start gap-3 rounded-2xl border border-gold/45 bg-white p-4 text-sm text-navy"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-navy"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold">
                          Pesan penawaran telah disiapkan untuk WhatsApp.
                        </p>
                        <p className="mt-1 text-xs text-[#3A455B]">
                          Jika tab WhatsApp tidak terbuka otomatis,{" "}
                          <a
                            href={submittedUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-navy underline decoration-gold decoration-2 underline-offset-2"
                          >
                            klik di sini untuk membuka WhatsApp
                          </a>
                          .
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
