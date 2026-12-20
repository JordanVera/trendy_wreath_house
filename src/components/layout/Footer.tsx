import Image from "next/image";
import Link from "next/link";
import { contact, navigation, policies, servicePillars, site } from "@/data/site-content";

function telHref(display: string) {
  const digits = display.replace(/\D/g, "");
  return digits.length === 10 ? `tel:+1${digits}` : `tel:${digits}`;
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-gold/20 bg-charcoal text-ivory">
      <div className="relative z-10 mx-auto grid max-w-[1600px] gap-12 px-6 py-20 md:grid-cols-2 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-4">
          <Link href="/" className="inline-flex items-center gap-4">
            <Image
              src="/images/brand/logo.png"
              alt={site.name}
              width={96}
              height={96}
              className="h-18 w-18 object-contain"
            />
            <div>
              <p className="font-serif text-xl text-ivory">{site.name}</p>
              <p className="mt-0.5 text-[0.64rem] tracking-[0.24em] text-gold uppercase">
                {site.serviceArea}
              </p>
            </div>
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
            Seasonal décor, bespoke custom designs, and full-scale residential and commercial
            installations crafted to make every space feel elevated and welcoming throughout the year.
          </p>
          <div className="mt-7">
            <Link href="/contact" className="btn-outline">
              Request a Consultation
            </Link>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-col gap-3 lg:col-span-2">
          <p className="text-[0.68rem] tracking-[0.24em] text-gold uppercase">Explore</p>
          <div className="mt-2 flex flex-col gap-3">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="nav-link w-fit">
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className="nav-link w-fit">
              Contact
            </Link>
          </div>
        </nav>

        <div className="flex flex-col gap-3 lg:col-span-3">
          <p className="text-[0.68rem] tracking-[0.24em] text-gold uppercase">Services</p>
          <div className="mt-2 flex flex-col gap-3">
            {servicePillars.map((pillar) => (
              <Link
                key={pillar.id}
                href={`/services#${pillar.id}`}
                className="text-sm text-ivory/80 transition-colors hover:text-champagne"
              >
                {pillar.title}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5 text-sm lg:col-span-3">
          <p className="text-[0.68rem] tracking-[0.24em] text-gold uppercase">Direct Studio Contact</p>
          <div>
            <p className="text-xs tracking-[0.16em] text-muted uppercase">Email</p>
            <a
              href={`mailto:${contact.email}`}
              className="mt-1 inline-flex break-all text-xs tracking-[0.08em] text-ivory transition-colors hover:text-champagne"
            >
              {contact.email}
            </a>
          </div>
          <div>
            <p className="text-xs tracking-[0.16em] text-muted uppercase">Phone</p>
            <div className="mt-1 flex flex-col gap-1.5">
              {contact.phones.map((phone) => (
                <a key={phone} href={telHref(phone)} className="nav-link w-fit">
                  {phone}
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-6 pt-1">
            <a
              href={contact.instagram}
              className="nav-link"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <a
              href={contact.facebook}
              className="nav-link"
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-gold/15">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-3 px-6 py-7 text-xs tracking-[0.16em] text-muted uppercase sm:flex-row sm:items-center sm:justify-between lg:px-12">
          <p>
            © {site.year} {site.name}. All rights reserved.
          </p>
          <p className="flex gap-6">
            {policies.map((policy) => (
              <span key={policy.label}>{policy.label}</span>
            ))}
          </p>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="pointer-events-none absolute right-0 -bottom-4 left-0 text-center font-serif text-[11vw] leading-none whitespace-nowrap text-ivory/[0.03] select-none"
      >
        The Trendy Wreath House
      </p>
    </footer>
  );
}
