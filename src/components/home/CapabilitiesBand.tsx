import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { servicePillars } from "@/data/site-content";

export function CapabilitiesBand() {
  return (
    <section aria-labelledby="capabilities-heading" className="border-y border-gold/20 bg-charcoal text-ivory">
      <div className="mx-auto max-w-[1600px] px-6 py-20 lg:px-12 lg:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Full-Service Capabilities</p>
            <h2 id="capabilities-heading" className="display-page mt-4 max-w-2xl text-ivory">
              Far more than wreaths.
              <span className="mt-1 block italic text-champagne">
                Complete seasonal design, year-round.
              </span>
            </h2>
          </div>
          <Link href="/services" className="nav-link inline-flex w-fit items-center gap-2">
            Explore all services
            <ArrowUpRight className="h-3.5 w-3.5 text-gold" />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {servicePillars.map((pillar, index) => (
            <Reveal key={pillar.id} delay={index * 0.06}>
              <Link
                href={`/services#${pillar.id}`}
                className="group flex h-full flex-col border border-gold/15 bg-espresso/60 p-7 transition-all duration-500 hover:border-gold/50 hover:bg-espresso"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl text-gold">{pillar.number}</span>
                  <ArrowUpRight className="h-4 w-4 text-gold/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-champagne" />
                </div>
                <p className="mt-6 text-[0.65rem] tracking-[0.22em] text-gold/90 uppercase">
                  {pillar.eyebrow}
                </p>
                <h3 className="mt-2 font-serif text-3xl leading-tight text-ivory transition-colors group-hover:text-champagne">
                  {pillar.title}
                </h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{pillar.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[0.68rem] tracking-[0.2em] text-champagne uppercase">
                  Learn more
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
