"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Swiper Imports
import "swiper/css";
import "swiper/css/effect-cards";
import { EffectCards } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

// Heroicons
import { baseUrlApi } from "@/utils/config";
import { secureImageUrl } from "@/utils/secureImageUrl";
import { HandRaisedIcon } from "@heroicons/react/24/outline";

// --- Tipe Data ---
interface StoryData {
  name?: string;
  link_image: string;
}

interface SuccessStoryProps {
  city?: string;
}

async function getSuccesStoryCPNS(): Promise<StoryData[]> {
  try {
    const response = await fetch(`${baseUrlApi}/succesStoryCpns/all`);
    if (!response.ok) throw new Error("Failed to fetch stories");
    const result = await response.json();
    return result.data || [];
  } catch (error) {
    console.error("Error fetching success stories:", error);
    return [];
  }
}

export default function SuccessStoryCPNS({
  city: cityProp,
}: SuccessStoryProps) {
  const [stories, setStories] = useState<StoryData[]>([]);
  const pathname = usePathname();

  // 1. Fetch Data
  useEffect(() => {
    const fetchData = async () => {
      const data = await getSuccesStoryCPNS();
      setStories(data);
    };
    fetchData();
  }, []);

  // 2. Logic City Name (Prop vs URL Slug)
  let displayCity = cityProp || "";

  if (!displayCity && pathname?.includes("/di/")) {
    const parts = pathname.split("/di/");
    if (parts[1]) {
      // Decode URI (menangani spasi %20) & Capitalize
      const rawCity = decodeURIComponent(parts[1]);
      displayCity = rawCity
        .split("-") // Asumsi slug dipisah dash, atau sesuaikan logika slugmu
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
    }
  }

  return (
    <section className="py-20 bg-white dark:bg-slate-950 transition-colors duration-300 overflow-hidden font-poppins">
      <div className="container-all mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* KOLOM KIRI: Text Content */}
          <div className="flex flex-col space-y-6 text-center lg:text-left order-1 lg:order-1">
            <div className="space-y-2">
              <span className="inline-block py-1 px-3 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-sm font-semibold tracking-wide">
                Testimoni Alumni
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
                Success Stories{" "}
                <span className="text-orange-500 dark:text-orange-400">
                  CPNS & Kedinasan
                </span>
              </h2>
            </div>

            <p className="text-md md:text-[0.95rem] text-slate-700 dark:text-slate-300 leading-relaxed">
              LPS Education telah membantu banyak siswa dalam meraih kesuksesan
              dan merancang program untuk memberikan dampak positif dan
              signifikan dalam perkembangan akademik dan pribadi setiap siswa
              melalui pendekatan pendidikan yang inovatif.
            </p>

            <p className="text-md md:text-[0.95rem] text-slate-700 dark:text-slate-300 leading-relaxed">
              Dari bimbingan intensif hingga program pengembangan keterampilan,
              Success Story kami menunjukkan komitmen kami terhadap pendidikan
              yang berkualitas dan hasil yang nyata bagi setiap peserta didik.
            </p>

            {/* Swipe Instruction */}
            <div className="pt-4 flex items-center justify-center lg:justify-start space-x-3 text-orange-500 dark:text-orange-400 animate-pulse">
              <span className="text-sm font-bold uppercase tracking-wider">
                Swipe Card to see more
              </span>
              <HandRaisedIcon className="w-6 h-6 rotate-45 transform" />
            </div>
          </div>

          {/* KOLOM KANAN: Swiper Cards */}
          <div className="w-full max-w-sm mx-auto lg:max-w-md order-2 lg:order-2">
            {stories.length > 0 ? (
              <Swiper
                effect={"cards"}
                grabCursor={true}
                modules={[EffectCards]}
                className="w-70 h-100 sm:w-110 sm:h-160">
                {stories.map((story, index) => {
                  // SEO Friendly Alt Text
                  const altText = `Testimoni siswa ${
                    story.name || "Alumni"
                  } lolos CPNS bersama LPS Education${
                    displayCity ? " di " + displayCity : ""
                  }. Bimbel CPNS Terpercaya.`;

                  return (
                    <SwiperSlide
                      key={index}
                      className="rounded-2xl shadow-xl overflow-hidden bg-white dark:bg-slate-800 border-4 border-white dark:border-slate-700">
                      <div className="relative w-full h-full">
                        <Image
                          src={secureImageUrl(story.link_image)}
                          alt={altText}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover object-top"
                          priority={index === 0}
                        />

                        {/* Overlay Gradient (Optional: Agar teks nama terbaca jika ada di gambar) */}
                        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-linear-to-t from-black/60 to-transparent pointer-events-none"></div>

                        {/* Nama Siswa (Jika tersedia di API) */}
                        {story.name && (
                          <div className="absolute bottom-4 left-4 right-4 text-white font-semibold text-lg drop-shadow-md">
                            {story.name}
                          </div>
                        )}
                      </div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            ) : (
              // Loading State / Fallback
              <div className="w-[320px] h-112.5 bg-slate-200 dark:bg-slate-800 rounded-2xl animate-pulse mx-auto flex items-center justify-center">
                <span className="text-slate-400">Loading Stories...</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
