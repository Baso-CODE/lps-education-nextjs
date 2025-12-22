// app/sitemap.ts

import { MetadataRoute } from "next";

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL || "https://lesprivatsnbt.com";

// Tipe data dari API emsifa
type Province = {
  id: string;
  name: string;
};

type Regency = {
  id: string;
  province_id: string;
  name: string;
};

const slugifyCity = (cityName: string) => {
  return cityName
    .toLowerCase()
    .replace(/^(kota|kabupaten)\s+/, "")
    .replace(/\s+/g, "-");
};

// Fungsi untuk mengambil seluruh kota di Indonesia
async function getAllIndonesianCities() {
  try {
    // 1. Ambil data semua provinsi
    const provincesRes = await fetch(
      "https://emsifa.github.io/api-wilayah-indonesia/api/provinces.json"
    );
    const provinces: Province[] = await provincesRes.json();

    // 2. Ambil data kota dari setiap provinsi secara paralel (Promise.all)
    const citiesPromises = provinces.map(async (province) => {
      const regenciesRes = await fetch(
        `https://emsifa.github.io/api-wilayah-indonesia/api/regencies/${province.id}.json`
      );
      return (await regenciesRes.json()) as Regency[];
    });

    const citiesArrays = await Promise.all(citiesPromises);

    const allCities = citiesArrays.flat();

    const slugs = allCities.map((city) => slugifyCity(city.name));

    return slugs;
  } catch (error) {
    console.error("Gagal mengambil data wilayah:", error);
    // Fallback data jika API error
    return ["jakarta-selatan", "bandung", "surabaya", "medan"];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const citySlugs = await getAllIndonesianCities();

  // Generate URL Dinamis
  const cityRoutes: MetadataRoute.Sitemap = citySlugs.map((slug) => ({
    url: `${BASE_URL}/bimbel-les-private/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  // URL Statis Utama
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
  ];

  return [...staticRoutes, ...cityRoutes];
}
