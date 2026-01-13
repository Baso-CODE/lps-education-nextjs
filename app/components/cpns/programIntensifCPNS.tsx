import {
  BookOpenIcon,
  ChartBarIcon,
  CheckCircleIcon,
  ComputerDesktopIcon,
  DocumentCheckIcon,
  PuzzlePieceIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";

interface Props {
  city: string;
}

export default function ProgramIntensifCPNS({ city }: Props) {
  const titles = [
    `Program Intensif CPNS Terbaik di ${city}`,
    `Bimbingan Belajar SKD & SKB Khusus Area ${city}`,
    `Persiapan Tes ASN & Kedinasan di ${city}`,
  ];

  const index = city.length % titles.length;
  const dynamicTitle = titles[index];
  return (
    <section className="py-16 lg:py-24 bg-white dark:bg-slate-950 transition-colors duration-300 font-poppins">
      <div className="container-all mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* BAGIAN KIRI: KONTEN TEKS (7 Kolom) */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            {/* Heading */}
            <div className="space-y-2">
              <span className="inline-block py-1 px-3 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-sm font-semibold tracking-wide">
                Program Unggulan
              </span>
              <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 leading-tight">
                {dynamicTitle}
              </h2>
            </div>

            <p className="text-sm md:text-md text-slate-800 dark:text-slate-400 leading-relaxed">
              Program Intensif ini didesain khusus bagi peserta yang serius
              ingin menembus seleksi CPNS. Kami menyediakan metode belajar
              fleksibel, baik secara{" "}
              <strong className="text-slate-900 dark:text-white">
                Offline (Tatap Muka)
              </strong>{" "}
              maupun{" "}
              <strong className="text-slate-900 dark:text-white">Online</strong>
              , untuk memastikan Anda siap menghadapi persaingan yang ketat.
            </p>

            <p className="text-sm md:text-md text-slate-800 dark:text-slate-400 leading-relaxed">
              Persiapan tidak hanya soal akademik. Kami juga membimbing siswa
              memastikan kelengkapan administrasi pendaftaran agar tidak gugur
              sebelum bertanding. Bagi peserta yang lolos tahap SKD, program
              berlanjut ke persiapan tes SKB (Seleksi Kompetensi Bidang) sesuai
              formasi jabatan yang diambil.
            </p>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-start space-x-4">
                <ComputerDesktopIcon className="w-8 h-8 text-orange-500 shrink-0" />
                <div>
                  <h3 className="text-md md:text-base font-semibold text-slate-900 dark:text-white mb-2">
                    Simulasi CAT & Asesmen Terukur
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Siswa LPS Education difasilitasi dengan{" "}
                    <span className="font-medium text-orange-500">
                      Tryout Online berstandar CAT
                    </span>{" "}
                    dan asesmen berkala. Ini memungkinkan Anda mengetahui jenis
                    soal yang sering muncul serta memantau progres belajar dan
                    kelemahan materi secara spesifik.
                  </p>
                </div>
              </div>
            </div>
            {/* List Fitur Utama */}
            <ul className="grid sm:grid-cols-2 gap-4 pt-4">
              {[
                "Privat Offline & Online",
                "Materi SKD Terupdate",
                "Bimbingan Administrasi",
                "Laporan Progres Belajar",
              ].map((item, index) => (
                <li key={index} className="flex items-center space-x-3">
                  <CheckCircleIcon className="w-5 h-5 text-orange-500" />
                  <span className="text-slate-800 dark:text-slate-200 text-sm md:text-md font-medium">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* BAGIAN KANAN: INFO CARD (5 Kolom) */}
          <div className="lg:col-span-5 w-full">
            <div className="sticky top-8 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border-t-4 border-orange-500 overflow-hidden">
              {/* Card Header */}
              <div className="p-6 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center space-x-3 mb-2">
                  <DocumentCheckIcon className="w-6 h-6 text-orange-500" />
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                    Struktur Materi SKD
                  </h3>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Total 110 Soal Pilihan Ganda
                </p>
              </div>

              {/* Card Content - List Materi */}
              <div className="p-6 space-y-6">
                {/* Item 1: TWK */}
                <div className="flex items-start group">
                  <div className="shrink-0 p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg group-hover:bg-orange-100 transition-colors">
                    <BookOpenIcon className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div className="ml-4">
                    <p className="text-lg font-semibold text-slate-900 dark:text-white">
                      TWK{" "}
                      <span className="text-sm font-normal text-slate-500 ml-1">
                        (Tes Wawasan Kebangsaan)
                      </span>
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      Nasionalisme, integritas, bela negara, pilar negara.
                    </p>
                    <div className="mt-2 inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300">
                      30 Soal
                    </div>
                  </div>
                </div>

                {/* Item 2: TIU */}
                <div className="flex items-start group">
                  <div className="shrink-0 p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg group-hover:bg-orange-100 transition-colors">
                    <PuzzlePieceIcon className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div className="ml-4">
                    <p className="text-lg font-semibold text-slate-900 dark:text-white">
                      TIU{" "}
                      <span className="text-sm font-normal text-slate-500 ml-1">
                        (Tes Intelegensi Umum)
                      </span>
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      Verbal, numerik, dan logika figural.
                    </p>
                    <div className="mt-2 inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300">
                      35 Soal
                    </div>
                  </div>
                </div>

                {/* Item 3: TKP */}
                <div className="flex items-start group">
                  <div className="shrink-0 p-2 bg-orange-50 dark:bg-orange-900/20 rounded-lg group-hover:bg-orange-100 transition-colors">
                    <UserGroupIcon className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div className="ml-4">
                    <p className="text-lg font-semibold text-slate-900 dark:text-white">
                      TKP{" "}
                      <span className="text-sm font-normal text-slate-500 ml-1">
                        (Tes Karakteristik Pribadi)
                      </span>
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      Pelayanan publik, jejaring kerja, sosial budaya.
                    </p>
                    <div className="mt-2 inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300">
                      45 Soal
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="bg-slate-50 dark:bg-slate-800/50 p-4 border-t border-slate-100 dark:border-slate-800 text-center">
                <div className="flex items-center justify-center space-x-2 text-sm font-medium text-orange-600 dark:text-orange-400">
                  <ChartBarIcon className="w-4 h-4" />
                  <span>Passing Grade sesuai Permenpan RB</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
