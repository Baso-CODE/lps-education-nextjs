import {
  AcademicCapIcon,
  ArrowRightIcon,
  BookOpenIcon,
  ChatBubbleLeftRightIcon,
  CheckCircleIcon,
  SparklesIcon,
  TrophyIcon,
  UserGroupIcon,
} from "@heroicons/react/24/solid";
import Image from "next/image";
import Link from "next/link";

interface HeroSIMAKUIProps {
  city?: string;
  csNumber?: string;
}

export default function HeroSIMAKUI({
  city,
  csNumber = "6281311778441",
}: HeroSIMAKUIProps) {
  // Fallback jika city kosong
  const cityName = city || "Indonesia";

  // ---------------------------------------------------------
  // 1. STRATEGI ANTI-DUPLIKAT (5 VARIASI KONTEN)
  // ---------------------------------------------------------
  const variations = [
    {
      badge: "Program Intensif SIMAK UI 2025",
      titleTop: "Wujudkan Mimpi Jadi",
      titleHighlight: "Mahasiswa UI",
      subTitle: "Les Privat SIMAK UI",
      desc: `Persaingan masuk UI jalur mandiri sangat ketat. Dapatkan strategi pengerjaan soal level tinggi dan bimbingan eksklusif untuk siswa di ${cityName}.`,
    },
    {
      badge: "Siap Jadi Jaket Kuning 2025",
      titleTop: "Raih Kursi UI Jalur",
      titleHighlight: "SIMAK & KKI",
      subTitle: "Bimbel Masuk UI Terbaik",
      desc: `Jangan biarkan persiapan Anda minim. Ikuti program drilling soal prediktif bersama tutor alumni UI khusus bagi pejuang PTN dari ${cityName}.`,
    },
    {
      badge: "Jalur Mandiri Universitas Indonesia",
      titleTop: "Taklukkan Ujian",
      titleHighlight: "SIMAK UI",
      subTitle: "Privat Intensif & Fokus",
      desc: `Kami menghadirkan metode belajar yang personal dan adaptif. Siapkan mental dan akademik Anda menghadapi seleksi UI di ${cityName}.`,
    },
    {
      badge: "Sukses Masuk UI Tahun Ini",
      titleTop: "Strategi Lolos",
      titleHighlight: "Kampus UI",
      subTitle: "Pendampingan Belajar",
      desc: `Maksimalkan sisa waktu belajar Anda. Program kami dirancang khusus untuk meningkatkan skor ujian siswa ${cityName} secara signifikan.`,
    },
    {
      badge: "Excellence Program 2025",
      titleTop: "Gapai Impian Masuk",
      titleHighlight: "Universitas Indonesia",
      subTitle: "Solusi Belajar Efektif",
      desc: `Tingkatkan peluang kelulusan dengan materi terupdate. Tutor kami siap datang ke rumah di ${cityName} atau membimbing via online interaktif.`,
    },
  ];

  // Logic pemilihan variasi (Konsisten berdasarkan panjang karakter kota)
  const seed = city ? city.length : 0;
  const index = seed % variations.length;
  const content = variations[index];

  // ---------------------------------------------------------
  // 2. DATA STATIC & HELPER
  // ---------------------------------------------------------

  const features = [
    { text: "Kurikulum Khusus SIMAK UI & KKI", icon: BookOpenIcon },
    { text: "Tutor Alumni UI & PTN Top", icon: AcademicCapIcon },
    { text: "Drilling Soal Asli & Prediksi", icon: TrophyIcon },
    { text: "Pendampingan Personal (1-on-1)", icon: UserGroupIcon },
  ];

  // Link WA Dinamis
  const waLink = `https://wa.me/${csNumber}?text=Halo%20LPS%20Education,%20saya%20dari%20*${cityName}*.%0A%0ASaya%20tertarik%20konsultasi%20Program%20Privat%20SIMAK%20UI.%0AMohon%20infonya.`;

  return (
    <section className="relative overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-300 font-poppins">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-orange-400/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-yellow-500/10 dark:bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container-all mx-auto mt-8 py-16 lg:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* --- BAGIAN KIRI: KONTEN TEKS --- */}
          <div className="flex flex-col space-y-8 order-2 lg:order-1 text-center lg:text-left">
            {/* Badge Premium */}
            <div className="inline-flex justify-center lg:justify-start">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-orange-100 dark:bg-orange-900/30 border border-orange-200 dark:border-orange-800 text-orange-700 dark:text-orange-400 text-xs font-bold tracking-wider uppercase shadow-sm">
                <SparklesIcon className="w-4 h-4 mr-2" />
                {content.badge}
              </span>
            </div>

            {/* Main Heading H1 (Dynamic) */}
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight tracking-tight">
              {content.titleTop} <br />
              <span className="text-yellow-500 dark:text-yellow-400">
                {content.titleHighlight}
              </span>
            </h1>

            {/* Sub Heading H2 (Dynamic) */}
            <h2 className="text-xl sm:text-2xl font-bold text-slate-700 dark:text-slate-200">
              {content.subTitle}{" "}
              <span className="text-orange-500 underline decoration-orange-500/30 decoration-4 underline-offset-4">
                {city ? `di ${city}` : "Terbaik"}
              </span>
            </h2>

            {/* Description (Dynamic) */}
            <p className="text-md md:text-[0.95rem] text-slate-800 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {content.desc}
            </p>

            {/* Key Points Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto lg:mx-0">
              {features.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center space-x-3 bg-white dark:bg-slate-900/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
                  <div className="shrink-0 w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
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
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-300 bg-orange-500 rounded-xl shadow-lg shadow-orange-500/25 hover:bg-orange-600 hover:shadow-orange-500/40 hover:-translate-y-1 focus:ring-4 focus:ring-orange-500/30">
                <ChatBubbleLeftRightIcon className="w-5 h-5 mr-2" />
                Konsultasi Gratis
              </Link>

              <Link prefetch={false}
                href="#kurikulum-simak"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-slate-700 dark:text-slate-200 transition-all duration-300 bg-transparent border-2 border-slate-200 dark:border-slate-700 rounded-xl hover:border-orange-500 hover:text-orange-600 dark:hover:border-orange-400 dark:hover:text-orange-400">
                Lihat Kurikulum
                <ArrowRightIcon className="w-4 h-4 ml-2" />
              </Link>
            </div>

            {/* Trust Label */}
            <div className="flex items-center justify-center lg:justify-start space-x-2 text-sm text-slate-500 dark:text-slate-400">
              <CheckCircleIcon className="w-4 h-4 text-green-500" />
              <span>
                Telah membantu ratusan siswa lolos UI (Reguler, Paralel, KKI)
              </span>
            </div>
          </div>

          {/* --- BAGIAN KANAN: VISUAL & MOCKUP --- */}
          <div className="relative order-1 lg:order-2 flex justify-center lg:justify-end">
            {/* Main Image Wrapper */}
            <div className="relative w-full max-w-md lg:max-w-full aspect-4/5 lg:aspect-square rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white dark:border-slate-800">
              <Image
                src="/images/hero/SIMAK_UI.webp"
                // SEO Alt Text Dynamic
                alt={`Siswa belajar persiapan SIMAK UI di ${cityName}`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover hover:scale-105 transition-transform duration-700"
              />

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent"></div>
            </div>

            {/* Floating Card 1: UI Acceptance Badge */}
            <div className="absolute top-10 -left-6 md:-left-12 lg:-left-16 p-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-2xl shadow-xl border border-white/20 dark:border-slate-700 animate-[bounce_3s_infinite]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center text-slate-900 font-bold text-xl shadow-lg">
                  UI
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">
                    Target
                  </p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    Jaket Kuning
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Card 2: Tutor Info */}
            <div className="absolute bottom-10 -right-4 md:-right-8 lg:-right-10 p-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-2xl shadow-xl border border-white/20 dark:border-slate-700 transform hover:-translate-y-2 transition-transform duration-300">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  {/* Avatar Placeholders */}
                  <div className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 bg-slate-200"></div>
                  <div className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 bg-slate-300"></div>
                  <div className="w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 bg-orange-500 text-white flex items-center justify-center text-xs font-bold">
                    10+
                  </div>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    Tutor Expert
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Mahasiswa & Alumni UI
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
