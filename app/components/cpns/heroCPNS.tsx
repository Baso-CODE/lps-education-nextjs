import {
  AcademicCapIcon,
  ChatBubbleLeftRightIcon,
  CheckCircleIcon,
  UserGroupIcon,
} from "@heroicons/react/24/solid";
import Image from "next/image";
import Link from "next/link";

// Definisi Interface Props
interface HeroCPNSProps {
  city: string;
  csNumber?: string;
}

export default function HeroCPNS({ city, csNumber }: HeroCPNSProps) {
  const titlePrefixes = [
    "Raih Impian Jadi ASN, Program CPNS Terbaik di",
    "Siap Lulus SKD & SKB, Bimbingan CPNS Eksklusif di",
    "Kuasai Materi CAT, Les Privat CPNS & Kedinasan di",
    "Solusi Lolos Tes ASN, Bimbel Intensif CPNS Area",
    "Maksimalkan Skor SKD, Persiapan CPNS Terpercaya di",
  ];

  // Variasi Deskripsi Paragraf
  const descriptions = [
    `Bergabunglah dengan LPS Education untuk persiapan tes CPNS yang intensif dan terarah di ${city}. Kami menyediakan kurikulum strategis yang telah terbukti membantu ribuan peserta lulus seleksi.`,
    `Jangan biarkan persiapan Anda minim. Di ${city}, kami menghadirkan tutor praktisi ASN yang siap membimbing Anda menaklukkan soal-soal HOTS SKD dan SKB.`,
    `Program unggulan bagi warga ${city} yang ingin menjadi Abdi Negara. Metode belajar "One-on-One" atau kelompok kecil yang fokus pada pembedahan kisi-kisi terbaru.`,
    `Tingkatkan peluang kelulusan Anda tahun ini. Layanan guru datang ke rumah di ${city} atau online, dengan materi yang disesuaikan dengan kemampuan dasar siswa.`,
    `Fokus belajar tanpa gangguan. Dapatkan pendampingan personal dari nol hingga mahir mengerjakan simulasi CAT standar BKN khusus peserta domisili ${city}.`,
  ];

  // Logic Pemilihan Variasi (Konsisten berdasarkan panjang karakter kota)
  // Agar setiap reload hasilnya tetap sama untuk kota tersebut (mencegah Hydration Error)
  const index = city.length % titlePrefixes.length;

  const dynamicTitlePrefix = titlePrefixes[index];
  const dynamicDesc = descriptions[index];

  const highlights = [
    { text: "Materi Terupdate SKD & SKB", icon: AcademicCapIcon },
    { text: "Pengajar Praktisi & ASN", icon: UserGroupIcon },
    { text: "Tryout CAT Standar BKN", icon: CheckCircleIcon },
  ];

  // Link WA Dinamis dengan deteksi kota
  const waLink = `https://api.whatsapp.com/send?phone=${csNumber}&text=Halo%20Kak%20Fina,%20saya%20dari%20*${city}*.%0A%0ASaya%20tertarik%20dengan%20program%20Les%20Privat%20CPNS%20di%20LPS%20Education.%0AMohon%20infonya.`;

  return (
    <section className="relative overflow-hidden bg-white dark:bg-slate-950 transition-colors duration-300 font-poppins">
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-orange-100 dark:bg-orange-900/20 blur-3xl opacity-50 -z-10"></div>
      <div className="container-all mx-auto mt-8 py-20 lg:py-24 ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* BAGIAN KIRI: Text Content */}
          <div className="flex flex-col space-y-6 text-center lg:text-left">
            {/* Badge */}
            <div className="mx-auto lg:mx-0 inline-flex items-center px-3 py-1 rounded-full border border-orange-200 bg-orange-50 dark:bg-orange-900/30 dark:border-orange-800">
              <span className="text-xs font-semibold uppercase tracking-wide text-orange-600 dark:text-orange-400">
                Program Unggulan CPNS
              </span>
            </div>

            {/* Title Dinamis */}
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-800 dark:text-white leading-tight">
              {dynamicTitlePrefix} <br className="hidden lg:block" />
              <span className="text-orange-500 dark:text-orange-400">
                {city}
              </span>
            </h1>

            {/* Deskripsi Dinamis */}
            <p className="text-md md:text-base text-gray-600 dark:text-gray-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {dynamicDesc}
            </p>

            {/* List Highlight */}
            <div className="flex flex-col sm:flex-row sm:justify-center lg:justify-start gap-4 sm:gap-6 pt-2">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <item.icon
                    className="h-5 w-5 text-orange-500"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="pt-4 flex justify-center lg:justify-start">
              <Link prefetch={false}
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-white transition-all duration-200 bg-orange-500 rounded-lg shadow-lg hover:bg-orange-600 hover:shadow-orange-500/30 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 dark:bg-orange-500 dark:hover:bg-orange-600">
                <ChatBubbleLeftRightIcon className="w-5 h-5 mr-2" />
                Konsultasi Gratis
              </Link>
            </div>

            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              *Slot kelas terbatas untuk wilayah {city}.
            </p>
          </div>

          <div className="relative w-full h-full min-h-75 lg:min-h-125 flex items-center justify-center">
            <div className="absolute inset-0 bg-linear-to-tr from-orange-100 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl transform rotate-3 scale-95 -z-10 border border-gray-100 dark:border-gray-700"></div>

            <div className="relative w-full aspect-square md:aspect-4/3 rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-gray-800">
              <Image
                src="/images/hero/ASN.webp"
                alt="Suasana belajar persiapan CPNS yang profesional"
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
