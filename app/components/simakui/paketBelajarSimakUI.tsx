import Image from "next/image";
import Link from "next/link";

interface Props {
  city?: string;
}

interface PackageItem {
  title: string;
  sessions: string;
  icon: string;
}

const packages: PackageItem[] = [
  {
    title: "Silver Paket",
    sessions: "20 Sesi",
    icon: "/images/icon/paket/silver.webp",
  },
  {
    title: "Gold Paket",
    sessions: "40 Sesi",
    icon: "/images/icon/paket/gold.webp",
  },
  {
    title: "Platinum Paket",
    sessions: "60 Sesi",
    icon: "/images/icon/paket/platinum.webp",
  },
];

export default function PaketBelajarSimakUI({ city }: Props) {
  // Fallback city name
  const cityName = city || "Indonesia";

  // ---------------------------------------------------------
  // 1. STRATEGI ANTI-DUPLIKAT (5 VARIASI HEADER)
  // ---------------------------------------------------------
  const headerVariations = [
    {
      titleStart: "Paket Belajar",
      titleHighlight: "Simak UI Terbaik",
      desc: `PAKET didasarkan pada jumlah sesi yang akan diambil oleh siswa di ${cityName}. Siswa dapat memilih komposisi sesi berdasarkan prioritas, apakah fokus Simak UI saja atau kombinasi dengan ujian lain.`,
    },
    {
      titleStart: "Biaya Les Privat",
      titleHighlight: `SIMAK UI ${cityName}`,
      desc: `Kami menawarkan fleksibilitas bagi warga ${cityName}. Program dapat disesuaikan dengan budget dan target jurusan. Konsultasikan kebutuhan Anda untuk mendapatkan rekomendasi sesi terbaik.`,
    },
    {
      titleStart: "Program Intensif",
      titleHighlight: "Masuk UI (SIMAK)",
      desc: `Khusus persiapan di ${cityName}, paket didasarkan pada target belajar. Anda dapat mengombinasikan materi TPA, Bahasa Inggris, dan Kemampuan Dasar sesuai kelemahan yang ingin diperbaiki.`,
    },
    {
      titleStart: "Daftar Paket &",
      titleHighlight: "Sesi Belajar UI",
      desc: `Tentukan sendiri intensitas belajar Anda. Pelajar di ${cityName} disarankan mengambil paket sesuai sisa waktu menuju ujian agar materi dapat terkejar secara efektif.`,
    },
    {
      titleStart: "Investasi Pendidikan",
      titleHighlight: `Area ${cityName}`,
      desc: `Raih kursi UI impian dengan strategi biaya yang efisien. Paket sesi kami dirancang untuk memberikan dampak maksimal bagi persiapan akademik siswa ${cityName}.`,
    },
  ];

  // Logic pemilihan variasi (Konsisten berdasarkan panjang string kota)
  const seed = city ? city.length : 0;
  const index = seed % headerVariations.length;
  const content = headerVariations[index];

  // ---------------------------------------------------------
  // 2. HELPER: DYNAMIC WA LINK
  // ---------------------------------------------------------
  const generateWaLink = (pkgTitle: string, pkgSessions: string) => {
    const phone = "6281311778441";
    // Pesan otomatis: "Halo Kak Fina, saya dari [Kota] tertarik Paket Silver..."
    const message = `Halo Kak Fina, saya dari *${cityName}*.%0A%0ASaya tertarik mengambil *${pkgTitle} (${pkgSessions})* untuk persiapan SIMAK UI di LPS Education.%0A%0AMohon infonya.`;

    return `https://api.whatsapp.com/send?phone=${phone}&text=${message}`;
  };

  return (
    <section className="py-10 md:py-12 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 font-poppins">
      <div className="container-all mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white mb-4 leading-tight px-4">
            {content.titleStart}{" "}
            <span className="text-orange-500 dark:text-orange-400">
              {content.titleHighlight}
            </span>
          </h2>
          <p className="text-sm md:text-[0.95rem] text-slate-700 dark:text-slate-400 max-w-6xl mx-auto leading-relaxed px-4">
            {content.desc}
          </p>
        </div>

        {/* Grid Paket */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 px-4">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className="group flex flex-col items-center p-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              {/* Icon Paket */}
              <div className="relative w-24 h-24 mb-6 transition-transform duration-300 group-hover:scale-110">
                <Image
                  src={pkg.icon}
                  // SEO Alt Text: "Ikon Silver Paket Simak UI Jakarta"
                  alt={`Ikon ${pkg.title} Simak UI ${cityName}`}
                  fill
                  sizes="(max-width: 768px) 100px, 100px"
                  className="object-contain drop-shadow-md"
                />
              </div>

              {/* Title & Sessions */}
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 text-center">
                {pkg.title}
              </h3>
              <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-orange-50 dark:bg-orange-900/20 mb-8">
                <span className="text-sm font-semibold text-orange-600 dark:text-orange-400 uppercase tracking-wide">
                  {pkg.sessions}
                </span>
              </div>

              {/* Divider */}
              <div className="w-full border-t border-slate-100 dark:border-slate-800 mb-8"></div>

              {/* CTA Button */}
              <div className="w-full mt-auto">
                <Link prefetch={false}
                  // Link WA Dinamis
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
