import AlumniLpsNew from "@/app/components/home/alumni";
import GaleryBelajarSiswa from "@/app/components/home/galeryBelajarSiswa";
import GalleryAlumni from "@/app/components/home/galleryAlumni";
import ListSiswaLPS from "@/app/components/home/listSiswaLPS";
import MateriUTBK from "@/app/components/home/materiUTBK";
import ProfileTutor from "@/app/components/home/profileTutor";
import SuccessStory from "@/app/components/home/successStory";
import UnivPengajarLps from "@/app/components/home/univPengajar";
import VideoKarantina from "@/app/components/home/videoKarantina";
import HeroUTBK from "@/app/components/utbk-snbt/heroUTBK";
import MataPelajaranLPS from "@/app/components/utbk-snbt/mataPelajaranLPS";
import PerbedaanSNBPdanSNBT from "@/app/components/utbk-snbt/perbedaanSNBPUTBK";
import TigaJalurMasukPTN from "@/app/components/utbk-snbt/tigaJalurMasukPTN";
import { baseUrl } from "@/utils/config";
import { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Les Privat UTBK SNBT Terbaik & Bimbel Masuk PTN - LPS Education",
  description:
    "Pusat Les Privat UTBK SNBT & Masuk PTN Terbaik. Bimbingan intensif TPS, Literasi, Penalaran Matematika. Guru Alumni UI, ITB, UGM siap datang ke rumah & Online seluruh Indonesia.",
  keywords: [
    "LPS Education",
    "Les Privat UTBK",
    "Bimbel SNBT Terbaik",
    "Les Privat Masuk PTN",
    "Privat Masuk Kedokteran",
    "Guru Les Privat ke Rumah",
    "Bimbel Simak UI",
    "Les Privat UTUL UGM",
    "Tryout UTBK SNBT",
  ],
  alternates: {
    canonical: `${baseUrl}/les-private/snbt-utbk`,
  },
  openGraph: {
    title: "Bimbel & Les Privat UTBK SNBT Terbaik - Lolos PTN Favorit",
    description:
      "Solusi lulus UTBK SNBT 2025. Materi terupdate TPS & Literasi. Tutor Alumni UI/ITB/UGM siap membimbing dari nol hingga lolos.",
    url: `${baseUrl}/les-private/snbt-utbk`,
    siteName: "LPS Education",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: `${baseUrl}/images/program/program-LPS-UTBK-SNBT-mobile.webp`,
        width: 1200,
        height: 630,
        alt: "Program Les Privat UTBK LPS Education",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bimbel & Les Privat UTBK SNBT Terbaik - Lolos PTN Favorit",
    description:
      "Solusi lulus UTBK SNBT 2025. Materi terupdate TPS & Literasi. Tutor Alumni UI/ITB/UGM siap membimbing dari nol hingga lolos.",
    images: [`${baseUrl}/images/program/program-LPS-UTBK-SNBT-mobile.webp`],
    site: "@LPS_Education",
  },
};

// --- MAIN PAGE COMPONENT ---
export default function SNBTUTBKPage() {
  const canonicalUrl = `${baseUrl}/les-private/snbt-utbk`;

  // JSON-LD untuk SEO Rich Snippets (Schema.org) - Versi Nasional
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      // 1. Breadcrumb List (Home > UTBK)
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
              name: "Program UTBK & SNBT",
            },
          },
        ],
      },

      // 2. EducationalOrganization
      {
        "@type": "EducationalOrganization",
        "@id": `${canonicalUrl}#organization`,
        name: "LPS Education",
        description:
          "Pusat Les Privat UTBK SNBT & Masuk PTN Terbaik. Guru Alumni UI, ITB, UGM siap datang ke rumah & Online seluruh Indonesia.",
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
          telephone: "+62-821-3409-3567",
          contactType: "Customer Service",
          areaServed: "ID",
          availableLanguage: ["Indonesian"],
        },
      },

      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: "Les Privat UTBK SNBT Terbaik & Bimbel Masuk PTN",
        inLanguage: "id-ID",
        description:
          "Program intensif persiapan UTBK SNBT, Simak UI, dan Ujian Mandiri. Materi lengkap dengan pengajar berpengalaman dari UI, ITB, dan UGM.",
        isPartOf: { "@id": baseUrl },
        about: { "@id": `${baseUrl}#organization` },
        mainEntity: {
          "@type": "Service",
          name: "Jasa Les Privat UTBK SNBT Nasional",
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Bimbingan Belajar Masuk PTN",
          areaServed: "Indonesia",
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
        },
      },

      // 4. FAQ Page (Pertanyaan Umum)
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "Apakah LPS Education melayani Les Privat UTBK ke seluruh Indonesia?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ya, kami melayani Les Privat Guru Datang ke Rumah (Offline) untuk area Jabodetabek dan kota-kota besar lainnya, serta layanan Les Privat Online Interaktif yang menjangkau seluruh wilayah Indonesia.",
            },
          },
          {
            "@type": "Question",
            name: "Apa saja materi yang diajarkan?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Materi mencakup 7 Subtes UTBK SNBT terbaru (Penalaran Umum, Kuantitatif, PPU, PBM, Literasi Indo/Inggris, Penalaran Matematika) serta materi Ujian Mandiri (Simak UI/UTUL UGM).",
            },
          },
          {
            "@type": "Question",
            name: "Siapa profil pengajarnya?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Pengajar kami adalah Alumni dan Mahasiswa Berprestasi dari Universitas Top (UI, ITB, UGM, ITS, Unpad) yang telah melalui seleksi ketat.",
            },
          },
          {
            "@type": "Question",
            name: "Apakah ada jaminan kelulusan?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Kami memberikan garansi kualitas pengajar (bisa ganti jika tidak cocok) dan program intensif yang terbukti meningkatkan peluang kelulusan siswa secara signifikan.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="lps-education-utbk-main-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
        strategy="beforeInteractive"
      />

      <HeroUTBK csNumber="6285774023474" />
      <TigaJalurMasukPTN />
      <MataPelajaranLPS />
      <PerbedaanSNBPdanSNBT />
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
