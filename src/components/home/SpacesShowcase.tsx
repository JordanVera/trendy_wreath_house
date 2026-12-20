import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

const spaces = [
  {
    eyebrow: "Private Residences",
    title: "Residential Installations",
    body: "From formal parlors and curved staircases to grand hearths, dining rooms, and welcoming double doors — we design cohesive seasonal environments that feel tailored to your home.",
    bullets: [
      "Full-home holiday & seasonal styling",
      "Custom trees, mantels, staircases & foyers",
      "Spring, summer, autumn & winter refreshes",
    ],
    image: "/images/portfolio/img-0959.webp",
    alt: "Formal residential parlor with chandelier, blush velvet settee, custom tree, and dressed marble mantel",
    objectPosition: "center 40%",
    ctaLabel: "Inquire for Your Home",
    href: "/contact?service=residential",
  },
  {
    eyebrow: "Businesses & Hospitality",
    title: "Commercial Installations",
    body: "Memorable storefronts, lobbies, boutiques, hotels, and executive spaces designed to elevate your guest experience and align naturally with your brand aesthetic.",
    bullets: [
      "Storefront arches, planters & entry swags",
      "Lobbies, lounges, suites & multi-tree groupings",
      "Turnkey scheduling with zero business disruption",
    ],
    image: "/images/portfolio/img-1009.webp",
    alt: "Commercial hospitality lounge styled with a trio of crimson, emerald, and tartan ribbon trees",
    objectPosition: "center 45%",
    ctaLabel: "Inquire for Your Business",
    href: "/contact?service=commercial",
  },
] as const;

export function SpacesShowcase() {
  return (
    <section aria-labelledby="spaces-heading" className="bg-alabaster py-24 text-ink lg:py-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
        <Reveal>
          <p className="text-[0.72rem] font-medium tracking-[0.28em] text-[#8a6f39] uppercase">
            Two Worlds · One Standard
          </p>
          <h2 id="spaces-heading" className="display-page mt-4 max-w-3xl text-ink">
            Tailored for private homes
            <span className="mt-1 block italic text-[#6d5629]">and distinguished businesses.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-12">
          {spaces.map((space, index) => (
            <Reveal key={space.title} delay={index * 0.1}>
              <article className="flex h-full flex-col border border-ink/12 bg-ivory">
                <div className="image-mask relative aspect-[16/11] w-full overflow-hidden bg-ink/10">
                  <Image
                    src={space.image}
                    alt={space.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    style={{ objectPosition: space.objectPosition }}
                  />
                </div>
                <div className="flex flex-1 flex-col p-8 md:p-10">
                  <p className="text-[0.68rem] font-medium tracking-[0.24em] text-[#8a6f39] uppercase">
                    {space.eyebrow}
                  </p>
                  <h3 className="mt-3 font-serif text-4xl leading-none text-ink">{space.title}</h3>
                  <p className="mt-5 text-base leading-relaxed text-ink/75">{space.body}</p>
                  <ul className="mt-6 flex flex-col gap-2.5 border-t border-ink/10 pt-6 text-sm text-ink/80">
                    {space.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-3">
                        <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-[#9b7d42]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 pt-2">
                    <Link href={space.href} className="btn-outline-dark">
                      {space.ctaLabel}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
