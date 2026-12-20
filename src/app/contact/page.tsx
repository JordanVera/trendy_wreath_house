import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { ConsultationForm } from "@/components/contact/ConsultationForm";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { contact } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Schedule a residential, commercial, or seasonal décor consultation with The Trendy Wreath House in The Woodlands and Greater Houston.",
};

function telHref(display: string) {
  const digits = display.replace(/\D/g, "");
  return digits.length === 10 ? `tel:+1${digits}` : `tel:${digits}`;
}

export default function ContactPage() {
  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-ivory focus:px-4 focus:py-3 focus:text-ink"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="content" className="bg-ink text-ivory">
        <section className="pt-36 pb-24 lg:pt-44 lg:pb-32">
          <div className="mx-auto grid max-w-[1600px] gap-14 px-6 lg:grid-cols-12 lg:px-12">
            {/* Left Studio Info */}
            <div className="lg:col-span-5">
              <p className="hero-rise eyebrow">Consultation &amp; Inquiries</p>
              <h1 className="hero-rise-delay-1 display mt-5 text-ivory">
                Let’s design
                <span className="mt-1 block italic text-champagne">something unforgettable.</span>
              </h1>
              <p className="hero-rise-delay-2 mt-7 max-w-md text-base leading-relaxed text-ivory/80 md:text-lg">
                Tell us about your home, storefront, hospitality venue, or custom seasonal piece.
                We accept residential and commercial projects throughout the year.
              </p>

              <div className="mt-12 flex flex-col gap-6 border-t border-gold/20 pt-8 text-sm">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <div>
                    <p className="text-[0.68rem] tracking-[0.22em] text-gold uppercase">Service Area</p>
                    <p className="mt-1 text-ivory/90">{contact.location}</p>
                    <p className="mt-1 text-xs text-muted">
                      On-site installations for residences, boutiques, offices, and hospitality venues.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <div>
                    <p className="text-[0.68rem] tracking-[0.22em] text-gold uppercase">Direct Phone</p>
                    <div className="mt-1 flex flex-col gap-1">
                      {contact.phones.map((phone) => (
                        <a key={phone} href={telHref(phone)} className="nav-link w-fit">
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <div>
                    <p className="text-[0.68rem] tracking-[0.22em] text-gold uppercase">Email</p>
                    <a href={`mailto:${contact.email}`} className="nav-link mt-1 inline-flex">
                      {contact.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Consultation Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="h-[620px] border border-gold/20 bg-charcoal" aria-hidden="true" />
                }
              >
                <ConsultationForm />
              </Suspense>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
