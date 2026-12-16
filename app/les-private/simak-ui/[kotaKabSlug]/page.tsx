import FomoTicker from "@/app/components/fomoTicker";
import AlumniLpsNew from "@/app/components/home/alumni";
import FiturDanLayanan from "@/app/components/home/fiturLayananLPS";
import GaleryBelajarSiswa from "@/app/components/home/galeryBelajarSiswa";
import GalleryAlumni from "@/app/components/home/galleryAlumni";
import ListSiswaLPS from "@/app/components/home/listSiswaLPS";
import MateriUTBK from "@/app/components/home/materiUTBK";
import ProfileTutor from "@/app/components/home/profileTutor";
import ProgramBelajarLps from "@/app/components/home/programBelajarLps";
import SuccessStory from "@/app/components/home/successStory";
import UnivPengajarLps from "@/app/components/home/univPengajar";
import VideoKarantina from "@/app/components/home/videoKarantina";
import VisiEndMisiLps from "@/app/components/home/visiEndMisiLps";
import FasilitasSimakUI from "@/app/components/simakui/fasilitasSimakUI";
import HeroSIMAKUI from "@/app/components/simakui/heroSimakUI";
import KurikulumSimakUI from "@/app/components/simakui/kurikulumSimakUI";
import PaketBelajarSimakUI from "@/app/components/simakui/paketBelajarSimakUI";
import TesDanFaktaSIMAKUI from "@/app/components/simakui/testDanFaktaSimakUI";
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

  const canonicalUrl = `${baseUrl}/les-private/simak-ui/${kotaKabSlug}`;

  const title = `Les Privat SIMAK UI di ${nameKotaKab} Terbaik - Lolos S1 KKI & Pascasarjana | LPS Education`;

  const description = `Pusat Les Privat & Bimbel SIMAK UI di ${nameKotaKab}. Bimbingan intensif S1 Reguler, Paralel, KKI, S2 & S3. Guru Alumni UI datang ke rumah & Online. Strategi jitu lolos Jaket Kuning.`;

  const programs = [
    "SIMAK UI",
    "KKI UI",
    "International Class",
    "S1 Reguler",
    "S1 Paralel",
    "Pascasarjana UI",
    "Spesialis Kedokteran",
    "Profesi",
    "Magister",
    "Doktoral",
  ];

  const dynamicKeywords = programs.flatMap((prog) => [
    `Les Privat ${prog} ${nameKotaKab}`,
    `Bimbel ${prog} ${nameKotaKab}`,
  ]);

  const keywords = [
    `LPS Education ${nameKotaKab}`,
    `Guru Privat SIMAK UI ${nameKotaKab}`,
    `Les Masuk UI ${nameKotaKab}`,
    `Bimbingan Belajar UI ${nameKotaKab}`,
    `Les Privat KKI UI ${nameKotaKab}`,
    `Bimbel Spesialis UI ${nameKotaKab}`,
    ...dynamicKeywords,
    `Soal SIMAK UI ${nameKotaKab}`,
    `Tryout SIMAK UI ${nameKotaKab}`,
  ];

  const ogTitle = `Bimbel & Les Privat SIMAK UI ${nameKotaKab} - Jaminan Kualitas`;
  const ogDescription = `Solusi lulus SIMAK UI 2025 di ${nameKotaKab}. Program S1, KKI, S2 & Spesialis. Tutor Anak UI asli siap membimbing Anda.`;
  const ogImage = `${baseUrl}/images/program/program-LPS-SIMAK-UI-KKI-mobile.webp`;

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
          alt: `Program Les Privat SIMAK UI LPS Education ${nameKotaKab}`,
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

// --- MAIN COMPONENT ---
export default async function SimakUiPageKota(props: {
  params: Promise<{ kotaKabSlug: string }>;
}) {
  const { kotaKabSlug } = await props.params;
  const formattedKotaKab = formatSlugToTitle(kotaKabSlug);

  const cityPropValue = formattedKotaKab.toLowerCase().includes("kota anda")
    ? undefined
    : formattedKotaKab;

  const displayCity = cityPropValue || "Kota Anda";

  const canonicalUrl = `${baseUrl}/les-private/simak-ui/${kotaKabSlug}`;

  const title = `Les Privat SIMAK UI ${displayCity} Terbaik: S1, KKI, S2 & Spesialis | LPS Education`;
  const desc = `Program intensif persiapan SIMAK UI (S1 Reguler/Paralel, KKI, Pascasarjana) di ${displayCity}. Materi lengkap (Kemampuan Dasar, IPA/IPS, TOEFL) dengan pengajar Alumni UI.`;

  // JSON-LD Schema.org Optimization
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
              "@id": `${baseUrl}/les-private/simak-ui`,
              name: "Program SIMAK UI",
            },
          },
          {
            "@type": "ListItem",
            position: 3,
            item: {
              "@id": canonicalUrl,
              name: `Les Privat SIMAK UI ${displayCity}`,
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
          name: `Jasa Les Privat SIMAK UI di ${displayCity}`,
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Bimbingan Belajar Masuk Universitas Indonesia",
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
            name: `Program SIMAK UI apa saja yang tersedia di ${displayCity}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "LPS Education menyediakan program lengkap untuk SIMAK UI S1 (Reguler & Paralel), SIMAK UI KKI (Kelas Internasional), SIMAK UI Pascasarjana (S2/S3), Profesi, dan Spesialis (PPDS).",
            },
          },
          {
            "@type": "Question",
            name: `Apa materi yang dipelajari untuk persiapan SIMAK UI?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "Materi disesuaikan dengan jalur. Untuk S1: Kemampuan Dasar (Matdas, B.Indo, B.Inggris), Kemampuan IPA/IPS, dan Pengukuran Kemampuan Akademik. Untuk KKI: SJT, Math for Natural/Social Science, dan TOEFL preparation.",
            },
          },
          {
            "@type": "Question",
            name: "Siapa pengajar program SIMAK UI ini?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Tim pengajar kami mayoritas adalah Alumni Universitas Indonesia (UI) dan Mahasiswa Berprestasi UI yang sangat memahami pola soal dan strategi lolos seleksi masuk UI.",
            },
          },
          {
            "@type": "Question",
            name: `Apakah guru bisa datang ke rumah di ${displayCity}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Ya, kami menyediakan layanan Guru Privat Datang ke Rumah (Offline) di ${displayCity} dan sekitarnya, serta layanan Privat Online Interaktif premium.`,
            },
          },
          {
            "@type": "Question",
            name: `Apakah ada jaminan soal-soal latihan mirip aslinya?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Kami memberikan akses ke bank soal SIMAK UI tahun-tahun sebelumnya dan soal prediksi yang disusun tim akademik khusus untuk meningkatkan familiaritas siswa terhadap tipe soal UI yang unik.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="lps-education-simakui-kota-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
        strategy="beforeInteractive"
      />
      <HeroSIMAKUI city={displayCity} csNumber="6281311778441" />
      <TesDanFaktaSIMAKUI city={displayCity} />
      <KurikulumSimakUI city={displayCity} />
      <FasilitasSimakUI city={displayCity} />
      <PaketBelajarSimakUI city={displayCity} />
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
      <FomoTicker namaWilayah={displayCity} namaProgram="Simak UI & KKI" />
    </>
  );
}
