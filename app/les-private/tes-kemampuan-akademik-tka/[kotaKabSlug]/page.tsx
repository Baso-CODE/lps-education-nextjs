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

// --- GENERATE METADATA (SEO TKA - Tes Kemampuan Akademik) ---
export async function generateMetadata({
  params,
}: {
  params: Promise<{ kotaKabSlug: string }>;
}): Promise<Metadata> {
  const { kotaKabSlug } = await params;

  const nameKotaKab = formatSlugToTitle(kotaKabSlug);

  // URL Canonical sesuai folder TKA
  const canonicalUrl = `${baseUrl}/les-private/tes-kemampuan-akademik-tka/${kotaKabSlug}`;

  // Title: Fokus pada TKA, Kenaikan Kelas, & Seleksi Akademik
  const title = `Les Privat TKA (Tes Kemampuan Akademik) di ${nameKotaKab} Terbaik | LPS Education`;

  // Description: Menjelaskan solusi TKA
  const description = `Pusat Les Privat Tes Kemampuan Akademik (TKA) di ${nameKotaKab}. Bimbingan intensif Matematika, Sains, & Bahasa untuk Ujian Sekolah atau Seleksi Akademik. Guru datang ke rumah.`;

  // Keywords khusus TKA & Akademik Sekolah
  const programs = [
    "Tes Kemampuan Akademik",
    "TKA",
    "Tes Potensi Akademik",
    "TPA",
    "Matematika Lanjutan",
    "Fisika",
    "Kimia",
    "Biologi",
    "Ekonomi",
    "Geografi",
    "Sosiologi",
    "Sejarah",
  ];

  const dynamicKeywords = programs.flatMap((prog) => [
    `Les Privat ${prog} ${nameKotaKab}`,
    `Bimbel ${prog} ${nameKotaKab}`,
  ]);

  const keywords = [
    `LPS Education ${nameKotaKab}`,
    `Guru Privat TKA ${nameKotaKab}`,
    `Persiapan Tes Akademik ${nameKotaKab}`,
    `Les Privat Mata Pelajaran Sekolah ${nameKotaKab}`,
    `Bimbingan Belajar TKA ${nameKotaKab}`,
    ...dynamicKeywords,
    `Guru Les Datang ke Rumah ${nameKotaKab}`,
    `Privat Online TKA ${nameKotaKab}`,
  ];

  const ogTitle = `Les Privat TKA (Tes Kemampuan Akademik) ${nameKotaKab} - LPS Education`;
  const ogDescription = `Solusi sukses hadapi Tes Kemampuan Akademik (TKA) di ${nameKotaKab}. Materi lengkap (Saintek/Soshum/Bahasa). Tutor berpengalaman siap ke rumah.`;
  // Pastikan image sesuai (jika belum ada khusus TKA, gunakan default program sekolah)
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
          alt: `Program Les Privat TKA LPS Education ${nameKotaKab}`,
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
export default async function TKAPageKota(props: {
  params: Promise<{ kotaKabSlug: string }>;
}) {
  const { kotaKabSlug } = await props.params;
  const formattedKotaKab = formatSlugToTitle(kotaKabSlug);

  const cityPropValue = formattedKotaKab.toLowerCase().includes("kota anda")
    ? undefined
    : formattedKotaKab;

  const displayCity = cityPropValue || "Kota Anda";

  const canonicalUrl = `${baseUrl}/les-private/tes-kemampuan-akademik-tka/${kotaKabSlug}`;

  // Content Variables
  const titlePage = `Les Privat TKA ${displayCity} - Persiapan Tes Kemampuan Akademik Terbaik`;
  const descPage = `Program bimbingan intensif TKA (Tes Kemampuan Akademik) di ${displayCity}. Menguasai materi pelajaran inti (Matematika, IPA, IPS, Bahasa) untuk sukses ujian sekolah dan seleksi akademik.`;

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
              "@id": `${baseUrl}/les-private/tes-kemampuan-akademik-tka`,
              name: "Program TKA",
            },
          },
          {
            "@type": "ListItem",
            position: 3,
            item: {
              "@id": canonicalUrl,
              name: `Les Privat TKA ${displayCity}`,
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
        name: titlePage,
        inLanguage: "id-ID",
        description: descPage,
        isPartOf: { "@id": baseUrl },
        about: { "@id": `${baseUrl}#organization` },
        mainEntity: {
          "@type": "Service",
          name: `Jasa Les Privat TKA di ${displayCity}`,
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Bimbingan Tes Kemampuan Akademik",
          areaServed: displayCity,
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
        },
      },

      // 4. FAQ Page (Relevan dengan TKA)
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: `Apa itu Program Les Privat TKA di LPS Education?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "Program ini dirancang khusus untuk mendalami materi Tes Kemampuan Akademik (Matematika, Fisika, Kimia, Biologi, Ekonomi, Geografi, dll) guna persiapan ujian sekolah atau seleksi lanjutan.",
            },
          },
          {
            "@type": "Question",
            name: `Apakah bisa memilih mata pelajaran tertentu saja?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ya, sistem kami fleksibel. Anda bisa memilih fokus pada mata pelajaran yang dirasa sulit atau ingin dimaksimalkan nilainya (misal: hanya Matematika dan Fisika).",
            },
          },
          {
            "@type": "Question",
            name: "Siapa pengajar untuk program TKA?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Tutor kami adalah lulusan dan mahasiswa dari universitas ternama (UI, ITB, UGM) yang menguasai materi akademik secara mendalam dan teknik pengajaran yang efektif.",
            },
          },
          {
            "@type": "Question",
            name: `Apakah guru bisa datang ke rumah di ${displayCity}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Ya, kami melayani Les Privat Guru Datang ke Rumah (Offline) di wilayah ${displayCity}, serta opsi Privat Online Interaktif untuk jangkauan lebih luas.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="lps-education-tka-kota-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
        strategy="beforeInteractive"
      />
      <HeroTKA city={displayCity} />
      <StudentChallengeTKA city={displayCity} />
      <KurikulumTKA city={displayCity} />
      <ProgramTKA city={displayCity} />
      <KeunggulanLps />
      <VisiEndMisiLps />
      <ProgramBelajarLps />
      <FiturDanLayanan />
      <VideoKarantina />
      <ProfileTutor city={displayCity} />
      <UnivPengajarLps />
      <AlumniLpsNew city={displayCity} />
      <FomoTicker namaWilayah={displayCity} namaProgram="TKA" />
      <GaleryBelajarSiswa />
      <SuccessStory cityProp={displayCity} />
      <MateriUTBK />
      <GalleryAlumni cityProp={displayCity} />
      <ListSiswaLPS />
    </>
  );
}
