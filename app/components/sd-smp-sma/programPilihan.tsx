import {
  AcademicCapIcon,
  ArrowTrendingUpIcon,
  BookOpenIcon,
  ChatBubbleLeftRightIcon,
  ClipboardDocumentCheckIcon,
  PencilSquareIcon,
  PresentationChartLineIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";

interface Props {
  city?: string;
}

// --- DATA STRUKTUR PROGRAM ---
const programOptions = [
  {
    title: "Program Reguler Akademik",
    description:
      "Pendampingan belajar rutin untuk memahami materi sekolah harian sesuai kurikulum Nasional (K13/Merdeka) maupun Internasional.",
    levels: ["SD", "SMP", "SMA"],
    highlights: [
      "Pemahaman Konsep",
      "Review Materi Harian",
      "Jadwal Fleksibel",
    ],
    icon: BookOpenIcon,
  },
  {
    title: "Persiapan Ujian Sekolah (UTS/UAS)",
    description:
      "Program intensif menjelang Penilaian Tengah Semester (PTS) dan Akhir Semester (PAS) untuk memaksimalkan nilai rapor siswa.",
    levels: ["SD", "SMP", "SMA"],
    highlights: ["Drilling Soal", "Ringkasan Materi", "Tips Mengerjakan"],
    icon: PencilSquareIcon,
  },
  {
    title: "Pendampingan PR & Tugas",
    description:
      "Fokus membantu siswa menyelesaikan pekerjaan rumah, tugas proyek, dan presentasi sekolah dengan pemahaman yang benar.",
    levels: ["SD", "SMP"],
    highlights: ["Bimbingan Tugas", "Diskusi Interaktif", "Manajemen Waktu"],
    icon: ClipboardDocumentCheckIcon,
  },
  {
    title: "Sukses Ujian Nasional / Asesmen",
    description:
      "Persiapan khusus menghadapi Asesmen Nasional (ANBK), Ujian Sekolah Berstandar Nasional, dan ujian kelulusan lainnya.",
    levels: ["Kelas 6 SD", "Kelas 9 SMP", "Kelas 12 SMA"],
    highlights: ["Bedah Kisi-kisi", "Tryout Berkala", "Strategi Ujian"],
    icon: AcademicCapIcon,
  },
  {
    title: "Remedial & Penguatan Fondasi",
    description:
      "Program khusus untuk mengejar ketertinggalan materi dan memperkuat fondasi konsep dasar yang belum dikuasai siswa.",
    levels: ["SD", "SMP", "SMA"],
    highlights: [
      "Evaluasi Kelemahan",
      "Belajar dari Nol",
      "Pendekatan Personal",
    ],
    icon: ArrowTrendingUpIcon,
  },
  {
    title: "Persiapan Masuk Sekolah Favorit",
    description:
      "Bimbingan strategis untuk seleksi masuk SMP/SMA Unggulan, Boarding School, atau Sekolah Kedinasan/Internasional.",
    levels: ["Kelas 6 SD", "Kelas 9 SMP"],
    highlights: ["Tes Potensi Akademik", "Wawancara", "Psikotes Dasar"],
    icon: PresentationChartLineIcon,
  },
];

export default function ProgramPilihan({ city }: Props) {
  // Fallback nama kota
  const cityName = city || "Indonesia";

  // ---------------------------------------------------------
  // 1. STRATEGI ANTI-DUPLIKAT (5 VARIASI HEADER)
  // ---------------------------------------------------------
  const headerVariations = [
    {
      badge: "Pilihan Paket Belajar",
      titleStart: "Program Pilihan",
      titleHighlight: "Bimbel & Les Privat",
      desc: `LPS Education menyediakan berbagai opsi program belajar fleksibel bagi siswa di ${cityName}. Sesuaikan target akademik mulai dari pendampingan harian hingga persiapan ujian krusial.`,
    },
    {
      badge: "Layanan Edukasi",
      titleStart: "Katalog Program",
      titleHighlight: "Bimbingan Belajar",
      desc: `Kami hadir di ${cityName} dengan solusi pendidikan lengkap. Pilih program yang sesuai dengan kebutuhan putra-putri Anda untuk jenjang SD, SMP, maupun SMA.`,
    },
    {
      badge: "Academic Programs",
      titleStart: "Jenis Program",
      titleHighlight: "Privat Intensif",
      desc: `Maksimalkan potensi anak dengan metode belajar yang tepat. Tutor kami di ${cityName} siap membimbing siswa melalui program-program unggulan berikut ini.`,
    },
    {
      badge: "Study Plan",
      titleStart: "Rencana Belajar",
      titleHighlight: "Siswa Sekolah",
      desc: `Setiap siswa memiliki kebutuhan berbeda. Temukan program spesifik untuk area ${cityName} yang fokus pada perbaikan nilai, persiapan ujian, atau penguasaan materi.`,
    },
    {
      badge: "Tutoring Services",
      titleStart: "Menu Layanan",
      titleHighlight: "Les Privat",
      desc: `Daftar lengkap layanan pendidikan LPS Education untuk wilayah ${cityName}. Kami berkomitmen memberikan pendampingan akademik terbaik bagi buah hati Anda.`,
    },
  ];

  // Logic pemilihan variasi (Konsisten berdasarkan panjang string kota)
  const seed = city ? city.length : 0;
  const index = seed % headerVariations.length;
  const content = headerVariations[index];

  return (
    <section
      className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 font-poppins"
      id="program-pilihan">
      <div className="container-all mx-auto ">
        {/* --- 1. HEADER SECTION --- */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-orange-100 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 text-xs font-bold tracking-widest uppercase mb-4 border border-orange-200 dark:border-orange-800">
            {content.badge}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
            {content.titleStart}{" "}
            <span className="text-orange-600 dark:text-orange-500">
              {content.titleHighlight}
            </span>{" "}
            <br className="hidden md:block" /> SD, SMP, dan SMA
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            {content.desc}
          </p>
        </div>

        {/* --- 2. GRID PROGRAM --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {programOptions.map((program, index) => (
            <div
              key={index}
              className="group relative bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 hover:border-orange-200 dark:hover:border-orange-900 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
              {/* Header Card: Icon & Title */}
              <div className="flex items-start gap-4 mb-6">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-orange-50 dark:bg-slate-800 flex items-center justify-center text-orange-600 dark:text-orange-400 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300">
                  <program.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-snug group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                  {program.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6 grow">
                {program.description}
              </p>

              {/* Highlights Bullet */}
              <div className="mb-6 pt-6 border-t border-slate-100 dark:border-slate-800">
                <ul className="space-y-2">
                  {program.highlights.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-center text-xs font-semibold text-slate-700 dark:text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mr-2"></span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Level Badges */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {program.levels.map((lvl, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center px-2.5 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                    {lvl}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* --- 3. SOFT CTA SECTION --- */}
        <div className="bg-orange-50 dark:bg-slate-900 border border-orange-100 dark:border-slate-800 rounded-2xl p-8 md:p-12 text-center max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10">
            <div className="text-center md:text-left flex-1">
              <h4 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-2">
                Bingung memilih program yang tepat?
              </h4>
              <p className="text-slate-600 dark:text-slate-400 text-base">
                Konsultasikan kondisi belajar anak Anda di {cityName} bersama{" "}
                <span className="font-semibold text-orange-600">
                  Konsultan Akademik LPS Education
                </span>
                .
              </p>
            </div>

            <Link prefetch={false}
              href={`https://wa.me/6285887562039?text=Halo%20LPS%20Education,%20saya%20dari%20${cityName}%20ingin%20konsultasi%20program%20belajar.`}
              target="_blank"
              className="shrink-0 inline-flex items-center justify-center px-8 py-3.5 text-sm font-bold text-white transition-all bg-orange-600 rounded-full shadow-lg shadow-orange-500/20 hover:bg-orange-700 hover:-translate-y-1 hover:shadow-orange-500/40">
              <ChatBubbleLeftRightIcon className="w-5 h-5 mr-2" />
              Konsultasi Gratis
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
