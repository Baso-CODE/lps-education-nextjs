const videoData = [
  {
    id: "-VbHUqZlqco",
    title: "Supercamp UTBK SNBT – Depok",
    location: "Depok",
    description: (
      <>
        Suasana belajar intensif di <strong>Supercamp UTBK SNBT Depok</strong>.
        Program ini dirancang untuk membantu siswa mempersiapkan diri menghadapi{" "}
        <strong>UTBK SNBT dan masuk PTN impian</strong> melalui pendalaman
        materi, tryout rutin, dan bimbingan dari mentor berpengalaman.
      </>
    ),
  },
  {
    id: "hJ8F0h2PMXw",
    title: "Supercamp UTBK SNBT – Jogja",
    location: "Yogyakarta",
    description: (
      <>
        Dokumentasi kegiatan <strong>Supercamp UTBK SNBT di Yogyakarta</strong>,
        tempat siswa menjalani pembelajaran intensif dengan sistem asrama penuh
        dukungan mentor profesional. Fokus pada strategi lolos{" "}
        <strong>PTN favorit</strong> dengan pembelajaran yang menyenangkan.
      </>
    ),
  },
];

export default function VideoKarantina() {
  return (
    <section className="w-full container-all ">
      <div className=" mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="font-poppins text-xl md:text-3xl font-bold text-slate-800 uppercase tracking-tight mb-4">
            Belajar Menjadi Lebih Seru Bersama{" "}
            <span className="text-orange-600">LPS Education</span>
          </h2>
          <p className="font-poppins text-slate-600 text-sm md:text-base max-w-3xl mx-auto leading-relaxed">
            Saksikan bagaimana program <strong>Les Privat & Bimbel OSN</strong>{" "}
            membantu siswa di seluruh Indonesia meraih prestasi terbaik! Dua
            video berikut menampilkan suasana pembelajaran interaktif dan
            semangat belajar yang tinggi.
          </p>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {videoData.map((video) => (
            <div
              key={video.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 group"
            >
              {/* Container Iframe Responsif */}
              <div className="aspect-video w-full overflow-hidden">
                <iframe
                  className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                  src={`https://www.youtube.com/embed/${video.id}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                ></iframe>
              </div>

              {/* Konten Teks */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-orange-100 text-orange-600 text-xs font-bold rounded-full uppercase">
                    {video.location}
                  </span>
                </div>
                <h3 className="font-poppins text-lg md:text-xl font-bold text-slate-800 mb-3 group-hover:text-orange-600 transition-colors">
                  {video.title}
                </h3>
                <div className="font-poppins text-sm text-slate-600 leading-relaxed">
                  {video.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
