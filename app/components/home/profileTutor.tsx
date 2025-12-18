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
    <section className="py-20 bg-white overflow-hidden container-all">
      <div className=" mx-auto ">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 font-poppins">
          <h2 className=" text-2xl md:text-3xl font-bold text-slate-800 uppercase tracking-tight mb-4">
            Profil Tutor <span className="text-orange-600">LPS Education</span>
          </h2>
          <p className=" text-slate-600 text-sm md:text-base leading-relaxed">
            Tim pengajar kami terdiri dari profesional berpengalaman, termasuk
            dosen, asisten dosen, dan alumni dari{" "}
            <strong>UI, ITB, UGM, Unpad, IPB</strong> yang telah melalui seleksi
            ketat untuk memberikan kualitas pengajaran terbaik.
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
                  <div className="">
                    <div className="relative aspect-3/4 w-full">
                      <Image
                        src={tutor.link_image}
                        alt={altText}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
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
        }
      `}</style>
    </section>
  );
}
