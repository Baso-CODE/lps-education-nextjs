import {
  AdjustmentsHorizontalIcon,
  ArrowPathIcon,
  CalendarDaysIcon,
  ChatBubbleLeftRightIcon,
  ClockIcon,
  DocumentTextIcon,
  ForwardIcon,
  SunIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import React from "react";

// Tipe data untuk item jadwal
interface ScheduleItem {
  text: string;
  icon: React.ElementType;
}

interface Props {
  city: string;
}

export default function JadwalBelajarCPNS({ city }: Props) {
  const headlines = [
    `Jadwal Belajar Les Privat CPNS di ${city}`,
    `Fleksibilitas Waktu Bimbingan CPNS Area ${city}`,
    `Atur Jadwal Persiapan CPNS Anda di ${city}`,
    `Program CPNS Jadwal Fleksibel Khusus ${city}`,
    `Waktu Belajar Personal untuk Peserta ${city}`,
  ];

  const descriptions = [
    `Kami memahami kesibukan Anda. LPS Education menawarkan fleksibilitas penuh agar persiapan tes CPNS tidak mengganggu rutinitas harian warga ${city}.`,
    `Bagi Anda yang berdomisili di ${city}, kami menyediakan opsi jadwal yang bisa disesuaikan sepenuhnya dengan jam kerja atau kuliah Anda.`,
    `Jangan biarkan kesibukan di ${city} menghalangi mimpi jadi ASN. Atur sendiri kapan Anda ingin belajar bersama tutor kami.`,
    `Solusi belajar tanpa bentrok jadwal. Khusus peserta area ${city}, tim admin kami siap membantu menyusun timeline belajar yang efektif.`,
    `Nikmati kebebasan menentukan sesi belajar. Tutor kami di ${city} siap mengikuti ketersediaan waktu Anda, baik pagi, sore, maupun malam.`,
  ];

  // Logic pemilihan variasi konsisten
  const index = city.length % headlines.length;
  const dynamicHeadline = headlines[index];
  const dynamicDesc = descriptions[index];

  // ---------------------------------------------------------
  // DYNAMIC LIST ITEMS (Inject City Context)
  // ---------------------------------------------------------
  const schedulePoints: ScheduleItem[] = [
    {
      text: `Jadwal belajar disesuaikan dengan permintaan siswa di ${city}`,
      icon: CalendarDaysIcon,
    },
    {
      text: "Durasi belajar optimal per sesi 1,5 – 2 jam (Efektif)",
      icon: ClockIcon,
    },
    {
      text: `Admin khusus area ${city} siap membantu pengaturan jadwal`,
      icon: UserGroupIcon,
    },
    {
      text: "Frekuensi belajar fleksibel menyesuaikan target paket sesi",
      icon: AdjustmentsHorizontalIcon,
    },
    {
      text: "Bisa request belajar intensif (lebih dari 1 sesi per hari)",
      icon: ForwardIcon,
    },
    {
      text: `Layanan tersedia Senin – Minggu bagi peserta ${city}`,
      icon: SunIcon,
    },
    {
      text: "Reschedule/Pembatalan mudah via admin operasional",
      icon: ChatBubbleLeftRightIcon,
    },
    {
      text: "Garansi ganti pengajar jika metode kurang cocok",
      icon: ArrowPathIcon,
    },
    {
      text: "Gratis request PR/Drilling soal untuk latihan mandiri",
      icon: DocumentTextIcon,
    },
  ];
  return (
    <section className="py-20 bg-white dark:bg-slate-950 transition-colors duration-300 font-poppins">
      <div className="container-all mx-auto ">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white mb-4 leading-tight px-4">
            {dynamicHeadline}
          </h2>
          <p className="text-base text-slate-800 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed px-4">
            {/* Render Dynamic Description */}
            {dynamicDesc}
          </p>
        </div>

        {/* Grid Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {schedulePoints.map((item, index) => (
            <div
              key={index}
              className="group flex items-start p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              {/* Icon Container */}
              <div className="shrink-0 mr-4 mt-0.5">
                <div className="p-2 rounded-lg bg-orange-50 dark:bg-orange-900/20 text-orange-500 dark:text-orange-400 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                  <item.icon className="w-6 h-6" aria-hidden="true" />
                </div>
              </div>

              {/* Text Content */}
              <p className="text-md md:text-[0.95rem] text-slate-800 dark:text-slate-300  group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
