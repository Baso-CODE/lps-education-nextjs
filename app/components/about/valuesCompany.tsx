import Image from "next/image";

// Data Values
const valuesData = [
  {
    title: "INTEGRITY",
    description:
      "Kami menjunjung tinggi kejujuran, transparansi, dan tanggung jawab moral dalam setiap interaksi dengan siswa dan orang tua.",
    imageSrc: "/images/about-us/integrity.webp",
    altText: "Ilustrasi Integritas dan Kejujuran LPS Education",
  },
  {
    title: "EXPERTISE",
    description:
      "Didukung oleh tenaga pengajar kompeten dari PTN terbaik yang menguasai materi dan metode pengajaran terkini.",
    imageSrc: "/images/about-us/toga_1.webp",
    altText: "Ilustrasi Keahlian dan Kompetensi Akademik",
  },
  {
    title: "SYNERGY",
    description:
      "Membangun kolaborasi harmonis antara siswa, orang tua, dan lembaga untuk mencapai target akademik yang maksimal.",
    imageSrc: "/images/about-us/profesional.webp",
    altText: "Ilustrasi Sinergi dan Kolaborasi Profesional",
  },
];

export default function ValuesCompany() {
  return (
    <section className="w-full bg-slate-50 dark:bg-slate-950 py-24 transition-colors duration-300 font-poppins">
      <div className="container-all mx-auto ">
        {/* --- 1. HEADER SECTION --- */}
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Our Core Values
          </h2>
          <div className="w-16 h-1 bg-orange-500 mx-auto rounded-full mb-6"></div>
          <p className="text-md md:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Nilai-nilai utama yang menjadi fondasi LPS Education dalam
            mendampingi setiap langkah sukses siswa.
          </p>
        </div>

        {/* --- 2. VALUES GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {valuesData.map((item, index) => (
            <div
              key={index}
              className="group flex flex-col items-center text-center">
              {/* Image Container with Hover Effect */}
              <div className="relative w-28 h-28 mb-8 transition-transform duration-500 ease-out group-hover:scale-110">
                {/* Background Blob (Optional for depth) */}
                <div className="absolute inset-0 bg-orange-100 dark:bg-orange-900/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Next/Image Implementation */}
                <Image
                  src={item.imageSrc}
                  alt={item.altText}
                  width={112} // 28 * 4 (Tailwind scale)
                  height={112}
                  className="object-contain relative z-10 drop-shadow-sm"
                  loading="lazy"
                />
              </div>

              {/* Text Content */}
              <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-widest uppercase mb-4 group-hover:text-orange-600 dark:group-hover:text-orange-500 transition-colors duration-300">
                {item.title}
              </h3>

              <p className="text-sm md:text-md text-slate-600 dark:text-slate-400 leading-relaxed px-4 lg:px-2 border-l-0 md:border-l-2 md:border-transparent md:group-hover:border-orange-200 dark:md:group-hover:border-slate-800 transition-colors duration-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
