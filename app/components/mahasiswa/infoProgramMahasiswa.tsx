import React from "react";
import Link from "next/link";
import {
  AcademicCapIcon,
  BookOpenIcon,
  ClockIcon,
  ChartBarIcon,
} from "@heroicons/react/24/outline";

interface InfoProgramMahasiswaProps {
  city?: string;
}

export default function InfoProgramMahasiswa({
  city,
}: InfoProgramMahasiswaProps) {
  // Logika dinamis untuk judul berdasarkan props 'city'
  const titleText = city
    ? `Bimbel Les Privat Mahasiswa di ${city}`
    : "Bimbel Les Privat Mahasiswa LPS Education";

  const descriptionText = city
    ? `Solusi akademik terbaik bagi mahasiswa di ${city} untuk meningkatkan IPK, memahami mata kuliah sulit, hingga pendampingan skripsi bersama tutor ahli.`
    : "Partner akademik terpercaya bagi mahasiswa universitas di seluruh Indonesia. Tingkatkan performa studi Anda dengan bimbingan personal yang terarah.";

  const features = [
    {
      title: "Pendampingan Mata Kuliah",
      desc:
        "Bimbingan intensif untuk mata kuliah dasar hingga lanjutan. Pahami materi sulit seperti Kalkulus, Akuntansi, Fisika Dasar, hingga Coding dengan lebih mudah.",
      icon: BookOpenIcon,
    },
    {
      title: "Tutor & Praktisi Ahli",
      desc:
        "Belajar langsung dari Dosen, Asisten Dosen, dan Alumni UI/PTN Favorit dengan IPK Cumlaude yang berpengalaman mengajar kurikulum universitas.",
      icon: AcademicCapIcon,
    },
    {
      title: "Target Akademik Terukur",
      desc:
        "Fokus pada peningkatan Indeks Prestasi (IP), persiapan maksimal menghadapi UTS & UAS, serta pendampingan penyusunan Skripsi/Tesis hingga lulus.",
      icon: ChartBarIcon,
    },
    {
      title: "Jadwal Sangat Fleksibel",
      desc:
        "Sistem belajar Privat (1-on-1) yang menyesuaikan kesibukan kuliah Anda. Tersedia mode Guru Datang ke Rumah (Offline) maupun Online Interaktif.",
      icon: ClockIcon,
    },
  ];

  return (
    <section className="relative py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 font-poppins">
      {/* Container */}
      <div className="container-all mx-auto">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-bold tracking-widest uppercase mb-4">
            Program Mahasiswa
          </span>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
            {titleText}
          </h2>
          <p className="text-md md:text-[0.95rem] text-slate-600 dark:text-slate-400 leading-relaxed">
            {descriptionText}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-blue-50 dark:bg-slate-800 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                <feature.icon className="w-6 h-6 text-blue-600 dark:text-blue-400 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-lg font-bold text-slate-700 dark:text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action (CTA) */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/konsultasi"
            className="w-full sm:w-auto px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-orange-500/30 text-center"
          >
            Konsultasi Gratis
          </Link>
          <Link
            href="/daftar"
            className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-slate-800 text-slate-700 dark:text-white border border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 font-semibold rounded-xl transition-all duration-300 text-center"
          >
            Daftar Sekarang
          </Link>
        </div>
      </div>
    </section>
  );
}
