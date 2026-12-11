"use client";

import { ArrowDownUp, GraduationCap, Search, SearchX, X } from "lucide-react";
import { useMemo, useRef, useState } from "react";

import { DATA_SISWA } from "@/app/lib/data/listSiswa";

export default function ListSiswaLPS() {
  const [search, setSearch] = useState("");

  const tableRef = useRef<HTMLDivElement | null>(null);
  const searchRef = useRef<HTMLInputElement | null>(null);

  // ==========================================
  // FILTER DATA ALUMNI
  // ==========================================

  const filteredStudents = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) return DATA_SISWA;

    return DATA_SISWA.filter((student) => {
      const searchableText = [student.name, student.school, student.major]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(keyword);
    });
  }, [search]);

  const handleSearch = (value: string) => {
    setSearch(value);

    tableRef.current?.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  };

  const clearSearch = () => {
    handleSearch("");
    searchRef.current?.focus();
  };

  return (
    <section
      aria-labelledby="lps-alumni-title"
      className="
        bg-white py-12 font-poppins
        transition-colors duration-300
        md:py-16 dark:bg-slate-900
      ">
      <div className="container-all mx-auto min-w-0">
        {/* ==================================
            SECTION HEADING
        ================================== */}

        <div className="mb-5 md:mb-7">
          <span
            className="
              mb-1 block text-[10px] font-bold
              tracking-[0.08em] text-orange-700
              dark:text-orange-300
            ">
            JEJAK PRESTASI ALUMNI
          </span>

          <h2
            id="lps-alumni-title"
            className="
              mb-3 text-xl font-bold uppercase
              tracking-tight text-slate-900
              md:text-2xl dark:text-white
            ">
            Alumni{" "}
            <span className="text-orange-600 dark:text-orange-400">
              LPS Education
            </span>
          </h2>

          <p
            className="
              max-w-4xl text-[13.5px] leading-relaxed
              text-slate-600 md:text-[15.5px]
              dark:text-slate-300
            ">
            Terbukti membantu siswa lolos{" "}
            <span className="font-bold text-orange-600 dark:text-orange-400">
              Kedokteran dan PTN Favorit
            </span>
            . Sekarang saatnya untuk Kamu!
          </p>
        </div>

        {/* ==================================
            MAIN LIQUID GLASS CARD
        ================================== */}

        <div
          className="
            relative isolate w-full min-w-0
            overflow-hidden rounded-[22px]
            border border-orange-200/70
            bg-linear-to-br
            from-white via-orange-50/40
            to-orange-100/70
            p-3 backdrop-blur-xl
            shadow-[0_12px_35px_rgba(180,83,9,0.08),inset_0_2px_3px_rgba(255,255,255,1)]
            md:rounded-[28px] md:p-5
            dark:border-orange-400/15
            dark:from-slate-800
            dark:via-slate-800
            dark:to-slate-900
            dark:shadow-none
          ">
          {/* SOFT GLASS REFLECTION */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              -left-24 -top-24 -z-10
              h-64 w-80 rounded-full
              bg-orange-200/20 blur-3xl
              dark:bg-orange-500/5
            "
          />

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              left-[8%] right-[8%] top-0
              h-px bg-linear-to-r
              from-transparent via-white
              to-transparent
              dark:via-white/15
            "
          />

          {/* ==================================
              SEARCH BAR
          ================================== */}

          <div
            className="
              mb-4 flex min-h-12 w-full
              items-center gap-3
              rounded-full
              border border-orange-200/80
              bg-linear-to-br
              from-white/95 to-orange-50/80
              px-4
              shadow-[0_4px_12px_rgba(180,83,9,0.04),inset_0_2px_3px_rgba(255,255,255,1)]
              transition-all duration-200
              focus-within:border-orange-400
              focus-within:ring-4
              focus-within:ring-orange-400/10
              dark:border-slate-600
              dark:from-slate-800
              dark:to-slate-700/70
              dark:shadow-none
            ">
            <Search
              size={19}
              strokeWidth={2}
              className="shrink-0 text-orange-600 dark:text-orange-300"
              aria-hidden="true"
            />

            <input
              ref={searchRef}
              type="search"
              value={search}
              onChange={(event) => handleSearch(event.target.value)}
              placeholder="Cari nama, sekolah, jurusan atau PTN..."
              aria-label="Cari data alumni LPS Education"
              autoComplete="off"
              className="
                min-h-12 w-full min-w-0 flex-1
                border-none bg-transparent
                py-2 text-base text-slate-800
                outline-none
                placeholder:text-xs
                placeholder:text-slate-400
                md:text-sm md:placeholder:text-sm
                dark:text-white
                dark:placeholder:text-slate-400
                [&::-webkit-search-cancel-button]:appearance-none
              "
            />

            {search && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Hapus pencarian"
                className="
                  flex h-8 w-8 shrink-0
                  items-center justify-center
                  rounded-full
                  border border-orange-200
                  bg-orange-100/70
                  text-orange-700
                  transition-colors
                  hover:bg-orange-200
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-orange-400
                  dark:border-orange-400/20
                  dark:bg-orange-900/30
                  dark:text-orange-300
                ">
                <X size={17} strokeWidth={2} />
              </button>
            )}
          </div>

          {/* ==================================
              DATA INFORMATION
          ================================== */}

          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
            <p
              aria-live="polite"
              aria-atomic="true"
              className="
                text-[11px] text-slate-500
                md:text-xs dark:text-slate-400
              ">
              Menampilkan{" "}
              <strong className="font-bold text-orange-700 dark:text-orange-300">
                {filteredStudents.length}
              </strong>{" "}
              dari{" "}
              <strong className="font-bold text-orange-700 dark:text-orange-300">
                {DATA_SISWA.length}
              </strong>{" "}
              data alumni
            </p>

            <div
              className="
                hidden items-center gap-1.5
                text-xs font-semibold text-orange-700
                sm:flex dark:text-orange-300
              ">
              <GraduationCap size={18} strokeWidth={1.8} aria-hidden="true" />

              <span>Alumni LPS</span>
            </div>
          </div>

          {/* ==================================
              SCROLLABLE TABLE

              Mobile: maksimal 420px
              Desktop: maksimal 550px
              Large Desktop: maksimal 600px
          ================================== */}

          <div
            ref={tableRef}
            role="region"
            tabIndex={0}
            aria-label="Tabel alumni LPS Education yang dapat digulir"
            className="
              relative w-full min-w-0
              max-h-[min(420px,65dvh)]
              overflow-auto
              overscroll-contain
              rounded-xl
              border border-orange-200/70
              bg-white
              md:max-h-[min(550px,70dvh)]
              md:rounded-2xl
              xl:max-h-[min(600px,75dvh)]
              dark:border-slate-700
              dark:bg-slate-800
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-orange-400
              [scrollbar-width:thin]
              [scrollbar-color:#e7aa70_#fff3e6]
              dark:[scrollbar-color:#64748b_#1e293b]
            ">
            <table
              aria-labelledby="lps-alumni-title"
              className="
                w-full min-w-[620px]
                border-separate border-spacing-0
                text-left
                md:min-w-[700px]
              ">
              {/* ==================================
                  STICKY TABLE HEADER
              ================================== */}

              <thead>
                <tr
                  className="
                    text-xs font-bold uppercase
                    tracking-wide text-white
                    md:text-sm
                  ">
                  <th
                    scope="col"
                    className="
                      sticky top-0 z-10 w-[7%]
                      whitespace-nowrap
                      border-b border-orange-700
                      bg-linear-to-b
                      from-orange-600 to-orange-700
                      px-3 py-3.5 text-center
                      md:px-4 md:py-4
                    ">
                    No
                  </th>

                  <th
                    scope="col"
                    className="
                      sticky top-0 z-10 w-[27%]
                      whitespace-nowrap
                      border-b border-orange-700
                      bg-linear-to-b
                      from-orange-600 to-orange-700
                      px-3 py-3.5
                      md:px-4 md:py-4
                    ">
                    Nama
                  </th>

                  <th
                    scope="col"
                    className="
                      sticky top-0 z-10 w-[30%]
                      whitespace-nowrap
                      border-b border-orange-700
                      bg-linear-to-b
                      from-orange-600 to-orange-700
                      px-3 py-3.5
                      md:px-4 md:py-4
                    ">
                    Asal Sekolah
                  </th>

                  <th
                    scope="col"
                    className="
                      sticky top-0 z-10 w-[36%]
                      whitespace-nowrap
                      border-b border-orange-700
                      bg-linear-to-b
                      from-orange-600 to-orange-700
                      px-3 py-3.5
                      md:px-4 md:py-4
                    ">
                    Jurusan / PTN
                  </th>
                </tr>
              </thead>

              {/* ==================================
                  TABLE BODY
              ================================== */}

              <tbody
                className="
                  text-xs text-slate-800
                  md:text-sm dark:text-slate-200
                ">
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((student, index) => (
                    <tr
                      key={`${student.name}-${student.school}-${student.major}-${index}`}
                      className="
                          group bg-white
                          transition-colors duration-150
                          even:bg-orange-50/70
                          hover:bg-orange-100/60
                          dark:bg-slate-800
                          dark:even:bg-slate-900/40
                          dark:hover:bg-orange-900/15
                        ">
                      {/* NOMOR */}

                      <td
                        className="
                            border-b border-orange-100/70
                            px-3 py-3 text-center
                            font-semibold tabular-nums
                            text-orange-600
                            md:px-4 md:py-3.5
                            dark:border-slate-700/70
                            dark:text-orange-300
                          ">
                        {index + 1}
                      </td>

                      {/* NAMA SISWA */}

                      <td
                        className="
                            border-b border-orange-100/70
                            px-3 py-3 font-semibold
                            leading-relaxed text-slate-800
                            md:px-4 md:py-3.5
                            dark:border-slate-700/70
                            dark:text-slate-100
                            [overflow-wrap:anywhere]
                          ">
                        {student.name}
                      </td>

                      {/* ASAL SEKOLAH */}

                      <td
                        className="
                            border-b border-orange-100/70
                            px-3 py-3
                            leading-relaxed text-slate-600
                            md:px-4 md:py-3.5
                            dark:border-slate-700/70
                            dark:text-slate-300
                            [overflow-wrap:anywhere]
                          ">
                        {student.school || "—"}
                      </td>

                      {/* JURUSAN / PTN */}

                      <td
                        className="
                            border-b border-orange-100/70
                            px-3 py-3
                            md:px-4 md:py-3.5
                            dark:border-slate-700/70
                          ">
                        <span
                          className="
                              inline-block max-w-full
                              rounded-xl
                              border border-emerald-200/70
                              bg-linear-to-br
                              from-emerald-50
                              to-emerald-100/70
                              px-3 py-1.5
                              text-[11px] font-medium
                              leading-relaxed
                              text-emerald-800
                              shadow-[inset_0_1px_2px_rgba(255,255,255,0.9)]
                              md:text-xs
                              dark:border-emerald-400/15
                              dark:from-emerald-900/30
                              dark:to-emerald-950/30
                              dark:text-emerald-300
                              dark:shadow-none
                              [overflow-wrap:anywhere]
                            ">
                          {student.major || "—"}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  /* ==================================
                      EMPTY SEARCH STATE
                  ================================== */

                  <tr>
                    <td colSpan={4} className="p-0">
                      <div
                        className="
                          flex min-h-[240px]
                          flex-col items-center
                          justify-center gap-3
                          px-5 py-8 text-center
                        ">
                        <div
                          className="
                            flex h-16 w-16
                            items-center justify-center
                            rounded-[22px]
                            border border-orange-200
                            bg-linear-to-br
                            from-white to-orange-100
                            text-orange-600
                            shadow-[inset_0_2px_3px_rgba(255,255,255,1)]
                            dark:border-orange-400/20
                            dark:from-slate-700
                            dark:to-orange-950/50
                            dark:text-orange-300
                            dark:shadow-none
                          ">
                          <SearchX
                            size={30}
                            strokeWidth={1.7}
                            aria-hidden="true"
                          />
                        </div>

                        <h3 className="text-base font-bold text-slate-800 dark:text-white">
                          Data alumni tidak ditemukan
                        </h3>

                        <p className="max-w-sm text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                          Coba gunakan nama, sekolah, jurusan, atau universitas
                          lainnya.
                        </p>

                        <button
                          type="button"
                          onClick={clearSearch}
                          className="
                            rounded-full
                            border border-orange-200
                            bg-linear-to-br
                            from-white to-orange-100
                            px-5 py-2.5
                            text-xs font-semibold
                            text-orange-700
                            shadow-[0_4px_12px_rgba(180,83,9,0.06),inset_0_1px_2px_rgba(255,255,255,1)]
                            transition-colors
                            hover:bg-orange-200
                            focus-visible:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-orange-400
                            dark:border-orange-400/20
                            dark:from-slate-700
                            dark:to-orange-950/50
                            dark:text-orange-300
                            dark:shadow-none
                          ">
                          Reset Pencarian
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* ==================================
              SCROLL INFORMATION
          ================================== */}

          <div
            className="
              mt-3 flex items-center
              justify-center gap-2
              px-2 text-center
              text-[10px] text-slate-500
              md:mt-4 md:text-xs
              dark:text-slate-400
            ">
            <ArrowDownUp
              size={15}
              strokeWidth={1.8}
              className="shrink-0 text-orange-500"
              aria-hidden="true"
            />

            <span>
              Gulir tabel untuk melihat alumni lainnya.
              <span className="block sm:hidden">
                Geser ke samping untuk melihat seluruh kolom.
              </span>
            </span>
          </div>
        </div>

        {/* ==================================
            BOTTOM INFORMATION - LIQUID GLASS
        ================================== */}

        <div
          className="
            mt-5 flex items-center gap-3
            rounded-2xl
            border border-orange-200/70
            bg-linear-to-br
            from-white to-orange-50
            p-3
            shadow-[0_4px_15px_rgba(180,83,9,0.04),inset_0_1px_2px_rgba(255,255,255,1)]
            md:mt-6 md:gap-4 md:p-4
            dark:border-orange-400/15
            dark:from-slate-800
            dark:to-orange-950/20
            dark:shadow-none
          ">
          <div
            className="
              flex h-11 w-11 shrink-0
              items-center justify-center
              rounded-[15px]
              border border-orange-200
              bg-linear-to-br
              from-orange-50 to-orange-200
              text-orange-700
              shadow-[inset_0_2px_3px_rgba(255,255,255,0.9)]
              dark:border-orange-400/20
              dark:from-slate-700
              dark:to-orange-950/50
              dark:text-orange-300
              dark:shadow-none
            ">
            <GraduationCap size={23} strokeWidth={1.8} aria-hidden="true" />
          </div>

          <p
            className="
              text-xs font-medium leading-relaxed
              text-slate-600 md:text-sm
              dark:text-slate-300
            ">
            Terbukti membantu siswa lolos Kedokteran dan PTN Favorit,{" "}
            <span className="font-bold text-orange-600 dark:text-orange-400">
              Sekarang saatnya giliran Kamu!
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
