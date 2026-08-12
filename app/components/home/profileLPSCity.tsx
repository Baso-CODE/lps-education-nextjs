import Image from "next/image";
import Link from "next/link";

interface ProfileLPSProps {
  cityProp?: string;
}

export default function ProfileLpsCity({ cityProp }: ProfileLPSProps) {
  const locationTitle = cityProp ? `di ${cityProp}` : "Terbaik";
  const locationDesc = cityProp ? cityProp : "seluruh wilayah Indonesia";

  return (
    <section className="pt-7 min-h-[50vh] flex items-center justify-center overflow-hidden md:pt-[5vh] container-all bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="flex flex-col items-center justify-between lg:flex-row gap-8 lg:gap-12 mt-16 md:mt-8">
        <div className="lg:flex-[0_0_60%] w-full mb-5 lg:mb-0">
          <div className="flex flex-col items-start mb-5">
            <h1
              data-aos="fade-right"
              className="text-[26px] md:text-[2.8rem] font-bold leading-tight md:leading-[1.2] text-orange-500 dark:text-orange-400 text-left font-playfair">
              Bimbel & Les Privat {locationTitle}{" "}
              <br className="hidden md:block" />
              <span className="text-slate-700 dark:text-slate-100 text-lg md:text-3xl block mt-2 font-poppins font-bold">
                Spesialis TK-SMA UTBK SNBT, CPNS, OSN, TKA, UTUL UGM, Komputer &
                Simak UI
              </span>
            </h1>
          </div>

          <div className="space-y-5 font-poppins">
            <p
              data-aos="zoom-in"
              className="font-poppins text-sm md:text-md text-gray-700 dark:text-slate-300 leading-relaxed font-normal text-justify md:text-left">
              LPS Education adalah Lembaga Penyedia Jasa{" "}
              <strong>Guru Les Privat {cityProp}</strong> Profesional dan
              Berpengalaman sejak 2010. Kami menyediakan layanan bimbingan
              belajar komprehensif untuk semua jenjang:
              <strong> SD, SMP, SMA, Mahasiswa, hingga Pascasarjana</strong>.
            </p>

            <p
              data-aos="zoom-in"
              className="font-poppins text-sm md:text-md text-gray-700 dark:text-slate-300 leading-relaxed font-normal text-justify md:text-left">
              Program unggulan kami meliputi persiapan ujian kompetitif seperti{" "}
              <strong>
                UTBK SNBT, Simak UI, CPNS & Kedinasan, Olimpiade (OSN), TKA, dan
                Komputer
              </strong>
              . Layanan Privat Offline (Guru ke Rumah) menjangkau area{" "}
              <strong>{locationDesc}</strong> dan sekitarnya, serta layanan
              Online interaktif untuk seluruh Indonesia.
            </p>
          </div>

          <Link
            href={
              "https://api.whatsapp.com/send?phone=6281311778441&text=Halo%20Kak%20Fina,%20saya%20tertarik%20dengan%20program%20belajar%20di%20LPS%20Education.%0A%0A%F0%9F%93%96%20Les%20Privat%20SD%20SMP%20SMA%20SIMAK%20UI%20OSN%20MAHASISWA%20CPNS%20%7C%20LPS%20EDUCATION%E2%9C%A8%0Ahttps%3A%2F%2Fhttps://lesprivatsnbt.com"
            }
            data-aos="fade-up"
            className="inline-flex items-center justify-center gap-2 mt-8 px-8 py-3 bg-orange-500 hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-700 text-white no-underline rounded-lg text-base font-semibold transition-all duration-300 w-full md:w-auto font-poppins shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:-translate-y-1">
            Daftar Sekarang
            <Image
              src="/images/daftar-sekarang.png"
              alt="Daftar Les Privat UTBK CPNS OSN"
              width={24}
              height={24}
              className="w-6 h-6 "
            />
          </Link>
        </div>

        {/* Bagian Gambar */}
        <div className="lg:flex-[0_0_40%] relative flex items-center justify-center w-full">
          <div className="absolute -inset-4 bg-orange-500/10 dark:bg-orange-500/20 rounded-full blur-3xl -z-10" />

          <Image
            src="/images/HERO.webp"
            alt={`Guru Les Privat ${locationTitle} untuk UTBK SNBT, CPNS, OSN, Simak UI, SD SMP SMA dan Mahasiswa`}
            width={800}
            height={600}
            priority
            data-aos="fade-left"
            className="w-full h-auto block rounded-2xl  dark:shadow-none"
          />
        </div>
      </div>
    </section>
  );
}
