import React from "react";
import {
  CalendarDaysIcon,
  ClockIcon,
  UserGroupIcon,
  AdjustmentsHorizontalIcon,
  ForwardIcon,
  SunIcon,
  ChatBubbleLeftRightIcon,
  ArrowPathIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";

// Tipe data untuk item jadwal
interface ScheduleItem {
  text: string;
  icon: React.ElementType;
}

// Data jadwal dengan ikon yang relevan
const schedulePoints: ScheduleItem[] = [
  {
    text: "Jadwal belajar disesuaikan dengan permintaan siswa/orangtua",
    icon: CalendarDaysIcon,
  },
  {
    text: "Durasi belajar per sesi 1,5 – 2 jam",
    icon: ClockIcon,
  },
  {
    text: "Admin khusus penjadwalan untuk mengatur jadwal",
    icon: UserGroupIcon,
  },
  {
    text: "Frekuensi belajar menyesuaikan paket sesi yang diambil",
    icon: AdjustmentsHorizontalIcon,
  },
  {
    text: "Bisa belajar lebih dari satu sesi per hari (Intensif)",
    icon: ForwardIcon,
  },
  {
    text: "Jadwal tersedia Senin – Minggu (termasuk hari libur)",
    icon: SunIcon,
  },
  {
    text: "Pembatalan jadwal dikomunikasikan ke admin penjadwalan",
    icon: ChatBubbleLeftRightIcon,
  },
  {
    text: "Pergantian pengajar jika siswa merasa tidak cocok",
    icon: ArrowPathIcon,
  },
  {
    text: "Request PR latihan soal untuk belajar mandiri",
    icon: DocumentTextIcon,
  },
];

export default function JadwalBelajarCPNS() {
  return (
    <section className="py-20 bg-white dark:bg-slate-950 transition-colors duration-300 font-poppins">
      <div className="container-all mx-auto ">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mb-4 leading-tight">
            Jadwal Belajar{" "}
            <span className="text-orange-500 dark:text-orange-400">
              Les Privat CPNS
            </span>
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Kami memahami kesibukan Anda. LPS Education menawarkan fleksibilitas
            penuh agar persiapan tes CPNS tidak mengganggu rutinitas harian
            Anda.
          </p>
        </div>

        {/* Grid Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {schedulePoints.map((item, index) => (
            <div
              key={index}
              className="group flex items-start p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
            >
              {/* Icon Container */}
              <div className="shrink-0 mr-4 mt-0.5">
                <div className="p-2 rounded-lg bg-orange-50 dark:bg-orange-900/20 text-orange-500 dark:text-orange-400 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                  <item.icon className="w-6 h-6" aria-hidden="true" />
                </div>
              </div>

              {/* Text Content */}
              <p className="text-base text-slate-700 dark:text-slate-300 font-medium leading-relaxed group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
