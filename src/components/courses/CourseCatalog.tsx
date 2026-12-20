import Image from "next/image";
import { loadCourseOffers, type CourseOffer } from "@/lib/course-checkout";
import { EnrollForm } from "@/components/courses/EnrollForm";

export async function CourseCatalog({ canceledId }: { canceledId?: string }) {
  const offers = await loadCourseOffers();
  const academy = offers.find((offer) => offer.featured);
  const lessons = offers.filter((offer) => !offer.featured);
  const connected = offers.some((offer) => offer.purchasable);
  const canceled = offers.find((offer) => offer.id === canceledId);

  return (
    <>
      {canceled ? (
        <p className="mx-auto max-w-[1680px] px-6 pt-10 text-sm text-champagne lg:px-12" role="status">
          Checkout for {canceled.title} was closed before payment. Nothing was charged.
        </p>
      ) : null}
      {academy ? <Academy offer={academy} /> : null}
      <section id="lessons" className="bg-ink py-24 text-ivory md:py-32">
        <div className="mx-auto max-w-[1680px] px-6 lg:px-12">
          <p className="eyebrow">Studio lessons</p>
          <h2 className="mt-5 max-w-xl font-serif text-[clamp(3rem,5.5vw,5.6rem)] leading-[0.92] tracking-[-0.03em]">
            One design,
            <span className="block italic text-champagne">taught all the way through.</span>
          </h2>
          <ul className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2 xl:grid-cols-3">
            {lessons.map((lesson) => (
              <li key={lesson.id}>
                <Lesson offer={lesson} />
              </li>
            ))}
          </ul>
          {connected ? null : (
            <p className="mt-16 max-w-lg text-sm leading-relaxed text-muted">
              Enrollment opens shortly. The lessons above are what the studio teaches online.
            </p>
          )}
        </div>
      </section>
    </>
  );
}

function Academy({ offer }: { offer: CourseOffer }) {
  return (
    <section id="academy" className="bg-ivory text-ink">
      <div className="mx-auto grid max-w-[1680px] items-center gap-14 px-6 py-24 lg:grid-cols-12 lg:px-12 lg:py-32">
        <div className="relative aspect-[4/5] overflow-hidden bg-[#ebe4d6] lg:col-span-5">
          <Image
            src={offer.image}
            alt={offer.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
            style={{ objectPosition: offer.objectPosition }}
          />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="eyebrow">The online studio</p>
          <h2 className="mt-5 font-serif text-[clamp(3.2rem,5.6vw,5.8rem)] leading-[0.92] tracking-[-0.03em]">
            {offer.title}
          </h2>
          <p className="mt-8 max-w-md text-base leading-relaxed text-ink/75 md:text-lg">{offer.summary}</p>
          <ul className="mt-8 flex max-w-md flex-col gap-3 border-t border-gold/40 pt-8">
            {offer.details.map((detail) => (
              <li key={detail} className="text-sm leading-relaxed text-ink/80">
                {detail}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <EnrollForm
              courseId={offer.id}
              purchasable={offer.purchasable}
              label={offer.priceLabel ? `Enroll · ${offer.priceLabel}` : "Enroll"}
              tone="light"
            />
            {offer.duration ? (
              <p className="text-[0.68rem] tracking-[0.18em] text-ink/50 uppercase">{offer.duration}</p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

function Lesson({ offer }: { offer: CourseOffer }) {
  return (
    <article className="flex h-full flex-col">
      <div className="image-mask relative aspect-[4/5] overflow-hidden bg-charcoal">
        <Image
          src={offer.image}
          alt={offer.alt}
          fill
          sizes="(max-width: 768px) 100vw, 30vw"
          className="object-cover"
          style={{ objectPosition: offer.objectPosition }}
        />
      </div>
      <p className="mt-5 text-[0.68rem] tracking-[0.18em] text-gold uppercase">{offer.kicker}</p>
      <h3 className="mt-2 font-serif text-4xl leading-none">{offer.title}</h3>
      <p className="mt-4 max-w-sm flex-1 text-sm leading-relaxed text-muted">{offer.summary}</p>
      <div className="mt-6 flex flex-col items-start gap-3">
        {offer.priceLabel ? <p className="font-serif text-2xl text-champagne">{offer.priceLabel}</p> : null}
        {offer.duration ? (
          <p className="text-[0.68rem] tracking-[0.18em] text-muted uppercase">{offer.duration}</p>
        ) : null}
        <EnrollForm courseId={offer.id} purchasable={offer.purchasable} label="Enroll" />
      </div>
    </article>
  );
}
