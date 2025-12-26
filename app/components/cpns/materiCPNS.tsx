import React from "react";
import {
  CpuChipIcon,
  GlobeAltIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";

interface MaterialItem {
  title: string;
  description: string;
  icon: React.ElementType;
}

const materials: MaterialItem[] = [
  {
    title: "Tes Intelegensi Umum (TIU)",
    description:
      "Menguji kemampuan analisis, logika, numerik, serta pemahaman verbal untuk mengukur kecerdasan umum.",
    icon: CpuChipIcon,
  },
  {
    title: "Tes Wawasan Kebangsaan (TWK)",
    description:
      "Mengukur pengetahuan kebangsaan, sejarah, serta pemahaman nilai dasar NKRI.",
    icon: GlobeAltIcon,
  },
  {
    title: "Tes Karakteristik Pribadi (TKP)",
    description:
      "Menilai sikap, perilaku, dan kepribadian yang relevan dengan pelayanan publik.",
    icon: UserGroupIcon,
  },
];

export default function MateriLPSCPNS() {
  return (
    <section className="py-16 md:py-20 bg-white dark:bg-slate-950 transition-colors duration-300 container-all font-poppins">
      <div className=" mx-auto ">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <span className="text-orange-500 dark:text-orange-400 font-semibold tracking-wider uppercase text-sm mb-2 block">
            Materi Pembelajaran
          </span>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-slate-100 leading-tight">
            Materi Ujian SKD CPNS & Sekolah Kedinasan
          </h2>
          <p className="mt-4  text-slate-700 dark:text-slate-400 max-w-4xl mx-auto text-md md:text-base">
            Pelajari tiga pilar utama materi yang diujikan dalam Seleksi
            Kompetensi Dasar (SKD) dengan kurikulum terupdate dari LPS
            Education.
          </p>
        </div>

        {/* Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {materials.map((item, index) => (
            <div
              key={index}
              className="group bg-white dark:bg-slate-900 rounded-2xl p-6 md:p-8 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Icon Container */}
              <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-orange-50 dark:bg-orange-900/20 text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                <item.icon className="w-8 h-8" aria-hidden="true" />
              </div>

              {/* Content */}
              <h3 className="text-base md:text-lg font-bold text-slate-800 dark:text-white mb-3 group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors duration-300">
                {item.title}
              </h3>

              <p className="text-sm md:text-[0.95rem] leading-relaxed text-slate-700 dark:text-slate-400">
                {item.description}
              </p>

              {/* Optional Decoration Line */}
              <div className="mt-6 w-12 h-1 bg-slate-100 dark:bg-slate-800 group-hover:bg-orange-500 transition-all duration-300 rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
