import Link from "next/link";
import Image from "next/image";

export default function ProfileLps() {
  return (
    <section className="mt-7 min-h-[50vh] flex items-center justify-center overflow-hidden rounded-[10px] md:mt-[5vh]  container-all">
      <div className="flex flex-col items-center justify-between lg:flex-row">
        {/* Konten Teks */}
        <div className="lg:flex-[0_0_60%] w-full mb-5 lg:mb-0">
          <div className="flex flex-col items-start mb-5">
            <h1
              data-aos="fade-right"
              className=" text-[3rem] font-bold leading-[2.9rem] text-orange-500 text-left md:text-[28px] lg:text-[3rem] font-playfair "
            >
              Bimbel Spesialis Masuk FK & PTN Favorit
            </h1>
          </div>

          <div className="space-y-5 font-poppins">
            <p
              data-aos="zoom-in"
              className="font-nunito text-base text-gray-700 leading-normal font-normal md:text-[0.9rem]"
            >
              LPS Education adalah Lembaga Penyedia Jasa Guru Les Privat
              Profesional, Berpengalaman dan Bimbingan Belajar Spesialis
              Persiapan Masuk PTN yang berdiri sejak tahun 2010 dan sudah
              memiliki Izin Usaha. Layanan Bimbel Les Privat SBMPTN (UTBK SNBT)
              dan layanan privat lainnya dapat menjangkau seluruh daerah di
              Indonesia
            </p>
            <p
              data-aos="zoom-in"
              className="font-nunito text-base text-gray-700 leading-normal font-normal md:text-[0.9rem]"
            >
              Layanan Privat Offline (guru les privat datang ke rumah) dapat
              menjangkau area Jakarta, Bogor, Depok, Tangerang, Tangsel, Bekasi,
              BSD (Jabodetabek) dan sekitarnya. Sementara itu, Les Privat Online
              (Belajar via Zoom/Google Meet) dapat menjangkau seluruh wilayah di
              Indonesia. LPS Education memiliki Program Spesialis Persiapan
              Masuk PTN di antaranya Bimbel Les Privat SBMPTN/UTBK SNBT, Privat
              Simak UI/KKI, IUP UGM dan Les Privat Ujian Mandiri PTN.
            </p>
          </div>

          <Link
            href={"/"}
            data-aos="fade-up"
            className="inline-flex items-center justify-center gap-2 mt-5 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white no-underline rounded-[5px] text-base font-semibold  transition-colors duration-300 w-full md:w-auto font-poppins"
          >
            Daftar Sekarang
            <Image
              src="/images/daftar-sekarang.png"
              alt="Icon Daftar"
              width={30}
              height={30}
              className="w-7.5 h-7.5"
            />
          </Link>
        </div>

        {/* Bagian Gambar */}
        <div className="lg:flex-[0_0_40%] relative flex items-center justify-center w-full">
          <Image
            src="/images/HERO.webp"
            alt="Video Profil LPS"
            width={800} // Sesuaikan dengan ukuran asli gambar
            height={600} // Sesuaikan dengan ukuran asli gambar
            priority // Pengganti loading="eager" di Next.js
            data-aos="fade-left"
            className="w-full h-auto block"
          />
          {/* Shadow Gradient (Opsional - buka komentar jika ingin digunakan) */}
          {/* <div className="absolute bottom-0 left-0 right-0 h-[150px] bg-gradient-to-t from-[#f9f9f9] to-transparent pointer-events-none md:h-[80px]" /> */}
        </div>
      </div>
    </section>
  );
}
