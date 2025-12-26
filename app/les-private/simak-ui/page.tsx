import AlumniLpsNew from "@/app/components/home/alumni";
import FiturDanLayanan from "@/app/components/home/fiturLayananLPS";
import GaleryBelajarSiswa from "@/app/components/home/galeryBelajarSiswa";
import GalleryAlumni from "@/app/components/home/galleryAlumni";
import ListSiswaLPS from "@/app/components/home/listSiswaLPS";
import MateriUTBK from "@/app/components/home/materiUTBK";
import ProfileTutor from "@/app/components/home/profileTutor";
import ProgramBelajarLps from "@/app/components/home/programBelajarLps";
import SuccessStory from "@/app/components/home/successStory";
import UnivPengajarLps from "@/app/components/home/univPengajar";
import VideoKarantina from "@/app/components/home/videoKarantina";
import VisiEndMisiLps from "@/app/components/home/visiEndMisiLps";
import FasilitasSimakUI from "@/app/components/simakui/fasilitasSimakUI";
import HeroSIMAKUI from "@/app/components/simakui/heroSimakUI";
import PaketBelajarSimakUI from "@/app/components/simakui/paketBelajarSimakUI";
import TesDanFaktaSIMAKUI from "@/app/components/simakui/testDanFaktaSimakUI";

export default function SimakUIPage() {
  return (
    <>
      <HeroSIMAKUI />
      <TesDanFaktaSIMAKUI />
      <FasilitasSimakUI />
      <PaketBelajarSimakUI />
      <VisiEndMisiLps />
      <ProgramBelajarLps />
      <FiturDanLayanan />
      <VideoKarantina />
      <ProfileTutor />
      <UnivPengajarLps />
      <AlumniLpsNew />
      <GaleryBelajarSiswa />
      {/* <TestimoniWaSlider /> */}
      <SuccessStory />
      <MateriUTBK />
      <GalleryAlumni />
      <ListSiswaLPS />
    </>
  );
}
