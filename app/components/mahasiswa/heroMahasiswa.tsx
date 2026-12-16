import {
  AcademicCapIcon,
  ArrowLongRightIcon,
  BeakerIcon,
  BookOpenIcon,
  ChatBubbleLeftRightIcon,
  CheckBadgeIcon,
  ClockIcon,
} from "@heroicons/react/24/solid";
import Image from "next/image";
import Link from "next/link";

interface HeroMahasiswaProps {
  city?: string;
  csNumber?: string;
}

export default function HeroMahasiswa({
  city,
  csNumber = "6285887562039",
}: HeroMahasiswaProps) {
  // Fallback City
  const cityName = city || "Indonesia";

  // ---------------------------------------------------------
  // 1. STRATEGI ANTI-DUPLIKAT (5 VARIASI KONTEN)
  // ---------------------------------------------------------
  const variations = [
    {
      badge: "Program Les Privat Mahasiswa",
      h1Start: "Solusi Akademik &",
      h1Highlight: "Perbaikan IPK",
      h2Start: "Bimbingan Belajar Universitas",
      desc: `Menghadapi mata kuliah sulit atau kendala IPK rendah? Dapatkan pendampingan personal dari tutor ahli di ${cityName} untuk meningkatkan performa akademik Anda.`,
    },
    {
      badge: "Partner Sukses Kuliah",
      h1Start: "Bimbingan Skripsi &",
      h1Highlight: "Tesis Mahasiswa",
      h2Start: "Konsultasi Akademik",
      desc: `Jangan biarkan tugas akhir menghambat kelulusan. Kami menyediakan mentor S2/S3 di ${cityName} untuk membimbing penulisan Skripsi, Tesis, dan Jurnal.`,
    },
    {
      badge: "Les Privat Mata Kuliah",
      h1Start: "Taklukkan Matkul",
      h1Highlight: "Sulit & Ujian",
      h2Start: "Tutor Datang ke Rumah",
      desc: `Persiapan UAS/UTS atau mata kuliah momok (Kalkulus, Akuntansi, Mekanika)? Panggil tutor terbaik kami di ${cityName} untuk belajar intensif.`,
    },
    {
      badge: "Mentor Akademik Profesional",
      h1Start: "Boost Nilai &",
      h1Highlight: "Prestasi Kuliah",
      h2Start: "Privat Mahasiswa",
      desc: `Layanan les privat khusus mahasiswa di ${cityName}. Metode belajar one-on-one yang fokus pada pemahaman konsep dan penyelesaian masalah studi.`,
    },
    {
      badge: "Bimbingan Belajar Kampus",
      h1Start: "Raih Predikat",
      h1Highlight: "Cumlaude",
      h2Start: "Pendampingan Belajar",
      desc: `Maksimalkan potensi akademik Anda. Dari semester awal hingga akhir, kami siap menjadi partner belajar terpercaya bagi mahasiswa ${cityName}.`,
    },
  ];

  // Logic pemilihan variasi (Konsisten berdasarkan panjang karakter kota)
  const seed = city ? city.length : 0;
  const index = seed % variations.length;
  const content = variations[index];

  // ---------------------------------------------------------
  // 2. DATA STATIC & HELPER
  // ---------------------------------------------------------

  const keyPoints = [
    { text: "Pendampingan Mata Kuliah Sulit", icon: BeakerIcon },
    { text: "Tutor Praktisi & Akademisi (S2/S3)", icon: AcademicCapIcon },
    { text: "Bimbingan Skripsi & Tesis", icon: BookOpenIcon },
    { text: "Jadwal Fleksibel (Online/Offline)", icon: ClockIcon },
  ];

  // WA Link Dynamic
  const waLink = `https://wa.me/${csNumber}?text=Halo%20LPS%20Education,%20saya%20mahasiswa%20dari%20*${cityName}*%20ingin%20konsultasi%20les%20privat.%0AMohon%20infonya.`;

  return (
    <section className="relative overflow-hidden bg-white dark:bg-slate-950 transition-colors duration-300 font-poppins">
      {/* --- BACKGROUND ACCENTS --- */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-150 h-150 bg-slate-100 dark:bg-slate-900 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-125 h-125 bg-orange-50 dark:bg-orange-900/10 rounded-full blur-3xl opacity-60 pointer-events-none"></div>

      <div className="container-all mx-auto py-16 lg:py-24 relative z-10 mt-5 md:mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-6 items-center">
          {/* --- LEFT COLUMN: TEXT CONTENT --- */}
          <div className="flex flex-col space-y-8 order-2 lg:order-1 text-center lg:text-left">
            {/* Badge (Dynamic) */}
            <div className="inline-flex justify-center lg:justify-start">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-orange-50 dark:bg-orange-900/30 border border-orange-100 dark:border-orange-800 text-orange-700 dark:text-orange-400 text-xs font-bold tracking-wide uppercase shadow-sm">
                <AcademicCapIcon className="w-4 h-4 mr-2" />
                {content.badge}
              </span>
            </div>

            {/* Main Heading H1 (Dynamic) */}
            <div className="space-y-4">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-[1.15] tracking-tight">
                {content.h1Start} <br className="hidden lg:block" />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-600 to-amber-500">
                  {content.h1Highlight}
                </span>
              </h1>
              <h2 className="text-xl font-medium text-slate-600 dark:text-slate-300">
                {content.h2Start}{" "}
                <span className="font-bold text-slate-800 dark:text-white border-b-2 border-orange-500">
                  {city ? `di ${city}` : "Terbaik"}
                </span>
              </h2>
            </div>

            {/* Description (Dynamic) */}
            <p className="md:text-[0.95rem] text-md text-slate-700 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {content.desc}
            </p>

            {/* Key Points Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3 w-full mx-auto lg:mx-0">
              {keyPoints.map((item, idx) => (
                <div key={idx} className="flex items-start space-x-3">
                  <div className="shrink-0 mt-1">
                    <CheckBadgeIcon className="w-5 h-5 text-orange-500 dark:text-orange-400" />
                  </div>
                  <span className="text-sm sm:text-[0.95rem] text-slate-700 dark:text-slate-200">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Link prefetch={false}
                href={waLink}
                target="_blank"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-300 bg-orange-600 rounded-lg shadow-lg hover:bg-orange-700 hover:-translate-y-1 focus:ring-4 focus:ring-orange-500/30">
                <ChatBubbleLeftRightIcon className="w-5 h-5 mr-2" />
                Konsultasi Akademik
              </Link>

              <Link prefetch={false}
                href="#mata-kuliah"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-slate-700 dark:text-slate-200 transition-all duration-300 border border-slate-300 dark:border-slate-700 rounded-lg hover:border-orange-500 hover:text-orange-600 dark:hover:border-orange-400 dark:hover:text-orange-400 bg-slate-50 dark:bg-slate-900">
                Lihat Mata Kuliah
                <ArrowLongRightIcon className="w-5 h-5 ml-2" />
              </Link>
            </div>

            {/* Trust Indicator */}
            <p className="text-xs text-slate-500 dark:text-slate-500 font-medium pt-2">
              *Tersedia untuk berbagai Jurusan (Teknik, Ekonomi, Kedokteran, IT,
              dll)
            </p>
          </div>

          {/* --- RIGHT COLUMN: VISUAL --- */}
          <div className="relative order-1 lg:order-2 flex justify-center lg:justify-end">
            {/* Image Container */}
            <div className="relative w-full max-w-lg aspect-4/5 md:aspect-square lg:aspect-4/5 rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
              <Image
                src="/images/hero/Mahasiswa.webp"
                // SEO Alt Text Dynamic
                alt={`Les Privat Mahasiswa di ${cityName} - Pendampingan Kuliah & Skripsi`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover hover:scale-105 transition-transform duration-700"
              />

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 via-transparent to-transparent opacity-60"></div>
            </div>

            {/* Floating Card: GPA Booster */}
            <div className="absolute top-8 -left-4 md:-left-12 p-4 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 flex items-center gap-3 animate-[bounce_4s_infinite]">
              <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 font-bold">
                A
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">
                  Target
                </p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  IPK Cumlaude
                </p>
              </div>
            </div>

            {/* Floating Card: Thesis Help */}
            <div className="absolute bottom-8 -right-4 md:-right-8 p-4 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <BookOpenIcon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">
                  Support
                </p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  Bimbingan Skripsi
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
