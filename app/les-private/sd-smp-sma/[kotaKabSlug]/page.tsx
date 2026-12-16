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
import FasilitasSDSMPSMA from "@/app/components/sd-smp-sma/fasilitasSDSMPSMA";
import HeroSDSmpSma from "@/app/components/sd-smp-sma/heroSDSMPSMA";
import PaketBelajarSDSMPSMA from "@/app/components/sd-smp-sma/paketBelajarSDSMPSMA";
import ProgramIntensifSDSMPSMA from "@/app/components/sd-smp-sma/programIntensif";
import ProgramPilihan from "@/app/components/sd-smp-sma/programPilihan";
import { baseUrl } from "@/utils/config";
import { formatSlugToTitle } from "@/utils/formatSlugName";
import { Metadata } from "next";
import Script from "next/script";

// --- GENERATE METADATA (SEO SD SMP SMA) ---
export async function generateMetadata({
  params,
}: {
  params: Promise<{ kotaKabSlug: string }>;
}): Promise<Metadata> {
  const { kotaKabSlug } = await params;

  const nameKotaKab = formatSlugToTitle(kotaKabSlug);

  // Sesuaikan URL canonical ke path SD-SMP-SMA
  const canonicalUrl = `${baseUrl}/les-private/sd-smp-sma/${kotaKabSlug}`;

  // Title: Fokus pada keyword orang tua (Guru ke Rumah, Semua Mapel)
  const title = `Les Privat SD SMP SMA di ${nameKotaKab} Terbaik - Guru Datang ke Rumah | LPS Education`;

  // Description: Menawarkan solusi konkret untuk nilai sekolah
  const description = `Pusat Les Privat SD, SMP, SMA di ${nameKotaKab}. Guru datang ke rumah & Online. Bimbingan semua mata pelajaran (Matematika, IPA, B.Inggris), persiapan UTS, UAS, & UN.`;

  // Keywords khusus Sekolah
  const programs = [
    "SD",
    "SMP",
    "SMA",
    "Matematika",
    "Fisika",
    "Kimia",
    "Biologi",
    "Bahasa Inggris",
    "Calistung",
    "Kurikulum Merdeka",
  ];

  const dynamicKeywords = programs.flatMap((prog) => [
    `Les Privat ${prog} ${nameKotaKab}`,
    `Bimbel ${prog} ${nameKotaKab}`,
  ]);

  const keywords = [
    `LPS Education ${nameKotaKab}`,
    `Guru Les Privat ke Rumah ${nameKotaKab}`,
    `Les Privat Matematika ${nameKotaKab}`,
    `Bimbingan Belajar SD SMP SMA ${nameKotaKab}`,
    `Guru Ngaji ke Rumah ${nameKotaKab}`, // Opsional jika ada
    ...dynamicKeywords,
    `Persiapan Ujian Sekolah ${nameKotaKab}`,
    `Les Privat Kurikulum Internasional ${nameKotaKab}`,
  ];

  const ogTitle = `Les Privat SD SMP SMA ${nameKotaKab} - Guru Profesional ke Rumah`;
  const ogDescription = `Solusi tingkatkan nilai rapor anak di ${nameKotaKab}. Guru sabar & berpengalaman. Jadwal fleksibel sesuai kebutuhan siswa.`;
  const ogImage = `${baseUrl}/images/program/program-LPS-SD-mobile.webp`;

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
          alt: `Program Les Privat SD SMP SMA LPS Education ${nameKotaKab}`,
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
export default async function SDSMPSMAPageKota(props: {
  params: Promise<{ kotaKabSlug: string }>;
}) {
  const { kotaKabSlug } = await props.params;
  const formattedKotaKab = formatSlugToTitle(kotaKabSlug);

  const cityPropValue = formattedKotaKab.toLowerCase().includes("kota anda")
    ? undefined
    : formattedKotaKab;

  const displayCity = cityPropValue || "Kota Anda";

  const canonicalUrl = `${baseUrl}/les-private/sd-smp-sma/${kotaKabSlug}`;

  // Content Text Variables
  const titlePage = `Les Privat SD SMP SMA ${displayCity} - Guru Datang ke Rumah`;
  const descPage = `Layanan les privat profesional untuk siswa SD, SMP, dan SMA di ${displayCity}. Materi mencakup semua mata pelajaran sekolah (Nasional & Internasional) dengan pendekatan personal.`;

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
              "@id": `${baseUrl}/les-private/sd-smp-sma`,
              name: "Program Sekolah (SD-SMA)",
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
          name: `Jasa Les Privat SD SMP SMA di ${displayCity}`,
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Bimbingan Belajar Sekolah",
          areaServed: displayCity,
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
        },
      },

      // 4. FAQ Page (Relevan untuk Orang Tua Siswa)
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: `Apakah guru bisa datang ke rumah di ${displayCity}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Ya, kami melayani Les Privat Guru Datang ke Rumah (Offline) di seluruh wilayah ${displayCity} dan sekitarnya. Guru akan datang sesuai jadwal yang Anda tentukan.`,
            },
          },
          {
            "@type": "Question",
            name: `Mata pelajaran apa saja yang diajarkan?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "Kami melayani semua mata pelajaran sekolah (Matematika, IPA, IPS, Bahasa Inggris, Bahasa Indonesia) untuk kurikulum Nasional (K13/Merdeka) maupun Internasional (Cambridge/IB).",
            },
          },
          {
            "@type": "Question",
            name: "Siapa profil pengajarnya?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Pengajar kami adalah Alumni dan Mahasiswa dari universitas terkemuka (UI, ITB, UGM, UNJ, dll) yang telah melalui seleksi ketat, sabar, dan berpengalaman menangani siswa sekolah.",
            },
          },
          {
            "@type": "Question",
            name: `Apakah bisa ganti guru jika anak tidak cocok?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Tentu saja. Kenyamanan siswa adalah prioritas kami. Jika siswa merasa kurang cocok dengan metode pengajar, kami akan mencarikan guru pengganti tanpa biaya tambahan.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="lps-education-sdsmpsma-kota-kabupaten-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
        strategy="beforeInteractive"
      />

      <HeroSDSmpSma city={displayCity} csNumber="6285887562039" />
      <FasilitasSDSMPSMA city={displayCity} />
      <ProgramPilihan city={displayCity} />
      <ProgramIntensifSDSMPSMA city={displayCity} />
      <PaketBelajarSDSMPSMA city={displayCity} />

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
      <MateriUTBK />
      <GalleryAlumni cityProp={displayCity} />
      <ListSiswaLPS />
      <FomoTicker namaWilayah={displayCity} namaProgram="SD SMP SMA" />
    </>
  );
}
