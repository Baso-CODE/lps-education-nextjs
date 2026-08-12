"use client";

import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

interface Props {
  city?: string;
}

export default function ProgramBelajarLps({ city }: Props) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  // 1. Setup Nama Kota
  const cityName = city || "Indonesia";
  const citySuffix = city ? `di ${city}` : "";

  // 2. Tiga Variasi Judul (Untuk SEO Anti-Duplikat)
  const titleVariations = [
    // Variasi 1 (Standard)
    <span key="1">
      Program Belajar{" "}
      <span className="text-orange-600 dark:text-orange-500">
        LPS Education {citySuffix}
      </span>
    </span>,

    // Variasi 2 (Benefit Driven)
    <span key="2">
      Pilihan Paket Les Privat{" "}
      <span className="text-orange-600 dark:text-orange-500">
        Terbaik {citySuffix}
      </span>
    </span>,

    // Variasi 3 (Focus on Solutions)
    <span key="3">
      Solusi Belajar Privat{" "}
      <span className="text-orange-600 dark:text-orange-500">
        Lengkap {citySuffix}
      </span>
    </span>,
  ];

  // Logic Pemilihan Judul Deterministik
  const seed = city ? city.length : 0;
  const selectedTitle = titleVariations[seed % titleVariations.length];

  // 3. Dynamic Data (Injeksi City ke Konten)
  const programsData = [
    {
      id: 0,
      title: "🏠 Privat Offline",
      tagline: `Guru privat profesional datang langsung ke rumah Anda ${citySuffix}.`,
      details: (
        <div className="space-y-4">
          <p className="font-bold text-gray-800 dark:text-slate-200">
            Berlaku untuk semua jenjang pendidikan dan kebutuhan.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-slate-300 text-[0.95rem]">
            <li>
              <strong>Les Privat Offline:</strong> Guru privat datang ke rumah
              di area {cityName}.
            </li>
            <li>
              <strong>Area Jangkauan:</strong> Mencakup seluruh kecamatan di{" "}
              {cityName} dan sekitarnya.
            </li>
            <li>
              <strong>Jenjang Pendidikan:</strong> Mulai dari SD hingga
              Mahasiswa.
            </li>
            <li>
              <strong>Mata Pelajaran:</strong> Mapel sekolah, persiapan TKA,
              UTBK SNBT, Ujian Mandiri PTN (Reguler & IUP), TOEFL, CPNS, dan
              Kedinasan.
            </li>
            <li>
              <strong>Kurikulum:</strong> Nasional (Merdeka/2013), Nasional
              Plus, dan Internasional (IB, Cambridge, Singapore).
            </li>
            <li>
              <strong>Jadwal Fleksibel:</strong> Waktu belajar menyesuaikan
              permintaan siswa.
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: 1,
      title: "💻 Privat Online",
      tagline: "Belajar interaktif dari mana saja di seluruh Indonesia.",
      details: (
        <div className="space-y-4">
          <p className="font-bold text-gray-800 dark:text-slate-200">
            Efisiensi waktu dengan hasil maksimal bagi siswa {cityName}.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-slate-300 text-[0.95rem]">
            <li>
              <strong>Les Privat Online:</strong> Belajar via Zoom/Google Meet
              dengan jadwal fleksibel.
            </li>
            <li>
              <strong>Area Jangkauan:</strong> Seluruh wilayah Indonesia
              termasuk {cityName}.
            </li>
            <li>
              <strong>Preferensi Tutor:</strong> Kriteria pengajar disesuaikan
              dengan permintaan orangtua/siswa.
            </li>
            <li>
              <strong>Durasi Belajar:</strong> Sesi intensif 1,5 - 2 jam per
              pertemuan.
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: 2,
      title: "🏕️ Supercamp",
      tagline: "Program Bimbel Karantina Intensif Masuk PTN Impian.",
      details: (
        <div className="space-y-4">
          <p className="font-bold text-gray-800 dark:text-slate-200">
            Persiapan All-in untuk sukses UTBK SNBT.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[0.9rem] text-gray-700 dark:text-slate-300">
            <ul className="list-disc pl-5 space-y-1">
              <li className="font-bold text-orange-600 dark:text-orange-500">
                Sistem Belajar:
              </li>
              <li>Intensif 5 sesi per hari (Senin–Sabtu)</li>
              <li>Tryout Online mingguan</li>
              <li>Pilihan: Kelas (5-6 siswa) atau One-on-One</li>
            </ul>
            <ul className="list-disc pl-5 space-y-1">
              <li className="font-bold text-orange-600 dark:text-orange-500">
                Fasilitas Mewah:
              </li>
              <li>Penginapan, Makan & Snack</li>
              <li>Free Laundry & Antar Jemput Ujian</li>
              <li>Free Biaya Pendaftaran UTBK</li>
            </ul>
          </div>
          <p className="text-xs italic text-slate-400 mt-2">
            *Syarat & Ketentuan Berlaku
          </p>
        </div>
      ),
    },
  ];

  return (
    <section className="container-all py-10 bg-[#FFFFFF]  dark:bg-slate-900 shadow-sm font-poppins transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="font-poppins text-xl md:text-2xl font-bold text-gray-950 dark:text-white uppercase tracking-wide">
            {selectedTitle}
          </h2>
          <div className="h-1 w-20 bg-orange-500 mx-auto mt-2 rounded-full" />
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {programsData.map((program) => (
            <div
              key={program.id}
              className="overflow-hidden bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm transition-all duration-300">
              <button
                onClick={() =>
                  setActiveIndex(activeIndex === program.id ? null : program.id)
                }
                className={`w-full flex items-center justify-between p-5 text-left transition-colors
                  ${
                    activeIndex === program.id
                      ? "bg-orange-500 text-white"
                      : "bg-white dark:bg-slate-800 text-gray-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700"
                  }
                `}>
                <div className="flex flex-col">
                  <span className="text-lg font-bold uppercase">
                    {program.title}
                  </span>
                  <span
                    className={`text-xs mt-0.5 ${
                      activeIndex === program.id
                        ? "text-orange-100"
                        : "text-gray-800 dark:text-slate-400"
                    }`}>
                    {program.tagline}
                  </span>
                </div>
                <ChevronDownIcon
                  className={`w-6 h-6 transition-transform duration-300 ${
                    activeIndex === program.id ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {activeIndex === program.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}>
                    <div className="p-6 bg-white dark:bg-slate-800 border-t border-slate-100 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                      {program.details}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
