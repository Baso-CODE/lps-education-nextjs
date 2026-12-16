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

// --- GENERATE METADATA (SEO SIMAK UI - KECAMATAN) ---
export async function generateMetadata({
  params,
}: {
  params: Promise<{ kotaKabSlug: string; kecamatanSlug: string }>;
}): Promise<Metadata> {
  const { kotaKabSlug, kecamatanSlug } = await params;

  const nameKotaKab = formatSlugToTitle(kotaKabSlug);
  const nameKecamatan = formatSlugToTitle(kecamatanSlug);

  const fullName = `${nameKecamatan}, ${nameKotaKab}`;

  const canonicalUrl = `${baseUrl}/les-private/simak-ui/${kotaKabSlug}/${kecamatanSlug}`;

  const title = `Les Privat SIMAK UI di ${nameKecamatan}, ${nameKotaKab} Terbaik - Lolos S1 KKI & Pascasarjana`;

  const description = `Pusat Les Privat SIMAK UI di ${nameKecamatan}, ${nameKotaKab}. Guru Alumni UI datang ke rumah. Bimbingan intensif S1 Reguler, Paralel, KKI, S2 & Spesialis.`;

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
    `Les Privat ${prog} ${nameKecamatan}`,
    `Bimbel ${prog} ${nameKecamatan}`,
    `Les Privat ${prog} ${nameKotaKab}`,
  ]);

  const keywords = [
    `LPS Education ${nameKecamatan}`,
    `Guru Privat SIMAK UI ${nameKecamatan}`,
    `Les Masuk UI ${nameKecamatan}`,
    `Bimbel SIMAK UI ${nameKecamatan} ${nameKotaKab}`,
    `Les Privat KKI UI ${nameKecamatan}`,
    ...dynamicKeywords,
    `Guru Les Datang ke Rumah ${nameKecamatan}`,
  ];

  const ogTitle = `Bimbel & Les Privat SIMAK UI ${nameKecamatan}, ${nameKotaKab} - Jaminan Kualitas`;
  const ogDescription = `Solusi lulus SIMAK UI 2025 di ${nameKecamatan}. Program S1, KKI, S2 & Spesialis. Tutor Anak UI asli siap membimbing ke rumah.`;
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
          alt: `Les Privat SIMAK UI LPS Education ${fullName}`,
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
export default async function SimakUiPageKecamatan(props: {
  params: Promise<{ kotaKabSlug: string; kecamatanSlug: string }>;
}) {
  const { kotaKabSlug, kecamatanSlug } = await props.params;

  const formattedKotaKab = formatSlugToTitle(kotaKabSlug);
  const formattedKecamatan = formatSlugToTitle(kecamatanSlug);

  const displayLocation = `${formattedKecamatan}, ${formattedKotaKab}`;

  const canonicalUrl = `${baseUrl}/les-private/simak-ui/${kotaKabSlug}/${kecamatanSlug}`;
  const parentUrl = `${baseUrl}/les-private/simak-ui/${kotaKabSlug}`;

  const titlePage = `Les Privat SIMAK UI ${formattedKecamatan} (${formattedKotaKab}) Terbaik`;
  const descPage = `Program intensif persiapan SIMAK UI (S1 Reguler/Paralel, KKI, Pascasarjana) di wilayah ${displayLocation}. Materi lengkap dengan pengajar Alumni UI.`;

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
              "@id": `${baseUrl}/les-private/simak-ui`,
              name: "Program SIMAK UI",
            },
          },
          {
            "@type": "ListItem",
            position: 3,
            item: {
              "@id": parentUrl,
              name: `Les Privat SIMAK UI ${formattedKotaKab}`,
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
          name: `Jasa Les Privat SIMAK UI di ${displayLocation}`,
          provider: { "@id": `${baseUrl}#organization` },
          serviceType: "Bimbingan Belajar Masuk Universitas Indonesia",
          areaServed: displayLocation,
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
        },
      },

      // 4. FAQ Page (Localized for SIMAK UI)
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: `Apakah guru les privat SIMAK UI bisa datang ke rumah di ${formattedKecamatan}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Ya, kami melayani Les Privat Guru Datang ke Rumah untuk persiapan SIMAK UI di seluruh area ${formattedKecamatan}, ${formattedKotaKab} dan sekitarnya.`,
            },
          },
          {
            "@type": "Question",
            name: `Apakah tersedia program untuk SIMAK UI Kelas Internasional (KKI)?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "Tentu. Kami memiliki tim pengajar khusus (bilingual) untuk persiapan SIMAK KKI dengan materi SJT, Math for Natural/Social Sciences, dan TOEFL/IELTS.",
            },
          },
          {
            "@type": "Question",
            name: `Siapa yang akan mengajar di ${formattedKecamatan}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "Tutor kami adalah Alumni Universitas Indonesia (UI) dan Mahasiswa Berprestasi UI yang berdomisili atau siap mengajar di area Anda.",
            },
          },
          {
            "@type": "Question",
            name: `Bagaimana tingkat kelulusan siswa LPS Education di SIMAK UI?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Setiap tahun puluhan siswa kami berhasil lolos ke UI melalui jalur SIMAK, baik S1 Reguler, KKI, maupun Pascasarjana, berkat strategi belajar yang spesifik dan latihan soal prediksi.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <Script
        id="lps-education-simakui-kecamatan-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
        strategy="beforeInteractive"
      />
      {/* Hero menerima lokasi spesifik: "Kecamatan, Kota" */}
      <HeroSIMAKUI city={displayLocation} csNumber="6281311778441" />
      <TesDanFaktaSIMAKUI city={displayLocation} />
      <KurikulumSimakUI city={displayLocation} />
      <FasilitasSimakUI city={displayLocation} />
      <PaketBelajarSimakUI city={displayLocation} />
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
      <ListSiswaLPS />\
      <FomoTicker namaWilayah={displayLocation} namaProgram="Simak UI & KKI" />
    </>
  );
}
