"use client";

import Image from "next/image";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { DUMMY_DATA } from "@/app/lib/data/testimoniWa.data";
import { TestimoniProps } from "@/app/lib/types/testimoniWa.data";

export default function TestimoniWaSlider({
  title,
  description,
  cityProp,
}: TestimoniProps) {
  return (
    <section className="py-20 container-all font-poppins ">
      <div className=" mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-xl md:text-2xl font-bold text-slate-800 uppercase tracking-tight mb-4">
            {title || `Mereka Sudah Membuktikan, Didampingi Sampai Berhasil`}
          </h2>

          <p className="text-slate-600 text-sm md:text-base max-w-3xl mx-auto leading-relaxed ">
            {description ||
              `Lihatlah bagaimana siswa-siswi kami meraih impian mereka. Testimoni nyata ini adalah bukti komitmen kami dalam membimbing menuju PTN favorit!`}
          </p>
        </div>

        {/* Swiper Slider */}
        <div className="relative group px-2 md:px-0">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={16}
            slidesPerView={1.2}
            loop={true}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            pagination={{ clickable: true, dynamicBullets: true }}
            breakpoints={{
              480: {
                slidesPerView: 1.5,
                spaceBetween: 20,
              },
              // Tablet
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              // Desktop
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
              // Large Desktop
              1280: {
                slidesPerView: 4,
                spaceBetween: 30,
              },
            }}
            className="pb-14 overflow-visible! md:overflow-hidden!"
          >
            {DUMMY_DATA.map((item) => (
              <SwiperSlide key={item.id}>
                {/* Card responsive height */}
                <div className="relative group/card h-full rounded-3xl md:rounded-4xl overflow-hidden shadow-lg shadow-slate-200 border border-slate-100 transition-all duration-500 hover:shadow-2xl hover:shadow-orange-200/50 hover:-translate-y-2">
                  {/* Menggunakan aspect-[9/16] standar tailwind untuk responsivitas rasio */}
                  <div className="relative aspect-9/16 w-full bg-slate-100">
                    <Image
                      src={item.link_image}
                      alt={`${cityProp} - ${item.namaSiswa}`}
                      fill
                      className="object-cover transition-transform duration-700 group-hover/card:scale-105"
                    />

                    <div className="absolute inset-0 bg-linear-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300"></div>

                    {/* Font size responsive untuk badge */}
                    <div className="absolute top-3 right-3 md:top-4 md:right-4 bg-white/90 backdrop-blur-sm text-orange-600 px-3 py-1 rounded-full text-[9px] md:text-[10px] font-black uppercase tracking-wide shadow-sm transition-colors duration-300 group-hover/card:bg-orange-600 group-hover/card:text-white">
                      Lulus {item.tahunSBMPTN.substring(0, 4)}
                    </div>

                    {/* Padding dan font size responsive untuk konten overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 translate-y-4 opacity-0 group-hover/card:translate-y-0 group-hover/card:opacity-100 transition-all duration-500 ease-out">
                      <div className="flex items-center gap-2 mb-1 md:mb-2">
                        <span className="flex h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-green-500"></span>
                        <p className="text-green-300 text-[8px] md:text-[10px] font-bold uppercase tracking-widest">
                          Verified Story
                        </p>
                      </div>

                      <h4 className="text-white font-bold text-lg md:text-xl leading-tight">
                        {item.namaSiswa}
                      </h4>
                      <div className="h-1 w-8 md:w-10 bg-orange-500 mt-2 md:mt-3 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          {/* Custom Navigation Styles */}
          <style jsx global>{`
            /* Sembunyikan navigasi panah di layar sentuh (mobile) karena mengganggu pandangan */
            @media (max-width: 768px) {
              .swiper-button-next,
              .swiper-button-prev {
                display: none !important;
              }
            }

            .swiper-button-next,
            .swiper-button-prev {
              color: #f97316 !important;
              background: white;
              width: 45px !important;
              height: 45px !important;
              border-radius: 50%;
              box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
              transition: all 0.3s ease;
            }
            .swiper-button-next:hover,
            .swiper-button-prev:hover {
              background: #f97316;
              color: white !important;
              transform: scale(1.1);
            }
            .swiper-button-next:after,
            .swiper-button-prev:after {
              font-size: 18px !important;
              font-weight: bold;
            }
            .swiper-pagination-bullet-active {
              background: #f97316 !important;
              width: 28px !important;
              border-radius: 6px !important;
              transition: width 0.3s ease;
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}
