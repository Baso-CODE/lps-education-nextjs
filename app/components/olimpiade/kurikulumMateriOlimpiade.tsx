import {
  ArrowLongRightIcon,
  BeakerIcon,
  BoltIcon,
  CalculatorIcon,
  GlobeAsiaAustraliaIcon,
  SparklesIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";

// --- DATA STRUCTURE ---
const curriculumData = [
  {
    title: "Olimpiade Matematika",
    icon: CalculatorIcon,
    description:
      "Pendalaman Aljabar, Geometri, Kombinatorika, dan Teori Bilangan. Fokus pada pembentukan logika matematika yang kuat dan penyelesaian masalah non-rutin.",
  },
  {
    title: "Olimpiade Fisika",
    icon: BoltIcon,
    description:
      "Analisis fenomena alam melalui Mekanika, Listrik Magnet, Termodinamika, dan Fisika Modern. Menekankan pada pemodelan matematis dan intuisi fisika.",
  },
  {
    title: "Olimpiade Kimia",
    icon: BeakerIcon,
    description:
      "Penguasaan Kimia Fisik, Organik, Anorganik, dan Analitik. Termasuk pembahasan kinetika reaksi, stoikiometri lanjut, dan simulasi data eksperimen.",
  },
  {
    title: "Olimpiade Biologi",
    icon: SparklesIcon,
    description:
      "Studi komprehensif Biologi Sel Molekuler, Anatomi Fisiologi, Genetika, dan Ekologi. Mengacu pada silabus IBO (International Biology Olympiad).",
  },
  {
    title: "Ilmu Pengetahuan Alam (IPA)",
    icon: GlobeAsiaAustraliaIcon,
    description:
      "Integrasi konsep dasar sains untuk jenjang SD/SMP. Membangun fondasi metode ilmiah, observasi data, dan analisis fenomena alam sekitar.",
  },
  {
    title: "Ilmu Pengetahuan Sosial (IPS)",
    icon: UserGroupIcon,
    description:
      "Kajian Geografi, Ekonomi, Sejarah, dan Sosiologi secara terpadu. Fokus pada analisis keruangan, dinamika sosial, dan literasi finansial.",
  },
];

export default function CurriculumOSN() {
  return (
    <section className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 container-all font-poppins">
      <div className=" mx-auto ">
        {/* --- 1. SECTION HEADER (Academic Style) --- */}
        <div className="mb-20 max-w-4xl">
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">
            Kurikulum{" "}
            <span className="underline decoration-4 decoration-orange-500 underline-offset-4">
              OSN
            </span>{" "}
            & Olimpiade
          </h2>
          <p className="text-sm md:text-base text-slate-800 dark:text-slate-400 leading-relaxed">
            Kurikulum terstruktur dan progresif untuk mempersiapkan siswa
            menghadapi Olimpiade Sains Nasional (OSN) dan kompetisi
            internasional secara sistematis dan mendalam.
          </p>
        </div>

        {/* --- 2. CURRICULUM LIST (Non-Card Layout) --- */}
        <div className="border-t border-slate-200 dark:border-slate-800">
          {curriculumData.map((item, idx) => (
            <div
              key={idx}
              className="group flex flex-col md:flex-row items-start md:items-center py-6 border-b border-slate-200 dark:border-slate-800 transition-colors duration-300 hover:bg-orange-50/40 dark:hover:bg-orange-900/10"
            >
              {/* Icon Column (Minimalist) */}
              <div className="md:w-24 shrink-0 mb-4 md:mb-0">
                <item.icon
                  className="w-10 h-10 text-slate-400 group-hover:text-orange-600 transition-colors duration-300"
                  strokeWidth={1.5}
                />
              </div>

              {/* Title Column */}
              <div className="md:w-1/3 pr-8 mb-3 md:mb-0">
                <h3 className="text-md md:text-base font-bold text-slate-900 dark:text-white group-hover:text-orange-700 dark:group-hover:text-orange-400 transition-colors duration-300">
                  {item.title}
                </h3>
              </div>

              {/* Description Column */}
              <div className="md:w-1/2">
                <p className="text-sm md:text-md text-slate-700 dark:text-slate-400 leading-relaxed group-hover:text-slate-800 dark:group-hover:text-slate-300 transition-colors duration-300">
                  {item.description}
                </p>
              </div>

              {/* Arrow Indicator (Subtle Interaction) */}
              <div className="flex-1 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform -translate-x-2.5 group-hover:translate-x-0">
                <ArrowLongRightIcon className="w-6 h-6 text-orange-500" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
