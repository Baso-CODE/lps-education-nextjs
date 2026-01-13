import { CheckCircleIcon } from "@heroicons/react/24/solid";

interface Props {
  city: string;
}

export default function FasilitasSiswaCPNS({ city }: Props) {
  const headlines = [
    `Fasilitas Eksklusif Siswa CPNS di ${city}`,
    `Keuntungan Bergabung dengan LPS Education ${city}`,
    `Dukungan Belajar Lengkap untuk Peserta ${city}`,
    `Fasilitas Premium Les Privat ASN Area ${city}`,
    `Kenapa Memilih Bimbingan CPNS Kami di ${city}?`,
  ];

  // Variasi Deskripsi
  const descriptions = [
    `Kami berkomitmen memberikan fasilitas terbaik untuk menunjang kelancaran proses belajar Anda di ${city} menuju kursi ASN impian.`,
    `Dapatkan akses penuh ke ekosistem belajar modern yang dirancang khusus untuk memaksimalkan performa peserta tes dari ${city}.`,
    `Kami menyediakan sarana dan prasarana belajar yang kondusif agar siswa di ${city} dapat fokus 100% menghadapi seleksi SKD & SKB.`,
    `Tidak hanya materi, siswa di ${city} juga mendapatkan pendampingan psikologis dan teknis untuk menghadapi tekanan ujian CAT.`,
    `Standar layanan premium kami hadir di ${city}, memastikan setiap sesi belajar berjalan efektif, nyaman, dan tepat sasaran.`,
  ];

  // Logic penentuan variasi (Konsisten per kota)
  const index = city.length % headlines.length;
  const dynamicHeadline = headlines[index];
  const dynamicDesc = descriptions[index];

  // ---------------------------------------------------------
  // 2. DYNAMIC LIST (Inject City Context)
  // ---------------------------------------------------------
  // Kita menyisipkan nama kota di poin-poin strategis agar list ini unik di mata Google
  const facilities: string[] = [
    `Asesmen awal (Pre-Test) untuk memetakan kemampuan dasar peserta di ${city}`,
    "Pilihan paket sesi belajar intensif (20, 40, dan 60 sesi)",
    `Akses Tryout Online SKD CPNS simulasi CAT bagi siswa ${city}`,
    `Fleksibilitas: Guru datang ke rumah (Area ${city}) atau Online via Zoom`,
    "Modul Bahan Belajar CPNS prediktif, terupdate, dan komprehensif",
    `Laporan progress (Report Card) berkala untuk memantau perkembangan`,
    `Jadwal belajar fleksibel menyesuaikan kesibukan peserta di ${city}`,
    "Admin personal untuk kemudahan pengaturan jadwal dan konsultasi",
    "Garansi pergantian tutor jika siswa merasa metode mengajar tidak cocok",
  ];
  return (
    <section className="py-20 bg-white dark:bg-slate-950 transition-colors duration-300 font-poppins">
      <div className="container-all mx-auto ">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white mb-4 leading-tight px-4">
            {dynamicHeadline}
          </h2>
          <p className="text-md text-slate-700 dark:text-slate-400 max-w-2xl mx-auto px-4">
            {dynamicDesc}
          </p>
        </div>

        {/* Grid List Facilities */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 lg:gap-4">
          {facilities.map((item, index) => (
            <div
              key={index}
              className="group flex items-start p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              {/* Icon Check */}
              <div className="shrink-0 mr-4">
                <CheckCircleIcon className="w-6 h-6 text-orange-500 dark:text-orange-400 group-hover:scale-110 transition-transform duration-300" />
              </div>

              {/* Text Content */}
              <p className="text-md  text-slate-700 dark:text-slate-200 ">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
