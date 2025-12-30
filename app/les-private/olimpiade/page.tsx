import AlumniLpsNew from "@/app/components/home/alumni";
import FiturDanLayanan from "@/app/components/home/fiturLayananLPS";
import GaleryBelajarSiswa from "@/app/components/home/galeryBelajarSiswa";
import GalleryAlumni from "@/app/components/home/galleryAlumni";
import KeunggulanLps from "@/app/components/home/keunggulanLps";
import ListSiswaLPS from "@/app/components/home/listSiswaLPS";
import ProfileTutor from "@/app/components/home/profileTutor";
import ProgramBelajarLps from "@/app/components/home/programBelajarLps";
import SuccessStory from "@/app/components/home/successStory";
import UnivPengajarLps from "@/app/components/home/univPengajar";
import VideoKarantina from "@/app/components/home/videoKarantina";
import VisiEndMisiLps from "@/app/components/home/visiEndMisiLps";
import FasilitasOSN from "@/app/components/olimpiade/fasilitasOlimpiade";
import HeroOSN from "@/app/components/olimpiade/heroOlimpiade";
import CurriculumOSN from "@/app/components/olimpiade/kurikulumMateriOlimpiade";
import ProgramIntensifOSN from "@/app/components/olimpiade/programIntensifOlimpiade";
import { baseUrl } from "@/app/utils/config";
import { Metadata } from "next";
import Script from "next/script";

// --- METADATA (SEO NASIONAL - OLIMPIADE) ---
export const metadata: Metadata = {
  title: "Les Privat Olimpiade OSN (KSN), IMO, JISMO Terbaik & Mentor Medalis",
  description:
    "Pusat Les Privat & Bimbingan Olimpiade Sains Nasional (OSN/KSN) & Internasional (IMO, JISMO, ISMO). Dilatih Mentor Medalis untuk SD, SMP, SMA seluruh Indonesia.",
  keywords: [
    "LPS Education",
    "Les Privat Olimpiade",
    "Bimbingan OSN",
    "Pelatih Olimpiade Sains",
    "Tutor IMO",
    "Persiapan JISMO",
    "Persiapan ISMO",
    "Olimpiade Matematika",
    "Olimpiade Fisika",
    "Olimpiade Biologi",
    "Mentor Medalis OSN",
    "Bimbel Kompetisi Sains",
  ],
  alternates: {
    canonical: `${baseUrl}/les-private/olimpiade`,
  },
  openGraph: {
    title: "Les Privat Olimpiade OSN, IMO, JISMO Terbaik - Mentor Medalis",
    description:
      "Raih medali emas kompetisi sains nasional & internasional. Kurikulum khusus olimpiade dengan mentor berpengalaman.",
    url: `${baseUrl}/les-private/olimpiade`,
    siteName: "LPS Education",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: `${baseUrl}/images/program/program-LPS-OLIMPIADE-mobile.png`, // Pastikan image relevan
        width: 1200,
        height: 630,
        alt: "Program Les Privat Olimpiade LPS Education",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Les Privat Olimpiade OSN, IMO, JISMO Terbaik",
    description:
      "Raih medali emas kompetisi sains nasional & internasional. Kurikulum khusus olimpiade.",
    images: [`${baseUrl}/images/program/program-LPS-OLIMPIADE-mobile.png`],
    site: "@LPS_Education",
  },
};

// --- MAIN PAGE COMPONENT ---
export default function OlimpiadePage() {
  const canonicalUrl = `${baseUrl}/les-private/olimpiade`;

  // JSON-LD untuk SEO Rich Snippets (Schema.org) - Versi Nasional
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      // 1. Breadcrumb List (Home > Program Olimpiade)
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
              name: "Program Olimpiade (OSN)",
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
          "Lembaga penyedia Les Privat & Bimbingan Olimpiade Sains (OSN, IMO, JISMO) Terbaik di Indonesia.",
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
        name: "Les Privat Olimpiade OSN, IMO, JISMO Terbaik & Mentor Medalis",
        inLanguage: "id-ID",
        description:
          "Program persiapan kompetisi sains tingkat nasional dan internasional. Dilatih oleh mentor medalis untuk mencetak juara.",
        isPartOf: { "@id": baseUrl },
        about: { "@id": `${baseUrl}#organization` },
        mainEntity: {
          "@type": "Service",
          name: "Jasa Les Privat Olimpiade Nasional",
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Pelatihan Olimpiade Sains",
          areaServed: "Indonesia",
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
        },
      },

      // 4. FAQ Page (Pertanyaan Umum Olimpiade)
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "Kompetisi apa saja yang dibimbing oleh LPS Education?",
            acceptedAnswer: {
              "@type": "Answer",
              text:
                "Kami membimbing persiapan untuk OSN (Nasional), serta kompetisi internasional seperti IMO, ISMO, JISMO, SASMO, AMO, dan kompetisi sains bergengsi lainnya.",
            },
          },
          {
            "@type": "Question",
            name: "Siapa yang menjadi mentor/pengajar?",
            acceptedAnswer: {
              "@type": "Answer",
              text:
                "Siswa akan dibimbing langsung oleh Mentor yang merupakan Alumni Medalis OSN/Internasional serta Mahasiswa/Alumni berprestasi dari UI, ITB, dan UGM.",
            },
          },
          {
            "@type": "Question",
            name: "Apakah melayani siswa di luar Jabodetabek?",
            acceptedAnswer: {
              "@type": "Answer",
              text:
                "Ya, kami melayani seluruh Indonesia melalui sistem Les Privat Online Interaktif yang efektif, serta layanan Guru ke Rumah (Home Visit) untuk area Jabodetabek.",
            },
          },
          {
            "@type": "Question",
            name: "Apakah ada tes awal untuk siswa?",
            acceptedAnswer: {
              "@type": "Answer",
              text:
                "Ya, kami melakukan asesmen awal (mapping) untuk mengetahui potensi dan level kemampuan siswa agar materi yang diberikan tepat sasaran.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="lps-education-olimpiade-main-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        strategy="beforeInteractive"
      />

      <HeroOSN csNumber="6285887562039" />
      <ProgramIntensifOSN />
      <CurriculumOSN />
      <FasilitasOSN />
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
      <GalleryAlumni />
      <ListSiswaLPS />
    </>
  );
}
