import Image from "next/image";

const facilitiesData = [
  {
    title: "Fasilitas Akademik",
    icon: "/images/icon/fasilitas/fasilitas.webp",
    items: [
      "Mapping kebutuhan riset & akademik",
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
      "Reschedule mudah via Admin Khusus",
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
          "Area: Jabodetabek & Sekitarnya",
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

export default function FasilitasPascaSarjana() {
  return (
    <section className="py-20 md:py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 font-poppins">
      <div className="container-all mx-auto">
        {/* --- SECTION HEADER --- */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block py-1.5 px-4 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 text-xs font-bold tracking-widest uppercase mb-4 border border-orange-200 dark:border-orange-800/50">
            Layanan Premium
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mb-4 leading-tight tracking-tight">
            Fasilitas & Sistem Belajar <br className="hidden md:block" />
            <span className="text-orange-600 dark:text-orange-500">
              Pascasarjana LPS Education
            </span>
          </h2>
          <p className="text-sm md:text-md  text-slate-600 dark:text-slate-400 leading-relaxed">
            Pendampingan akademik profesional yang dirancang khusus untuk
            mendukung kesuksesan studi lanjut S2 & S3 Anda.
          </p>
        </div>

        {/* --- GRID CARDS --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 ">
          {facilitiesData.map((card, idx) => (
            <div
              key={idx}
              className="group bg-white dark:bg-slate-900 rounded-2xl p-4 lg:p-6 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
            >
              {/* Icon Wrapper */}
              <div className="shrink-0 w-14 h-14 rounded-xl bg-orange-50 dark:bg-slate-800 flex items-center justify-center p-3 border border-orange-100 dark:border-slate-700 mb-6 group-hover:bg-orange-100 dark:group-hover:bg-slate-700 transition-colors">
                <div className="relative w-full h-full">
                  <Image
                    src={card.icon}
                    alt={`Icon ${card.title}`}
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
                              className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed"
                            >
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
                      className="flex items-start text-sm text-slate-600 dark:text-slate-400 leading-relaxed"
                    >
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
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-2 bg-white dark:bg-slate-900 px-6 py-3 rounded-full shadow-sm border border-slate-200 dark:border-slate-800">
            <span className="flex w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Tersedia bimbingan khusus untuk semua jurusan Pascasarjana
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
