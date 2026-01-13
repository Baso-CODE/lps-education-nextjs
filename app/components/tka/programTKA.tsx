import { CheckIcon } from "@heroicons/react/20/solid";
import {
  AcademicCapIcon,
  CheckCircleIcon,
  MapPinIcon,
  VideoCameraIcon,
} from "@heroicons/react/24/outline";

interface Props {
  city?: string;
}

export default function ProgramTKA({ city }: Props) {
  // Fallback nama kota
  const cityName = city || "Indonesia";

  // ---------------------------------------------------------
  // 1. STRATEGI ANTI-DUPLIKAT (5 VARIASI HEADER)
  // ---------------------------------------------------------
  const headerVariations = [
    {
      badge: "Program Les Privat TKA",
      titleStart: "Solusi Sukses Menghadapi",
      titleHighlight: "Tes Kemampuan Akademik",
      desc1: `LPS Education memahami kegelisahan siswa di ${cityName} dalam menghadapi format ujian TKA. Kami menghadirkan program khusus untuk persiapan matang dan strategis.`,
      desc2:
        "Kami melatih keterampilan berpikir kritis dan manajemen waktu untuk membangun kepercayaan diri siswa saat ujian.",
    },
    {
      badge: "Bimbingan Belajar TKA",
      titleStart: "Persiapan Ujian Akademik",
      titleHighlight: `Terbaik di ${cityName}`,
      desc1: `Dapatkan akses ke materi TKA terlengkap. Program ini dirancang bagi siswa ${cityName} yang ingin menembus passing grade tinggi di sekolah favorit.`,
      desc2:
        "Fokus kami adalah penguasaan konsep fundamental, bukan sekadar hafalan rumus cepat yang mudah dilupakan.",
    },
    {
      badge: "Academic Potential",
      titleStart: "Tingkatkan Skor TKA",
      titleHighlight: "Secara Signifikan",
      desc1: `Metode belajar efektif untuk pelajar ${cityName}. Tutor kami akan membimbing Anda membedah soal-soal TKA dari tingkat dasar hingga advance.`,
      desc2:
        "Setiap sesi disesuaikan dengan gaya belajar siswa untuk memastikan materi terserap maksimal.",
    },
    {
      badge: "Intensive Tutoring",
      titleStart: "Les Privat TKA",
      titleHighlight: "Guru Datang ke Rumah",
      desc1: `Layanan eksklusif bagi keluarga di ${cityName}. Kami menghadirkan suasana belajar kondusif di rumah Anda untuk persiapan tes akademik yang optimal.`,
      desc2:
        "Jadwal fleksibel dan laporan perkembangan berkala menjadi jaminan kualitas layanan kami.",
    },
    {
      badge: "Exam Success",
      titleStart: "Strategi Jitu",
      titleHighlight: "Lolos Seleksi TKA",
      desc1: `Kunci sukses menghadapi TKA adalah latihan terarah. Bergabunglah dengan program intensif kami di ${cityName} untuk hasil terbaik.`,
      desc2:
        "Kami menyediakan bank soal prediktif dan simulasi ujian yang mirip dengan kondisi aslinya.",
    },
  ];

  // Logic pemilihan variasi
  const seed = city ? city.length : 0;
  const index = seed % headerVariations.length;
  const content = headerVariations[index];

  // ---------------------------------------------------------
  // 2. DATA STATIC
  // ---------------------------------------------------------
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
            {content.badge}
          </span>
          <h2 className="text-xl md:text-2xl lg:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6">
            {content.titleStart} <br />
            <span className="text-slate-900 dark:text-white">
              {content.titleHighlight}
            </span>
          </h2>

          <div className="space-y-4 text-sm md:text-md lg:text-base text-slate-700 dark:text-slate-400 leading-relaxed">
            <p>{content.desc1}</p>
            <p>{content.desc2}</p>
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
              siswa di {cityName}. Efektif untuk interaksi langsung dan
              pemantauan intensif.
            </p>
            <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
              <p className="text-xs font-bold text-slate-500 dark:text-slate-500 uppercase tracking-wide mb-2">
                Area Jangkauan:
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                Prioritas: {cityName} dan sekitarnya. Juga melayani Jabodetabek,
                Bandung, Surabaya, dan kota besar lainnya.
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
              Belajar tatap muka virtual via Zoom/Google Meet. Solusi bagi siswa{" "}
              {cityName} yang memiliki jadwal padat atau lokasi jauh.
            </p>
            <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
              <p className="text-xs font-bold text-slate-500 dark:text-slate-500 uppercase tracking-wide mb-2">
                Area Jangkauan:
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                Seluruh wilayah Indonesia (termasuk {cityName}) dan Siswa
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
