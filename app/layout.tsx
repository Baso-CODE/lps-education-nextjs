import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import Footer from "./components/footer";
import Navbar from "./components/navbar";
import { Providers } from "./providers";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});
export const metadata: Metadata = {
  // BASIC META
  title:
    "Bimbel Les Privat SD SMP SMA TKA SIMAK UI OSN MAHASISWA PASCASARJANA CPNS | LPS EDUCATION✨",
  description:
    "Bimbel Les Privat OSN SD SMP SMA TKA CPNS UTBK SIMAK UI MAHASISWA PASCASARJANA CPNS Terbaik ✔️ Dibimbing GURU BERPENGALAMAN ✔️ Peraih Lisensi OSN ✔️ Garansi REPORT CARD ✍️ Daftar? Segera kunjungi situs kami...",
  verification: {
    google: "Vm-MU96VJrwJYHUh2gwQy53X9uz890fYVWO5sGZSNM8",
  },
  // OPEN GRAPH (Facebook, WhatsApp)
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://lesprivatsnbt.com",
    siteName: "Bimbel Alfa Privat",
    title:
      "Bimbel Les Privat SD SMP SMA TKA SIMAK UI OSN MAHASISWA PASCASARJANA CPNS | LPS EDUCATION✨",
    description:
      "Bimbel Les Privat OSN SD SMP SMA TKA CPNS UTBK SIMAK UI MAHASISWA PASCASARJANA CPNS Terbaik ✔️ Dibimbing GURU BERPENGALAMAN ✔️ Peraih Lisensi OSN ✔️ Garansi REPORT CARD ✍️ Daftar? Segera kunjungi situs kami...",
    images: [
      {
        url: "https://lesprivatsnbt.com/images/banner.webp",
        width: 1200,
        height: 630,
        alt: "Les Privat Alfa Privat",
      },
    ],
  },

  // TWITTER META
  twitter: {
    card: "summary_large_image",
    site: "@alfaprivat",
    title:
      "Bimbel Les Privat SD SMP SMA TKA SIMAK UI OSN MAHASISWA PASCASARJANA CPNS | LPS EDUCATION✨",
    description:
      "Bimbel Les Privat OSN SD SMP SMA TKA CPNS UTBK SIMAK UI MAHASISWA PASCASARJANA CPNS Terbaik ✔️ Dibimbing GURU BERPENGALAMAN ✔️ Peraih Lisensi OSN ✔️ Garansi REPORT CARD ✍️ Daftar? Segera kunjungi situs kami...",
    images: ["https://lesprivatsnbt.com/images/banner.webp"],
  },

  // CANONICAL
  alternates: {
    canonical: "https://lesprivatsnbt.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${playfair.variable} antialiased`}>
        <Providers>
          <Navbar />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
