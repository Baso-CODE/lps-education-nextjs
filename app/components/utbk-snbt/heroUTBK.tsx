import {
  AcademicCapIcon,
  ArrowRightIcon,
  ChatBubbleLeftRightIcon,
  CheckBadgeIcon,
  ClockIcon,
} from "@heroicons/react/24/solid";
import Image from "next/image";
import Link from "next/link";

interface HeroUTBKProps {
  city?: string;
  csNumber?: string;
}

export default function HeroUTBK({
  city = "Kota Anda",
  csNumber = "6281311778441",
}: HeroUTBKProps) {
  // ---------------------------------------------------------
  // 1. STRATEGI ANTI-DUPLIKAT (VARIASI KONTEN UTBK)
  // ---------------------------------------------------------

  // Variasi Judul Utama (Prefix)
  const titlePrefixes = [
    "Siap Lolos PTN Impian? Les Privat UTBK di",
    "Raih Skor Tinggi SNBT 2025, Bimbingan Belajar di",
    "Mastering Soal TPS & TKA, Bimbel UTBK Terbaik di",
    "Kunci Sukses Masuk PTN Favorit, Privat SNBT di",
    "Persiapan Intensif Ujian Masuk PTN untuk Siswa",
  ];

  // Variasi Deskripsi (Copywriting berbeda tiap variasi)
  const descriptions = [
    `Dapatkan strategi jitu menaklukkan soal UTBK SNBT dengan pendampingan tutor berpengalaman dari UI, ITB, & UGM khusus di ${city}. Kami siap membimbing Anda hingga lolos ke Universitas Favorit.`,
    `Jangan biarkan waktu terbuang. Di ${city}, kami menyediakan metode belajar "One-on-One" yang fokus membedah pola soal SNBT terbaru agar Anda lebih percaya diri menghadapi ujian.`,
    `Tingkatkan peluang kelulusan Anda tahun ini dengan kurikulum personal. Guru kami di ${city} siap datang ke rumah atau membimbing secara online dengan materi yang relevan.`,
    `Bagi pejuang PTN di ${city}, kami hadirkan simulasi ujian yang nyata dan pembahasan trik cepat menjawab soal. Maksimalkan skor Anda bersama LPS Education.`,
    `Program eksklusif untuk pelajar ${city}. Fokus pada pemahaman konsep fundamental, bukan sekadar menghafal. Siapkan mental dan akademis Anda bersama mentor terbaik kami.`,
  ];

  // Logic Pemilihan Variasi (Konsisten based on City length)
  const index = city.length % titlePrefixes.length;
  const dynamicTitle = titlePrefixes[index];
  const dynamicDesc = descriptions[index];

  // ---------------------------------------------------------
  // 2. DATA STATIC & HELPERS
  // ---------------------------------------------------------

  const features = [
    { text: "Privat 1-on-1 Fokus & Intensif", icon: AcademicCapIcon },
    { text: "Materi Sesuai Kisi-kisi SNBT Terbaru", icon: CheckBadgeIcon },
    { text: "Jadwal Belajar Fleksibel", icon: ClockIcon },
  ];

  // Link WA Dinamis
  const waLink = `https://wa.me/${csNumber}?text=Halo%20LPS%20Education,%20saya%20dari%20*${city}*.%0A%0ASaya%20tertarik%20program%20Les%20Privat%20UTBK%20SNBT.%0AMohon%20info%20paketnya.`;

  return (
    <section className="relative overflow-hidden bg-white dark:bg-slate-950 transition-colors duration-300 font-poppins">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-125 h-125 bg-orange-100 dark:bg-orange-900/20 rounded-full blur-[100px] opacity-60"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-125 h-125 bg-blue-50 dark:bg-slate-900/50 rounded-full blur-[100px] opacity-60"></div>
      </div>

      <div className="container-all mx-auto mt-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* --- BAGIAN KIRI: KONTEN TEKS --- */}
          <div className="flex flex-col space-y-8 text-center lg:text-left order-2 lg:order-1">
            {/* Badge Highlight */}
            <div className="inline-flex items-center justify-center lg:justify-start">
              <span className="px-4 py-1.5 rounded-full bg-orange-50 border border-orange-100 dark:bg-orange-900/30 dark:border-orange-800 text-orange-600 dark:text-orange-400 text-xs font-bold tracking-wide uppercase shadow-sm">
                🚀 Program Sukses UTBK SNBT 2025
              </span>
            </div>

            {/* Headline / Judul Utama Dinamis */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight tracking-tight">
              {dynamicTitle}
              <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-500 to-amber-500">
                {city}
              </span>
            </h1>

            {/* Subjudul / Deskripsi Dinamis */}
            <p className="text-md md:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {dynamicDesc}
            </p>

            {/* Bullet Points */}
            <div className="flex flex-col sm:flex-row sm:justify-center lg:justify-start gap-4 sm:gap-8">
              <div className="space-y-3 mx-auto lg:mx-0 text-left">
                {features.map((feat, idx) => (
                  <div key={idx} className="flex items-center space-x-3">
                    <div className="shrink-0 w-6 h-6 rounded-full bg-orange-100 dark:bg-orange-900/50 flex items-center justify-center text-orange-600 dark:text-orange-400">
                      <feat.icon className="w-4 h-4" />
                    </div>
                    <span className="text-md md:text-base font-medium text-slate-700 dark:text-slate-200">
                      {feat.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
              {/* Primary Button */}
              <Link prefetch={false}
                href={waLink}
                target="_blank"
                className="group inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-200 bg-orange-500 rounded-xl shadow-lg hover:bg-orange-600 hover:shadow-orange-500/30 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 dark:bg-orange-500 dark:hover:bg-orange-600">
                <ChatBubbleLeftRightIcon className="w-5 h-5 mr-2 animate-pulse" />
                Konsultasi Gratis Sekarang
              </Link>

              {/* Secondary Button */}
              <Link prefetch={false}
                href="#pelajaran-utbk"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-slate-700 transition-all duration-200 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:text-orange-600 hover:border-orange-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700 dark:hover:bg-slate-700">
                Pelajari Program
                <ArrowRightIcon className="w-4 h-4 ml-2" />
              </Link>
            </div>

            {/* Trust Label */}
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              *Telah dipercaya oleh ribuan siswa lolos PTN sejak 2015
            </p>
          </div>

          {/* --- BAGIAN KANAN: VISUAL / GAMBAR --- */}
          <div className="relative order-1 lg:order-2">
            <div className="relative w-full aspect-4/5 md:aspect-square lg:aspect-4/5 max-w-xl mx-auto lg:ml-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 group">
              <Image
                src="/images/hero/UTBK_SNBT.webp"
                // SEO Optimization: Alt Text Dinamis
                alt={`Siswa belajar Les Privat UTBK di ${city} persiapan masuk PTN`}
                fill
                priority
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-80"></div>

              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-xl border border-white/20 shadow-lg transform translate-y-0 transition-transform hover:-translate-y-1">
                <div className="flex items-center space-x-4">
                  <div className="shrink-0 w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                    <span className="text-xl font-bold">A+</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      Target Lolos PTN
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      UI, ITB, UGM, Unpad, dll
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decoration Blobs */}
            <div className="absolute -z-10 top-10 -right-10 w-24 h-24 bg-orange-400 rounded-full blur-2xl opacity-40 animate-pulse"></div>
            <div className="absolute -z-10 -bottom-5 -left-5 w-32 h-32 bg-blue-400 rounded-full blur-3xl opacity-30"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
