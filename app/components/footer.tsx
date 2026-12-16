"use client";

import { useWhatsAppLink } from "@/app/hooks/useWhatsAppLink";
import { DUMMY_CONTACTS, generateWhatsAppUrl } from "@/app/lib/whatsapp";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Footer() {
  // Menggunakan custom pesan khusus untuk banner footer sesuai format asli Anda
  const customBannerMessage = `Halo {adminName} https://lesprivatsnbt.com/, saya ingin bertanya program belajar untuk:\n\nKelas : \nMapel : \nKurikulum : \nWilayah : `;

  const { url: bannerWhatsAppUrl } = useWhatsAppLink({
    customMessage: customBannerMessage,
  });
  // Handler untuk klik banner chat dengan rotasi lokal
  const handleBannerChatClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    // Ambil data kontak dan hitung rotasi langsung saat diklik
    const contacts = DUMMY_CONTACTS;
    const storedIndex = localStorage.getItem("cs_rotation_index");
    const currentIndex = storedIndex ? parseInt(storedIndex, 10) : 0;
    const activeIndex = isNaN(currentIndex)
      ? 0
      : currentIndex % contacts.length;

    const selectedAdmin = contacts[activeIndex];

    // Buat URL tujuan
    const targetUrl = generateWhatsAppUrl(
      selectedAdmin.phone,
      `Halo ${selectedAdmin.name} https://lesprivatsnbt.com/, saya ingin bertanya program belajar untuk:\n\nKelas : \nMapel : \nKurikulum : \nWilayah : `,
    );

    // Buka tab baru dengan aman
    window.open(targetUrl, "_blank", "noopener,noreferrer");

    // Simpan index berikutnya ke localStorage untuk klik selanjutnya
    const nextIndex = (activeIndex + 1) % contacts.length;
    localStorage.setItem("cs_rotation_index", nextIndex.toString());
  };
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 dark:bg-black text-white pt-16 pb-6 px-4 md:px-12 font-poppins border-t-4 border-[#f96900] transition-colors duration-300">
      <div className="mx-auto max-w-7xl">
        {/* GRID CONTAINER: Mengatur menjadi 4 Kolom di Desktop (lg) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* KOLOM 1: Our Office */}
          <div className="flex flex-col gap-4">
            <h3 className="text-[#f96900] text-lg font-bold uppercase tracking-wide">
              Our Office
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Bimbel Masuk FK, PTN, Kedinasan Akademik SD SMP SMA TKA Mahasiswa
              Olimpiade LPDP & CPNS
            </p>
            <ul className="text-sm text-gray-300 space-y-1">
              <li>- Guru Kerumah</li>
              <li>- Privat Online</li>
              <li>- Supercamp Masuk FK & PTN</li>
            </ul>

            <div className="space-y-4 mt-2">
              <div>
                <h4 className="text-white text-sm font-semibold uppercase">
                  Office
                </h4>
                <p className="text-xs text-gray-400 mt-1">
                  Jl. Akses UI No 165, Tugu, Kec. Cimanggis, Kota Depok, Jawa
                  Barat (Lingkungan Pendidikan UI)
                </p>
              </div>
              {/* 
              <div>
                <h4 className="text-white text-sm font-semibold uppercase">
                  Telepon Kantor
                </h4>
                <p className="text-xs text-gray-400 mt-1">021-2761-2993</p>
              </div> */}

              <div>
                <h4 className="text-white text-sm font-semibold uppercase">
                  Jam Kunjungan
                </h4>
                <p className="text-xs text-gray-400 mt-1">
                  Senin - Jumat: 09.00 – 16.00 WIB
                  <br />
                  Sabtu: 09.00 – 13.00 WIB
                </p>
              </div>

              <div>
                <h4 className="text-white text-sm font-semibold uppercase">
                  Hubungi Kami
                </h4>
                <ul className="space-y-1 mt-1">
                  {DUMMY_CONTACTS.map((admin, index) => (
                    <li key={index} className="text-xs">
                      <Link
                        prefetch={false}
                        href={generateWhatsAppUrl(
                          admin.phone,
                          `Halo ${admin.name} https://lesprivatsnbt.com/, saya ingin bertanya program belajar untuk:\n\nKelas : \nMapel : \nKurikulum : \nWilayah : `,
                        )}
                        target="_blank"
                        className="hover:text-[#f96900] transition-colors flex items-center gap-2">
                        <span className="font-semibold text-white italic">
                          {admin.name}:
                        </span>
                        <span className="text-gray-400 hover:text-white transition-colors">
                          {admin.phone}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* KOLOM 2: Company Profile */}
          <div className="flex flex-col gap-4">
            <h3 className="text-[#f96900] text-lg font-bold uppercase tracking-wide">
              Company Profile
            </h3>
            <div className="text-sm text-gray-300 space-y-4 leading-relaxed text-justify">
              <p>
                LPS Education (ONLINE & OFFLINE) adalah Bimbel Peningkatan
                Prestasi Akademik Sekolah dan Persiapan Masuk PTN Favorit (UI
                ITB UGM IPB Unpad & PTN terbaik lainnya) Kelas Regular dan
                KKI/IUP. Didirikan oleh Alumni Universitas Indonesia yang telah
                berpengalaman lebih dari 15 tahun.
              </p>
              <p>
                Program belajar didesain secara sistematis, terstruktur, terukur
                dan teruji. Pembelajaran Tematik berdasar Statistik Soal yang
                diujikan.
              </p>
              <p>
                Kami juga memiliki Program Unggulan seperti Les Privat Akademik
                SD, SMP, SMA, TKA, Privat Mahasiswa, TOEFL/IELTS, CPNS,
                Kedinasan, dan Les Privat Olimpiade.
              </p>
            </div>
          </div>

          {/* KOLOM 3: Navigation */}
          <div className="flex flex-col gap-4">
            <h3 className="text-[#f96900] text-lg font-bold uppercase tracking-wide">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>
                <Link
                  prefetch={false}
                  href="/"
                  className="hover:text-[#f96900] transition-colors block border-b border-gray-700 pb-1 w-fit">
                  Homepage
                </Link>
              </li>

              {/* Group: Company Profile */}
              <li className="space-y-2">
                <span className="font-semibold text-white block">
                  Company Profile
                </span>
                <ul className="pl-4 space-y-2 border-l border-gray-600">
                  <li>
                    <Link
                      prefetch={false}
                      href="/about-us"
                      className="hover:text-[#f96900] transition-colors">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      prefetch={false}
                      href="#"
                      className="hover:text-[#f96900] transition-colors">
                      Our Student&apos;s School
                    </Link>
                  </li>
                </ul>
              </li>

              {/* Group: Our Program */}
              <li className="space-y-2">
                <span className="font-semibold text-white block">
                  Our Program
                </span>
                <ul className="pl-4 space-y-2 border-l border-gray-600">
                  <li>
                    <Link
                      prefetch={false}
                      href="https://supercampmatrix.co.id/"
                      className="hover:text-[#f96900] transition-colors">
                      Bimbel Karantina Masuk PTN
                    </Link>
                  </li>
                  <li>
                    <Link
                      prefetch={false}
                      href="/bimbel-persiapan-masuk-ui-kki-terbaik"
                      className="hover:text-[#f96900] transition-colors">
                      Les Privat SIMAK UI dan KKI
                    </Link>
                  </li>
                  <li>
                    <Link
                      prefetch={false}
                      href="/les-privat-utbk-terbaik"
                      className="hover:text-[#f96900] transition-colors">
                      Les Privat UTBK & SNBT 2026
                    </Link>
                  </li>
                  <li>
                    <Link
                      prefetch={false}
                      href="/les-privat-sd-smp-sma-terbaik"
                      className="hover:text-[#f96900] transition-colors">
                      Les Privat SD SMP SMA
                    </Link>
                  </li>
                  <li>
                    <Link
                      prefetch={false}
                      href="/les-privat-osn-terbaik"
                      className="hover:text-[#f96900] transition-colors">
                      Les Privat OSN, ISO, IMO
                    </Link>
                  </li>
                  <li>
                    <Link
                      prefetch={false}
                      href="/les-privat-pascasarjana-terbaik"
                      className="hover:text-[#f96900] transition-colors">
                      Les Privat Pascasarjana
                    </Link>
                  </li>
                  <li>
                    <Link
                      prefetch={false}
                      href="/bimbel-persiapan-cpns-terbaik"
                      className="hover:text-[#f96900] transition-colors">
                      Les Privat CPNS dan Kedinasan
                    </Link>
                  </li>
                  <li>
                    <Link
                      prefetch={false}
                      href="/les-privat-mahasiswa-terbaik"
                      className="hover:text-[#f96900] transition-colors">
                      Les Privat Mahasiswa
                    </Link>
                  </li>
                </ul>
              </li>

              <li>
                <Link
                  prefetch={false}
                  href="https://lesprivatsbmptn.com/contact-us/"
                  className="hover:text-[#f96900] transition-colors block border-b border-gray-700 pb-1 w-fit">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  prefetch={false}
                  href="/testimoni-lps"
                  className="hover:text-[#f96900] transition-colors block border-b border-gray-700 pb-1 w-fit">
                  Testimoni
                </Link>
              </li>
            </ul>
          </div>

          {/* KOLOM 4: Chat Us Now */}
          <div className="flex flex-col gap-4">
            <h3 className="text-[#f96900] text-lg font-bold uppercase tracking-wide">
              Chat Us Now
            </h3>
            <div className="bg-white/5 dark:bg-slate-800/50 p-4 rounded-xl border border-gray-700 dark:border-gray-800 transition-colors">
              <p className="text-sm text-gray-300 mb-4">
                Siap untuk sukses masuk PTN Impian? Hubungi kami sekarang untuk
                konsultasi gratis!
              </p>

              {/* Banner Chat dengan sistem rotasi otomatis */}
              <a
                href={bannerWhatsAppUrl}
                onClick={handleBannerChatClick}
                className="block group cursor-pointer">
                <div className="relative w-full h-auto overflow-hidden rounded-lg border-2 border-transparent group-hover:border-[#f96900] transition-all">
                  <Image
                    src="/images/banner.webp"
                    alt="Chat LPS Education"
                    width={300}
                    height={150}
                    className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </a>

              <p className="text-xs text-gray-500 mt-3 text-center">
                Layanan 24 Jam Nonstop
              </p>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="border-t border-gray-700 pt-8 mt-8 text-center">
          <p className="text-sm text-gray-400">
            &copy; {currentYear}{" "}
            <span className="text-[#f96900] font-bold">LPS Education</span>. All
            Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
