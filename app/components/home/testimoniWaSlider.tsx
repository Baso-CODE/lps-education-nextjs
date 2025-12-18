"use client";

import Image from "next/image";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// --- Types ---
interface TestimoniItem {
  id: number;
  namaSiswa: string;
  link_image: string;
  tahunSBMPTN: string;
}

interface TestimoniProps {
  title?: string;
  description?: string;
  cityProp?: string;
}

// --- Dummy Data (Sesuai JSON Anda) ---
const DUMMY_DATA: TestimoniItem[] = [
  {
    id: 3,
    namaSiswa: "Zaidan",
    link_image: "https://picsum.photos/seed/z1/400/600",
    tahunSBMPTN: "2024",
  },
  {
    id: 4,
    namaSiswa: "Najmina",
    link_image: "https://picsum.photos/seed/z2/400/600",
    tahunSBMPTN: "2024",
  },
  {
    id: 5,
    namaSiswa: "Rana P Sandy",
    link_image: "https://picsum.photos/seed/z3/400/600",
    tahunSBMPTN: "2024",
  },
  {
    id: 6,
    namaSiswa: "Fika S Haru",
    link_image: "https://picsum.photos/seed/z4/400/600",
    tahunSBMPTN: "2025",
  },
  {
    id: 7,
    namaSiswa: "Sisca S Carolina",
    link_image: "https://picsum.photos/seed/z5/400/600",
    tahunSBMPTN: "2025",
  },
  {
    id: 8,
    namaSiswa: "Vita S Irna",
    link_image: "https://picsum.photos/seed/z6/400/600",
    tahunSBMPTN: "2025",
  },
  {
    id: 9,
    namaSiswa: "Najwa",
    link_image: "https://picsum.photos/seed/z7/400/600",
    tahunSBMPTN: "2025",
  },
  {
    id: 10,
    namaSiswa: "Sekar Mahesa",
    link_image: "https://picsum.photos/seed/z8/400/600",
    tahunSBMPTN: "2025",
  },
];

export default function TestimoniWaSlider({
  title,
  description,
  cityProp,
}: TestimoniProps) {
  return (
    <section className="py-20 px-4 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-4xl font-extrabold text-slate-800 uppercase tracking-tight mb-4">
            {title || `Mereka Sudah Membuktikan, Didampingi Sampai Berhasil`}
          </h2>
          <div className="w-20 h-1.5 bg-orange-500 mx-auto mb-6 rounded-full"></div>
          <p className="text-slate-600 text-sm md:text-lg max-w-3xl mx-auto leading-relaxed italic">
            {description ||
              `Lihatlah bagaimana siswa-siswi kami meraih impian mereka. Testimoni nyata ini adalah bukti komitmen kami dalam membimbing menuju PTN favorit!`}
          </p>
        </div>

        {/* Swiper Slider */}
        <div className="relative group px-4 md:px-10">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={20}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{ clickable: true, dynamicBullets: true }}
            navigation={true}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 30 },
              1280: { slidesPerView: 4, spaceBetween: 30 },
            }}
            className="pb-14"
          >
            {DUMMY_DATA.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="bg-white rounded-[2.5rem] p-4 shadow-xl shadow-slate-200/60 border border-slate-100 transition-all duration-500 hover:shadow-orange-200/50 hover:-translate-y-2 mb-4">
                  {/* Image Card */}
                  <div className="relative aspect-[9/16] w-full rounded-[2rem] overflow-hidden bg-slate-100">
                    <Image
                      src={item.link_image}
                      alt={` - ${item.namaSiswa}`}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />

                    {/* Badge Angkatan */}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-orange-600 px-4 py-1 rounded-full text-[10px] font-black shadow-sm">
                      LULUS {item.tahunSBMPTN.substring(0, 4)}
                    </div>
                  </div>

                  {/* Student Info */}
                  <div className="mt-5 text-center px-2">
                    <h4 className="font-bold text-slate-800 text-lg truncate">
                      {item.namaSiswa}
                    </h4>
                    <div className="flex items-center justify-center gap-1 mt-1">
                      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                      <p className="text-slate-400 text-[11px] font-bold uppercase tracking-widest">
                        Verified Story
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom CSS untuk mempercantik Swiper Navigation & Pagination (Tailwind way) */}
          <style jsx global>{`
            .swiper-button-next,
            .swiper-button-prev {
              color: #f97316 !important;
              background: white;
              width: 50px !important;
              height: 50px !important;
              border-radius: 50%;
              box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            }
            .swiper-button-next:after,
            .swiper-button-prev:after {
              font-size: 20px !important;
              font-weight: bold;
            }
            .swiper-pagination-bullet-active {
              background: #f97316 !important;
              width: 24px !important;
              border-radius: 5px !important;
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}
