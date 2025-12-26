import React from "react";
import {
  ChatBubbleBottomCenterTextIcon,
  CalculatorIcon,
  LightBulbIcon,
  PuzzlePieceIcon,
  BookOpenIcon,
  ChartBarIcon,
  InformationCircleIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";

// --- DATA TYPES ---
interface TestItem {
  title: string;
  desc: string;
  icon: React.ElementType;
}

interface FactItem {
  text: string;
}

// --- DATA CONTENT ---
const testTypes: TestItem[] = [
  {
    title: "Kemampuan Verbal",
    desc:
      "Mengukur kemampuan bahasa, sinonim, antonim, analogi, dan pemahaman wacana kompleks.",
    icon: ChatBubbleBottomCenterTextIcon,
  },
  {
    title: "Kemampuan Numerik",
    desc:
      "Menguji logika berhitung, deret angka, aritmatika, dan pemecahan masalah kuantitatif.",
    icon: CalculatorIcon,
  },
  {
    title: "Kemampuan Logika",
    desc:
      "Menilai kemampuan penalaran logis, silogisme, dan analisis argumen secara kritis.",
    icon: LightBulbIcon,
  },
  {
    title: "Kemampuan Spasial",
    desc:
      "Mengukur daya imajinasi ruang, rotasi bentuk, dan pola gambar abstrak.",
    icon: PuzzlePieceIcon,
  },
  {
    title: "Matematika Dasar & IPA",
    desc:
      "Soal matematika level lanjut serta mata pelajaran sains (Fisika, Kimia, Biologi) untuk Saintek.",
    icon: ChartBarIcon,
  },
  {
    title: "Literasi & Ekonomi/Sosial",
    desc:
      "Pemahaman bacaan mendalam serta mata pelajaran Soshum (Sejarah, Geografi, Ekonomi, Sosiologi).",
    icon: BookOpenIcon,
  },
];

const facts: FactItem[] = [
  {
    text:
      "SIMAK UI adalah jalur mandiri resmi Universitas Indonesia untuk jenjang Vokasi hingga S1.",
  },
  {
    text:
      "Materi ujian berbeda & lebih kompleks dibanding UTBK SNBT (terdapat mata pelajaran spesifik).",
  },
  {
    text:
      "Tingkat persaingan sangat tinggi dengan kuota penerimaan yang terbatas (sekitar 50%).",
  },
  {
    text:
      "Sistem penilaian seringkali menggunakan sistem 'Minus' (Benar +4, Salah -1) — *Cek aturan terbaru tahun berjalan.",
  },
  {
    text:
      "Skor SIMAK UI bersifat kompetitif dan menjadi penentu utama kelulusan (bukan nilai rapor).",
  },
  {
    text:
      "Membutuhkan strategi 'memilih soal' yang tepat, bukan sekadar mengerjakan semua soal.",
  },
];

export default function TesDanFaktaSIMAKUI() {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 font-poppins">
      <div className="container-all mx-auto ">
        {/* --- 1. SECTION HEADER --- */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight leading-tight">
            Tes SIMAK UI & Informasi Penting <br className="hidden md:block" />
            <span className="text-orange-500 dark:text-orange-400">
              Yang Perlu Kamu Ketahui
            </span>
          </h2>
          <p className="text-md md:text-[0.95rem] text-slate-600 dark:text-slate-400 leading-relaxed">
            Sebelum memulai persiapan, pahami dulu jenis ujian dan karakteristik
            seleksi SIMAK UI agar strategi belajar Anda lebih efektif.
          </p>
        </div>

        {/* --- 2. GRID JENIS TES (BAGIAN A) --- */}
        <div className="mb-20">
          <div className="flex items-center space-x-2 mb-6">
            <div className="h-8 w-1 bg-orange-500 rounded-full"></div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">
              Jenis & Komponen Ujian
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {testTypes.map((item, index) => (
              <div
                key={index}
                className="group p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-orange-300 dark:hover:border-orange-500/50 hover:shadow-md transition-all duration-300"
              >
                <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 flex items-center justify-center text-orange-500 mb-4 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* --- 3. INFO BOX: FAKTA PENTING (BAGIAN B) --- */}
        <div className="relative rounded-3xl overflow-hidden bg-slate-50 dark:bg-slate-900 border-l-4 border-orange-500 shadow-sm">
          <div className="p-8 md:p-10 lg:p-12">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
              <div className="mb-4 md:mb-0">
                <div className="flex items-center space-x-2 text-orange-600 dark:text-orange-400 font-bold uppercase tracking-wider text-xs mb-2">
                  <InformationCircleIcon className="w-5 h-5" />
                  <span>Wawasan Akademik</span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
                  Fakta Menarik & Karakteristik{" "}
                  <span className="text-orange-500">SIMAK UI</span>
                </h3>
              </div>

              {/* Optional Decoration Icon */}
              <div className="hidden md:block p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full text-orange-500">
                <ExclamationTriangleIcon className="w-8 h-8" />
              </div>
            </div>

            {/* List Fakta Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
              {facts.map((fact, idx) => (
                <div key={idx} className="flex items-start">
                  <CheckCircleIcon className="w-6 h-6 text-green-500 shrink-0 mr-3 mt-0.5" />
                  <p className="text-md md:text-[0.95rem] text-slate-700 dark:text-slate-300 leading-relaxed ">
                    {fact.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Closing Note */}
            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
              <p className="text-sm text-slate-500 dark:text-slate-400 italic">
                *Format ujian dan sistem penilaian dapat berubah sewaktu-waktu
                mengikuti kebijakan resmi Universitas Indonesia tahun berjalan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
