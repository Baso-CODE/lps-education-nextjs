import {
  ArrowLongRightIcon,
  BeakerIcon,
  BoltIcon,
  CalculatorIcon,
  GlobeAsiaAustraliaIcon,
  SparklesIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";

interface Props {
  city?: string;
}

export default function CurriculumOSN({ city }: Props) {
  // Fallback nama kota
  const cityName = city || "Indonesia";

  // ---------------------------------------------------------
  // 1. STRATEGI ANTI-DUPLIKAT (5 VARIASI HEADER)
  // ---------------------------------------------------------
  const headerVariations = [
    {
      badge: "Silabus Akademik",
      titleStart: "Kurikulum",
      titleHighlight: "OSN & Olimpiade Sains",
      desc: `Disusun secara sistematis untuk membangun pemahaman konseptual, logika analitis, dan kesiapan mental kompetisi bagi siswa di ${cityName}.`,
    },
    {
      badge: "Materi Pembelajaran",
      titleStart: "Program Belajar",
      titleHighlight: `Olimpiade ${cityName}`,
      desc: `Kami menghadirkan materi tingkat lanjut yang disesuaikan dengan standar silabus Olimpiade Sains Nasional (OSN) terkini untuk area ${cityName}.`,
    },
    {
      badge: "Core Competency",
      titleStart: "Cakupan Materi",
      titleHighlight: "Bimbingan OSN",
      desc: `Fokus pada penguasaan konsep fundamental dan strategi penyelesaian soal non-rutin. Dirancang khusus untuk mencetak juara dari ${cityName}.`,
    },
    {
      badge: "Learning Roadmap",
      titleStart: "Peta Konsep",
      titleHighlight: "Juara Olimpiade",
      desc: `Panduan belajar komprehensif untuk siswa berprestasi di ${cityName}. Membedah kisi-kisi soal dari tingkat Kabupaten hingga Nasional.`,
    },
    {
      badge: "Science Syllabus",
      titleStart: "Kurikulum Intensif",
      titleHighlight: "Sains & Matematika",
      desc: `Metode pembelajaran mendalam yang melampaui kurikulum sekolah. Siapkan putra-putri Anda di ${cityName} untuk bersaing di level tertinggi.`,
    },
  ];

  // Logic pemilihan variasi (Konsisten berdasarkan panjang string kota)
  const seed = city ? city.length : 0;
  const index = seed % headerVariations.length;
  const content = headerVariations[index];

  // ---------------------------------------------------------
  // 2. DYNAMIC DATA (INJECT CITY NAME)
  // ---------------------------------------------------------
  const curriculumData = [
    {
      title: "Olimpiade Matematika",
      icon: CalculatorIcon,
      description:
        "Pendalaman Aljabar, Geometri, Kombinatorika, dan Teori Bilangan. Fokus utama pada pembentukan logika matematika yang kuat bagi siswa " +
        cityName +
        ".",
    },
    {
      title: "Olimpiade Fisika",
      icon: BoltIcon,
      description:
        "Analisis fenomena alam melalui Mekanika, Listrik Magnet, dan Fisika Modern. Menekankan pada pemodelan matematis dan intuisi fisika untuk kompetisi di " +
        cityName +
        ".",
    },
    {
      title: "Olimpiade Kimia",
      icon: BeakerIcon,
      description:
        "Penguasaan Kimia Fisik, Organik, Anorganik, dan Analitik. Mencakup pembahasan kinetika reaksi dan termodinamika sesuai standar OSN yang berlaku di " +
        cityName +
        ".",
    },
    {
      title: "Olimpiade Biologi",
      icon: SparklesIcon,
      description: `Studi komprehensif Biologi Sel Molekuler, Anatomi Fisiologi, dan Genetika. Mengacu pada silabus IBO (International Biology Olympiad) untuk siswa berbakat ${cityName}.`,
    },
    {
      title: "Ilmu Pengetahuan Alam (IPA)",
      icon: GlobeAsiaAustraliaIcon,
      description:
        "Integrasi konsep sains terpadu untuk jenjang SD/SMP. Membangun fondasi metode ilmiah dan analisis fenomena alam bagi pelajar muda di " +
        cityName +
        ".",
    },
    {
      title: "Ilmu Pengetahuan Sosial (IPS)",
      icon: UserGroupIcon,
      description: `Kajian Geografi, Ekonomi, Sejarah, dan Sosiologi secara holistik. Fokus pada analisis keruangan dan dinamika sosial dalam konteks masyarakat ${cityName} dan global.`,
    },
  ];

  return (
    <section
      className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 font-poppins"
      id="kurikulum-osn">
      <div className="container-all mx-auto">
        {/* --- 1. SECTION HEADER (Academic Style) --- */}
        <div className="mb-20 max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-orange-500"></span>
            <span className="text-orange-600 dark:text-orange-500 text-xs font-bold tracking-[0.2em] uppercase">
              {content.badge}
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
            {content.titleStart}{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-600 to-amber-500">
              {content.titleHighlight}
            </span>
          </h2>

          <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            {content.desc}
          </p>
        </div>

        {/* --- 2. CURRICULUM LIST (Editorial/List Layout) --- */}
        <div className="border-t border-slate-200 dark:border-slate-800">
          {curriculumData.map((item, idx) => (
            <div
              key={idx}
              className="group relative flex flex-col md:flex-row items-start md:items-center py-8 border-b border-slate-200 dark:border-slate-800 transition-all duration-500 hover:bg-orange-50/30 dark:hover:bg-orange-900/10">
              {/* Vertical Accent Line on Hover */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-orange-500 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top"></div>

              {/* Icon Column */}
              <div className="md:w-28 shrink-0 mb-4 md:mb-0 pl-4 md:pl-6">
                <item.icon
                  className="w-12 h-12 text-slate-400 group-hover:text-orange-600 transition-colors duration-300"
                  strokeWidth={1}
                />
              </div>

              {/* Title Column */}
              <div className="md:w-1/3 pr-8 mb-2 md:mb-0">
                <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white group-hover:text-orange-700 dark:group-hover:text-orange-400 transition-colors duration-300">
                  {item.title}
                </h3>
              </div>

              {/* Description Column */}
              <div className="md:w-1/2 pr-4">
                <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed group-hover:text-slate-900 dark:group-hover:text-slate-300 transition-colors duration-300">
                  {item.description}
                </p>
              </div>

              {/* Arrow Interaction */}
              <div className="flex-1 flex justify-end items-center pr-4 md:pr-6 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 ease-out">
                <ArrowLongRightIcon className="w-6 h-6 text-orange-600 dark:text-orange-500" />
              </div>
            </div>
          ))}
        </div>

        {/* --- 3. FOOTER NOTE (Optional Trust Builder) --- */}
        <div className="mt-12 pt-6">
          <p className="text-sm text-slate-500 dark:text-slate-500 italic">
            *Kurikulum di {cityName} bersifat adaptif, disesuaikan dengan hasil
            pemetaan kemampuan (mapping test) awal siswa.
          </p>
        </div>
      </div>
    </section>
  );
}
