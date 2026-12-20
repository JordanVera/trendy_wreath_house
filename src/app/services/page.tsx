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
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-ivory focus:px-4 focus:py-3 focus:text-ink"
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
            <p className="hero-rise eyebrow">Services &amp; Capabilities</p>
            <h1 className="hero-rise-delay-1 display mt-5 max-w-4xl text-ivory">
              Full-service seasonal design
              <span className="mt-1 block italic text-champagne">for homes &amp; businesses.</span>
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
                  className="border border-gold/30 bg-ink/70 px-4 py-2.5 text-[0.68rem] tracking-[0.2em] text-ivory uppercase backdrop-blur-sm transition-colors hover:border-gold hover:text-champagne"
                >
                  {pillar.number} · {pillar.title}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Service Pillars */}
        <section className="bg-ink text-ivory">
          {servicePillars.map((pillar, index) => {
            const isReversed = index % 2 === 1;
            const isLight = index === 1;
            return (
              <div
                key={pillar.id}
                id={pillar.id}
                className={cn(
                  "scroll-mt-24 border-t border-gold/15 py-20 lg:py-28",
                  isLight ? "bg-alabaster text-ink" : index % 2 === 0 ? "bg-charcoal" : "bg-ink",
                )}
              >
                <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-12">
                  <div className={cn("lg:col-span-6", isReversed ? "lg:order-2" : "lg:order-1")}>
                    <ImageReveal>
                      <div
                        className={cn(
                          "image-mask relative aspect-[4/4.6] overflow-hidden border",
                          isLight ? "border-ink/15 bg-ink/10" : "border-gold/20 bg-espresso",
                        )}
                      >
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
                    <p
                      className={cn(
                        "text-[0.72rem] font-medium tracking-[0.26em] uppercase",
                        isLight ? "text-[#8a6f39]" : "text-gold",
                      )}
                    >
                      {pillar.number} — {pillar.eyebrow}
                    </p>
                    <h2
                      className={cn(
                        "display-page mt-4",
                        isLight ? "text-ink" : "text-ivory",
                      )}
                    >
                      {pillar.title}
                    </h2>
                    <p
                      className={cn(
                        "mt-6 max-w-xl text-base leading-relaxed md:text-lg",
                        isLight ? "text-ink/75" : "text-ivory/80",
                      )}
                    >
                      {pillar.summary}
                    </p>
                    <ul
                      className={cn(
                        "mt-8 flex max-w-xl flex-col gap-3.5 border-t pt-8 text-sm md:text-base",
                        isLight ? "border-ink/15 text-ink/80" : "border-gold/25 text-muted",
                      )}
                    >
                      {pillar.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className={cn(
                              "mt-2 h-1.5 w-1.5 shrink-0",
                              isLight ? "bg-[#9b7d42]" : "bg-gold",
                            )}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-10 flex flex-wrap items-center gap-5">
                      <Link
                        href={`/contact?service=${pillar.inquiryParam}`}
                        className={isLight ? "btn-outline-dark" : "btn-gold"}
                      >
                        Request a Proposal
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href={`/portfolio?category=${pillar.inquiryParam}`}
                        className={cn(
                          "text-[0.72rem] tracking-[0.2em] uppercase transition-colors",
                          isLight
                            ? "text-ink/70 hover:text-ink"
                            : "text-champagne hover:text-ivory",
                        )}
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
        <section className="border-t border-gold/20 bg-espresso py-24 text-ivory lg:py-28">
          <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
            <p className="eyebrow">All Twelve Months</p>
            <h2 className="display-page mt-4 max-w-3xl text-ivory">
              A seasonal calendar built
              <span className="mt-1 block italic text-champagne">for year-round welcoming spaces.</span>
            </h2>
            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {calendarSeasons.map((item, index) => (
                <Reveal key={item.season} delay={index * 0.06}>
                  <div className="flex h-full flex-col border border-gold/20 bg-charcoal/80 p-7">
                    <p className="text-[0.68rem] tracking-[0.24em] text-gold uppercase">
                      Season {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-3 font-serif text-3xl text-ivory">{item.season}</h3>
                    <p className="mt-2 text-xs tracking-[0.14em] text-champagne uppercase">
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
