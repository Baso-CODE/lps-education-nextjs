import { DATA_SISWA } from "@/app/lib/data/listSiswa";

export default function ListSiswaLPS() {
  return (
    <section className="py-16 md:py-20  font-poppins">
      <div className="container-all mx-auto ">
        {/* Header Section */}
        <div className="mb-8 md:mb-10">
          <h2 className="text-2xl  font-bold text-slate-900 uppercase tracking-tight font-poppins mb-3">
            Alumni <span className="text-orange-600">LPS Education</span>
          </h2>

          <p className="text-slate-600 text-sm md:text-base max-w-4xl leading-relaxed">
            Terbukti membantu siswa lolos{" "}
            <span className="font-bold text-orange-600">
              Kedokteran dan PTN Favorit
            </span>
            . Sekarang saatnya untuk Kamu!
          </p>
        </div>

        {/* Table Container (Card Style) */}
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200 overflow-hidden border border-slate-100">
          {/* Wrapper untuk Horizontal Scroll di Mobile */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left border-collapse">
              <thead>
                <tr className="bg-gradient-to-r from-orange-600 to-orange-500 text-white uppercase text-sm font-poppins tracking-wider">
                  <th className="px-4 py-2 font-bold border-b border-orange-700 w-16 text-center">
                    No
                  </th>
                  <th className="px-4 py-2 font-bold border-b border-orange-700">
                    Nama
                  </th>
                  <th className="px-4 py-2 font-bold border-b border-orange-700">
                    Asal Sekolah
                  </th>
                  <th className="px-4 py-2 font-bold border-b border-orange-700">
                    Jurusan / PTN
                  </th>
                </tr>
              </thead>
              <tbody className="text-slate-800 text-sm md:text-base divide-y divide-slate-100">
                {DATA_SISWA.map((student, index) => (
                  <tr
                    key={index}
                    className="group transition-colors duration-200 hover:bg-orange-50/50 even:bg-slate-50/50"
                  >
                    <td className="px-4 py-2 text-center font-bold text-orange-600 group-hover:text-orange-700">
                      {index + 1}
                    </td>
                    <td className="px-4 py-2 font-semibold group-hover:text-slate-900">
                      {student.name}
                    </td>
                    <td className="px-4 py-2 text-slate-500 group-hover:text-slate-700">
                      {student.school}
                    </td>
                    <td className="px-4 py-2">
                      <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs md:text-sm font-bold">
                        {student.major}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Text */}
        <div className="mt-8 flex items-center gap-3 bg-orange-50 p-4 rounded-xl border border-orange-100 max-w-auto">
          <div className="flex-shrink-0 w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 text-xl font-bold">
            !
          </div>
          <p className="text-slate-700 text-sm md:text-base font-medium">
            Terbukti membantu siswa lolos Kedokteran dan PTN Favorit,{" "}
            <span className="font-bold text-orange-600">
              Sekarang saatnya giliran Kamu!
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
