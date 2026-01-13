import {
  AcademicCapIcon,
  BeakerIcon,
  ClipboardDocumentCheckIcon,
  CpuChipIcon,
  LanguageIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import React from "react";

interface Props {
  city?: string;
}

interface CategoryGroup {
  name: string;
  icon: React.ElementType;
  items: string[];
}

const subjectCategories: CategoryGroup[] = [
  {
    name: "UTBK SNBT & Potensi Skolastik",
    icon: SparklesIcon,
    items: [
      "Penalaran Umum",
      "Pengetahuan Kuantitatif",
      "PPU (Pengetahuan Umum)",
      "PBM (Bacaan & Menulis)",
      "Literasi Bahasa Indonesia",
      "Literasi Bahasa Inggris",
      "Penalaran Matematika",
      "Tes Potensi Skolastik (TPS)",
    ],
  },
  {
    name: "Sains & Teknologi (Saintek)",
    icon: BeakerIcon,
    items: [
      "Matematika IPA",
      "Fisika",
      "Kimia",
      "Biologi",
      "Kalkulus",
      "Statistika",
      "Aljabar Linear",
    ],
  },
  {
    name: "Sosial & Humaniora (Soshum)",
    icon: AcademicCapIcon,
    items: [
      "Ekonomi",
      "Sosiologi",
      "Sejarah",
      "Geografi",
      "Akuntansi",
      "Ekonomi Makro",
      "Ekonomi Mikro",
    ],
  },
  {
    name: "Bahasa & Internasional",
    icon: LanguageIcon,
    items: [
      "Bahasa Inggris",
      "Bahasa Indonesia",
      "TOEFL / IELTS",
      "AcEPT",
      "Quantitative Reasoning",
      "Logical Reasoning",
    ],
  },
  {
    name: "Assessment & Psikotes",
    icon: ClipboardDocumentCheckIcon,
    items: [
      "Tes Potensi Akademik (TPA)",
      "Tes Kemampuan Akademik (TKA)",
      "Psikotest",
      "GMST",
      "MMPI",
      "SJT",
    ],
  },
  {
    name: "Skill & Dasar",
    icon: CpuChipIcon,
    items: [
      "Coding / Programming",
      "Matematika Dasar",
      "Calistung",
      "Tematik SD",
    ],
  },
];

export default function MataPelajaranLPS({ city }: Props) {
  // ---------------------------------------------------------
  // LOGIC VARIASI JUDUL (SEO STRATEGY)
  // ---------------------------------------------------------

  // Fallback jika city undefined
  const cityName = city || "Indonesia";

  // Kita buat objek variasi agar struktur H2 (Atas & Bawah/Highlight) tetap terjaga desainnya
  const headerVariations = [
    {
      top: "Cakupan Mata Pelajaran &",
      highlight: `Program Akademik di ${cityName}`,
      desc: `Solusi belajar komprehensif dari tingkat dasar hingga persiapan UTBK. Kami siap mendukung ambisi akademik siswa di ${cityName}.`,
    },
    {
      top: "Pilihan Materi Les Privat",
      highlight: `Terlengkap di Kota ${cityName}`,
      desc: `Dapatkan akses ke kurikulum terbaik yang mencakup seluruh mapel sekolah dan tes masuk PTN khusus bagi pelajar ${cityName}.`,
    },
    {
      top: "Kurikulum Bimbingan Belajar",
      highlight: `LPS Education Area ${cityName}`,
      desc: `Kami menyusun silabus pembelajaran yang adaptif sesuai kebutuhan sekolah dan target universitas impian siswa ${cityName}.`,
    },
    {
      top: "Siap Hadapi Ujian Sekolah",
      highlight: `Bersama Tutor ${cityName}`,
      desc: `Dari Matematika hingga Bahasa Asing, temukan mentor yang tepat di ${cityName} untuk meningkatkan nilai rapor dan prestasi Anda.`,
    },
    {
      top: "Program Studi & Mapel",
      highlight: `Unggulan di ${cityName}`,
      desc: `Fokus pada penguasaan konsep fundamental. Lihat daftar mata pelajaran yang kami tawarkan untuk area layanan ${cityName} dan sekitarnya.`,
    },
  ];

  // Pilih index berdasarkan panjang karakter kota (Konsisten per kota)
  // Jika city kosong, default ke index 0
  const seed = city ? city.length : 0;
  const index = seed % headerVariations.length;
  const content = headerVariations[index];

  return (
    <section
      className="relative py-24 overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-300 font-poppins"
      id="pelajaran-utbk">
      {/* --- 0. FUTURISTIC BACKGROUND DECORATION --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>
        {/* Ambient Glows */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* --- 1. HEADER SECTION --- */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-xs font-bold tracking-widest uppercase mb-4 shadow-sm">
            Curriculum Overview
          </span>

          {/* Dynamic H2 */}
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight leading-tight">
            {content.top} <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-500 to-amber-500">
              {content.highlight}
            </span>
          </h2>

          {/* Dynamic Description */}
          <p className="text-md md:text-base text-slate-800 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            {content.desc}
          </p>
        </div>

        {/* --- 2. CONTENT CONTAINER (Glassmorphism) --- */}
        <div className="bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-white/50 dark:border-slate-700/50 shadow-2xl p-6 md:p-10 lg:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {subjectCategories.map((category, idx) => (
              <div key={idx} className="flex flex-col space-y-4">
                {/* Category Title */}
                <div className="flex items-center space-x-2 pb-2 border-b border-slate-200 dark:border-slate-700/50">
                  <category.icon className="w-5 h-5 text-orange-500 dark:text-orange-400" />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-400">
                    {category.name}
                  </h3>
                </div>

                {/* Items Grid */}
                <div className="flex flex-wrap gap-2">
                  {category.items.map((subject, subIdx) => (
                    <div
                      key={subIdx}
                      className="group relative px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 hover:border-orange-400 dark:hover:border-orange-500 hover:shadow-[0_0_15px_rgba(249,115,22,0.15)] transition-all duration-300 cursor-default">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                        {subject}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* --- 6. BRAND MESSAGE / FOOTER --- */}
          <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-700/50 text-center">
            <p className="text-slate-500 dark:text-slate-400 italic">
              &quot;Dan mata pelajaran lainnya dapat disesuaikan dengan
              kebutuhan spesifik &amp; kurikulum siswa di {cityName}.&quot;
            </p>
            <div className="mt-4 flex justify-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600"></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
