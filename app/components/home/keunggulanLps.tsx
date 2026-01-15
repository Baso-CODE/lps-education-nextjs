import { CheckCircleIcon } from "@heroicons/react/24/solid";

interface Props {
  city?: string;
}

export default function KeunggulanLps({ city }: Props) {
  // 1. Setup nama kota (Fallback ke string kosong jika tidak ada city)
  const cityName = city ? `di ${city}` : "";
  const cleanCity = city || "Indonesia"; // Untuk keperluan variasi teks lain

  // 2. Tiga Variasi Judul untuk Mencegah Duplikat Konten SEO
  // Kita menggunakan JSX agar tetap bisa mewarnai tulisan "LPS Education"
  const titleVariations = [
    // Variasi 1 (Original Style)
    <span key="1">
      Keunggulan dan Alasan Memilih{" "}
      <span className="text-orange-600 dark:text-orange-500">
        LPS Education {cityName}
      </span>
    </span>,

    // Variasi 2 (Pertanyaan Retoris - Bagus untuk CTR)
    <span key="2">
      Mengapa Harus Les Privat Bersama{" "}
      <span className="text-orange-600 dark:text-orange-500">
        LPS Education {cityName}
      </span>
      ?
    </span>,

    // Variasi 3 (Fokus Kualitas & Otoritas)
    <span key="3">
      Bukti Kualitas Layanan Terbaik{" "}
      <span className="text-orange-600 dark:text-orange-500">
        LPS Education {cleanCity}
      </span>
    </span>,
  ];

  // 3. Logic Pemilihan Judul (Deterministik)
  // Menggunakan panjang karakter kota agar hasilnya konsisten (tidak berubah-ubah saat refresh)
  const seed = city ? city.length : 0;
  const selectedTitle = titleVariations[seed % titleVariations.length];

  const keunggulanItems = [
    "Telah berpengalaman sejak tahun 2010 sebagai lembaga privat dengan sistem manajemen profesional dan terpercaya.",
    "Guru privat di LPS Education berasal dari UI, ITB, UGM, IPB, Undip, UNJ, UIN Jkt, UPI, Unpad dan PTN terbaik lainnya.",
    "Program terlengkap, tersedia berbagai jenis les privat disesuaikan dengan kebutuhan.",
    "Tersedia juga berbagai paket sesi belajar yang bisa dipilih.",
    "Melalui Program Spesialis Persiapan Masuk PTN, setiap tahun ratusan siswa LPS Education berhasil masuk PTN favorit.",
    "Tersedia tiga pilihan program: Les Privat Offline, Les Privat Online, dan Bimbel Karantina.",
    "Program Spesialis Persiapan Masuk PTN di antaranya Les Privat SNBT/UTBK, Simak UI/KKI, dan Ujian Mandiri PTN.",
    "Program Reguler berupa Les Privat SD, SMP, SMA, Mahasiswa, TOEFL/IELTS, CPNS, Akpol, dan Olimpiade.",
    `Area jangkauan layanan les privat meliputi seluruh wilayah ${cleanCity} dan Indonesia.`, // Sedikit injeksi city di konten list
    "LPS Education telah menerima review Google bintang 5.",
    "Tryout Online progresif untuk siswa program masuk PTN.",
    "Pembimbingan siswa program PTN hingga berhasil masuk PTN.",
    "Bantuan dalam proses pendaftaran ujian masuk PTN seperti UTBK, Simak UI, dan lainnya.",
    "Info terupdate jalur masuk PTN terbaik seperti UI, UGM, ITB, Unpad, dan lainnya.",
    "Program jangka panjang untuk Les Privat SBMPTN/UTBK hingga persiapan ujian mandiri.",
    "Laporan progress perkembangan belajar siswa setiap bulan dikirim kepada wali siswa.",
  ];

  return (
    <section className="container-all py-12 relative z-1 lg:py-16 font-poppins bg-transparent dark:bg-slate-900 transition-colors">
      <div className="mx-auto rounded-md md:not-only:p-6">
        {/* Dynamic Title Rendered Here */}
        <h2 className="text-xl md:text-2xl font-bold mb-10 text-center uppercase tracking-wide text-gray-950 dark:text-white transition-colors duration-300">
          {selectedTitle}
        </h2>

        {/* List dengan Grid Layout */}
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-2 md:gap-y-4 text-left">
          {keunggulanItems.map((item, index) => (
            <li
              key={index}
              className="group flex items-start gap-3 p-3 rounded-xl transition-all duration-300 hover:bg-white dark:hover:bg-slate-800 hover:shadow-lg shadow-md border border-transparent hover:border-slate-100 dark:hover:border-slate-700">
              <div className="shrink-0 mt-0.5">
                <CheckCircleIcon className="w-6 h-6 text-green-500 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3" />
              </div>

              <span className="text-sm md:text-[0.9rem] leading-relaxed text-slate-800 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors duration-300">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
