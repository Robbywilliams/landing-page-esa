import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Catalog } from "@/components/Catalog";
import { Services } from "@/components/Services";
import { Segments } from "@/components/Segments";
import { WhyUs } from "@/components/WhyUs";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { VisionMission } from "@/components/VisionMission";
import { CtaBanner } from "@/components/CtaBanner";
import { Contact } from "@/components/Contact";

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <About />
      <Catalog />
      <Services />
      <Segments />
      <WhyUs />
      <ProcessTimeline />
      <VisionMission />
      <CtaBanner />
      <Contact />
    </main>
  );
}
