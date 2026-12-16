import {
  BeakerIcon,
  BookOpenIcon,
  CalculatorIcon,
  ChartBarIcon,
  CheckBadgeIcon,
  CodeBracketIcon,
  CurrencyDollarIcon,
  PresentationChartLineIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";

interface Props {
  city?: string;
}

// --- DATA MATA KULIAH (Static) ---
const courses = [
  // Sains & Teknik Dasar
  { name: "Kalkulus", icon: CalculatorIcon },
  { name: "Fisika Dasar", icon: BeakerIcon },
  { name: "Kimia Dasar", icon: BeakerIcon },
  { name: "Biologi Dasar", icon: BeakerIcon },
  { name: "Matematika Teknik", icon: CalculatorIcon },
  { name: "Aljabar Linier", icon: CalculatorIcon },
  { name: "Matematika Diskrit", icon: CalculatorIcon },
  { name: "Mekanika Bahan", icon: BeakerIcon },

  // Ekonomi, Bisnis & Akuntansi
  { name: "Pengantar Akuntansi", icon: CurrencyDollarIcon },
  { name: "Akuntansi Keuangan", icon: CurrencyDollarIcon },
  { name: "Manajemen Keuangan", icon: PresentationChartLineIcon },
  { name: "Ekonomi Makro & Mikro", icon: ChartBarIcon },
  { name: "Statistik Bisnis", icon: ChartBarIcon },
  { name: "Ekonometrika", icon: ChartBarIcon },
  { name: "Analisis Laporan Keuangan", icon: PresentationChartLineIcon },
  { name: "Perpajakan & Audit", icon: CheckBadgeIcon },

  // Teknologi & Kedokteran
  { name: "Algoritma & Pemrograman", icon: CodeBracketIcon },
  { name: "Coding (Python/Java/C++)", icon: CodeBracketIcon },
  { name: "Ilmu Biomedik Dasar", icon: UserGroupIcon },
  { name: "Anatomi & Histologi", icon: UserGroupIcon },
];

export default function LayananLPSMahasiswa({ city }: Props) {
  // Fallback
  const cityName = city || "Indonesia";

  // ---------------------------------------------------------
  // 1. STRATEGI ANTI-DUPLIKAT (5 VARIASI HEADER)
  // ---------------------------------------------------------
  const headerVariations = [
    {
      badge: "Layanan Akademik Mahasiswa",
      titleStart: "Pendampingan Mata Kuliah",
      titleHighlight: "Sesuai Kebutuhan Studi",
      desc: `Kami memahami tantangan akademik di perguruan tinggi area ${cityName}. Dapatkan bimbingan personal untuk mata kuliah sulit, persiapan UTS/UAS, hingga perbaikan IPK bersama tutor ahli.`,
    },
    {
      badge: "University Tutoring Service",
      titleStart: "Les Privat Mata Kuliah",
      titleHighlight: `Area ${cityName}`,
      desc: `Solusi bagi mahasiswa ${cityName} yang kesulitan memahami materi dosen. Belajar lebih efektif dengan metode one-on-one bersama praktisi akademik terbaik.`,
    },
    {
      badge: "Academic Assistance",
      titleStart: "Bimbingan Belajar",
      titleHighlight: "Tingkat Universitas",
      desc: `Tingkatkan nilai transkrip Anda. Program ini dirancang khusus untuk membantu mahasiswa di ${cityName} menguasai mata kuliah prasyarat dan lanjutan.`,
    },
    {
      badge: "Student Support Center",
      titleStart: "Mentor Akademik",
      titleHighlight: "Profesional",
      desc: `Hadapi semester ini dengan percaya diri. Tutor kami di ${cityName} siap membantu Anda membedah materi kuliah dari Kalkulus hingga Akuntansi.`,
    },
    {
      badge: "College Success Program",
      titleStart: "Privat Intensif",
      titleHighlight: "Mahasiswa",
      desc: `Investasi terbaik untuk masa depan karir Anda. Raih IPK tinggi dengan dukungan belajar eksklusif yang tersedia bagi mahasiswa domisili ${cityName}.`,
    },
  ];

  // Logic pemilihan variasi
  const seed = city ? city.length : 0;
  const index = seed % headerVariations.length;
  const content = headerVariations[index];

  return (
    <section
      className="relative py-20 bg-white dark:bg-slate-950 transition-colors duration-300 overflow-hidden font-poppins"
      id="mata-kuliah">
      {/* --- BACKGROUND DECORATION (Subtle Orange Glow) --- */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
        <div className="absolute top-20 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-orange-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* --- 1. HEADER SECTION --- */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          {/* Badge */}
          <span className="inline-block py-1.5 px-4 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 text-xs font-bold tracking-widest uppercase mb-5 shadow-sm border border-orange-200 dark:border-orange-800/50">
            {content.badge}
          </span>

          {/* Main Title */}
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight tracking-tight">
            {content.titleStart} <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-600 to-orange-400">
              {content.titleHighlight}
            </span>
          </h2>

          {/* Description */}
          <p className="text-md md:text-[0.95rem] text-slate-600 dark:text-slate-400 leading-relaxed">
            {content.desc}
          </p>
        </div>

        {/* --- 2. GRID MATA KULIAH --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {courses.map((course, index) => (
            <div
              key={index}
              className="group relative flex items-center p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-lg hover:shadow-orange-500/10 hover:border-orange-400 dark:hover:border-orange-500 transition-all duration-300 cursor-default">
              {/* Icon Container */}
              <div className="shrink-0 mr-4">
                <div className="w-10 h-10 rounded-lg bg-orange-50 dark:bg-slate-700 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                  <course.icon className="w-5 h-5" strokeWidth={2} />
                </div>
              </div>

              {/* Text */}
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                {course.name}
              </span>
            </div>
          ))}
          <div className="group flex items-center p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-transparent hover:bg-slate-50 dark:hover:bg-slate-900 transition-all duration-300">
            <div className="shrink-0 mr-4">
              <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400">
                <BookOpenIcon className="w-5 h-5" />
              </div>
            </div>
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400 italic">
              ...dan mata kuliah spesifik lainnya
            </span>
          </div>
        </div>

        {/* --- 3. CLOSING / CTA SECTION --- */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 md:p-10 border border-orange-100 dark:border-slate-700 shadow-lg text-center relative overflow-hidden">
          {/* Decorative Pattern */}
          <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-orange-400 via-orange-500 to-orange-600"></div>

          <div className="relative z-10">
            <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-3">
              Mata Kuliah Anda Tidak Ada di Daftar?
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
              Jangan khawatir. Jaringan pengajar kami di {cityName} mencakup
              berbagai disiplin ilmu. Segera konsultasikan silabus atau materi
              spesifik yang Anda butuhkan.
            </p>

            <Link prefetch={false}
              href={`https://wa.me/6285887562039?text=Halo%20Admin,%20saya%20mahasiswa%20dari%20${cityName}%20ingin%20request%20mata%20kuliah%20khusus.`}
              target="_blank"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-300 bg-linear-to-r from-orange-500 to-orange-600 rounded-full shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:to-orange-500 transform hover:-translate-y-0.5">
              Konsultasi Mata Kuliah
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
