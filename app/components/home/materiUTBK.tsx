import { CheckBadgeIcon } from "@heroicons/react/24/solid";

export default function MateriUTBK() {
  const materiTPS = [
    "Penalaran Umum",
    "Pengetahuan Kuantitatif",
    "Pengetahuan dan Pemahaman Umum",
    "Pemahaman Bacaan dan Menulis",
  ];

  const materiLiterasi = [
    "Literasi dalam Bahasa Indonesia",
    "Literasi dalam Bahasa Inggris",
    "Penalaran Matematika",
  ];

  return (
    <section className="w-full py-16 md:py-24 font-poppins bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="container-all mx-auto">
        <h2 className="text-xl md:text-2xl font-poppins font-bold text-orange-600 dark:text-orange-500 text-center uppercase tracking-tight mb-4">
          Materi UTBK SNBT 2026
        </h2>

        <div className="max-w-4xl mx-auto mb-12">
          <p className="text-slate-900 dark:text-slate-300 text-sm md:text-base leading-relaxed text-center font-medium opacity-90">
            Materi UTBK SNBT dirancang untuk mengukur kemampuan akademis dan
            kognitif siswa melalui
            <span className="text-orange-600 dark:text-orange-400 font-bold">
              {" "}
              Tes Potensi Skolastik (TPS)
            </span>{" "}
            dan
            <span className="text-orange-600 dark:text-orange-400 font-bold">
              {" "}
              Tes Literasi
            </span>
            . Penilaian mencakup aspek penalaran umum, matematika, hingga
            pemahaman teks mendalam untuk memastikan kesiapan siswa menghadapi
            pendidikan tinggi.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-6 lg:gap-10 items-stretch">
          <div className="flex-1 bg-white dark:bg-slate-800 rounded-2xl p-6 md:p-8 shadow-xl shadow-slate-200/60 dark:shadow-slate-900/30 border border-slate-100 dark:border-slate-700 transition-all duration-300 hover:shadow-orange-100 dark:hover:shadow-orange-900/10 hover:-translate-y-1">
            <h3 className="text-xl  font-bold text-slate-900 dark:text-white mb-4 border-b-2 border-orange-500 pb-2 w-fit">
              Tes Potensi Skolastik (TPS)
            </h3>

            <p className="text-slate-900 dark:text-slate-300 text-sm md:text-base mb-6 leading-relaxed">
              Mengukur kemampuan kognitif yang dianggap penting untuk
              keberhasilan di sekolah formal, khususnya pendidikan tinggi.
            </p>
            <ul className="space-y-4">
              {materiTPS.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 group">
                  <CheckBadgeIcon className="w-6 h-6 text-green-500 dark:text-green-400 shrink-0 group-hover:scale-110 transition-transform" />

                  <span className="text-sm md:text-base text-slate-800 dark:text-slate-200 font-medium">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex-1 bg-white dark:bg-slate-800 rounded-2xl p-6 md:p-8 shadow-xl shadow-slate-200/60 dark:shadow-slate-900/30 border border-slate-100 dark:border-slate-700 transition-all duration-300 hover:shadow-orange-100 dark:hover:shadow-orange-900/10 hover:-translate-y-1">
            <h3 className="text-xl  font-bold text-slate-900 dark:text-white mb-4 border-b-2 border-orange-500 pb-2 w-fit">
              Tes Literasi
            </h3>

            <p className="text-slate-900 dark:text-slate-300 text-sm md:text-base mb-6 leading-relaxed">
              Berfokus pada kemampuan analisis teks, pemahaman bacaan lintas
              bahasa, serta penyelesaian masalah berbasis logika matematika.
            </p>
            <ul className="space-y-4">
              {materiLiterasi.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 group">
                  <CheckBadgeIcon className="w-6 h-6 text-green-500 dark:text-green-400 shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="text-slate-800 dark:text-slate-200 font-medium text-sm md:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
