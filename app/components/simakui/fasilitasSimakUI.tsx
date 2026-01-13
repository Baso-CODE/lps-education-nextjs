import Image from "next/image";

interface Props {
  city?: string;
}

interface FacilityCard {
  title: string;
  icon: string;
  items: (string | { subtitle: string; subItems: string[] })[];
}

export default function FasilitasSimakUI({ city }: Props) {
  // Fallback jika city tidak ada (misal di halaman home utama)
  const cityName = city || "Jabodetabek";

  // ---------------------------------------------------------
  // 1. STRATEGI ANTI-DUPLIKAT (VARIASI HEADER)
  // ---------------------------------------------------------

  const headerVariations = [
    {
      title: "Fasilitas & Sistem Belajar",
      highlight: "Les Privat SIMAK UI",
      desc: `Dirancang khusus dengan pendekatan personal untuk membantu siswa di ${cityName} memahami materi lebih dalam dan lolos seleksi.`,
    },
    {
      title: "Keunggulan Program",
      highlight: `Persiapan SIMAK UI ${cityName}`,
      desc: `Kami menghadirkan ekosistem belajar yang kondusif dan terstruktur untuk memaksimalkan potensi akademik siswa dari ${cityName}.`,
    },
    {
      title: "Fitur Layanan Premium",
      highlight: "Bimbingan Masuk UI",
      desc: `Dapatkan akses ke modul prediktif dan pengajar terbaik UI langsung ke rumah Anda di ${cityName} atau via daring.`,
    },
    {
      title: "Metode & Fasilitas",
      highlight: `Eksklusif Siswa ${cityName}`,
      desc: `Strategi belajar yang adaptif menyesuaikan target jurusan dan kemampuan dasar siswa, didukung sistem monitoring berkala.`,
    },
    {
      title: "Mengapa Memilih Kami",
      highlight: `Sebagai Partner Belajar di ${cityName}`,
      desc: `Kombinasi kurikulum terupdate, fleksibilitas jadwal, dan garansi kualitas pengajar untuk persiapan SIMAK UI yang optimal.`,
    },
  ];

  // Logic pemilihan variasi (Konsisten berdasarkan panjang string kota)
  const seed = city ? city.length : 0;
  const index = seed % headerVariations.length;
  const content = headerVariations[index];

  // ---------------------------------------------------------
  // 2. DYNAMIC DATA (INJECT CITY NAME)
  // ---------------------------------------------------------
  // Data kita pindahkan ke dalam component agar bisa mengakses variabel `cityName`

  const facilitiesData: FacilityCard[] = [
    {
      title: "Fasilitas Unggulan",
      icon: "/images/icon/fasilitas/fasilitas.webp",
      items: [
        `Mapping kebutuhan belajar siswa ${cityName} sejak awal`,
        "Kegiatan belajar privat terprogram & intensif",
        "Pengajar berkualitas dari UI & PTN Terbaik",
        "Modul Belajar Prediktif & Drilling Soal SIMAK",
        "Bimbingan strategi belajar efektif & efisien",
        "Progress report & evaluasi berkala untuk orang tua",
      ],
    },
    {
      title: "Target Belajar",
      icon: "/images/icon/fasilitas/target.webp",
      items: [
        "Implementasi model belajar sesuai hasil mapping",
        "Penguasaan strategi pengerjaan soal SIMAK UI",
        "Peningkatan kecepatan & ketepatan menjawab",
        "Kesiapan mental menghadapi ujian ketat",
        "Sukses masuk UI sesuai jurusan impian",
      ],
    },
    {
      title: "Scheduling & Fleksibilitas",
      icon: "/images/icon/fasilitas/schedulling.webp",
      items: [
        `Penjadwalan dikelola Admin Scheduling khusus area ${cityName}`,
        "Waktu belajar fleksibel menyesuaikan siswa",
        "Reschedule mudah & cepat via admin",
        "Durasi belajar efektif 1,5 - 2 jam/sesi",
        "Frekuensi pertemuan dapat disesuaikan target",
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
            `Jangkauan: ${cityName} & Sekitarnya`, // INJECT CITY DISINI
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
            Layanan Premium
          </span>

          {/* Dynamic Title */}
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight leading-tight px-4">
            {content.title} <br className="hidden md:block" />
            <span className="text-orange-500 dark:text-orange-400">
              {content.highlight}
            </span>
          </h2>

          {/* Dynamic Description */}
          <p className="text-md md:text-[0.95rem] text-slate-600 dark:text-slate-400 leading-relaxed px-4">
            {content.desc}
          </p>
        </div>

        {/* --- GRID CARDS --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-8 lg:gap-10 px-4">
          {facilitiesData.map((card, idx) => (
            <div
              key={idx}
              className="group bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col md:flex-row gap-6 items-start">
              {/* Icon Wrapper */}
              <div className="shrink-0 w-16 h-16 rounded-2xl bg-orange-50 dark:bg-slate-700/50 flex items-center justify-center p-3 border border-orange-100 dark:border-slate-600">
                <div className="relative w-full h-full">
                  <Image
                    src={card.icon}
                    alt={`Icon ${card.title} di ${cityName}`} // SEO Alt Text
                    fill
                    sizes="64px"
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Card Content */}
              <div className="flex-1 w-full">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-5 group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors">
                  {card.title}
                </h3>

                <ul className="space-y-1">
                  {card.items.map((item, subIdx) => {
                    if (typeof item === "object") {
                      return (
                        <li key={subIdx} className="mt-2 first:mt-0">
                          <h4 className="text-md md:text-[0.95rem] font-bold text-slate-800 dark:text-slate-200 mb-2 flex items-center">
                            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mr-2"></span>
                            {item.subtitle}
                          </h4>
                          <ul className="ml-4 space-y-1 border-l-2 border-slate-100 dark:border-slate-700 pl-3">
                            {item.subItems.map((sub, sIdx) => (
                              <li
                                key={sIdx}
                                className="text-md md:text-[0.95rem] text-slate-600 dark:text-slate-400 leading-relaxed">
                                {sub}
                              </li>
                            ))}
                          </ul>
                        </li>
                      );
                    }

                    // Item list biasa
                    return (
                      <li
                        key={subIdx}
                        className="flex items-start text-md md:text-[0.95rem] text-slate-700 dark:text-slate-300 leading-relaxed">
                        <span className="shrink-0 w-1.5 h-1.5 mt-1 rounded-full bg-orange-400 dark:bg-orange-500 mr-3"></span>
                        <span className="text-md md:text-[0.95rem]">
                          {item}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* --- CLOSING BANNER --- */}
        <div className="mt-16 text-center px-4">
          <div className="inline-flex items-center space-x-2 bg-white dark:bg-slate-800 px-6 py-3 rounded-full shadow-sm border border-slate-200 dark:border-slate-700">
            <span className="flex w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Jadwal belajar di {cityName} sepenuhnya menyesuaikan kebutuhan
              siswa.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
