"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTranslations } from "next-intl";
import { ArrowDownRight, ArrowUpRight, Globe } from "lucide-react";
import { PRELOADER_LIFT_EVENT } from "@/components/motion/PagePreloader";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { PORTFOLIO_REPO_URL, SITE_CONFIG } from "@/content/site";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { getDirection, type Locale } from "@/lib/i18n";

interface HeroSectionProps {
  locale: Locale;
}

export function HeroSection({ locale }: HeroSectionProps) {
  const tHero = useTranslations("hero");
  const tBrand = useTranslations("brand");
  const tContact = useTranslations("contact");
  const dir = getDirection(locale);
  const { reducedMotion } = useSmoothScroll();

  const sectionRef = useRef<HTMLElement | null>(null);
  const portraitScrollRef = useRef<HTMLDivElement | null>(null);
  const portraitMountRef = useRef<HTMLDivElement | null>(null);
  const nameScrollRef = useRef<HTMLDivElement | null>(null);
  const nameRevealRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (reducedMotion || !sectionRef.current) {
      return;
    }

    const sectionEl = sectionRef.current;
    const metaEls = sectionEl.querySelectorAll<HTMLElement>(".hero-meta-fade");
    const alreadyLifted =
      document.documentElement.dataset.preloaderState === "lifted";

    let hasPlayed = false;
    let fallbackTimer: number | null = null;

    const ctx = gsap.context(() => {
      if (!alreadyLifted) {
        if (portraitMountRef.current) {
          gsap.set(portraitMountRef.current, { scale: 1.07 });
        }
        if (nameRevealRef.current) {
          gsap.set(nameRevealRef.current, { yPercent: 110 });
        }
        if (metaEls.length > 0) {
          gsap.set(metaEls, { opacity: 0, y: 18 });
        }
      }

      if (portraitScrollRef.current) {
        gsap.fromTo(
          portraitScrollRef.current,
          { scale: 1, yPercent: 0 },
          {
            scale: 1.1,
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }

      if (nameScrollRef.current) {
        gsap.fromTo(
          nameScrollRef.current,
          { xPercent: 0 },
          {
            xPercent: dir === "rtl" ? 5 : -5,
            ease: "none",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }
    }, sectionRef);

    const playEntrance = () => {
      if (hasPlayed) {
        return;
      }
      hasPlayed = true;

      ctx.add(() => {
        if (portraitMountRef.current) {
          gsap.fromTo(
            portraitMountRef.current,
            { scale: 1.07 },
            {
              scale: 1,
              duration: 0.9,
              ease: "power3.out",
              overwrite: "auto",
              clearProps: "transform,willChange",
            }
          );
        }

        if (nameRevealRef.current) {
          gsap.fromTo(
            nameRevealRef.current,
            { yPercent: 110 },
            {
              yPercent: 0,
              duration: 0.9,
              ease: "power4.out",
              overwrite: "auto",
              clearProps: "transform,willChange",
            }
          );
        }

        if (metaEls.length > 0) {
          gsap.fromTo(
            metaEls,
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              stagger: 0.08,
              delay: 0.08,
              ease: "power3.out",
              overwrite: "auto",
              clearProps: "opacity,transform",
            }
          );
        }
      });
    };

    if (alreadyLifted) {
      playEntrance();
    } else {
      window.addEventListener(PRELOADER_LIFT_EVENT, playEntrance, {
        once: true,
      });
      fallbackTimer = window.setTimeout(playEntrance, 1400);
    }

    return () => {
      window.removeEventListener(PRELOADER_LIFT_EVENT, playEntrance);
      if (fallbackTimer !== null) {
        window.clearTimeout(fallbackTimer);
      }
      ctx.revert();
    };
  }, [dir, locale, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-[#18181A] text-finale-ink"
    >
      {/* Full-Bleed Monochrome Studio Backdrop */}
      <div
        ref={portraitScrollRef}
        className="pointer-events-none absolute inset-0 origin-bottom will-change-transform"
      >
        <div
          ref={portraitMountRef}
          className="relative h-full w-full will-change-transform"
        >
          {/* Desktop Widescreen Studio Portrait (>= md) */}
          <Image
            src="/images/nour-zetona-hero-image.webp"
            alt={tHero("portraitAlt")}
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className="hidden object-cover object-top grayscale md:block"
          />
          {/* Mobile Vertical Studio Portrait (< md) */}
          <Image
            src="/images/nour-zetona-hero-mobile.webp"
            alt={tHero("portraitAlt")}
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className="block object-cover object-top grayscale md:hidden"
          />
        </div>
      </div>

      {/* Contrast Scrims for Foreground Typography & Adaptive Transparent Navbar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/45 via-black/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.28)_100%)]"
      />

      {/* Foreground Composition */}
      <div className="relative z-10 flex h-full flex-col justify-between pt-20 pb-5 sm:pt-24 sm:pb-7">
        {/* Mid-height Floating Row */}
        <div className="flex flex-1 items-end pb-5 md:items-center md:pb-0">
          <div className="flex w-full items-center justify-between gap-6">
            {/* Start Side (Desktop): Dark-Glass Location Pill Anchored Flush to Viewport Start */}
            <div className="hero-meta-fade hidden items-center gap-4 rounded-e-full border border-s-0 border-white/15 bg-[#1C1D20]/85 py-3.5 ps-8 pe-5 text-finale-ink shadow-2xl shadow-black/25 backdrop-blur-md md:inline-flex">
              <span className="max-w-[10.5rem] text-start text-sm font-medium leading-snug text-finale-ink">
                {tHero("locatedIn")}
              </span>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-finale-ink">
                <Globe
                  className={cn(
                    "h-5 w-5",
                    !reducedMotion && "animate-[spin_18s_linear_infinite]"
                  )}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </span>
            </div>

            {/* End Side: Crisp White Editorial Role, Stack & Links */}
            <div className="flex w-full flex-col items-start gap-3 px-5 text-start drop-shadow-[0_1px_12px_rgba(0,0,0,0.35)] sm:px-8 md:ms-auto md:w-auto md:ps-0 md:pe-10 lg:pe-14">
              <ArrowDownRight
                className="hero-meta-fade mb-1 h-6 w-6 text-finale-ink/90 rtl:rotate-90"
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <p className="hero-meta-fade text-2xl font-medium tracking-tight text-finale-ink lg:text-3xl">
                {tHero("role")}
              </p>

              <p className="hero-meta-fade font-mono text-sm text-finale-ink/85 ltr:tracking-[0.03em] rtl:tracking-normal">
                {tHero("meta")}
              </p>

              <div className="hero-meta-fade flex flex-wrap items-center gap-3.5 pt-1 text-sm font-medium text-finale-ink/90">
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("contact_click", { method: "linkedin" })
                  }
                  className="inline-flex items-center gap-1 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>{tContact("linkedinLabel")}</span>
                  <ArrowUpRight
                    className="h-4 w-4 rtl:-scale-x-100"
                    aria-hidden="true"
                  />
                </a>

                <span aria-hidden="true" className="text-finale-ink/50">
                  ·
                </span>

                <a
                  href={PORTFOLIO_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("contact_click", { method: "github" })
                  }
                  className="inline-flex items-center gap-1 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>{tContact("githubLabel")}</span>
                  <ArrowUpRight
                    className="h-4 w-4 rtl:-scale-x-100"
                    aria-hidden="true"
                  />
                </a>

                <span aria-hidden="true" className="text-finale-ink/50">
                  ·
                </span>

                <a
                  href={SITE_CONFIG.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("cv_download", { location: "hero" })
                  }
                  className="inline-flex items-center gap-1 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>{tContact("cvLabel")}</span>
                  <ArrowUpRight
                    className="h-4 w-4 rtl:-scale-x-100"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Edge: Single Monumental Display Name Sweeping Across Lower Blazer */}
        <div className="w-full px-5 sm:px-8 lg:px-12">
          <div ref={nameScrollRef} className="will-change-transform">
            <div className="overflow-hidden pb-[0.08em]">
              <h1
                ref={nameRevealRef}
                className="text-start text-[clamp(4.2rem,13vw,13.5rem)] font-bold text-finale-ink will-change-transform sm:whitespace-nowrap ltr:leading-[0.88] ltr:tracking-[-0.05em] rtl:pb-[0.18em] rtl:leading-[1.26] rtl:tracking-normal"
              >
                {tBrand("name")}
              </h1>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
