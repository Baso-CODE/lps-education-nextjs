import BenefitLolosCPNS from "@/app/components/cpns/benefitLolosCPNS";
import CpnsStages from "@/app/components/cpns/cpnsStage";
import FasilitasSiswaCPNS from "@/app/components/cpns/fasilitasSiswaCPNS";
import HeroCPNS from "@/app/components/cpns/heroCPNS";
import JadwalBelajarCPNS from "@/app/components/cpns/jadwalBelajarCPNS";
import MateriLPSCPNS from "@/app/components/cpns/materiCPNS";
import PaketBelajarCPNS from "@/app/components/cpns/paketBelajarCPNS";
import ProgramIntensifCPNS from "@/app/components/cpns/programIntensifCPNS";
import SuccessStoryCPNS from "@/app/components/cpns/successStory";
import FomoTicker from "@/app/components/fomoTicker";
import { baseUrl } from "@/utils/config";
import { formatSlugToTitle } from "@/utils/formatSlugName";
import { Metadata } from "next";
import Script from "next/script";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ kotaKabSlug: string }>;
}): Promise<Metadata> {
  const { kotaKabSlug } = await params;

  const nameKotaKab = formatSlugToTitle(kotaKabSlug);

  const canonicalUrl = `${baseUrl}/les-private/cpns/${kotaKabSlug}`;

  const title = `Les Privat CPNS di ${nameKotaKab} & Sekolah Kedinasan Terbaik - SKD SKB CAT | LPS Education`;

  const description = `Pusat Les Privat CPNS & Sekolah Kedinasan di ${nameKotaKab}. Bimbingan intensif SKD (TWK, TIU, TKP) & SKB dengan sistem CAT. Guru PNS/ASN berpengalaman datang ke rumah & Online. Lulus CASN, STAN, IPDN, STIS.`;

  const programs = [
    "CPNS",
    "Sekolah Kedinasan",
    "PPPK",
    "CASN",
    "STAN",
    "IPDN",
    "STIS",
    "Polstat",
    "SKD",
    "SKB",
  ];

  const dynamicKeywords = programs.flatMap((prog) => [
    `Les Privat ${prog} ${nameKotaKab}`,
    `Bimbel ${prog} ${nameKotaKab}`,
  ]);

  const keywords = [
    `LPS Education ${nameKotaKab}`,
    `Guru Privat CPNS ${nameKotaKab}`,
    `Bimbingan Belajar CPNS ${nameKotaKab}`,
    `Les Tes Wawasan Kebangsaan ${nameKotaKab}`,
    `Les Tes Intelegensi Umum ${nameKotaKab}`,
    ...dynamicKeywords,
    `Persiapan Tes ASN ${nameKotaKab}`,
    `Tryout CAT CPNS ${nameKotaKab}`,
  ];

  const ogTitle = `Bimbel & Les Privat CPNS ${nameKotaKab} - Lulus SKD & SKB CAT`;
  const ogDescription = `Solusi lulus tes CPNS & Kedinasan di ${nameKotaKab}. Materi terupdate TWK, TIU, TKP. Tutor Praktisi ASN/PNS siap membimbing dari nol hingga lolos.`;
  const ogImage = `${baseUrl}/images/program/program-LPS-CPNS-mobile.webp`;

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
          alt: `Program Les Privat CPNS LPS Education ${nameKotaKab}`,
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

export default async function CpnsPageKota(props: {
  params: Promise<{ kotaKabSlug: string }>;
}) {
  const { kotaKabSlug } = await props.params;
  const formattedKotaKab = formatSlugToTitle(kotaKabSlug);

  const cityPropValue = formattedKotaKab.toLowerCase().includes("kota anda")
    ? undefined
    : formattedKotaKab;

  const displayCity = cityPropValue || "Kota Anda";

  const canonicalUrl = `${baseUrl}/les-private/cpns/${kotaKabSlug}`;

  const title = `Les Privat CPNS ${displayCity} & Kedinasan Terbaik: SKD, SKB & Simulasi CAT | LPS Education`;
  const desc = `Program intensif persiapan CPNS, PPPK, dan Sekolah Kedinasan (STAN, IPDN, STIS) di ${displayCity}. Materi lengkap TWK, TIU, TKP dengan pengajar praktisi ASN.`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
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
              "@id": `${baseUrl}/les-private/cpns`,
              name: "Program CPNS & Kedinasan",
            },
          },
          {
            "@type": "ListItem",
            position: 3,
            item: {
              "@id": canonicalUrl,
              name: `Les Privat CPNS ${displayCity}`,
            },
          },
        ],
      },

      {
        "@type": "EducationalOrganization",
        "@id": `${canonicalUrl}#organization`,
        name: "LPS Education",
        description: desc,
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

      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        inLanguage: "id-ID",
        description: desc,
        isPartOf: { "@id": baseUrl },
        about: { "@id": `${baseUrl}#organization` },
        mainEntity: {
          "@type": "Service",
          name: `Jasa Les Privat CPNS & Kedinasan di ${displayCity}`,
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Kursus Persiapan Tes CPNS & ASN",
          areaServed: displayCity,
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
        },
      },

      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: `Apa saja materi yang diajarkan di Les Privat CPNS ${displayCity}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "Materi fokus pada Seleksi Kompetensi Dasar (SKD) yang meliputi Tes Wawasan Kebangsaan (TWK), Tes Intelegensi Umum (TIU), dan Tes Karakteristik Pribadi (TKP). Serta persiapan Seleksi Kompetensi Bidang (SKB) sesuai formasi.",
            },
          },
          {
            "@type": "Question",
            name: `Apakah tersedia simulasi CAT (Computer Assisted Test)?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Ya, siswa LPS Education di ${displayCity} akan mendapatkan akses Tryout Online berbasis CAT yang dirancang mirip dengan sistem ujian BKN sesungguhnya untuk melatih manajemen waktu dan mental.`,
            },
          },
          {
            "@type": "Question",
            name: "Apakah program ini cocok untuk persiapan Sekolah Kedinasan?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Sangat cocok. Materi SKD CPNS adalah materi yang sama yang diujikan untuk masuk Sekolah Kedinasan seperti PKN STAN, IPDN, STIS, STIN, dan Poltekim/Poltekip.",
            },
          },
          {
            "@type": "Question",
            name: "Siapa pengajar program CPNS ini?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Pengajar kami adalah praktisi Akademik, ASN/PNS yang telah lolos seleksi, serta alumni Sekolah Kedinasan yang memahami pola soal dan strategi pengerjaan cepat.",
            },
          },
          {
            "@type": "Question",
            name: `Bagaimana sistem belajarnya di ${displayCity}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Kami menyediakan sistem Les Privat Guru Datang ke Rumah di ${displayCity} (Offline) dan juga Les Privat Online Interaktif via Zoom/Gmeet. Jadwal fleksibel sesuai kesepakatan siswa.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="lps-education-cpns-kota-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
        strategy="beforeInteractive"
      />

      <HeroCPNS city={displayCity} csNumber="6285694563970" />
      <ProgramIntensifCPNS city={displayCity} />
      <MateriLPSCPNS city={displayCity} />
      <BenefitLolosCPNS />
      <CpnsStages />
      <PaketBelajarCPNS city={displayCity} />
      <FasilitasSiswaCPNS city={displayCity} />
      <JadwalBelajarCPNS city={displayCity} />
      <SuccessStoryCPNS city={displayCity} />
      <FomoTicker namaWilayah={displayCity} namaProgram="CPNS & Kedinasan" />
    </>
  );
}
