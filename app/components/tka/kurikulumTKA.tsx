import {
  BookOpenIcon,
  CalculatorIcon,
  CheckBadgeIcon,
  ClockIcon,
  LightBulbIcon,
  PuzzlePieceIcon,
} from "@heroicons/react/24/outline";

interface Props {
  city?: string;
}

export default function KurikulumTKA({ city }: Props) {
  // Fallback nama kota
  const cityName = city || "Indonesia";

  // ---------------------------------------------------------
  // 1. STRATEGI ANTI-DUPLIKAT (5 VARIASI HEADER)
  // ---------------------------------------------------------
  const headerVariations = [
    {
      badge: "Kurikulum Akademik 2025",
      titleStart: "TKA 2025: Bukan Sekadar Tes,",
      titleHighlight: "Tapi Peta Kemampuan Akademikmu.",
      desc: `Tes Kemampuan Akademik (TKA) dirancang untuk mengukur cara berpikir, bukan seberapa banyak kamu menghafal. Kurikulum kami di ${cityName} membantu siswa memahami pola soal dan strategi menjawab sistematis.`,
    },
    {
      badge: "Silabus Pembelajaran",
      titleStart: "Kuasai Logika & Analisis",
      titleHighlight: `Untuk Siswa ${cityName}`,
      desc: `Kami menyusun materi yang fokus pada fundamental berpikir. Bagi pelajar di ${cityName}, ini adalah kunci untuk menaklukkan soal-soal HOTS tanpa terjebak rumus cepat yang membingungkan.`,
    },
    {
      badge: "Academic Framework",
      titleStart: "Strategi Taktis",
      titleHighlight: "Menghadapi TKA",
      desc: `Lupakan cara belajar konvensional. Di ${cityName}, kami mengajarkan bagaimana membedah struktur soal TKA agar Anda bisa menjawab dengan presisi tinggi dalam waktu singkat.`,
    },
    {
      badge: "Core Competency",
      titleStart: "Fondasi Akademik",
      titleHighlight: "Masa Depan",
      desc: `Kurikulum ini tidak hanya untuk lulus ujian, tapi membangun pola pikir kritis yang berguna di bangku kuliah. Program terbaik untuk persiapan akademik siswa ${cityName}.`,
    },
    {
      badge: "Intensive Syllabus",
      titleStart: "Metode Belajar",
      titleHighlight: "Terstruktur & Terukur",
      desc: `Setiap modul dirancang untuk menutup celah pemahaman siswa. Dapatkan akses ke materi TKA paling update yang disesuaikan dengan standar kompetisi di ${cityName}.`,
    },
  ];

  // Logic pemilihan variasi (Konsisten berdasarkan panjang string kota)
  const seed = city ? city.length : 0;
  const index = seed % headerVariations.length;
  const content = headerVariations[index];

  // ---------------------------------------------------------
  // 2. DYNAMIC CURRICULUM DATA (INJECT CITY NAME)
  // ---------------------------------------------------------
  const curriculumData = [
    {
      title: "Literasi Bahasa & Verbal",
      description: `Melatih pemahaman teks kompleks, penalaran makna tersirat, dan kemampuan menyimpulkan informasi secara kritis bagi siswa ${cityName}.`,
      icon: BookOpenIcon,
    },
    {
      title: "Penalaran Matematika",
      description:
        "Fokus pada logika numerik, identifikasi pola, dan penyelesaian masalah berbasis konsep dasar. Kami mengajarkan 'mengapa' rumusnya bekerja, bukan sekadar menghafalnya.",
      icon: CalculatorIcon,
    },
    {
      title: "Penalaran Umum & Logika",
      description:
        "Menguji kemampuan berpikir analitis, menarik kesimpulan silogisme, hubungan sebab-akibat, serta menguji konsistensi logika dalam argumen.",
      icon: LightBulbIcon,
    },
    {
      title: "Pemecahan Masalah Kontekstual",
      description: `Latihan soal berbasis situasi nyata (real-world problems) untuk mengukur cara berpikir siswa ${cityName} yang sistematis, adaptif, dan solutif.`,
      icon: PuzzlePieceIcon,
    },
    {
      title: "Strategi Taktis & Manajemen Waktu",
      description:
        "Teknik membaca soal cepat (skimming/scanning), menentukan prioritas pengerjaan, dan trik menghindari jebakan soal untuk efisiensi skor maksimal.",
      icon: ClockIcon,
    },
  ];

  return (
    <section
      className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 font-poppins"
      id="kurikulum-tka">
      <div className="container-all mx-auto ">
        {/* --- 1. SECTION HEADER --- */}
        <div className="mb-20 max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-12 bg-orange-500"></span>
            <span className="text-orange-600 dark:text-orange-500 text-xs font-bold tracking-[0.2em] uppercase">
              {content.badge}
            </span>
          </div>

          <h2 className="text-xl md:text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6">
            {content.titleStart} <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-600 to-amber-500">
              {content.titleHighlight}
            </span>
          </h2>

          <p className="text-sm md:text-md lg:text-base text-slate-600 dark:text-slate-400 leading-relaxed border-l-4 border-slate-200 dark:border-slate-800 pl-4">
            {content.desc}
          </p>
        </div>

        {/* --- 2. CURRICULUM CONTENT (Timeline List Layout) --- */}
        <div className="relative space-y-8">
          {/* Vertical Connecting Line (Desktop Only) */}
          <div className="hidden md:block absolute left-6.75 top-6 bottom-6 w-px bg-slate-200 dark:bg-slate-800 -z-10"></div>

          {curriculumData.map((item, index) => (
            <div
              key={index}
              className="group relative flex flex-col md:flex-row items-start gap-6 md:gap-10">
              {/* Icon Marker */}
              <div className="shrink-0 relative">
                <div className="w-14 h-14 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center group-hover:border-orange-500 group-hover:scale-110 transition-all duration-300 shadow-sm z-10">
                  <item.icon className="w-6 h-6 text-slate-400 group-hover:text-orange-600 transition-colors duration-300" />
                </div>
              </div>

              {/* Content Box (Non-Card Style) */}
              <div className="flex-1 pb-8 border-b border-slate-100 dark:border-slate-800 md:border-none md:pb-0">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    Modul 0{index + 1}
                  </span>
                </div>

                <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-orange-600 dark:group-hover:text-orange-500 transition-colors duration-300">
                  {item.title}
                </h3>

                <p className="text-sm md:text-md text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* --- 3. MICRO HOOK / INSIGHT --- */}
        <div className="mt-16 mb-12 py-8 px-6 md:px-10 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
          <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center shrink-0 text-orange-600 dark:text-orange-400">
            <CheckBadgeIcon className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm md:text-base font-medium text-slate-800 dark:text-slate-200 italic">
              &quot;Nilai TKA bukan tentang siapa yang paling cepat, tapi siapa
              yang paling tepat. Kami melatih presisi berpikir siswa di{" "}
              {cityName}, bukan spekulasi.&quot;
            </p>
          </div>
        </div>

        {/* --- 4. SOFT CTA (Closing) --- */}
        <div className="text-center pt-8 border-t border-slate-200 dark:border-slate-800">
          <p className="text-slate-600 text-sm md:text-md dark:text-slate-400 mb-2">
            Dengan kurikulum yang tepat, TKA bukan lagi sesuatu yang menakutkan
            bagi pelajar {cityName}—melainkan bisa dipahami dan dikuasai.
          </p>
        </div>
      </div>
    </section>
  );
}
