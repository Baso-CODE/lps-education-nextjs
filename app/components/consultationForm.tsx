"use client";

import { Send } from "lucide-react";
import React, { useState } from "react";

// Daftar Kontak CS
const DUMMY_CONTACTS = [
  { name: "Kak Fani", phone: "6282258689993", role: "Admin" },
  { name: "Kak Ririn", phone: "6285774023474", role: "Admin" },
  { name: "Kak Fina", phone: "6281311778441", role: "Admin" },
];

const PROGRAM_CHOICES = [
  { label: "Pilih Program...", value: "" },
  { label: "UTBK SNBT", value: "UTBK SNBT" },
  { label: "CPNS & Kedinasan", value: "CPNS & Kedinasan" },
  { label: "SIMAK UI & KKI", value: "SIMAK UI & KKI" },
  { label: "Mahasiswa", value: "Mahasiswa" },
  { label: "SD SMP SMA", value: "SD SMP SMA" },
  { label: "Pascasarjana", value: "Pascasarjana" },
  { label: "OSN ISMO IMO", value: "OSN ISMO IMO" },
  { label: "TKA", value: "TKA" },
];

export default function ConsultaionForm() {
  const [formData, setFormData] = useState({
    nama: "",
    hp: "",
    sekolah: "",
    domisili: "",
    program: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Memilih CS secara acak untuk membagi beban / lead secara adil
    const randomIndex = Math.floor(Math.random() * DUMMY_CONTACTS.length);
    const selectedCS = DUMMY_CONTACTS[randomIndex];

    const originDomain = "https://lesprivatsnbt.com/";

    // Pesan dinamis menyapa nama CS yang terpilih
    const message = `Halo ${selectedCS.name}, saya ingin konsultasi program belajar.\n\n*Detail Data Diri:*\n- *Nama:* ${formData.nama}\n- *No. HP/WA:* ${formData.hp}\n- *Asal Sekolah:* ${formData.sekolah}\n- *Domisili (Kota):* ${formData.domisili}\n- *Program Diminati:* ${formData.program}\n\n_Sumber: ${originDomain}_`;

    // URL dinamis mengarahkan ke nomor CS yang terpilih
    const waUrl = `https://api.whatsapp.com/send?phone=${selectedCS.phone}&text=${encodeURIComponent(
      message,
    )}`;

    // Simulasi loading singkat sebelum redirect
    setTimeout(() => {
      window.open(waUrl, "_blank");
      setIsLoading(false);
    }, 800);
  };

  return (
    <section className="min-h-screen py-20 bg-slate-50 dark:bg-slate-900 transition-colors duration-300 font-nunito flex items-center justify-center px-4">
      <div className="w-full max-w-5xl bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden border border-slate-100 dark:border-slate-700 transition-colors duration-300">
        {/* Header Form */}
        <div className="bg-orange-500 dark:bg-orange-600 p-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 font-poppins">
            Form Konsultasi Program
          </h2>
          <p className="text-orange-50 text-sm md:text-base">
            Isi data diri di bawah ini untuk berdiskusi dengan tim ahli kami
            mengenai program les privat atau bimbel yang tepat untuk Anda.
          </p>
        </div>

        {/* Body Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Input Nama */}
            <div className="space-y-2">
              <label
                htmlFor="nama"
                className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                Nama Lengkap
              </label>
              <input
                type="text"
                id="nama"
                name="nama"
                value={formData.nama}
                onChange={handleChange}
                required
                placeholder="Masukkan nama lengkap"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Input No HP */}
            <div className="space-y-2">
              <label
                htmlFor="hp"
                className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                Nomor WhatsApp
              </label>
              <input
                type="tel"
                id="hp"
                name="hp"
                value={formData.hp}
                onChange={handleChange}
                required
                placeholder="Contoh: 081234567890"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Input Asal Sekolah */}
            <div className="space-y-2">
              <label
                htmlFor="sekolah"
                className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                Asal Sekolah / Kampus
              </label>
              <input
                type="text"
                id="sekolah"
                name="sekolah"
                value={formData.sekolah}
                onChange={handleChange}
                required
                placeholder="Nama Sekolah atau Universitas"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Input Domisili */}
            <div className="space-y-2">
              <label
                htmlFor="domisili"
                className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
                Kota Domisili (Asal)
              </label>
              <input
                type="text"
                id="domisili"
                name="domisili"
                value={formData.domisili}
                onChange={handleChange}
                required
                placeholder="Contoh: Jakarta Selatan"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Select Program */}
          <div className="space-y-2">
            <label
              htmlFor="program"
              className="block text-sm font-semibold text-slate-700 dark:text-slate-300">
              Program Les Privat / Bimbel
            </label>
            <select
              id="program"
              name="program"
              value={formData.program}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all appearance-none cursor-pointer">
              {PROGRAM_CHOICES.map((choice, index) => (
                <option
                  key={index}
                  value={choice.value}
                  disabled={index === 0}
                  className="text-slate-800 dark:text-white">
                  {choice.label}
                </option>
              ))}
            </select>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full mt-6 py-4 px-6 rounded-lg font-bold text-white flex items-center justify-center gap-2 transition-all duration-300 ${
              isLoading
                ? "bg-slate-400 cursor-not-allowed"
                : "bg-orange-500 hover:bg-orange-600 shadow-lg hover:shadow-orange-500/30"
            }`}>
            {isLoading ? (
              <span className="animate-pulse">Memproses...</span>
            ) : (
              <>
                Kirim via WhatsApp
                <Send size={18} />
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
