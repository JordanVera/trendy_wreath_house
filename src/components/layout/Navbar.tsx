"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { contact, navigation, site } from "@/data/site-content";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const overlay = pathname === "/" && !solid && !open;

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousFocus = menuButtonRef.current;
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const root = document.getElementById(menuId);
      if (!root) return;
      const items = [...root.querySelectorAll<HTMLElement>("a, button")];
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [menuId, open]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-500",
        open
          ? "border-b border-ink/10 bg-ivory py-2.5"
          : overlay
            ? "border-b border-transparent bg-gradient-to-b from-ink/80 via-ink/35 to-transparent py-4"
            : "border-b border-ink/10 bg-ivory/95 py-2.5 backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex h-[var(--header-height)] max-w-[1600px] items-center justify-between px-6 lg:px-12">
        <Link href="/" className="group flex items-center gap-3.5 shrink-0">
          <Image
            src="/images/brand/logo.png"
            alt={site.name}
            width={88}
            height={88}
            priority
            className="h-14 w-14 object-contain transition-transform duration-500 group-hover:scale-[1.03] md:h-16 md:w-16"
          />
          <span className="hidden flex-col xl:flex">
            <span className={cn("font-serif text-lg tracking-wide", overlay ? "text-ivory" : "text-ink")}>
              {site.name}
            </span>
            <span
              className={cn(
                "text-[0.6rem] tracking-[0.26em] uppercase",
                overlay ? "text-ivory/80" : "text-ink/70",
              )}
            >
              Seasonal &amp; Architectural Décor
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-active={isActive(item.href)}
              className={cn("nav-link", overlay && "nav-link-on-dark")}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className={cn("hidden sm:inline-flex", overlay ? "btn-outline-light" : "btn-outline")}
          >
            Book Consultation
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            className={cn(
              "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 border px-3 text-[0.7rem] tracking-[0.22em] uppercase transition-colors lg:hidden",
              overlay
                ? "border-ivory/30 text-ivory hover:border-ivory"
                : "border-ink/20 text-ink hover:border-ink",
            )}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>{open ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {open ? (
        <div
          id={menuId}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 flex flex-col bg-ivory px-6 pt-6 pb-10 lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-ink/10 pb-5">
            <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3">
              <Image
                src="/images/brand/logo.png"
                alt={site.name}
                width={64}
                height={64}
                className="h-12 w-12 object-contain"
              />
              <span className="font-serif text-lg text-ink">{site.name}</span>
            </Link>
            <button
              ref={closeRef}
              type="button"
              className="inline-flex min-h-11 items-center gap-2 px-2 text-[0.72rem] tracking-[0.22em] text-ink uppercase"
              onClick={() => setOpen(false)}
            >
              <X className="h-4 w-4" />
              Close
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-10 flex flex-col gap-4">
            {[...navigation, { label: "Book Consultation", href: "/contact" }].map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-baseline gap-4 border-b border-ink/10 pb-3 font-serif text-[clamp(2rem,9vw,3.1rem)] leading-none transition-colors",
                  isActive(item.href) ? "text-ink" : "text-ink/80 hover:text-ink",
                )}
              >
                <span className="font-sans text-xs tracking-[0.22em] text-ink/55">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto pt-8 text-sm text-muted">
            <p className="text-[0.68rem] tracking-[0.22em] text-ink uppercase">{contact.location}</p>
            <p className="mt-2">{contact.email}</p>
          </div>
        </div>
      ) : null}
    </header>
  );
}
