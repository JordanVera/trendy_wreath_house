import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ConsultationBand } from "@/components/home/ConsultationBand";
import { ProcessSection } from "@/components/home/ProcessSection";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { servicePillars } from "@/data/site-content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Residential holiday installations, commercial and hospitality styling, year-round seasonal décor, and bespoke custom designs by The Trendy Wreath House.",
};

const calendarSeasons = [
  {
    season: "Spring",
    focus: "Fresh Botanicals & Easter Entertaining",
    description:
      "Bright entry arrangements, floral mantel refreshes, custom door designs, and refined spring tablescapes.",
  },
  {
    season: "Summer",
    focus: "Porches, Patios & Everyday Elegance",
    description:
      "Sun-ready exterior planters, welcoming foyers, and timeless coastal or botanical accents for summer gatherings.",
  },
  {
    season: "Autumn",
    focus: "Harvest Warmth & Glam Halloween",
    description:
      "Rich foliage, jeweled velvet pumpkins, copper and bronze mantel garlands, and dramatic fall entrances.",
  },
  {
    season: "Holiday & Winter",
    focus: "Full-Scale Residential & Commercial Transformations",
    description:
      "Bespoke trees, sweeping staircases, grand hearths, exterior arches, and complete hospitality and storefront installations.",
  },
] as const;

export default function ServicesPage() {
  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-ivory"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="content">
        {/* Editorial Hero */}
        <section className="relative overflow-hidden bg-ink pt-36 pb-20 text-ivory lg:pt-44 lg:pb-28">
          <div className="absolute inset-0">
            <Image
              src="/images/portfolio/img-1612.webp"
              alt="Custom fireplace mantel cascade with ivory magnolias, woodland owls, and gilded ribbon"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[center_52%] opacity-25"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-ink/90 via-ink/80 to-ink"
            />
          </div>

          <div className="relative z-10 mx-auto max-w-[1600px] px-6 lg:px-12">
            <p className="hero-rise eyebrow !text-ivory">Services &amp; Capabilities</p>
            <h1 className="hero-rise-delay-1 display mt-5 max-w-4xl text-ivory">
              Full-service seasonal design
              <span className="mt-1 block italic text-ivory/85">for homes &amp; businesses.</span>
            </h1>
            <p className="hero-rise-delay-2 mt-7 max-w-2xl text-base leading-relaxed text-ivory/80 md:text-lg">
              Whether dressing a single statement threshold, transforming an entire private residence,
              or installing a commercial storefront and lobby, every project is designed from scratch
              around your space.
            </p>
            <div className="hero-rise-delay-2 mt-10 flex flex-wrap gap-3">
              {servicePillars.map((pillar) => (
                <a
                  key={pillar.id}
                  href={`#${pillar.id}`}
                  className="border border-ivory/30 bg-ink/70 px-4 py-2.5 text-[0.68rem] tracking-[0.2em] text-ivory uppercase backdrop-blur-sm transition-colors hover:border-ivory hover:text-ivory"
                >
                  {pillar.number} · {pillar.title}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Service Pillars */}
        <section className="bg-ivory text-ink">
          {servicePillars.map((pillar, index) => {
            const isReversed = index % 2 === 1;
            return (
              <div
                key={pillar.id}
                id={pillar.id}
                className={cn(
                  "scroll-mt-24 border-t border-ink/10 py-20 lg:py-28",
                  index % 2 === 0 ? "bg-ivory text-ink" : "bg-alabaster text-ink",
                )}
              >
                <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-12">
                  <div className={cn("lg:col-span-6", isReversed ? "lg:order-2" : "lg:order-1")}>
                    <ImageReveal>
                      <div className="image-mask relative aspect-[4/4.6] overflow-hidden border border-ink/10 bg-ivory">
                        <Image
                          src={pillar.image}
                          alt={pillar.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 48vw"
                          className="object-cover"
                          style={{ objectPosition: pillar.objectPosition }}
                        />
                      </div>
                    </ImageReveal>
                  </div>

                  <Reveal
                    className={cn("lg:col-span-6", isReversed ? "lg:order-1" : "lg:order-2")}
                  >
                    <p className="text-[0.72rem] font-medium tracking-[0.26em] text-ink uppercase">
                      {pillar.number} — {pillar.eyebrow}
                    </p>
                    <h2 className="display-page mt-4 text-ink">
                      {pillar.title}
                    </h2>
                    <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/75 md:text-lg">
                      {pillar.summary}
                    </p>
                    <ul className="mt-8 flex max-w-xl flex-col gap-3.5 border-t border-ink/15 pt-8 text-sm text-ink/80 md:text-base">
                      {pillar.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-ink"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-10 flex flex-wrap items-center gap-5">
                      <Link
                        href={`/contact?service=${pillar.inquiryParam}`}
                        className="btn-gold"
                      >
                        Request a Proposal
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href={`/portfolio?category=${pillar.inquiryParam}`}
                        className="text-[0.72rem] tracking-[0.2em] text-ink/70 uppercase transition-colors hover:text-ink"
                      >
                        See related work
                      </Link>
                    </div>
                  </Reveal>
                </div>
              </div>
            );
          })}
        </section>

        {/* Four-Season Calendar */}
        <section className="border-t border-ink/10 bg-ivory py-24 text-ink lg:py-28">
          <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
            <p className="eyebrow">All Twelve Months</p>
            <h2 className="display-page mt-4 max-w-3xl text-ink">
              A seasonal calendar built
              <span className="mt-1 block italic text-ink/70">for year-round welcoming spaces.</span>
            </h2>
            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {calendarSeasons.map((item, index) => (
                <Reveal key={item.season} delay={index * 0.06}>
                  <div className="flex h-full flex-col border border-ink/10 bg-alabaster p-7">
                    <p className="text-[0.68rem] tracking-[0.24em] text-ink uppercase">
                      Season {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-3 font-serif text-3xl text-ink">{item.season}</h3>
                    <p className="mt-2 text-xs tracking-[0.14em] text-ink/70 uppercase">
                      {item.focus}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-muted">{item.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <ProcessSection />
        <ConsultationBand />
      </main>
      <Footer />
    </>
  );
}
