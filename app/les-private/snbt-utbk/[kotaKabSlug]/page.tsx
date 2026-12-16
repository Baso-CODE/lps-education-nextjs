import FomoTicker from "@/app/components/fomoTicker";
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
import { formatSlugToTitle } from "@/utils/formatSlugName";
import { Metadata } from "next";
import Script from "next/script";

// --- GENERATE METADATA (SEO UTBK) ---
export async function generateMetadata({
  params,
}: {
  params: Promise<{ kotaKabSlug: string }>;
}): Promise<Metadata> {
  const { kotaKabSlug } = await params;

  const nameKotaKab = formatSlugToTitle(kotaKabSlug);

  // Sesuaikan slug URL ke jalur UTBK
  const canonicalUrl = `${baseUrl}/les-private/snbt-utbk/${kotaKabSlug}`;

  const title = `Les Privat UTBK SNBT di ${nameKotaKab} Terbaik - Lolos UI ITB UGM | LPS Education`;

  const description = `Pusat Les Privat UTBK SNBT & Masuk PTN di ${nameKotaKab}. Bimbingan intensif TPS, Literasi, Penalaran Matematika. Guru dari UI, ITB, UGM datang ke rumah & Online.`;

  const programs = [
    "UTBK SNBT",
    "SNBP",
    "Simak UI",
    "UTUL UGM",
    "Ujian Mandiri",
    "Kedokteran",
    "IUP",
    "TPS",
    "Literasi",
    "Penalaran Matematika",
  ];

  const dynamicKeywords = programs.flatMap((prog) => [
    `Les Privat ${prog} ${nameKotaKab}`,
    `Bimbel ${prog} ${nameKotaKab}`,
  ]);

  const keywords = [
    `LPS Education ${nameKotaKab}`,
    `Guru Privat UTBK ${nameKotaKab}`,
    `Bimbingan Belajar SNBT ${nameKotaKab}`,
    `Les Privat Masuk PTN ${nameKotaKab}`,
    `Privat Masuk Kedokteran ${nameKotaKab}`,
    ...dynamicKeywords,
    `Tryout UTBK SNBT ${nameKotaKab}`,
    `Guru Les Datang ke Rumah ${nameKotaKab}`,
  ];

  const ogTitle = `Bimbel & Les Privat UTBK SNBT ${nameKotaKab} - Lolos PTN Favorit`;
  const ogDescription = `Solusi lulus UTBK SNBT 2025 di ${nameKotaKab}. Materi terupdate TPS & Literasi. Tutor Alumni UI/ITB/UGM siap membimbing dari nol hingga lolos.`;
  const ogImage = `${baseUrl}/images/program/program-LPS-UTBK-SNBT-mobile.webp`;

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
          alt: `Program Les Privat UTBK LPS Education ${nameKotaKab}`,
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

export default async function UtbkPageKota(props: {
  params: Promise<{ kotaKabSlug: string }>;
}) {
  const { kotaKabSlug } = await props.params;
  const formattedKotaKab = formatSlugToTitle(kotaKabSlug);

  const cityPropValue = formattedKotaKab.toLowerCase().includes("kota anda")
    ? undefined
    : formattedKotaKab;

  const displayCity = cityPropValue || "Kota Anda";

  const canonicalUrl = `${baseUrl}/les-private/snbt-utbk/${kotaKabSlug}`;

  const title = `Les Privat UTBK ${displayCity} & Masuk PTN Terbaik: TPS, Literasi & Penalaran | LPS Education`;
  const desc = `Program intensif persiapan UTBK SNBT, Simak UI, dan Ujian Mandiri di ${displayCity}. Materi lengkap dengan pengajar berpengalaman dari UI, ITB, dan UGM.`;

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
              "@id": `${baseUrl}/les-private/snbt-utbk`,
              name: "Program UTBK & SNBT",
            },
          },
          {
            "@type": "ListItem",
            position: 3,
            item: {
              "@id": canonicalUrl,
              name: `Les Privat UTBK ${displayCity}`,
            },
          },
        ],
      },

      // 2. EducationalOrganization / LocalBusiness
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
          telephone: "+62-821-3409-3567",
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
        name: title,
        inLanguage: "id-ID",
        description: desc,
        isPartOf: { "@id": baseUrl },
        about: { "@id": `${baseUrl}#organization` },
        mainEntity: {
          "@type": "Service",
          name: `Jasa Les Privat UTBK SNBT di ${displayCity}`,
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Bimbingan Belajar Masuk PTN",
          areaServed: displayCity,
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
        },
      },

      // 4. FAQ Page (Relevan dengan UTBK)
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: `Apa saja materi yang diajarkan di Les Privat UTBK ${displayCity}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "Materi fokus pada 7 Subtes UTBK SNBT terbaru: Penalaran Umum, Pengetahuan Kuantitatif, PPU, PBM, Literasi Bahasa Indonesia, Literasi Bahasa Inggris, dan Penalaran Matematika.",
            },
          },
          {
            "@type": "Question",
            name: `Siapa pengajar program UTBK di LPS Education?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "Tim pengajar kami adalah Alumni dan Mahasiswa Berprestasi dari PTN Terbaik (UI, ITB, UGM, ITS, Unpad) yang berpengalaman mengajar materi UTBK.",
            },
          },
          {
            "@type": "Question",
            name: "Apakah program ini mencakup persiapan Ujian Mandiri (Simak UI/UTUL)?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ya, selain fokus SNBT, kami juga memberikan materi pendalaman untuk Ujian Mandiri PTN Favorit seperti Simak UI, UTUL UGM, dan SMUP Unpad.",
            },
          },
          {
            "@type": "Question",
            name: `Bagaimana metode belajarnya?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Kami menyediakan layanan Guru Datang ke Rumah (Offline) di wilayah ${displayCity} dan sekitarnya, serta layanan Privat Online Interaktif 1-on-1. Jadwal fleksibel sesuai kebutuhan siswa.`,
            },
          },
          {
            "@type": "Question",
            name: `Apakah ada Tryout UTBK?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Tentu. Siswa akan mendapatkan fasilitas Tryout UTBK Berkala berbasis komputer (mirip sistem asli) untuk mengukur progress dan kesiapan ujian.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="lps-education-utbk-kota-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
        strategy="beforeInteractive"
      />
      <HeroUTBK city={displayCity} csNumber="6285774023474" />
      <TigaJalurMasukPTN city={displayCity} />
      <MataPelajaranLPS city={displayCity} />
      <PerbedaanSNBPdanSNBT />
      <VideoKarantina />
      <ProfileTutor city={displayCity} />
      <UnivPengajarLps />
      <AlumniLpsNew city={displayCity} />
      <GaleryBelajarSiswa />
      {/* <TestimoniWaSlider /> */}
      <SuccessStory cityProp={displayCity} />
      <MateriUTBK />
      <GalleryAlumni cityProp={displayCity} />
      <ListSiswaLPS />
      <FomoTicker namaWilayah={displayCity} namaProgram="UTBK SNBT" />
    </>
  );
}
