import type { Metadata } from "next";
import SuccessStoriesAll from "../components/success-stories/successStories";

export const metadata: Metadata = {
  title: "Kisah Sukses Siswa Lolos PTN & Kedokteran | LPS Education✨",
  description:
    "Lihat bukti nyata kisah sukses siswa LPS Education yang berhasil lolos ke PTN Impian, Kedokteran, dan Program Studi unggulan melalui bimbingan les privat kami.",
  alternates: {
    canonical: "https://lesprivatsnbt.com/success-stories",
  },
  openGraph: {
    title: "Kisah Sukses Siswa Lolos PTN & Kedokteran | LPS Education✨",
    description:
      "Lihat bukti nyata kisah sukses siswa LPS Education yang berhasil lolos ke PTN Impian, Kedokteran, dan Program Studi unggulan melalui bimbingan les privat kami.",
    url: "https://lesprivatsnbt.com/success-stories",
    images: [
      {
        url: "https://lesprivatsnbt.com/images/banner.webp",
        width: 1200,
        height: 630,
        alt: "Kisah Sukses Siswa LPS Education",
      },
    ],
  },
  twitter: {
    title: "Kisah Sukses Siswa Lolos PTN & Kedokteran | LPS Education✨",
    description:
      "Lihat bukti nyata kisah sukses siswa LPS Education yang berhasil lolos ke PTN Impian, Kedokteran, dan Program Studi unggulan melalui bimbingan les privat kami.",
  },
};

export default function SuccessStoriesPage() {
  return (
    <>
      <SuccessStoriesAll />
    </>
  );
}
