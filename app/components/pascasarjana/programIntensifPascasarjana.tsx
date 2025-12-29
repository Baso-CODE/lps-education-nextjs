import React from "react";
import Link from "next/link";
import {
  ClockIcon,
  DocumentCheckIcon,
  AcademicCapIcon,
  ChartBarIcon,
  CheckCircleIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";

export default function ProgramIntensifPascasarjana() {
  // Data Paket Sesi
  const packages = [
    { sessions: 5, label: "Short Course", desc: "Review Materi Kilat" },
    { sessions: 10, label: "Recommended", desc: "Pendalaman & Modul TPA" },
    { sessions: 15, label: "Complete", desc: "Mastery & Drilling Soal" },
  ];

  // Data Benefit Tambahan
  const benefits = [
    {
      text: "Latihan Soal Terstruktur & Simulasi Ujian",
      icon: DocumentCheckIcon,
    },
    {
      text: "Evaluasi & Laporan Progress Berkala",
      icon: ChartBarIcon,
    },
    {
      text: "Pendampingan Tutor S2/S3 Berpengalaman",
      icon: AcademicCapIcon,
    },
  ];

  return (
    <section className="relative py-20 bg-linear-to-b from-white to-orange-50/50 dark:from-slate-950 dark:to-slate-900/50 transition-colors duration-300 font-poppins">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-orange-200 dark:via-orange-900 to-transparent opacity-50"></div>

      <div className="container-all mx-auto relative z-10">
        {/* --- 1. HEADER SECTION --- */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 text-xs font-bold tracking-widest uppercase mb-4 border border-orange-200 dark:border-orange-800">
            Program Akselerasi
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
            Paket Sesi Belajar <br className="hidden md:block" />
            <span className="text-orange-600 dark:text-orange-500">
              Intensif Jangka Pendek
            </span>
          </h2>
          <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Dirancang khusus untuk Anda yang akan menghadapi ujian masuk S2/S3
            dalam waktu dekat. Fokus pada strategi pengerjaan soal dan
            pendalaman materi esensial secara efisien.
          </p>
        </div>

        {/* --- 2. PACKAGES GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {packages.map((pkg, idx) => (
            <div
              key={idx}
              className={`relative flex flex-col items-center p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                pkg.sessions === 10
                  ? "bg-white dark:bg-slate-800 border-orange-400 ring-2 ring-orange-400/20 shadow-lg"
                  : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-sm"
              }`}
            >
              {pkg.sessions === 10 && (
                <div className="absolute -top-3 px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full shadow-sm">
                  Paling Populer
                </div>
              )}
              <div className="w-12 h-12 rounded-full bg-orange-50 dark:bg-slate-700 flex items-center justify-center text-orange-600 dark:text-orange-400 mb-4">
                <ClockIcon className="w-6 h-6" />
              </div>
              <h3 className="text-4xl font-bold text-slate-900 dark:text-white mb-1">
                {pkg.sessions}{" "}
                <span className="text-lg font-medium text-slate-500">Sesi</span>
              </h3>
              <p className="text-sm font-semibold text-orange-600 dark:text-orange-400 uppercase tracking-wide mb-2">
                {pkg.label}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 text-center">
                {pkg.desc}
              </p>
            </div>
          ))}
        </div>

        {/* --- 3. BENEFITS & INFO --- */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 md:p-10 border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Left: Benefit List */}
            <div>
              <h3 className=" text-md md:text-lg font-bold text-slate-900 dark:text-white mb-3">
                Fasilitas Program Intensif
              </h3>
              <ul className="space-y-3">
                {benefits.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="shrink-0 mt-1">
                      <CheckCircleIcon className="w-5 h-5 text-green-500" />
                    </div>
                    <span className="text-sm md:text-md text-slate-700 dark:text-slate-300 font-medium">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Special Note (Modul) */}
            <div className="bg-orange-50 dark:bg-orange-900/10 rounded-2xl p-6 border border-orange-100 dark:border-orange-800/30">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white dark:bg-slate-900 rounded-xl shadow-sm text-orange-600">
                  <BookOpenIcon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    Bonus Modul Belajar
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Khusus pengambilan{" "}
                    <span className="font-bold text-orange-600 dark:text-orange-400">
                      Paket 10 Sesi ke atas
                    </span>
                    , mahasiswa akan mendapatkan Modul Bahan Belajar TPA S2/S3
                    eksklusif sebagai panduan belajar mandiri.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="mt-10 text-center border-t border-slate-100 dark:border-slate-700 pt-8">
            <Link
              href="/konsultasi"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-300 bg-linear-to-r from-orange-500 to-orange-600 rounded-full shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:-translate-y-1"
            >
              Konsultasi Program Sekarang
              <ArrowRightIcon className="w-5 h-5 ml-2" />
            </Link>
            <p className="mt-3 text-sm text-slate-500">
              Konsultasi gratis untuk penyesuaian jadwal & materi
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Icon Helper untuk "Bonus Modul" (jika tidak import BookOpenIcon di atas, gunakan ini)
function BookOpenIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className={className}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
      />
    </svg>
  );
}
