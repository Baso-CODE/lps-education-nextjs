import {
  CalendarDaysIcon,
  ChatBubbleLeftRightIcon,
  CheckCircleIcon,
  ClipboardDocumentCheckIcon,
  MapPinIcon,
  TrophyIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";

interface Props {
  city?: string;
}

export default function FasilitasOSN({ city }: Props) {
  // Fallback nama kota
  const cityName = city || "Indonesia";

  // ---------------------------------------------------------
  // 1. STRATEGI ANTI-DUPLIKAT (5 VARIASI HEADER)
  // ---------------------------------------------------------
  const headerVariations = [
    {
      badge: "Fasilitas Unggulan",
      titleStart: "Fasilitas Program Privat",
      titleHighlight: "OSN & Olimpiade",
      desc: `Kami menyediakan ekosistem belajar kompetitif bagi siswa ${cityName}. Maksimalkan potensi putra-putri Anda dalam menghadapi persaingan olimpiade sains nasional maupun internasional.`,
    },
    {
      badge: "Olimpiade Sains Nasional",
      titleStart: "Bimbingan Juara",
      titleHighlight: `Siswa ${cityName}`,
      desc: `Program intensif dengan fasilitas lengkap. Mentor juara kami di ${cityName} siap membimbing siswa SD, SMP, dan SMA meraih medali emas.`,
    },
    {
      badge: "Science Competition",
      titleStart: "Persiapan Kompetisi",
      titleHighlight: "Sains & Matematika",
      desc: `Dukungan akademik totalitas untuk pelajar berprestasi di ${cityName}. Dapatkan akses ke bank soal level internasional dan strategi pengerjaan soal HOTS.`,
    },
    {
      badge: "Elite Program",
      titleStart: "Pelatihan OSN",
      titleHighlight: "Eksklusif & Terarah",
      desc: `Metode pelatihan 1-on-1 yang terbukti efektif. Kami menghadirkan suasana belajar kondusif di rumah Anda di ${cityName} untuk fokus mengejar target medali.`,
    },
    {
      badge: "Champion Mentor",
      titleStart: "Fasilitas Belajar",
      titleHighlight: "Calon Juara",
      desc: `Investasi terbaik untuk prestasi akademik anak. Bergabunglah dengan program pembinaan olimpiade LPS Education khusus area ${cityName}.`,
    },
  ];

  // Logic pemilihan variasi (Konsisten berdasarkan panjang string kota)
  const seed = city ? city.length : 0;
  const index = seed % headerVariations.length;
  const content = headerVariations[index];

  // ---------------------------------------------------------
  // 2. DYNAMIC DATA (INJECT CITY NAME)
  // ---------------------------------------------------------
  const facilitiesData = [
    {
      title: "Fasilitas Akademik",
      icon: ClipboardDocumentCheckIcon,
      items: [
        `Mapping kebutuhan belajar siswa ${cityName} (Gap Analysis)`,
        "Program privat intensif & terstruktur",
        "Mentor Juara OSN dari UI & PTN Terbaik",
        "Akses Bank Soal OSN/Olimpiade Internasional",
        "Progress report & evaluasi performa berkala",
      ],
    },
    {
      title: "Target & Strategi",
      icon: TrophyIcon,
      items: [
        "Penguasaan materi High Order Thinking Skills (HOTS)",
        "Strategi kompetisi OSN, IMO, ISO, & SEAMO",
        "Peningkatan mental juara & kepercayaan diri",
        "Simulasi ujian dengan limitasi waktu nyata",
        `Target lolos seleksi mewakili ${cityName} ke Nasional`,
      ],
    },
    {
      title: "Sistem Penjadwalan",
      icon: CalendarDaysIcon,
      items: [
        "Jadwal fleksibel (disesuaikan agenda sekolah)",
        `Dikelola oleh Admin Scheduling khusus ${cityName}`,
        "Durasi sesi optimal (90 - 120 menit)",
        "Reschedule mudah jika siswa berhalangan",
        "Garansi ganti pengajar jika tidak cocok",
      ],
    },
    {
      title: "Lokasi & Metode",
      icon: MapPinIcon,
      items: [
        {
          subtitle: "Privat Offline (Guru ke Rumah)",
          subItems: [
            "Tatap muka eksklusif 1-on-1",
            `Area Layanan: ${cityName} & Sekitarnya`,
          ],
        },
        {
          subtitle: "Privat Online (Interaktif)",
          subItems: [
            "Via Zoom/GMeet + Virtual Whiteboard",
            "Jangkauan Seluruh Indonesia & Luar Negeri",
          ],
        },
      ],
    },
  ];

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 font-poppins">
      <div className="container-all mx-auto">
        {/* --- 1. SECTION HEADER (SEO FOCUSED) --- */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 text-xs font-bold tracking-widest uppercase mb-4 border border-orange-200 dark:border-orange-800">
            {content.badge}
          </span>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight px-4">
            {content.titleStart} <br />
            <span className="text-orange-600 dark:text-orange-500">
              {content.titleHighlight}
            </span>
          </h2>
          <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed px-4">
            {content.desc}
          </p>
        </div>

        {/* --- 2. CARD GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 px-4">
          {facilitiesData.map((card, idx) => (
            <div
              key={idx}
              className="group bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full">
              {/* Icon Wrapper */}
              <div className="shrink-0 w-14 h-14 rounded-xl bg-orange-50 dark:bg-slate-800 flex items-center justify-center text-orange-600 dark:text-orange-400 mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300">
                <card.icon className="w-8 h-8" />
              </div>

              {/* Card Title */}
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                {card.title}
              </h3>

              {/* List Items */}
              <ul className="space-y-2 grow">
                {card.items.map((item, subIdx) => {
                  // Logic untuk Nested List (Card Lokasi)
                  if (typeof item === "object") {
                    return (
                      <li key={subIdx} className="mt-4 first:mt-0">
                        <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-2 flex items-center">
                          <span className="w-2 h-2 rounded-full bg-orange-500 mr-2"></span>
                          {item.subtitle}
                        </h4>
                        <ul className="ml-3 space-y-2 border-l-2 border-orange-100 dark:border-slate-700 pl-3">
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

                  // Logic untuk List Biasa
                  return (
                    <li
                      key={subIdx}
                      className="flex items-start text-sm text-slate-600 dark:text-slate-400 leading-relaxed group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors">
                      <CheckCircleIcon className="w-5 h-5 text-orange-400 dark:text-orange-600 mr-3 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* --- 3. LEAD CONVERSION AREA (CTA) --- */}
        <div className="mt-20 relative rounded-3xl overflow-hidden bg-orange-50 dark:bg-slate-800/50 border border-orange-100 dark:border-slate-700 p-8 md:p-12 text-center mx-4 md:mx-0">
          {/* Decorative Pattern */}
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-orange-200/50 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-orange-200/50 rounded-full blur-3xl"></div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Siap Mempersiapkan Prestasi OSN Putra/Putri Anda?
            </h3>
            <p className="text-slate-600 dark:text-slate-300 mb-8 text-base">
              Konsultasikan target olimpiade dan dapatkan rancangan kurikulum
              personal dari Konsultan Akademik kami di {cityName}.
            </p>
            <Link prefetch={false}
              href={`https://wa.me/6285887562039?text=Halo%20Admin,%20saya%20orang%20tua%20dari%20${cityName}%20ingin%20konsultasi%20program%20OSN.`}
              target="_blank"
              className="inline-flex items-center justify-center px-8 py-4 text-md font-bold text-white transition-all duration-300 bg-orange-600 rounded-full shadow-lg shadow-orange-500/25 hover:bg-orange-700 hover:shadow-orange-500/50 hover:-translate-y-1">
              <ChatBubbleLeftRightIcon className="w-5 h-5 mr-2" />
              Konsultasi Program OSN
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
