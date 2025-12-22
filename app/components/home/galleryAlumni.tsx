import Image from "next/image";

interface GalleryAlumniProps {
  cityProp?: string;
}

// Data gambar statis
const DATA_ALUMNI = [
  { id: 1, image: "/images/alumni-lps/all-alumni-lps-education-1.webp" },
  { id: 2, image: "/images/alumni-lps/all-alumni-lps-education-2.webp" },
  { id: 3, image: "/images/alumni-lps/all-alumni-lps-education-3.webp" },
  { id: 4, image: "/images/alumni-lps/all-alumni-lps-education-4.webp" },
];

export default function GalleryAlumni({ cityProp }: GalleryAlumniProps) {
  return (
    <section className="py-16 md:py-24 bg-white transition-colors dark:bg-slate-900  container-all font-poppins">
      <div className=" mx-auto ">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white uppercase tracking-tight font-poppins mb-4">
            Galeri Alumni <span className="text-orange-600">LPS Education</span>
          </h2>

          <p className="text-slate-800 dark:text-gray-200 text-sm md:text-base max-w-4xl mx-auto leading-relaxed ">
            Lihatlah bukti nyata keberhasilan siswa-siswi kami yang telah meraih
            impian mereka di PTN favorit. Bergabunglah dan jadilah bagian dari
            kesuksesan mereka.
          </p>
        </div>

        {/* Image Grid Container */}
        <div className="flex flex-col gap-8 md:gap-12 items-center">
          {DATA_ALUMNI.map((alumni) => {
            const altText = `Alumni LPS Education yang berhasil bersama program Bimbel & Les Privat ${
              cityProp ? "di " + cityProp + " " : ""
            }untuk UTBK, SIMAK UI, CPNS. Dibimbing oleh Guru Privat UI, ITB, UGM.`;

            return (
              <div
                key={alumni.id}
                className="group relative w-full  bg-white rounded-2xl md:rounded-3xl overflow-hidden shadow-xl shadow-slate-200 border border-slate-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-orange-100"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none mix-blend-overlay" />

                <div className="relative w-full h-auto">
                  <Image
                    src={alumni.image}
                    alt={altText}
                    width={1200}
                    height={800}
                    className="w-full h-auto object-cover md:object-contain transition-transform duration-700 group-hover:scale-[1.01]"
                    loading="lazy"
                  />
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-400 to-orange-600 opacity-80" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
