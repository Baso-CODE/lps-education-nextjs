import {
  AcademicCapIcon,
  ArrowRightIcon,
  BookOpenIcon,
  ChartBarIcon,
  CheckCircleIcon,
  ClockIcon,
  DocumentCheckIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";

interface Props {
  city?: string;
}

export default function ProgramIntensifPascasarjana({ city }: Props) {
  // Fallback nama kota
  const cityName = city || "Indonesia";

  // ---------------------------------------------------------
  // 1. STRATEGI ANTI-DUPLIKAT (5 VARIASI HEADER)
  // ---------------------------------------------------------
  const headerVariations = [
    {
      badge: "Program Akselerasi",
      titleTop: "Paket Sesi Belajar",
      titleHighlight: "Intensif Jangka Pendek",
      desc: `Dirancang khusus untuk Anda di ${cityName} yang akan menghadapi ujian masuk S2/S3 dalam waktu dekat. Fokus pada strategi pengerjaan soal dan pendalaman materi esensial secara efisien.`,
    },
    {
      badge: "Short Term Course",
      titleTop: "Kursus Kilat",
      titleHighlight: "Persiapan TPA & TOEFL",
      desc: `Solusi belajar cepat dan padat. Maksimalkan sisa waktu menuju hari-H ujian dengan metode drilling soal khusus yang kami siapkan untuk peserta di ${cityName}.`,
    },
    {
      badge: "Intensive Boot Camp",
      titleTop: "Bimbingan Belajar",
      titleHighlight: "Sistem Kebut Semalam",
      desc: `Tidak punya banyak waktu? Kami hadir di ${cityName} dengan program prioritas materi. Pelajari hanya apa yang sering keluar di ujian masuk pascasarjana.`,
    },
    {
      badge: "Exam Preparation",
      titleTop: "Strategi Lolos",
      titleHighlight: "Ujian S2 & S3",
      desc: `Dapatkan trik mengerjakan soal TPA dengan cepat dan tepat. Program ini sangat cocok bagi profesional sibuk di ${cityName} yang membutuhkan review materi to-the-point.`,
    },
    {
      badge: "Study Package",
      titleTop: "Pilihan Paket",
      titleHighlight: "Les Privat Fleksibel",
      desc: `Sesuaikan jumlah pertemuan dengan kebutuhan Anda. Dari 5 hingga 15 sesi, kami siap membantu calon mahasiswa pascasarjana di ${cityName} meraih skor target.`,
    },
  ];

  // Logic pemilihan variasi
  const seed = city ? city.length : 0;
  const index = seed % headerVariations.length;
  const content = headerVariations[index];

  // ---------------------------------------------------------
  // 2. DATA STATIC & DYNAMIC
  // ---------------------------------------------------------
  const packages = [
    { sessions: 5, label: "Short Course", desc: "Review Materi Kilat" },
    { sessions: 10, label: "Recommended", desc: "Pendalaman & Modul TPA" },
    { sessions: 15, label: "Complete", desc: "Mastery & Drilling Soal" },
  ];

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
      text: `Pendampingan Tutor S2/S3 di ${cityName}`, // Inject City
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
            {content.badge}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight px-4">
            {content.titleTop} <br className="hidden md:block" />
            <span className="text-orange-600 dark:text-orange-500">
              {content.titleHighlight}
            </span>
          </h2>
          <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed px-4">
            {content.desc}
          </p>
        </div>

        {/* --- 2. PACKAGES GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 px-4">
          {packages.map((pkg, idx) => (
            <div
              key={idx}
              className={`relative flex flex-col items-center p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                pkg.sessions === 10
                  ? "bg-white dark:bg-slate-800 border-orange-400 ring-2 ring-orange-400/20 shadow-lg"
                  : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-sm"
              }`}>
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
        <div className="px-4">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 md:p-10 border border-slate-200 dark:border-slate-700 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              {/* Left: Benefit List */}
              <div>
                <h3 className="text-md md:text-lg font-bold text-slate-900 dark:text-white mb-3">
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
                      , peserta di {cityName} akan mendapatkan Modul Bahan
                      Belajar TPA S2/S3 eksklusif sebagai panduan belajar
                      mandiri.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="mt-10 text-center border-t border-slate-100 dark:border-slate-700 pt-8">
              <Link prefetch={false}
                href={`https://wa.me/6285887562039?text=Halo%20Admin,%20saya%20tertarik%20konsultasi%20program%20intensif%20Pascasarjana%20di%20${cityName}.`}
                target="_blank"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-300 bg-linear-to-r from-orange-500 to-orange-600 rounded-full shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:-translate-y-1">
                Konsultasi Program Sekarang
                <ArrowRightIcon className="w-5 h-5 ml-2" />
              </Link>
              <p className="mt-3 text-sm text-slate-500">
                Konsultasi gratis untuk penyesuaian jadwal & materi
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
