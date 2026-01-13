import {
  AcademicCapIcon,
  BuildingLibraryIcon,
  CheckCircleIcon,
  ClipboardDocumentCheckIcon,
  GlobeAltIcon,
} from "@heroicons/react/24/outline";

interface Props {
  city?: string;
}

export default function TigaJalurMasukPTN({ city }: Props) {
  // ---------------------------------------------------------
  // 1. STRATEGI ANTI-DUPLIKAT (VARIASI KONTEN)
  // ---------------------------------------------------------

  // Jika city tidak ada, gunakan default string kosong untuk logic
  const cityName = city || "";

  // Variasi Judul Section
  const headlines = [
    "Tiga Jalur Resmi Masuk Perguruan Tinggi Negeri (PTN)",
    "Kenali 3 Pintu Masuk Universitas Negeri Favorit",
    "Strategi Lolos Seleksi PTN: SNBP, SNBT, & Mandiri",
    "Jalur Seleksi Mahasiswa Baru PTN Tahun Ini",
    "Persiapan Masuk Kampus Negeri: Pilih Jalurmu",
  ];

  // Variasi Deskripsi (Inject City jika ada)
  const descriptions = [
    `Kenali jalur seleksi sejak dini agar strategi masuk PTN impian Anda ${
      city ? `di ${city} dan sekitarnya` : ""
    } lebih terarah, efektif, dan peluang lolos semakin besar.`,
    `Pahami perbedaan mendasar ketiga jalur seleksi ini untuk memaksimalkan persiapan studi lanjut Anda. ${
      city ? `LPS Education siap membimbing siswa ${city}.` : ""
    }`,
    `Setiap jalur memiliki karakteristik berbeda. Temukan strategi terbaik untuk menembus prodi impian, khusus bagi pejuang PTN ${
      city ? `asal ${city}` : ""
    }.`,
    `Jangan salah langkah. Pelajari kuota dan syarat masing-masing jalur agar persiapan Anda ${
      city ? `di ${city}` : ""
    } tidak sia-sia.`,
    `Rencanakan masa depan akademik Anda sekarang. Kami mengulas tuntas mekanisme seleksi masuk PTN terbaru untuk calon mahasiswa ${
      city ? `di ${city}` : ""
    }.`,
  ];

  const seed = cityName.length || "Indonesia".length;
  const index = seed % headlines.length;

  const dynamicHeadline = headlines[index];
  const dynamicDesc = descriptions[index];

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 font-poppins">
      <div className="container-all mx-auto">
        {/* --- 1. HEADER SECTION --- */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight leading-tight px-4">
            {/* Render Dynamic Headline */}
            {dynamicHeadline}
          </h2>
          <p className="text-md md:text-base text-slate-800 dark:text-slate-400 leading-relaxed px-4">
            {/* Render Dynamic Description */}
            {dynamicDesc}
          </p>
        </div>

        {/* --- 2. CARD GRID SECTION --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 px-4">
          {/* CARD 1: SNBP */}
          <div className="group relative bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-slate-100 dark:border-slate-800">
            <div className="w-14 h-14 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center mb-6 text-orange-600 dark:text-orange-400 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
              <AcademicCapIcon className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
              SNBP
            </h3>
            <p className="text-sm font-semibold text-orange-500 dark:text-orange-400 uppercase tracking-wider mb-4">
              Seleksi Berbasis Prestasi
            </p>
            <p className="text-slate-700 md:text-sm text-md dark:text-slate-300 leading-normal mb-4">
              Jalur undangan yang menilai prestasi akademik (raport) dan
              non-akademik. Sangat cocok bagi siswa{" "}
              {city ? `berprestasi di ${city}` : "yang konsisten"} di sekolah.
            </p>
            {/* Info TKA 2026 */}
            <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border-l-4 border-orange-500">
              <p className="text-xs text-slate-700 dark:text-slate-400">
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  Info Terbaru:
                </span>{" "}
                Mulai 2026, TKA (Tes Kemampuan Akademik) direncanakan menjadi
                instrumen tambahan penilaian.
              </p>
            </div>
          </div>

          {/* CARD 2: SNBT (Highlighted) */}
          <div className="group relative bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border-2 border-orange-500/20 dark:border-orange-500/30 ring-1 ring-orange-100 dark:ring-orange-900/20">
            {/* Badge */}
            <div className="absolute top-0 right-0 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-lg">
              Jalur Terfavorit
            </div>
            <div className="w-14 h-14 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center mb-6 text-orange-600 dark:text-orange-400 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
              <ClipboardDocumentCheckIcon className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
              SNBT
            </h3>
            <p className="text-sm font-semibold text-orange-500 dark:text-orange-400 uppercase tracking-wider mb-4">
              Seleksi Berbasis Tes (UTBK)
            </p>
            <p className="text-slate-700 md:text-sm text-md dark:text-slate-300 leading-normal mb-4">
              Jalur seleksi melalui Ujian Tulis Berbasis Komputer (UTBK).
              Merupakan jalur dengan kuota terbesar dan persaingan paling
              kompetitif {city ? `bagi siswa ${city}` : ""}.
            </p>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-400">
              <li className="flex items-start">
                <CheckCircleIcon className="w-4 h-4 text-orange-500 mr-2 mt-0.5" />
                Materi TPS & Literasi
              </li>
              <li className="flex items-start">
                <CheckCircleIcon className="w-4 h-4 text-orange-500 mr-2 mt-0.5" />
                Terdiri dari 7 Subtes UTBK
              </li>
            </ul>
          </div>

          {/* CARD 3: MANDIRI */}
          <div className="group relative bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-slate-100 dark:border-slate-800">
            <div className="w-14 h-14 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center mb-6 text-orange-600 dark:text-orange-400 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
              <BuildingLibraryIcon className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
              Seleksi Mandiri
            </h3>
            <p className="text-sm font-semibold text-orange-500 dark:text-orange-400 uppercase tracking-wider mb-4">
              Jalur Khusus Kampus
            </p>
            <p className="text-slate-700 md:text-sm text-md dark:text-slate-300 leading-normal">
              Diselenggarakan secara independen oleh masing-masing PTN. Kriteria
              penilaian, materi ujian, dan jadwal berbeda antar universitas.
            </p>
            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-500 italic">
                *Memerlukan strategi spesifik sesuai karakteristik kampus tujuan
                (Simak UI, UTUL UGM, dll).
              </p>
            </div>
          </div>
        </div>

        {/* --- 3. BRAND TRUST & INFO SECTION --- */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200 dark:border-slate-800 text-center mx-4 md:mx-0">
          <div className="mb-8">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-sm font-bold mb-4">
              <GlobeAltIcon className="w-4 h-4 mr-2" />
              Since 2010
            </span>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Tentang <span className="text-orange-500">LPS Education</span>
            </h3>
            <p className="text-base text-slate-700 dark:text-slate-300 max-w-4xl mx-auto leading-relaxed">
              LPS Education adalah lembaga profesional penyedia jasa guru les
              privat dan bimbingan belajar yang telah berpengalaman lebih dari
              satu dekade. Kami telah melayani ribuan siswa di berbagai kota
              besar di Indonesia, meliputi:
            </p>
            {/* City List - Compact Design */}
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400 max-w-5xl mx-auto leading-relaxed">
              Jakarta, Bogor, Depok, Tangerang, Bekasi, Bandung, Semarang,
              Yogyakarta, Surabaya, Denpasar, Medan, Palembang, Makassar, dan
              puluhan kota lainnya di seluruh nusantara. Kami menyediakan
              layanan
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                {" "}
                Guru Datang ke Rumah{" "}
                {city ? `(Termasuk Area ${city})` : "(Jabodetabek)"}
              </span>{" "}
              dan
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                {" "}
                Les Privat Online (Nasional)
              </span>
              .
            </p>
          </div>

          <div className="w-full h-px bg-linear-to-r from-transparent via-slate-200 dark:via-slate-700 to-transparent my-8"></div>

          {/* Program Extension */}
          <div className="max-w-4xl mx-auto">
            <p className="text-md text-slate-700 dark:text-slate-300 leading-relaxed">
              Selain fokus pada{" "}
              <span className="font-bold text-orange-500">
                Persiapan SNBT & Masuk PTN
              </span>
              , kami juga menyediakan layanan Les Privat komprehensif untuk
              jenjang SD, SMP, SMA, Mahasiswa, hingga Umum. Program mencakup
              persiapan{" "}
              <span className="font-semibold text-slate-800 dark:text-white">
                Olimpiade (OSN), TOEFL/IELTS, CPNS, Sekolah Kedinasan
                (Akpol/Akmil/STAN)
              </span>
              , dan kebutuhan akademik spesifik lainnya.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
