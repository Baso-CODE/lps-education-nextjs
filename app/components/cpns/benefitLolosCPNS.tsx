import Image from "next/image";

interface BenefitItem {
  id: number;
  title: string;
  description: string;
  icon: string;
}

const benefits: BenefitItem[] = [
  {
    id: 1,
    title: "Penghasilan Stabil & Menjamin",
    icon: "/images/icon/cpns/benefits/salary.webp",
    description:
      "Nikmati keamanan finansial dengan gaji dan tunjangan yang stabil, menjamin kehidupan Anda di masa depan.",
  },
  {
    id: 2,
    title: "Jaminan Pensiun & Hari Tua",
    icon: "/images/icon/cpns/benefits/pension.webp",
    description:
      "Masa tua yang tenang dengan jaminan pensiun dan tunjangan hari tua, memberikan ketenangan pikiran bagi Anda dan keluarga.",
  },
  {
    id: 3,
    title: "Kesempatan Pengembangan Karir",
    icon: "/images/icon/cpns/benefits/career-growth.webp",
    description:
      "Berbagai peluang untuk meningkatkan kompetensi melalui diklat, pelatihan, dan jenjang karir yang jelas di instansi pemerintah.",
  },
  {
    id: 4,
    title: "Asuransi Kesehatan & Jaminan Sosial",
    icon: "/images/icon/cpns/benefits/health.webp",
    description:
      "Perlindungan kesehatan lengkap untuk Anda dan keluarga melalui BPJS Kesehatan serta berbagai jaminan sosial lainnya.",
  },
  {
    id: 5,
    title: "Tunjangan Kinerja & Fasilitas",
    icon: "/images/icon/cpns/benefits/allowance.webp",
    description:
      "Mendapatkan tunjangan kinerja, tunjangan kemahalan, dan fasilitas lain yang meningkatkan kesejahteraan.",
  },
  {
    id: 6,
    title: "Pengabdian untuk Negeri",
    icon: "/images/icon/cpns/benefits/service.webp",
    description:
      "Kesempatan mulia untuk berkontribusi langsung dalam pembangunan negara dan melayani masyarakat Indonesia.",
  },
];

export default function BenefitLolosCPNS() {
  return (
    <section className="py-16 md:py-24 bg-white dark:bg-slate-950 transition-colors duration-300 font-poppins">
      <div className="container-all mx-auto ">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-slate-100 mb-4 tracking-tight leading-tight">
            Raih{" "}
            <span className="text-orange-500 dark:text-orange-400">
              Keuntungan Besar
            </span>{" "}
            Menjadi PNS!
          </h2>
          <p className="text-md md:text-base text-slate-700 dark:text-slate-400 max-w-4xl mx-auto leading-relaxed">
            Menjadi Pegawai Negeri Sipil (PNS) bukan sekadar pekerjaan, ini
            adalah karir dengan beragam jaminan dan kesempatan emas. Berikut
            adalah keuntungan yang menanti Anda.
          </p>
        </div>

        {/* Grid Card Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {benefits.map((item) => (
            <div
              key={item.id}
              className="group relative flex flex-col p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              {/* Icon Wrapper */}
              <div className="mb-5 inline-flex items-center justify-center w-16 h-16 rounded-xl bg-orange-50 dark:bg-orange-900/20 group-hover:scale-110 transition-transform duration-300">
                <div className="relative w-24 h-24">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    fill
                    className="object-contain drop-shadow-sm"
                  />
                </div>
              </div>

              {/* Content */}
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 mb-3 group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors">
                {item.title}
              </h3>

              <p className="text-sm md:text-[15px] text-slate-700 dark:text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
