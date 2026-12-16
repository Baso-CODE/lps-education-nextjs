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

// --- GENERATE METADATA (PASCASARJANA - KECAMATAN) ---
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

  const canonicalUrl = `${baseUrl}/les-private/pascasarjana/${kotaKabSlug}/${kecamatanSlug}`;

  const title = `Les Privat Pascasarjana di ${nameKecamatan}, ${nameKotaKab} - Tesis & TPA`;

  const description = `Pusat Les Privat Pascasarjana (S2/S3) di ${nameKecamatan}, ${nameKotaKab}. Bimbingan TPA Bappenas, TOEFL, Tesis, Disertasi, & Olah Data Statistik.`;

  const programs = [
    "Pascasarjana",
    "S2",
    "S3",
    "TPA Bappenas",
    "TOEFL",
    "Tesis",
    "Disertasi",
    "Olah Data Statistik",
    "SIMAK UI S2",
  ];

  const dynamicKeywords = programs.flatMap((prog) => [
    `Les Privat ${prog} ${nameKecamatan}`,
    `Bimbingan ${prog} ${nameKecamatan}`,
    `Les Privat ${prog} ${nameKotaKab}`,
  ]);

  const keywords = [
    `LPS Education ${nameKecamatan}`,
    `Jasa Bimbingan Tesis ${nameKecamatan}`,
    `Konsultan Statistik ${nameKecamatan}`,
    `Les Privat TPA Bappenas ${nameKecamatan}`,
    `Tutor S2 S3 Datang ke Rumah ${nameKecamatan}`,
    ...dynamicKeywords,
  ];

  const ogTitle = `Les Privat Pascasarjana ${nameKecamatan}, ${nameKotaKab} - Profesional`;
  const ogDescription = `Solusi akademik S2/S3 di ${nameKecamatan}. Bimbingan Tesis, Disertasi, dan TPA dengan jadwal fleksibel untuk karyawan.`;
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
          alt: `Program Les Privat Pascasarjana LPS Education ${fullName}`,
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
export default async function PascasarjanaPageKecamatan(props: {
  params: Promise<{ kotaKabSlug: string; kecamatanSlug: string }>;
}) {
  const { kotaKabSlug, kecamatanSlug } = await props.params;

  const formattedKotaKab = formatSlugToTitle(kotaKabSlug);
  const formattedKecamatan = formatSlugToTitle(kecamatanSlug);

  // Display Location: "Kecamatan, Kota"
  // Contoh: "Menteng, Jakarta Pusat"
  const displayLocation = `${formattedKecamatan}, ${formattedKotaKab}`;

  const canonicalUrl = `${baseUrl}/les-private/pascasarjana/${kotaKabSlug}/${kecamatanSlug}`;
  const parentUrl = `${baseUrl}/les-private/pascasarjana/${kotaKabSlug}`;

  const titlePage = `Les Privat Pascasarjana ${formattedKecamatan} (${formattedKotaKab}) Terbaik`;
  const descPage = `Layanan bimbingan akademik premium untuk mahasiswa S2/S3 dan profesional di wilayah ${displayLocation}. Fokus pada TPA, TOEFL, Tesis, dan Disertasi.`;

  // JSON-LD untuk SEO Rich Snippets (Schema.org)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      // 1. Breadcrumb List (4 Level: Home > Pascasarjana > Kota > Kecamatan)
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
              "@id": parentUrl, // Link ke halaman Kota Induk
              name: `Les Privat ${formattedKotaKab}`,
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
          name: `Jasa Les Privat Pascasarjana di ${displayLocation}`,
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Bimbingan Belajar Perguruan Tinggi & Riset",
          areaServed: displayLocation,
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
        },
      },

      // 4. FAQ Page (Localized for Professionals/Students)
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: `Apakah tutor bisa datang ke kantor/rumah di ${formattedKecamatan}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Ya, kami menyediakan layanan Privat Offline di ${formattedKecamatan}. Tutor dapat datang ke rumah, kantor, atau lokasi yang disepakati (cafe/coworking space).`,
            },
          },
          {
            "@type": "Question",
            name: `Apakah menyediakan bimbingan Olah Data Statistik?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ya, kami membantu olah data statistik untuk Tesis/Disertasi menggunakan software seperti SPSS, Eviews, Stata, Amos, Lisrel, hingga Python.",
            },
          },
          {
            "@type": "Question",
            name: `Bagaimana fleksibilitas jadwalnya?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Jadwal sangat fleksibel menyesuaikan kesibukan Anda (karyawan/profesional). Bisa dilakukan pada malam hari (After Office Hour) atau akhir pekan (Weekend).`,
            },
          },
          {
            "@type": "Question",
            name: `Apakah ada persiapan khusus TPA Bappenas?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Tentu. Kami memiliki modul dan bank soal prediktif TPA Bappenas serta strategi khusus untuk mencapai skor target (misal: 550+).`,
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="lps-education-pascasarjana-kecamatan-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
        strategy="beforeInteractive"
      />

      <HeroPascasarjana csNumber="6285887562039" city={displayLocation} />
      <FasilitasPascaSarjana city={displayLocation} />
      <ProgramIntensifPascasarjana city={displayLocation} />
      <KurikulumPascasarjana city={displayLocation} />
      <PaketBelajarPascasarjana city={displayLocation} />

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
      <MateriUTBK />
      <GalleryAlumni cityProp={displayLocation} />
      <ListSiswaLPS />
      <FomoTicker namaWilayah={displayLocation} namaProgram="Pascasarjana" />
    </>
  );
}
