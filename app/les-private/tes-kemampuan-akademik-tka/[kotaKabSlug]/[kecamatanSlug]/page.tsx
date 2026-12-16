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
import HeroTKA from "@/app/components/tka/heroTKA";
import KurikulumTKA from "@/app/components/tka/kurikulumTKA";
import ProgramTKA from "@/app/components/tka/programTKA";
import StudentChallengeTKA from "@/app/components/tka/tantanganSiswaTKA";
import { baseUrl } from "@/utils/config";
import { formatSlugToTitle } from "@/utils/formatSlugName";
import { Metadata } from "next";
import Script from "next/script";

// --- GENERATE METADATA (SEO TKA - KECAMATAN) ---
export async function generateMetadata({
  params,
}: {
  params: Promise<{ kotaKabSlug: string; kecamatanSlug: string }>;
}): Promise<Metadata> {
  const { kotaKabSlug, kecamatanSlug } = await params;

  const nameKotaKab = formatSlugToTitle(kotaKabSlug);
  const nameKecamatan = formatSlugToTitle(kecamatanSlug);

  // Gabungan nama untuk SEO Local yang kuat
  const fullName = `${nameKecamatan}, ${nameKotaKab}`;

  const canonicalUrl = `${baseUrl}/les-private/tes-kemampuan-akademik-tka/${kotaKabSlug}/${kecamatanSlug}`;

  // Title: Menargetkan Keyword TKA + Lokasi Spesifik
  const title = `Les Privat TKA di ${nameKecamatan}, ${nameKotaKab} - Guru Datang ke Rumah | LPS Education`;

  // Description: Solusi TKA Lokal
  const description = `Guru Les Privat TKA (Tes Kemampuan Akademik) datang ke rumah di ${nameKecamatan}, ${nameKotaKab}. Bimbingan intensif Matematika, Sains, & Bahasa untuk Ujian Sekolah/Seleksi.`;

  // Keywords khusus TKA & Mapel Sekolah
  const programs = [
    "Tes Kemampuan Akademik",
    "TKA",
    "Matematika Lanjutan",
    "Fisika",
    "Kimia",
    "Biologi",
    "Ekonomi",
    "Geografi",
    "Sosiologi",
    "Sejarah",
    "Bahasa Inggris Lanjutan",
  ];

  const dynamicKeywords = programs.flatMap((prog) => [
    `Les Privat ${prog} ${nameKecamatan}`,
    `Bimbel ${prog} ${nameKecamatan}`,
    `Guru ${prog} ${nameKecamatan}`,
  ]);

  const keywords = [
    `LPS Education ${nameKecamatan}`,
    `Guru Privat TKA ${nameKecamatan}`,
    `Les Privat Mata Pelajaran ${nameKecamatan}`,
    `Bimbel TKA ${nameKecamatan} ${nameKotaKab}`,
    ...dynamicKeywords,
    `Guru Les Datang ke Rumah ${nameKecamatan}`,
  ];

  const ogTitle = `Les Privat TKA (Tes Kemampuan Akademik) ${nameKecamatan}, ${nameKotaKab}`;
  const ogDescription = `Solusi sukses hadapi Tes Kemampuan Akademik (TKA) di ${nameKecamatan}. Materi lengkap (Saintek/Soshum). Tutor berpengalaman siap datang ke rumah.`;
  const ogImage = `${baseUrl}/images/program/program-LPS-TKA-mobile.webp`;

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
          alt: `Program Les Privat TKA LPS Education ${fullName}`,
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
export default async function TKAPageKecamatan(props: {
  params: Promise<{ kotaKabSlug: string; kecamatanSlug: string }>;
}) {
  const { kotaKabSlug, kecamatanSlug } = await props.params;
  const formattedKotaKab = formatSlugToTitle(kotaKabSlug);
  const formattedKecamatan = formatSlugToTitle(kecamatanSlug);

  const displayLocation = `${formattedKecamatan}, ${formattedKotaKab}`;
  const canonicalUrl = `${baseUrl}/les-private/tes-kemampuan-akademik-tka/${kotaKabSlug}/${kecamatanSlug}`;
  const parentUrl = `${baseUrl}/les-private/tes-kemampuan-akademik-tka/${kotaKabSlug}`;

  const titlePage = `Les Privat TKA ${formattedKecamatan} (${formattedKotaKab}) Terbaik`;
  const descPage = `Program bimbingan intensif TKA (Tes Kemampuan Akademik) di wilayah ${displayLocation}. Menguasai materi pelajaran inti (Matematika, IPA, IPS, Bahasa) dengan tutor datang ke rumah.`;

  // JSON-LD untuk SEO Rich Snippets (Schema.org)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      // 1. Breadcrumb List (4 Level: Home > TKA > Kota > Kecamatan)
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
              "@id": `${baseUrl}/les-private/tes-kemampuan-akademik-tka`,
              name: "Program TKA",
            },
          },
          {
            "@type": "ListItem",
            position: 3,
            item: {
              "@id": parentUrl, // Link ke halaman Kota Induk
              name: `Les Privat TKA ${formattedKotaKab}`,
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
          name: `Jasa Les Privat TKA di ${displayLocation}`,
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Bimbingan Tes Kemampuan Akademik",
          areaServed: displayLocation,
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
        },
      },

      // 4. FAQ Page (Localized for Kecamatan)
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: `Apakah guru TKA bisa datang ke rumah di ${formattedKecamatan}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Ya, kami menyediakan layanan Guru Les Privat Datang ke Rumah (Offline) untuk seluruh area ${formattedKecamatan}, ${formattedKotaKab} dan sekitarnya.`,
            },
          },
          {
            "@type": "Question",
            name: `Mata pelajaran apa saja yang diajarkan dalam program TKA?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "Kami mengajarkan materi akademik inti: Matematika Lanjutan, Fisika, Kimia, Biologi, Ekonomi, Sosiologi, Geografi, Sejarah, serta Bahasa (Indonesia & Inggris).",
            },
          },
          {
            "@type": "Question",
            name: `Siapa tutor yang akan mengajar di ${formattedKecamatan}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "Tutor kami adalah Alumni dan Mahasiswa Berprestasi dari UI, ITB, UGM, dan universitas ternama lainnya yang berdomisili atau siap menjangkau area Anda.",
            },
          },
          {
            "@type": "Question",
            name: `Apakah jadwal les bisa disesuaikan?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Sangat bisa. Anda bebas menentukan hari dan jam belajar yang sesuai dengan kesibukan siswa, baik di hari kerja maupun akhir pekan.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="lps-education-tka-kecamatan-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
        strategy="beforeInteractive"
      />
      <HeroTKA city={displayLocation} />
      <StudentChallengeTKA city={displayLocation} />
      <KurikulumTKA city={displayLocation} />
      <ProgramTKA city={displayLocation} />
      {/* Komponen Pendukung */}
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
      <FomoTicker namaWilayah={displayLocation} namaProgram="TKA" />
    </>
  );
}
