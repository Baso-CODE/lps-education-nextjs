export interface Contact {
  name: string;
  phone: string;
  role?: string;
}

export const DUMMY_CONTACTS: Contact[] = [
  { name: "Kak Fani", phone: "6282258689993", role: "Admin" },
  { name: "Kak Ririn", phone: "6285774023474", role: "Admin" },
  { name: "Kak Fina", phone: "6281311778441", role: "Admin" },
];

export const generateWhatsAppUrl = (phone: string, text: string) => {
  return `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(text)}`;
};
