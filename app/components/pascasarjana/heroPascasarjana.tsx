import {
  AcademicCapIcon,
  ArrowRightIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import Link from "next/link";

interface HeroPascasarjanaProps {
  csNumber?: string;
}

export default function HeroPascasarjana({
  csNumber = "6285887562039",
}: HeroPascasarjanaProps) {
  const benefits = [
    "Pendampingan Dosen & Tutor S3",
    "Fokus Tesis, Disertasi & Jurnal",
    "Statistik & Metodologi Penelitian",
    "Jadwal Fleksibel (Online/Offline)",
  ];

  return (
    <section className="relative w-full overflow-hidden bg-white dark:bg-slate-950 transition-colors duration-300 font-poppins">
      {/* --- BACKGROUND DECORATION --- */}
      {/* Subtle Gradient Blobs - memberikan kesan modern tanpa merusak readability */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-150 h-150 bg-orange-50 dark:bg-orange-900/10 rounded-full blur-[100px] pointer-events-none opacity-60"></div>
      <div className="absolute bottom-0 left-0 translate-y-24 -translate-x-24 w-150 h-150 bg-slate-100 dark:bg-slate-900/30 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="container-all mx-auto  py-20 lg:py-28 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* --- LEFT COLUMN: TEXT CONTENT --- */}
          <div className="flex flex-col justify-center order-2 lg:order-1">
            {/* Badge Kategori */}
            <div className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800/50 text-orange-700 dark:text-orange-400 text-xs font-bold tracking-widest uppercase">
                <AcademicCapIcon className="w-4 h-4" />
                Program Pascasarjana
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white leading-[1.1] tracking-tight mb-6">
              Les Privat & Bimbingan <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-600 to-orange-400">
                Akademik S2 & S3
              </span>
            </h1>

            {/* Description */}
            <p className="text-sm md:text-md text-slate-600 dark:text-slate-300 leading-relaxed mb-8 max-w-xl">
              Solusi pendampingan akademik profesional untuk mahasiswa
              Pascasarjana. Mulai dari persiapan masuk, pendalaman materi
              perkuliahan, hingga bimbingan intensif Tesis, Disertasi, dan
              publikasi Jurnal Internasional.
            </p>

            {/* Benefit Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {benefits.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircleIcon className="w-5 h-5 text-orange-500 shrink-0" />
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href={`https://wa.me/${csNumber}?text=Halo%20LPS%20Education,%20saya%20tertarik%20konsultasi%20Program%20Pascasarjana`}
                target="_blank"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-300 bg-orange-600 hover:bg-orange-700 rounded-xl shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:-translate-y-0.5"
              >
                Konsultasi Program
                <ArrowRightIcon className="w-5 h-5 ml-2" />
              </Link>

              <Link
                href="#kurikulum-pascasarjana"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl hover:border-orange-500 hover:text-orange-600 dark:hover:border-orange-400 dark:hover:text-orange-400 transition-colors"
              >
                Lihat Kurikulum
              </Link>
            </div>

            <p className="mt-6 text-sm text-slate-500 dark:text-slate-500">
              *Tersedia untuk berbagai disiplin ilmu (Sains, Sosial, Humaniora,
              Teknik, Kedokteran)
            </p>
          </div>

          {/* --- RIGHT COLUMN: VISUAL --- */}
          <div className="relative order-1 lg:order-2">
            {/* Image Wrapper dengan styling unik (Rounded + Border) */}
            <div className="relative z-10 rounded-4xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 aspect-4/5 lg:aspect-square">
              <Image
                src="https://images.unsplash.com/photo-1544161515-4ab6ce6db48c?q=80&w=1000&auto=format&fit=crop"
                alt="Bimbingan Tesis dan Disertasi Mahasiswa S2 S3"
                fill
                priority
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 50vw"
              />

              {/* Overlay Gradient untuk kesan "Deep" */}
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/80 via-transparent to-transparent opacity-60"></div>

              {/* Floating Card: Research Focus */}
              <div className="absolute bottom-8 left-8 right-8 p-5 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-xl shadow-lg border-l-4 border-orange-500">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-orange-50 dark:bg-orange-900/30 rounded-lg text-orange-600 dark:text-orange-400">
                    <DocumentTextIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      Research & Publication
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 leading-snug">
                      Pendampingan penulisan Jurnal Nasional & Internasional
                      (Scopus/Sinta).
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Abstract Shape behind image */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl -z-10"></div>
            <div className="absolute -bottom-5 -left-5 w-24 h-24 border-2 border-orange-200 dark:border-orange-800 rounded-full -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
