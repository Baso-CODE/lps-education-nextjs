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
import FasilitasSimakUI from "@/app/components/simakui/fasilitasSimakUI";
import HeroSIMAKUI from "@/app/components/simakui/heroSimakUI";
import KurikulumSimakUI from "@/app/components/simakui/kurikulumSimakUI";
import PaketBelajarSimakUI from "@/app/components/simakui/paketBelajarSimakUI";
import TesDanFaktaSIMAKUI from "@/app/components/simakui/testDanFaktaSimakUI";
import { baseUrl } from "@/utils/config";
import { Metadata } from "next";
import Script from "next/script";

// --- METADATA (SEO NASIONAL - SIMAK UI) ---
export const metadata: Metadata = {
  title:
    "Les Privat SIMAK UI Terbaik & Bimbel Masuk UI (KKI, S1, S2, Spesialis)",
  description:
    "Pusat Les Privat & Bimbel SIMAK UI Terbaik di Indonesia. Program intensif S1 Reguler, Paralel, KKI, Pascasarjana & Spesialis. Dibimbing langsung Alumni UI Berprestasi.",
  keywords: [
    "LPS Education",
    "Les Privat SIMAK UI",
    "Bimbel SIMAK UI Terbaik",
    "Les Privat KKI UI",
    "Bimbingan Belajar Masuk UI",
    "Les Privat SIMAK UI Pascasarjana",
    "Bimbel Spesialis Kedokteran UI",
    "Soal SIMAK UI",
    "Guru Les Privat ke Rumah",
    "Privat Online SIMAK UI",
  ],
  alternates: {
    canonical: `${baseUrl}/les-private/simak-ui`,
  },
  openGraph: {
    title: "Les Privat SIMAK UI Terbaik & Bimbel Masuk UI - LPS Education",
    description:
      "Solusi lulus SIMAK UI 2025. Program S1, KKI, S2 & Spesialis. Tutor Anak UI asli siap membimbing Anda dari rumah maupun online.",
    url: `${baseUrl}/les-private/simak-ui`,
    siteName: "LPS Education",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: `${baseUrl}/images/program/program-LPS-SIMAK-UI-KKI-mobile.webp`,
        width: 1200,
        height: 630,
        alt: "Program Les Privat SIMAK UI LPS Education",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Les Privat SIMAK UI Terbaik - Lolos Jaket Kuning",
    description:
      "Solusi lulus SIMAK UI 2025. Program S1, KKI, S2 & Spesialis. Tutor Anak UI asli siap membimbing Anda.",
    images: [`${baseUrl}/images/program/program-LPS-SIMAK-UI-KKI-mobile.webp`],
    site: "@LPS_Education",
  },
};

// --- MAIN PAGE COMPONENT ---
export default function SimakUIPage() {
  const canonicalUrl = `${baseUrl}/les-private/simak-ui`;

  // JSON-LD untuk SEO Rich Snippets (Schema.org) - Versi Nasional
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      // 1. Breadcrumb List (Home > Program SIMAK UI)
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
              name: "Program SIMAK UI",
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
          "Lembaga penyedia Les Privat & Bimbel SIMAK UI Terbaik di Indonesia. Melayani S1, KKI, S2, S3, dan Spesialis dengan pengajar Alumni UI.",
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
        name: "Les Privat SIMAK UI Terbaik & Bimbel KKI Pascasarjana",
        inLanguage: "id-ID",
        description:
          "Program intensif SIMAK UI S1, KKI, dan Pascasarjana. Materi lengkap, drilling soal, dan strategi lolos UI.",
        isPartOf: { "@id": baseUrl },
        about: { "@id": `${baseUrl}#organization` },
        mainEntity: {
          "@type": "Service",
          name: "Jasa Les Privat SIMAK UI Nasional",
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Bimbingan Belajar Masuk Universitas Indonesia",
          areaServed: "Indonesia",
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
        },
      },

      // 4. FAQ Page (Pertanyaan Umum SIMAK UI)
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "Apakah LPS Education melayani persiapan SIMAK UI KKI (Kelas Internasional)?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ya, kami memiliki program khusus untuk SIMAK UI KKI dengan materi SJT, Mathematics for Natural/Social Science, dan persiapan TOEFL/IELTS.",
            },
          },
          {
            "@type": "Question",
            name: "Apakah ada program untuk SIMAK UI Pascasarjana & Spesialis?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Tentu. Kami menyediakan bimbingan untuk TPA (Tes Potensi Akademik) dan Bahasa Inggris yang menjadi materi utama seleksi Pascasarjana (S2/S3) dan Spesialis/Profesi.",
            },
          },
          {
            "@type": "Question",
            name: "Siapa pengajar program SIMAK UI ini?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Pengajar kami adalah Alumni dan Mahasiswa Berprestasi Universitas Indonesia (UI) yang telah terseleksi ketat dan berpengalaman mengajar materi SIMAK.",
            },
          },
          {
            "@type": "Question",
            name: "Apakah melayani siswa di luar Jabodetabek?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ya, kami melayani seluruh Indonesia melalui sistem Les Privat Online Interaktif 1-on-1 yang efektif, serta layanan Guru ke Rumah untuk area Jabodetabek.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="lps-education-simakui-main-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
        strategy="beforeInteractive"
      />

      <HeroSIMAKUI csNumber="6281311778441" />

      <TesDanFaktaSIMAKUI />
      <KurikulumSimakUI />
      <FasilitasSimakUI />
      <PaketBelajarSimakUI />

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
