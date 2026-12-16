import {
  AcademicCapIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";

interface HeroPascasarjanaProps {
  city?: string;
  csNumber?: string;
}

export default function HeroPascasarjana({
  city,
  csNumber = "6285887562039",
}: HeroPascasarjanaProps) {
  // Fallback nama kota
  const cityName = city || "Indonesia";

  // ---------------------------------------------------------
  // 1. STRATEGI ANTI-DUPLIKAT (5 VARIASI HEADER)
  // ---------------------------------------------------------
  const headerVariations = [
    {
      badge: "Program Pascasarjana",
      titleTop: "Les Privat & Bimbingan",
      titleHighlight: "Akademik S2 & S3",
      desc: `Solusi pendampingan akademik profesional untuk mahasiswa Pascasarjana di ${cityName}. Mulai dari persiapan masuk, pendalaman materi perkuliahan, hingga bimbingan intensif Tesis & Disertasi.`,
    },
    {
      badge: "Graduate Study Support",
      titleTop: "Konsultan Akademik",
      titleHighlight: "Tesis & Disertasi",
      desc: `Jangan biarkan studi lanjut Anda terhambat. Kami menyediakan mentor S3 berpengalaman di ${cityName} untuk membimbing riset dan publikasi jurnal internasional Anda.`,
    },
    {
      badge: "Master & Doctoral Program",
      titleTop: "Sukses Kuliah",
      titleHighlight: "Pascasarjana",
      desc: `Partner terbaik untuk mahasiswa S2/S3 di ${cityName}. Dapatkan bimbingan statistik, metodologi penelitian, dan review jurnal bersama praktisi akademis terpercaya.`,
    },
    {
      badge: "Advanced Learning",
      titleTop: "Privat Mahasiswa",
      titleHighlight: "Jenjang S2 & S3",
      desc: `Layanan les privat eksklusif di ${cityName}. Fokus pada penguasaan materi kuliah lanjutan dan persiapan ujian kualifikasi doktoral dengan jadwal fleksibel.`,
    },
    {
      badge: "Academic Mentoring",
      titleTop: "Bimbingan Riset",
      titleHighlight: "& Publikasi Ilmiah",
      desc: `Tingkatkan kualitas penelitian Anda. Mentor kami di ${cityName} siap mendampingi proses penulisan dari proposal hingga submit jurnal bereputasi (Scopus/Sinta).`,
    },
  ];

  // Logic pemilihan variasi (Konsisten berdasarkan panjang karakter kota)
  const seed = city ? city.length : 0;
  const index = seed % headerVariations.length;
  const content = headerVariations[index];

  // ---------------------------------------------------------
  // 2. DATA STATIC & HELPER
  // ---------------------------------------------------------

  const benefits = [
    "Pendampingan Dosen & Tutor S3",
    "Fokus Tesis, Disertasi & Jurnal",
    "Statistik & Metodologi Penelitian",
    "Jadwal Fleksibel (Online/Offline)",
  ];

  // Link WA Dinamis
  const waLink = `https://wa.me/${csNumber}?text=Halo%20LPS%20Education,%20saya%20dari%20*${cityName}*%20tertarik%20konsultasi%20Program%20Pascasarjana.`;

  return (
    <section className="relative w-full overflow-hidden bg-white dark:bg-slate-950 transition-colors duration-300 font-poppins ">
      {/* --- BACKGROUND DECORATION --- */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-150 h-150 bg-orange-50 dark:bg-orange-900/10 rounded-full blur-[100px] pointer-events-none opacity-60"></div>
      <div className="absolute bottom-0 left-0 translate-y-24 -translate-x-24 w-150 h-150 bg-slate-100 dark:bg-slate-900/30 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="container-all mx-auto  mt-8 py-20 lg:py-28 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* --- LEFT COLUMN: TEXT CONTENT --- */}
          <div className="flex flex-col justify-center order-2 lg:order-1">
            {/* Badge Kategori */}
            <div className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800/50 text-orange-700 dark:text-orange-400 text-xs font-bold tracking-widest uppercase">
                <AcademicCapIcon className="w-4 h-4" />
                {content.badge}
              </span>
            </div>

            {/* Main Heading (Dynamic) */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white leading-[1.1] tracking-tight mb-6">
              {content.titleTop} <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-600 to-orange-400">
                {content.titleHighlight}
              </span>
            </h1>

            {/* Description (Dynamic) */}
            <p className="text-sm md:text-md text-slate-600 dark:text-slate-300 leading-relaxed mb-8 max-w-xl">
              {content.desc}
            </p>

            {/* Benefit Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {benefits.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircleIcon className="w-5 h-5 text-orange-500 shrink-0" />
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link prefetch={false}
                href={waLink}
                target="_blank"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-300 bg-orange-600 hover:bg-orange-700 rounded-xl shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:-translate-y-0.5">
                Konsultasi Program
                <ArrowRightIcon className="w-5 h-5 ml-2" />
              </Link>

              <Link prefetch={false}
                href="#kurikulum-pascasarjana"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl hover:border-orange-500 hover:text-orange-600 dark:hover:border-orange-400 dark:hover:text-orange-400 transition-colors">
                Lihat Kurikulum
              </Link>
            </div>

            <p className="mt-6 text-sm text-slate-500 dark:text-slate-500">
              *Tersedia untuk berbagai disiplin ilmu di {cityName} (Sains,
              Sosial, Humaniora, Teknik)
            </p>
          </div>

          {/* --- RIGHT COLUMN: VISUAL --- */}
          <div className="relative order-1 lg:order-2">
            {/* Image Wrapper */}
            <div className="relative z-10 rounded-4xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 aspect-4/5 lg:aspect-square">
              <Image
                src="/images/hero/Pascasarjana.webp"
                // SEO Alt Text Dynamic
                alt={`Bimbingan Tesis dan Disertasi Mahasiswa S2 S3 di ${cityName}`}
                fill
                priority
                className="object-cover hover:scale-105 transition-transform duration-700"
              />

              {/* Overlay linear */}
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/80 via-transparent to-transparent opacity-60"></div>

              {/* Floating Card: Research Focus */}
              <div className="absolute bottom-4 left-8 right-8 p-4 w-auto bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-xl shadow-lg border-l-4 border-orange-500">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-orange-50 dark:bg-orange-900/30 rounded-lg text-orange-600 dark:text-orange-400">
                    <DocumentTextIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-md font-bold text-slate-900 dark:text-white">
                      Research & Publication
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 leading-snug">
                      Pendampingan penulisan Jurnal Nasional & Internasional di{" "}
                      {cityName}.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Abstract Shape */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl -z-10"></div>
            <div className="absolute -bottom-5 -left-5 w-24 h-24 border-2 border-orange-200 dark:border-orange-800 rounded-full -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
