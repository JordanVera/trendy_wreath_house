"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { hero, heroSlides } from "@/data/site-content";
import { cn } from "@/lib/utils";

const SLIDE_INTERVAL_MS = 6500;

export function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % heroSlides.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = heroSlides[active];

  return (
    <section
      id="home"
      className="relative flex min-h-[96svh] items-end overflow-hidden bg-ink text-ivory"
    >
      {/* Full-bleed installation photography crossfade */}
      <div className="absolute inset-0">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.src}
            aria-hidden={index !== active}
            className={cn(
              "absolute inset-0 transition-opacity duration-[1400ms] ease-out",
              index === active ? "opacity-100" : "opacity-0",
            )}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: slide.objectPosition }}
            />
          </div>
        ))}
        {/* Warm obsidian-and-amber editorial scrims for rich contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/45 to-ink/10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-ink/25"
        />
      </div>

      {/* Main editorial content */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1600px] gap-12 px-6 pt-36 pb-14 lg:grid-cols-12 lg:items-end lg:px-12 lg:pb-20">
        <div className="lg:col-span-8">
          <p className="hero-rise eyebrow">{hero.eyebrow}</p>
          <h1 className="hero-rise-delay-1 display mt-5 max-w-4xl text-ivory">
            {hero.title[0]}
            <span className="mt-1.5 block italic text-champagne">{hero.title[1]}</span>
          </h1>
          <p className="hero-rise-delay-2 mt-7 max-w-xl text-base leading-relaxed text-ivory/85 md:text-lg">
            {hero.body}
          </p>
          <div className="hero-rise-delay-2 mt-9 flex flex-wrap items-center gap-4">
            <Link href={hero.primary.href} className="btn-gold">
              {hero.primary.label}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link href={hero.secondary.href} className="btn-outline">
              {hero.secondary.label}
            </Link>
          </div>
        </div>

        {/* Scene switcher */}
        <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
          <div className="w-full max-w-sm border border-gold/25 bg-ink/75 p-5 backdrop-blur-md">
            <div className="flex items-center justify-between text-[0.65rem] tracking-[0.22em] text-gold uppercase">
              <span>Featured Installation</span>
              <span>
                {String(active + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
              </span>
            </div>
            <p className="mt-2.5 font-serif text-xl text-ivory">{currentSlide.label}</p>
            <div className="mt-4 flex items-center gap-2" role="tablist" aria-label="Featured installations">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.src}
                  type="button"
                  role="tab"
                  aria-selected={index === active}
                  aria-label={`Show ${slide.label}`}
                  onClick={() => setActive(index)}
                  className={cn(
                    "h-1 flex-1 transition-all duration-500",
                    index === active ? "bg-gold" : "bg-ivory/25 hover:bg-ivory/50",
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
