import React from "react";
import Image from "next/image";

// Definisi Interface untuk Type Safety
interface StageItem {
  id: number;
  title: string;
  description: string;
  icon: string;
}

// Data Tahapan (Static Data)
const stages: StageItem[] = [
  {
    id: 1,
    title: "Pendaftaran Online",
    icon: "/images/icon/cpns/cpns-stage/registration.webp",
    description:
      "Peserta membuat akun di portal SSCASN, mengisi data diri, memilih instansi dan formasi, serta mengunggah dokumen persyaratan.",
  },
  {
    id: 2,
    title: "Seleksi Administrasi",
    icon: "/images/icon/cpns/cpns-stage/admin-selection.webp",
    description:
      "Verifikasi dokumen dan kualifikasi yang diunggah. Peserta yang lolos akan diumumkan dan berhak mengikuti tahap selanjutnya.",
  },
  {
    id: 3,
    title: "Seleksi Kompetensi Dasar (SKD)",
    icon: "/images/icon/cpns/cpns-stage/skd-test.webp",
    description:
      "Ujian berbasis komputer (CAT) meliputi Tes Wawasan Kebangsaan (TWK), Tes Intelegensi Umum (TIU), dan Tes Karakteristik Pribadi (TKP).",
  },
  {
    id: 4,
    title: "Seleksi Kompetensi Bidang (SKB)",
    icon: "/images/icon/cpns/cpns-stage/skb-test.webp",
    description:
      "Ujian lanjutan yang spesifik sesuai formasi jabatan, bisa berupa tes wawancara, praktik kerja, psikotes, atau tes keahlian lainnya.",
  },
  {
    id: 5,
    title: "Pengumuman Kelulusan Akhir",
    icon: "/images/icon/cpns/cpns-stage/announcement.webp",
    description:
      "Pengumuman resmi peserta yang lolos seleksi berdasarkan integrasi nilai SKD dan SKB.",
  },
  {
    id: 6,
    title: "Pemberkasan & Usul NIP",
    icon: "/images/icon/cpns/cpns-stage/documents.webp",
    description:
      "Peserta melengkapi berkas administrasi yang diperlukan untuk pengusulan Nomor Induk Pegawai (NIP).",
  },
  {
    id: 7,
    title: "Penetapan NIP & SK CPNS",
    icon: "/images/icon/cpns/cpns-stage/pns-status.webp",
    description:
      "NIP ditetapkan dan Surat Keputusan (SK) Calon Pegawai Negeri Sipil (CPNS) diterbitkan, menandai status sebagai CPNS.",
  },
  {
    id: 8,
    title: "Pelantikan & Sumpah Jabatan",
    icon: "/images/icon/cpns/cpns-stage/oath.webp",
    description:
      "Resmi dilantik dan diambil sumpah sebagai Pegawai Negeri Sipil (PNS), siap mengabdi untuk negara.",
  },
];

export default function CpnsStages() {
  return (
    <section className="py-20 bg-white dark:bg-slate-950 transition-colors duration-300 font-poppins">
      <div className="container-all mx-auto ">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mb-4 leading-tight">
            Tahapan Menuju{" "}
            <span className="text-orange-500 dark:text-orange-400">
              PNS Impian
            </span>{" "}
            Anda
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Dari pendaftaran hingga resmi dilantik, kami memandu Anda memahami
            setiap langkah krusial dalam seleksi CPNS.
          </p>
        </div>

        {/* Grid Tahapan */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stages.map((stage) => (
            <div
              key={stage.id}
              className="group relative bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full"
            >
              {/* Header Card: Icon & Number */}
              <div className="flex justify-between items-start mb-5">
                {/* Icon Wrapper */}
                <div className="w-24 h-24 relative shrink-0 rounded-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center justify-center">
                  <div className="relative w-24 h-24">
                    <Image
                      src={stage.icon}
                      alt={stage.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>

                {/* Number Badge */}
                <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg text-xs font-bold bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400">
                  Step {stage.id}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="text-md font-bold text-slate-900 dark:text-white mb-3 group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors duration-200">
                  {stage.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {stage.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
