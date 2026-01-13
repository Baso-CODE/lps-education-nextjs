import Image from "next/image";

interface Props {
  city?: string;
}

interface FacilityCardProps {
  title: string;
  icon: string;
  items: (string | { subtitle: string; subItems: string[] })[];
}

export default function FasilitasPascaSarjana({ city }: Props) {
  // Fallback nama kota
  const cityName = city || "Indonesia";

  // ---------------------------------------------------------
  // 1. STRATEGI ANTI-DUPLIKAT (5 VARIASI HEADER)
  // ---------------------------------------------------------
  const headerVariations = [
    {
      badge: "Layanan Premium",
      titleStart: "Fasilitas & Sistem Belajar",
      titleHighlight: "Pascasarjana LPS",
      desc: `Pendampingan akademik profesional bagi mahasiswa di ${cityName}. Dirancang khusus untuk mendukung kesuksesan studi lanjut S2 & S3 Anda.`,
    },
    {
      badge: "Postgraduate Program",
      titleStart: "Bimbingan Tesis & Disertasi",
      titleHighlight: `Area ${cityName}`,
      desc: `Kami hadir di ${cityName} dengan fasilitas riset lengkap. Dapatkan mentor akademis yang tepat untuk mempercepat penyelesaian studi pascasarjana Anda.`,
    },
    {
      badge: "Academic Excellence",
      titleStart: "Program Sukses",
      titleHighlight: "Masuk S2 & S3",
      desc: `Fasilitas belajar eksklusif untuk persiapan SIMAK UI, UM UGM, dan TPA Bappenas. Tingkatkan peluang lolos seleksi bersama tutor ahli kami di ${cityName}.`,
    },
    {
      badge: "Research Partner",
      titleStart: "Konsultasi Akademik",
      titleHighlight: "Jenjang Master & Doktor",
      desc: `Solusi bagi mahasiswa pascasarjana ${cityName} yang sibuk. Jadwal fleksibel dan metode bimbingan personal untuk jurnal internasional dan tugas akhir.`,
    },
    {
      badge: "Study Support",
      titleStart: "Layanan Edukasi",
      titleHighlight: "Profesional",
      desc: `Dukungan penuh untuk ambisi akademik Anda di ${cityName}. Dari persiapan TOEFL Pascasarjana hingga publikasi ilmiah, kami siap membantu.`,
    },
  ];

  // Logic pemilihan variasi (Konsisten berdasarkan panjang string kota)
  const seed = city ? city.length : 0;
  const index = seed % headerVariations.length;
  const content = headerVariations[index];

  // ---------------------------------------------------------
  // 2. DYNAMIC DATA (INJECT CITY NAME)
  // ---------------------------------------------------------
  const facilitiesData: FacilityCardProps[] = [
    {
      title: "Fasilitas Akademik",
      icon: "/images/icon/fasilitas/fasilitas.webp",
      items: [
        `Mapping kebutuhan riset mahasiswa ${cityName}`,
        "Bimbingan Tesis & Disertasi intensif",
        "Konsultasi Jurnal Internasional (Scopus)",
        "Akses bank soal TPA & TOEFL Pascasarjana",
        "Evaluasi progress & feedback berkala",
      ],
    },
    {
      title: "Target Pembelajaran",
      icon: "/images/icon/fasilitas/target.webp",
      items: [
        "Lolos seleksi S2/S3 (SIMAK UI, UM UGM, dll)",
        "Penguasaan TPA Bappenas & TOEFL/IELTS",
        "Penyelesaian Proposal Tesis/Disertasi tepat waktu",
        "Publikasi Jurnal Ilmiah bereputasi",
        "Peningkatan kemampuan analisis riset",
      ],
    },
    {
      title: "Sistem Penjadwalan",
      icon: "/images/icon/fasilitas/schedulling.webp",
      items: [
        "Jadwal fleksibel (Weekend/After Office Hour)",
        `Reschedule mudah via Admin Khusus ${cityName}`,
        "Durasi sesi efektif 90–120 menit",
        "Sistem kuota pertemuan sesuai target",
        "Garansi kecocokan tutor (bisa ganti)",
      ],
    },
    {
      title: "Lokasi & Metode Belajar",
      icon: "/images/icon/fasilitas/location.webp",
      items: [
        {
          subtitle: "Privat Offline (Tatap Muka)",
          subItems: [
            "Lokasi fleksibel (Rumah, Kantor, Cafe)",
            `Area Layanan: ${cityName} & Sekitarnya`, // Inject City
          ],
        },
        {
          subtitle: "Privat Online (Interaktif)",
          subItems: [
            "Via Zoom / GMeet Premium",
            "Jangkauan Nasional & Luar Negeri",
          ],
        },
      ],
    },
  ];

  return (
    <section className="py-20 md:py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 font-poppins">
      <div className="container-all mx-auto">
        {/* --- SECTION HEADER --- */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block py-1.5 px-4 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 text-xs font-bold tracking-widest uppercase mb-4 border border-orange-200 dark:border-orange-800/50">
            {content.badge}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mb-4 leading-tight tracking-tight px-4">
            {content.titleStart} <br className="hidden md:block" />
            <span className="text-orange-600 dark:text-orange-500">
              {content.titleHighlight}
            </span>
          </h2>
          <p className="text-sm md:text-md text-slate-600 dark:text-slate-400 leading-relaxed px-4">
            {content.desc}
          </p>
        </div>

        {/* --- GRID CARDS --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 px-4">
          {facilitiesData.map((card, idx) => (
            <div
              key={idx}
              className="group bg-white dark:bg-slate-900 rounded-2xl p-4 lg:p-6 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
              {/* Icon Wrapper */}
              <div className="shrink-0 w-14 h-14 rounded-xl bg-orange-50 dark:bg-slate-800 flex items-center justify-center p-3 border border-orange-100 dark:border-slate-700 mb-6 group-hover:bg-orange-100 dark:group-hover:bg-slate-700 transition-colors">
                <div className="relative w-full h-full">
                  <Image
                    src={card.icon}
                    // SEO Alt Text
                    alt={`Icon ${card.title} Pascasarjana ${cityName}`}
                    fill
                    sizes="56px"
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Card Title */}
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                {card.title}
              </h3>

              {/* Card List */}
              <ul className="space-y-2 grow">
                {card.items.map((item, subIdx) => {
                  // Handling Nested List (Khusus Lokasi Belajar)
                  if (typeof item === "object") {
                    return (
                      <li key={subIdx} className="mt-4 first:mt-0">
                        <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-2 flex items-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mr-2"></span>
                          {item.subtitle}
                        </h4>
                        <ul className="ml-3 space-y-2 border-l-2 border-slate-100 dark:border-slate-700 pl-3">
                          {item.subItems.map((sub, sIdx) => (
                            <li
                              key={sIdx}
                              className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                              {sub}
                            </li>
                          ))}
                        </ul>
                      </li>
                    );
                  }

                  // Standard List Item
                  return (
                    <li
                      key={subIdx}
                      className="flex items-start text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      <span className="shrink-0 w-1.5 h-1.5 mt-2 rounded-full bg-orange-400 dark:bg-orange-500 mr-3"></span>
                      <span>{item}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* --- OPTIONAL FOOTER --- */}
        <div className="mt-16 text-center px-4">
          <div className="inline-flex items-center space-x-2 bg-white dark:bg-slate-900 px-6 py-3 rounded-full shadow-sm border border-slate-200 dark:border-slate-800">
            <span className="flex w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Tersedia bimbingan khusus untuk semua jurusan Pascasarjana di{" "}
              {cityName}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
