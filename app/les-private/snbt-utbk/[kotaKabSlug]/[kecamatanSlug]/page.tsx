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

// --- GENERATE METADATA (SEO UTBK KECAMATAN) ---

export async function generateMetadata({
  params,
}: {
  params: Promise<{ kotaKabSlug: string; kecamatanSlug: string }>;
}): Promise<Metadata> {
  const { kotaKabSlug, kecamatanSlug } = await params;
  const nameKotaKab = formatSlugToTitle(kotaKabSlug);
  const nameKecamatan = formatSlugToTitle(kecamatanSlug);

  // Gabungan nama untuk SEO Title yang kuat

  const fullName = `${nameKecamatan}, ${nameKotaKab}`;
  const canonicalUrl = `${baseUrl}/les-private/snbt-utbk/${kotaKabSlug}/${kecamatanSlug}`;
  const title = `Les Privat UTBK SNBT di ${nameKecamatan}, ${nameKotaKab} - Lolos UI ITB UGM | LPS Education`;
  const description = `Pusat Les Privat UTBK SNBT & Masuk PTN di ${nameKecamatan}, ${nameKotaKab}. Guru privat datang ke rumah. Bimbingan intensif TPS, Literasi, Penalaran Matematika.`;

  const programs = [
    "UTBK SNBT",
    "SNBP",
    "Simak UI",
    "UTUL UGM",
    "Kedokteran",
    "TPS",
    "Literasi",
  ];

  const dynamicKeywords = programs.flatMap((prog) => [
    `Les Privat ${prog} ${nameKecamatan}`,
    `Bimbel ${prog} ${nameKecamatan}`,
    `Les Privat ${prog} ${nameKotaKab}`,
  ]);

  const keywords = [
    `LPS Education ${nameKecamatan}`,
    `Guru Privat UTBK ${nameKecamatan}`,
    `Les Privat UTBK ${nameKecamatan} ${nameKotaKab}`,
    `Bimbel Masuk PTN di ${nameKecamatan}`,
    ...dynamicKeywords,
    `Guru Les Datang ke Rumah ${nameKecamatan}`,
  ];

  const ogTitle = `Bimbel UTBK SNBT ${nameKecamatan}, ${nameKotaKab} - Lolos PTN Favorit`;
  const ogDescription = `Solusi lulus UTBK SNBT 2025 di ${nameKecamatan}, ${nameKotaKab}. Tutor Alumni UI/ITB/UGM siap membimbing dari nol hingga lolos.`;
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
          alt: `Les Privat UTBK LPS Education ${fullName}`,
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

export default async function SNBTUTBKPageKecamatan(props: {
  params: Promise<{ kotaKabSlug: string; kecamatanSlug: string }>;
}) {
  const { kotaKabSlug, kecamatanSlug } = await props.params;
  const formattedKotaKab = formatSlugToTitle(kotaKabSlug);
  const formattedKecamatan = formatSlugToTitle(kecamatanSlug);

  const displayLocation = `${formattedKecamatan}, ${formattedKotaKab}`;
  const canonicalUrl = `${baseUrl}/les-private/snbt-utbk/${kotaKabSlug}/${kecamatanSlug}`;
  const parentUrl = `${baseUrl}/les-private/snbt-utbk/${kotaKabSlug}`;
  const titlePage = `Les Privat UTBK ${formattedKecamatan} (${formattedKotaKab}) Terbaik`;
  const descPage = `Program intensif persiapan UTBK SNBT, Simak UI, dan Ujian Mandiri di wilayah ${displayLocation}. Materi lengkap dengan pengajar berpengalaman dari UI, ITB, dan UGM.`;

  // JSON-LD untuk SEO Rich Snippets (Schema.org)

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      // 1. Breadcrumb List (4 Level: Home > UTBK > Kota > Kecamatan)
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
              "@id": parentUrl, // Link ke halaman Kota Induk
              name: `Les Privat UTBK ${formattedKotaKab}`,
            },
          },

          {
            "@type": "ListItem",
            position: 4,
            item: {
              "@id": canonicalUrl,
              name: `Kec. ${formattedKecamatan}`,
            },
          },
        ],
      },

      // 2. EducationalOrganization / LocalBusiness

      {
        "@type": "EducationalOrganization",
        "@id": `${canonicalUrl}#organization`,
        name: "LPS Education",
        description: descPage,
        url: canonicalUrl,
        areaServed: [formattedKecamatan, formattedKotaKab], // Array area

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
        name: titlePage,
        inLanguage: "id-ID",
        description: descPage,
        isPartOf: { "@id": baseUrl },
        about: { "@id": `${baseUrl}#organization` },
        mainEntity: {
          "@type": "Service",
          name: `Jasa Les Privat UTBK SNBT di ${displayLocation}`,
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Bimbingan Belajar Masuk PTN",
          areaServed: displayLocation,
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
        },
      },

      // 4. FAQ Page (Localized)

      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: `Apakah guru les privat bisa datang ke rumah di ${formattedKecamatan}?`,
            acceptedAnswer: {
              "@type": "Answer",

              text: `Ya, kami menyediakan layanan Guru Les Privat Datang ke Rumah (Offline) untuk seluruh area ${formattedKecamatan}, ${formattedKotaKab} dan sekitarnya.`,
            },
          },

          {
            "@type": "Question",
            name: `Apa saja materi UTBK yang diajarkan?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "Materi fokus pada 7 Subtes UTBK SNBT terbaru, termasuk Penalaran Umum, Literasi Bahasa Indonesia & Inggris, serta Penalaran Matematika.",
            },
          },

          {
            "@type": "Question",
            name: `Siapa pengajar di ${formattedKecamatan}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "Tutor kami adalah Alumni dan Mahasiswa Berprestasi dari UI, ITB, UGM, dan PTN Favorit lainnya yang berdomisili atau siap mengajar di area Anda.",
            },
          },

          {
            "@type": "Question",
            name: `Bagaimana jika saya ingin fokus masuk Kedokteran?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Kami memiliki program khusus Kedokteran dengan materi pendalaman sains dan strategi khusus untuk menembus passing grade tinggi Fakultas Kedokteran.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="lps-education-utbk-kecamatan-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
        strategy="beforeInteractive"
      />
      <HeroUTBK city={displayLocation} csNumber="6285774023474" />
      <TigaJalurMasukPTN city={displayLocation} />
      <MataPelajaranLPS city={displayLocation} />
      <PerbedaanSNBPdanSNBT />
      <VideoKarantina />
      <ProfileTutor city={displayLocation} />
      <UnivPengajarLps />
      <AlumniLpsNew city={displayLocation} />
      <GaleryBelajarSiswa />
      {/* <TestimoniWaSlider /> */}

      <SuccessStory cityProp={displayLocation} />
      <MateriUTBK />
      <GalleryAlumni cityProp={displayLocation} />
      <ListSiswaLPS />
      <FomoTicker namaWilayah={displayLocation} namaProgram="UTBK SNBT" />
    </>
  );
}
