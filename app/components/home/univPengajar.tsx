import Image from "next/image";

export default function UnivPengajarLps() {
  return (
    <section className="py-12 container-all bg-white font-poppins">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <p className=" text-slate-800 text-sm md:text-base  text-center leading-relaxed max-w-4xl mb-10 font-normal opacity-90">
          Pengajar <span className="text-orange-600">LPS Education</span> adalah
          dosen, asisten dosen, guru, mahasiswa berprestasi dan alumni{" "}
          <span className="font-bold text-slate-900">
            UI, UGM, ITB, IPB, STAN, STIS, UNJ, UIN
          </span>{" "}
          dan berbagai Perguruan Tinggi terbaik lainnya yang telah memiliki
          pengalaman, diseleksi, dilatih dan diarahkan mengajar sesuai dengan
          spesialisasi dalam bidang ilmu yang dikuasai.
        </p>

        <div className="w-full ">
          <div className=" overflow-hidden">
            <Image
              src="/images/pengajar.webp"
              alt="Daftar Universitas Pengajar LPS Education - Alumni UI ITB UGM IPB"
              width={1859}
              height={842}
              className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-[1.01]"
              priority={false}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
