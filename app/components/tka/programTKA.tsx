import React from "react";
import {
  CheckCircleIcon,
  MapPinIcon,
  VideoCameraIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/outline";
import { CheckIcon } from "@heroicons/react/20/solid";

export default function ProgramTKA() {
  // Data: Mata Pelajaran Pilihan
  const electiveSubjects = [
    "Matematika Lanjutan",
    "Fisika",
    "Kimia",
    "Biologi",
    "Ekonomi",
    "Sosiologi",
    "Geografi",
    "Sejarah",
    "Antropologi",
    "Bahasa Inggris Lanjutan",
    "Bahasa Indonesia Lanjutan",
    "PPKn/Pendidikan Pancasila",
    "Bahasa Arab",
    "Bahasa Jerman",
    "Bahasa Prancis",
    "Bahasa Jepang",
    "Bahasa Korea",
    "Bahasa Mandarin",
  ];

  // Data: Value Proposition
  const keyFeatures = [
    "Fokus pada penalaran & strategi soal HOTS",
    "Sistem privat 1 siswa 1 tutor (Personalized)",
    "Tutor berpengalaman & terkurasi ketat",
    "Jadwal fleksibel sesuai kebutuhan siswa",
  ];

  return (
    <section className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 font-poppins">
      <div className="container-all mx-auto">
        {/* --- 1. HEADER SECTION --- */}
        <div className="max-w-4xl mb-16">
          <span className="block text-orange-600 dark:text-orange-500 font-bold text-sm tracking-widest uppercase mb-3">
            Program Les Privat TKA
          </span>
          <h2 className="text-xl md:text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6">
            Solusi Sukses Menghadapi <br />
            <span className="text-slate-900 dark:text-white">
              Tes Kemampuan Akademik (TKA)
            </span>
          </h2>

          <div className="space-y-4 text-sm md:text-md lg:text-base text-slate-700 dark:text-slate-400 leading-relaxed">
            <p>
              LPS Education memahami kegelisahan siswa dan orang tua dalam
              menghadapi format ujian TKA. Oleh karena itu, kami menghadirkan
              program khusus yang dirancang untuk membantu siswa SD, SMP, dan
              SMA/SMK mempersiapkan diri secara matang dan strategis.
            </p>
            <p>
              Bukan sekadar mengejar materi, kami melatih keterampilan berpikir
              kritis, manajemen waktu, dan strategi pengerjaan soal untuk
              membangun kepercayaan diri siswa saat ujian.
            </p>
          </div>

          {/* Value List */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4">
            {keyFeatures.map((feat, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <CheckCircleIcon className="w-6 h-6 text-orange-500 shrink-0" />
                <span className="text-slate-700 dark:text-slate-300 font-medium text-sm md:text-md lg:text-base">
                  {feat}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* --- 2. LEARNING MODES (Offline & Online) --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {/* Card Offline */}
          <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800">
            <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center text-orange-600 shadow-sm mb-6">
              <MapPinIcon className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
              1. Les Privat ke Rumah (Offline)
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed text-sm md:text-md lg:text-base">
              Sistem belajar tatap muka di mana guru privat datang ke rumah
              siswa. Efektif untuk interaksi langsung dan pemantauan intensif.
            </p>
            <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
              <p className="text-xs font-bold text-slate-500 dark:text-slate-500 uppercase tracking-wide mb-2">
                Area Jangkauan:
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                Jabodetabek (Jakarta, Bogor, Depok, Tangerang, Bekasi), Bandung,
                Bali, Medan, Semarang, Yogyakarta, dan Surabaya.
              </p>
            </div>
          </div>

          {/* Card Online */}
          <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800">
            <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center text-blue-600 shadow-sm mb-6">
              <VideoCameraIcon className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
              2. Les Privat Online (Interaktif)
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed text-sm md:text-md lg:text-base">
              Belajar tatap muka virtual via Zoom/Google Meet. Menggunakan papan
              tulis digital dan metode interaktif yang fleksibel dari mana saja.
            </p>
            <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
              <p className="text-xs font-bold text-slate-500 dark:text-slate-500 uppercase tracking-wide mb-2">
                Area Jangkauan:
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                Seluruh wilayah Indonesia (Sabang sampai Merauke) dan Siswa
                Sekolah Internasional di Luar Negeri.
              </p>
            </div>
          </div>
        </div>

        {/* --- 3. SUBJECTS SECTION --- */}
        <div>
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400">
              <AcademicCapIcon className="w-6 h-6" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
              Mata Pelajaran TKA
            </h3>
          </div>

          <div className="space-y-10">
            {/* Wajib */}
            <div>
              <h4 className="text-base font-semibold text-slate-900 dark:text-white mb-4 border-l-4 border-orange-500 pl-3">
                Mata Pelajaran Wajib (Jenjang SD - SMA)
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {["Matematika Dasar", "Bahasa Indonesia", "Bahasa Inggris"].map(
                  (sub, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 p-3 rounded-lg shadow-md hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                      <CheckIcon className="w-5 h-5 text-orange-500" />
                      <span className="text-slate-700 dark:text-slate-300">
                        {sub}
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Pilihan */}
            <div>
              <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 border-l-4 border-orange-500 pl-3">
                Mata Pelajaran Pilihan (SMA & Lanjutan)
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-y-2 gap-x-6">
                {electiveSubjects.map((subject, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-sm md:text-base">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0"></span>
                    <span className="text-slate-600 dark:text-slate-400">
                      {subject}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
