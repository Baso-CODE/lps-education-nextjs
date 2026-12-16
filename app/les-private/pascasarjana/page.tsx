import AlumniLpsNew from "@/app/components/home/alumni";
import FiturDanLayanan from "@/app/components/home/fiturLayananLPS";
import GaleryBelajarSiswa from "@/app/components/home/galeryBelajarSiswa";
import GalleryAlumni from "@/app/components/home/galleryAlumni";
import KeunggulanLps from "@/app/components/home/keunggulanLps";
import ListSiswaLPS from "@/app/components/home/listSiswaLPS";
import MateriUTBK from "@/app/components/home/materiUTBK";
import ProfileTutor from "@/app/components/home/profileTutor";
import ProgramBelajarLps from "@/app/components/home/programBelajarLps";
import SuccessStory from "@/app/components/home/successStory";
import UnivPengajarLps from "@/app/components/home/univPengajar";
import VideoKarantina from "@/app/components/home/videoKarantina";
import VisiEndMisiLps from "@/app/components/home/visiEndMisiLps";
import FasilitasPascaSarjana from "@/app/components/pascasarjana/fasilitasPascasarjana";
import HeroPascasarjana from "@/app/components/pascasarjana/heroPascasarjana";
import KurikulumPascasarjana from "@/app/components/pascasarjana/kurikulumPascasarjana";

import PaketBelajarPascasarjana from "@/app/components/pascasarjana/paketBelajarPascasarjana";
import ProgramIntensifPascasarjana from "@/app/components/pascasarjana/programIntensifPascasarjana";
import { baseUrl } from "@/utils/config";
import { Metadata } from "next";
import Script from "next/script";

// --- METADATA (SEO NASIONAL - PASCASARJANA) ---
export const metadata: Metadata = {
  title:
    "Les Privat Pascasarjana (S2/S3) Terbaik & Bimbingan Tesis | LPS Education",
  description:
    "Pusat Les Privat Pascasarjana (S2/S3) Terpercaya. Bimbingan TPA Bappenas, TOEFL, Tesis, Disertasi, & Olah Data Statistik. Tutor Dosen & Praktisi berpengalaman.",
  keywords: [
    "LPS Education",
    "Les Privat Pascasarjana",
    "Bimbingan Tesis",
    "Bimbingan Disertasi",
    "Jasa Olah Data Statistik",
    "Les TPA Bappenas",
    "Persiapan SIMAK UI S2",
    "Konsultan Akademik S2 S3",
    "Les Privat Online Pascasarjana",
  ],
  alternates: {
    canonical: `${baseUrl}/les-private/pascasarjana`,
  },
  openGraph: {
    title: "Les Privat Pascasarjana (S2/S3) & Bimbingan Tesis - LPS Education",
    description:
      "Solusi akademik S2/S3 Profesional. Bimbingan Tesis, Disertasi, dan TPA dengan jadwal fleksibel untuk karyawan dan mahasiswa.",
    url: `${baseUrl}/les-private/pascasarjana`,
    siteName: "LPS Education",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: `${baseUrl}/images/program/program-LPS-UJIAN-MASUK-PASCASARJANA-S2-S3-mobile.webp`, // Gunakan image relevan
        width: 1200,
        height: 630,
        alt: "Program Les Privat Pascasarjana LPS Education",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Les Privat Pascasarjana (S2/S3) Terbaik",
    description:
      "Solusi akademik S2/S3 Profesional. Bimbingan Tesis, Disertasi, dan TPA.",
    images: [
      `${baseUrl}/images/program/program-LPS-UJIAN-MASUK-PASCASARJANA-S2-S3-mobile.webp`,
    ],
    site: "@LPS_Education",
  },
};

// --- MAIN PAGE COMPONENT ---
export default function PascaSarjanaPage() {
  const canonicalUrl = `${baseUrl}/les-private/pascasarjana`;

  // JSON-LD untuk SEO Rich Snippets (Schema.org) - Versi Nasional
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      // 1. Breadcrumb List (Home > Program Pascasarjana)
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
              name: "Program Pascasarjana",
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
          "Lembaga penyedia Les Privat & Bimbingan Akademik Pascasarjana (S2/S3) Terpercaya di Indonesia.",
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
        name: "Les Privat Pascasarjana (S2/S3) Terbaik & Bimbingan Tesis",
        inLanguage: "id-ID",
        description:
          "Program bimbingan akademik premium untuk mahasiswa Pascasarjana. Fokus pada TPA, TOEFL, Tesis, Disertasi, dan Olah Data Statistik.",
        isPartOf: { "@id": baseUrl },
        about: { "@id": `${baseUrl}#organization` },
        mainEntity: {
          "@type": "Service",
          name: "Jasa Les Privat Pascasarjana Nasional",
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Bimbingan Belajar Perguruan Tinggi & Riset",
          areaServed: "Indonesia",
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
        },
      },

      // 4. FAQ Page (Pertanyaan Umum Pascasarjana)
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "Apakah melayani bimbingan pembuatan Tesis/Disertasi?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ya, kami menyediakan layanan pendampingan Tesis dan Disertasi secara komprehensif, mulai dari konsultasi judul, proposal, olah data statistik, hingga persiapan sidang.",
            },
          },
          {
            "@type": "Question",
            name: "Siapa kualifikasi pengajar program Pascasarjana?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Tutor kami adalah Dosen, Praktisi, dan Alumni S2/S3 dari universitas ternama (UI, ITB, UGM) yang memiliki pengalaman akademis dan publikasi riset.",
            },
          },
          {
            "@type": "Question",
            name: "Apakah bisa les privat secara online?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Tentu. Kami melayani bimbingan secara Online Interaktif (Zoom/GMeet) yang fleksibel, sangat cocok untuk mahasiswa Pascasarjana yang sibuk bekerja atau berada di luar kota.",
            },
          },
          {
            "@type": "Question",
            name: "Apakah ada program persiapan masuk S2 (TPA/TOEFL)?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ya, kami memiliki program intensif persiapan ujian masuk Pascasarjana, mencakup TPA Bappenas, TPA UI/UGM, serta persiapan TOEFL/IELTS.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="lps-education-pascasarjana-main-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
        strategy="beforeInteractive"
      />

      <HeroPascasarjana csNumber="6285887562039" />
      <FasilitasPascaSarjana />
      <ProgramIntensifPascasarjana />
      <KurikulumPascasarjana />
      <PaketBelajarPascasarjana />

      <KeunggulanLps />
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
