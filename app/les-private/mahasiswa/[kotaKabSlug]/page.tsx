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
import HeroMahasiswa from "@/app/components/mahasiswa/heroMahasiswa";
import InfoProgramMahasiswa from "@/app/components/mahasiswa/infoProgramMahasiswa";
import LayananLPSMahasiswa from "@/app/components/mahasiswa/layananLPSMahasiswa";
import PaketBelajarMahasiswa from "@/app/components/mahasiswa/paketBelajarMahasiswa";
import { baseUrl } from "@/utils/config";
import { formatSlugToTitle } from "@/utils/formatSlugName";
import { Metadata } from "next";
import Script from "next/script";

// --- GENERATE METADATA (SEO MAHASISWA) ---
export async function generateMetadata({
  params,
}: {
  params: Promise<{ kotaKabSlug: string }>;
}): Promise<Metadata> {
  const { kotaKabSlug } = await params;

  const nameKotaKab = formatSlugToTitle(kotaKabSlug);

  const canonicalUrl = `${baseUrl}/les-private/mahasiswa/${kotaKabSlug}`;

  const title = `Les Privat Mahasiswa di ${nameKotaKab} Terbaik: Bantu Skripsi, Tesis & Perbaikan IPK | LPS Education`;

  const description = `Jasa Les Privat Mahasiswa di ${nameKotaKab} untuk semua jurusan (Teknik, Ekonomi, Kedokteran, dll). Bimbingan Mata Kuliah, Skripsi, Tesis, & Olah Data. Tutor Dosen/Praktisi berpengalaman.`;

  const programs = [
    "Mahasiswa",
    "Skripsi",
    "Tesis",
    "Kalkulus",
    "Akuntansi",
    "Statistika",
    "Fisika Dasar",
    "Coding",
    "Kedokteran",
    "Teknik Sipil",
  ];

  const dynamicKeywords = programs.flatMap((prog) => [
    `Les Privat ${prog} ${nameKotaKab}`,
    `Bimbingan ${prog} ${nameKotaKab}`,
  ]);

  const keywords = [
    `LPS Education ${nameKotaKab}`,
    `Jasa Bimbingan Skripsi ${nameKotaKab}`,
    `Les Privat Mata Kuliah ${nameKotaKab}`,
    `Guru Privat Mahasiswa ${nameKotaKab}`,
    `Bantuan Olah Data Statistik ${nameKotaKab}`,
    ...dynamicKeywords,
    `Tutor ke Rumah Mahasiswa ${nameKotaKab}`,
  ];

  const ogTitle = `Les Privat Mahasiswa ${nameKotaKab} - Solusi IPK & Skripsi`;
  const ogDescription = `Butuh bantuan mata kuliah sulit atau skripsi macet di ${nameKotaKab}? LPS Education siap membantu dengan tutor ahli S2/S3.`;
  const ogImage = `${baseUrl}/images/program/program-LPS-MAHASISWA-mobile.webp`;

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
          alt: `Program Les Privat Mahasiswa LPS Education ${nameKotaKab}`,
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
export default async function MahasiswaPageKota(props: {
  params: Promise<{ kotaKabSlug: string }>;
}) {
  const { kotaKabSlug } = await props.params;
  const formattedKotaKab = formatSlugToTitle(kotaKabSlug);

  const cityPropValue = formattedKotaKab.toLowerCase().includes("kota anda")
    ? undefined
    : formattedKotaKab;

  const displayCity = cityPropValue || "Kota Anda";

  const canonicalUrl = `${baseUrl}/les-private/mahasiswa/${kotaKabSlug}`;

  // Content Text Variables
  const titlePage = `Les Privat Mahasiswa ${displayCity} - Bimbingan Mata Kuliah & Skripsi`;
  const descPage = `Layanan pendampingan akademik profesional untuk mahasiswa S1/S2 di ${displayCity}. Solusi atasi mata kuliah sulit, persiapan ujian semester, hingga penyelesaian tugas akhir.`;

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
              "@id": `${baseUrl}/les-private/mahasiswa`,
              name: "Program Mahasiswa",
            },
          },
          {
            "@type": "ListItem",
            position: 3,
            item: {
              "@id": canonicalUrl,
              name: `Les Privat Mahasiswa ${displayCity}`,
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
          name: `Jasa Les Privat Mahasiswa di ${displayCity}`,
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Bimbingan Belajar Universitas & Skripsi",
          areaServed: displayCity,
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
        },
      },

      // 4. FAQ Page (Relevan untuk Mahasiswa)
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: `Mata kuliah apa saja yang bisa dibimbing di ${displayCity}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "Kami melayani hampir semua mata kuliah dasar dan jurusan, seperti: Kalkulus, Fisika Dasar, Kimia, Akuntansi, Statistika, Mekanika Teknik, Algoritma Pemrograman, Kedokteran Dasar, dan lain-lain.",
            },
          },
          {
            "@type": "Question",
            name: `Apakah menyediakan bimbingan Skripsi/Tesis?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Ya, kami memiliki program khusus pendampingan Skripsi/Tesis mulai dari pencarian judul, penyusunan proposal, olah data statistik (SPSS, Eviews, dll), hingga revisi bab pembahasan.`,
            },
          },
          {
            "@type": "Question",
            name: "Siapa tutor yang akan mengajar?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Tutor kami adalah Dosen, Asisten Dosen, Praktisi, dan Alumni S2/S3 dari universitas ternama (UI, ITB, UGM) dengan IPK tinggi dan pengalaman mengajar di tingkat universitas.",
            },
          },
          {
            "@type": "Question",
            name: `Bisa request belajar materi spesifik untuk ujian besok?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Tentu bisa. Sistem belajar kami adalah Privat Personal, jadi materi sepenuhnya menyesuaikan kebutuhan mendesak Anda (persiapan UTS/UAS, Quiz, atau pemahaman tugas).`,
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="lps-education-mahasiswa-kota-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
        strategy="beforeInteractive"
      />
      <HeroMahasiswa city={displayCity} csNumber="6285887562039" />
      <InfoProgramMahasiswa city={displayCity} />
      <LayananLPSMahasiswa city={displayCity} />
      <PaketBelajarMahasiswa city={displayCity} />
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
      <FomoTicker namaWilayah={displayCity} namaProgram="Mahasiswa" />
    </>
  );
}
