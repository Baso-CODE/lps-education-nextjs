"use client";

import { useEffect, useState } from "react";
import { Contact, DUMMY_CONTACTS, generateWhatsAppUrl } from "../lib/whatsapp";

interface UseWhatsAppProps {
  customMessage?: string;
  contacts?: Contact[];
}

const STORAGE_KEY = "cs_rotation_index";

function getStoredIndex(total: number): number {
  if (total <= 0) return 0;

  try {
    const storedIndex = localStorage.getItem(STORAGE_KEY);
    const currentIndex = storedIndex ? Number(storedIndex) : 0;

    if (!Number.isSafeInteger(currentIndex) || currentIndex < 0) {
      return 0;
    }

    return currentIndex % total;
  } catch {
    return 0;
  }
}

export function useWhatsAppLink(props?: UseWhatsAppProps) {
  const contacts = props?.contacts?.length ? props.contacts : DUMMY_CONTACTS;

  const [currentContact, setCurrentContact] = useState<Contact>(contacts[0]);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      const validIndex = getStoredIndex(contacts.length);

      setCurrentContact(contacts[validIndex] || contacts[0]);
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [contacts]);

  const rotateToNextContact = () => {
    if (contacts.length === 0) return;

    try {
      const currentIndex = getStoredIndex(contacts.length);
      const nextIndex = (currentIndex + 1) % contacts.length;

      localStorage.setItem(STORAGE_KEY, nextIndex.toString());
    } catch {
      // Tetap izinkan konsultasi jika localStorage tidak tersedia.
    }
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
