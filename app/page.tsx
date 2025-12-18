import AlumniLpsNew from "./components/home/alumni";
import FiturDanLayanan from "./components/home/fiturLayananLPS";
import GaleryBelajarSiswa from "./components/home/galeryBelajarSiswa";
import KeunggulanLps from "./components/home/keunggulanLps";
import ProfileLps from "./components/home/profileLPS";
import ProfileTutor from "./components/home/profileTutor";
import ProgramBelajarLps from "./components/home/programBelajarLps";
import SolusiSuksesMasukPTN from "./components/home/solusiSuksesMasukPTN";
import TestimoniWaSlider from "./components/home/testimoniWaSlider";
import UnivPengajarLps from "./components/home/univPengajar";
import VideoKarantina from "./components/home/videoKarantina";
import VisiEndMisiLps from "./components/home/visiEndMisiLps";

export default function Home() {
  return (
    <>
      <ProfileLps />
      <SolusiSuksesMasukPTN />
      <KeunggulanLps />
      <VisiEndMisiLps />
      <ProgramBelajarLps />
      <FiturDanLayanan />
      <VideoKarantina />
      <ProfileTutor />
      <UnivPengajarLps />
      <AlumniLpsNew />
      <GaleryBelajarSiswa />
      <TestimoniWaSlider />
    </>
  );
}
