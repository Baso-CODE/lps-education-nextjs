"use client";

import { useEffect, useState } from "react";
import { Contact, DUMMY_CONTACTS, generateWhatsAppUrl } from "../lib/whatsapp";

interface UseWhatsAppProps {
  customMessage?: string;
  contacts?: Contact[];
}

export function useWhatsAppLink(props?: UseWhatsAppProps) {
  const contacts = props?.contacts || DUMMY_CONTACTS;
  const [currentContact, setCurrentContact] = useState<Contact>(contacts[0]);

  useEffect(() => {
    const storedIndex = localStorage.getItem("cs_rotation_index");
    const currentIndex = storedIndex ? parseInt(storedIndex, 10) : 0;
    const validIndex = isNaN(currentIndex) ? 0 : currentIndex % contacts.length;
    setCurrentContact(contacts[validIndex]);
  }, [contacts]);

  const rotateToNextContact = () => {
    const storedIndex = localStorage.getItem("cs_rotation_index");
    const currentIndex = storedIndex ? parseInt(storedIndex, 10) : 0;
    const nextIndex = (currentIndex + 1) % contacts.length;
    localStorage.setItem("cs_rotation_index", nextIndex.toString());
  };

  const defaultMessage = `Halo ${currentContact.name}, saya tertarik dengan program belajar di LPS Education.\n\n📖 Les Privat SD SMP SMA SIMAK UI OSN MAHASISWA CPNS | LPS EDUCATION✨\nhttps://lesprivatsnbt.com`;

  const finalMessage = props?.customMessage
    ? props.customMessage.replace("{adminName}", currentContact.name)
    : defaultMessage;

  const whatsappUrl = generateWhatsAppUrl(currentContact.phone, finalMessage);

  return {
    contact: currentContact,
    url: whatsappUrl,
    rotateToNextContact,
  };
}
