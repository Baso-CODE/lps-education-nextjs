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

// --- GENERATE METADATA (SEO SD SMP SMA - KECAMATAN) ---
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

  const canonicalUrl = `${baseUrl}/les-private/sd-smp-sma/${kotaKabSlug}/${kecamatanSlug}`;

  // Title: Menargetkan orang tua di kecamatan spesifik
  const title = `Les Privat SD SMP SMA di ${nameKecamatan}, ${nameKotaKab} - Guru Datang ke Rumah`;

  // Description: Solusi lokal untuk nilai sekolah
  const description = `Jasa Les Privat SD, SMP, SMA di ${nameKecamatan}, ${nameKotaKab}. Guru sabar datang ke rumah. Bimbingan Matematika, IPA, B.Inggris, dan Calistung.`;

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
    `Les Privat ${prog} ${nameKecamatan}`,
    `Bimbel ${prog} ${nameKecamatan}`,
    `Les Privat ${prog} ${nameKotaKab}`,
  ]);

  const keywords = [
    `LPS Education ${nameKecamatan}`,
    `Guru Les Privat ke Rumah ${nameKecamatan}`,
    `Les Privat Matematika ${nameKecamatan}`,
    `Bimbingan Belajar SD SMP SMA ${nameKecamatan} ${nameKotaKab}`,
    `Guru Ngaji ke Rumah ${nameKecamatan}`,
    ...dynamicKeywords,
    `Persiapan Ujian Sekolah ${nameKecamatan}`,
    `Tutor Datang ke Rumah ${nameKecamatan}`,
  ];

  const ogTitle = `Les Privat SD SMP SMA ${nameKecamatan}, ${nameKotaKab} - Guru Profesional`;
  const ogDescription = `Solusi tingkatkan nilai rapor anak di ${nameKecamatan}. Guru sabar & berpengalaman. Jadwal fleksibel sesuai kebutuhan siswa.`;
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
          alt: `Program Les Privat SD SMP SMA LPS Education ${fullName}`,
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
export default async function SDSMPSMAPageKecamatan(props: {
  params: Promise<{ kotaKabSlug: string; kecamatanSlug: string }>;
}) {
  const { kotaKabSlug, kecamatanSlug } = await props.params;

  const formattedKotaKab = formatSlugToTitle(kotaKabSlug);
  const formattedKecamatan = formatSlugToTitle(kecamatanSlug);

  // Display Location: "Kecamatan, Kota"
  // Contoh: "Kelapa Gading, Jakarta Utara"
  const displayLocation = `${formattedKecamatan}, ${formattedKotaKab}`;

  const canonicalUrl = `${baseUrl}/les-private/sd-smp-sma/${kotaKabSlug}/${kecamatanSlug}`;
  const parentUrl = `${baseUrl}/les-private/sd-smp-sma/${kotaKabSlug}`;

  const titlePage = `Les Privat SD SMP SMA ${formattedKecamatan} (${formattedKotaKab}) Terbaik`;
  const descPage = `Layanan les privat profesional untuk siswa SD, SMP, dan SMA di wilayah ${displayLocation}. Materi mencakup semua mata pelajaran sekolah (Nasional & Internasional).`;

  // JSON-LD untuk SEO Rich Snippets (Schema.org)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      // 1. Breadcrumb List (4 Level: Home > Sekolah > Kota > Kecamatan)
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
          name: `Jasa Les Privat SD SMP SMA di ${displayLocation}`,
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Bimbingan Belajar Sekolah",
          areaServed: displayLocation,
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
        },
      },

      // 4. FAQ Page (Localized for Parents)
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
            name: `Mata pelajaran apa saja yang diajarkan?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "Kami melayani semua mata pelajaran sekolah (Matematika, IPA, IPS, Bahasa Inggris, Bahasa Indonesia) untuk kurikulum Nasional (K13/Merdeka) maupun Internasional (Cambridge/IB).",
            },
          },
          {
            "@type": "Question",
            name: "Siapa pengajar yang akan datang?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Pengajar kami adalah mahasiswa dan alumni dari universitas terkemuka (UI, ITB, UGM, UNJ) yang berdomisili atau siap mengajar di area ${formattedKecamatan}.",
            },
          },
          {
            "@type": "Question",
            name: `Bagaimana jika jadwal anak saya padat?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Jadwal les privat di LPS Education sangat fleksibel. Anda bebas menentukan hari dan jam belajar yang sesuai dengan aktivitas sekolah maupun ekstrakurikuler anak.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="lps-education-sdsmpsma-kecamatan-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
        strategy="beforeInteractive"
      />
      <HeroSDSmpSma city={displayLocation} csNumber="6285887562039" />
      <FasilitasSDSMPSMA city={displayLocation} />
      <ProgramPilihan city={displayLocation} />
      <ProgramIntensifSDSMPSMA city={displayLocation} />
      <PaketBelajarSDSMPSMA city={displayLocation} />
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
      <FomoTicker namaWilayah={displayLocation} namaProgram="SD SMP SMA" />
    </>
  );
}
