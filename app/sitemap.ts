import { MetadataRoute } from "next";

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL || "https://lesprivatsnbt.com";
const API_BASE = "https://emsifa.github.io/api-wilayah-indonesia/api";

type Province = { id: string; name: string };
type Regency = { id: string; province_id: string; name: string };
type District = { id: string; regency_id: string; name: string };
type Village = { id: string; district_id: string; name: string };

const slugify = (name: string) => {
  return name
    .toLowerCase()
    .replace(/^(kota|kabupaten)\s+/, "")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
};

// --- 1. Generate Sitemap Index (Memecah berdasarkan Provinsi) ---
export async function generateSitemaps() {
  try {
    const res = await fetch(`${API_BASE}/provinces.json`);
    const provinces: Province[] = await res.json();

    return provinces.map((prov) => ({ id: prov.id }));
  } catch (error) {
    console.error("Gagal fetch provinsi:", error);
    return [];
  }
}

// --- 2. Generate Isi Sitemap per Provinsi ---
export default async function sitemap({
  id,
}: {
  id: string;
}): Promise<MetadataRoute.Sitemap> {
  const sitemapEntries: MetadataRoute.Sitemap = [];

  try {
    const regenciesRes = await fetch(`${API_BASE}/regencies/${id}.json`);
    const regencies: Regency[] = await regenciesRes.json();

    await Promise.all(
      regencies.map(async (regency) => {
        const regencySlug = slugify(regency.name);

        // 1. Push URL Kota
        sitemapEntries.push({
          url: `${BASE_URL}/bimbel-les-private/${regencySlug}`,
          lastModified: new Date(),
          changeFrequency: "weekly",
          priority: 0.9,
        });

        // B. Fetch KECAMATAN berdasarkan ID Kota
        const districtsRes = await fetch(
          `${API_BASE}/districts/${regency.id}.json`
        );
        const districts: District[] = await districtsRes.json();

        // Loop setiap Kecamatan
        await Promise.all(
          districts.map(async (district) => {
            const districtSlug = slugify(district.name);

            // 2. Push URL Kecamatan
            sitemapEntries.push({
              url: `${BASE_URL}/bimbel-les-private/${regencySlug}/${districtSlug}`,
              lastModified: new Date(),
              changeFrequency: "weekly",
              priority: 0.8,
            });

            // C. Fetch KELURAHAN berdasarkan ID Kecamatan
            const villagesRes = await fetch(
              `${API_BASE}/villages/${district.id}.json`
            );
            const villages: Village[] = await villagesRes.json();

            // Loop setiap Kelurahan
            villages.forEach((village) => {
              const villageSlug = slugify(village.name);

              // 3. Push URL Kelurahan
              sitemapEntries.push({
                url: `${BASE_URL}/bimbel-les-private/${regencySlug}/${districtSlug}/${villageSlug}`,
                lastModified: new Date(),
                changeFrequency: "monthly",
                priority: 0.7,
              });
            });
          })
        );
      })
    );

    return sitemapEntries;
  } catch (error) {
    console.error(`Gagal generate sitemap untuk provinsi ${id}:`, error);
    return [];
  }
}
