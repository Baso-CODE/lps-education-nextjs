import Image from "next/image";

// --- DATA STRUCTURE ---
interface Props {
  city?: string;
}

interface FacilityCardProps {
  title: string;
  icon: string;
  items: (string | { subtitle: string; subItems: string[] })[];
}

export default function FasilitasSDSMPSMA({ city }: Props) {
  // Fallback nama kota
  const cityName = city || "Jabodetabek";

  // ---------------------------------------------------------
  // 1. STRATEGI ANTI-DUPLIKAT (5 VARIASI HEADER)
  // ---------------------------------------------------------
  const headerVariations = [
    {
      badge: "Layanan Premium",
      titleStart: "Fasilitas & Layanan",
      titleHighlight: "Les Privat SD – SMP – SMA",
      desc: `Program belajar di ${cityName} yang dirancang personal, terstruktur, dan fleksibel untuk membantu buah hati Anda mencapai potensi akademik terbaiknya.`,
    },
    {
      badge: "Program Unggulan",
      titleStart: "Keunggulan Bimbel",
      titleHighlight: `Privat Area ${cityName}`,
      desc: `Dukung prestasi anak dengan pendampingan belajar terbaik. Kami menghadirkan guru privat berkualitas ke rumah Anda di ${cityName} untuk jenjang SD, SMP, hingga SMA.`,
    },
    {
      badge: "Academic Support",
      titleStart: "Solusi Belajar",
      titleHighlight: "Siswa Sekolah",
      desc: `Metode belajar 1-on-1 yang efektif. Pastikan putra-putri Anda di ${cityName} siap menghadapi Ulangan Harian, PTS, PAS, hingga Ujian Sekolah.`,
    },
    {
      badge: "Student Partner",
      titleStart: "Pendampingan",
      titleHighlight: "Tugas & Ujian",
      desc: `Kesulitan mengerjakan PR atau memahami materi sekolah? Tutor kami di ${cityName} siap membantu siswa memahami konsep sulit dengan cara yang menyenangkan.`,
    },
    {
      badge: "School Success",
      titleStart: "Fasilitas Belajar",
      titleHighlight: "Eksklusif & Lengkap",
      desc: `Investasi pendidikan terbaik bagi keluarga di ${cityName}. Dapatkan laporan perkembangan belajar berkala dan fleksibilitas jadwal sesuai kebutuhan anak.`,
    },
  ];

  // Logic pemilihan variasi (Konsisten berdasarkan panjang string kota)
  const seed = city ? city.length : 0;
  const index = seed % headerVariations.length;
  const content = headerVariations[index];

  // ---------------------------------------------------------
  // 2. DYNAMIC DATA (INJECT CITY NAME)
  // ---------------------------------------------------------
  // Data dipindahkan ke dalam component agar bisa akses variabel cityName
  const facilitiesData: FacilityCardProps[] = [
    {
      title: "Fasilitas Belajar",
      icon: "/images/icon/fasilitas/fasilitas.webp",
      items: [
        `Mapping kebutuhan belajar siswa ${cityName} sejak awal`,
        "Kegiatan belajar privat terprogram & intensif",
        "Pengajar berkualitas dari UI & PTN Terbaik",
        "Bimbingan strategi belajar efektif & efisien",
        "Progress report & evaluasi belajar berkala",
      ],
    },
    {
      title: "Target Belajar",
      icon: "/images/icon/fasilitas/target.webp",
      items: [
        "Implementasi model belajar sesuai hasil mapping",
        "Penguasaan strategi belajar maksimal",
        "Peningkatan kecepatan & ketepatan mengerjakan soal",
        "Siap menghadapi PR, Ulangan Harian, UTS, UAS, & UKK",
        `Sukses masuk sekolah favorit di ${cityName} & raih prestasi`,
      ],
    },
    {
      title: "Scheduling & Fleksibilitas",
      icon: "/images/icon/fasilitas/schedulling.webp",
      items: [
        `Penjadwalan dikelola Admin Scheduling area ${cityName}`,
        "Waktu belajar fleksibel sesuai agenda siswa",
        "Reschedule mudah & cepat via admin",
        "Durasi belajar efektif 1,5 - 2 jam/sesi",
        "Frekuensi pertemuan dapat disesuaikan",
        "Garansi ganti pengajar jika tidak cocok",
      ],
    },
    {
      title: "Lokasi & Metode Belajar",
      icon: "/images/icon/fasilitas/location.webp",
      items: [
        {
          subtitle: "Privat Offline (Guru ke Rumah)",
          subItems: [
            "Tatap muka langsung 1-on-1",
            `Area Layanan: ${cityName} & Sekitarnya`, // Inject City
          ],
        },
        {
          subtitle: "Privat Online Interaktif",
          subItems: [
            "Via Zoom / Google Meet Premium",
            "Jangkauan seluruh Indonesia & Luar Negeri",
          ],
        },
      ],
    },
  ];

  return (
    <section className="py-20 md:py-24 bg-slate-50 dark:bg-slate-900 transition-colors duration-300 font-poppins">
      <div className="container-all mx-auto">
        {/* --- SECTION HEADER --- */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-xs font-bold tracking-widest uppercase mb-4 shadow-sm">
            {content.badge}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight leading-tight px-4">
            {content.titleStart} <br className="hidden md:block" />
            <span className="text-orange-500 dark:text-orange-400">
              {content.titleHighlight}
            </span>
          </h2>
          <p className="text-sm md:text-base text-slate-700 dark:text-slate-400 leading-relaxed px-4">
            {content.desc}
          </p>
        </div>

        {/* --- GRID CARDS --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-8 lg:gap-10 px-4">
          {facilitiesData.map((card, idx) => (
            <div
              key={idx}
              className="group bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col md:flex-row gap-6 items-start">
              {/* Icon Wrapper */}
              <div className="shrink-0 w-16 h-16 rounded-2xl bg-orange-50 dark:bg-slate-700/50 flex items-center justify-center p-3 border border-orange-100 dark:border-slate-600 group-hover:bg-orange-100 dark:group-hover:bg-slate-700 transition-colors">
                <div className="relative w-full h-full">
                  <Image
                    src={card.icon}
                    // SEO Alt Text
                    alt={`Icon ${card.title} Les Privat ${cityName}`}
                    fill
                    sizes="64px"
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Card Content */}
              <div className="flex-1 w-full">
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                  {card.title}
                </h3>

                <ul className="space-y-2">
                  {card.items.map((item, subIdx) => {
                    if (typeof item === "object") {
                      return (
                        <li key={subIdx} className="mt-4 first:mt-0">
                          <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-2 flex items-center">
                            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mr-2"></span>
                            {item.subtitle}
                          </h4>
                          <ul className="ml-4 space-y-2 border-l-2 border-slate-100 dark:border-slate-700 pl-3">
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

                    return (
                      <li
                        key={subIdx}
                        className="flex items-start text-sm md:text-base text-slate-600 dark:text-slate-300 leading-normal">
                        <span className="shrink-0 w-1.5 h-1.5 mt-2 rounded-full bg-orange-400 dark:bg-orange-500 mr-3"></span>
                        <span className="text-sm md:text-md">{item}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* --- CLOSING INFO --- */}
        <div className="mt-16 text-center px-4">
          <div className="inline-flex items-center space-x-2 bg-white dark:bg-slate-800 px-6 py-3 rounded-full shadow-sm border border-slate-200 dark:border-slate-700">
            <span className="flex w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Tersedia untuk Kurikulum Nasional & Internasional di {cityName}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
