import {
  AcademicCapIcon,
  ClockIcon,
  SparklesIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";

interface Props {
  city?: string;
}

export default function ProgramIntensifSDSMPSMA({ city }: Props) {
  // Fallback nama kota
  const cityName = city || "Indonesia";

  // ---------------------------------------------------------
  // 1. STRATEGI ANTI-DUPLIKAT (5 VARIASI HEADER)
  // ---------------------------------------------------------
  const headerVariations = [
    {
      badge: "Program Unggulan",
      titleTop: "Program Intensif",
      titleHighlight: "Les Privat SD, SMP & SMA",
    },
    {
      badge: "Academic Solutions",
      titleTop: "Solusi Peningkatan",
      titleHighlight: "Nilai Akademik Sekolah",
    },
    {
      badge: "Best Tutoring",
      titleTop: "Bimbingan Belajar",
      titleHighlight: `Privat Area ${cityName}`,
    },
    {
      badge: "Student Success",
      titleTop: "Pendampingan Belajar",
      titleHighlight: "Kurikulum Nasional",
    },
    {
      badge: "Intensive Class",
      titleTop: "Guru Les Privat",
      titleHighlight: "Datang ke Rumah",
    },
  ];

  // Logic pemilihan variasi (Konsisten berdasarkan panjang string kota)
  const seed = city ? city.length : 0;
  const index = seed % headerVariations.length;
  const content = headerVariations[index];

  return (
    <section className="relative py-20 bg-slate-50 dark:bg-slate-900 transition-colors duration-300 overflow-hidden font-poppins">
      <div className="absolute top-0 right-0 w-125 h-125 bg-orange-200/20 dark:bg-orange-900/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
      <div className="container-all mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14 items-start">
          {/* --- KOLOM KIRI: VISUAL --- */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700 aspect-4/5 lg:aspect-square">
              <Image
                src="/images/hero/Program_Intensif_SD_SMP_SMA.webp"
                // SEO Alt Text Dynamic
                alt={`Siswa belajar les privat SD SMP SMA di ${cityName}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 to-transparent"></div>

              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/95 dark:bg-slate-800/95 backdrop-blur rounded-2xl shadow-lg border-l-4 border-orange-500">
                <p className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <SparklesIcon className="w-5 h-5 text-orange-500" />
                  Solusi Akademik {cityName}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  Mendampingi siswa meraih nilai terbaik di sekolah.
                </p>
              </div>
            </div>

            {/* Decorative Dots */}
            <div className="absolute -bottom-8 -left-8 w-24 h-24 text-orange-200 dark:text-orange-900/20">
              <svg
                className="w-full h-full"
                fill="currentColor"
                viewBox="0 0 100 100">
                <pattern
                  id="dots"
                  x="0"
                  y="0"
                  width="20"
                  height="20"
                  patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="2" />
                </pattern>
                <rect width="100" height="100" fill="url(#dots)" />
              </svg>
            </div>
          </div>

          {/* --- KOLOM KANAN: KONTEN TEKS --- */}
          <div className="order-1 lg:order-2 flex flex-col justify-center h-full">
            {/* Header (Dynamic) */}
            <div className="mb-8">
              <span className="inline-block py-1 px-3 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-xs font-bold tracking-widest uppercase mb-4 border border-orange-200 dark:border-orange-800">
                {content.badge}
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
                {content.titleTop} <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-500 to-amber-500">
                  {content.titleHighlight}
                </span>
              </h2>
            </div>

            {/* Content Blocks */}
            <div className="space-y-6">
              {/* Paragraf 1: Cakupan Materi */}
              <div className="flex gap-4">
                <div className="shrink-0 mt-1">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-slate-800 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <AcademicCapIcon className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                    Cakupan Materi Komprehensif
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-md">
                    Siap mendampingi siswa di {cityName} belajar mata pelajaran
                    Akademik Sekolah, PR, persiapan{" "}
                    <strong className="text-slate-800 dark:text-slate-200">
                      Ulangan Harian, UTS, UAS, UN
                    </strong>
                    , hingga persiapan Tes Kemampuan Akademik (TKA) untuk masuk
                    Sekolah Favorit.
                  </p>
                </div>
              </div>

              {/* Paragraf 2: Personalisasi */}
              <div className="flex gap-4">
                <div className="shrink-0 mt-1">
                  <div className="w-10 h-10 rounded-lg bg-green-50 dark:bg-slate-800 flex items-center justify-center text-green-600 dark:text-green-400">
                    <UserGroupIcon className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                    Kurikulum Personal & Terarah
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-md">
                    Program belajar disesuaikan berdasarkan preferensi kebutuhan
                    siswa {cityName}. Kami memfasilitasi diskusi antara orang
                    tua dan{" "}
                    <strong className="text-slate-800 dark:text-slate-200">
                      Konsultan Akademik
                    </strong>{" "}
                    untuk menggali kebutuhan dan menentukan Paket Belajar yang
                    paling tepat.
                  </p>
                </div>
              </div>

              {/* Paragraf 3: Fleksibilitas */}
              <div className="flex gap-4">
                <div className="shrink-0 mt-1">
                  <div className="w-10 h-10 rounded-lg bg-orange-50 dark:bg-slate-800 flex items-center justify-center text-orange-600 dark:text-orange-400">
                    <ClockIcon className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                    Jadwal Fleksibel & Guru Terbaik
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-md">
                    LPS Education menawarkan fleksibilitas waktu belajar yang
                    sesuai dengan aktivitas siswa di {cityName}. Didukung oleh{" "}
                    <strong className="text-slate-800 dark:text-slate-200">
                      guru les privat berpengalaman
                    </strong>
                    , siswa diharapkan mampu meningkatkan kemampuan akademik
                    secara optimal.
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
