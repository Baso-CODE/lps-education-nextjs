import FomoTicker from "@/app/components/fomoTicker";
import AlumniLpsNew from "@/app/components/home/alumni";
import FiturDanLayanan from "@/app/components/home/fiturLayananLPS";
import GaleryBelajarSiswa from "@/app/components/home/galeryBelajarSiswa";
import GalleryAlumni from "@/app/components/home/galleryAlumni";
import KeunggulanLps from "@/app/components/home/keunggulanLps";
import ListSiswaLPS from "@/app/components/home/listSiswaLPS";
import MateriUTBK from "@/app/components/home/materiUTBK";
import ProfileLpsCity from "@/app/components/home/profileLPSCity";
import ProfileTutor from "@/app/components/home/profileTutor";
import ProgramBelajarLps from "@/app/components/home/programBelajarLps";
import SolusiSuksesMasukPTN from "@/app/components/home/solusiSuksesMasukPTN";
import SuccessStory from "@/app/components/home/successStory";
import UnivPengajarLps from "@/app/components/home/univPengajar";
import VideoKarantina from "@/app/components/home/videoKarantina";
import VisiEndMisiLps from "@/app/components/home/visiEndMisiLps";
import { baseUrl } from "@/utils/config";
import { formatSlugToTitle } from "@/utils/formatSlugName";
import { Metadata } from "next";
import Script from "next/script";

export async function generateMetadata({
  params,
}: {
  params: Promise<{
    kotaKabSlug: string;
    kecamatanSlug: string;
    kelurahanSlug: string;
  }>;
}): Promise<Metadata> {
  const { kotaKabSlug, kecamatanSlug, kelurahanSlug } = await params;

  const nameKota = formatSlugToTitle(kotaKabSlug);
  const nameKecamatan = formatSlugToTitle(kecamatanSlug);
  const nameKelurahan = formatSlugToTitle(kelurahanSlug);

  const locationFull = `${nameKelurahan}, ${nameKecamatan}, ${nameKota}`;

  const canonicalUrl = `${baseUrl}/bimbel-les-private/${kotaKabSlug}/${kecamatanSlug}/${kelurahanSlug}`;

  const title = `Les Privat ${nameKelurahan} (${nameKecamatan}) Terbaik: UTBK, CPNS, OSN & Simak UI`;

  const description = `Pusat Les Privat di ${nameKelurahan}, ${nameKecamatan}. Guru datang ke rumah & Online. Bimbingan intensif SD, SMP, SMA, Mahasiswa, UTBK SNBT, SIMAK UI, CPNS, OSN, TKA, Pascasarjana & Komputer.`;

  const programs = [
    "UTBK SNBT",
    "CPNS",
    "OSN",
    "TKA",
    "SD SMP SMA",
    "SIMAK UI",
    "Mahasiswa",
    "Pascasarjana",
    "Komputer",
    "Kedinasan",
  ];

  const dynamicKeywords = programs.flatMap((prog) => [
    `Les Privat ${prog} ${nameKelurahan}`,
    `Bimbel ${prog} ${nameKelurahan}`,
    `Les Privat ${prog} ${nameKecamatan}`,
  ]);

  const keywords = [
    `LPS Education ${nameKelurahan}`,
    `Guru Les Privat ${nameKelurahan}`,
    `Guru ke Rumah ${nameKelurahan}`,
    `Jasa Tutors ${nameKelurahan}`,
    ...dynamicKeywords,
    `Bimbel Masuk PTN ${nameKelurahan}`,
    `Privat Masuk Kedokteran ${nameKelurahan}`,
  ];

  const ogTitle = `Les Privat ${nameKelurahan} (${nameKecamatan}) Terlengkap - UTBK, CPNS & OSN`;
  const ogDescription = `Solusi lulus ujian akademik & kompetitif di ${nameKelurahan}, ${nameKecamatan}. Guru privat profesional ke rumah untuk SD-SMA, Mahasiswa, persiapan CPNS, BUMN, dan Pascasarjana.`;
  const ogImage = `${baseUrl}/images/banner.webp`;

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
          alt: `Promo Les Privat LPS Education ${locationFull}`,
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

// --- 2. PAGE COMPONENT ---
export default async function BimbelLesPrivatePageKelurahan(props: {
  params: Promise<{
    kotaKabSlug: string;
    kecamatanSlug: string;
    kelurahanSlug: string;
  }>;
}) {
  const { kotaKabSlug, kecamatanSlug, kelurahanSlug } = await props.params;

  const formattedKotaKab = formatSlugToTitle(kotaKabSlug);
  const formattedKecamatan = formatSlugToTitle(kecamatanSlug);
  const formattedKelurahan = formatSlugToTitle(kelurahanSlug);

  // Display Text: "Kelurahan X, Kecamatan Y, Kota Z"
  const displayLocation = `${formattedKelurahan}, ${formattedKecamatan}, ${formattedKotaKab}`;

  // Props untuk komponen
  const cityPropValue = displayLocation;

  const canonicalUrl = `${baseUrl}/bimbel-les-private/${kotaKabSlug}/${kecamatanSlug}/${kelurahanSlug}`;

  const desc = `Pusat Les Privat di ${formattedKelurahan} (${formattedKecamatan}, ${formattedKotaKab}) untuk SD, SMP, SMA, Mahasiswa & Umum. Bimbingan intensif UTBK SNBT, SIMAK UI, CPNS, OSN, TKA, Pascasarjana & Komputer. Guru Datang ke Rumah & Online.`;
  const title = `Les Privat ${formattedKelurahan} (${formattedKecamatan}) Terbaik: UTBK SNBT, CPNS & OSN`;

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
              "@id": `${baseUrl}/bimbel-les-private`,
              name: "Bimbel & Les Privat",
            },
          },
          {
            "@type": "ListItem",
            position: 3,
            item: {
              "@id": `${baseUrl}/bimbel-les-private/${kotaKabSlug}`,
              name: `Les Privat ${formattedKotaKab}`,
            },
          },
          {
            "@type": "ListItem",
            position: 4,
            item: {
              "@id": `${baseUrl}/bimbel-les-private/${kotaKabSlug}/${kecamatanSlug}`,
              name: `Kecamatan ${formattedKecamatan}`,
            },
          },
          {
            "@type": "ListItem",
            position: 5,
            item: {
              "@id": canonicalUrl,
              name: `Kelurahan ${formattedKelurahan}`,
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

        areaServed: {
          "@type": "AdministrativeArea",
          name: formattedKelurahan,
          containedIn: formattedKecamatan,
        },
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
        name: title,
        inLanguage: "id-ID",
        description: desc,
        isPartOf: { "@id": baseUrl },
        about: { "@id": `${baseUrl}#organization` },
        mainEntity: {
          "@type": "Service",
          name: `Jasa Guru Les Privat di ${formattedKelurahan}`,
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Les Privat & Bimbingan Belajar",
          areaServed: formattedKelurahan,
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
            description: `Paket Les Privat Lengkap di ${formattedKelurahan} (${formattedKecamatan})`,
          },
        },
      },

      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: `Apakah guru les privat bisa datang ke rumah di daerah ${formattedKelurahan}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Ya, LPS Education melayani Les Privat Offline (Guru datang ke rumah) untuk area ${formattedKelurahan}, ${formattedKecamatan} dan sekitarnya. Kami juga menyediakan opsi belajar Online.`,
            },
          },
          {
            "@type": "Question",
            name: `Program apa saja yang tersedia di Bimbel LPS ${formattedKelurahan}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "Layanan kami mencakup semua jenjang (SD, SMP, SMA, Mahasiswa) dan program persiapan khusus: UTBK SNBT, SIMAK UI, CPNS, Sekolah Kedinasan, Olimpiade (OSN), TKA Pascasarjana, dan Kursus Komputer.",
            },
          },
          {
            "@type": "Question",
            name: `Apakah ada program khusus untuk persiapan tes CPNS di ${formattedKelurahan}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Tentu. Kami memiliki program intensif Les Privat CPNS dan Kedinasan bagi warga ${formattedKelurahan} yang ingin fokus mendalami materi SKD (TWK, TIU, TKP) dengan pengajar berpengalaman.`,
            },
          },
          {
            "@type": "Question",
            name: "Bagaimana kualifikasi tutor yang mengajar di area ini?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Tutor kami adalah Alumni dan Mahasiswa berprestasi dari PTN Favorit (UI, ITB, UGM, dll) yang telah lolos seleksi ketat standar LPS Education.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="lps-education-kelurahan-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <ProfileLpsCity cityProp={displayLocation} />
      <SolusiSuksesMasukPTN />
      <KeunggulanLps city={displayLocation} />
      <VisiEndMisiLps />
      <ProgramBelajarLps city={displayLocation} />
      <FiturDanLayanan />
      <VideoKarantina />
      <ProfileTutor city={cityPropValue} />
      <UnivPengajarLps />
      <AlumniLpsNew city={cityPropValue} />
      <GaleryBelajarSiswa />
      <SuccessStory cityProp={cityPropValue} />
      <MateriUTBK />
      <GalleryAlumni cityProp={cityPropValue} />
      <ListSiswaLPS />
      <FomoTicker namaWilayah={displayLocation} />
    </>
  );
}
