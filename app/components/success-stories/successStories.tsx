import { getSuccessStory, SuccessStory } from "@/api/getAllSuccessStorires";
import { secureImageUrl } from "@/utils/secureImageUrl";
import Image from "next/image";

export default async function SuccessStoriesAll() {
  let dataSuccessStory: SuccessStory[] = [];

  try {
    const result = await getSuccessStory();

    // Validasi tipe data yang ketat tanpa menggunakan 'any'
    if (Array.isArray(result)) {
      dataSuccessStory = result;
    } else if (
      result !== null &&
      typeof result === "object" &&
      "data" in result
    ) {
      const response = result as { data: SuccessStory[] };
      if (Array.isArray(response.data)) {
        dataSuccessStory = response.data;
      }
    }
  } catch (error) {
    console.error("Error fetching success stories:", error);
  }

  return (
    <section id="success-story" className=" container-all">
      <div className="mt-[5vh] mb-8  overflow-hidden px-4 md:px-0 ">
        {/* Header: menggantikan .succesStory-lps-header */}
        <div className="mb-3">
          <h2 className="text-start font-bold text-[1.2rem] lg:text-[1.4rem] text-gray-800 font-poppins">
            Success Stories
          </h2>
        </div>

        <p className="mb-6 text-gray-700">
          Setiap foto ini punya kisah sendiri, bukti nyata kalau bimbingan kami
          mendampingi kamu sampai dengan lolos PTN.
        </p>

        {/* Image Gallery: menggantikan .alumnilPS-images-grid & media queries-nya */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mb-7.5 p-0 list-none">
          {dataSuccessStory.map((item) => (
            <div key={item.id} className="relative w-full aspect-square">
              <Image
                src={secureImageUrl(item.link_image)}
                alt={`Kisah Sukses ${item.name} lolos ${item.jalurMasukPTN}`}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="rounded-lg object-cover shadow-[0_4px_8px_rgba(0,0,0,0.1)]"
              />
            </div>
          ))}
        </div>

        <p className="mt-6 text-gray-700">
          Dan masih banyak lagi kisah sukses yang terus bertambah setiap
          tahunnya, membuktikan komitmen kami dalam mengantar siswa lolos ke
          Kedokteran dan berbagai Program Studi unggulan di PTN Favorit impian
          Anda! ...
        </p>
      </div>
    </section>
  );
}
