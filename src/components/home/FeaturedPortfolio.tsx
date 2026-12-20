import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { portfolioItems } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const featuredIds = [
  "champagne-bay-salon",
  "verve-commercial-storefront",
  "grand-wrought-iron-staircase",
  "obsidian-suite-headboard",
  "autumn-jeweled-tablescape",
  "snowy-owl-double-doors",
] as const;

const cardSpans = [
  "md:col-span-7 md:aspect-[4/3]",
  "md:col-span-5 md:aspect-[4/5]",
  "md:col-span-5 md:aspect-[4/5]",
  "md:col-span-7 md:aspect-[4/3]",
  "md:col-span-7 md:aspect-[16/10]",
  "md:col-span-5 md:aspect-[4/5]",
];

export function FeaturedPortfolio() {
  const featured = featuredIds
    .map((id) => portfolioItems.find((item) => item.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section aria-labelledby="featured-work-heading" className="bg-ink py-24 text-ivory lg:py-32">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow">Selected Installations</p>
            <h2 id="featured-work-heading" className="display-page mt-4 text-ivory">
              Our work,
              <span className="mt-1 block italic text-champagne">in full scale.</span>
            </h2>
          </div>
          <div className="md:col-span-5 md:flex md:flex-col md:items-end md:text-right">
            <p className="max-w-md text-sm leading-relaxed text-muted md:text-base">
              Every project is composed on site — honoring the architecture, palette, and welcome
              of the home or business it dresses.
            </p>
            <Link href="/portfolio" className="btn-outline mt-6">
              View Full Portfolio
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-12 lg:gap-8">
          {featured.map((item, index) => (
            <article key={item.id} className={cn("col-span-12", cardSpans[index]?.split(" ")[0])}>
              <Link href={`/portfolio?category=${item.category}`} className="group block">
                <ImageReveal>
                  <div
                    className={cn(
                      "image-mask relative aspect-[4/5] w-full overflow-hidden border border-gold/15 bg-charcoal",
                      cardSpans[index]?.split(" ")[1],
                    )}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 55vw"
                      className="object-cover"
                      style={{ objectPosition: item.objectPosition }}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                      <p className="text-[0.65rem] tracking-[0.24em] text-gold uppercase">
                        {item.space}
                      </p>
                      <h3 className="mt-2 font-serif text-3xl leading-none text-ivory md:text-4xl">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 max-w-md text-sm text-ivory/80">{item.subtitle}</p>
                    </div>
                  </div>
                </ImageReveal>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
