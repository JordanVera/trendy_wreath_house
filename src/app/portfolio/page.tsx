import type { Metadata } from "next";
import { Suspense } from "react";
import { ConsultationBand } from "@/components/home/ConsultationBand";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore real residential installations, commercial storefronts, hospitality suites, seasonal décor, and bespoke custom designs by The Trendy Wreath House.",
};

export default function PortfolioPage() {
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
        <section className="border-b border-gold/20 bg-charcoal pt-36 pb-16 text-ivory lg:pt-44 lg:pb-20">
          <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
            <p className="hero-rise eyebrow">Lookbook &amp; Archive</p>
            <h1 className="hero-rise-delay-1 display mt-5 max-w-4xl text-ivory">
              Spaces transformed
              <span className="mt-1 block italic text-champagne">through every season.</span>
            </h1>
            <p className="hero-rise-delay-2 mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
              Browse real residential interiors, commercial entrances, bespoke trees, mantels,
              staircases, and custom studio details. Select any piece to view full scale.
            </p>
          </div>
        </section>

        <Suspense fallback={<PortfolioSkeleton />}>
          <PortfolioGrid />
        </Suspense>

        <ConsultationBand />
      </main>
      <Footer />
    </>
  );
}

function PortfolioSkeleton() {
  return (
    <div className="bg-ink px-6 py-20 lg:px-12" aria-hidden="true">
      <div className="mx-auto grid max-w-[1600px] gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="aspect-[4/5] bg-charcoal" />
        ))}
      </div>
    </div>
  );
}
