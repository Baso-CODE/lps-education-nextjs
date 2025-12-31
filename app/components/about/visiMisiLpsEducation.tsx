import Image from "next/image";

// Data Structure untuk Visi, Misi, Filosofi, Promise
const coreValues = [
  {
    key: "visi",
    title: "Visi",
    icon: "/images/visi-misi/vission.gif", // Pastikan path file sesuai di folder public
    description:
      "Menjadi lembaga pendidikan privat terbaik di Indonesia yang mencetak siswa berprestasi dan berkarakter unggul.",
  },
  {
    key: "misi",
    title: "Misi",
    icon: "/images/visi-misi/mission.gif",
    description:
      "Memberikan layanan les privat berkualitas dengan guru-guru terbaik dan metode pembelajaran yang inovatif untuk menciptakan siswa yang unggul dalam akademik maupun non-akademik.",
  },
  {
    key: "filosofi",
    title: "Filosofi",
    icon: "/images/visi-misi/filosofi.gif",
    description:
      "Pendidikan adalah investasi terbaik yang membangun masa depan dan menginspirasi generasi penerus untuk terus berkembang.",
  },
  {
    key: "promise",
    title: "Promise",
    icon: "/images/visi-misi/promise.gif",
    description:
      "Kami berkomitmen untuk memberikan bimbingan terbaik dengan pendekatan yang personal sehingga setiap siswa mencapai potensi maksimalnya.",
  },
];

export default function VisiMisiLps() {
  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* --- 1. HEADER SECTION --- */}
        <div className="flex flex-col items-center justify-center mb-16 lg:mb-20 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-8">
            Visi & Misi{" "}
            <span className="text-orange-600 dark:text-orange-500">
              LPS Education
            </span>
          </h2>

          {/* Logo Identity (Subtle & Institutional) */}
          <div className="relative w-24 h-24 md:w-28 md:h-28 opacity-90 grayscale hover:grayscale-0 transition-all duration-500 ease-out">
            <Image
              src="/images/visi-misi-lps-logo.webp"
              alt="Logo LPS Education"
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100px, 120px"
            />
          </div>
        </div>

        {/* --- 2. VALUES GRID (2x2) --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {coreValues.map((item) => (
            <div
              key={item.key}
              className="group relative bg-white dark:bg-slate-900 rounded-2xl p-8 lg:p-10 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-lg hover:border-orange-100 dark:hover:border-orange-900/30 transition-all duration-300 ease-in-out flex flex-col sm:flex-row items-start gap-6">
              {/* Icon / GIF Wrapper */}
              <div className="shrink-0 w-16 h-16 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center p-2 group-hover:bg-orange-50 dark:group-hover:bg-orange-900/20 transition-colors duration-300">
                {/* Menggunakan <img> standar untuk GIF agar animasi jalan */}
                <Image
                  src={item.icon}
                  width={100}
                  height={100}
                  alt={`Ilustrasi ${item.title} LPS Education`}
                  className="w-10 h-10 object-contain"
                  loading="lazy"
                />
              </div>

              {/* Text Content */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-500 transition-colors duration-300">
                    {item.title}
                  </h3>
                  {/* Decorative Line */}
                  <div className="h-px flex-1 bg-slate-100 dark:bg-slate-800 group-hover:bg-orange-100 dark:group-hover:bg-orange-900/50 transition-colors duration-300"></div>
                </div>

                <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
