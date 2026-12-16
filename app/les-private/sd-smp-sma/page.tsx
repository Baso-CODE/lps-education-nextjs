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
import FasilitasSDSMPSMA from "@/app/components/sd-smp-sma/fasilitasSDSMPSMA";
import HeroSDSmpSma from "@/app/components/sd-smp-sma/heroSDSMPSMA";
import PaketBelajarSDSMPSMA from "@/app/components/sd-smp-sma/paketBelajarSDSMPSMA";
import ProgramIntensifSDSMPSMA from "@/app/components/sd-smp-sma/programIntensif";
import ProgramPilihan from "@/app/components/sd-smp-sma/programPilihan";
import { baseUrl } from "@/utils/config";
import { Metadata } from "next";
import Script from "next/script";

// --- METADATA (SEO NASIONAL - SD SMP SMA) ---
export const metadata: Metadata = {
  title: "Les Privat SD SMP SMA Terbaik & Guru Datang ke Rumah - LPS Education",
  description:
    "Pusat Les Privat SD, SMP, SMA Terpercaya di Indonesia. Guru datang ke rumah & Online. Bimbingan semua mata pelajaran (Matematika, IPA, Bahasa) Kurikulum Nasional & Internasional.",
  keywords: [
    "LPS Education",
    "Les Privat SD",
    "Les Privat SMP",
    "Les Privat SMA",
    "Guru Les Privat ke Rumah",
    "Bimbel SD SMP SMA",
    "Les Matematika",
    "Les Bahasa Inggris",
    "Kurikulum Merdeka",
    "Kurikulum Cambridge",
    "Persiapan Ujian Sekolah",
  ],
  alternates: {
    canonical: `${baseUrl}/les-private/sd-smp-sma`,
  },
  openGraph: {
    title: "Les Privat SD SMP SMA Terbaik - Guru Profesional ke Rumah",
    description:
      "Solusi tingkatkan nilai rapor anak. Guru sabar & berpengalaman dari UI/PTN Terbaik. Jadwal fleksibel sesuai kebutuhan siswa.",
    url: `${baseUrl}/les-private/sd-smp-sma`,
    siteName: "LPS Education",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: `${baseUrl}/images/program/program-LPS-SD-mobile.webp`,
        width: 1200,
        height: 630,
        alt: "Program Les Privat SD SMP SMA LPS Education",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Les Privat SD SMP SMA Terbaik - Guru Datang ke Rumah",
    description:
      "Solusi tingkatkan nilai rapor anak. Guru sabar & berpengalaman dari UI/PTN Terbaik.",
    images: [`${baseUrl}/images/program/program-LPS-SD-mobile.webp`],
    site: "@LPS_Education",
  },
};

// --- MAIN PAGE COMPONENT ---
export default function SDSMPSMAPage() {
  const canonicalUrl = `${baseUrl}/les-private/sd-smp-sma`;

  // JSON-LD untuk SEO Rich Snippets (Schema.org) - Versi Nasional
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      // 1. Breadcrumb List (Home > Program Sekolah)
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
              name: "Program Sekolah (SD-SMA)",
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
          "Lembaga penyedia Les Privat SD, SMP, SMA Terbaik. Melayani area Jabodetabek (Guru ke Rumah) dan seluruh Indonesia (Online).",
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
        name: "Les Privat SD SMP SMA Terbaik & Guru Datang ke Rumah",
        inLanguage: "id-ID",
        description:
          "Program les privat intensif untuk siswa SD, SMP, SMA. Meningkatkan prestasi akademik dengan pendekatan personal dari guru berpengalaman.",
        isPartOf: { "@id": baseUrl },
        about: { "@id": `${baseUrl}#organization` },
        mainEntity: {
          "@type": "Service",
          name: "Jasa Les Privat SD SMP SMA Nasional",
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Bimbingan Belajar Sekolah",
          areaServed: "Indonesia",
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
        },
      },

      // 4. FAQ Page (Pertanyaan Umum Orang Tua)
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "Apakah LPS Education melayani kurikulum Internasional?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ya, kami memiliki tutor yang berpengalaman mengajar kurikulum Internasional seperti Cambridge (IGCSE, A-Level) dan IB (International Baccalaureate), serta Kurikulum Merdeka/Nasional.",
            },
          },
          {
            "@type": "Question",
            name: "Apakah bisa request guru perempuan/laki-laki?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Tentu bisa. Orang tua dapat mengajukan kriteria khusus untuk pengajar (gender, latar belakang pendidikan, gaya mengajar) agar anak merasa nyaman saat belajar.",
            },
          },
          {
            "@type": "Question",
            name: "Berapa lama durasi satu sesi belajar?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Durasi standar untuk satu sesi pertemuan adalah 90 menit hingga 120 menit, namun dapat disesuaikan dengan kebutuhan dan konsentrasi siswa.",
            },
          },
          {
            "@type": "Question",
            name: "Apakah melayani siswa di luar Jabodetabek?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ya, kami melayani seluruh Indonesia melalui sistem Les Privat Online Interaktif yang efektif, serta layanan Guru ke Rumah (Home Visit) untuk area Jabodetabek dan kota besar lainnya.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="lps-education-sdsma-main-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
        strategy="beforeInteractive"
      />

      <HeroSDSmpSma csNumber="6285887562039" />

      <FasilitasSDSMPSMA />
      <ProgramPilihan />
      <ProgramIntensifSDSMPSMA />
      <PaketBelajarSDSMPSMA />

      <KeunggulanLps />
      <VisiEndMisiLps />
      <ProgramBelajarLps />
      <FiturDanLayanan />
      <VideoKarantina />
      <ProfileTutor />
      <UnivPengajarLps />
      <AlumniLpsNew />
      <GaleryBelajarSiswa />
      {/* <TestimoniWaSlider /> */}

      <SuccessStory />

      <MateriUTBK />
      <GalleryAlumni />
      <ListSiswaLPS />
    </>
  );
}
