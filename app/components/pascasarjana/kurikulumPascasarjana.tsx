import {
  ArrowLongRightIcon,
  ChatBubbleLeftEllipsisIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";

interface Props {
  city?: string;
}

export default function KurikulumPascasarjana({ city }: Props) {
  // Fallback nama kota
  const cityName = city || "Indonesia";

  // ---------------------------------------------------------
  // 1. STRATEGI ANTI-DUPLIKAT (5 VARIASI HEADER)
  // ---------------------------------------------------------
  const headerVariations = [
    {
      titleStart: "Kurikulum yang Dirancang untuk",
      titleHighlight: "Otak Dewasa & Jadwal Padat",
      desc1: `Kami paham, kuliah pascasarjana bukan soal hafalan mati. Ini tentang logika, manajemen waktu, dan bagaimana tetap waras menjelang ujian masuk S2/S3.`,
      desc2: `Karena itu, Kurikulum Les Privat Pascasarjana LPS Education di ${cityName} disusun ringkas, tajam, dan langsung menusuk ke inti persoalan.`,
    },
    {
      titleStart: "Strategi Belajar",
      titleHighlight: "Efektif & Efisien",
      desc1: `Bagi profesional di ${cityName}, waktu adalah aset paling berharga. Anda tidak butuh teori bertele-tele, Anda butuh strategi taktis.`,
      desc2: `Kurikulum kami memotong semua materi yang tidak relevan, fokus 100% pada apa yang akan keluar di ujian TPA & TOEFL.`,
    },
    {
      titleStart: "Metode Pembelajaran",
      titleHighlight: "Tingkat Lanjut",
      desc1: `Persiapan S2 & S3 membutuhkan pendekatan berbeda. Lupakan cara belajar menghafal ala SMA. Di sini, kita bicara analisis dan nalar kritis.`,
      desc2: `Program khusus area ${cityName} ini dirancang untuk memaksimalkan potensi akademik Anda dalam waktu singkat.`,
    },
    {
      titleStart: "Silabus Bimbingan",
      titleHighlight: "Tesis & Disertasi",
      desc1: `Menulis karya ilmiah butuh struktur berpikir yang kuat. Kami membantu Anda merapikan ide, bukan sekadar mengoreksi typo.`,
      desc2: `Dapatkan pendampingan metodologi penelitian yang solid dari mentor S3 kami untuk mahasiswa ${cityName}.`,
    },
    {
      titleStart: "Peta Jalan Menuju",
      titleHighlight: "Gelar Master & Doktor",
      desc1: `Perjalanan akademik level tinggi dimulai dari persiapan yang matang. Kami siapkan roadmap belajar yang terukur untuk Anda.`,
      desc2: `Layanan les privat pascasarjana di ${cityName} dengan kurikulum adaptif sesuai target kampus tujuan.`,
    },
  ];

  // Logic pemilihan variasi
  const seed = city ? city.length : 0;
  const index = seed % headerVariations.length;
  const content = headerVariations[index];

  // ---------------------------------------------------------
  // 2. CURRICULUM MODULES
  // ---------------------------------------------------------
  const modules = [
    {
      step: "01",
      title: "Pondasi: Tanpa Basa-Basi",
      academicDesc:
        "Review fundamental TPA Kuantitatif, Verbal, dan Penalaran Logis. Fokus pada penyegaran konsep dasar yang sering terabaikan.",
      wittyNote:
        "Karena jujur saja, kita sering lupa cara berhitung cepat tanpa bantuan Excel atau kalkulator, kan?",
    },
    {
      step: "02",
      title: "Naik Level: Logika vs Jebakan",
      academicDesc:
        "Bedah soal tipe HOTS (Higher Order Thinking Skills), analisis argumen, dan strategi eliminasi jawaban yang efisien.",
      wittyNote:
        "Di tahap ini, materi mulai terasa 'pascasarjana'. Kami ajarkan cara berpikir taktis, bukan sekadar menghafal rumus.",
    },
    {
      step: "03",
      title: "Simulasi & Mental Game",
      academicDesc:
        "Simulasi ujian masuk S2/S3 (SIMAK UI/Ujian Mandiri) dengan limitasi waktu nyata (Time Management Strategy).",
      wittyNote: `Karena pintar saja tidak cukup kalau Anda panik di menit ke-10. Kami melatih ketenangan di bawah tekanan ujian.`,
    },
    {
      step: "04",
      title: "Final Review: Polishing",
      academicDesc:
        "Evaluasi kelemahan personal dan pemantapan materi spesifik sesuai target program studi/kampus tujuan.",
      wittyNote:
        "Ibarat tesis, persiapan ujian juga butuh revisi. Bedanya, revisi di sini tidak sesakit revisi dari dosen pembimbing.",
    },
  ];

  return (
    <section
      className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300"
      id="kurikulum-pascasarjana">
      <div className="container-all mx-auto">
        {/* --- 1. HEADER SECTION (THE HOOK) --- */}
        <div className="text-center mb-20">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6">
            {content.titleStart} <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-600 to-amber-500">
              {content.titleHighlight}
            </span>
          </h2>

          <div className="text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto space-y-4">
            <p className="text-slate-800 dark:text-slate-300">
              {content.desc1}
            </p>
            <p className="text-slate-800 dark:text-slate-300">
              {content.desc2}
            </p>
          </div>
        </div>

        {/* --- 2. CURRICULUM LIST (EDITORIAL STYLE) --- */}
        <div className="space-y-12 relative">
          {/* Vertical Line Decoration */}
          <div className="absolute left-4 top-4 bottom-4 w-px bg-slate-200 dark:bg-slate-800 hidden md:block"></div>

          {modules.map((mod, idx) => (
            <div key={idx} className="relative pl-0 md:pl-16 group">
              {/* Number Badge */}
              <div className="hidden md:flex absolute left-0 top-0 w-9 h-9 rounded-full bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-500 items-center justify-center text-sm font-bold group-hover:border-orange-500 group-hover:text-orange-500 transition-colors duration-300 z-10">
                {mod.step}
              </div>

              {/* Mobile Number */}
              <span className="md:hidden block text-xs font-bold text-orange-600 dark:text-orange-500 tracking-widest mb-2">
                MODUL {mod.step}
              </span>

              {/* Content Block */}
              <div className="border-l-4 border-slate-200 dark:border-slate-800 pl-6 md:pl-0 md:border-none">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-orange-600 dark:group-hover:text-orange-500 transition-colors">
                  {mod.title}
                </h3>

                <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                  {mod.academicDesc}
                </p>

                {/* The "Relatable" Note */}
                <div className="inline-flex items-start gap-3 bg-orange-50 dark:bg-orange-900/10 p-4 rounded-xl border border-orange-100 dark:border-orange-900/30">
                  <ChatBubbleLeftEllipsisIcon className="w-5 h-5 text-orange-500 mt-0.5 shrink-0" />
                  <p className="text-sm text-slate-600 dark:text-slate-400 italic">
                    &quot;{mod.wittyNote}&quot;
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* --- 3. TRUST & CLOSING (NO GIMMICKS) --- */}
        <div className="mt-24 pt-10 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            {/* Trust Points */}
            <div className="space-y-2">
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Mengapa kurikulum ini relevan?
              </h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-slate-600 dark:text-slate-400 text-sm">
                  <CheckCircleIcon className="w-5 h-5 text-green-500" />
                  Disusun oleh Alumni S2 UI/ITB/UGM yang paham
                  &quot;penderitaan&quot; tes.
                </li>
                <li className="flex items-center gap-2 text-slate-600 dark:text-slate-400 text-sm">
                  <CheckCircleIcon className="w-5 h-5 text-green-500" />
                  Fleksibel untuk profesional (malam/weekend).
                </li>
              </ul>
            </div>

            {/* Soft CTA */}
            <div className="shrink-0 w-full md:w-auto">
              <p className="text-sm text-slate-500 dark:text-slate-500 mb-4 text-center md:text-right">
                Masih ragu apakah cocok dengan target kampus Anda?
              </p>
              <Link prefetch={false}
                href={`https://wa.me/6285887562039?text=Halo%20Admin,%20saya%20tertarik%20konsultasi%20kurikulum%20Pascasarjana%20di%20${cityName}.`}
                target="_blank"
                className="group flex items-center justify-center gap-2 w-full md:w-auto px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold transition-all hover:shadow-lg hover:-translate-y-1">
                Konsultasi Kurikulum
                <ArrowLongRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
