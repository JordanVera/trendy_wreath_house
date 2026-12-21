'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  type CSSProperties,
  type FocusEvent,
  type KeyboardEvent,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { hero, heroSlides } from '@/data/site-content';
import { cn } from '@/lib/utils';

const SLIDE_INTERVAL_MS = 7500;

function subscribeReducedMotion(onStoreChange: () => void) {
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  mediaQuery.addEventListener('change', onStoreChange);
  return () => mediaQuery.removeEventListener('change', onStoreChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function Hero() {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const pauseButtonRef = useRef<HTMLButtonElement>(null);

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  const isAutoPlaying = !isPaused && !prefersReducedMotion;

  useEffect(() => {
    if (!isAutoPlaying) return;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % heroSlides.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying]);

  const showPrevious = () => {
    setIsPaused(true);
    setActive(
      (current) => (current - 1 + heroSlides.length) % heroSlides.length,
    );
  };

  const showNext = () => {
    setIsPaused(true);
    setActive((current) => (current + 1) % heroSlides.length);
  };

  const togglePlayback = () => {
    if (prefersReducedMotion) return;
    setIsPaused((paused) => !paused);
  };

  const handleFocusCapture = (event: FocusEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    if (target === pauseButtonRef.current) {
      if (target.matches(':focus-visible')) {
        setIsPaused(true);
      }
      return;
    }

    setIsPaused(true);
  };

  const handleControlsKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showPrevious();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showNext();
    }
  };

  const currentSlide = heroSlides[active];
  const slideCounter = String(active + 1).padStart(2, '0');
  const slideTotal = String(heroSlides.length).padStart(2, '0');

  return (
    <section
      id="home"
      aria-label="Featured seasonal installations"
      onFocusCapture={handleFocusCapture}
      className="relative flex min-h-[96svh] lg:min-h-[100svh] items-end overflow-hidden bg-ink text-ivory"
    >
      {/* Full-bleed installation photography with slow cinematic crossfade */}
      <div className="absolute inset-0">
        {heroSlides.map((slide, index) => {
          const isCurrent = index === active;
          const focalStyle = {
            '--hero-pos-mobile': slide.mobileObjectPosition,
            '--hero-pos-desktop': slide.objectPosition,
          } as CSSProperties;

          return (
            <div
              key={slide.src}
              aria-hidden={!isCurrent}
              className={cn(
                'absolute inset-0',
                prefersReducedMotion
                  ? 'transition-none'
                  : 'transition-opacity duration-[1600ms] ease-[var(--ease-luxury)]',
                isCurrent ? 'opacity-100' : 'opacity-0',
              )}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                style={focalStyle}
                className={cn(
                  'object-cover [object-position:var(--hero-pos-mobile)] md:[object-position:var(--hero-pos-desktop)]',
                  prefersReducedMotion
                    ? 'scale-100 transition-none'
                    : 'transition-transform duration-[2200ms] ease-[var(--ease-luxury)]',
                  !prefersReducedMotion &&
                    (isCurrent ? 'scale-100' : 'scale-[1.035]'),
                )}
              />
            </div>
          );
        })}

        {/* Subtle top veil to protect navbar contrast while keeping the installation luminous */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-ink/70 via-ink/25 to-transparent"
        />

        {/* Localized bottom-left atmospheric scrim concentrated behind editorial copy */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_92%_78%_at_18%_84%,rgba(13,12,10,0.82)_0%,rgba(13,12,10,0.52)_48%,rgba(13,12,10,0.12)_76%,transparent_94%)] lg:bg-[radial-gradient(ellipse_68%_82%_at_16%_82%,rgba(13,12,10,0.84)_0%,rgba(13,12,10,0.52)_48%,rgba(13,12,10,0.12)_74%,transparent_92%)]"
        />

        {/* Soft left-edge fade on wide screens to anchor copy without dimming right-hand focal work */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[58%] bg-gradient-to-r from-ink/50 via-ink/18 to-transparent lg:block"
        />

        {/* Velvety bottom floor fade grounding the caption rail into the charcoal band below */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[76%] bg-gradient-to-t from-ink/94 via-ink/55 to-transparent sm:h-[56%] sm:via-ink/46"
        />
      </div>

      {/* Main editorial composition + discreet bottom caption rail */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col justify-end px-6 pt-36 pb-8 lg:px-12 lg:pt-44 lg:pb-11">
        <div className="max-w-4xl">
          <p className="hero-rise eyebrow flex items-center gap-3.5 !text-champagne [text-shadow:0_1px_16px_rgba(13,12,10,0.9)]">
            <span aria-hidden="true" className="h-px w-8 bg-gold/85" />
            <span>{hero.eyebrow}</span>
          </p>

          <h1 className="hero-rise-delay-1 display mt-5 text-ivory [text-shadow:0_2px_28px_rgba(13,12,10,0.55)]">
            {hero.title[0]}
            <span className="mt-2 block italic text-champagne">
              {hero.title[1]}
            </span>
          </h1>

          <p className="hero-rise-delay-2 mt-7 max-w-[34rem] text-base leading-[1.7] text-ivory/90 [text-shadow:0_1px_18px_rgba(13,12,10,0.6)] md:text-[1.0625rem]">
            {hero.body}
          </p>

          <div className="hero-rise-delay-2 mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href={hero.primary.href} className="btn-gold group">
              {hero.primary.label}
              <ArrowRight
                className={cn(
                  'h-3.5 w-3.5',
                  !prefersReducedMotion &&
                    'transition-transform duration-300 ease-[var(--ease-luxury)] group-hover:translate-x-0.5',
                )}
              />
            </Link>

            <Link
              href={hero.secondary.href}
              className="group inline-flex min-h-11 items-center gap-2.5 py-2 text-[0.72rem] font-medium tracking-[0.22em] text-ivory/90 uppercase transition-colors duration-300 hover:text-champagne"
            >
              <span className="border-b border-gold/50 pb-1 transition-colors duration-300 group-hover:border-champagne">
                {hero.secondary.label}
              </span>
              <ArrowRight
                className={cn(
                  'h-3.5 w-3.5 text-gold transition-colors duration-300 group-hover:text-champagne',
                  !prefersReducedMotion &&
                    'transition-transform duration-300 ease-[var(--ease-luxury)] group-hover:translate-x-0.5',
                )}
              />
            </Link>
          </div>
        </div>

        {/* Understated architectural caption rail */}
        <div className="relative mt-12 pt-5 lg:mt-16">
          {/* Hairline rail with quiet active-scene position accent */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-ivory/15"
          >
            <div
              className={cn(
                'h-full bg-gold/80',
                prefersReducedMotion
                  ? 'transition-none'
                  : 'transition-transform duration-700 ease-[var(--ease-luxury)]',
              )}
              style={{
                width: `${100 / heroSlides.length}%`,
                transform: `translateX(${active * 100}%)`,
              }}
            />
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div
              aria-live={isAutoPlaying ? 'off' : 'polite'}
              aria-atomic="true"
              className="flex min-w-0 items-baseline gap-3.5 sm:items-center sm:gap-5"
            >
              <span className="shrink-0 font-serif text-base tracking-[0.14em] text-champagne tabular-nums">
                {slideCounter}
                <span className="mx-1.5 text-ivory/35">/</span>
                <span className="font-sans text-[0.68rem] tracking-[0.22em] text-ivory/55">
                  {slideTotal}
                </span>
              </span>

              <span
                aria-hidden="true"
                className="hidden h-3.5 w-px shrink-0 bg-gold/35 sm:block"
              />

              <p className="font-serif text-[1.05rem] leading-snug tracking-[0.015em] text-ivory/90 sm:truncate md:text-lg">
                {currentSlide.label}
              </p>
            </div>

            <div
              role="group"
              aria-label="Featured installation controls"
              onKeyDown={handleControlsKeyDown}
              className="flex shrink-0 items-center gap-2 self-start sm:self-auto"
            >
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous installation"
                className="inline-flex min-h-11 min-w-11 items-center justify-center border border-ivory/15 bg-ink/30 text-ivory/80 transition-colors duration-300 hover:border-gold/60 hover:bg-ink/55 hover:text-champagne focus-visible:border-gold focus-visible:text-champagne"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                ref={pauseButtonRef}
                type="button"
                onClick={togglePlayback}
                disabled={prefersReducedMotion}
                aria-pressed={!isAutoPlaying}
                aria-label={
                  prefersReducedMotion
                    ? 'Automatic rotation disabled by reduced motion setting'
                    : isAutoPlaying
                      ? 'Pause slideshow'
                      : 'Resume slideshow'
                }
                className={cn(
                  'inline-flex min-h-11 min-w-11 items-center justify-center border border-ivory/15 bg-ink/30 text-ivory/80 transition-colors duration-300 focus-visible:border-gold focus-visible:text-champagne',
                  prefersReducedMotion
                    ? 'cursor-not-allowed opacity-45'
                    : 'hover:border-gold/60 hover:bg-ink/55 hover:text-champagne',
                )}
              >
                {isAutoPlaying ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play
                    className="h-3.5 w-3.5 translate-x-[0.5px]"
                    aria-hidden="true"
                  />
                )}
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next installation"
                className="inline-flex min-h-11 min-w-11 items-center justify-center border border-ivory/15 bg-ink/30 text-ivory/80 transition-colors duration-300 hover:border-gold/60 hover:bg-ink/55 hover:text-champagne focus-visible:border-gold focus-visible:text-champagne"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
