import React from "react";
import { CheckCircleIcon } from "@heroicons/react/24/solid";

// Data statis fasilitas (bisa dipindahkan ke file config jika perlu)
const facilities: string[] = [
  "Asesmen awal untuk mengukur basic kemampuan siswa",
  "Pilihan paket sesi belajar (20, 40, dan 60 sesi)",
  "Tryout Online SKD CPNS sesuai paket yang diambil",
  "Dua program belajar: Les Privat Offline & Online",
  "Modul Bahan Belajar CPNS prediktif dan lengkap",
  "Laporan progress belajar & evaluasi berkala",
  "Jadwal belajar fleksibel sesuai kesepakatan",
  "Komunikasi dengan admin khusus penjadwalan",
  "Pergantian tutor jika siswa merasa tidak cocok",
];

export default function FasilitasSiswaCPNS() {
  return (
    <section className="py-20 bg-white dark:bg-slate-950 transition-colors duration-300 font-poppins">
      <div className="container-all mx-auto ">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mb-4 leading-tight">
            Kemudahan yang Diperoleh Siswa <br className="hidden md:block" />
            <span className="text-orange-500 dark:text-orange-400">
              LPS Education
            </span>{" "}
            – Les Privat CPNS
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Kami berkomitmen memberikan fasilitas terbaik untuk menunjang
            kelancaran dan efektivitas proses belajar Anda menuju kursi ASN.
          </p>
        </div>

        {/* Grid List Facilities */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
          {facilities.map((item, index) => (
            <div
              key={index}
              className="group flex items-start p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
            >
              {/* Icon Check */}
              <div className="shrink-0 mr-4">
                <CheckCircleIcon className="w-6 h-6 text-orange-500 dark:text-orange-400 group-hover:scale-110 transition-transform duration-300" />
              </div>

              {/* Text Content */}
              <p className="text-base font-medium text-slate-700 dark:text-slate-200 leading-relaxed">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
