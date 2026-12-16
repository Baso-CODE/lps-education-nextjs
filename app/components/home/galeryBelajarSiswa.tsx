"use client";

import { DUMMY_GALLERY_BELAJAR } from "@/app/lib/data/galleryBelajar.data";
import Image from "next/image";
import { useState } from "react";

interface GalleryProps {
  title?: string;
  description?: string;
}
export default function GaleryBelajarSiswa({
  title,
  description,
}: GalleryProps) {
  const getGalleryImages = (mode: "offline" | "online") =>
    DUMMY_GALLERY_BELAJAR.filter((item) => item.keterangan === mode).map(
      (item) => item.link_image,
    );

  const [currentMode, setCurrentMode] = useState<"offline" | "online">(
    "offline",
  );

  const [galleryImages, setGalleryImages] = useState<string[]>(() =>
    getGalleryImages("offline"),
  );

  const previewImage = galleryImages[0] || "";
  const thumbnails = galleryImages.slice(1);

  const handleModeChange = (mode: "offline" | "online") => {
    if (mode === currentMode) return;

    setCurrentMode(mode);
    setGalleryImages(getGalleryImages(mode));
  };

  const handlePreviewChange = (clickedImg: string) => {
    setGalleryImages((previous) => {
      const clickedIndex = previous.indexOf(clickedImg);

      if (clickedIndex <= 0) return previous;

      const updated = [...previous];

      [updated[0], updated[clickedIndex]] = [updated[clickedIndex], updated[0]];

      return updated;
    });
  };

  return (
    <section className="py-16 bg-white dark:bg-slate-900 container-all font-poppins">
      <div className="text-center mb-10">
        <h2 className="font-poppins text-xl md:text-2xl font-bold text-slate-900 uppercase dark:text-white mb-4 tracking-tight">
          {title || "Gallery Belajar Siswa LPS Education"}
        </h2>
        <p className=" text-slate-700 dark:text-gray-200 text-sm md:text-base  max-w-5xl mx-auto">
          {description ||
            `Di LPS Education, kami percaya bahwa proses belajar yang interaktif dan didampingi oleh mentor berkualitas adalah kunci kesuksesan siswa dalam meraih capaian dan target belajar, Melalui galeri ini, kami memperlihatkan momen-momen berharga di mana siswa kami terlibat dalam pembelajaran yang penuh semangat dan bimbingan intensif dari para tutor terbaik.`}
        </p>
      </div>

      <div className="flex flex-col items-center gap-8">
        <div className="flex gap-4 w-full md:w-auto">
          {["offline", "online"].map((mode) => (
            <button
              key={mode}
              onClick={() => handleModeChange(mode as "offline" | "online")}
              className={`flex-1 md:flex-none px-8 md:px-16 py-3 rounded-xl font-bold text-lg transition-all duration-300 border-2 ${
                currentMode === mode
                  ? "bg-sky-500 border-orange-500 text-white shadow-lg scale-105"
                  : "bg-white border-sky-200 text-slate-600 hover:bg-orange-500 hover:text-white hover:border-orange-600"
              }`}>
              {mode.charAt(0).toUpperCase() + mode.slice(1)}
            </button>
          ))}
        </div>

        {/* Gallery Layout */}
        <div className="flex flex-col md:flex-row gap-6 w-full">
          {/* Main Preview Image */}
          <div className="flex-8 relative group">
            <div className="relative aspect-video md:aspect-video w-full rounded-2xl overflow-hidden shadow-xl border border-slate-100">
              {previewImage && (
                <Image
                  src={previewImage}
                  alt="Kegiatan Belajar Siswa LPS Education"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />
              )}
              {/* Badge Keterangan */}
              <div className="absolute top-4 left-4 bg-orange-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase shadow-md">
                Mode {currentMode}
              </div>
            </div>
          </div>

          {/* Thumbnail Side/Bottom */}
          <div className="flex-2 flex flex-row md:flex-col gap-4 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
            {thumbnails.map((img, index) => (
              <div
                key={index}
                onClick={() => handlePreviewChange(img)}
                className="relative min-w-30 md:min-w-full aspect-4/3 rounded-xl overflow-hidden cursor-pointer border-2 border-transparent hover:border-orange-500 transition-all shadow-md group shrink-0">
                <Image
                  src={img}
                  alt={`Thumbnail ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
