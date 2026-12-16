import {
  AcademicCapIcon,
  ArrowLongRightIcon,
  ChatBubbleLeftRightIcon,
  CheckBadgeIcon,
  ClockIcon,
  ShieldCheckIcon,
  UserGroupIcon,
} from "@heroicons/react/24/solid";
import Image from "next/image";
import Link from "next/link";

interface HeroSDSmpSmaProps {
  city?: string;
  csNumber?: string;
}

export default function HeroSDSmpSma({
  city,
  csNumber = "6285887562039",
}: HeroSDSmpSmaProps) {
  // Fallback nama kota
  const cityName = city || "Indonesia";

  // ---------------------------------------------------------
  // 1. STRATEGI ANTI-DUPLIKAT (5 VARIASI KONTEN)
  // ---------------------------------------------------------
  const variations = [
    {
      badge: "Program Les Privat SD – SMP – SMA",
      h1Start: "Raih Prestasi Akademik",
      h1Highlight: "Impian Buah Hati",
      h2Start: "Les Privat SD, SMP, SMA",
      desc: `Kami memahami setiap anak di ${cityName} memiliki gaya belajar unik. LPS Education menghadirkan guru privat datang ke rumah untuk membantu siswa memahami materi sekolah lebih efektif.`,
    },
    {
      badge: "Solusi Belajar Terbaik",
      h1Start: "Tingkatkan Nilai",
      h1Highlight: "Rapor Sekolah",
      h2Start: "Bimbingan Belajar",
      desc: `Jangan biarkan anak kesulitan belajar sendiri. Dapatkan pendampingan guru privat profesional di ${cityName} untuk jenjang SD hingga SMA dengan kurikulum yang personal.`,
    },
    {
      badge: "Partner Pendidikan Anak",
      h1Start: "Belajar Nyaman",
      h1Highlight: "Di Rumah Sendiri",
      h2Start: "Guru Privat Datang ke Rumah",
      desc: `Layanan les privat terpercaya untuk area ${cityName}. Fokus pada pemahaman konsep, bukan sekadar hafalan. Siapkan anak menghadapi Ulangan Harian dan Ujian Sekolah.`,
    },
    {
      badge: "Excellence Tutoring",
      h1Start: "Sukses Ujian &",
      h1Highlight: "Masuk Sekolah Favorit",
      h2Start: "Privat Intensif",
      desc: `Program belajar khusus siswa ${cityName}. Tutor kami siap membantu mengejar ketertinggalan materi dan meningkatkan motivasi belajar anak Anda dari rumah.`,
    },
    {
      badge: "Bimbingan Belajar Personal",
      h1Start: "Metode Belajar",
      h1Highlight: "Yang Menyenangkan",
      h2Start: "Jasa Les Privat",
      desc: `Berikan yang terbaik untuk masa depan anak. Bergabunglah dengan ratusan orang tua di ${cityName} yang telah mempercayakan pendidikan putra-putrinya kepada kami.`,
    },
  ];

  // Logic pemilihan variasi (Konsisten berdasarkan panjang karakter kota)
  const seed = city ? city.length : 0;
  const index = seed % variations.length;
  const content = variations[index];

  // ---------------------------------------------------------
  // 2. DATA STATIC & HELPER
  // ---------------------------------------------------------

  const features = [
    { text: "Guru Profesional & Terseleksi", icon: AcademicCapIcon },
    { text: "Pendekatan Personal (1-on-1)", icon: UserGroupIcon },
    { text: "Jadwal Belajar Fleksibel", icon: ClockIcon },
    { text: "Kurikulum Nasional & Internasional", icon: CheckBadgeIcon },
  ];

  // Link WA Dinamis
  const waLink = `https://wa.me/${csNumber}?text=Halo%20LPS%20Education,%20saya%20dari%20*${cityName}*%20ingin%20konsultasi%20les%20privat%20SD/SMP/SMA.%0AMohon%20infonya.`;

  return (
    <section className="relative overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-300 font-poppins">
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-200 h-200 bg-orange-100 dark:bg-orange-900/10 rounded-full blur-3xl opacity-70 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-150 h-150 bg-blue-50 dark:bg-slate-900/50 rounded-full blur-3xl opacity-60 pointer-events-none"></div>

      <div className="container-all mx-auto py-12 lg:py-20 mt-8 md:mt-10 relative ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* --- KIRI: KONTEN TEKS --- */}
          <div className="flex flex-col space-y-6 order-2 lg:order-1 text-center lg:text-left">
            {/* Badge (Eyebrow) */}
            <div className="inline-flex justify-center lg:justify-start">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-orange-100 dark:bg-orange-900/30 border border-orange-200 dark:border-orange-800 text-orange-700 dark:text-orange-400 text-xs font-bold tracking-wide uppercase shadow-sm">
                <ShieldCheckIcon className="w-4 h-4 mr-2" />
                {content.badge}
              </span>
            </div>

            {/* Headline Utama (H1 & H2 Dynamic) */}
            <div className="space-y-4">
              <h1 className="text-2xl md:text-4xl font-extrabold text-slate-900 dark:text-white leading-[1.15] tracking-tight">
                {content.h1Start} <br className="hidden lg:block" />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-600 to-amber-500">
                  {content.h1Highlight}
                </span>
              </h1>
              <h2 className="text-lg sm:text-xl font-medium text-slate-600 dark:text-slate-300">
                {content.h2Start}{" "}
                <span className="font-semibold text-slate-800 dark:text-slate-100 border-b-4 border-orange-400/30">
                  {city ? `di ${city}` : "Terbaik"}
                </span>
              </h2>
            </div>

            {/* Deskripsi (Dynamic) */}
            <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {content.desc}
            </p>

            {/* List Keunggulan */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3 max-w-2xl mx-auto lg:mx-0">
              {features.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center space-x-3 bg-white/60 dark:bg-slate-900/60 p-2 rounded-lg backdrop-blur-sm border border-slate-100 dark:border-slate-800/50">
                  <div className="shrink-0">
                    <CheckBadgeIcon className="w-5 h-5 text-orange-500 dark:text-orange-400" />
                  </div>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Tombol CTA */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link prefetch={false}
                href={waLink}
                target="_blank"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-300 bg-linear-to-r from-orange-500 to-orange-600 rounded-full shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:-translate-y-1 focus:ring-4 focus:ring-orange-500/30">
                <ChatBubbleLeftRightIcon className="w-5 h-5 mr-2" />
                Konsultasi Gratis
              </Link>

              <Link prefetch={false}
                href="#program-pilihan"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-slate-700 dark:text-slate-200 transition-all duration-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-full hover:border-orange-500 hover:text-orange-600 dark:hover:border-orange-400 dark:hover:text-orange-400 hover:shadow-md">
                Lihat Program
                <ArrowLongRightIcon className="w-5 h-5 ml-2" />
              </Link>
            </div>

            {/* Trust Indicator */}
            <div className="pt-2 text-center lg:text-left">
              <p className="text-sm text-slate-500 dark:text-slate-500 font-medium">
                Telah dipercaya oleh ribuan orang tua siswa di seluruh Indonesia
              </p>
            </div>
          </div>

          {/* --- KANAN: VISUAL & IMAGE --- */}
          <div className="relative order-1 lg:order-2 flex justify-center lg:justify-end">
            {/* Main Image Container */}
            <div className="relative w-full max-w-xl aspect-4/5 md:aspect-square lg:aspect-5/5 rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 bg-slate-200 dark:bg-slate-800">
              <Image
                src="/images/hero/SD_SMP_SMA.webp"
                // SEO Alt Text Dynamic
                alt={`Les Privat SD SMP SMA di ${cityName} - LPS Education`}
                fill
                priority
                className="object-cover hover:scale-105 transition-transform duration-700"
              />

              {/* Overlay linear */}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/50 to-transparent"></div>
            </div>

            {/* Floating Card 1: Experience */}
            <div className="absolute top-10 -left-4 md:-left-8 lg:-left-12 p-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 animate-[bounce_3s_infinite]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center text-orange-600 dark:text-orange-400 font-bold text-lg">
                  10+
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Pengalaman
                  </p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    Tahun Mengabdi
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Card 2: Student Success */}
            <div className="absolute bottom-12 -right-4 md:-right-6 lg:-right-8 p-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 transform hover:-translate-y-2 transition-transform duration-300">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  {/* Avatar Placeholders */}
                  <div className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 bg-slate-200 overflow-hidden">
                    <div className="w-full h-full bg-blue-400"></div>
                  </div>
                  <div className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 bg-slate-300 overflow-hidden">
                    <div className="w-full h-full bg-green-400"></div>
                  </div>
                  <div className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 bg-orange-500 text-white flex items-center justify-center text-xs font-bold">
                    1k+
                  </div>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    Siswa Terbantu
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Nilai Meningkat
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
