import Image from "next/image";
import Link from "next/link";

// Base URL WhatsApp sesuai permintaan (sudah di-encode)

interface Props {
  city: string;
}
interface PackageItem {
  title: string;
  sessions: string;
  icon: string;
  waSuffix: string; // Tambahan pesan spesifik per paket
}

const packages: PackageItem[] = [
  {
    title: "Silver Paket",
    sessions: "20 Sesi",
    icon: "/images/icon/paket/silver.webp",
    waSuffix:
      "%0A%0A*Saya%20tertarik%20mengambil%20Paket%20Silver%20(20%20Sesi)*",
  },
  {
    title: "Gold Paket",
    sessions: "40 Sesi",
    icon: "/images/icon/paket/gold.webp",
    waSuffix:
      "%0A%0A*Saya%20tertarik%20mengambil%20Paket%20Gold%20(40%20Sesi)*",
  },
  {
    title: "Platinum Paket",
    sessions: "60 Sesi",
    icon: "/images/icon/paket/platinum.webp",
    waSuffix:
      "%0A%0A*Saya%20tertarik%20mengambil%20Paket%20Platinum%20(60%20Sesi)*",
  },
];

export default function PaketBelajarCPNS({ city }: Props) {
  const headlines = [
    `Pilihan Paket Belajar CPNS Terbaik di ${city}`,
    `Biaya Les Privat CPNS & Kedinasan Area ${city}`,
    `Daftar Harga Paket Bimbel CPNS di ${city}`,
    `Paket Intensif SKD & SKB Murah di ${city}`,
    `Investasi Masa Depan: Paket CPNS ${city}`,
  ];

  // Variasi Deskripsi
  const descriptions = [
    `Program intensif dengan kurikulum terstruktur dan pengajar praktisi. Pilih paket sesi yang sesuai untuk memaksimalkan peluang lolos seleksi CPNS di ${city} tahun ini.`,
    `Kami menawarkan fleksibilitas biaya untuk warga ${city}. Dapatkan pendampingan eksklusif dari nol hingga mahir dengan pilihan paket di bawah ini.`,
    `Jangan biarkan biaya menjadi penghalang. Di ${city}, kami menyediakan opsi paket belajar SKD & SKB yang dapat disesuaikan dengan budget dan target Anda.`,
    `Solusi lulus tes ASN bagi peserta domisili ${city}. Kurikulum padat, to-the-point, dan hemat biaya dengan pilihan paket sesi yang beragam.`,
    `Khusus pendaftar area ${city}, maksimalkan persiapan Anda dengan paket private unggulan kami. Lebih hemat, lebih fokus, peluang lolos lebih besar.`,
  ];

  // Logic pemilihan variasi berdasarkan panjang karakter kota (Konsisten per kota)
  const index = city.length % headlines.length;
  const dynamicHeadline = headlines[index];
  const dynamicDesc = descriptions[index];

  // ---------------------------------------------------------
  // 2. HELPER UNTUK LINK WA DINAMIS
  // ---------------------------------------------------------
  const generateWaLink = (pkgTitle: string, pkgSessions: string) => {
    const phone = "6281311778441";

    // Pesan otomatis mendeteksi Kota & Paket
    const message = `Halo Kak Fina, saya dari *${city}*.%0A%0ASaya tertarik mengambil program *${pkgTitle} (${pkgSessions})* di LPS Education untuk persiapan CPNS/Kedinasan.%0A%0AMohon infonya lebih lanjut.`;

    return `https://api.whatsapp.com/send?phone=${phone}&text=${message}`;
  };
  return (
    <section className="py-20 bg-white dark:bg-slate-950 transition-colors duration-300 font-poppins">
      <div className="container-all mx-auto ">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white mb-4 leading-tight px-4">
            {/* Render Judul Dinamis */}
            {dynamicHeadline}
          </h2>
          <p className="text-md md:text-base text-slate-700 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed px-4">
            {/* Render Deskripsi Dinamis */}
            {dynamicDesc}
          </p>
        </div>

        {/* Grid Paket */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className="group flex flex-col items-center p-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              {/* Icon Paket */}
              <div className="relative w-24 h-24 mb-6 transition-transform duration-300 group-hover:scale-110">
                <Image
                  src={pkg.icon}
                  alt={`Ikon ${pkg.title} Murah ${city}`}
                  fill
                  sizes="(max-width: 768px) 100px, 100px"
                  className="object-contain drop-shadow-md"
                />
              </div>

              {/* Title & Sessions */}
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                {pkg.title}
              </h3>
              <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-orange-50 dark:bg-orange-900/20 mb-8">
                <span className="text-sm font-semibold text-orange-600 dark:text-orange-400 uppercase tracking-wide">
                  {pkg.sessions}
                </span>
              </div>

              {/* Divider (Optional Visual Separator) */}
              <div className="w-full border-t border-slate-100 dark:border-slate-800 mb-8"></div>

              {/* CTA Button */}
              <div className="w-full mt-auto">
                <Link prefetch={false}
                  href={generateWaLink(pkg.title, pkg.sessions)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-3.5 px-6 rounded-xl text-white font-bold text-sm bg-orange-500 hover:bg-orange-600 shadow-lg shadow-orange-500/30 hover:shadow-orange-500/40 transform transition-all duration-200 active:scale-95 dark:bg-orange-500 dark:hover:bg-orange-600">
                  Daftar Sekarang
                </Link>
                <p className="mt-3 text-xs text-center text-slate-400 dark:text-slate-500">
                  Konsultasi gratis via WhatsApp
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
