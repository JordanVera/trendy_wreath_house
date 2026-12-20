import { CapabilitiesBand } from "@/components/home/CapabilitiesBand";
import { ConsultationBand } from "@/components/home/ConsultationBand";
import { FeaturedPortfolio } from "@/components/home/FeaturedPortfolio";
import { Hero } from "@/components/home/Hero";
import { ProcessSection } from "@/components/home/ProcessSection";
import { SpacesShowcase } from "@/components/home/SpacesShowcase";
import { StudioTeaser } from "@/components/home/StudioTeaser";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export default function Home() {
  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-ivory focus:px-4 focus:py-3 focus:text-ink"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="content">
        <Hero />
        <CapabilitiesBand />
        <FeaturedPortfolio />
        <SpacesShowcase />
        <ProcessSection />
        <StudioTeaser />
        <ConsultationBand />
      </main>
      <Footer />
    </>
  );
}
