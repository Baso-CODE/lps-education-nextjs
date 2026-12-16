import FomoTicker from "@/app/components/fomoTicker";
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
import { baseUrl } from "@/utils/config";
import { formatSlugToTitle } from "@/utils/formatSlugName";
import { Metadata } from "next";
import Script from "next/script";

// --- GENERATE METADATA (OLIMPIADE OSN) ---
export async function generateMetadata({
  params,
}: {
  params: Promise<{ kotaKabSlug: string }>;
}): Promise<Metadata> {
  const { kotaKabSlug } = await params;

  const nameKotaKab = formatSlugToTitle(kotaKabSlug);

  // Sesuaikan URL canonical ke path olimpiade
  const canonicalUrl = `${baseUrl}/les-private/olimpiade/${kotaKabSlug}`;

  // Title: Fokus Prestasi, Kompetisi (OSN/IMO), dan Lokasi
  const title = `Les Privat Olimpiade OSN (KSN), IMO, ISMO di ${nameKotaKab} Terbaik | LPS Education`;

  // Description: Menjelaskan cakupan kompetisi dan level
  const description = `Pusat bimbingan Olimpiade Sains Nasional (OSN/KSN) & Internasional (IMO, ISMO, JISMO) di ${nameKotaKab}. Mentor Medalis untuk SD, SMP, SMA. Siap juara tingkat Kota hingga Nasional.`;

  // Keywords khusus Olimpiade
  const competitions = [
    "OSN",
    "KSN",
    "IMO",
    "ISMO",
    "JISMO",
    "SASMO",
    "Olimpiade Matematika",
    "Olimpiade Fisika",
    "Olimpiade Biologi",
    "Olimpiade Kimia",
    "Olimpiade Sains Kuark",
  ];

  const dynamicKeywords = competitions.flatMap((comp) => [
    `Les Privat ${comp} ${nameKotaKab}`,
    `Bimbel ${comp} ${nameKotaKab}`,
    `Tutor ${comp} ${nameKotaKab}`,
  ]);

  const keywords = [
    `LPS Education ${nameKotaKab}`,
    `Pelatih Olimpiade Sains ${nameKotaKab}`,
    `Guru Privat OSN ${nameKotaKab}`,
    `Persiapan Kompetisi Sains ${nameKotaKab}`,
    `Bimbingan Juara Olimpiade ${nameKotaKab}`,
    ...dynamicKeywords,
    `Privat Olimpiade SD SMP SMA ${nameKotaKab}`,
  ];

  const ogTitle = `Bimbel Olimpiade OSN & Internasional ${nameKotaKab} - LPS Education`;
  const ogDescription = `Raih medali emas OSN, IMO, ISMO, JISMO bersama mentor berpengalaman di ${nameKotaKab}. Kurikulum khusus kompetisi sains & matematika.`;

  const ogImage = `${baseUrl}/images/program/program-LPS-OLIMPIADE-mobile.webp`;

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
          alt: `Program Les Privat Olimpiade OSN LPS Education ${nameKotaKab}`,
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
export default async function OlimpiadePageKotaKab(props: {
  params: Promise<{ kotaKabSlug: string }>;
}) {
  const { kotaKabSlug } = await props.params;
  const formattedKotaKab = formatSlugToTitle(kotaKabSlug);

  const cityPropValue = formattedKotaKab.toLowerCase().includes("kota anda")
    ? undefined
    : formattedKotaKab;

  const displayCity = cityPropValue || "Kota Anda";

  const canonicalUrl = `${baseUrl}/les-private/olimpiade/${kotaKabSlug}`;

  const titlePage = `Les Privat Olimpiade OSN & Internasional ${displayCity}`;
  const descPage = `Program bimbingan khusus kompetisi sains (OSN, KSN) dan olimpiade internasional (IMO, ISMO, JISMO) di ${displayCity}. Dilatih oleh mentor juara untuk mencetak prestasi gemilang.`;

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
              "@id": `${baseUrl}/les-private/olimpiade`,
              name: "Program Olimpiade (OSN)",
            },
          },
          {
            "@type": "ListItem",
            position: 3,
            item: {
              "@id": canonicalUrl,
              name: `Olimpiade ${displayCity}`,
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
          name: `Bimbingan Olimpiade Sains (OSN/IMO) di ${displayCity}`,
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Pelatihan Olimpiade Sains",
          areaServed: displayCity,
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
        },
      },

      // 4. FAQ Page (Relevan untuk Kompetisi)
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: `Apa saja program olimpiade yang dibimbing di ${displayCity}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Kami membimbing persiapan untuk OSN (Olimpiade Sains Nasional/KSN), IMO (International Mathematical Olympiad), ISMO, JISMO, SASMO, dan kompetisi sains lainnya.`,
            },
          },
          {
            "@type": "Question",
            name: `Siapa mentor yang akan melatih siswa?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "Siswa akan dibimbing oleh mentor berpengalaman yang merupakan Alumni Medalis OSN/Internasional serta Mahasiswa/Alumni dari UI, ITB, UGM dengan spesialisasi sains.",
            },
          },
          {
            "@type": "Question",
            name: "Apakah ada seleksi awal sebelum mengikuti program?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ya, kami melakukan asesmen awal (mapping) untuk mengetahui level kemampuan siswa dan merancang kurikulum yang sesuai target kompetisi.",
            },
          },
          {
            "@type": "Question",
            name: `Apakah tersedia latihan soal tingkat internasional?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Tentu. Kurikulum kami mencakup pembahasan soal-soal olimpiade tahun-tahun sebelumnya (Nasional & Internasional) serta strategi *problem solving* tingkat lanjut.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="lps-education-olimpiade-kota-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
        strategy="beforeInteractive"
      />

      <HeroOSN csNumber="6285887562039" city={displayCity} />
      <ProgramIntensifOSN city={displayCity} />
      <CurriculumOSN city={displayCity} />
      <FasilitasOSN city={displayCity} />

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
      <GalleryAlumni cityProp={displayCity} />
      <ListSiswaLPS />
      <FomoTicker namaWilayah={displayCity} namaProgram="OSN ISMO IMO" />
    </>
  );
}
