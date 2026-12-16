import {
  AcademicCapIcon,
  BookOpenIcon,
  ChartBarIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";

interface InfoProgramMahasiswaProps {
  city?: string;
}

export default function InfoProgramMahasiswa({
  city,
}: InfoProgramMahasiswaProps) {
  // Fallback nama lokasi
  const cityName = city || "Indonesia";

  // ---------------------------------------------------------
  // 1. STRATEGI ANTI-DUPLIKAT (5 VARIASI HEADER)
  // ---------------------------------------------------------
  const headerVariations = [
    {
      badge: "Program Mahasiswa",
      title: `Bimbel Les Privat Mahasiswa di ${cityName}`,
      desc: `Solusi akademik terbaik bagi mahasiswa di ${cityName} untuk meningkatkan IPK, memahami mata kuliah sulit, hingga pendampingan skripsi bersama tutor ahli.`,
    },
    {
      badge: "Academic Partner",
      title: `Jasa Tutor Privat & Skripsi ${cityName}`,
      desc: `Dapatkan nilai A di mata kuliah momok. Mentor S2/S3 kami siap membantu mahasiswa ${cityName} menghadapi ujian semester dan tugas akhir.`,
    },
    {
      badge: "University Support",
      title: `Pendampingan Akademik Kuliah ${cityName}`,
      desc: `Kesulitan manajemen waktu dan materi kuliah? Kami hadir di ${cityName} dengan metode belajar personal yang fokus pada target kelulusan Anda.`,
    },
    {
      badge: "Expert Tutoring",
      title: `Les Privat Mata Kuliah ${cityName}`,
      desc: `Belajar 1-on-1 dengan praktisi dan dosen. Program khusus untuk mahasiswa universitas di ${cityName} yang ingin memperbaiki nilai transkrip.`,
    },
    {
      badge: "Success Program",
      title: `Bimbingan Belajar Mahasiswa ${cityName}`,
      desc: `Dari semester awal hingga wisuda, kami menjadi partner belajar terpercaya bagi ribuan mahasiswa ${cityName}. Konsultasikan kendala akademik Anda sekarang.`,
    },
  ];

  // Logic pemilihan variasi (Konsisten berdasarkan panjang karakter kota)
  const seed = city ? city.length : 0;
  const index = seed % headerVariations.length;
  const content = headerVariations[index];

  // ---------------------------------------------------------
  // 2. DYNAMIC FEATURES (INJECT CITY NAME)
  // ---------------------------------------------------------
  const features = [
    {
      title: "Pendampingan Mata Kuliah",
      desc: `Bimbingan intensif untuk mata kuliah dasar hingga lanjutan bagi mahasiswa ${cityName}. Pahami materi sulit seperti Kalkulus, Akuntansi, hingga Coding dengan lebih mudah.`,
      icon: BookOpenIcon,
    },
    {
      title: "Tutor & Praktisi Ahli",
      desc: "Belajar langsung dari Dosen, Asisten Dosen, dan Alumni UI/PTN Favorit dengan IPK Cumlaude yang berpengalaman mengajar kurikulum universitas.",
      icon: AcademicCapIcon,
    },
    {
      title: "Target Akademik Terukur",
      desc: `Fokus pada peningkatan Indeks Prestasi (IP) mahasiswa ${cityName}, persiapan maksimal menghadapi UTS & UAS, serta pendampingan Skripsi/Tesis.`,
      icon: ChartBarIcon,
    },
    {
      title: "Jadwal Sangat Fleksibel",
      desc: `Sistem belajar Privat (1-on-1) yang menyesuaikan kesibukan kuliah Anda di ${cityName}. Tersedia mode Guru Datang ke Rumah (Offline) maupun Online.`,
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
            {content.badge}
          </span>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight px-4">
            {content.title}
          </h2>
          <p className="text-md md:text-[0.95rem] text-slate-600 dark:text-slate-400 leading-relaxed px-4">
            {content.desc}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-4">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="group bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 bg-blue-50 dark:bg-slate-800 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                <feature.icon className="w-6 h-6 text-blue-600 dark:text-blue-400 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-base font-bold text-slate-700 dark:text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action (CTA) */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-4 px-4">
          <Link prefetch={false}
            href={`https://wa.me/6285887562039?text=Halo%20Admin,%20saya%20mahasiswa%20dari%20${cityName}%20ingin%20konsultasi%20program%20belajar.`}
            target="_blank"
            className="w-full sm:w-auto px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-orange-500/30 text-center">
            Konsultasi Gratis
          </Link>
          <Link prefetch={false}
            href="/daftar"
            className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-slate-800 text-slate-700 dark:text-white border border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 font-semibold rounded-xl transition-all duration-300 text-center">
            Daftar Sekarang
          </Link>
        </div>
      </div>
    </section>
  );
}
