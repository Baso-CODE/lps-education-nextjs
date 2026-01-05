import {
  AcademicCapIcon,
  BeakerIcon,
  BookOpenIcon,
  BriefcaseIcon,
  BuildingLibraryIcon,
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  ClockIcon,
  TrophyIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import { Metadata } from "next";

// --- METADATA SEO ---
export const metadata: Metadata = {
  title: "Konsultasi Program Belajar - LPS Education",
  description:
    "Konsultasi gratis bersama tim akademik LPS Education. Pilih program belajar yang sesuai (UTBK, CPNS, Kedinasan, Pascasarjana, dll) dan hubungi kami via WhatsApp.",
  robots: {
    index: true,
    follow: true,
  },
};

// --- DATA PROGRAM ---
const programs = [
  {
    id: "utbk",
    label: "UTBK SNBT & Masuk PTN",
    description: "Persiapan intensif TPS, Literasi, dan Penalaran Matematika.",
    icon: AcademicCapIcon,
  },
  {
    id: "cpns",
    label: "CPNS & Sekolah Kedinasan",
    description: "Bimbingan SKD (TWK, TIU, TKP) dan SKB sistem CAT.",
    icon: BuildingLibraryIcon,
  },
  {
    id: "simak",
    label: "SIMAK UI & KKI",
    description: "Program khusus jalur mandiri UI (Reguler/Internasional).",
    icon: BookOpenIcon,
  },
  {
    id: "mahasiswa",
    label: "Mahasiswa / Universitas",
    description: "Pendampingan mata kuliah, kalkulus, statistika, dll.",
    icon: UserGroupIcon,
  },
  {
    id: "sekolah",
    label: "SD, SMP, SMA (Kurikulum Nasional)",
    description: "Les privat mapel sekolah, PR, dan persiapan ujian harian.",
    icon: BeakerIcon,
  },
  {
    id: "pascasarjana",
    label: "Pascasarjana (S2/S3)",
    description: "TPA Bappenas, TOEFL, Tesis, Disertasi, dan Olah Data.",
    icon: BriefcaseIcon,
  },
  {
    id: "olimpiade",
    label: "OSN, ISMO, IMO (Olimpiade)",
    description: "Pembinaan kompetisi sains nasional & internasional.",
    icon: TrophyIcon,
  },
  {
    id: "tka",
    label: "Tes Kemampuan Akademik (TKA)",
    description: "Penguatan materi akademik spesifik (Saintek/Soshum).",
    icon: ChartBarIcon,
  },
];

// --- HELPER: GENERATE WA LINK ---
const generateWhatsappLink = (programName: string) => {
  const phoneNumber = "6281311778441";
  const message = `Halo Kak Fina, saya tertarik untuk konsultasi program ${programName} di LPS Education.\n\n📚 Program: ${programName}\n🌐 Website: https://lesprivatsnbt.com\n\nMohon informasi lebih lanjut. Terima kasih.`;

  return `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(
    message
  )}`;
};

// --- MAIN COMPONENT ---
export default function KonsultasiPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-poppins">
      <main className="max-w-5xl mx-auto px-6 py-20 lg:py-24">
        {/* 1. HERO / HEADER SECTION */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full mb-6 text-orange-600 dark:text-orange-400">
            <ChatBubbleLeftRightIcon className="w-8 h-8" />
          </div>

          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">
            Konsultasi Program Belajar
          </h1>

          <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto">
            Konsultasi gratis bersama tim akademik LPS Education untuk
            menentukan program yang paling sesuai dengan kebutuhan dan target
            Anda.
          </p>

          <div className="mt-8 flex items-center justify-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-500">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Silakan pilih program di bawah ini untuk terhubung ke WhatsApp
          </div>
        </div>

        {/* 2. PROGRAM SELECTION GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
          {programs.map((program) => (
            <a
              key={program.id}
              href={generateWhatsappLink(program.label)}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-orange-500 dark:hover:border-orange-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ease-out flex items-start gap-5 cursor-pointer">
              {/* Icon Wrapper */}
              <div className="shrink-0 w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center group-hover:bg-orange-50 dark:group-hover:bg-orange-900/20 group-hover:text-orange-600 dark:group-hover:text-orange-500 transition-colors duration-300">
                <program.icon className="w-6 h-6" strokeWidth={1.5} />
              </div>

              {/* Text Content */}
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-500 transition-colors duration-300">
                  {program.label}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors duration-300">
                  {program.description}
                </p>
              </div>

              {/* External Link Indicator (Hidden by default, shows on hover) */}
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-orange-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-5 h-5">
                  <path
                    fillRule="evenodd"
                    d="M4.25 5.5a.75.75 0 00-.75.75v8.5c0 .414.336.75.75.75h8.5a.75.75 0 00.75-.75v-4a.75.75 0 011.5 0v4A2.25 2.25 0 0112.75 17h-8.5A2.25 2.25 0 012 14.75v-8.5A2.25 2.25 0 014.25 4h5a.75.75 0 010 1.5h-5z"
                    clipRule="evenodd"
                  />
                  <path
                    fillRule="evenodd"
                    d="M6.194 12.753a.75.75 0 001.06.053L16.5 4.44v2.81a.75.75 0 001.5 0v-4.5a.75.75 0 00-.75-.75h-4.5a.75.75 0 000 1.5h2.553l-9.056 8.194a.75.75 0 00-.053 1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            </a>
          ))}
        </div>

        {/* 3. FOOTER NOTE */}
        <div className="mt-16 text-center border-t border-slate-200 dark:border-slate-800 pt-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-900 rounded-full text-sm text-slate-600 dark:text-slate-400">
            <ClockIcon className="w-4 h-4" />
            <span>Admin merespon cepat pada jam kerja (08.00 - 20.00 WIB)</span>
          </div>
          <p className="mt-4 text-xs text-slate-400 dark:text-slate-500">
            LPS Education - Partner Pendidikan Terpercaya Sejak 2014
          </p>
        </div>
      </main>
    </div>
  );
}
