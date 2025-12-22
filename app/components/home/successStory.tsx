import Image from "next/image";
import LinkNext from "next/link";

interface SuccessStoryProps {
  cityProp?: string;
}

export default function SuccessStory({ cityProp }: SuccessStoryProps) {
  const successStories = [
    { image: "/images/success-story/testimoni-1.webp" },
    { image: "/images/success-story/testimoni-2.webp" },
    { image: "/images/success-story/testimoni-3.webp" },
    { image: "/images/success-story/testimoni-4.webp" },
    { image: "/images/success-story/testimoni-5.webp" },
    { image: "/images/success-story/testimoni-6.webp" },
    { image: "/images/success-story/testimoni-7.webp" },
    { image: "/images/success-story/testimoni-8.webp" },
    { image: "/images/success-story/testimoni-9.webp" },
    { image: "/images/success-story/testimoni-10.webp" },
    { image: "/images/success-story/testimoni-11.webp" },
    { image: "/images/success-story/testimoni-12.webp" },
  ];

  return (
    <section className="py-[5vh] bg-white dark:bg-slate-900 container-all transition-colors duration-300">
      <div className="mx-auto">
        {/* Header Section */}
        <div className="flex items-center justify-between gap-8 mb-6 md:mb-10">
          <div className="flex items-center gap-4 md:gap-10">
            <h2 className="text-[1.2rem] lg:text-[1.4rem] font-bold uppercase text-slate-800 font-poppins tracking-tight dark:text-white">
              Success Story
            </h2>
            <p className="hidden md:block max-w-[75%] text-slate-800 dark:text-gray-100 font-poppins text-md leading-relaxed">
              Temukan kisah inspiratif para alumni{" "}
              <span className="text-orange-500 font-bold">LPS Education</span>{" "}
              yang telah mencapai impian mereka di kampus-kampus ternama.
            </p>
          </div>
          <LinkNext
            href="/testimoni-lps#success-story"
            className="inline-block px-4 py-2 md:px-8 md:py-3 text-sm md:text-base font-bold text-white bg-orange-500 hover:bg-orange-600 rounded-lg transition-all duration-300 shadow-lg shadow-orange-500/20 whitespace-nowrap"
          >
            More
          </LinkNext>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-2 md:grid-cols-3  gap-4 ">
          {successStories.map((item, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-2xl bg-white border border-slate-100 transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_20px_40px_rgba(0,0,0,0.1)] hover:border-orange-200"
            >
              {/* Image Box */}
              <div className="overflow-hidden bg-slate-50 flex justify-center items-center">
                <Image
                  src={item.image}
                  alt={`Testimoni LPS Education ${cityProp || ""}`}
                  width={400}
                  height={500}
                  className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
