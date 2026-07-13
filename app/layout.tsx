import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata } from "next";

import { Playfair_Display, Poppins } from "next/font/google";
import FloatingCTA from "./components/floatingCTA";
import Footer from "./components/footer";
import Navbar from "./components/navbar";
import "./globals.css";
import { ThemeProvider } from "./helper/theme/themeProvider";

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
    google: "1dV9y-ktAzrjdEqjf87-dbGMrif24OBjfd7v5o4UmpU",
  },
  // OPEN GRAPH (Facebook, WhatsApp)
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://lesprivatsnbt.com",
    siteName: "Bimbel LPS Education",
    title:
      "Bimbel Les Privat SD SMP SMA TKA SIMAK UI OSN MAHASISWA PASCASARJANA CPNS | LPS EDUCATION✨",
    description:
      "Bimbel Les Privat OSN SD SMP SMA TKA CPNS UTBK SIMAK UI MAHASISWA PASCASARJANA CPNS Terbaik ✔️ Dibimbing GURU BERPENGALAMAN ✔️ Peraih Lisensi OSN ✔️ Garansi REPORT CARD ✍️ Daftar? Segera kunjungi situs kami...",
    images: [
      {
        url: "https://lesprivatsnbt.com/images/banner.webp",
        width: 1200,
        height: 630,
        alt: "Les Privat LPS Education",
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
    <html lang="id" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${poppins.variable} ${playfair.variable} antialiased`}>
        <ThemeProvider>
          <Navbar />
          {children}
          <Footer />
          <FloatingCTA />
        </ThemeProvider>
      </body>
      <GoogleAnalytics gaId="G-K27TVRN2R1" />
    </html>
  );
}
