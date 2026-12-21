import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EnrollForm } from "@/components/courses/EnrollForm";
import { loadCourseOffers, type CourseOffer } from "@/lib/course-checkout";

export async function CourseCatalog({ canceledId }: { canceledId?: string }) {
  const { status, offers } = await loadCourseOffers();
  const featured =
    offers.find((offer) => offer.featured) ?? (offers.length === 1 ? offers[0] : undefined);
  const lessons = featured ? offers.filter((offer) => offer.id !== featured.id) : offers;
  const canceled = offers.find((offer) => offer.id === canceledId);

  if (status !== "connected" || offers.length === 0) {
    return (
      <section className="bg-ink py-20 text-ivory lg:py-28">
        <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
          <div className="grid items-center gap-12 border border-gold/25 bg-charcoal p-8 md:p-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow">
                {status === "error" ? "Temporary Sync Issue" : "Live Stripe Catalog"}
              </p>
              <h2 className="display-page mt-4 text-ivory">
                {status === "error"
                  ? "Unable to reach the Academy catalog right now."
                  : "The Trendy Wreath Academy."}
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
                {status === "error"
                  ? "Please refresh in a moment or reach out to the studio directly if you need help enrolling."
                  : "Academy membership syncs live from Stripe. If enrollment is not open yet, reach out below and the studio will help you join."}
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Link href="/contact?service=general" className="btn-gold">
                  Inquire About Courses
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link href="/portfolio" className="btn-outline">
                  Explore Studio Work
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/4.5] overflow-hidden border border-gold/20 bg-espresso">
                <Image
                  src="/images/portfolio/img-0994.webp"
                  alt="Detailed studio ribbon and gilded magnolia work from The Trendy Wreath House"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      {canceled ? (
        <div className="bg-espresso border-b border-gold/25">
          <p
            className="mx-auto max-w-[1600px] px-6 py-4 text-sm text-champagne lg:px-12"
            role="status"
          >
            Checkout for <span className="font-medium text-ivory">{canceled.title}</span> was closed
            before payment. Nothing was charged.
          </p>
        </div>
      ) : null}

      {featured ? <FeaturedCourse offer={featured} /> : null}

      {lessons.length > 0 ? (
        <section id="lessons" className="bg-ink py-24 text-ivory lg:py-32">
          <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow">Available Online</p>
                <h2 className="display-page mt-4 max-w-2xl text-ivory">
                  Studio lessons &amp;
                  <span className="mt-1 block italic text-champagne">signature techniques.</span>
                </h2>
              </div>
              <p className="text-xs tracking-[0.2em] text-muted uppercase">
                {lessons.length} {lessons.length === 1 ? "course" : "courses"} live via Stripe
              </p>
            </div>

            <ul className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {lessons.map((lesson) => (
                <li key={lesson.id}>
                  <CourseCard offer={lesson} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}

function FeaturedCourse({ offer }: { offer: CourseOffer }) {
  return (
    <section id="featured-course" className="bg-alabaster text-ink">
      <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-6 py-20 lg:grid-cols-12 lg:gap-16 lg:px-12 lg:py-28">
        <div className="relative aspect-[4/4.6] overflow-hidden border border-ink/15 bg-ink/10 lg:col-span-5">
          <Image
            src={offer.image}
            alt={offer.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
          />
        </div>
        <div className="lg:col-span-7">
          <p className="text-[0.72rem] font-medium tracking-[0.26em] text-[#8a6f39] uppercase">
            Featured · {offer.kicker}
          </p>
          <h2 className="display-page mt-4 text-ink">{offer.title}</h2>
          {offer.summary ? (
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/75 md:text-lg">
              {offer.summary}
            </p>
          ) : null}
          {offer.details.length > 0 ? (
            <ul className="mt-8 flex max-w-xl flex-col gap-3 border-t border-ink/15 pt-7 text-sm text-ink/80 md:text-base">
              {offer.details.map((detail) => (
                <li key={detail} className="flex items-start gap-3">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#9b7d42]" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          ) : null}
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <EnrollForm
              productId={offer.id}
              label={`${offer.billing === "subscription" ? "Join" : "Enroll"} · ${offer.priceLabel}`}
              tone="light"
            />
            {offer.duration ? (
              <p className="text-xs tracking-[0.2em] text-ink/60 uppercase">{offer.duration}</p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

function CourseCard({ offer }: { offer: CourseOffer }) {
  return (
    <article className="flex h-full flex-col border border-gold/20 bg-charcoal transition-colors hover:border-gold/45">
      <div className="image-mask relative aspect-[4/4.5] overflow-hidden bg-espresso">
        <Image
          src={offer.image}
          alt={offer.alt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-7">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[0.66rem] tracking-[0.22em] text-gold uppercase">{offer.kicker}</p>
          {offer.duration ? (
            <p className="text-[0.66rem] tracking-[0.18em] text-muted uppercase">
              {offer.duration}
            </p>
          ) : null}
        </div>
        <h3 className="mt-3 font-serif text-3xl leading-tight text-ivory">{offer.title}</h3>
        {offer.summary ? (
          <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{offer.summary}</p>
        ) : (
          <div className="flex-1" />
        )}
        {offer.details.length > 0 ? (
          <ul className="mt-5 flex flex-col gap-2 border-t border-gold/15 pt-5 text-xs text-ivory/75">
            {offer.details.map((detail) => (
              <li key={detail} className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-1 w-1 shrink-0 bg-gold" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        ) : null}
        <div className="mt-7 flex items-center justify-between gap-4 border-t border-gold/15 pt-6">
          <p className="font-serif text-2xl text-champagne">{offer.priceLabel}</p>
          <EnrollForm productId={offer.id} label="Enroll" />
        </div>
      </div>
    </article>
  );
}
