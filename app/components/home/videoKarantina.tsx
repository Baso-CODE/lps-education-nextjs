import Script from "next/script";

const videoData = [
  {
    id: "-VbHUqZlqco",
    title: "Supercamp UTBK SNBT – Depok",
    location: "Depok",
    seoDescription:
      "Suasana belajar intensif di Supercamp UTBK SNBT Depok. Program persiapan masuk PTN impian dengan mentor berpengalaman.",
    description: (
      <>
        Suasana belajar intensif di <strong>Supercamp UTBK SNBT Depok</strong>.
        Program ini dirancang untuk membantu siswa mempersiapkan diri menghadapi{" "}
        <strong>UTBK SNBT dan masuk PTN impian</strong> melalui pendalaman
        materi, tryout rutin, dan bimbingan dari mentor berpengalaman.
      </>
    ),
    uploadDate: "2025-07-29T08:00:00+07:00",
  },
  {
    id: "hJ8F0h2PMXw",
    title: "Supercamp UTBK SNBT – Jogja",
    location: "Yogyakarta",
    seoDescription:
      "Dokumentasi kegiatan Supercamp UTBK SNBT di Yogyakarta. Pembelajaran intensif sistem asrama untuk lolos PTN Favorit.",
    description: (
      <>
        Dokumentasi kegiatan <strong>Supercamp UTBK SNBT di Yogyakarta</strong>,
        tempat siswa menjalani pembelajaran intensif dengan sistem asrama penuh
        dukungan mentor profesional. Fokus pada strategi lolos{" "}
        <strong>PTN favorit</strong> dengan pembelajaran yang menyenangkan.
      </>
    ),
    uploadDate: "2025-08-21T08:00:00+07:00",
  },
];

export default function VideoKarantina() {
  const jsonLd = videoData.map((video) => ({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.seoDescription,

    thumbnailUrl: [
      `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`,
      `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`,
    ],
    uploadDate: video.uploadDate,
    embedUrl: `https://www.youtube.com/embed/${video.id}`,
    contentUrl: `https://www.youtube.com/watch?v=${video.id}`,
  }));

  return (
    <>
      <Script
        id="video-json-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
        strategy="beforeInteractive"
      />
      <section className="w-full container-all font-poppins transition-colors bg-white dark:bg-slate-900 duration-300">
        <div className="mx-auto">
          {/* Header Section */}
          <div className="text-center mb-12">
            <h2 className="font-poppins text-xl md:text-2xl font-bold text-slate-800 dark:text-white uppercase tracking-tight mb-4">
              Belajar Menjadi Lebih Seru Bersama{" "}
              <span className="text-orange-600 dark:text-orange-500">
                LPS Education
              </span>
            </h2>
            <p className="font-poppins text-slate-700 dark:text-slate-300 text-md md:text-base max-w-3xl mx-auto leading-normal">
              Saksikan bagaimana program{" "}
              <strong>Les Privat & Bimbel OSN</strong> membantu siswa di seluruh
              Indonesia meraih prestasi terbaik! Dua video berikut menampilkan
              suasana pembelajaran interaktif dan semangat belajar yang tinggi.
            </p>
          </div>

          {/* Video Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {videoData.map((video) => (
              <div
                key={video.id}
                className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-700 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group">
                {/* Container Iframe Responsif */}
                <div className="aspect-video w-full overflow-hidden">
                  <iframe
                    className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                    src={`https://www.youtube.com/embed/${video.id}`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"></iframe>
                </div>

                {/* Konten Teks */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-xs font-bold rounded-full uppercase">
                      {video.location}
                    </span>
                  </div>
                  <h3 className="font-poppins text-lg md:text-xl font-bold text-slate-800 dark:text-white mb-3 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                    {video.title}
                  </h3>
                  <div className="font-poppins text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {video.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
