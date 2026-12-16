"use client";

import Image from "next/image";
import LinkNext from "next/link";
import type { MouseEvent } from "react";
import { useEffect, useId, useRef, useState } from "react";

import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MoveHorizontal,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

// Swiper
import type { Swiper as SwiperInstance } from "swiper";
import { A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

interface SuccessStoryProps {
  cityProp?: string;
}

// DATA SUCCESS STORY
const successStories = Array.from({ length: 12 }, (_, index) => ({
  image: `/images/success-story/testimoni-${index + 1}.webp`,
}));

// SHARED LIQUID GLASS STYLE
const glassButton = `
  relative inline-flex shrink-0 items-center justify-center
  rounded-full border border-orange-200/80
  bg-gradient-to-br from-white/95 to-orange-100/80
  text-orange-700 backdrop-blur-xl
  shadow-[0_4px_14px_rgba(180,83,9,0.09),inset_0_2px_3px_rgba(255,255,255,0.95)]
  transition-all duration-200
  hover:from-orange-50 hover:to-orange-200
  active:scale-95
  focus-visible:outline-none focus-visible:ring-2
  focus-visible:ring-orange-400
  disabled:cursor-not-allowed disabled:opacity-40
  dark:border-orange-400/20 dark:from-slate-800/90
  dark:to-orange-950/60 dark:text-orange-300
  dark:shadow-none
  motion-reduce:transition-none
`;

const glassPagination = `
  flex items-center justify-center
  rounded-full border border-orange-200/70
  bg-gradient-to-br from-white/95 to-orange-100/70
  shadow-[0_4px_12px_rgba(180,83,9,0.06),inset_0_2px_3px_rgba(255,255,255,0.95)]
  backdrop-blur-xl
  dark:border-orange-400/20 dark:from-slate-800/90
  dark:to-orange-950/40 dark:shadow-none
`;

export default function SuccessStory({ cityProp }: SuccessStoryProps) {
  const titleId = useId();
  const modalTitleId = useId();

  const swiperRef = useRef<SwiperInstance | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const imageStageRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLButtonElement | null>(null);

  // Mencegah popup terbuka saat melakukan swipe.
  const isSwipingRef = useRef(false);

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const [isZoomed, setIsZoomed] = useState(false);

  const [pagination, setPagination] = useState({
    current: 1,
    total: successStories.length,
  });

  const totalStories = successStories.length;
  const isModalOpen = selectedIndex !== null;

  const selectedStory =
    selectedIndex !== null ? successStories[selectedIndex] : null;

  const formatNumber = (number: number) => String(number).padStart(2, "0");

  const getAltText = (index: number) =>
    `Success Story ${index + 1} alumni LPS Education${
      cityProp ? ` di ${cityProp}` : ""
    } yang berhasil lolos UTBK SNBT, Kedokteran dan PTN favorit`;

  // =========================================
  // SWIPER PAGINATION
  // =========================================

  const updatePagination = (swiper: SwiperInstance) => {
    if (!swiper || swiper.destroyed) return;

    const total = Math.max(swiper.snapGrid.length, 1);
    const current = Math.min(swiper.snapIndex + 1, total);

    setPagination((previous) => {
      if (previous.current === current && previous.total === total) {
        return previous;
      }

      return {
        current,
        total,
      };
    });
  };

  const handleSwiper = (swiper: SwiperInstance) => {
    swiperRef.current = swiper;
    updatePagination(swiper);
  };

  // =========================================
  // OPEN & CLOSE MODAL
  // =========================================

  const openModal = (index: number, event: MouseEvent<HTMLButtonElement>) => {
    if (isSwipingRef.current && event.detail !== 0) {
      return;
    }

    previousFocusRef.current = event.currentTarget;

    setIsZoomed(false);
    setSelectedIndex(index);
  };

  const closeModal = () => {
    dialogRef.current?.close();
  };

  const handleModalClose = () => {
    setSelectedIndex(null);
    setIsZoomed(false);

    previousFocusRef.current?.focus({
      preventScroll: true,
    });
  };

  // =========================================
  // MODAL NAVIGATION
  // =========================================

  const changeImage = (direction: number) => {
    setIsZoomed(false);

    setSelectedIndex((current) => {
      if (current === null) return null;

      return (current + direction + totalStories) % totalStories;
    });
  };

  // =========================================
  // NATIVE DIALOG & BODY SCROLL LOCK
  // =========================================

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!isModalOpen || !dialog) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    closeButtonRef.current?.focus({
      preventScroll: true,
    });

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isModalOpen]);

  // Reset posisi scroll ketika gambar atau zoom berubah.
  useEffect(() => {
    imageStageRef.current?.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  }, [selectedIndex, isZoomed]);

  return (
    <section
      aria-labelledby={titleId}
      className="
        container-all min-w-0 bg-white py-[5vh]
        font-poppins transition-colors duration-300
        dark:bg-slate-900
      ">
      <div className="mx-auto min-w-0">
        {/* ==================================
            SECTION HEADER
        ================================== */}

        <div className="mb-4 flex items-center justify-between gap-4 md:mb-5">
          <div className="min-w-0">
            <span className="mb-1 block text-[10px] font-bold tracking-[0.08em] text-orange-700 dark:text-orange-300">
              JEJAK PRESTASI ALUMNI
            </span>

            <h2
              id={titleId}
              className="
                text-[1.2rem] font-bold uppercase
                tracking-tight text-slate-800
                lg:text-[1.4rem] dark:text-white
              ">
              Success Story
            </h2>
          </div>

          <LinkNext prefetch={false}
            href="/testimoni-lps#success-story"
            className={`
              ${glassButton}
              gap-2 whitespace-nowrap px-4 py-2.5
              text-xs font-semibold
              md:px-6 md:text-sm
            `}>
            More
            <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
          </LinkNext>
        </div>

        <p className="mb-5 max-w-[850px] text-[13.5px] leading-relaxed text-slate-600 md:mb-7 md:text-[15px] dark:text-slate-300">
          Temukan kisah inspiratif para alumni{" "}
          <span className="font-bold text-orange-600 dark:text-orange-400">
            LPS Education
          </span>{" "}
          yang telah mencapai impian mereka di kampus-kampus ternama.
        </p>

        {/* ==================================
            SWIPER CAROUSEL
        ================================== */}

        <div className="relative w-full min-w-0">
          <Swiper
            modules={[A11y]}
            className="!w-full !min-w-0 !px-[2px] !pb-3 !pt-1"
            slidesPerView={1.2}
            slidesPerGroup={1}
            spaceBetween={12}
            speed={400}
            rewind={true}
            grabCursor={true}
            watchOverflow={true}
            preventClicks={true}
            preventClicksPropagation={true}
            threshold={8}
            onSwiper={handleSwiper}
            onSlideChange={updatePagination}
            onResize={updatePagination}
            onUpdate={updatePagination}
            onSnapGridLengthChange={updatePagination}
            onTouchStart={() => {
              isSwipingRef.current = false;
            }}
            onSliderMove={() => {
              isSwipingRef.current = true;
            }}
            a11y={{
              enabled: true,
              slideLabelMessage: "{{index}} dari {{slidesLength}}",
            }}
            breakpoints={{
              480: {
                slidesPerView: 2,
                spaceBetween: 14,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 18,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
            }}>
            {successStories.map((item, index) => (
              <SwiperSlide key={item.image}>
                {/* LIQUID GLASS IMAGE FRAME */}

                <div
                  className="
                    overflow-hidden rounded-[18px]
                    border border-orange-200/70
                    bg-gradient-to-br from-white to-orange-50
                    p-[4px]
                    shadow-[0_4px_12px_rgba(180,83,9,0.06),inset_0_1px_2px_rgba(255,255,255,1)]
                    dark:border-orange-400/20
                    dark:from-slate-800
                    dark:to-slate-900
                    dark:shadow-none
                  ">
                  <button
                    type="button"
                    aria-label={`Perbesar success story ${index + 1}`}
                    aria-haspopup="dialog"
                    onPointerDown={() => {
                      isSwipingRef.current = false;
                    }}
                    onClick={(event) => openModal(index, event)}
                    className="
                      group relative block aspect-square
                      w-full cursor-zoom-in overflow-hidden
                      rounded-[13px] bg-white
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-orange-400
                      dark:bg-slate-800
                    ">
                    <Image
                      src={item.image}
                      alt={getAltText(index)}
                      fill
                      sizes="
                        (max-width: 479px) 82vw,
                        (max-width: 1023px) 48vw,
                        (max-width: 1440px) 33vw,
                        440px
                      "
                      className="
                        select-none object-contain
                        transition-transform duration-300
                        group-hover:scale-[1.015]
                        motion-reduce:transform-none
                        motion-reduce:transition-none
                      "
                      loading="lazy"
                      draggable={false}
                    />

                    {/* EXPAND ICON */}

                    <span
                      aria-hidden="true"
                      className="
                        pointer-events-none absolute
                        bottom-2.5 right-2.5
                        flex h-9 w-9 items-center
                        justify-center rounded-full
                        border border-white/80
                        bg-white/75 text-orange-700
                        shadow-[0_4px_12px_rgba(0,0,0,0.14),inset_0_1px_3px_rgba(255,255,255,0.9)]
                        backdrop-blur-xl
                        transition-transform duration-200
                        group-hover:scale-110
                        motion-reduce:transition-none
                        md:h-10 md:w-10
                      ">
                      <Maximize2 size={18} strokeWidth={2} />
                    </span>
                  </button>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* ==================================
            LIQUID GLASS NAVIGATION
        ================================== */}

        {pagination.total > 1 && (
          <div className="mt-3 flex items-center justify-center gap-3 md:mt-5">
            {/* PREVIOUS */}

            <button
              type="button"
              className={`${glassButton} h-11 w-11`}
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Lihat success story sebelumnya">
              <ChevronLeft size={23} strokeWidth={2} aria-hidden="true" />
            </button>

            {/* PAGINATION & PROGRESS */}

            <div
              className={`
                ${glassPagination}
                min-h-11 w-[135px]
                flex-col gap-1.5 px-5 py-2
              `}
              aria-live="polite"
              aria-atomic="true">
              <div className="flex items-center gap-2 leading-none tabular-nums">
                <strong className="text-[17px] font-bold text-orange-700 dark:text-orange-300">
                  {formatNumber(pagination.current)}
                </strong>

                <span className="text-xs text-slate-400">/</span>

                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  {formatNumber(pagination.total)}
                </span>
              </div>

              <div
                className="h-1 w-full overflow-hidden rounded-full bg-orange-200/60 dark:bg-orange-900/50"
                aria-hidden="true">
                <div
                  className="
                    h-full rounded-full
                    bg-gradient-to-r
                    from-orange-600 to-amber-400
                    transition-[width] duration-300
                    motion-reduce:transition-none
                  "
                  style={{
                    width: `${(pagination.current / pagination.total) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* NEXT */}

            <button
              type="button"
              className={`${glassButton} h-11 w-11`}
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Lihat success story berikutnya">
              <ChevronRight size={23} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        )}

        <div className="mt-3 flex items-center justify-center gap-2 text-slate-500 dark:text-slate-400">
          <MoveHorizontal
            size={16}
            strokeWidth={1.8}
            className="shrink-0 text-orange-500"
            aria-hidden="true"
          />

          <p className="text-center text-[11px] leading-relaxed md:text-xs">
            Geser untuk melihat lainnya. Klik gambar untuk memperbesar.
          </p>
        </div>

        {/* ==================================
            NATIVE LIGHTBOX MODAL
        ================================== */}

        <dialog
          ref={dialogRef}
          aria-labelledby={modalTitleId}
          onClose={handleModalClose}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeModal();
            }
          }}
          onKeyDown={(event) => {
            if (isZoomed) return;

            if (event.key === "ArrowLeft") {
              event.preventDefault();
              changeImage(-1);
            }

            if (event.key === "ArrowRight") {
              event.preventDefault();
              changeImage(1);
            }
          }}
          style={{
            width:
              "min(680px, calc(100vw - 24px), max(240px, calc(100dvh - 150px)))",
          }}
          className="
            fixed inset-0 m-auto
            max-h-[92dvh] max-w-none
            overflow-auto overscroll-contain
            rounded-[24px] border border-white/80
            bg-gradient-to-br from-white to-orange-50
            p-0 text-slate-800
            shadow-[0_25px_80px_rgba(0,0,0,0.3)]
            backdrop:bg-slate-950/75
            backdrop:backdrop-blur-md
            dark:border-slate-600/60
            dark:from-slate-800
            dark:to-slate-900
            dark:text-white
          ">
          {selectedStory && selectedIndex !== null && (
            <div className="flex w-full min-w-0 flex-col p-2 md:p-3">
              {/* MODAL HEADER */}

              <div className="flex items-center justify-between gap-3 px-1 pb-3 pt-1">
                <div className="min-w-0">
                  <h3
                    id={modalTitleId}
                    className="text-sm font-bold text-slate-800 md:text-base dark:text-white">
                    Success Story
                  </h3>

                  <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    {selectedIndex + 1} dari {totalStories} testimoni
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {/* ZOOM */}

                  <button
                    type="button"
                    className={`${glassButton} h-10 w-10`}
                    onClick={() => setIsZoomed((current) => !current)}
                    aria-label={
                      isZoomed ? "Perkecil gambar" : "Perbesar gambar"
                    }
                    aria-pressed={isZoomed}>
                    {isZoomed ? (
                      <ZoomOut size={20} strokeWidth={2} />
                    ) : (
                      <ZoomIn size={20} strokeWidth={2} />
                    )}
                  </button>

                  {/* CLOSE */}

                  <button
                    ref={closeButtonRef}
                    type="button"
                    className={`${glassButton} h-10 w-10`}
                    onClick={closeModal}
                    aria-label="Tutup popup success story">
                    <X size={22} strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* ==================================
                  MODAL IMAGE
                  Mengikuti proporsi poster persegi.
              ================================== */}

              <div
                ref={imageStageRef}
                tabIndex={0}
                role="region"
                aria-label="Area gambar success story"
                className="
                  aspect-square w-full
                  overflow-auto overscroll-contain
                  rounded-[15px] bg-white
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-orange-400
                  dark:bg-slate-800
                ">
                <div
                  className={`
                    relative aspect-square
                    ${isZoomed ? "w-[180%] cursor-move" : "w-full"}
                  `}>
                  <Image
                    key={selectedStory.image}
                    src={selectedStory.image}
                    alt={getAltText(selectedIndex)}
                    fill
                    sizes={
                      isZoomed
                        ? "(max-width: 768px) 180vw, 1224px"
                        : "(max-width: 768px) 95vw, 680px"
                    }
                    className="select-none object-contain"
                    loading="eager"
                    draggable={false}
                  />
                </div>
              </div>

              {/* ==================================
                  MODAL FOOTER
              ================================== */}

              <div className="flex items-center justify-center gap-3 pb-1 pt-3">
                {/* PREVIOUS IMAGE */}

                <button
                  type="button"
                  className={`${glassButton} h-10 w-10`}
                  onClick={() => changeImage(-1)}
                  disabled={totalStories <= 1}
                  aria-label="Gambar sebelumnya">
                  <ChevronLeft size={22} strokeWidth={2} aria-hidden="true" />
                </button>

                {/* IMAGE COUNTER */}

                <div
                  aria-live="polite"
                  className={`
                    ${glassPagination}
                    h-10 min-w-[110px] gap-2
                    px-4 tabular-nums
                  `}>
                  <strong className="text-base font-bold text-orange-700 dark:text-orange-300">
                    {formatNumber(selectedIndex + 1)}
                  </strong>

                  <span className="text-xs text-slate-400">/</span>

                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    {formatNumber(totalStories)}
                  </span>
                </div>

                {/* NEXT IMAGE */}

                <button
                  type="button"
                  className={`${glassButton} h-10 w-10`}
                  onClick={() => changeImage(1)}
                  disabled={totalStories <= 1}
                  aria-label="Gambar berikutnya">
                  <ChevronRight size={22} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </dialog>
      </div>
    </section>
  );
}
