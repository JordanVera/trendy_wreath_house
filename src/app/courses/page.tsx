import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { CourseCatalog } from '@/components/courses/CourseCatalog';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';

export const metadata: Metadata = {
  title: 'The Trendy Wreath Academy',
  description:
    'Monthly Academy membership from The Trendy Wreath House, with weekly tutorials, Q&A, and a private design community. Enroll securely through Stripe Checkout.',
};

export default function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ canceled?: string | string[] }>;
}) {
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
        <section className="border-b border-gold/20 bg-charcoal pt-36 pb-20 text-ivory lg:pt-44 lg:pb-24">
          <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
            <p className="hero-rise eyebrow">The Trendy Wreath Academy</p>
            <h1 className="hero-rise-delay-1 display mt-5 max-w-4xl text-ivory">
              Learn the craft
              <span className="mt-1 block italic text-champagne">
                of the house.
              </span>
            </h1>
            <p className="hero-rise-delay-2 mt-7 max-w-2xl text-base leading-relaxed text-ivory/80 md:text-lg">
              A monthly membership for makers and wreath designers — weekly
              tutorials, live Q&amp;A, and a private studio community, enrolled
              securely through Stripe Checkout.
            </p>
          </div>
        </section>

        <Suspense fallback={<CatalogFallback />}>
          <Catalog searchParams={searchParams} />
        </Suspense>

        <section className="border-t border-gold/20 bg-charcoal text-ivory">
          <div className="mx-auto grid max-w-[1600px] gap-12 px-6 py-24 md:grid-cols-12 lg:px-12 lg:py-28">
            <div className="md:col-span-5">
              <p className="eyebrow">How Enrollment Works</p>
              <h2 className="display-page mt-4 text-ivory">
                Simple, secure
                <span className="mt-1 block italic text-champagne">
                  from checkout to studio.
                </span>
              </h2>
            </div>
            <ol className="flex flex-col gap-8 md:col-span-7">
              <Step
                number="01"
                title="Join The Academy"
                body="Review the live membership details and monthly price, then enroll when you are ready to begin."
              />
              <Step
                number="02"
                title="Complete checkout with Stripe"
                body="Enrollment opens securely on Stripe Checkout with instant receipts and flexible payment methods."
              />
              <Step
                number="03"
                title="Receive your studio access"
                body="Once payment clears, access instructions are delivered to the email address entered at checkout."
              />
            </ol>
          </div>
        </section>

        <section className="border-t border-gold/15 bg-ink text-ivory">
          <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-6 px-6 py-16 md:flex-row md:items-center lg:px-12">
            <div>
              <p className="font-serif text-3xl text-ivory">
                Looking for residential or commercial installations instead?
              </p>
              <p className="mt-2 text-sm text-muted">
                Book a private consultation for your home, storefront, or
                seasonal calendar.
              </p>
            </div>
            <Link href="/contact" className="btn-outline">
              Book a Consultation
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

async function Catalog({
  searchParams,
}: {
  searchParams: Promise<{ canceled?: string | string[] }>;
}) {
  const params = await searchParams;
  const canceled = params.canceled;
  const canceledId = Array.isArray(canceled) ? canceled[0] : canceled;
  return <CourseCatalog canceledId={canceledId} />;
}

function CatalogFallback() {
  return (
    <div className="bg-ink px-6 py-24 lg:px-12" aria-hidden="true">
      <div className="mx-auto grid max-w-[1600px] gap-8 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="aspect-[4/5] bg-charcoal" />
        ))}
      </div>
    </div>
  );
}

function Step({
  number,
  title,
  body,
}: {
  number: string;
  title: string;
  body: string;
}) {
  return (
    <li className="grid gap-4 border-t border-gold/25 pt-7 sm:grid-cols-[4.5rem_1fr]">
      <span className="font-serif text-4xl text-gold">{number}</span>
      <div>
        <h3 className="font-serif text-3xl leading-tight text-ivory">
          {title}
        </h3>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
          {body}
        </p>
      </div>
    </li>
  );
}
