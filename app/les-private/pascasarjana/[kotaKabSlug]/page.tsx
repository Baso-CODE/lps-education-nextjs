import FomoTicker from "@/app/components/fomoTicker";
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
import { formatSlugToTitle } from "@/utils/formatSlugName";
import { Metadata } from "next";
import Script from "next/script";

// --- GENERATE METADATA (PASCASARJANA - KOTA) ---
export async function generateMetadata({
  params,
}: {
  params: Promise<{ kotaKabSlug: string }>;
}): Promise<Metadata> {
  const { kotaKabSlug } = await params;

  const nameKotaKab = formatSlugToTitle(kotaKabSlug);

  const canonicalUrl = `${baseUrl}/les-private/pascasarjana/${kotaKabSlug}`;

  const title = `Les Privat Pascasarjana di ${nameKotaKab} - Bimbingan Tesis, Disertasi & TPA | LPS Education`;

  const description = `Pusat Les Privat S2 & S3 di ${nameKotaKab}. Bimbingan TPA Bappenas, TOEFL, Tesis, Disertasi, & Olah Data Statistik. Tutor Dosen & Praktisi berpengalaman.`;

  // Keywords khusus Pascasarjana
  const programs = [
    "Pascasarjana",
    "S2",
    "S3",
    "Magister",
    "Doktor",
    "TPA Bappenas",
    "TOEFL",
    "IELTS",
    "Tesis",
    "Disertasi",
    "Olah Data Statistik",
    "SIMAK UI S2",
  ];

  const dynamicKeywords = programs.flatMap((prog) => [
    `Les Privat ${prog} ${nameKotaKab}`,
    `Bimbingan ${prog} ${nameKotaKab}`,
  ]);

  const keywords = [
    `LPS Education ${nameKotaKab}`,
    `Jasa Bimbingan Tesis ${nameKotaKab}`,
    `Konsultan Akademik S2 S3 ${nameKotaKab}`,
    `Les Privat TPA Bappenas ${nameKotaKab}`,
    `Bimbingan Masuk S2 UI UGM ${nameKotaKab}`,
    ...dynamicKeywords,
    `Jasa Olah Data SPSS ${nameKotaKab}`,
  ];

  const ogTitle = `Les Privat Pascasarjana ${nameKotaKab} - Sukses Tesis & Disertasi`;
  const ogDescription = `Solusi akademik profesional di ${nameKotaKab}. Siap bantu TPA, TOEFL, hingga publikasi Jurnal Internasional. Jadwal fleksibel untuk karyawan.`;

  const ogImage = `${baseUrl}/images/program/program-LPS-UJIAN-MASUK-PASCASARJANA-S2-S3-mobile.webp`;

  return {
    title,
    description,
    keywords,
    metadataBase: new URL(baseUrl),
    alternates: { canonical: canonicalUrl },
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonicalUrl,
      siteName: "LPS Education",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `Program Les Privat Pascasarjana LPS Education ${nameKotaKab}`,
        },
      ],
      locale: "id_ID",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [ogImage],
      site: "@LPS_Education",
    },
  };
}

// --- MAIN PAGE COMPONENT ---
export default async function PascasarjanaPageKota(props: {
  params: Promise<{ kotaKabSlug: string }>;
}) {
  const { kotaKabSlug } = await props.params;
  const formattedKotaKab = formatSlugToTitle(kotaKabSlug);

  const cityPropValue = formattedKotaKab.toLowerCase().includes("kota anda")
    ? undefined
    : formattedKotaKab;

  const displayCity = cityPropValue || "Kota Anda";

  const canonicalUrl = `${baseUrl}/les-private/pascasarjana/${kotaKabSlug}`;

  // Content Text Variables
  const titlePage = `Les Privat Pascasarjana ${displayCity} - Mitra Akademik S2 & S3`;
  const descPage = `Layanan bimbingan akademik premium untuk mahasiswa Pascasarjana dan profesional di ${displayCity}. Fokus pada persiapan TPA, TOEFL, serta pendampingan Tesis dan Disertasi.`;

  // JSON-LD untuk SEO Rich Snippets (Schema.org)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      // 1. Breadcrumb List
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
              "@id": `${baseUrl}/les-private/pascasarjana`,
              name: "Program Pascasarjana",
            },
          },
          {
            "@type": "ListItem",
            position: 3,
            item: {
              "@id": canonicalUrl,
              name: `Les Privat ${displayCity}`,
            },
          },
        ],
      },

      // 2. EducationalOrganization / Service
      {
        "@type": "EducationalOrganization",
        "@id": `${canonicalUrl}#organization`,
        name: "LPS Education",
        description: descPage,
        url: canonicalUrl,
        areaServed: displayCity,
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

      // 3. WebPage
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: titlePage,
        inLanguage: "id-ID",
        description: descPage,
        isPartOf: { "@id": baseUrl },
        about: { "@id": `${baseUrl}#organization` },
        mainEntity: {
          "@type": "Service",
          name: `Jasa Les Privat Pascasarjana di ${displayCity}`,
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Bimbingan Belajar Perguruan Tinggi & Riset",
          areaServed: displayCity,
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
        },
      },

      // 4. FAQ Page (Relevan untuk Mahasiswa S2/S3)
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: `Apakah LPS Education melayani bimbingan Tesis/Disertasi di ${displayCity}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Ya, kami menyediakan layanan pendampingan Tesis dan Disertasi secara komprehensif, mulai dari pencarian judul, penulisan proposal, hingga olah data statistik dan revisi.`,
            },
          },
          {
            "@type": "Question",
            name: `Apakah tersedia persiapan untuk SIMAK UI S2 atau UM UGM?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "Tentu. Kami memiliki program intensif persiapan ujian masuk Pascasarjana (TPA Bappenas & Bahasa Inggris) dengan materi yang terupdate sesuai standar universitas target.",
            },
          },
          {
            "@type": "Question",
            name: "Siapa kualifikasi pengajarnya?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Tutor kami adalah Dosen, Praktisi, dan Alumni S2/S3 dari universitas ternama (UI, ITB, UGM) yang memiliki pengalaman akademis dan riset yang mumpuni.",
            },
          },
          {
            "@type": "Question",
            name: `Saya bekerja, apakah jadwalnya bisa fleksibel?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Sangat bisa. Kami memahami kesibukan mahasiswa Pascasarjana. Jadwal belajar dapat disesuaikan (Weekend atau After Office Hour) dan bisa dilakukan secara Online maupun Offline di ${displayCity}.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="lps-education-pascasarjana-kota-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
        strategy="beforeInteractive"
      />

      <HeroPascasarjana csNumber="6285887562039" city={displayCity} />
      <FasilitasPascaSarjana city={displayCity} />
      <ProgramIntensifPascasarjana city={displayCity} />
      <KurikulumPascasarjana city={displayCity} />
      <PaketBelajarPascasarjana city={displayCity} />

      <KeunggulanLps />
      <VisiEndMisiLps />
      <ProgramBelajarLps />
      <FiturDanLayanan />
      <VideoKarantina />
      <ProfileTutor city={displayCity} />
      <UnivPengajarLps />
      <AlumniLpsNew city={displayCity} />
      <GaleryBelajarSiswa />
      <SuccessStory cityProp={displayCity} />
      <MateriUTBK />
      <GalleryAlumni cityProp={displayCity} />
      <ListSiswaLPS />
      <FomoTicker namaWilayah={displayCity} namaProgram="Pascasarjana" />
    </>
  );
}
