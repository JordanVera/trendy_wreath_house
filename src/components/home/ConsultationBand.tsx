import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { contact } from "@/data/site-content";

export function ConsultationBand() {
  return (
    <section aria-labelledby="consultation-cta-heading" className="relative overflow-hidden bg-charcoal text-ivory">
      <div className="absolute inset-0">
        <Image
          src="/images/portfolio/img-0965.webp"
          alt="Luxury blush and champagne fireplace mantel garland and twin holiday trees"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/85 to-ink/70"
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1600px] items-center gap-10 px-6 py-24 lg:grid-cols-12 lg:px-12 lg:py-32">
        <div className="lg:col-span-8">
          <p className="eyebrow !text-ivory">Begin Your Project</p>
          <h2 id="consultation-cta-heading" className="display-page mt-4 text-ivory">
            Ready to transform
            <span className="mt-1 block italic text-ivory/85">your home or commercial space?</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/80 md:text-lg">
            Tell us about your residence, storefront, or upcoming season. We book residential and
            commercial installations throughout the year across {contact.location}.
          </p>
        </div>
        <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:items-end">
          <Link href="/contact" className="btn-light">
            Book a Consultation
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <p className="text-xs tracking-[0.18em] text-ivory/60 uppercase">
            Or call {contact.phones[0]}
          </p>
        </div>
      </div>
    </section>
  );
}
