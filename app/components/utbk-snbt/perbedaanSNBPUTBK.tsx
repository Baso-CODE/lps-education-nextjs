import Image from "next/image";

export default function PerbedaanSNBPdanSNBT() {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 font-poppins">
      <div className="container-all mx-auto ">
        {/* --- 1. HEADER SECTION --- */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold tracking-widest uppercase mb-4 shadow-sm">
            Info Seleksi PTN
          </span>
          <h2 className="text-xl md:text-[1.65rem] font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight leading-tight">
            Perbedaan Jalur Masuk <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-cyan-500">
              SNBP
            </span>
            <span className="mx-2 text-slate-400">&</span>
            <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-500 to-amber-500">
              SNBT
            </span>
          </h2>
          <p className="text-sm md:text-base text-slate-700 dark:text-slate-400 leading-relaxed">
            Pahami karakteristik setiap jalur seleksi agar strategi masuk PTN
            impian Anda lebih terarah, efektif, dan peluang lolos semakin besar.
          </p>
        </div>

        {/* --- 2. COMPARISON CARDS --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* CARD 1: SNBP (Blue Theme) */}
          <div className="group relative bg-white dark:bg-slate-900 rounded-3xl p-8 lg:p-10 shadow-lg border border-slate-200 dark:border-slate-800 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
            {/* Top Accent Line */}
            <div className="absolute top-0 left-8 right-8 h-1.5 bg-linear-to-r from-blue-500 to-cyan-400 rounded-b-lg opacity-80 group-hover:opacity-100 transition-opacity"></div>

            <div className="flex flex-col items-center text-center mb-8">
              <div className="relative w-24 h-24 mb-6 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/images/icon/SNBP.webp"
                  alt="Ikon SNBP - Seleksi Nasional Berdasarkan Prestasi"
                  width={96}
                  height={96}
                  className="object-contain drop-shadow-md"
                />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                SNBP
              </h3>
              <span className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wide">
                Seleksi Prestasi
              </span>
            </div>

            <ul className="space-y-2 text-left">
              {[
                "Seleksi berdasarkan nilai rapor & prestasi akademik.",
                "Menilai konsistensi rekam jejak siswa di sekolah.",
                "Mempertimbangkan portofolio & prestasi non-akademik.",
                "TKA sebagai instrumen tambahan untuk penilaian (Mulai 2026).",
              ].map((item, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="shrink-0 flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold mr-3 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="text-slate-650 dark:text-slate-300 leading-relaxed text-sm md:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* CARD 2: SNBT (Orange Theme) */}
          <div className="group relative bg-white dark:bg-slate-900 rounded-3xl p-8 lg:p-10 shadow-lg border border-slate-200 dark:border-slate-800 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ring-1 ring-orange-100 dark:ring-orange-900/20">
            {/* Top Accent Line */}
            <div className="absolute top-0 left-8 right-8 h-1.5 bg-linear-to-r from-orange-500 to-amber-400 rounded-b-lg opacity-80 group-hover:opacity-100 transition-opacity"></div>

            <div className="flex flex-col items-center text-center mb-8">
              <div className="relative w-24 h-24 mb-6 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/images/icon/SNBT.webp"
                  alt="Ikon SNBT - Seleksi Nasional Berdasarkan Tes"
                  width={96}
                  height={96}
                  className="object-contain drop-shadow-md"
                />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                SNBT
              </h3>
              <span className="px-3 py-1 rounded-full bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 text-xs font-bold uppercase tracking-wide">
                Seleksi Tes (UTBK)
              </span>
            </div>

            <ul className="space-y-2 text-left">
              {[
                "Seleksi berdasarkan hasil Ujian Tulis (UTBK).",
                "Materi: Tes Potensi Skolastik (TPS), Literasi, & Matematika.",
                "Mengukur kemampuan logika, analisis, & pemecahan masalah.",
                "Jalur dengan kuota terbesar & persaingan terbuka.",
              ].map((item, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="shrink-0 flex items-center justify-center w-6 h-6 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-xs font-bold mr-3 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="text-slate-650 dark:text-slate-300 leading-relaxed text-sm md:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* --- 3. CLOSING NOTE --- */}
        <div className="mt-16 text-center">
          <p className="text-slate-500 dark:text-slate-400 text-sm max-w-2xl mx-auto italic">
            &quot;Apapun jalur yang Anda pilih,{" "}
            <strong className="text-slate-700 dark:text-slate-200 not-italic">
              LPS Education
            </strong>{" "}
            siap mendampingi dengan strategi belajar personal untuk
            memaksimalkan peluang lolos ke PTN Impian.&quot;
          </p>
        </div>
      </div>
    </section>
  );
}
