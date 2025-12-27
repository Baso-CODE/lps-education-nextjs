import AlumniLpsNew from "@/app/components/home/alumni";
import FiturDanLayanan from "@/app/components/home/fiturLayananLPS";
import GaleryBelajarSiswa from "@/app/components/home/galeryBelajarSiswa";
import GalleryAlumni from "@/app/components/home/galleryAlumni";
import ListSiswaLPS from "@/app/components/home/listSiswaLPS";
import MateriUTBK from "@/app/components/home/materiUTBK";
import ProfileTutor from "@/app/components/home/profileTutor";
import ProgramBelajarLps from "@/app/components/home/programBelajarLps";
import SuccessStory from "@/app/components/home/successStory";
import UnivPengajarLps from "@/app/components/home/univPengajar";
import VideoKarantina from "@/app/components/home/videoKarantina";
import VisiEndMisiLps from "@/app/components/home/visiEndMisiLps";
import HeroMahasiswa from "@/app/components/mahasiswa/heroMahasiswa";
import InfoProgramMahasiswa from "@/app/components/mahasiswa/infoProgramMahasiswa";
import LayananLPSMahasiswa from "@/app/components/mahasiswa/layananLPSMahasiswa";
import PaketBelajarMahasiswa from "@/app/components/mahasiswa/paketBelajarMahasiswa";
import { baseUrl } from "@/app/utils/config";
import { Metadata } from "next";
import Script from "next/script";

// --- METADATA (SEO NASIONAL - MAHASISWA) ---
export const metadata: Metadata = {
  title:
    "Les Privat Mahasiswa Terbaik & Bimbingan Skripsi - Solusi IPK & Tesis",
  description:
    "Pusat Les Privat Mahasiswa S1/S2 & Jasa Bimbingan Skripsi Terbaik di Indonesia. Solusi perbaikan IPK, mata kuliah sulit (Kalkulus, Akuntansi, Coding), dan olah data statistik.",
  keywords: [
    "LPS Education",
    "Les Privat Mahasiswa",
    "Bimbingan Skripsi",
    "Jasa Olah Data Statistik",
    "Les Privat Kalkulus",
    "Bimbel Mahasiswa",
    "Tutor ke Rumah",
    "Bimbingan Tesis",
    "Les Privat Akuntansi",
    "Les Privat Koding",
  ],
  alternates: {
    canonical: `${baseUrl}/les-private/mahasiswa`,
  },
  openGraph: {
    title: "Les Privat Mahasiswa & Bimbingan Skripsi - LPS Education",
    description:
      "Solusi akademik mahasiswa S1/S2. Bimbingan mata kuliah, Skripsi, Tesis, dan Olah Data. Tutor Dosen & Praktisi berpengalaman.",
    url: `${baseUrl}/les-private/mahasiswa`,
    siteName: "LPS Education",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: `${baseUrl}/images/program/program-LPS-MAHASISWA-mobile.png`, // Pastikan image relevan ada
        width: 1200,
        height: 630,
        alt: "Program Les Privat Mahasiswa LPS Education",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Les Privat Mahasiswa & Bimbingan Skripsi Terbaik",
    description:
      "Solusi akademik mahasiswa S1/S2. Bimbingan mata kuliah, Skripsi, Tesis, dan Olah Data.",
    images: [`${baseUrl}/images/program/program-LPS-MAHASISWA-mobile.png`],
    site: "@LPS_Education",
  },
};

// --- MAIN PAGE COMPONENT ---
export default function MahasiswaPage() {
  const canonicalUrl = `${baseUrl}/les-private/mahasiswa`;

  // JSON-LD untuk SEO Rich Snippets (Schema.org) - Versi Nasional
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      // 1. Breadcrumb List (Home > Program Mahasiswa)
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            item: {
              "@id": `${baseUrl}`,
              name: "Home",
            },
          },
          {
            "@type": "ListItem",
            position: 2,
            item: {
              "@id": canonicalUrl,
              name: "Program Mahasiswa",
            },
          },
        ],
      },

      // 2. EducationalOrganization / Service
      {
        "@type": "EducationalOrganization",
        "@id": `${canonicalUrl}#organization`,
        name: "LPS Education",
        description:
          "Lembaga penyedia Les Privat Mahasiswa & Bimbingan Skripsi Terpercaya. Melayani seluruh Indonesia (Online) dan Jabodetabek (Offline).",
        url: canonicalUrl,
        areaServed: "Indonesia", // Jangkauan Nasional
        sameAs: [
          "https://www.instagram.com/lps.privatsbmptn/",
          "https://www.tiktok.com/@lesprivatsbmptn.com?_r=1&_t=ZS-918OcGnyuIS",
        ],
        brand: {
          "@type": "Brand",
          name: "LPS Education",
          logo: `${baseUrl}/images/LOGO2.webp`,
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+62-858-8756-2039",
          contactType: "Customer Service",
          areaServed: "ID",
          availableLanguage: ["Indonesian"],
        },
      },

      // 3. WebPage & Service
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: "Les Privat Mahasiswa Terbaik & Bimbingan Skripsi",
        inLanguage: "id-ID",
        description:
          "Program pendampingan akademik mahasiswa S1/S2 untuk perbaikan IPK, mata kuliah sulit, dan penyelesaian tugas akhir (Skripsi/Tesis).",
        isPartOf: { "@id": baseUrl },
        about: { "@id": `${baseUrl}#organization` },
        mainEntity: {
          "@type": "Service",
          name: "Jasa Les Privat Mahasiswa Nasional",
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Bimbingan Belajar Universitas & Skripsi",
          areaServed: "Indonesia",
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
        },
      },

      // 4. FAQ Page (Pertanyaan Umum Mahasiswa)
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "Apakah LPS Education melayani bimbingan Skripsi & Tesis?",
            acceptedAnswer: {
              "@type": "Answer",
              text:
                "Ya, kami menyediakan layanan bimbingan Skripsi & Tesis lengkap, mulai dari penentuan judul, proposal, olah data statistik (SPSS/Eviews/Python), hingga revisi bab.",
            },
          },
          {
            "@type": "Question",
            name: "Mata kuliah apa saja yang bisa dibimbing?",
            acceptedAnswer: {
              "@type": "Answer",
              text:
                "Kami melayani hampir semua mata kuliah dari berbagai jurusan: Teknik (Kalkulus, Fisika), Ekonomi (Akuntansi, Manajemen), Kedokteran, hingga Ilmu Komputer (Coding/Programming).",
            },
          },
          {
            "@type": "Question",
            name: "Siapa pengajar untuk program mahasiswa?",
            acceptedAnswer: {
              "@type": "Answer",
              text:
                "Tutor kami adalah Dosen, Asisten Dosen, dan Praktisi lulusan S2/S3 dari universitas ternama (UI, ITB, UGM) yang kompeten di bidangnya.",
            },
          },
          {
            "@type": "Question",
            name: "Apakah bisa les privat online untuk mahasiswa luar kota?",
            acceptedAnswer: {
              "@type": "Answer",
              text:
                "Sangat bisa. Kami menyediakan layanan Les Privat Online Interaktif via Zoom/Google Meet yang efektif menjangkau mahasiswa di seluruh Indonesia dan luar negeri.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="lps-education-mahasiswa-main-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        strategy="beforeInteractive"
      />

      <HeroMahasiswa csNumber="6285887562039" />
      <InfoProgramMahasiswa />
      <LayananLPSMahasiswa />
      <PaketBelajarMahasiswa />

      <VisiEndMisiLps />
      <ProgramBelajarLps />
      <FiturDanLayanan />
      <VideoKarantina />
      <ProfileTutor />
      <UnivPengajarLps />
      <AlumniLpsNew />
      <GaleryBelajarSiswa />

      <SuccessStory />
      <MateriUTBK />
      <GalleryAlumni />
      <ListSiswaLPS />
    </>
  );
}
