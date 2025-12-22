"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import { getDataProfileTutorDummy } from "@/app/lib/request/getProfileTutor.data";
import "swiper/css";
import "swiper/css/pagination";

interface ProfileTutorProps {
  city?: string;
}

export default function ProfileTutor({ city: cityProp }: ProfileTutorProps) {
  const dataProfileTutor = getDataProfileTutorDummy();
  const pathname = usePathname();

  let city = cityProp || "";
  if (!city && pathname.includes("/di/")) {
    const extractedCity = pathname.split("/di/")[1];
    city = extractedCity.charAt(0).toUpperCase() + extractedCity.slice(1);
  }

  return (
    // Update: Background section dan transition color
    <section className="py-20 bg-white dark:bg-slate-900 overflow-hidden container-all transition-colors duration-300">
      <div className="mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 font-poppins">
          {/* Update: Judul (slate-800 -> dark:text-white) */}
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-white uppercase tracking-tight mb-4">
            Profil Tutor{" "}
            <span className="text-orange-600 dark:text-orange-500">
              LPS Education
            </span>
          </h2>
          {/* Update: Deskripsi (slate-600 -> dark:text-slate-300) */}
          <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed">
            Tim pengajar kami terdiri dari profesional berpengalaman, termasuk
            dosen, asisten dosen, dan alumni dari{" "}
            {/* Update: Teks bold (default bold, but add dark color specifically if needed, inherit works fine here usually) */}
            <strong className="text-slate-800 dark:text-slate-200">
              UI, ITB, UGM, Unpad, IPB
            </strong>{" "}
            yang telah melalui seleksi ketat untuk memberikan kualitas
            pengajaran terbaik.
          </p>
        </div>

        {/* Swiper Carousel */}
        <div className="relative pb-12">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 30 },
            }}
            className="tutor-swiper"
          >
            {dataProfileTutor.map((tutor, index) => {
              const altText = `Tutor ${
                tutor.name || "LPS Education"
              } untuk program Bimbel & Les Privat UTBK, SIMAK UI, UTUL UGM${
                city ? " di " + city : ""
              }. Guru Privat dari PTN Favorit.`;

              return (
                <SwiperSlide key={index}>
                  {/* Update: Card container (optional styling for card look in dark mode) */}
                  <div className="group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 ">
                    <div className="relative aspect-3/4 w-full">
                      <Image
                        src={tutor.link_image}
                        alt={altText}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {/* Optional: Overlay gradient for text readability if needed */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </div>

      <style jsx global>{`
        .tutor-swiper .swiper-pagination-bullet-active {
          background-color: #ea580c !important; /* orange-600 */
          width: 24px;
          border-radius: 5px;
        }
        .tutor-swiper .swiper-pagination-bullet {
          transition: all 0.3s ease-in-out;
          background-color: #cbd5e1; /* slate-300 default */
          opacity: 1;
        }
        /* Dark mode adjustment for pagination bullets */
        :global(.dark)
          .tutor-swiper
          .swiper-pagination-bullet:not(.swiper-pagination-bullet-active) {
          background-color: #475569 !important; /* slate-600 */
        }
      `}</style>
    </section>
  );
}
