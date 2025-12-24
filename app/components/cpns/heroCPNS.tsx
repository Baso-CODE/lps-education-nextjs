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
  city?: string;
  csNumber?: string;
}

export default function HeroCPNS({ city, csNumber }: HeroCPNSProps) {
  const highlights = [
    { text: "Materi Terupdate SKD & SKB", icon: AcademicCapIcon },
    { text: "Pengajar Praktisi & ASN", icon: UserGroupIcon },
    { text: "Tryout CAT Standar BKN", icon: CheckCircleIcon },
  ];

  return (
    <section className="relative overflow-hidden bg-white dark:bg-gray-900 transition-colors duration-300 font-poppins">
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-orange-100 dark:bg-orange-900/20 blur-3xl opacity-50 -z-10"></div>
      <div className="px-[3%] md:px-[8%] mx-auto  py-20 lg:py-24 ">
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
            <h1 className="text-3xl md:text-4xl  font-extrabold tracking-tight text-slate-800 dark:text-white leading-tight">
              Raih Impian Jadi ASN, <br className="hidden lg:block" />
              Program CPNS Terbaik di{" "}
              <span className="text-orange-500 dark:text-orange-400">
                {city}
              </span>
            </h1>

            {/* Deskripsi */}
            <p className="text-md md:text-base text-gray-600 dark:text-gray-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Bergabunglah dengan LPS Education untuk persiapan tes CPNS yang
              intensif dan terarah. Kami menyediakan kurikulum strategis yang
              telah terbukti membantu ribuan peserta lulus seleksi.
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
              <Link
                href={`https://api.whatsapp.com/send?phone=${csNumber}&text=Halo%20Kak%20Fina,%20saya%20tertarik%20dengan%20program%20belajar%20di%20LPS%20Education.%0A%0A%F0%9F%93%96%20Les%20Privat%20SD%20SMP%20SMA%20SIMAK%20UI%20OSN%20MAHASISWA%20CPNS%20%7C%20LPS%20EDUCATION%E2%9C%A8%0Ahttps://lesprivatsnbt.com`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-white transition-all duration-200 bg-orange-500 rounded-lg shadow-lg hover:bg-orange-600 hover:shadow-orange-500/30 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 dark:bg-orange-500 dark:hover:bg-orange-600"
              >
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

            <div className="relative w-full aspect-4/3 rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-gray-800">
              <Image
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Suasana belajar persiapan CPNS yang profesional"
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
