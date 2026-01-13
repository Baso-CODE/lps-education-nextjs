import {
  CpuChipIcon,
  GlobeAltIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
interface Props {
  city: string;
}

export default function MateriLPSCPNS({ city }: Props) {
  // 2. Buat 5 Variasi Judul H2
  const titles = [
    `Materi Ujian SKD CPNS & Sekolah Kedinasan di ${city}`,
    `Kurikulum SKD CPNS & Kedinasan Terlengkap ${city}`,
    `Bocoran Materi SKD & SKB CPNS Area ${city}`,
    `Pelajari Materi Tes CPNS & ASN Khusus ${city}`,
    `Silabus Terbaru SKD CPNS & Sekolah Kedinasan ${city}`,
  ];

  // 3. Buat 5 Variasi Deskripsi Paragraf
  const descriptions = [
    `Pelajari tiga pilar utama materi yang diujikan dalam Seleksi Kompetensi Dasar (SKD) dengan kurikulum terupdate dari LPS Education khusus wilayah ${city}.`,
    `Persiapkan diri Anda di ${city} dengan menguasai materi kunci SKD. Kami menyediakan modul intensif yang dirancang untuk memaksimalkan skor Anda.`,
    `Kami menghadirkan materi terupdate untuk calon ASN di ${city}, mencakup strategi pengerjaan soal TWK, TIU, dan TKP yang sering keluar.`,
    `Modul pembelajaran komprehensif bagi peserta di ${city}. Pahami pola soal terbaru agar lebih siap menghadapi ujian CAT yang sebenarnya.`,
    `Dapatkan keunggulan kompetitif dengan materi SKD di ${city} yang disusun oleh praktisi berpengalaman. Fokus pada pemahaman konsep, bukan sekadar menghafal.`,
  ];

  const index = city.length % titles.length;

  const dynamicTitle = titles[index];
  const dynamicDesc = descriptions[index];

  const materials = [
    {
      title: "Tes Intelegensi Umum (TIU)",
      description: `Menguji kemampuan analisis, logika, numerik, serta pemahaman verbal peserta di ${city} untuk mengukur kecerdasan umum.`,
      icon: CpuChipIcon,
    },
    {
      title: "Tes Wawasan Kebangsaan (TWK)",
      description: `Mengukur pengetahuan kebangsaan, sejarah, serta pemahaman nilai dasar NKRI bagi calon abdi negara di ${city}.`,
      icon: GlobeAltIcon,
    },
    {
      title: "Tes Karakteristik Pribadi (TKP)",
      description: `Menilai sikap, perilaku, dan kepribadian yang relevan dengan pelayanan publik di lingkungan kerja ${city}.`,
      icon: UserGroupIcon,
    },
  ];
  return (
    <section className="py-16 md:py-20 bg-white dark:bg-slate-950 transition-colors duration-300 container-all font-poppins">
      <div className=" mx-auto ">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <span className="text-orange-500 dark:text-orange-400 font-semibold tracking-wider uppercase text-sm mb-2 block">
            Materi Pembelajaran
          </span>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-slate-100 leading-tight">
            {dynamicTitle}
          </h2>

          {/* Dynamic Description */}
          <p className="mt-4 text-slate-700 dark:text-slate-400 max-w-4xl mx-auto text-md md:text-base">
            {dynamicDesc}
          </p>
        </div>

        {/* Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {materials.map((item, index) => (
            <div
              key={index}
              className="group bg-white dark:bg-slate-900 rounded-2xl p-6 md:p-8 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              {/* Icon Container */}
              <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-orange-50 dark:bg-orange-900/20 text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                <item.icon className="w-8 h-8" aria-hidden="true" />
              </div>

              {/* Content */}
              <h3 className="text-base md:text-lg font-bold text-slate-800 dark:text-white mb-3 group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors duration-300">
                {item.title}
              </h3>

              <p className="text-sm md:text-[0.95rem] leading-relaxed text-slate-700 dark:text-slate-400">
                {item.description}
              </p>

              {/* Optional Decoration Line */}
              <div className="mt-6 w-12 h-1 bg-slate-100 dark:bg-slate-800 group-hover:bg-orange-500 transition-all duration-300 rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
