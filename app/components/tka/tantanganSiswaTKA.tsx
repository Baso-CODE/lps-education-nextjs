import Image from "next/image";

interface Props {
  city?: string;
}

export default function StudentChallengeTKA({ city }: Props) {
  // Fallback nama kota
  const cityName = city || "Indonesia";

  // ---------------------------------------------------------
  // 1. STRATEGI ANTI-DUPLIKAT (5 VARIASI HEADER)
  // ---------------------------------------------------------
  const headerVariations = [
    {
      badge: "Tantangan Siswa TKA",
      titleStart: "Mengapa",
      titleHighlight: "Tes Kemampuan Akademik",
      titleEnd: "Terasa Begitu Sulit?",
      desc: `Banyak siswa di ${cityName} merasa TKA jauh lebih menantang dibandingkan ujian sekolah biasa. Perubahan pola soal dan standar penilaian membuat mereka merasa belum siap.`,
    },
    {
      badge: "Realitas Akademik",
      titleStart: "Kendala Utama",
      titleHighlight: `Siswa ${cityName}`,
      titleEnd: "Dalam Menghadapi TKA",
      desc: `Persaingan masuk PTN/Kedinasan semakin ketat. Tanpa persiapan yang benar, siswa seringkali kaget dengan tingkat kesulitan soal yang membutuhkan nalar tinggi.`,
    },
    {
      badge: "Masalah Belajar",
      titleStart: "Hambatan Terbesar",
      titleHighlight: "Lolos Seleksi TKA",
      titleEnd: "Tahun Ini",
      desc: `Sering terjebak hafalan rumus? Ini masalah umum pelajar di ${cityName}. TKA menuntut pemahaman konsep, bukan sekadar kemampuan mengingat materi.`,
    },
    {
      badge: "Persiapan Ujian",
      titleStart: "Mengapa Skor TKA",
      titleHighlight: "Sulit Meningkat?",
      titleEnd: "",
      desc: `Faktor ketidaksiapan mental dan strategi pengerjaan soal yang salah sering menjadi penyebab utama gagalnya siswa ${cityName} mencapai skor target.`,
    },
    {
      badge: "Analisis Masalah",
      titleStart: "Tantangan Nyata",
      titleHighlight: "Ujian Kompetensi",
      titleEnd: "Akademik",
      desc: `Dari literasi yang kompleks hingga tekanan waktu. Kami membedah apa saja yang membuat siswa ${cityName} kesulitan mengerjakan soal-soal TKA.`,
    },
  ];

  // Logic pemilihan variasi (Konsisten berdasarkan panjang string kota)
  const seed = city ? city.length : 0;
  const index = seed % headerVariations.length;
  const content = headerVariations[index];

  // ---------------------------------------------------------
  // 2. DYNAMIC CHALLENGES (INJECT CITY NAME)
  // ---------------------------------------------------------
  const challenges = [
    {
      title: "Format Soal yang Asing",
      desc: `Siswa ${cityName} sering kaget dengan format soal baru yang berbeda drastis dari latihan rutin di sekolah.`,
    },
    {
      title: "Jebakan Hafalan vs Logika",
      desc: "Kesulitan menghadapi soal penalaran karena terbiasa menghafal rumus, bukan memahami konsep dasar.",
    },
    {
      title: "Literasi Kompleks",
      desc: `Kurang terbiasa menganalisis teks panjang atau informasi data yang kompleks dalam waktu singkat saat ujian di ${cityName}.`,
    },
    {
      title: "Tekanan Mental Ujian",
      desc: "Gugup menghadapi tes berskala nasional, yang berdampak pada hilangnya fokus saat pengerjaan.",
    },
  ];

  return (
    <section className="py-20 lg:py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 font-poppins">
      <div className="container-all mx-auto">
        <div className="grid grid-cols-1 gap-12 lg:gap-20 items-center">
          {/* --- KOLOM KIRI: VISUAL --- */}
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-4/3 w-full rounded-3xl overflow-hidden bg-slate-200 dark:bg-slate-800">
              <Image
                src="/images/program/TKA-SUBHERO.webp"
                // SEO Alt Text Dynamic
                alt={`Ilustrasi Siswa ${cityName} Menghadapi Tantangan Tes Kemampuan Akademik (TKA)`}
                fill
                className="object-cover hover:scale-105 transition-transform duration-700 ease-out"
                priority={false}
              />

              {/* Overlay Gradient Halus */}
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/40 to-transparent"></div>
            </div>

            {/* Caption Kecil */}
            <div className="mt-4 flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-300 dark:bg-slate-700"></div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">
                Realitas Akademik {cityName}
              </p>
            </div>
          </div>

          {/* --- KOLOM KANAN: NARASI & EMPATI --- */}
          <div className="order-1 lg:order-2">
            {/* Eyebrow */}
            <span className="block text-orange-600 dark:text-orange-500 text-xs font-bold tracking-[0.2em] uppercase mb-4">
              {content.badge}
            </span>

            {/* H2 Title (Dynamic) */}
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6">
              {content.titleStart}{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-600 to-amber-500">
                {content.titleHighlight}
              </span>{" "}
              {content.titleEnd}
            </h2>

            {/* Intro Paragraph (Empathy) */}
            <p className="text-sm md:text-md lg:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-10 border-l-4 border-orange-200 dark:border-orange-900 pl-4">
              {content.desc}
            </p>

            {/* List Tantangan (Modern List Style) */}
            <div className="space-y-4">
              {challenges.map((item, index) => (
                <div key={index} className="flex gap-5 group">
                  {/* Custom Numbering */}
                  <div className="shrink-0 pt-1">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 font-bold text-sm group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-md font-bold text-slate-900 dark:text-white mb-1 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm md:text-md lg:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Closing Statement (Bridge to Solution) */}
            <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800">
              <p className="text-sm md:text-md lg:text-base font-medium text-slate-700 dark:text-slate-300 italic">
                &ldquo;Tantangan ini wajar, karena TKA dirancang untuk mengukur
                kemampuan berpikir tingkat tinggi (HOTS). Dengan pendampingan
                yang tepat, ketakutan ini bisa diubah menjadi kepercayaan
                diri.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
