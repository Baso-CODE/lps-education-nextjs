import {
  ArrowRightIcon,
  BookOpenIcon,
  ChartBarIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";

export default function HeroTKA() {
  return (
    <section className="relative w-full  bg-slate-50 dark:bg-slate-950 transition-colors duration-300 overflow-hidden font-poppins">
      {/* --- BACKGROUND EFFECTS --- */}
      {/* 1. Base Gradient */}
      <div className="absolute inset-0 bg-linear-to-br from-orange-50 via-white to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 opacity-100 transition-colors duration-300" />

      {/* 2. Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] bg-[radial-gradient(#f97316_1px,transparent_1px)] bg-size-[24px_24px]" />

      {/* 3. Ambient Glows (Light & Dark specific) */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-orange-400/20 dark:bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-blue-400/10 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container-all mx-auto  py-20 lg:py-24 mt-8 w-full relative ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* --- KONTEN KIRI (Primary Content) --- */}
          <div className="flex flex-col justify-center space-y-8 text-center lg:text-left">
            {/* Eyebrow / Badge */}
            <div className="inline-flex items-center justify-center lg:justify-start space-x-2 animate-fade-in-up">
              <span className="hidden lg:block h-px w-8 bg-orange-600 dark:bg-orange-500"></span>
              <span className="px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-900/30 text-xs font-bold tracking-widest text-orange-700 dark:text-orange-400 uppercase border border-orange-200 dark:border-orange-800">
                Program Persiapan Akademik
              </span>
            </div>

            {/* Headline H1 */}
            <h1 className="text-2xl lg:text-3xl xl:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15]">
              Program{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-600 to-amber-500 dark:from-orange-400 dark:to-amber-400">
                Tes Kemampuan Akademik
              </span>{" "}
              (TKA)
              <span className="block text-xl lg:text-3xl mt-4 font-semibold text-slate-600 dark:text-slate-300 font-sans">
                Persiapan Terarah untuk Hasil Maksimal
              </span>
            </h1>

            {/* Description */}
            <p className="text-sm md:text-md  text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Program bimbel TKA intensif yang dirancang untuk mengukur dan
              meningkatkan
              <strong className="text-slate-900 dark:text-slate-200">
                {" "}
                kemampuan akademik inti
              </strong>{" "}
              siswa. Melalui kurikulum terstruktur dan evaluasi berkala, kami
              membantu siswa SMA dan Gap Year mencapai target skor impian.
            </p>

            {/* Key Value Points */}
            <ul className="space-y-4 max-w-lg mx-auto lg:mx-0 text-left">
              {[
                "Fokus pada penalaran, logika, dan pemahaman konsep",
                "Materi sesuai standar Tes Kemampuan Akademik terbaru",
                "Evaluasi progres skor dan feedback personal dari tutor",
              ].map((point, index) => (
                <li key={index} className="flex items-start gap-3 group">
                  <div className="mt-1 shrink-0">
                    <CheckCircleIcon className="w-6 h-6 text-orange-500 dark:text-orange-400 group-hover:scale-110 transition-transform" />
                  </div>
                  <span className="text-slate-700 text-sm md:text-md dark:text-slate-300 font-medium">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start">
              <Link
                href="/konsultasi"
                className="inline-flex justify-center items-center px-5 py-3 text-base font-bold text-white transition-all bg-linear-to-r from-orange-600 to-orange-500 rounded-xl hover:from-orange-700 hover:to-orange-600 hover:shadow-lg hover:shadow-orange-500/30 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-600 dark:focus:ring-offset-slate-900">
                Konsultasi Program
                <ArrowRightIcon className="ml-2 w-5 h-5" />
              </Link>

              <Link
                href="#kurikulum-tka"
                className="inline-flex justify-center items-center px-5 py-3 text-base font-semibold text-slate-700 dark:text-slate-200 transition-all bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl hover:border-orange-500 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-50/50 dark:hover:bg-slate-700 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-200 dark:focus:ring-offset-slate-900">
                Lihat Kurikulum
              </Link>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-500 font-medium">
              *Telah dipercaya oleh ratusan siswa untuk persiapan seleksi
              akademik.
            </p>
          </div>

          {/* --- KONTEN KANAN (Visual Area / Abstract UI) --- */}
          <div className="relative hidden lg:block h-full min-h-125">
            {/* Background Blob behind card */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-orange-200/20 dark:bg-orange-900/20 rounded-full blur-[80px]" />

            {/* Abstract Card Composition */}
            <div className="relative z-10 w-full h-full flex items-center justify-center">
              {/* Main Card */}
              <div className="w-[85%] bg-white/70 dark:bg-slate-800/60 backdrop-blur-xl border border-white/60 dark:border-slate-700/60 shadow-2xl shadow-slate-200/50 dark:shadow-black/50 rounded-3xl p-8 space-y-8 transform -rotate-2 hover:rotate-0 transition-transform duration-500 ease-out">
                {/* Card Header */}
                <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-700 pb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-orange-100 dark:bg-orange-900/50 flex items-center justify-center text-orange-600 dark:text-orange-400 shadow-sm">
                      <ChartBarIcon className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        Progres Akademik
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Analisis Kemampuan
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold rounded-full uppercase tracking-wide border border-green-200 dark:border-green-800">
                    Excellent
                  </span>
                </div>

                {/* Simulated Stats */}
                <div className="space-y-6">
                  <div className="flex justify-between items-end">
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                        Skor Potensi
                      </p>
                      <p className="text-4xl font-extrabold text-slate-900 dark:text-white">
                        785
                        <span className="text-lg text-slate-400 dark:text-slate-500 font-normal">
                          /1000
                        </span>
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="inline-flex items-center px-2 py-1 rounded bg-green-50 dark:bg-green-900/20 mb-1">
                        <p className="text-sm font-bold text-green-600 dark:text-green-400">
                          +125 Poin
                        </p>
                      </div>
                      <p className="text-xs text-slate-400 dark:text-slate-500">
                        Peningkatan Bulan Ini
                      </p>
                    </div>
                  </div>

                  {/* Progress Bars */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                        <span>Logika & Penalaran</span>
                        <span>88%</span>
                      </div>
                      <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-linear-to-r from-orange-500 to-amber-500 w-[88%] rounded-full shadow-sm" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                        <span>Pemahaman Bacaan</span>
                        <span>92%</span>
                      </div>
                      <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-slate-800 dark:bg-slate-400 w-[92%] rounded-full shadow-sm" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-2 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl dark:shadow-black/50 border border-slate-100 dark:border-slate-700 flex items-center gap-4 animate-bounce hover:animate-none transition-all cursor-default">
                <div className="w-12 h-12 rounded-full bg-slate-900 dark:bg-slate-700 flex items-center justify-center text-white border-2 border-slate-100 dark:border-slate-600">
                  <BookOpenIcon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">
                    Materi Terbaru
                  </p>
                  <p className="text-base font-bold text-slate-900 dark:text-white">
                    Kurikulum 2025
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
