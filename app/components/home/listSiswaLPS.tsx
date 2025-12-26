import { DATA_SISWA } from "@/app/lib/data/listSiswa";

export default function ListSiswaLPS() {
  return (
    <section className="py-16 md:py-20 font-poppins bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="container-all mx-auto">
        <div className="mb-8 md:mb-10">
          <h2 className=" text-xl md:text-2xl font-bold text-slate-900 dark:text-white uppercase tracking-tight font-poppins mb-3">
            Alumni{" "}
            <span className="text-orange-600 dark:text-orange-500">
              LPS Education
            </span>
          </h2>

          <p className="text-slate-800 dark:text-slate-300 text-sm md:text-base max-w-4xl leading-relaxed">
            Terbukti membantu siswa lolos{" "}
            <span className="font-bold text-orange-600 dark:text-orange-500">
              Kedokteran dan PTN Favorit
            </span>
            . Sekarang saatnya untuk Kamu!
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl shadow-slate-200 dark:shadow-slate-900/30 overflow-hidden border border-slate-100 dark:border-slate-700 transition-colors">
          <div className="overflow-x-auto">
            <table className="w-full min-w-150 text-left border-collapse">
              <thead>
                <tr className="bg-linear-to-r from-orange-600 to-orange-500 text-white uppercase text-sm font-poppins tracking-wider">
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

              <tbody className="text-slate-800 dark:text-slate-200 text-sm md:text-base divide-y divide-slate-100 dark:divide-slate-700">
                {DATA_SISWA.map((student, index) => (
                  <tr
                    key={index}
                    className="group transition-colors duration-200 hover:bg-orange-50/50 dark:hover:bg-orange-900/10 even:bg-slate-50/50 dark:even:bg-slate-800/50"
                  >
                    <td className="px-4 py-2 text-center font-bold text-orange-600 dark:text-orange-400 group-hover:text-orange-700 dark:group-hover:text-orange-300">
                      {index + 1}
                    </td>

                    <td className="px-4 py-2 text-sm md:text-md  group-hover:text-slate-900 dark:group-hover:text-white">
                      {student.name}
                    </td>

                    <td className="px-4 py-2 text-slate-500 text-sm md:text-md dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-300">
                      {student.school}
                    </td>
                    <td className="px-4 py-2">
                      <span className="inline-block px-3 text-sm md:text-md py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300   font-semibold">
                        {student.major}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 flex items-center gap-3 bg-orange-50 dark:bg-orange-900/10 p-4 rounded-xl border border-orange-100 dark:border-orange-800/50 max-w-auto">
          <div className="shrink-0 w-10 h-10 bg-orange-100 dark:bg-orange-900/50 rounded-full flex items-center justify-center text-orange-600 dark:text-orange-400 text-xl font-bold">
            !
          </div>
          <p className="text-slate-700 dark:text-slate-300 text-sm md:text-base font-medium">
            Terbukti membantu siswa lolos Kedokteran dan PTN Favorit,{" "}
            <span className="font-bold text-orange-600 dark:text-orange-400">
              Sekarang saatnya giliran Kamu!
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
