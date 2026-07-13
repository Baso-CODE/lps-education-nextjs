/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CircleX, PhoneCall } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

interface Contact {
  name: string;
  phone: string;
  role: string;
}

const DUMMY_CONTACTS: Contact[] = [
  { name: "Kak Nia", phone: "6282258689993", role: "Admin" },
  { name: "Kak Fani", phone: "6285774023474", role: "Admin" },
  { name: "Kak Fina", phone: "6281311778441", role: "Admin" },
];

export default function FloatingCTA() {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [unreadMessages, setUnreadMessages] = useState<number>(0);

  useEffect(() => {
    setUnreadMessages(1);
  }, []);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsModalOpen(false);
  };

  // Tracking ditambahkan langsung ke dalam isi teks pesan WhatsApp
  const generateWhatsAppLink = (phone: string, name: string) => {
    const originDomain = "https://lesprivatsnbt.com/";
    const text = encodeURIComponent(
      `Halo ${name}, saya ingin konsultasi mengenai program les privat di ${originDomain}`,
    );
    return `https://api.whatsapp.com/send?phone=${phone}&text=${text}`;
  };

  return (
    <div className="fixed bottom-[6%] right-[3%] z-1000 flex flex-col-reverse justify-center items-center font-nunito">
      {/* Tombol Utama WA & Label */}
      <div
        className="cursor-pointer flex justify-center items-center gap-2.5"
        onClick={handleOpenModal}>
        <label className="bg-slate-200/90 dark:bg-slate-800/90 text-slate-800 dark:text-slate-100 text-[13px] px-2 py-1.5 rounded-[5px] font-semibold cursor-pointer shadow-sm select-none">
          Klik Untuk Konsultasi!
        </label>

        <button className="border border-transparent bg-[#25d366] p-1.5 rounded-full cursor-pointer shadow-[0_8px_8px_rgba(0,0,0,0.24)] hover:bg-[#20ba5a] transition-colors duration-200 flex items-center justify-center">
          <span className="relative block w-12.5 h-12.5">
            {unreadMessages > 0 && (
              <span className="absolute -top-1.25 -right-1.25 bg-red-600 text-white text-[12px] font-bold w-4.75 h-4.75 rounded-full flex justify-center items-center z-10 animate-bounce">
                {unreadMessages}
              </span>
            )}
            <Image
              src="/images/icon-wa.svg"
              alt="Klik untuk langsung terhubung dengan tim Les Privat Masuk PTN!"
              width={50}
              height={50}
              className="w-12.5 h-12.5 object-contain"
              priority
            />
          </span>
        </button>
      </div>

      {/* Modal Daftar Kontak Chat */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="bg-white dark:bg-slate-900 p-5 rounded-xl min-w-85 sm:min-w-100 shadow-[0_8px_20px_rgba(0,0,0,0.2)] flex flex-col absolute bottom-21.25 right-0 z-1000 border border-slate-100 dark:border-slate-800"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}>
            {/* Tombol Close */}
            <button
              className="absolute top-2.5 right-3.5 bg-transparent border-none cursor-pointer text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
              onClick={handleCloseModal}>
              <CircleX size={20} />
            </button>

            {/* Header Modal */}
            <div className="flex items-center gap-4 pb-2.5 border-b border-slate-100 dark:border-slate-800">
              <div className="bg-[#25d366] rounded-full p-2 flex items-center justify-center text-white">
                <PhoneCall size={24} className="fill-white" />
              </div>
              <div className="text-left">
                <h3 className="m-0 text-lg font-bold text-slate-800 dark:text-white">
                  Start a Conversation
                </h3>
                <p className="m-0 text-xs text-slate-500 dark:text-slate-400">
                  Hi! Click one of our member below to chat on WhatsApp
                </p>
              </div>
            </div>

            {/* Sub-info Waktu Tunggu */}
            <p className="my-3.5 text-[13px] text-slate-400 dark:text-slate-500 text-left">
              The team typically replies in a few minutes.
            </p>

            {/* List Kontak Admin */}
            <ul className="list-none p-0 m-0 max-h-75 overflow-y-auto grow space-y-2">
              {DUMMY_CONTACTS.map((contact, index) => (
                <li key={index} className="block">
                  <a
                    href={generateWhatsAppLink(contact.phone, contact.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between no-underline bg-slate-100 dark:bg-slate-800/60 p-2.5 px-4 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors duration-200">
                    <div className="flex items-center gap-2.5">
                      <Image
                        src="/images/icon-wa-admin-detail.png"
                        alt="WhatsApp Admin"
                        width={24}
                        height={24}
                        className="w-6 h-6 object-contain"
                      />
                      <div className="flex flex-col text-left">
                        <span className="font-bold text-slate-800 dark:text-slate-200 text-[14px]">
                          {contact.name} - {contact.phone}
                        </span>
                        <span className="text-slate-400 dark:text-slate-500 text-[12px]">
                          {contact.role}
                        </span>
                      </div>
                    </div>
                    <Image
                      src="/images/whatsapp-icon-right.png"
                      alt="Chat Icon"
                      width={24}
                      height={24}
                      className="w-6 h-6 object-contain"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
