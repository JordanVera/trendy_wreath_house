import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CourseCatalog } from "@/components/courses/CourseCatalog";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Online courses",
  description:
    "Online wreath lessons and The Academy from The Trendy Wreath House. Study at your own table and enroll through Stripe.",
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
        <section className="relative overflow-hidden bg-ink text-ivory">
          <div className="mx-auto flex min-h-[88svh] max-w-[1680px] flex-col justify-end px-6 pt-36 pb-16 lg:px-12 lg:pb-24">
            <p className="hero-rise eyebrow">Online study</p>
            <h1 className="hero-rise display mt-6 max-w-4xl text-ivory">
              Learn the hand
              <span className="mt-1 block italic text-champagne">of the house.</span>
            </h1>
            <p className="hero-rise mt-8 max-w-md text-base leading-relaxed text-muted md:text-lg">
              Wreaths, arrangements, and the embellishments that finish them — taught online, at your own table.
            </p>
            <div className="hero-rise mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <a
                href="#academy"
                className="inline-flex min-h-11 items-center border border-gold/80 px-7 text-[0.72rem] tracking-[0.22em] text-ivory uppercase transition-colors duration-300 hover:bg-gold hover:text-ink"
              >
                The Academy
              </a>
              <a href="#lessons" className="nav-link inline-flex min-h-11 items-center">
                Studio lessons
              </a>
            </div>
          </div>
        </section>
        <Suspense fallback={<CatalogFallback />}>
          <Catalog searchParams={searchParams} />
        </Suspense>
        <section className="bg-charcoal text-ivory">
          <div className="mx-auto grid max-w-[1480px] gap-12 px-6 py-24 md:grid-cols-12 lg:px-12 lg:py-32">
            <div className="md:col-span-5">
              <p className="eyebrow">Enrollment</p>
              <h2 className="mt-5 font-serif text-[clamp(2.8rem,4.6vw,4.4rem)] leading-[0.92] tracking-[-0.03em]">
                Three quiet steps.
              </h2>
            </div>
            <ol className="flex flex-col gap-10 md:col-span-7">
              <Step number="01" title="Choose the study" body="The Academy continues through the month. A studio lesson is one design, taught once." />
              <Step number="02" title="Pay with Stripe" body="Checkout opens on Stripe, in the studio’s account. Cards and the other methods she already accepts are offered there." />
              <Step number="03" title="Watch from home" body="When payment clears, the studio sends access to the email you enter at checkout. A receipt comes from Stripe." />
            </ol>
          </div>
        </section>
        <section className="bg-ink text-ivory">
          <div className="mx-auto max-w-[1680px] px-6 py-20 lg:px-12">
            <p className="max-w-xl font-serif text-3xl leading-snug md:text-4xl">
              In-person study is arranged with the studio. This page is for the courses you can begin online.
            </p>
            <Link href="/#contact" className="nav-link mt-8 inline-flex min-h-11 items-center">
              Ask about a seat in the room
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
    <div className="bg-ivory px-6 py-24 lg:px-12" aria-hidden="true">
      <div className="mx-auto h-[70vh] max-w-[1680px] bg-[#ebe4d6]" />
    </div>
  );
}

function Step({ number, title, body }: { number: string; title: string; body: string }) {
  return (
    <li className="grid gap-4 border-t border-gold/30 pt-8 sm:grid-cols-[5rem_1fr]">
      <span className="font-serif text-4xl text-gold">{number}</span>
      <div>
        <h3 className="font-serif text-3xl leading-none">{title}</h3>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">{body}</p>
      </div>
    </li>
  );
}
