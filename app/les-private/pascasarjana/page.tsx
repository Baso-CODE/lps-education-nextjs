import AlumniLpsNew from "@/app/components/home/alumni";
import FiturDanLayanan from "@/app/components/home/fiturLayananLPS";
import GaleryBelajarSiswa from "@/app/components/home/galeryBelajarSiswa";
import GalleryAlumni from "@/app/components/home/galleryAlumni";
import KeunggulanLps from "@/app/components/home/keunggulanLps";
import ListSiswaLPS from "@/app/components/home/listSiswaLPS";
import MateriUTBK from "@/app/components/home/materiUTBK";
import ProfileTutor from "@/app/components/home/profileTutor";
import ProgramBelajarLps from "@/app/components/home/programBelajarLps";
import SuccessStory from "@/app/components/home/successStory";
import UnivPengajarLps from "@/app/components/home/univPengajar";
import VideoKarantina from "@/app/components/home/videoKarantina";
import VisiEndMisiLps from "@/app/components/home/visiEndMisiLps";
import FasilitasPascaSarjana from "@/app/components/pascasarjana/fasilitasPascasarjana";
import HeroPascasarjana from "@/app/components/pascasarjana/heroPascasarjana";
import PaketBelajarPascasarjana from "@/app/components/pascasarjana/paketBelajarPascasarjana";
import ProgramIntensifPascasarjana from "@/app/components/pascasarjana/programIntensifPascasarjana";

export default function PascaSarjanaPage() {
  return (
    <>
      <HeroPascasarjana />
      <FasilitasPascaSarjana />
      <ProgramIntensifPascasarjana />
      <PaketBelajarPascasarjana />
      <KeunggulanLps />
      <VisiEndMisiLps />
      <ProgramBelajarLps />
      <FiturDanLayanan />
      <VideoKarantina />
      <ProfileTutor />
      <UnivPengajarLps />
      <AlumniLpsNew />
      <GaleryBelajarSiswa />
      <SuccessStory />
      <MateriUTBK />
      <GalleryAlumni />
      <ListSiswaLPS />
    </>
  );
}
