"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import {
  portfolioCategories,
  portfolioItems,
  type PortfolioCategory,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";

const VALID_CATEGORIES = new Set<string>(["all", "residential", "commercial", "seasonal", "custom"]);

export function PortfolioGrid() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("category") ?? "all";
  const initialCategory = VALID_CATEGORIES.has(initialParam)
    ? (initialParam as "all" | PortfolioCategory)
    : "all";

  const [selectedCategory, setSelectedCategory] = useState<"all" | PortfolioCategory>(initialCategory);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const nextParam = searchParams.get("category") ?? "all";
    if (VALID_CATEGORIES.has(nextParam)) {
      setSelectedCategory(nextParam as "all" | PortfolioCategory);
      setActiveIndex(null);
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    if (selectedCategory === "all") return portfolioItems;
    return portfolioItems.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeItem = activeIndex === null ? null : filtered[activeIndex] ?? null;

  useEffect(() => {
    if (activeIndex === null) return;
    const dialog = dialogRef.current;
    dialog?.querySelector<HTMLElement>("[data-close]")?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
        triggerRef.current?.focus();
      }
      if (event.key === "ArrowRight") {
        setActiveIndex((current) =>
          current === null ? current : (current + 1) % filtered.length,
        );
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((current) =>
          current === null ? current : (current - 1 + filtered.length) % filtered.length,
        );
      }
      if (event.key !== "Tab" || !dialog) return;
      const focusable = [...dialog.querySelectorAll<HTMLElement>("button, a")];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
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
    };
  }, [activeIndex, filtered.length]);

  return (
    <section className="bg-ink py-16 text-ivory lg:py-24">
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
        {/* Filter Bar */}
        <div className="flex flex-col gap-5 border-b border-gold/20 pb-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Filter portfolio by category">
            {portfolioCategories.map((category) => {
              const count =
                category.id === "all"
                  ? portfolioItems.length
                  : portfolioItems.filter((item) => item.category === category.id).length;
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category.id);
                    setActiveIndex(null);
                  }}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-2 border px-4 text-[0.7rem] tracking-[0.2em] uppercase transition-all duration-300",
                    active
                      ? "border-gold bg-gold text-ink font-medium"
                      : "border-gold/25 bg-charcoal text-ivory/85 hover:border-gold/60 hover:text-champagne",
                  )}
                >
                  <span>{category.label}</span>
                  <span className={cn("text-[0.65rem]", active ? "text-ink/75" : "text-gold")}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-xs tracking-[0.2em] text-muted uppercase">
            Showing {filtered.length} {filtered.length === 1 ? "installation" : "installations"}
          </p>
        </div>

        {/* Lookbook Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filtered.map((item, index) => {
            const isLandscape = item.width > item.height;
            return (
              <button
                key={item.id}
                type="button"
                onClick={(event) => {
                  triggerRef.current = event.currentTarget;
                  setActiveIndex(index);
                }}
                className={cn(
                  "image-mask group relative flex flex-col overflow-hidden border border-gold/15 bg-charcoal text-left transition-colors hover:border-gold/45",
                  isLandscape && selectedCategory === "all" ? "sm:col-span-2 lg:col-span-2" : "",
                )}
              >
                <div
                  className={cn(
                    "relative w-full overflow-hidden bg-espresso",
                    isLandscape && selectedCategory === "all" ? "aspect-[16/10]" : "aspect-[4/5]",
                  )}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                    style={{ objectPosition: item.objectPosition }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-75 transition-opacity duration-500 group-hover:opacity-95"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-[0.64rem] tracking-[0.24em] text-gold uppercase">
                      {item.space}
                    </p>
                    <h2 className="mt-1.5 font-serif text-2xl leading-tight text-ivory md:text-3xl">
                      {item.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ivory/75 md:text-sm">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Keyboard-Accessible Lightbox */}
      {activeItem && activeIndex !== null ? (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/96 p-4 backdrop-blur-sm md:p-10"
        >
          <div className="flex max-h-full w-full max-w-6xl flex-col border border-gold/25 bg-charcoal p-5 md:p-8">
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-gold/15 pb-4">
              <div>
                <p className="text-[0.66rem] tracking-[0.24em] text-gold uppercase">
                  {activeItem.space} · {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(filtered.length).padStart(2, "0")}
                </p>
                <h3 id={titleId} className="mt-1 font-serif text-3xl text-ivory">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                data-close
                onClick={() => {
                  const trigger = triggerRef.current;
                  setActiveIndex(null);
                  trigger?.focus();
                }}
                className="inline-flex min-h-11 items-center gap-2 border border-gold/30 px-4 text-[0.7rem] tracking-[0.2em] text-ivory uppercase transition-colors hover:border-gold hover:text-champagne"
              >
                <X className="h-4 w-4 text-gold" />
                Close
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-ink/60">
              <Image
                src={activeItem.src}
                alt={activeItem.alt}
                width={activeItem.width}
                height={activeItem.height}
                className="max-h-[62svh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="mt-5 flex flex-col gap-4 border-t border-gold/15 pt-5 md:flex-row md:items-center md:justify-between">
              <p className="max-w-xl text-sm leading-relaxed text-muted">{activeItem.subtitle}</p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((current) =>
                      current === null
                        ? current
                        : (current - 1 + filtered.length) % filtered.length,
                    )
                  }
                  className="inline-flex min-h-11 items-center gap-2 border border-gold/30 px-4 text-[0.68rem] tracking-[0.2em] text-ivory uppercase transition-colors hover:border-gold"
                >
                  <ArrowLeft className="h-3.5 w-3.5 text-gold" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((current) =>
                      current === null ? current : (current + 1) % filtered.length,
                    )
                  }
                  className="inline-flex min-h-11 items-center gap-2 border border-gold/30 px-4 text-[0.68rem] tracking-[0.2em] text-ivory uppercase transition-colors hover:border-gold"
                >
                  Next
                  <ArrowRight className="h-3.5 w-3.5 text-gold" />
                </button>
                <Link
                  href={`/contact?service=${activeItem.category}`}
                  className="btn-gold"
                >
                  Inquire About This Look
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
