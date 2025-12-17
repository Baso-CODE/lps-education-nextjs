import Image from "next/image";

const solusiData = [
  {
    id: 1,
    title: "Expert Tutor",
    icon: "/images/solusi-sukses/expert_tutor.gif",
    animation: "fade-right",
    desc:
      "Kami mengirimkan pengajar yang ahli di bidangnya sesuai dengan kebutuhan siswa. Pengajar kami adalah alumni dan mahasiswa dari UI, ITB, UGM, dan PTN Terbaik. Berpengalaman, Terseleksi, Ramah & Berkualitas.",
  },
  {
    id: 2,
    title: "Smart Method",
    icon: "/images/solusi-sukses/smart_methode.gif",
    animation: "fade-up",
    desc:
      "Metode terintegrasi yang sangat sesuai dengan kebutuhan setiap siswa. Students Mapping, Kurikulum Personal, Privat Intensif, Modul Belajar Khusus, TO Progresif, Strategi Belajar & Rekomendasi Penjurusan.",
  },
  {
    id: 3,
    title: "Exclusive Services",
    icon: "/images/solusi-sukses/exclusive.gif",
    animation: "fade-left",
    desc:
      "Kami memastikan melayani sesuai dengan SOP perusahaan. Tim LPS Education selalu berupaya 100% dalam memberikan layanan. Kami senantiasa responsif dan siap memberikan yang terbaik untuk Anda.",
  },
];

export default function SolusiSuksesMasukPTN() {
  return (
    <section className="w-full py-[10vh] overflow-hidden text-center bg-transparent font-poppins">
      <div className="container mx-auto px-4">
        {/* Title Section */}
        <h2
          className=" text-[1.2rem] md:text-[1.4rem] font-bold mb-10 leading-snug"
          style={{ color: "var(--color-gray-darker)" }}
        >
          Solusi Sukses Masuk PTN –{" "}
          <span className="text-[#ff6500]">Guru Les Privat ONLINE</span> &
          Datang ke Rumah
        </h2>

        {/* Card Container */}
        <div className="flex flex-wrap justify-center gap-6 lg:gap-8">
          {solusiData.map((item) => (
            <div
              key={item.id}
              data-aos={item.animation}
              className="flex-1 min-w-[280px] max-w-[350px] p-6 rounded-xl border-2 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 group border-[#ff6500] "
            >
              {/* Card Header */}
              <div className="flex items-center gap-4 mb-4">
                <div className="relative w-12 h-12 overflow-hidden bg-white rounded-lg p-1">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    fill
                    className="object-contain"
                    unoptimized // Penting untuk file .gif agar animasi tetap jalan
                  />
                </div>
                <h3 className=" text-lg md:text-xl font-bold m-0 transition-colors group-hover:text-opacity-80">
                  {item.title}
                </h3>
              </div>

              {/* Card Description */}
              <p
                className=" text-sm md:text-[0.9rem] leading-relaxed text-left font-normal"
                style={{ color: "var(--color-gray-dark)" }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Optional Quote/Extra Description */}
        <div className="mt-12 max-w-[800px] mx-auto px-4">
          <p
            className=" text-sm md:text-base italic leading-relaxed"
            style={{ color: "var(--color-gray-dark)" }}
          >
            <span
              className="text-xl font-bold mr-1"
              style={{ color: "var(--color-gray-darker)" }}
            >
              &ldquo;
            </span>
            LPS Education berkomitmen menjadi jembatan masa depan siswa menuju
            kampus impian dengan bimbingan personal yang eksklusif.
            <span
              className="text-xl font-bold ml-1"
              style={{ color: "var(--color-gray-darker)" }}
            >
              &rdquo;
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
