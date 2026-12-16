import BenefitLolosCPNS from "@/app/components/cpns/benefitLolosCPNS";
import CpnsStages from "@/app/components/cpns/cpnsStage";
import FasilitasSiswaCPNS from "@/app/components/cpns/fasilitasSiswaCPNS";
import HeroCPNS from "@/app/components/cpns/heroCPNS";
import JadwalBelajarCPNS from "@/app/components/cpns/jadwalBelajarCPNS";
import MateriLPSCPNS from "@/app/components/cpns/materiCPNS";
import PaketBelajarCPNS from "@/app/components/cpns/paketBelajarCPNS";
import ProgramIntensifCPNS from "@/app/components/cpns/programIntensifCPNS";
import SuccessStoryCPNS from "@/app/components/cpns/successStory";
import { baseUrl } from "@/utils/config";
import { Metadata } from "next";
import Script from "next/script";

// --- METADATA (SEO NASIONAL - CPNS) ---
export const metadata: Metadata = {
  title:
    "Bimbel Les Privat CPNS, PPPK & Sekolah Kedinasan Terbaik | LPS Education",
  description:
    "Pusat Bimbel & Les Privat CPNS, PPPK, dan Sekolah Kedinasan (STAN, IPDN, STIS) Terbaik. Bimbingan SKD (TWK, TIU, TKP) & SKB dengan sistem CAT. Guru PNS Berpengalaman.",
  keywords: [
    "LPS Education",
    "Les Privat CPNS",
    "Bimbel CPNS",
    "Les Privat Sekolah Kedinasan",
    "Bimbel STAN",
    "Bimbel IPDN",
    "Persiapan Tes CPNS",
    "Latihan Soal SKD",
    "Tes Wawasan Kebangsaan",
    "Tes Intelegensi Umum",
    "Tes Karakteristik Pribadi",
    "Simulasi CAT CPNS",
  ],
  alternates: {
    canonical: `${baseUrl}/les-private/cpns`,
  },
  openGraph: {
    title:
      "Bimbel Les Privat CPNS & Sekolah Kedinasan Terbaik - Lulus SKD SKB CAT",
    description:
      "Solusi lulus tes CPNS & Kedinasan. Materi terupdate TWK, TIU, TKP. Tutor Praktisi ASN/PNS siap membimbing dari nol hingga lolos.",
    url: `${baseUrl}/les-private/cpns`,
    siteName: "LPS Education",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: `${baseUrl}/images/program/program-LPS-CPNS-mobile.webp`,
        width: 1200,
        height: 630,
        alt: "Program Les Privat CPNS LPS Education",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Les Privat CPNS & Sekolah Kedinasan Terbaik",
    description:
      "Solusi lulus tes CPNS & Kedinasan. Materi terupdate TWK, TIU, TKP. Tutor Praktisi ASN/PNS.",
    images: [`${baseUrl}/images/program/program-LPS-CPNS-mobile.webp`],
    site: "@LPS_Education",
  },
};

// --- MAIN PAGE COMPONENT ---
export default function CpnsPage() {
  const canonicalUrl = `${baseUrl}/les-private/cpns`;

  // JSON-LD untuk SEO Rich Snippets (Schema.org) - Versi Nasional
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      // 1. Breadcrumb List (Home > Program CPNS)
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
              name: "Program CPNS & Kedinasan",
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
          "Lembaga penyedia Les Privat & Bimbingan Belajar CPNS, PPPK, dan Sekolah Kedinasan Terpercaya di Indonesia.",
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
        name: "Les Privat CPNS & Sekolah Kedinasan Terbaik",
        inLanguage: "id-ID",
        description:
          "Program persiapan tes CPNS (SKD & SKB) dan masuk Sekolah Kedinasan dengan sistem CAT. Dilatih oleh mentor praktisi ASN berpengalaman.",
        isPartOf: { "@id": baseUrl },
        about: { "@id": `${baseUrl}#organization` },
        mainEntity: {
          "@type": "Service",
          name: "Jasa Les Privat CPNS Nasional",
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Kursus Persiapan Tes CPNS & ASN",
          areaServed: "Indonesia",
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
        },
      },

      // 4. FAQ Page (Pertanyaan Umum CPNS)
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "Apa perbedaan materi CPNS dan Sekolah Kedinasan?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Materi dasar seleksinya sama, yaitu Seleksi Kompetensi Dasar (SKD) yang terdiri dari TWK, TIU, dan TKP. Namun, Sekolah Kedinasan biasanya memiliki tahapan tes lanjutan (TPA, Kesehatan, Fisik) yang berbeda dengan SKB CPNS.",
            },
          },
          {
            "@type": "Question",
            name: "Apakah disediakan latihan soal dengan sistem CAT?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ya, kami menyediakan platform Tryout Online berbasis CAT (Computer Assisted Test) yang mensimulasikan kondisi ujian sebenarnya, lengkap dengan perankingan nasional.",
            },
          },
          {
            "@type": "Question",
            name: "Siapa pengajar program CPNS ini?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Pengajar kami adalah praktisi ASN/PNS yang telah lolos seleksi dengan nilai tinggi, serta alumni Sekolah Kedinasan yang memahami strategi pengerjaan soal cepat dan tepat.",
            },
          },
          {
            "@type": "Question",
            name: "Apakah melayani siswa di luar Jabodetabek?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Tentu. Kami melayani seluruh Indonesia melalui sistem Les Privat Online Interaktif. Untuk area Jabodetabek dan kota besar tertentu, tersedia layanan Guru Datang ke Rumah.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="lps-education-cpns-main-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
        strategy="beforeInteractive"
      />

      <HeroCPNS csNumber="6285694563970" city="Indonesia" />
      <ProgramIntensifCPNS city="Indonesia" />
      <MateriLPSCPNS city="Indonesia" />
      <BenefitLolosCPNS />
      <CpnsStages />
      <PaketBelajarCPNS city="Indonesia" />
      <FasilitasSiswaCPNS city="Indonesia" />
      <JadwalBelajarCPNS city="Indonesia" />
      <SuccessStoryCPNS />
    </>
  );
}
