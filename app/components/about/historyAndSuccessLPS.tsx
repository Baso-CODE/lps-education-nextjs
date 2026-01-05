import Image from "next/image";

export default function HistoryAndSuccessLps() {
  return (
    <section className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300 overflow-hidden font-poppins">
      <div className="container-all mx-auto ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7  items-center mb-24 lg:mb-32">
          {/* Visual Column */}
          <div className="relative w-full">
            <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl shadow-slate-200/50 dark:shadow-black/50 border border-slate-100 dark:border-slate-800">
              <Image
                src="/images/about-us/history-us.webp"
                alt="Sejarah Pendirian LPS Education oleh Alumni UI"
                width={0}
                height={0}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="w-full h-auto"
                priority
              />
              {/* Overlay Halus */}
              <div className="absolute inset-0 bg-slate-900/5 pointer-events-none" />
            </div>
            {/* Decorative Dot Pattern */}
            <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-[radial-gradient(#f97316_1px,transparent_1px)] bg-size-[16px_16px] opacity-30 -z-10" />
          </div>

          {/* Narrative Column */}
          <div className="flex flex-col justify-center">
            <div className="mb-4">
              <span className="text-orange-600 dark:text-orange-500 text-xs font-bold tracking-[0.2em] uppercase">
                Our Journey
              </span>
            </div>

            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
              History
            </h2>

            <div className="space-y-6 text-sm md:text-md  text-slate-600 dark:text-slate-400 leading-relaxed">
              <p>
                <strong className="text-slate-900 dark:text-white font-semibold">
                  LPS Education
                </strong>{" "}
                adalah lembaga Les Privat ONLINE dan Privat ke Rumah yang
                didirikan oleh alumni Universitas Indonesia. Kami telah
                berpengalaman lebih dari 10 tahun dalam layanan bimbel, les
                privat, dan kerjasama homeschooling.
              </p>
              <p>
                Berawal dari tingginya kebutuhan akan dukungan akademik yang
                sifatnya <em>personal</em> dan <em>customized</em> di area
                Jabodetabek, kami hadir dengan merekrut para pengajar yang
                berkompeten dan profesional untuk memberikan layanan terbaik.
              </p>
              <p>
                Seiring berjalannya waktu, LPS Education terus mengalami
                pertumbuhan positif. Ribuan siswa hebat telah bergabung dan
                dibimbing oleh pengajar terbaik kami. Diiringi layanan
                berkualitas yang selalu berfokus pada peningkatan prestasi
                siswa, LPS Education kini telah menjadi kepercayaan orang tua
                untuk mendampingi putra-putri mereka dalam belajar.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Narrative Column (Order 2 on Mobile, Order 1 on Desktop) */}
          <div className="order-2 lg:order-1 flex flex-col justify-center">
            <div className="mb-4">
              <span className="text-orange-600 dark:text-orange-500 text-xs font-bold tracking-[0.2em] uppercase">
                Trust & Impact
              </span>
            </div>

            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
              Success Story
            </h2>

            <div className="space-y-6 text-sm md:text-md text-slate-600 dark:text-slate-400 leading-relaxed">
              <p>
                Dalam perjalanan bisnis yang dinamis, LPS Education mendapatkan
                kepercayaan penuh dari orang tua untuk menangani siswa dari
                berbagai latar belakang, baik sekolah nasional maupun sekolah
                internasional. Tidak hanya dari Indonesia, siswa kami juga
                banyak yang berasal dari kalangan <em>expatriates</em>.
              </p>
              <p>
                Kami meyakini bahwa{" "}
                <span className="text-slate-900 dark:text-white font-medium border-b-2 border-orange-200 dark:border-orange-800">
                  siswa adalah amanah
                </span>{" "}
                yang diberikan oleh orang tua. Dengan saling <em>support</em>{" "}
                informasi dan komunikasi yang transparan, kami dapat
                mengupayakan program terbaik untuk Anda.
              </p>
              <p>
                Pengajar dengan metode dan pendekatan mengajar yang tepat
                merupakan salah satu kunci keberhasilan LPS Education dalam
                mengantarkan siswa meraih sukses akademis.
              </p>
            </div>

            {/* Closing Statement Highlight */}
            <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800">
              <p className="text-xl font-serif italic text-slate-800 dark:text-slate-200">
                &quot;Terima Kasih atas kepercayaan Anda.&quot;
              </p>
            </div>
          </div>

          {/* Visual Column (Order 1 on Mobile, Order 2 on Desktop) */}
          <div className="order-1 lg:order-2 relative w-full">
            <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl shadow-slate-200/50 dark:shadow-black/50 border border-slate-100 dark:border-slate-800">
              <Image
                src="/images/about-us/succes-story.webp"
                alt="Kisah Sukses Siswa LPS Education Masuk PTN Favorit"
                width={0}
                height={0}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="w-full h-auto"
                priority
              />
              {/* Overlay Halus */}
              <div className="absolute inset-0 bg-slate-900/5 pointer-events-none" />
            </div>
            {/* Decorative Dot Pattern */}
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-[radial-gradient(#f97316_1px,transparent_1px)] bg-size-[16px_16px] opacity-30 -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
