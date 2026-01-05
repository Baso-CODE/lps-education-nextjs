import Image from "next/image";

export default function HeroAbout() {
  return (
    <>
      {/* --- 1. HERO SECTION (INSTITUTIONAL PROFILE) --- */}
      <section className="relative w-full bg-slate-50 dark:bg-slate-950 pt-20 pb-20 lg:pt-32 lg:pb-24 overflow-hidden font-poppins">
        {/* Background Accent (Subtle) */}
        <div className="absolute top-0 right-0 w-125 h-125 bg-orange-100/40 dark:bg-orange-900/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />

        <div className="container-all mx-auto relative z-10 px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column: Text & Identity */}
            <div className="flex flex-col justify-center text-center lg:text-left">
              {/* Eyebrow */}
              <div className="mb-6">
                <span className="inline-block py-1 px-3 rounded-md bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800/50 text-orange-600 dark:text-orange-400 text-xs font-bold tracking-[0.2em] uppercase">
                  Company Profile
                </span>
              </div>

              {/* H1 Heading */}
              <h1 className="text-3xl lg:text-4xl xl:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15] mb-6">
                Sekilas <br className="hidden lg:block" />
                <span className="text-slate-800 dark:text-slate-100">
                  LPS Education
                </span>
              </h1>

              {/* Lead Paragraph */}
              <p className="text-lg lg:text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-medium mb-8 max-w-2xl mx-auto lg:mx-0">
                <span className="text-orange-600 dark:text-orange-500 font-semibold">
                  &quot;Your Learning Partner for Success&quot;
                </span>
                . Lembaga pendidikan spesialis masuk PTN Favorit yang dikelola
                oleh <em>Excellent Team</em> untuk mencetak generasi
                berprestasi.
              </p>

              {/* Institutional Highlights */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-y-2 gap-x-6 text-sm font-semibold text-slate-700 dark:text-slate-300 border-t border-slate-200 dark:border-slate-800 pt-8">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  Tutor UI • ITB • UGM
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  Program Intensif & Terstruktur
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  Pendampingan Akademik & Karakter
                </div>
              </div>
            </div>

            {/* Right Column: Visual Authority */}
            <div className="relative w-full">
              {/* WRAPPER GAMBAR:
                - Tidak pakai aspect-ratio.
                - Hanya styling container (rounded, shadow, border).
              */}
              <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl shadow-slate-200/50 dark:shadow-black/50 border border-slate-100 dark:border-slate-800">
                <Image
                  src="/images/about-us/hero-about.webp"
                  alt="Profil LPS Education - Lembaga Bimbingan Belajar Terpercaya"
                  // width={0} height={0} sizes="100vw" style={{ width: '100%', height: 'auto' }}
                  // Adalah trik Next.js agar gambar responsif mengikuti ukuran asli tanpa crop.
                  width={0}
                  height={0}
                  sizes="100vw"
                  className="w-full h-auto"
                  priority
                />

                {/* Overlay Gradient (Optional, agar menyatu dengan background bawah) */}
                <div className="absolute inset-0 bg-linear-to-t from-slate-900/20 to-transparent pointer-events-none" />
              </div>

              {/* Decorative Element (Graduation Cap) */}
              <div className="absolute -bottom-6 -left-6 w-20 h-20 lg:w-24 lg:h-24 bg-orange-100 dark:bg-slate-800 rounded-full flex items-center justify-center z-20 border-4 border-white dark:border-slate-950 shadow-lg">
                <span className="text-2xl lg:text-3xl">🎓</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- 2. NARRATIVE SECTION (STORYTELLING) --- */}
      <section className="relative w-full bg-white dark:bg-slate-950 py-20 lg:py-24 font-poppins">
        <div className=" mx-auto container-all">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-4 font-poppins">
              Mengenal Lebih Dekat
            </h2>
            <div className="w-16 h-1 bg-orange-500 mx-auto rounded-full"></div>
          </div>

          {/* Content Body */}
          <div className="space-y-6 text-sm md:text-md  text-slate-600 dark:text-slate-400 leading-relaxed text-justify lg:text-left">
            <p>
              <strong className="text-slate-900 dark:text-white">
                LPS Education
              </strong>{" "}
              adalah lembaga les privat yang mendedikasikan diri sebagai
              spesialis program masuk PTN Favorit. Dikelola secara profesional
              oleh tim akademisi dan praktisi pendidikan, kami hadir dengan visi
              untuk menjadi mitra strategis bagi siswa dalam menembus persaingan
              akademik yang semakin ketat.
            </p>

            <p>
              Tim pengajar kami terdiri dari mahasiswa berprestasi dan alumni
              dari universitas terbaik di Indonesia seperti{" "}
              <span className="text-slate-800 dark:text-slate-200 font-medium">
                UI, ITB, UGM, STAN, dan STIS
              </span>
              . Kami percaya bahwa pengajar berkualitas tidak hanya mentransfer
              ilmu, tetapi juga menularkan semangat, pola pikir juara, dan
              strategi belajar yang efektif.
            </p>

            <p>
              Kurikulum kami dirancang adaptif dan diperbarui secara berkala
              mengikuti perkembangan sistem seleksi PTN (SNBT & Ujian Mandiri).
              Namun, lebih dari sekadar nilai akademik, kami menanamkan
              nilai-nilai karakter—disiplin, ketangguhan, dan berpikir
              kritis—sebagai bekal utama siswa menghadapi tantangan masa depan
              di dunia perkuliahan dan profesional.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
