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
        {/* Judul Utama */}
        <h2 className="text-2xl  font-poppins font-bold text-orange-600 dark:text-white text-center uppercase tracking-tight mb-4">
          Materi UTBK SNBT 2026
        </h2>

        {/* Overview Deskripsi */}
        <div className="max-w-4xl mx-auto mb-12">
          <p className="text-slate-900 text-base dark:text-gray-100  leading-relaxed text-center font-medium opacity-90">
            Materi UTBK SNBT dirancang untuk mengukur kemampuan akademis dan
            kognitif siswa melalui
            <span className="text-orange-600 font-bold">
              {" "}
              Tes Potensi Skolastik (TPS)
            </span>{" "}
            dan
            <span className="text-orange-600 font-bold"> Tes Literasi</span>.
            Penilaian mencakup aspek penalaran umum, matematika, hingga
            pemahaman teks mendalam untuk memastikan kesiapan siswa menghadapi
            pendidikan tinggi.
          </p>
        </div>

        {/* Struktur Materi UTBK Diagram-like Layout */}

        <div className="flex flex-col md:flex-row gap-6 lg:gap-10 items-stretch">
          {/* Kolom Kiri: TPS */}
          <div className="flex-1 bg-white rounded-2xl p-6 md:p-8 shadow-xl shadow-slate-200/60 border border-slate-100 transition-all duration-300 hover:shadow-orange-100 hover:-translate-y-1">
            <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-4 border-b-2 border-orange-500 pb-2 w-fit">
              Tes Potensi Skolastik (TPS)
            </h3>
            <p className="text-slate-900 text-sm md:text-base mb-6 leading-relaxed">
              Mengukur kemampuan kognitif yang dianggap penting untuk
              keberhasilan di sekolah formal, khususnya pendidikan tinggi.
            </p>
            <ul className="space-y-4">
              {materiTPS.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 group">
                  <CheckBadgeIcon className="w-6 h-6 text-green-500 shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="text-slate-800 font-semibold">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom Kanan: Literasi */}
          <div className="flex-1 bg-white rounded-2xl p-6 md:p-8 shadow-xl shadow-slate-200/60 border border-slate-100 transition-all duration-300 hover:shadow-orange-100 hover:-translate-y-1">
            <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-4 border-b-2 border-orange-500 pb-2 w-fit">
              Tes Literasi
            </h3>
            <p className="text-slate-900 text-sm md:text-base mb-6 leading-relaxed">
              Berfokus pada kemampuan analisis teks, pemahaman bacaan lintas
              bahasa, serta penyelesaian masalah berbasis logika matematika.
            </p>
            <ul className="space-y-4">
              {materiLiterasi.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 group">
                  <CheckBadgeIcon className="w-6 h-6 text-green-500 shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="text-slate-800 font-semibold">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
