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

// --- GENERATE METADATA (OLIMPIADE - KECAMATAN) ---
export async function generateMetadata({
  params,
}: {
  params: Promise<{ kotaKabSlug: string; kecamatanSlug: string }>;
}): Promise<Metadata> {
  const { kotaKabSlug, kecamatanSlug } = await params;

  const nameKotaKab = formatSlugToTitle(kotaKabSlug);
  const nameKecamatan = formatSlugToTitle(kecamatanSlug);

  // Gabungan lokasi untuk Local SEO yang kuat
  const fullName = `${nameKecamatan}, ${nameKotaKab}`;

  const canonicalUrl = `${baseUrl}/les-private/olimpiade/${kotaKabSlug}/${kecamatanSlug}`;

  const title = `Les Privat Olimpiade OSN, IMO, JISMO di ${nameKecamatan}, ${nameKotaKab} | LPS Education`;

  const description = `Guru Les Privat Olimpiade Sains (OSN/KSN) & Internasional (IMO, ISMO, JISMO) datang ke rumah di ${nameKecamatan}, ${nameKotaKab}. Mentor Medalis UI/ITB/UGM.`;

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
    "Science Competition",
  ];

  const dynamicKeywords = competitions.flatMap((comp) => [
    `Les Privat ${comp} ${nameKecamatan}`,
    `Bimbel ${comp} ${nameKecamatan}`,
    `Tutor ${comp} ${nameKecamatan}`,
  ]);

  const keywords = [
    `LPS Education ${nameKecamatan}`,
    `Pelatih Olimpiade Sains ${nameKecamatan}`,
    `Guru Privat OSN ${nameKecamatan} ${nameKotaKab}`,
    `Persiapan Kompetisi Sains ${nameKecamatan}`,
    `Bimbingan Juara Olimpiade ${nameKecamatan}`,
    ...dynamicKeywords,
    `Privat Olimpiade Datang ke Rumah ${nameKecamatan}`,
  ];

  const ogTitle = `Bimbel Olimpiade OSN & Internasional ${nameKecamatan} - Mentor Juara`;
  const ogDescription = `Raih medali emas OSN, IMO, ISMO, JISMO bersama mentor berpengalaman di ${nameKecamatan}. Kurikulum khusus kompetisi sains & matematika.`;
  // Gunakan image khusus olimpiade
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
          alt: `Program Les Privat Olimpiade OSN LPS Education ${fullName}`,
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
export default async function OlimpiadePageKecamatan(props: {
  params: Promise<{ kotaKabSlug: string; kecamatanSlug: string }>;
}) {
  const { kotaKabSlug, kecamatanSlug } = await props.params;

  const formattedKotaKab = formatSlugToTitle(kotaKabSlug);
  const formattedKecamatan = formatSlugToTitle(kecamatanSlug);

  // Display Location: "Kecamatan, Kota"
  // Contoh: "Serpong, Tangerang Selatan"
  const displayLocation = `${formattedKecamatan}, ${formattedKotaKab}`;

  const canonicalUrl = `${baseUrl}/les-private/olimpiade/${kotaKabSlug}/${kecamatanSlug}`;
  const parentUrl = `${baseUrl}/les-private/olimpiade/${kotaKabSlug}`;

  const titlePage = `Les Privat Olimpiade OSN & Internasional ${formattedKecamatan} (${formattedKotaKab})`;
  const descPage = `Program bimbingan intensif kompetisi sains (OSN, KSN) dan olimpiade internasional (IMO, ISMO, JISMO) di wilayah ${displayLocation}.`;

  // JSON-LD untuk SEO Rich Snippets (Schema.org)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      // 1. Breadcrumb List (4 Level: Home > Olimpiade > Kota > Kecamatan)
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
              name: "Program Olimpiade",
            },
          },
          {
            "@type": "ListItem",
            position: 3,
            item: {
              "@id": parentUrl,
              name: `Olimpiade ${formattedKotaKab}`,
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

      // 2. EducationalOrganization / Service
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
          name: `Jasa Les Privat Olimpiade (OSN/IMO) di ${displayLocation}`,
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Pelatihan Olimpiade Sains",
          areaServed: displayLocation,
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
        },
      },

      // 4. FAQ Page (Localized & Competition Focused)
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: `Apakah guru olimpiade bisa datang ke rumah di ${formattedKecamatan}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Ya, mentor olimpiade kami siap datang ke rumah (Home Visit) di area ${formattedKecamatan}, ${formattedKotaKab} untuk bimbingan intensif tatap muka.`,
            },
          },
          {
            "@type": "Question",
            name: `Kompetisi apa saja yang dibimbing?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "Kami memiliki spesialisasi untuk OSN (Nasional), serta kompetisi internasional seperti IMO, ISMO, JISMO, SASMO, dan American Mathematics Olympiad (AMO).",
            },
          },
          {
            "@type": "Question",
            name: "Apakah mentornya berpengalaman di olimpiade?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Tentu. Mentor kami adalah para Medalis (Emas/Perak/Perunggu) Olimpiade Nasional/Internasional dan Alumni UI/ITB/UGM yang menguasai strategi kompetisi.",
            },
          },
          {
            "@type": "Question",
            name: `Apakah ada kurikulum khusus untuk JISMO/SASMO?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Ya, kami memiliki bank soal dan silabus spesifik untuk setiap jenis kompetisi (JISMO, SASMO, dll) agar persiapan siswa lebih terarah dan efektif.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="lps-education-olimpiade-kecamatan-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
        strategy="beforeInteractive"
      />

      <HeroOSN city={displayLocation} csNumber="6285887562039" />
      <ProgramIntensifOSN city={displayLocation} />
      <CurriculumOSN city={displayLocation} />
      <FasilitasOSN city={displayLocation} />

      <KeunggulanLps />
      <VisiEndMisiLps />
      <ProgramBelajarLps />
      <FiturDanLayanan />
      <VideoKarantina />
      <ProfileTutor city={displayLocation} />
      <UnivPengajarLps />
      <AlumniLpsNew city={displayLocation} />
      <GaleryBelajarSiswa />
      <SuccessStory cityProp={displayLocation} />
      <GalleryAlumni cityProp={displayLocation} />
      <ListSiswaLPS />
      <FomoTicker namaWilayah={displayLocation} namaProgram="OSN ISMO IMO" />
    </>
  );
}
