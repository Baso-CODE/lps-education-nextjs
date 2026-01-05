import {
  AcademicCapIcon,
  BeakerIcon,
  CalculatorIcon,
  ChartBarIcon,
  DocumentCheckIcon,
  LanguageIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";

export default function KurikulumSimakUI() {
  // Data Mata Ujian (Dikelompokkan agar rapi)
  const subjects = [
    {
      category: "Kemampuan Dasar (KD)",
      items: ["Matematika Dasar", "Bahasa Indonesia", "Bahasa Inggris"],
      icon: LanguageIcon,
    },
    {
      category: "Tes Potensi Akademik (TPA)",
      items: [
        "Kemampuan Verbal",
        "Kemampuan Kuantitatif",
        "Logika & Penalaran",
      ],
      icon: CalculatorIcon,
    },
    {
      category: "Kemampuan IPA (Saintek)",
      items: ["Matematika IPA", "Fisika", "Kimia", "Biologi"],
      icon: BeakerIcon,
    },
    {
      category: "Kemampuan IPS (Soshum)",
      items: ["Ekonomi", "Sejarah", "Geografi", "Sosiologi"],
      icon: UserGroupIcon,
    },
  ];

  // Data Pendekatan Pembelajaran
  const approaches = [
    {
      title: "Analisis Pola Soal SIMAK UI",
      desc: "Bedah tuntas karakteristik soal SIMAK UI tahun-tahun sebelumnya untuk memahami pola pengujian dan jebakan jawaban.",
    },
    {
      title: "Conceptual Understanding",
      desc: "Fokus pada penguasaan konsep fundamental, bukan sekadar hafalan rumus, agar siswa siap menghadapi variasi soal HOTS.",
    },
    {
      title: "Progressive Drilling",
      desc: "Latihan soal bertingkat, dimulai dari pemahaman dasar (basic) hingga soal level tinggi (high-level) setara ujian asli.",
    },
    {
      title: "Evaluasi Berkala (Mock Test)",
      desc: "Simulasi ujian rutin dengan sistem penilaian mirip SIMAK UI (sistem minus/poin) untuk melatih manajemen waktu dan mental.",
    },
  ];

  return (
    <section
      className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 font-poppins scroll-smooth"
      id="kurikulum-simak">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* --- 1. HEADER SECTION --- */}
        <div className="max-w-3xl mb-20">
          <span className="block text-orange-600 dark:text-orange-500 font-bold text-sm tracking-widest uppercase mb-3">
            Academic Syllabus
          </span>
          <h2 className="text-xl md:text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6">
            Kurikulum Program{" "}
            <span className="text-slate-900 dark:text-white underline decoration-orange-500 decoration-4 underline-offset-4">
              SIMAK UI
            </span>
          </h2>
          <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Kurikulum disusun secara sistematis berdasarkan kisi-kisi resmi
            SIMAK UI dan dikembangkan oleh tim pengajar alumni Universitas
            Indonesia untuk memaksimalkan peluang kelulusan Anda.
          </p>
        </div>

        {/* --- 2. MAIN CONTENT (Split Layout) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* KOLOM KIRI: STRUKTUR MATA UJIAN (List Style) */}
          <div className="lg:col-span-5">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-3">
              <span className="w-8 h-1 bg-orange-500 rounded-full"></span>
              Cakupan Materi Ujian
            </h3>

            <div className="space-y-8">
              {subjects.map((group, idx) => (
                <div
                  key={idx}
                  className="relative pl-6 border-l-2 border-slate-200 dark:border-slate-800">
                  <div className="absolute -left-2.25 top-0 w-4 h-4 rounded-full bg-slate-50 dark:bg-slate-900 border-2 border-orange-500"></div>

                  <div className="flex items-center gap-2 mb-3">
                    <group.icon className="w-5 h-5 text-slate-400" />
                    <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200">
                      {group.category}
                    </h4>
                  </div>

                  <ul className="grid grid-cols-1 gap-y-2">
                    {group.items.map((item, i) => (
                      <li
                        key={i}
                        className="text-slate-600 dark:text-slate-400 text-sm md:text-base flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* KOLOM KANAN: PENDEKATAN PEMBELAJARAN (Editorial Style) */}
          <div className="lg:col-span-7">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-3">
              <span className="w-8 h-1 bg-orange-500 rounded-full"></span>
              Pendekatan Pembelajaran
            </h3>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {approaches.map((item, idx) => (
                <div key={idx} className="py-6 first:pt-0 last:pb-0 group">
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-orange-600 dark:group-hover:text-orange-500 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-md">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Note Tambahan */}
            <div className="mt-10 p-6 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-lg">
              <p className="text-sm text-slate-500 dark:text-slate-400 italic">
                *Program belajar bersifat <strong>Personalized (Privat)</strong>
                . Kurikulum akan disesuaikan dengan jurusan tujuan
                (Saintek/Soshum) dan kecepatan belajar siswa.
              </p>
            </div>
          </div>
        </div>

        {/* --- 3. ACADEMIC HIGHLIGHT BAR (Footer Section) --- */}
        <div className="mt-20 pt-10 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-600 dark:text-orange-400 shrink-0">
              <AcademicCapIcon className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-slate-900 dark:text-white text-sm uppercase tracking-wide">
                Tim Penyusun
              </h5>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Disusun langsung oleh Alumni Universitas Indonesia (UI) &
                Praktisi Pendidikan.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-600 dark:text-orange-400 shrink-0">
              <DocumentCheckIcon className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-slate-900 dark:text-white text-sm uppercase tracking-wide">
                Standar Materi
              </h5>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Mengacu pada kisi-kisi resmi SIMAK UI dan update soal tahun
                terbaru.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-600 dark:text-orange-400 shrink-0">
              <ChartBarIcon className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-slate-900 dark:text-white text-sm uppercase tracking-wide">
                Target Output
              </h5>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Penguasaan konsep mendalam & strategi taktis pengerjaan soal.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
