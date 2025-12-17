import KeunggulanLps from "./components/home/keunggulanLps";
import ProfileLps from "./components/home/profileLPS";
import ProgramBelajarLps from "./components/home/programBelajarLps";
import SolusiSuksesMasukPTN from "./components/home/solusiSuksesMasukPTN";
import VisiEndMisiLps from "./components/home/visiEndMisiLps";

export default function Home() {
  return (
    <>
      <ProfileLps />
      <SolusiSuksesMasukPTN />
      <KeunggulanLps />
      <VisiEndMisiLps />
      <ProgramBelajarLps />
    </>
  );
}
