import { Reveal } from "@/components/motion/Reveal";
import { processSteps } from "@/data/site-content";

export function ProcessSection() {
  return (
    <section aria-labelledby="process-heading" className="border-t border-gold/20 bg-charcoal py-24 text-ivory lg:py-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="eyebrow">The Experience</p>
            <h2 id="process-heading" className="display-page mt-4 text-ivory">
              Effortless from concept
              <span className="mt-1 block italic text-champagne">to final reveal.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted md:text-base lg:col-span-5 lg:col-start-8">
            We handle design, sourcing, custom fabrication, white-glove installation, and optional
            post-season takedown so you can simply walk into a transformed space.
          </p>
        </div>

        <ol className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.07}>
              <li className="flex h-full flex-col border-t border-gold/35 pt-7">
                <span className="font-serif text-5xl leading-none text-gold">{step.number}</span>
                <h3 className="mt-6 font-serif text-3xl leading-tight text-ivory">{step.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">{step.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
