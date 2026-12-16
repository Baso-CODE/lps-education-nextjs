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

// --- GENERATE METADATA (SEO MAHASISWA - KECAMATAN) ---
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

  const canonicalUrl = `${baseUrl}/les-private/mahasiswa/${kotaKabSlug}/${kecamatanSlug}`;

  // Title: Menargetkan mahasiswa di kecamatan spesifik
  const title = `Les Privat Mahasiswa di ${nameKecamatan}, ${nameKotaKab} - Bantu Skripsi & IPK`;

  // Description: Solusi lokal untuk masalah akademik
  const description = `Jasa Les Privat Mahasiswa di ${nameKecamatan}, ${nameKotaKab}. Bimbingan Mata Kuliah, Skripsi, Tesis, & Olah Data Statistik. Tutor Dosen/Praktisi datang ke kost/rumah.`;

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
    `Les Privat ${prog} ${nameKecamatan}`,
    `Bimbingan ${prog} ${nameKecamatan}`,
    `Les Privat ${prog} ${nameKotaKab}`,
  ]);

  const keywords = [
    `LPS Education ${nameKecamatan}`,
    `Jasa Bimbingan Skripsi ${nameKecamatan}`,
    `Les Privat Mata Kuliah ${nameKecamatan}`,
    `Guru Privat Mahasiswa ${nameKecamatan} ${nameKotaKab}`,
    `Bantuan Olah Data Statistik ${nameKecamatan}`,
    ...dynamicKeywords,
    `Tutor Datang ke Kost ${nameKecamatan}`,
  ];

  const ogTitle = `Les Privat Mahasiswa ${nameKecamatan}, ${nameKotaKab} - Solusi IPK & Skripsi`;
  const ogDescription = `Butuh bantuan mata kuliah sulit atau skripsi macet di ${nameKecamatan}? LPS Education siap membantu dengan tutor ahli S2/S3.`;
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
          alt: `Program Les Privat Mahasiswa LPS Education ${fullName}`,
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
export default async function MahasiswaPageKecamatan(props: {
  params: Promise<{ kotaKabSlug: string; kecamatanSlug: string }>;
}) {
  const { kotaKabSlug, kecamatanSlug } = await props.params;

  const formattedKotaKab = formatSlugToTitle(kotaKabSlug);
  const formattedKecamatan = formatSlugToTitle(kecamatanSlug);

  const displayLocation = `${formattedKecamatan}, ${formattedKotaKab}`;

  const canonicalUrl = `${baseUrl}/les-private/mahasiswa/${kotaKabSlug}/${kecamatanSlug}`;
  const parentUrl = `${baseUrl}/les-private/mahasiswa/${kotaKabSlug}`;

  const titlePage = `Les Privat Mahasiswa ${formattedKecamatan} (${formattedKotaKab}) Terbaik`;
  const descPage = `Layanan pendampingan akademik profesional untuk mahasiswa S1/S2 di wilayah ${displayLocation}. Solusi atasi mata kuliah sulit, persiapan ujian semester, hingga penyelesaian tugas akhir.`;

  // JSON-LD untuk SEO Rich Snippets (Schema.org)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      // 1. Breadcrumb List (4 Level: Home > Mahasiswa > Kota > Kecamatan)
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
              "@id": parentUrl, // Link ke halaman Kota Induk
              name: `Les Privat Mahasiswa ${formattedKotaKab}`,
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
        areaServed: [formattedKecamatan, formattedKotaKab],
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
          name: `Jasa Les Privat Mahasiswa di ${displayLocation}`,
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Bimbingan Belajar Universitas & Skripsi",
          areaServed: displayLocation,
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
        },
      },

      // 4. FAQ Page (Localized for Students)
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: `Apakah tutor bisa datang ke kost/apartemen di ${formattedKecamatan}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Ya, kami menyediakan layanan Guru Privat Datang ke Lokasi (Rumah/Kost/Apartemen) di seluruh area ${formattedKecamatan}, ${formattedKotaKab} dengan jadwal fleksibel.`,
            },
          },
          {
            "@type": "Question",
            name: `Apakah menyediakan bimbingan Skripsi/Tesis?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ya, kami memiliki program khusus pendampingan Skripsi/Tesis mulai dari pencarian judul, penyusunan proposal, olah data statistik (SPSS, Eviews, dll), hingga revisi bab pembahasan.",
            },
          },
          {
            "@type": "Question",
            name: `Mata kuliah apa saja yang bisa dibimbing?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "Kami melayani hampir semua mata kuliah dasar dan jurusan, seperti: Kalkulus, Fisika Dasar, Kimia, Akuntansi, Statistika, Mekanika Teknik, Algoritma Pemrograman, Kedokteran Dasar, dan lain-lain.",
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
        id="lps-education-mahasiswa-kecamatan-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
        strategy="beforeInteractive"
      />
      <HeroMahasiswa city={displayLocation} csNumber="6285887562039" />
      <InfoProgramMahasiswa city={displayLocation} />
      <LayananLPSMahasiswa city={displayLocation} />
      <PaketBelajarMahasiswa city={displayLocation} />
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
      <FomoTicker namaWilayah={displayLocation} namaProgram="Mahasiswa" />
    </>
  );
}
