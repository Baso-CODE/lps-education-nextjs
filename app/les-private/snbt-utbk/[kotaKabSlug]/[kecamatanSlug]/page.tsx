import AlumniLpsNew from "@/app/components/home/alumni";
import GaleryBelajarSiswa from "@/app/components/home/galeryBelajarSiswa";
import GalleryAlumni from "@/app/components/home/galleryAlumni";
import ListSiswaLPS from "@/app/components/home/listSiswaLPS";
import MateriUTBK from "@/app/components/home/materiUTBK";
import ProfileTutor from "@/app/components/home/profileTutor";
import SuccessStory from "@/app/components/home/successStory";
import UnivPengajarLps from "@/app/components/home/univPengajar";
import VideoKarantina from "@/app/components/home/videoKarantina";
import HeroUTBK from "@/app/components/utbk-snbt/heroUTBK";
import MataPelajaranLPS from "@/app/components/utbk-snbt/mataPelajaranLPS";
import PerbedaanSNBPdanSNBT from "@/app/components/utbk-snbt/perbedaanSNBPUTBK";
import TigaJalurMasukPTN from "@/app/components/utbk-snbt/tigaJalurMasukPTN";
import { baseUrl } from "@/app/utils/config";
import { formatSlugToTitle } from "@/app/utils/formatSlugName";
import { Metadata } from "next";
import Script from "next/script";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ kotaKabSlug: string; kecamatanSlug: string }>;
}): Promise<Metadata> {
  const { kotaKabSlug, kecamatanSlug } = await params;

  const nameKotaKab = formatSlugToTitle(kotaKabSlug);
  const nameKecamatan = formatSlugToTitle(kecamatanSlug);

  const canonicalUrl = `${baseUrl}/les-private/cpns/${kotaKabSlug}/${kecamatanSlug}`;

  const title = `Les Privat CPNS di ${nameKecamatan}, ${nameKotaKab} & Kedinasan - SKD SKB CAT | LPS Education`;

  const description = `Pusat Les Privat CPNS & Sekolah Kedinasan di ${nameKecamatan}, ${nameKotaKab}. Guru datang ke rumah & Online. Bimbingan intensif SKD (TWK, TIU, TKP) & SKB CAT. Lulus CASN, STAN, IPDN.`;

  const programs = [
    "CPNS",
    "Sekolah Kedinasan",
    "PPPK",
    "CASN",
    "STAN",
    "IPDN",
    "STIS",
    "SKD",
    "SKB",
  ];

  const dynamicKeywords = programs.flatMap((prog) => [
    `Les Privat ${prog} ${nameKecamatan}`,
    `Bimbel ${prog} ${nameKecamatan}`,
    `Les Privat ${prog} ${nameKotaKab}`,
  ]);

  const keywords = [
    `LPS Education ${nameKecamatan}`,
    `Guru Privat CPNS ${nameKecamatan}`,
    `Les Privat CPNS ${nameKecamatan} ${nameKotaKab}`,
    `Bimbingan Belajar CPNS di ${nameKecamatan}`,
    ...dynamicKeywords,
    `Tryout CAT CPNS ${nameKecamatan}`,
  ];

  const ogTitle = `Bimbel CPNS ${nameKecamatan}, ${nameKotaKab} - Lulus SKD & SKB CAT`;
  const ogDescription = `Solusi lulus tes CPNS di ${nameKecamatan}, ${nameKotaKab}. Materi terupdate TWK, TIU, TKP. Tutor Praktisi ASN siap membimbing ke rumah.`;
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
          alt: `Les Privat CPNS LPS Education ${nameKecamatan} ${nameKotaKab}`,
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
export default async function CpnsPageKecamatan(props: {
  params: Promise<{ kotaKabSlug: string; kecamatanSlug: string }>;
}) {
  const { kotaKabSlug, kecamatanSlug } = await props.params;

  const formattedKotaKab = formatSlugToTitle(kotaKabSlug);
  const formattedKecamatan = formatSlugToTitle(kecamatanSlug);

  const displayLocation = `${formattedKecamatan}, ${formattedKotaKab}`;

  const canonicalUrl = `${baseUrl}/les-private/cpns/${kotaKabSlug}/${kecamatanSlug}`;
  const parentUrl = `${baseUrl}/les-private/cpns/${kotaKabSlug}`;

  const titlePage = `Les Privat CPNS ${formattedKecamatan} (${formattedKotaKab}) & Kedinasan Terbaik`;
  const descPage = `Program intensif persiapan CPNS, PPPK, dan Sekolah Kedinasan di wilayah ${displayLocation}. Materi lengkap TWK, TIU, TKP dengan pengajar praktisi ASN.`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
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
              "@id": `${baseUrl}/les-private/cpns`,
              name: "Program CPNS",
            },
          },
          {
            "@type": "ListItem",
            position: 3,
            item: {
              "@id": parentUrl, // Link ke halaman Kota Induk
              name: `Les Privat CPNS ${formattedKotaKab}`,
            },
          },
          {
            "@type": "ListItem",
            position: 4,
            item: {
              "@id": canonicalUrl, // Halaman saat ini
              name: `Kec. ${formattedKecamatan}`,
            },
          },
        ],
      },
      // 2. LocalBusiness (Area Served lebih spesifik)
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
          name: `Jasa Les Privat CPNS di ${displayLocation}`,
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Kursus Persiapan Tes CPNS & ASN",
          areaServed: displayLocation,
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
        },
      },
      // 4. FAQ Page (Localized)
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: `Apakah guru les privat bisa datang ke rumah di ${formattedKecamatan}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Ya, kami melayani Les Privat Guru Datang ke Rumah untuk seluruh area ${formattedKecamatan}, ${formattedKotaKab} dan sekitarnya.`,
            },
          },
          {
            "@type": "Question",
            name: `Apa saja materi les CPNS yang diajarkan?`,
            acceptedAnswer: {
              "@type": "Answer",
              text:
                "Materi lengkap mencakup Seleksi Kompetensi Dasar (SKD): TWK, TIU, TKP, dan persiapan Seleksi Kompetensi Bidang (SKB).",
            },
          },
          {
            "@type": "Question",
            name: `Bagaimana sistem jadwal belajarnya?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Jadwal sangat fleksibel. Siswa di ${formattedKecamatan} dapat menentukan sendiri waktu belajar yang diinginkan (Pagi, Siang, Sore, atau Malam) termasuk akhir pekan.`,
            },
          },
          {
            "@type": "Question",
            name: "Apakah program ini juga untuk masuk STAN/IPDN?",
            acceptedAnswer: {
              "@type": "Answer",
              text:
                "Benar. Program ini mencakup persiapan tes masuk Sekolah Kedinasan (STAN, IPDN, STIS, dll) karena materi ujiannya (SKD) sama dengan CPNS.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="lps-education-cpns-kecamatan-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        strategy="beforeInteractive"
      />
      <HeroUTBK city={displayLocation} />
      <TigaJalurMasukPTN />
      <MataPelajaranLPS />
      <PerbedaanSNBPdanSNBT />
      <VideoKarantina />
      <ProfileTutor />
      <UnivPengajarLps />
      <AlumniLpsNew />
      <GaleryBelajarSiswa />
      {/* <TestimoniWaSlider /> */}
      <SuccessStory />
      <MateriUTBK />
      <GalleryAlumni />
      <ListSiswaLPS />
    </>
  );
}
