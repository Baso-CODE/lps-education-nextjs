import React from "react";
import Image from "next/image";

// --- DATA STRUCTURE ---
// Memisahkan data dari UI agar kode lebih bersih dan mudah dimaintain.
interface FacilityCardProps {
  title: string;
  icon: string;
  items: (string | { subtitle: string; subItems: string[] })[];
}

const facilitiesData: FacilityCardProps[] = [
  {
    title: "Fasilitas Belajar",
    icon: "/images/icon/fasilitas/fasilitas.webp",
    items: [
      "Mapping kebutuhan belajar siswa sejak awal",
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
      "Sukses masuk sekolah impian & raih prestasi",
    ],
  },
  {
    title: "Scheduling & Fleksibilitas",
    icon: "/images/icon/fasilitas/schedulling.webp",
    items: [
      "Penjadwalan dikelola Admin Scheduling khusus",
      "Waktu belajar fleksibel sesuai siswa",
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
          "Area: Jabodetabek & Sekitarnya",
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

export default function FasilitasSDSMPSMA() {
  return (
    <section className="py-20 md:py-24 bg-slate-50 dark:bg-slate-900 transition-colors duration-300 font-poppins">
      <div className="container-all mx-auto ">
        {/* --- SECTION HEADER --- */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-xs font-bold tracking-widest uppercase mb-4 shadow-sm">
            Layanan Premium
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight leading-tight">
            Fasilitas & Layanan <br className="hidden md:block" />
            <span className="text-orange-500 dark:text-orange-400">
              Les Privat SD – SMP – SMA
            </span>
          </h2>
          <p className="text-sm md:text-base text-slate-700 dark:text-slate-400 leading-relaxed">
            Program belajar yang dirancang personal, terstruktur, dan fleksibel
            untuk membantu buah hati Anda mencapai potensi akademik terbaiknya.
          </p>
        </div>

        {/* --- GRID CARDS --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-8 lg:gap-10">
          {facilitiesData.map((card, idx) => (
            <div
              key={idx}
              className="group bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col md:flex-row gap-6 items-start"
            >
              {/* Icon Wrapper */}
              <div className="shrink-0 w-16 h-16 rounded-2xl bg-orange-50 dark:bg-slate-700/50 flex items-center justify-center p-3 border border-orange-100 dark:border-slate-600 group-hover:bg-orange-100 dark:group-hover:bg-slate-700 transition-colors">
                <div className="relative w-full h-full">
                  <Image
                    src={card.icon}
                    alt={`Icon ${card.title}`}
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
                                className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed"
                              >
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
                        className="flex items-start text-sm md:text-base text-slate-600 dark:text-slate-300 leading-normal"
                      >
                        <span className="shrink-0 w-1.5 h-1.5 mt-2 rounded-full bg-orange-400 dark:bg-orange-500 mr-3"></span>
                        <span className=" text-sm md:text-md">{item}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* --- CLOSING INFO --- */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-2 bg-white dark:bg-slate-800 px-6 py-3 rounded-full shadow-sm border border-slate-200 dark:border-slate-700">
            <span className="flex w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Tersedia untuk Kurikulum Nasional & Internasional (Cambridge/IB)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
