import {
  AcademicCapIcon,
  ArrowRightIcon,
  BeakerIcon,
  CheckBadgeIcon,
  TrophyIcon,
} from "@heroicons/react/24/solid";
import Image from "next/image";
import Link from "next/link";

interface HeroOSNProps {
  csNumber?: string;
  city?: string;
}

export default function HeroOSN({
  csNumber = "6285887562039",
  city,
}: HeroOSNProps) {
  // Fallback nama kota
  const cityName = city || "Indonesia";

  // ---------------------------------------------------------
  // 1. STRATEGI ANTI-DUPLIKAT (5 VARIASI HEADER)
  // ---------------------------------------------------------
  const headerVariations = [
    {
      badge: "Program Intensif Juara",
      titleTop: "Raih Medali Emas",
      titleHighlight: "Olimpiade Sains Nasional",
      desc: `Persiapkan diri menghadapi kompetisi tingkat Kabupaten (OSN-K), Provinsi (OSN-P), hingga Nasional. Bimbingan intensif bersama mentor berpengalaman di ${cityName}.`,
    },
    {
      badge: "Science Olympiad Training",
      titleTop: "Bimbingan OSN",
      titleHighlight: `Terbaik di ${cityName}`,
      desc: `Jangan biarkan bakat sains anak terpendam. Ikuti pelatihan khusus OSN Matematika, Fisika, Kimia, Biologi, dan Astronomi dengan kurikulum pemenang medali.`,
    },
    {
      badge: "Elite Competition",
      titleTop: "Siap Juara OSN",
      titleHighlight: "Tingkat Nasional",
      desc: `Fasilitas belajar premium untuk siswa berprestasi di ${cityName}. Drilling soal HOTS dan simulasi kompetisi nyata untuk membangun mental juara sejati.`,
    },
    {
      badge: "Champion Class",
      titleTop: "Pelatihan Olimpiade",
      titleHighlight: "Matematika & Sains",
      desc: `Bergabunglah dengan komunitas juara di ${cityName}. Kami menyediakan tutor eksklusif (alumni medalis) untuk mendampingi persiapan lomba sains tingkat lanjut.`,
    },
    {
      badge: "Gold Medal Target",
      titleTop: "Menuju Podium",
      titleHighlight: "OSN & Internasional",
      desc: `Program akselerasi prestasi siswa ${cityName}. Dari seleksi sekolah hingga mewakili Indonesia, kami siap menjadi partner strategis putra-putri Anda.`,
    },
  ];

  // Logic pemilihan variasi (Konsisten berdasarkan panjang string kota)
  const seed = city ? city.length : 0;
  const index = seed % headerVariations.length;
  const content = headerVariations[index];

  // ---------------------------------------------------------
  // 2. DATA STATIC & HELPER
  // ---------------------------------------------------------
  const highlights = [
    { text: "Mentor Medalis OSN/Internasional", icon: TrophyIcon },
    { text: `Kurikulum OSN Terbaru ${cityName}`, icon: CheckBadgeIcon }, // Localized Highlight
    { text: "Drilling Soal Tingkat Kabupaten - Nasional", icon: BeakerIcon },
  ];

  const waLink = `https://wa.me/${csNumber}?text=Halo%20LPS%20Education,%20saya%20dari%20*${cityName}*%20tertarik%20Program%20Persiapan%20OSN.`;

  return (
    <section className="relative w-full overflow-hidden bg-white dark:bg-slate-950 transition-colors duration-300 font-poppins">
      {/* --- BACKGROUND ELEMENTS --- */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>

      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/4 w-125 h-125 bg-orange-100 dark:bg-orange-900/20 rounded-full blur-[80px] opacity-60 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-1/4 w-100 h-100 bg-amber-50 dark:bg-amber-900/10 rounded-full blur-[60px] opacity-50 pointer-events-none"></div>

      <div className="container-all mx-auto mt-8 py-20 lg:py-28 relative ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* --- KOLOM KIRI: KONTEN TEKS --- */}
          <div className="flex flex-col justify-center order-2 lg:order-1">
            <div className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 dark:bg-orange-900/30 border border-orange-100 dark:border-orange-800 text-orange-700 dark:text-orange-400 text-xs font-bold tracking-widest uppercase shadow-sm">
                <AcademicCapIcon className="w-4 h-4" />
                {content.badge}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-[2.4rem] font-extrabold text-slate-900 dark:text-white leading-[1.15] tracking-tight mb-6">
              {content.titleTop} <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-600 to-amber-500">
                {content.titleHighlight}
              </span>
            </h1>

            <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-8 max-w-xl">
              {content.desc}
            </p>

            <div className="flex flex-col gap-4 mb-10">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 group">
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-orange-50 dark:bg-slate-800 flex items-center justify-center text-orange-600 dark:text-orange-400 group-hover:bg-orange-600 group-hover:text-white transition-all duration-300">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="text-base font-medium text-slate-700 dark:text-slate-200">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link prefetch={false}
                href={waLink}
                target="_blank"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-300 bg-linear-to-r from-orange-600 to-orange-500 rounded-xl shadow-lg shadow-orange-500/25 hover:shadow-orange-500/50 hover:-translate-y-1">
                Konsultasi Program OSN
                <ArrowRightIcon className="w-5 h-5 ml-2" />
              </Link>

              <Link prefetch={false}
                href="#kurikulum-osn"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl hover:border-orange-500 hover:text-orange-600 dark:hover:border-orange-400 dark:hover:text-orange-400 transition-all">
                Lihat Silabus Materi
              </Link>
            </div>
          </div>

          {/* --- KOLOM KANAN: VISUAL --- */}
          <div className="relative order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-xl aspect-4/5 md:aspect-square lg:aspect-4/5">
              {/* 1. CONTAINER GAMBAR */}
              <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 bg-slate-100 dark:bg-slate-900 z-10">
                <Image
                  src="/images/hero/OSN_ISMO_IMO.webp"
                  // SEO Alt Text Dynamic
                  alt={`Bimbingan Persiapan OSN dan Olimpiade Sains di ${cityName}`}
                  fill
                  priority
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 via-transparent to-transparent opacity-60"></div>
              </div>

              {/* Card 1: Gold Medal Target */}
              <div className="absolute top-8 -left-6 md:-left-12 p-4 bg-white/95 dark:bg-slate-800/95 backdrop-blur-md rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 animate-[bounce_3s_infinite] z-20">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center text-amber-600 dark:text-amber-400">
                    <TrophyIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      Target
                    </p>
                    <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                      Medali Emas
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 2: Subjects */}
              <div className="absolute bottom-8 right-4 md:-right-4 p-4 bg-white/95 dark:bg-slate-800/95 backdrop-blur-md rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 z-20">
                <div className="flex flex-col gap-2">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-700 pb-2 mb-1">
                    Fokus Bidang Studi
                  </p>
                  <div className="flex gap-2">
                    {["Mat", "Fis", "Kim", "Bio", "Ast", "Keb"].map(
                      (mapel, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-700 text-[10px] font-bold text-slate-700 dark:text-slate-300">
                          {mapel}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* Decorative Dots Pattern */}
              <div className="absolute -bottom-10 -left-10 w-32 h-32 opacity-20 text-orange-500 z-0">
                <svg
                  className="w-full h-full"
                  fill="currentColor"
                  viewBox="0 0 100 100">
                  <pattern
                    id="grid-dots"
                    x="0"
                    y="0"
                    width="20"
                    height="20"
                    patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="2" />
                  </pattern>
                  <rect width="100" height="100" fill="url(#grid-dots)" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
