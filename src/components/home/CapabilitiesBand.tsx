import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { servicePillars } from "@/data/site-content";

export function CapabilitiesBand() {
  return (
    <section aria-labelledby="capabilities-heading" className="border-y border-ink/10 bg-ivory text-ink">
      <div className="mx-auto max-w-[1600px] px-6 py-20 lg:px-12 lg:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Full-Service Capabilities</p>
            <h2 id="capabilities-heading" className="display-page mt-4 max-w-2xl text-ink">
              Far more than wreaths.
              <span className="mt-1 block italic text-ink/70">
                Complete seasonal design, year-round.
              </span>
            </h2>
          </div>
          <Link href="/services" className="nav-link inline-flex w-fit items-center gap-2">
            Explore all services
            <ArrowUpRight className="h-3.5 w-3.5 text-ink" />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {servicePillars.map((pillar, index) => (
            <Reveal key={pillar.id} delay={index * 0.06}>
              <Link
                href={`/services#${pillar.id}`}
                className="group flex h-full flex-col border border-ink/10 bg-alabaster p-7 transition-all duration-500 hover:border-ink/40 hover:bg-ivory"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl text-ink">{pillar.number}</span>
                  <ArrowUpRight className="h-4 w-4 text-ink/50 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                </div>
                <p className="mt-6 text-[0.65rem] tracking-[0.22em] text-ink/60 uppercase">
                  {pillar.eyebrow}
                </p>
                <h3 className="mt-2 font-serif text-3xl leading-tight text-ink transition-colors group-hover:text-ink/80">
                  {pillar.title}
                </h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{pillar.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[0.68rem] tracking-[0.2em] text-ink uppercase">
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
