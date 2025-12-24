import BenefitLolosCPNS from "@/app/components/cpns/benefitLolosCPNS";
import CpnsStages from "@/app/components/cpns/cpnsStage";
import FasilitasSiswaCPNS from "@/app/components/cpns/fasilitasSiswaCPNS";
import HeroCPNS from "@/app/components/cpns/heroCPNS";
import JadwalBelajarCPNS from "@/app/components/cpns/jadwalBelajarCPNS";
import MateriLPSCPNS from "@/app/components/cpns/materiCPNS";
import PaketBelajarCPNS from "@/app/components/cpns/paketBelajarCPNS";
import ProgramIntensifCPNS from "@/app/components/cpns/programIntensifCPNS";
import SuccessStoryCPNS from "@/app/components/cpns/successStory";

export default function CpnsPage() {
  return (
    <>
      <HeroCPNS csNumber="6285694563970" />
      <ProgramIntensifCPNS />
      <MateriLPSCPNS />
      <BenefitLolosCPNS />
      <CpnsStages />
      <PaketBelajarCPNS />
      <FasilitasSiswaCPNS />
      <JadwalBelajarCPNS />
      <SuccessStoryCPNS />
    </>
  );
}
