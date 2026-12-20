import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ConsultationBand } from "@/components/home/ConsultationBand";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { aboutContent, site } from "@/data/site-content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet the studio behind The Trendy Wreath House — crafting year-round seasonal décor, custom designs, and luxury residential and commercial installations.",
};

const craftDetails = [
  {
    src: "/images/portfolio/img-0994.webp",
    alt: "Close-up of glittered champagne velvet magnolia and beaded ribbon work",
    caption: "Hand-layered velvet botanicals & satin trim",
  },
  {
    src: "/images/portfolio/img-0988.webp",
    alt: "Tailored ivory and gold-edged ribbon cascading over a carved limestone mantel",
    caption: "Architectural proportion for stone hearths",
  },
  {
    src: "/images/portfolio/img-1005.webp",
    alt: "Crimson velvet curls, tartan ribbon, and gilded pine detail on a custom tree",
    caption: "Couture palettes tailored to each room",
  },
] as const;

export default function AboutPage() {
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
        {/* Editorial Intro */}
        <section className="border-b border-gold/20 bg-charcoal pt-36 pb-20 text-ivory lg:pt-44 lg:pb-28">
          <div className="mx-auto grid max-w-[1600px] items-center gap-14 px-6 lg:grid-cols-12 lg:px-12">
            <div className="lg:col-span-7">
              <p className="hero-rise eyebrow">{aboutContent.eyebrow}</p>
              <h1 className="hero-rise-delay-1 display mt-5 text-ivory">
                {aboutContent.headline[0]}
                <span className="mt-1 block italic text-champagne">
                  {aboutContent.headline[1]}
                </span>
              </h1>
              <p className="hero-rise-delay-2 mt-8 max-w-2xl text-lg leading-relaxed text-ivory/85 md:text-xl">
                {aboutContent.lead}
              </p>
              <p className="hero-rise-delay-2 mt-5 text-xs tracking-[0.22em] text-gold uppercase">
                Serving {site.serviceArea}
              </p>
            </div>
            <div className="lg:col-span-5">
              <ImageReveal>
                <div className="relative aspect-[4/5] overflow-hidden border border-gold/25 bg-espresso">
                  <Image
                    src={aboutContent.portrait}
                    alt={aboutContent.portraitAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-[center_20%]"
                  />
                </div>
              </ImageReveal>
            </div>
          </div>
        </section>

        {/* Story & Evolution */}
        <section className="bg-ink py-24 text-ivory lg:py-32">
          <div className="mx-auto grid max-w-[1600px] gap-12 px-6 lg:grid-cols-12 lg:px-12">
            <div className="lg:col-span-4">
              <p className="eyebrow">Our Philosophy</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-ivory md:text-5xl">
                From the front door
                <span className="block italic text-champagne">to every room beyond.</span>
              </h2>
            </div>
            <div className="flex flex-col gap-6 text-base leading-relaxed text-ivory/80 md:text-lg lg:col-span-7 lg:col-start-6">
              {aboutContent.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <div className="mt-4 flex flex-wrap gap-4">
                <Link href="/services" className="btn-gold">
                  Explore Our Services
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link href="/portfolio" className="btn-outline">
                  View Our Portfolio
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values Band */}
        <section className="bg-alabaster py-24 text-ink">
          <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
            <p className="text-[0.72rem] font-medium tracking-[0.28em] text-[#8a6f39] uppercase">
              What Sets the House Apart
            </p>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {aboutContent.values.map((value, index) => (
                <Reveal key={value.title} delay={index * 0.08}>
                  <div className="border-t border-ink/20 pt-7">
                    <span className="font-serif text-4xl text-[#8a6f39]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-4 font-serif text-3xl text-ink">{value.title}</h3>
                    <p className="mt-4 text-sm leading-relaxed text-ink/75 md:text-base">
                      {value.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Craftsmanship Triptych */}
        <section className="border-t border-gold/20 bg-charcoal py-24 text-ivory">
          <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow">Up Close</p>
                <h2 className="display-page mt-3 text-ivory">
                  The craft is in
                  <span className="italic text-champagne"> every layer.</span>
                </h2>
              </div>
              <Link href="/courses" className="nav-link w-fit">
                Want to learn our techniques? Visit Online Courses
              </Link>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {craftDetails.map((detail) => (
                <figure key={detail.src} className="flex flex-col">
                  <div className="image-mask relative aspect-[4/5] overflow-hidden border border-gold/20 bg-espresso">
                    <Image
                      src={detail.src}
                      alt={detail.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-4 text-xs tracking-[0.18em] text-muted uppercase">
                    {detail.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <ConsultationBand />
      </main>
      <Footer />
    </>
  );
}
