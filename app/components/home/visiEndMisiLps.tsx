"use client";

import { useState } from "react";
import Image from "next/image";

const dataVisiMisi = [
  {
    id: "visi",
    title: "Visi",
    icon: "/images/visi-misi/vission.gif",
    content:
      "Menjadi lembaga pendidikan privat terbaik di Indonesia yang mencetak siswa berprestasi dan berkarakter unggul.",
  },
  {
    id: "misi",
    title: "Misi",
    icon: "/images/visi-misi/mission.gif",
    content:
      "Memberikan layanan les privat berkualitas dengan guru-guru terbaik dan metode pembelajaran yang inovatif untuk menciptakan siswa yang unggul.",
  },
  {
    id: "filosofi",
    title: "Filosofi",
    icon: "/images/visi-misi/filosofi.gif",
    content:
      "Pendidikan adalah investasi terbaik yang membangun masa depan dan menginspirasi generasi penerus untuk terus berkembang.",
  },
  {
    id: "promise",
    title: "Promise",
    icon: "/images/visi-misi/promise.gif",
    content:
      "Kami berkomitmen untuk memberikan bimbingan terbaik dengan pendekatan yang personal sehingga setiap siswa mencapai potensi maksimalnya.",
  },
];

export default function VisiEndMisiLps() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <section className="w-full py-[6vh] overflow-hidden container-all font-poppins transition-colors dark:bg-slate-900 duration-300">
      <div className="mx-auto">
        <div className="flex flex-row items-center justify-center gap-4 mb-12">
          <h2 className="font-poppins text-xl md:text-2xl font-bold uppercase tracking-tight text-gray-950 dark:text-white transition-colors duration-300">
            Visi dan Misi LPS Education
          </h2>
          <div className="relative w-10 h-10 md:w-16 md:h-16">
            <Image
              src="/images/visi-misi-lps-logo.webp"
              alt="Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dataVisiMisi.map((item) => (
            <div
              key={item.id}
              onMouseEnter={() => setHoveredCard(item.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`
                relative p-8 rounded-2xl 
                bg-slate-50 dark:bg-slate-800 
                border border-slate-100 dark:border-slate-700
                transition-all duration-500 ease-in-out
                ${
                  hoveredCard === item.id
                    ? "scale-105 z-10 shadow-2xl bg-white dark:bg-slate-700 border-orange-200 dark:border-orange-500/50"
                    : "scale-100 shadow-md"
                }
                ${
                  hoveredCard !== null && hoveredCard !== item.id
                    ? "blur-[2px] opacity-60 grayscale-[0.5]"
                    : "blur-0 opacity-100"
                }
              `}
            >
              {/* Icon Section */}
              <div className="flex flex-col items-center lg:items-center md:items-start mb-4">
                <div className="relative w-16 h-16 mb-4 bg-white rounded-full p-2 dark:bg-slate-200">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    fill
                    className="object-contain rounded-md"
                    unoptimized
                  />
                </div>

                <h3 className="text-xl font-bold text-orange-600 dark:text-orange-500">
                  {item.title}
                </h3>
              </div>

              {/* Content Section */}
              {/* Update: Warna teks isi menyesuaikan dark mode */}
              <p className="text-[0.95rem] leading-relaxed text-slate-600 dark:text-slate-300 text-center md:text-left lg:text-center">
                {item.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
