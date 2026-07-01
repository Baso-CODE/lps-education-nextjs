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
  params: Promise<{ kotaKabSlug: string }>;
}): Promise<Metadata> {
  const { kotaKabSlug } = await params;

  const nameKotaKab = formatSlugToTitle(kotaKabSlug);

  const canonicalUrl = `${baseUrl}/bimbel-les-private/${kotaKabSlug}`;

  const title = `Les Privat ${nameKotaKab} Terbaik: SD-SMA UTBK SNBT, CPNS, OSN, Komputer & Simak UI | LPS Education`;

  const description = `Pusat Les Privat ${nameKotaKab} untuk SD, SMP, SMA, Mahasiswa & Umum. Bimbingan intensif UTBK SNBT, SIMAK UI, CPNS, OSN, TKA, Pascasarjana & Komputer. Guru Datang ke Rumah & Online.`;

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
    `Les Privat ${prog} ${nameKotaKab}`,
    `Bimbel ${prog} ${nameKotaKab}`,
  ]);

  const keywords = [
    `LPS Education ${nameKotaKab}`,
    `Guru Les Privat ${nameKotaKab}`,
    `Guru ke Rumah ${nameKotaKab}`,
    `Jasa Tutors ${nameKotaKab}`,
    ...dynamicKeywords,
    `Bimbel Masuk PTN ${nameKotaKab}`,
    `Privat Masuk Kedokteran ${nameKotaKab}`,
  ];

  const ogTitle = `Pusat Les Privat & Bimbel ${nameKotaKab} Terlengkap - UTBK, CPNS & OSN`;
  const ogDescription = `Solusi lulus ujian akademik & kompetitif ${nameKotaKab}. Guru privat profesional untuk SD-SMA, Mahasiswa, persiapan CPNS, BUMN, dan Pascasarjana.`;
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
          alt: `Promo Les Privat LPS Education ${nameKotaKab}`,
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

export default async function BimbelLesPrivatePageKotaKab(props: {
  params: Promise<{ kotaKabSlug: string }>;
}) {
  const { kotaKabSlug } = await props.params;

  const formattedKotaKab = formatSlugToTitle(kotaKabSlug);
  const cityPropValue = formattedKotaKab.toLowerCase().includes("kota anda")
    ? undefined
    : formattedKotaKab;

  const displayCity = cityPropValue || "Kota Anda";

  const canonicalUrl = `${baseUrl}/bimbel-les-private/${kotaKabSlug}`;
  const title = `Les Privat ${displayCity} Terbaik: UTBK SNBT, CPNS, OSN & Simak UI | LPS Education`;
  const desc = `Pusat Les Privat ${displayCity} untuk SD, SMP, SMA, Mahasiswa & Umum. Bimbingan intensif UTBK SNBT, SIMAK UI, CPNS, OSN, TKA, Pascasarjana & Komputer. Guru Datang ke Rumah & Online.`;

  // JSON-LD untuk SEO Rich Snippets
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
              "@id": `${baseUrl}/bimbel-les-private`, // Asumsi ada halaman induk, jika tidak ada bisa diarahkan ke #
              name: "Bimbel & Les Privat",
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
          name: `Jasa Guru Les Privat di ${displayCity}`,
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Les Privat & Bimbingan Belajar",
          areaServed: displayCity,
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
        },
      },
      // 4. FAQ Page
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: `Program Les Privat apa saja yang tersedia di ${displayCity}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "LPS Education menyediakan layanan Les Privat lengkap untuk semua jenjang: SD, SMP, SMA, Mahasiswa, hingga Pascasarjana. Program spesialis kami meliputi persiapan UTBK SNBT, SIMAK UI, CPNS & Kedinasan, Olimpiade (OSN), TKA, dan Kursus Komputer.",
            },
          },
          {
            "@type": "Question",
            name: `Apakah guru les privat bisa datang ke rumah di ${displayCity}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Ya, kami menyediakan layanan Guru Les Privat Offline (Guru datang ke rumah) untuk wilayah ${displayCity} dan sekitarnya. Selain itu, tersedia juga layanan Les Privat Online Interaktif yang bisa diakses dari mana saja.`,
            },
          },
          {
            "@type": "Question",
            name: "Siapa saja profil pengajar di LPS Education?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Tim pengajar kami terdiri dari Dosen, Asisten Dosen, Guru Profesional, dan Alumni Universitas Ternama (UI, ITB, UGM, IPB, dll) yang telah melalui seleksi ketat, berpengalaman, dan ahli di bidangnya.",
            },
          },
          {
            "@type": "Question",
            name: "Bagaimana sistem belajar untuk persiapan UTBK SNBT dan Masuk Kedokteran?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Kami menggunakan metode belajar personal yang disesuaikan dengan kemampuan siswa. Materi fokus pada Penalaran Umum, Pengetahuan Kuantitatif, Literasi, dan Penalaran Matematika. Dilengkapi dengan Tryout progresif dan konsultasi strategi pemilihan jurusan.",
            },
          },
          {
            "@type": "Question",
            name: "Apakah ada program khusus untuk persiapan tes CPNS dan Sekolah Kedinasan?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Tentu. Kami memiliki program khusus Les Privat CPNS dan Kedinasan yang mencakup materi Seleksi Kompetensi Dasar (SKD): TWK, TIU, dan TKP, serta bimbingan untuk tahapan tes selanjutnya.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      {/* Inject JSON-LD Script */}
      <Script
        id="lps-education-kota-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        strategy="beforeInteractive"
      />

      <ProfileLpsCity cityProp={displayCity} />
      <SolusiSuksesMasukPTN />
      <KeunggulanLps city={displayCity} />
      <VisiEndMisiLps />
      <ProgramBelajarLps city={displayCity} />
      <FiturDanLayanan />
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
      <FomoTicker namaWilayah={displayCity} />
    </>
  );
}
