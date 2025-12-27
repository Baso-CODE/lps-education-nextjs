import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AcademicCapIcon,
  BeakerIcon,
  ClockIcon,
  ChatBubbleLeftRightIcon,
  BookOpenIcon,
  CheckBadgeIcon,
  ArrowLongRightIcon,
} from "@heroicons/react/24/solid";

interface HeroMahasiswaProps {
  city?: string;
  csNumber?: string;
}

export default function HeroMahasiswa({
  city,
  csNumber = "6285887562039",
}: HeroMahasiswaProps) {
  // Logic Text Lokasi
  const locationText = city ? `di ${city}` : "di Indonesia";

  // Key Points Data
  const keyPoints = [
    { text: "Pendampingan Mata Kuliah Sulit", icon: BeakerIcon },
    { text: "Tutor Praktisi & Akademisi (S2/S3)", icon: AcademicCapIcon },
    { text: "Bimbingan Skripsi & Tesis", icon: BookOpenIcon },
    { text: "Jadwal Fleksibel (Online/Offline)", icon: ClockIcon },
  ];

  return (
    <section className="relative overflow-hidden bg-white dark:bg-slate-950 transition-colors duration-300 font-poppins">
      {/* --- BACKGROUND ACCENTS --- */}
      {/* Subtle geometric blurs for modern feel */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-150 h-150 bg-slate-100 dark:bg-slate-900 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-125 h-125 bg-orange-50 dark:bg-orange-900/10 rounded-full blur-3xl opacity-60 pointer-events-none"></div>

      <div className="container-all mx-auto py-16 lg:py-24 relative z-10 mt-5 md:mt-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-6 items-center">
          {/* --- LEFT COLUMN: TEXT CONTENT --- */}
          <div className="flex flex-col space-y-8 order-2 lg:order-1 text-center lg:text-left">
            {/* Badge (Eyebrow) */}
            <div className="inline-flex justify-center lg:justify-start">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-orange-50 dark:bg-orange-900/30 border border-orange-100 dark:border-orange-800 text-orange-700 dark:text-orange-400 text-xs font-bold tracking-wide uppercase shadow-sm">
                <AcademicCapIcon className="w-4 h-4 mr-2" />
                Program Les Privat Mahasiswa
              </span>
            </div>

            {/* Main Heading H1 */}
            <div className="space-y-4">
              <h1 className="text-2xl sm:text-3xl  font-extrabold text-slate-900 dark:text-white leading-[1.15] tracking-tight">
                Solusi Akademik & <br className="hidden lg:block" />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-600 to-amber-500">
                  Perbaikan IPK
                </span>{" "}
                Mahasiswa
              </h1>
              <h2 className="text-xl font-medium text-slate-600 dark:text-slate-300">
                Les Privat Mahasiswa{" "}
                <span className="font-bold text-slate-800 dark:text-white border-b-2 border-orange-500">
                  {locationText}
                </span>
              </h2>
            </div>

            {/* Description */}
            <p className="md:text-[0.95rem] text-md text-slate-700 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Menghadapi mata kuliah sulit, persiapan ujian semester, atau
              kendala dalam penyusunan tugas akhir? Dapatkan pendampingan
              personal dari tutor ahli untuk meningkatkan performa akademik
              Anda.
            </p>

            {/* Key Points Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3 w-full mx-auto lg:mx-0">
              {keyPoints.map((item, idx) => (
                <div key={idx} className="flex items-start space-x-3">
                  <div className="shrink-0 mt-1">
                    <CheckBadgeIcon className="w-5 h-5 text-orange-500 dark:text-orange-400" />
                  </div>
                  <span className="text-sm sm:text-[0.95rem]  text-slate-700 dark:text-slate-200">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Link
                href={`https://wa.me/${csNumber}?text=Halo%20LPS%20Education,%20saya%20mahasiswa%20ingin%20konsultasi%20les%20privat%20${
                  city ? "di " + city : ""
                }`}
                target="_blank"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-300 bg-orange-600 rounded-lg shadow-lg hover:bg-orange-700 hover:-translate-y-1 focus:ring-4 focus:ring-orange-500/30"
              >
                <ChatBubbleLeftRightIcon className="w-5 h-5 mr-2" />
                Konsultasi Akademik
              </Link>

              <Link
                href="#mata-kuliah"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-slate-700 dark:text-slate-200 transition-all duration-300 bg-transparent border border-slate-300 dark:border-slate-700 rounded-lg hover:border-orange-500 hover:text-orange-600 dark:hover:border-orange-400 dark:hover:text-orange-400 bg-slate-50 dark:bg-slate-900"
              >
                Lihat Mata Kuliah
                <ArrowLongRightIcon className="w-5 h-5 ml-2" />
              </Link>
            </div>

            {/* Trust Indicator */}
            <p className="text-xs text-slate-500 dark:text-slate-500 font-medium pt-2">
              *Tersedia untuk berbagai Jurusan (Teknik, Ekonomi, Kedokteran, IT,
              dll)
            </p>
          </div>

          {/* --- RIGHT COLUMN: VISUAL --- */}
          <div className="relative order-1 lg:order-2 flex justify-center lg:justify-end">
            {/* Image Container */}
            <div className="relative w-full max-w-lg aspect-4/5 md:aspect-square lg:aspect-4/5 rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
              <Image
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt={`Les Privat Mahasiswa ${
                  city ? "di " + city : ""
                } - Pendampingan Kuliah`}
                fill
                priority
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />

              {/* Overlay Gradient for Text Readability if needed */}
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 via-transparent to-transparent opacity-60"></div>
            </div>

            {/* Floating Card: GPA Booster */}
            <div className="absolute top-8 -left-4 md:-left-12 p-4 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 flex items-center gap-3 animate-[bounce_4s_infinite]">
              <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 font-bold">
                A
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">
                  Target
                </p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  IPK Cumlaude
                </p>
              </div>
            </div>

            {/* Floating Card: Thesis Help */}
            <div className="absolute bottom-8 -right-4 md:-right-8 p-4 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <BookOpenIcon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">
                  Support
                </p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  Bimbingan Skripsi
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
