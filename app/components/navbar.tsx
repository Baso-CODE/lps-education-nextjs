"use client";

import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";

// Import Heroicons
import {
  Bars3Icon,
  ChevronDownIcon,
  MoonIcon,
  SunIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

// --- Tipe Data Menu ---
type SubMenuItem = {
  label: string;
  href: string;
  description?: string;
};

type MenuItem = {
  label: string;
  href?: string;
  children?: SubMenuItem[];
};

// --- Data Menu ---
const NAV_ITEMS: MenuItem[] = [
  {
    label: "Program",
    children: [
      { label: "UTBK SNBT", href: "/les-private/snbt-utbk" },
      { label: "CPNS & Kedinasan", href: "/les-private/cpns" },
      { label: "SIMAK UI & KKI", href: "/les-private/simak-ui" },
      { label: "Mahasiswa", href: "/les-private/mahasiswa" },
      { label: "SD SMP SMA", href: "/les-private/sd-smp-sma" },
      { label: "Pascasarjana", href: "/les-private/pascasarjana" },
      { label: "OSN ISMO IMO", href: "/les-private/olimpiade" },
      { label: "TKA", href: "/les-private/tes-kemampuan-akademik-tka" },
    ],
  },
  { label: "About Us", href: "/about-us" },
  {
    label: "Stories",
    children: [
      { label: "Alumni LPS", href: "/stories/alumni" },
      { label: "Success Stories", href: "/stories/success" },
    ],
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const [, startTransition] = useTransition();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const pathname = usePathname();
  const navRef = useRef<HTMLDivElement>(null);

  // Menangani Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Menutup menu saat klik di luar
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Reset menu saat navigasi berpindah
  useEffect(() => {
    startTransition(() => {
      setMobileMenuOpen(false);
      setActiveDropdown(null);
    });
  }, [pathname, startTransition]);

  // Toggle Dropdown Function
  const toggleDropdown = (label: string) => {
    if (activeDropdown === label) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(label);
    }
  };

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-1000 transition-all duration-300 ease-in-out ${
        scrolled
          ? "bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-sm border-b border-slate-200/50 dark:border-slate-800/50 py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="px-[3%] mx-auto  md:px-[10%]">
        <div className="flex items-center justify-between">
          {/* --- LOGO AREA --- */}
          <div className="shrink-0 cursor-pointer">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-12 h-12 md:w-14 md:h-14 overflow-hidden transition-transform group-hover:scale-105">
                <Image
                  src={"/images/LOGO2.webp"}
                  alt="Logo LPS Education"
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              {/* Text Branding */}
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-tight leading-none text-[#02319c] dark:text-white transition-colors duration-300">
                  LPS <span className="text-orange-600">Edu</span>
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  Learning Center
                </span>
              </div>
            </Link>
          </div>

          {/* --- DESKTOP MENU --- */}
          <div className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {NAV_ITEMS.map((item) => (
                <li key={item.label} className="relative group">
                  {item.children ? (
                    // Dropdown Menu Item
                    <div className="relative">
                      <button
                        onClick={() => toggleDropdown(item.label)}
                        onMouseEnter={() => setActiveDropdown(item.label)}
                        className={`flex items-center gap-1 text-sm font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-md px-2 py-1
                          ${
                            activeDropdown === item.label
                              ? "text-orange-600 dark:text-orange-400"
                              : "text-slate-600 dark:text-slate-300 hover:text-orange-600 dark:hover:text-orange-400"
                          }
                        `}
                        aria-expanded={activeDropdown === item.label}
                        aria-haspopup="true"
                      >
                        {item.label}
                        <ChevronDownIcon
                          className={`w-4 h-4 transition-transform duration-200 ${
                            activeDropdown === item.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {/* Dropdown Content */}
                      <div
                        onMouseLeave={() => setActiveDropdown(null)}
                        className={`absolute top-full left-0 mt-2 w-64 p-2 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 transform transition-all duration-200 origin-top-left z-50
                          ${
                            activeDropdown === item.label
                              ? "opacity-100 scale-100 visible"
                              : "opacity-0 scale-95 invisible"
                          }
                        `}
                        role="menu"
                      >
                        <div className="grid grid-cols-1 gap-1">
                          {item.children.map((subItem) => (
                            <Link
                              key={subItem.label}
                              href={subItem.href}
                              className="block px-4 py-3 text-sm text-slate-600 dark:text-slate-200 hover:bg-orange-50 dark:hover:bg-slate-700 hover:text-orange-600 dark:hover:text-orange-400 rounded-lg transition-colors font-medium"
                              role="menuitem"
                            >
                              {subItem.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    // Regular Link
                    <Link
                      href={item.href || "#"}
                      className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-orange-600 dark:hover:text-orange-400 transition-colors px-2 py-1"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            {/* Dark Mode Toggle */}
            <button
              // Gunakan resolvedTheme untuk logika switch
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
              className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              aria-label="Toggle Dark Mode"
            >
              {theme ? (
                resolvedTheme === "dark" ? (
                  <SunIcon className="w-5 h-5" />
                ) : (
                  <MoonIcon className="w-5 h-5" />
                )
              ) : (
                <div className="w-5 h-5 bg-slate-200 rounded-full animate-pulse" />
              )}
            </button>

            {/* CTA Button */}
            <Link
              href="/register"
              className="px-5 py-2.5 text-sm font-bold text-white bg-orange-600 hover:bg-orange-700 rounded-full transition-all shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transform hover:-translate-y-0.5"
            >
              Daftar Sekarang
            </Link>
          </div>

          {/* --- MOBILE TOGGLE --- */}
          <div className="flex items-center gap-4 lg:hidden">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {theme ? (
                theme === "dark" ? (
                  <SunIcon className="w-6 h-6" />
                ) : (
                  <MoonIcon className="w-6 h-6" />
                )
              ) : null}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 -mr-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors"
              aria-label="Open Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <XMarkIcon className="w-7 h-7" />
              ) : (
                <Bars3Icon className="w-7 h-7" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* --- MOBILE MENU OVERLAY --- */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden transition-all duration-300 ease-in-out ${
          mobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4  pb-6 space-y-2">
          {NAV_ITEMS.map((item) => (
            <div
              key={item.label}
              className="border-b border-slate-100 dark:border-slate-800 last:border-none"
            >
              {item.children ? (
                // Mobile Accordion
                <div>
                  <button
                    onClick={() => toggleDropdown(item.label)}
                    className="flex items-center justify-between w-full py-3 text-base font-semibold text-slate-700 dark:text-slate-200"
                  >
                    {item.label}
                    <ChevronDownIcon
                      className={`w-5 h-5 transition-transform ${
                        activeDropdown === item.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`pl-4 space-y-1 overflow-hidden transition-all duration-300 ${
                      activeDropdown === item.label
                        ? "max-h-96 mb-3"
                        : "max-h-0"
                    }`}
                  >
                    {item.children.map((subItem) => (
                      <Link
                        key={subItem.label}
                        href={subItem.href}
                        className="block py-2 text-sm text-slate-500 dark:text-slate-400 hover:text-orange-600 dark:hover:text-orange-400"
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                // Mobile Link
                <Link
                  href={item.href || "#"}
                  className="block py-3 text-base font-semibold text-slate-700 dark:text-slate-200 hover:text-orange-600"
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}

          <div className="pt-4">
            <Link
              href="/register"
              className="block w-full py-3 text-center text-white bg-orange-600 rounded-lg font-bold shadow-md active:scale-95 transition-transform"
            >
              Daftar Sekarang
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
