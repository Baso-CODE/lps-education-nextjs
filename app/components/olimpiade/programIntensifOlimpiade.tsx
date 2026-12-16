import {
  AcademicCapIcon,
  ArrowRightIcon,
  GlobeAltIcon,
  SparklesIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";

interface Props {
  city?: string;
}

export default function ProgramIntensifOSN({ city }: Props) {
  // Fallback nama kota
  const cityName = city || "Indonesia";

  // ---------------------------------------------------------
  // 1. STRATEGI ANTI-DUPLIKAT (5 VARIASI HEADER)
  // ---------------------------------------------------------
  const headerVariations = [
    {
      titleStart: "Privat Intensif",
      titleHighlight: "OSN & Olimpiade Internasional",
      desc: `Dirancang khusus untuk mendukung siswa SD, SMP, dan SMA di ${cityName} dalam persiapan kompetisi bergengsi seperti OSN, serta kompetisi internasional (ISO, IMO, SEAMO).`,
      quote:
        "Program belajar disusun berdasarkan kebutuhan spesifik siswa. Kami memfasilitasi diskusi antara orang tua dan Konsultan Akademik untuk menentukan paket belajar yang paling tepat.",
    },
    {
      titleStart: "Bimbingan Kompetisi",
      titleHighlight: `Sains & Matematika ${cityName}`,
      desc: `Persiapkan putra-putri Anda menghadapi persaingan global. Program ini fokus pada penguasaan materi tingkat lanjut untuk siswa berprestasi di ${cityName} yang menargetkan medali.`,
      quote:
        "Fokus kami adalah membangun fundamental konsep yang kuat dan mental juara, bukan sekadar menghafal rumus cepat.",
    },
    {
      titleStart: "Pelatihan Olimpiade",
      titleHighlight: "Juara Tingkat Nasional",
      desc: `Akses kurikulum juara langsung dari rumah Anda di ${cityName}. Kami menghadirkan mentor medalis untuk membimbing strategi pengerjaan soal-soal olimpiade yang kompleks.`,
      quote:
        "Setiap siswa memiliki potensi unik. Melalui pemetaan awal, kami merancang strategi kompetisi yang sesuai dengan karakter belajar anak.",
    },
    {
      titleStart: "Kelas Akselerasi",
      titleHighlight: "Prestasi Akademik",
      desc: `Tingkatkan portofolio akademik siswa ${cityName} melalui prestasi olimpiade. Program intensif ini mencakup bedah soal tahun lalu dan prediksi soal standar internasional.`,
      quote:
        "Kami percaya bahwa persiapan yang matang dan terstruktur adalah kunci utama keberhasilan menembus seleksi tingkat Kabupaten hingga Nasional.",
    },
    {
      titleStart: "Program Elite",
      titleHighlight: "Calon Medalis OSN",
      desc: `Bergabunglah dengan komunitas pelajar berprestasi di ${cityName}. Dapatkan pendampingan eksklusif untuk menaklukkan soal-soal High Order Thinking Skills (HOTS).`,
      quote:
        "Dukungan penuh dari tim akademik kami memastikan siswa tetap termotivasi dan berada di jalur yang tepat menuju podium juara.",
    },
  ];

  // Logic pemilihan variasi (Konsisten berdasarkan panjang string kota)
  const seed = city ? city.length : 0;
  const index = seed % headerVariations.length;
  const content = headerVariations[index];

  // ---------------------------------------------------------
  // 2. HIGHLIGHTS DATA (Semi-Dynamic)
  // ---------------------------------------------------------
  const highlights = [
    {
      title: "Lingkup Nasional & Global",
      desc: "Persiapan matang untuk OSN, ISO, IMO, hingga SEAMO.",
      icon: GlobeAltIcon,
    },
    {
      title: "Kurikulum Adaptif",
      desc: "Materi disesuaikan dengan standar kompetisi terbaru.",
      icon: AcademicCapIcon,
    },
    {
      title: "Pendekatan Personal",
      desc: `Diskusi mendalam memetakan potensi siswa di ${cityName}.`, // Inject City
      icon: UserGroupIcon,
    },
    {
      title: "Strategi Kompetisi",
      desc: "Teknik pengerjaan soal & manajemen waktu ujian.",
      icon: SparklesIcon,
    },
  ];

  return (
    <section className="relative py-20 lg:py-24 bg-linear-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900 transition-colors duration-300 font-poppins">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-orange-100/50 dark:bg-orange-900/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container-all mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* --- KOLOM KIRI: KONTEN UTAMA --- */}
          <div className="flex flex-col justify-center">
            {/* Heading Section */}
            <h2 className="text-2xl md:text-3xl lg:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6">
              {content.titleStart} <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-600 to-amber-500">
                {content.titleHighlight}
              </span>
            </h2>

            {/* Deskripsi Utama */}
            <p className="text-sm md:text-md text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
              {content.desc}
            </p>

            {/* Deskripsi Lanjutan (Quote Card Style) */}
            <div className="border-l-4 border-orange-500 pl-6 py-2 mb-8 bg-orange-50/50 dark:bg-slate-800/50 rounded-r-lg">
              <p className="text-sm md:text-md text-slate-700 dark:text-slate-300 italic leading-relaxed">
                &ldquo;{content.quote}&rdquo;
              </p>
            </div>

            {/* CTA Button */}
            <div>
              <Link prefetch={false}
                href={`https://wa.me/6285887562039?text=Halo%20Admin,%20saya%20tertarik%20konsultasi%20program%20OSN%20di%20${cityName}.`}
                target="_blank"
                className="group inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-300 bg-orange-600 rounded-full shadow-lg shadow-orange-500/25 hover:bg-orange-700 hover:shadow-orange-500/40 hover:-translate-y-1">
                Konsultasi Program OSN
                <ArrowRightIcon className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* --- KOLOM KANAN: HIGHLIGHTS VISUAL --- */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl hover:border-orange-200 dark:hover:border-orange-900 transition-all duration-300 group">
                <div className="w-12 h-12 rounded-xl bg-orange-50 dark:bg-slate-800 flex items-center justify-center text-orange-600 dark:text-orange-400 mb-4 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
