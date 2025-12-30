import React from "react";
import Link from "next/link";
import {
  GlobeAltIcon,
  AcademicCapIcon,
  UserGroupIcon,
  SparklesIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";

export default function ProgramIntensifOSN() {
  // Data Highlights untuk Kolom Kanan
  const highlights = [
    {
      title: "Lingkup Nasional & Global",
      desc: "Persiapan matang untuk OSN, ISO, IMO, hingga SEAMO.",
      icon: GlobeAltIcon,
    },
    {
      title: "Kurikulum Adaptif",
      desc: "Materi disesuaikan dengan standar kompetisi terbaru.",
      icon: AcademicCapIcon,
    },
    {
      title: "Pendekatan Personal",
      desc: "Diskusi mendalam untuk memetakan potensi & target siswa.",
      icon: UserGroupIcon,
    },
    {
      title: "Strategi Kompetisi",
      desc: "Teknik pengerjaan soal & manajemen waktu ujian.",
      icon: SparklesIcon,
    },
  ];

  return (
    <section className="relative py-20 lg:py-24 bg-linear-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900 transition-colors duration-300 font-poppins">
      {/* Background Decoration (Optional Subtle Glow) */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-orange-100/50 dark:bg-orange-900/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container-all mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* --- KOLOM KIRI: KONTEN UTAMA --- */}
          <div className="flex flex-col justify-center">
            {/* Heading Section */}
            <h2 className="text-2xl md:text-3xl lg:text3xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6">
              Privat Intensif <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-600 to-amber-500">
                OSN & Olimpiade Internasional
              </span>
            </h2>

            {/* Deskripsi Utama */}
            <p className="text-sm md:text-md text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
              Dirancang khusus untuk mendukung siswa SD, SMP, dan SMA dalam
              persiapan kompetisi bergengsi seperti{" "}
              <strong className="text-slate-900 dark:text-white font-bold">
                Olimpiade Sains Nasional (OSN)
              </strong>
              , serta kompetisi internasional seperti{" "}
              <span className="font-semibold text-orange-600 dark:text-orange-400">
                ISO, IMO, dan SEAMO
              </span>
              .
            </p>

            {/* Deskripsi Lanjutan (Card Style) */}
            <div className="border-l-4 border-orange-500 pl-6 py-2 mb-8">
              <p className="text-sm md:text-md  text-slate-700 dark:text-slate-300 italic leading-relaxed">
                &ldquo;Program belajar disusun berdasarkan kebutuhan spesifik
                siswa. Kami memfasilitasi diskusi antara orang tua dan Konsultan
                Akademik untuk menentukan paket belajar (Reguler/Intensif) yang
                paling tepat demi hasil maksimal.&rdquo;
              </p>
            </div>

            {/* CTA Button */}
            <div>
              <Link
                href="/konsultasi"
                className="group inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-300 bg-orange-600 rounded-full shadow-lg shadow-orange-500/25 hover:bg-orange-700 hover:shadow-orange-500/40 hover:-translate-y-1"
              >
                Konsultasi Program OSN
                <ArrowRightIcon className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* --- KOLOM KANAN: HIGHLIGHTS VISUAL --- */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl hover:border-orange-200 dark:hover:border-orange-900 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-orange-50 dark:bg-slate-800 flex items-center justify-center text-orange-600 dark:text-orange-400 mb-4 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
