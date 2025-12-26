"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckIcon } from "@heroicons/react/20/solid";

const fiturData = [
  {
    title: "Les Privat Akademik",
    description:
      "Program les privat akademik untuk membantu siswa dari berbagai jenjang pendidikan dalam memahami pelajaran dan mencapai hasil terbaik.",
    image: "/images/fiturLayanan/AKADEMIK.webp",
    items: [
      "Les Privat SD",
      "Les Privat SMP",
      "Les Privat SMA",
      "Les Privat TKA (Tes Kemampuan Akademik)",
      "Les Privat Mahasiswa",
      "Les Privat Olimpiade",
      "Les Privat TOEFL/IELTS",
    ],
  },
  {
    title: "Les Privat Masuk PTN",
    description:
      "Persiapan intensif bagi siswa yang ingin masuk perguruan tinggi negeri favorit dengan bimbingan sesuai jalur masuk yang dipilih.",
    image: "/images/fiturLayanan/MASUK_PTN.webp",
    isReverse: true,
    isMultiColumn: true,
    items: [
      "UTBK SNBT",
      "Simak UI",
      "Simak KKI",
      "Simak S2/S3/PPDS",
      "IUP UGM",
      "UTUL UGM",
      "SM ITB",
      "IUP ITB",
      "SM ITS",
      "IUP ITS",
      "UM UNDIP",
      "IUP Undip",
      "UM Unair",
      "IUP Unair",
      "SMUP Unpad",
      "SM-IPB",
      "Penmaba UNJ",
      "UM UNS",
      "SEMA UPNVJ",
      "UM UNHAS",
    ],
  },
  {
    title: "Les Privat Kedinasan",
    description:
      "Bimbingan khusus untuk menghadapi seleksi ketat masuk sekolah kedinasan dan persiapan tes kompetitif lainnya.",
    image: "/images/fiturLayanan/KEDINASAN.webp",
    items: [
      "Les Privat CPNS",
      "Les Privat AKPOL",
      "Les Privat STAN/STIS",
      "Les Privat Sekolah Kedinasan lainnya",
    ],
  },
];

export default function FiturDanLayanan() {
  return (
    // Update: Background section
    <section className="py-20 bg-white dark:bg-slate-900 overflow-hidden container-all  transition-colors duration-300 font-poppins">
      <div className="space-y-24 md:space-y-32">
        {fiturData.map((fitur, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className={`flex flex-col gap-10 md:gap-10 items-center ${
              fitur.isReverse ? "md:flex-row-reverse" : "md:flex-row"
            }`}
          >
            {/* Bagian Gambar */}
            <div className="w-full md:w-1/2 group">
              <div className="relative overflow-hidden rounded-[5rem] shadow-2xl dark:shadow-orange-900/20 transition-transform duration-500 group-hover:scale-[1.02]">
                <Image
                  src={fitur.image}
                  alt={fitur.title}
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-orange-600/5 group-hover:bg-transparent transition-colors duration-300" />
              </div>
            </div>

            {/* Bagian Konten */}
            <div className="w-full md:w-1/2 text-left">
              {/* Update: Title color */}
              <h2 className="text-[1.3rem] md:text-2xl font-bold text-orange-600 dark:text-orange-500 mb-4">
                {fitur.title}
              </h2>
              {/* Update: Description color */}
              <p className="text-slate-800 dark:text-slate-300 text-base mb-8 leading-relaxed">
                {fitur.description}
              </p>

              <ul
                className={`grid gap-3 ${
                  fitur.isMultiColumn
                    ? "grid-cols-1 sm:grid-cols-2"
                    : "grid-cols-1"
                }`}
              >
                {fitur.items.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 group">
                    {/* Update: Check icon container background */}
                    <div className="shrink-0 w-5 h-5 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center group-hover:bg-green-500 transition-colors duration-300">
                      <CheckIcon className="w-3.5 h-3.5 text-green-600 dark:text-green-400 group-hover:text-white" />
                    </div>
                    {/* Update: List item text color */}
                    <span className="text-slate-700 dark:text-slate-200 text-md md:text-base font-medium">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
