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
import HeroTKA from "@/app/components/tka/heroTKA";
import KurikulumTKA from "@/app/components/tka/kurikulumTKA";
import ProgramTKA from "@/app/components/tka/programTKA";
import StudentChallengeTKA from "@/app/components/tka/tantanganSiswaTKA";
import { baseUrl } from "@/utils/config";
import { Metadata } from "next";
import Script from "next/script";

// --- METADATA (SEO NASIONAL - TKA) ---
export const metadata: Metadata = {
  title:
    "Les Privat TKA (Tes Kemampuan Akademik) Terbaik & Guru Datang ke Rumah",
  description:
    "Pusat Les Privat Tes Kemampuan Akademik (TKA) Terbaik di Indonesia. Bimbingan intensif Matematika, Sains, Sosial, & Bahasa untuk Ujian Sekolah, Seleksi Mandiri PTN, & Peningkatan Prestasi.",
  keywords: [
    "LPS Education",
    "Les Privat TKA",
    "Tes Kemampuan Akademik",
    "Bimbel TKA",
    "Les Privat Matematika SMA",
    "Les Privat Fisika",
    "Les Privat Kimia",
    "Les Privat Ekonomi",
    "Guru Les Datang ke Rumah",
    "Persiapan Ujian Mandiri",
    "Les Privat Online TKA",
  ],
  alternates: {
    canonical: `${baseUrl}/les-private/tes-kemampuan-akademik-tka`,
  },
  openGraph: {
    title: "Les Privat TKA (Tes Kemampuan Akademik) Terbaik - LPS Education",
    description:
      "Solusi sukses hadapi Tes Kemampuan Akademik (TKA). Materi lengkap (Saintek/Soshum/Bahasa). Tutor berpengalaman siap datang ke rumah atau Online.",
    url: `${baseUrl}/les-private/tes-kemampuan-akademik-tka`,
    siteName: "LPS Education",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: `${baseUrl}/images/program/program-LPS-TKA-mobile.webp`, // Gunakan image relevan
        width: 1200,
        height: 630,
        alt: "Program Les Privat TKA LPS Education",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Les Privat TKA (Tes Kemampuan Akademik) Terbaik",
    description:
      "Solusi sukses hadapi Tes Kemampuan Akademik (TKA). Materi lengkap (Saintek/Soshum/Bahasa).",
    images: [`${baseUrl}/images/program/program-LPS-TKA-mobile.webp`],
    site: "@LPS_Education",
  },
};

// --- MAIN PAGE COMPONENT ---
export default function TKAPage() {
  const canonicalUrl = `${baseUrl}/les-private/tes-kemampuan-akademik-tka`;

  // JSON-LD untuk SEO Rich Snippets (Schema.org) - Versi Nasional
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      // 1. Breadcrumb List (Home > Program TKA)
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
              name: "Program TKA",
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
          "Lembaga penyedia Les Privat Tes Kemampuan Akademik (TKA) Terpercaya. Melayani seluruh Indonesia (Online) dan Jabodetabek (Offline).",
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
        name: "Les Privat TKA (Tes Kemampuan Akademik) Terbaik",
        inLanguage: "id-ID",
        description:
          "Program bimbingan intensif materi akademik (Matematika, IPA, IPS, Bahasa) untuk persiapan ujian sekolah, seleksi mandiri PTN, dan peningkatan prestasi.",
        isPartOf: { "@id": baseUrl },
        about: { "@id": `${baseUrl}#organization` },
        mainEntity: {
          "@type": "Service",
          name: "Jasa Les Privat TKA Nasional",
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Bimbingan Tes Kemampuan Akademik",
          areaServed: "Indonesia",
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
        },
      },

      // 4. FAQ Page (Pertanyaan Umum TKA)
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "Apa perbedaan Program TKA dengan UTBK SNBT?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Program UTBK SNBT fokus pada Tes Potensi Skolastik (TPS) & Literasi. Program TKA fokus pada pendalaman materi mata pelajaran spesifik (Matematika, Fisika, Ekonomi, dll) yang sering diujikan di Ujian Mandiri PTN (Simak UI, UTUL) atau Ujian Sekolah.",
            },
          },
          {
            "@type": "Question",
            name: "Apakah bisa request belajar materi spesifik?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Sangat bisa. Anda bebas memilih mata pelajaran yang ingin diperdalam (misal: hanya ingin les Fisika dan Kimia) sesuai kebutuhan akademik siswa.",
            },
          },
          {
            "@type": "Question",
            name: "Siapa pengajar program TKA?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Tutor kami adalah lulusan dan mahasiswa berprestasi dari universitas ternama (UI, ITB, UGM) yang menguasai materi akademik secara mendalam.",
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
        id="lps-education-tka-main-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
        strategy="beforeInteractive"
      />
      <HeroTKA />
      <StudentChallengeTKA />
      <KurikulumTKA />
      <ProgramTKA />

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
