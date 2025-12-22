"use client";

import { DUMMY_RESPONSE } from "@/app/lib/data/alumni.data";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid";
import Image from "next/image";
import { useMemo, useState } from "react";

export default function AlumniLpsNew({ city }: { city?: string }) {
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = DUMMY_RESPONSE.data.pagination.itemsPerPage;
  const totalPages = Math.ceil(
    DUMMY_RESPONSE.data.alumniLps.length / itemsPerPage
  );

  const currentItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return DUMMY_RESPONSE.data.alumniLps.slice(start, start + itemsPerPage);
  }, [currentPage, itemsPerPage]);

  return (
    // Update: Section background dan transition
    <section className="py-20 container-all bg-white dark:bg-slate-900 overflow-hidden font-poppins transition-colors duration-300">
      <div className="mx-auto">
        <div className="text-center mb-16">
          {/* Update: Judul (slate-800 -> dark:text-white) */}
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-white uppercase mb-4">
            Ikuti jejak{" "}
            <span className="text-orange-600 dark:text-orange-500">
              Alumni LPS
            </span>
          </h2>
          {/* Update: Deskripsi (slate-600 -> dark:text-slate-300) */}
          <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base max-w-3xl mx-auto leading-relaxed italic">
            &quot;Your Learning Partner for Success&quot; — kami berupaya
            menjadi partner terbaik membantu siswa masuk PTN Favorit.
          </p>
        </div>

        {/* Grid Alumni */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-10 mb-16">
          {currentItems.map((alumni) => (
            <div key={alumni.id} className="group flex flex-col items-center">
              {/* Container Utama */}
              {/* Update: Card Border (border-orange-500 -> dark:border-orange-600) */}
              <div className="relative w-full aspect-3/3 rounded-2xl overflow-hidden border-b-4 border-orange-500 dark:border-orange-600 bg-white dark:bg-slate-800 transition-transform duration-300 group-hover:-translate-y-2 shadow-md dark:shadow-orange-900/10">
                <Image
                  src={alumni.link_image}
                  alt={`Alumni ${alumni.name} ${alumni.jurusan} ${city}`}
                  fill
                  className="object-contain w-full object-top"
                />

                <div className="absolute inset-0 bg-linear-to-t from-slate-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <span className="text-orange-400 font-bold text-xs uppercase tracking-widest mb-1">
                    Berhasil Masuk
                  </span>
                  <p className="text-white font-bold text-lg leading-tight">
                    {alumni.name}
                  </p>
                  <p className="text-slate-300 text-sm">{alumni.jurusan}</p>
                </div>
              </div>

              {/* Teks Bawah (Visible saat tidak hover) */}
              <div className="mt-4 text-center group-hover:invisible transition-all">
                {/* Update: Nama Alumni (slate-800 -> dark:text-slate-200) */}
                <p className="font-bold text-slate-800 dark:text-slate-200">
                  {alumni.name}
                </p>
                {/* Update: Jurusan (orange-600 -> dark:text-orange-400) */}
                <p className="text-orange-600 dark:text-orange-400 text-xs font-semibold">
                  {alumni.jurusan}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Buttons */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-3">
            <button
              onClick={() => setCurrentPage((prev) => prev - 1)}
              disabled={currentPage === 1}
              // Update: Button Style (bg-white -> dark:bg-slate-800, border-slate-200 -> dark:border-slate-700)
              className="w-12 h-12 flex items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-orange-600 dark:text-orange-500 hover:bg-orange-600 hover:text-white dark:hover:bg-orange-600 dark:hover:text-white disabled:opacity-30 disabled:hover:bg-white dark:disabled:hover:bg-slate-800 disabled:hover:text-orange-600 dark:disabled:hover:text-orange-500 transition-all duration-300 shadow-md"
            >
              <ChevronLeftIcon className="w-6 h-6" />
            </button>

            <div className="flex gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  // Update: Active & Inactive Pagination Styles
                  className={`w-12 h-12 rounded-full font-bold transition-all duration-300 ${
                    currentPage === i + 1
                      ? "bg-orange-600 text-white scale-110 shadow-lg shadow-orange-200 dark:shadow-orange-900/30"
                      : "bg-white dark:bg-slate-800 text-slate-400 dark:text-slate-500 border border-slate-100 dark:border-slate-700 hover:border-orange-300 dark:hover:border-orange-500 hover:text-orange-600 dark:hover:text-orange-500"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <button
              onClick={() => setCurrentPage((prev) => prev + 1)}
              disabled={currentPage === totalPages}
              // Update: Button Style (sama seperti prev button)
              className="w-12 h-12 flex items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-orange-600 dark:text-orange-500 hover:bg-orange-600 hover:text-white dark:hover:bg-orange-600 dark:hover:text-white disabled:opacity-30 disabled:hover:bg-white dark:disabled:hover:bg-slate-800 disabled:hover:text-orange-600 dark:disabled:hover:text-orange-500 transition-all duration-300 shadow-md"
            >
              <ChevronRightIcon className="w-6 h-6" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
