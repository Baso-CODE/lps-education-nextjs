"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronRight, Headset, MessageCircle, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";

interface Contact {
  name: string;
  phone: string;
  display: string;
  role: string;
}

const WEBSITE_URL = "https://lesprivatsnbt.com/";

const CONTACTS: Contact[] = [
  {
    name: "Kak Fani",
    phone: "6282258689993",
    display: "0822-5868-9993",
    role: "Customer Service",
  },
  {
    name: "Kak Ririn",
    phone: "6285774023474",
    display: "0857-7402-3474",
    role: "Customer Service",
  },
  {
    name: "Kak Fina",
    phone: "6281311778441",
    display: "0813-1177-8441",
    role: "Customer Service",
  },
];

const generateWhatsAppLink = (contact: Contact) => {
  const message = `Halo ${contact.name}, saya ingin konsultasi mengenai program les privat di ${WEBSITE_URL}`;

  return `https://wa.me/${contact.phone}?text=${encodeURIComponent(message)}`;
};

export default function FloatingCTA() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const panelId = useId();
  const titleId = useId();

  const reduceMotion = useReducedMotion();

  // ==========================================
  // CLOSE ON OUTSIDE CLICK & ESCAPE
  // ==========================================

  useEffect(() => {
    if (!isModalOpen) return;

    const handleOutsideClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(event.target)
      ) {
        setIsModalOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsModalOpen(false);
        triggerRef.current?.focus({
          preventScroll: true,
        });
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);

      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  const handleCloseModal = () => {
    setIsModalOpen(false);

    triggerRef.current?.focus({
      preventScroll: true,
    });
  };

  return (
    <div
      ref={containerRef}
      className="
        fixed bottom-[6%] right-[3%] z-1000
        font-nunito
      ">
      {/* ======================================
          FLOATING WHATSAPP TRIGGER
      ====================================== */}

      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsModalOpen((previous) => !previous)}
        aria-label={
          isModalOpen
            ? "Tutup pilihan Customer Service"
            : "Buka konsultasi WhatsApp"
        }
        aria-expanded={isModalOpen}
        aria-controls={isModalOpen ? panelId : undefined}
        className="
          group flex cursor-pointer
          items-center justify-end gap-2.5
          border-none bg-transparent p-0
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-emerald-500
          focus-visible:ring-offset-4
          rounded-full
        ">
        {/* FLOATING LABEL - WHITE LIQUID GLASS */}

        <span
          className="
            relative isolate overflow-hidden
            rounded-full
            border border-white/90
            bg-linear-to-br
            from-white/95 to-emerald-50/80
            px-3.5 py-2.5
            text-[11px] font-bold
            text-emerald-900
            shadow-[0_5px_20px_rgba(0,0,0,0.09),inset_0_2px_3px_rgba(255,255,255,1)]
            backdrop-blur-xl
            transition-all duration-200
            sm:px-4 sm:text-xs
            dark:border-white/15
            dark:from-slate-800/95
            dark:to-slate-900/80
            dark:text-emerald-200
            dark:shadow-[0_5px_20px_rgba(0,0,0,0.2)]
            motion-reduce:transition-none
          ">
          {isModalOpen ? "Tutup Konsultasi" : "Konsultasi Gratis!"}
        </span>

        {/* MAIN WHATSAPP - GREEN LIQUID GLASS */}

        <motion.span
          whileHover={reduceMotion ? undefined : { scale: 1.06 }}
          whileTap={reduceMotion ? undefined : { scale: 0.94 }}
          className="
            relative isolate
            flex h-15 w-15 shrink-0
            items-center justify-center
            overflow-hidden rounded-full
            border border-emerald-300/80
            bg-linear-to-br
            from-emerald-400
            via-green-500
            to-emerald-700
            shadow-[0_8px_24px_rgba(16,185,129,0.30),inset_0_2px_4px_rgba(255,255,255,0.65),inset_0_-3px_5px_rgba(0,0,0,0.10)]
            backdrop-blur-xl
            sm:h-17 sm:w-17
          ">
          {/* Pantulan kaca bagian atas */}

          <span
            aria-hidden="true"
            className="
              pointer-events-none absolute
              inset-x-[10%] top-0.5
              h-[43%] rounded-full
              bg-linear-to-b
              from-white/55 to-transparent
            "
          />

          {/* Pantulan cahaya bagian bawah */}

          <span
            aria-hidden="true"
            className="
              pointer-events-none absolute
              inset-x-[18%] bottom-0
              h-3 rounded-full
              bg-white/15 blur-sm
            "
          />

          <AnimatePresence mode="wait" initial={false}>
            {isModalOpen ? (
              <motion.span
                key="close"
                initial={{
                  opacity: 0,
                  rotate: reduceMotion ? 0 : -45,
                }}
                animate={{
                  opacity: 1,
                  rotate: 0,
                }}
                exit={{
                  opacity: 0,
                  rotate: reduceMotion ? 0 : 45,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.15,
                }}
                className="relative text-white">
                <X size={32} strokeWidth={2} aria-hidden="true" />
              </motion.span>
            ) : (
              <motion.span
                key="whatsapp"
                initial={{
                  opacity: 0,
                  scale: reduceMotion ? 1 : 0.85,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  scale: reduceMotion ? 1 : 0.85,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.15,
                }}
                className="relative">
                <Image
                  src="/images/icon-wa.svg"
                  alt=""
                  width={46}
                  height={46}
                  loading="eager"
                  className="
                    h-10 w-10
                    select-none object-contain
                    sm:h-11 sm:w-11
                  "
                  draggable={false}
                />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.span>
      </button>

      {/* ======================================
          LIQUID GLASS CUSTOMER SERVICE POPUP
      ====================================== */}

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={titleId}
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 15,
              scale: reduceMotion ? 1 : 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: reduceMotion ? 0 : 12,
              scale: reduceMotion ? 1 : 0.97,
            }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    type: "spring",
                    stiffness: 380,
                    damping: 30,
                  }
            }
            className="
              absolute bottom-full right-0 mb-4
              isolate flex flex-col
              w-[min(370px,calc(100vw-24px))]
              max-h-[min(480px,65dvh)]
              origin-bottom-right
              overflow-hidden
              rounded-[26px]
              border border-white/90
              bg-linear-to-br
              from-white/95
              via-white/85
              to-emerald-50/90
              p-3.5
              shadow-[0_20px_60px_rgba(15,23,42,0.18),0_5px_15px_rgba(16,185,129,0.08),inset_0_2px_3px_rgba(255,255,255,1)]
              backdrop-blur-2xl
              sm:p-4
              dark:border-white/15
              dark:from-slate-800/95
              dark:via-slate-900/90
              dark:to-emerald-950/80
              dark:shadow-[0_20px_60px_rgba(0,0,0,0.35),inset_0_1px_2px_rgba(255,255,255,0.12)]
            ">
            {/* AMBIENT GLASS REFLECTION */}

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -left-20 -top-24 -z-10
                h-56 w-64 rounded-full
                bg-emerald-300/20 blur-3xl
                dark:bg-emerald-500/10
              "
            />

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                inset-x-[10%] top-0
                h-px
                bg-linear-to-r
                from-transparent
                via-white to-transparent
                dark:via-white/30
              "
            />

            {/* ==================================
                HEADER POPUP
            ================================== */}

            <div
              className="
                flex shrink-0 items-center gap-3
                border-b border-emerald-100/80
                pb-4
                dark:border-white/10
              ">
              {/* CUSTOMER SERVICE GLASS ICON */}

              <div
                className="
                  relative isolate
                  flex h-13 w-13 shrink-0
                  items-center justify-center
                  overflow-hidden rounded-[18px]
                  border border-emerald-200
                  bg-linear-to-br
                  from-white
                  via-emerald-100
                  to-emerald-200
                  text-emerald-700
                  shadow-[0_5px_15px_rgba(16,185,129,0.10),inset_0_2px_3px_rgba(255,255,255,1)]
                  dark:border-emerald-400/20
                  dark:from-emerald-800
                  dark:via-emerald-900
                  dark:to-slate-800
                  dark:text-emerald-300
                  dark:shadow-none
                ">
                <Headset size={27} strokeWidth={1.8} aria-hidden="true" />
              </div>

              <div className="min-w-0 flex-1 text-left">
                <h3
                  id={titleId}
                  className="
                    m-0 text-[17px] font-extrabold
                    leading-tight text-slate-800
                    dark:text-white
                  ">
                  Konsultasi Gratis
                </h3>

                <p
                  className="
                    mt-1 text-[11px]
                    leading-relaxed text-slate-500
                    dark:text-slate-400
                  ">
                  Tim LPS Education siap membantu.
                </p>
              </div>

              {/* CLOSE BUTTON */}

              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="Tutup konsultasi"
                className="
                  flex h-8 w-8 shrink-0
                  cursor-pointer
                  items-center justify-center
                  rounded-full
                  border border-slate-200/80
                  bg-white/70 text-slate-500
                  shadow-[inset_0_1px_2px_rgba(255,255,255,1)]
                  transition-colors
                  hover:bg-slate-200
                  hover:text-slate-800
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-emerald-400
                  dark:border-white/10
                  dark:bg-white/5
                  dark:text-slate-300
                  dark:shadow-none
                  dark:hover:bg-white/15
                ">
                <X size={17} strokeWidth={2} />
              </button>
            </div>

            {/* DESCRIPTION */}

            <p
              className="
                my-3.5 shrink-0
                text-left text-xs leading-relaxed
                text-slate-500 dark:text-slate-400
              ">
              Pilih Customer Service untuk memulai percakapan melalui WhatsApp.
            </p>

            {/* ==================================
                CUSTOMER SERVICE CONTACT LIST
            ================================== */}

            <ul
              className="
                m-0 min-h-0 list-none
                space-y-2.5 overflow-y-auto
                p-0
                [scrollbar-width:thin]
              ">
              {CONTACTS.map((contact) => (
                <li key={contact.phone}>
                  <a
                    href={generateWhatsAppLink(contact)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Chat WhatsApp ${contact.name}`}
                    className="
                      group relative isolate
                      flex items-center gap-3
                      overflow-hidden
                      rounded-[17px]
                      border border-emerald-100/90
                      bg-linear-to-br
                      from-white/95
                      to-emerald-50/80
                      p-3 no-underline
                      shadow-[0_3px_10px_rgba(16,185,129,0.04),inset_0_1px_2px_rgba(255,255,255,1)]
                      transition-all duration-200
                      hover:border-emerald-300
                      hover:from-emerald-50
                      hover:to-emerald-100
                      active:scale-[0.98]
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-inset
                      focus-visible:ring-emerald-400
                      dark:border-white/10
                      dark:from-slate-800/95
                      dark:to-emerald-950/40
                      dark:shadow-none
                      dark:hover:border-emerald-500/40
                      dark:hover:from-slate-700
                      dark:hover:to-emerald-900/40
                      motion-reduce:transition-none
                    ">
                    {/* CONTACT WHATSAPP ICON */}

                    <span
                      className="
                        flex h-11 w-11 shrink-0
                        items-center justify-center
                        rounded-full
                        border border-emerald-200/80
                        bg-linear-to-br
                        from-white to-emerald-200
                        shadow-[inset_0_2px_3px_rgba(255,255,255,0.95)]
                        dark:border-emerald-400/20
                        dark:from-emerald-900
                        dark:to-emerald-800
                        dark:shadow-none
                      ">
                      <Image
                        src="/images/icon-wa-admin-detail.png"
                        alt=""
                        width={26}
                        height={26}
                        className="h-6.5 w-6.5 object-contain"
                      />
                    </span>

                    {/* CONTACT INFORMATION */}

                    <div className="flex min-w-0 flex-1 flex-col text-left">
                      <span
                        className="
                          text-sm font-extrabold
                          leading-tight text-slate-800
                          dark:text-slate-100
                        ">
                        {contact.name}
                      </span>

                      <span
                        className="
                          mt-0.5 text-[11px]
                          font-medium tabular-nums
                          text-slate-500
                          dark:text-slate-400
                        ">
                        {contact.display}
                      </span>

                      <span
                        className="
                          mt-1 text-[10px]
                          font-semibold text-emerald-700
                          dark:text-emerald-400
                        ">
                        {contact.role}
                      </span>
                    </div>

                    {/* CONTACT ARROW */}

                    <span
                      className="
                        flex h-8 w-8 shrink-0
                        items-center justify-center
                        rounded-full
                        border border-emerald-100
                        bg-white/70 text-emerald-600
                        transition-transform duration-200
                        group-hover:translate-x-0.5
                        dark:border-emerald-400/15
                        dark:bg-emerald-900/40
                        dark:text-emerald-300
                        motion-reduce:transform-none
                      ">
                      <ChevronRight
                        size={19}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            {/* ==================================
                POPUP FOOTER
            ================================== */}

            <div
              className="
                mt-4 flex shrink-0
                items-center justify-center gap-1.5
                border-t border-emerald-100/80
                pt-3 text-center
                dark:border-white/10
              ">
              <MessageCircle
                size={13}
                strokeWidth={1.8}
                className="
                  shrink-0 text-emerald-600
                  dark:text-emerald-400
                "
                aria-hidden="true"
              />

              <span
                className="
                  text-[10px] text-slate-500
                  dark:text-slate-400
                ">
                Terhubung langsung melalui WhatsApp
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
