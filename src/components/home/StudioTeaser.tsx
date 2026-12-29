import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { aboutContent } from "@/data/site-content";

export function StudioTeaser() {
  return (
    <section aria-labelledby="studio-teaser-heading" className="bg-alabaster py-24 text-ink lg:py-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <ImageReveal>
              <div className="relative aspect-[4/5] overflow-hidden border border-ink/10 bg-ivory">
                <Image
                  src={aboutContent.portrait}
                  alt={aboutContent.portraitAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-[center_20%]"
                />
              </div>
            </ImageReveal>
          </div>
          <Reveal className="lg:col-span-7">
            <p className="eyebrow">{aboutContent.eyebrow}</p>
            <h2 id="studio-teaser-heading" className="display-page mt-4 text-ink">
              {aboutContent.headline[0]}
              <span className="mt-1 block italic text-ink/70">{aboutContent.headline[1]}</span>
            </h2>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-ink/85 md:text-lg">
              {aboutContent.lead}
            </p>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
              {aboutContent.paragraphs[0]}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link href="/about" className="btn-outline">
                Our Story &amp; Philosophy
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/portfolio" className="nav-link">
                Browse Recent Projects
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Courses / Academy callout */}
        <div className="mt-20 grid items-center gap-8 border border-ink/10 bg-ivory p-8 md:p-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow">Online Education &amp; The Academy</p>
            <h3 className="mt-3 font-serif text-3xl leading-tight text-ink md:text-4xl">
              Learn our signature techniques from your own design room.
            </h3>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
              Alongside full-service residential and commercial installations, we teach makers and
              designers online through step-by-step video lessons and our ongoing Academy membership.
            </p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link href="/courses" className="btn-gold">
              Explore Online Courses
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
