"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTranslations } from "next-intl";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { usePortfolioDrawer } from "@/components/drawer/PortfolioDrawerContext";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { EditorialPortrait } from "@/components/sections/EditorialPortrait";
import { SITE_CONFIG } from "@/content/site";
import type { Locale } from "@/lib/i18n";

interface HeroSectionProps {
  locale: Locale;
  hasPortrait: boolean;
}

export function HeroSection({ locale, hasPortrait }: HeroSectionProps) {
  const tHero = useTranslations("hero");
  const tContact = useTranslations("contact");
  const { openConnect } = usePortfolioDrawer();
  const { reducedMotion, scrollTo } = useSmoothScroll();

  const rawHeadlineLines: unknown = tHero.raw("headlineLines");
  const headlineLines = Array.isArray(rawHeadlineLines)
    ? rawHeadlineLines.filter(
        (line): line is string => typeof line === "string"
      )
    : [];

  const sectionRef = useRef<HTMLElement | null>(null);
  const headlineParallaxRef = useRef<HTMLDivElement | null>(null);
  const portraitInnerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (reducedMotion || !sectionRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-reveal-line",
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.1,
          ease: "power4.out",
          clearProps: "willChange",
        }
      );

      gsap.fromTo(
        ".hero-fade",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          delay: 0.14,
          ease: "power3.out",
        }
      );

      if (portraitInnerRef.current) {
        gsap.fromTo(
          portraitInnerRef.current,
          { scale: 1, yPercent: 0 },
          {
            scale: 1.1,
            yPercent: 4.5,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.5,
            },
          }
        );
      }

      if (headlineParallaxRef.current) {
        gsap.fromTo(
          headlineParallaxRef.current,
          { y: 0 },
          {
            y: -42,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.5,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [locale, reducedMotion]);

  function handleWorkClick(event: MouseEvent<HTMLAnchorElement>) {
    const targetId = SITE_CONFIG.sectionIds.work;
    const targetEl = document.getElementById(targetId);
    if (!targetEl) {
      return;
    }

    event.preventDefault();
    scrollTo(targetEl);
    window.history.replaceState(null, "", `#${targetId}`);
  }

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[92svh] items-center overflow-hidden bg-stone pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Start Column: Eyebrow, Bold Display Headline, Subcopy & Actions */}
        <div
          ref={headlineParallaxRef}
          className="space-y-7 text-start will-change-transform lg:col-span-7"
        >
          <p className="hero-fade font-mono text-xs uppercase text-ink-muted ltr:tracking-[0.2em] rtl:tracking-normal">
            {tHero("eyebrow")}
          </p>

          <h1 className="text-[clamp(3.25rem,6.6vw,6rem)] font-bold text-ink ltr:leading-[1.0] ltr:tracking-[-0.04em] rtl:leading-[1.16] rtl:tracking-normal">
            {headlineLines.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <span className="hero-reveal-line block will-change-transform">
                  {line}
                  {index < headlineLines.length - 1 ? " " : ""}
                </span>
              </span>
            ))}
          </h1>

          <p className="hero-fade max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {tHero("subcopy")}
          </p>

          <div className="hero-fade flex flex-wrap items-center gap-x-7 gap-y-4 pt-2">
            <a
              href={`#${SITE_CONFIG.sectionIds.work}`}
              onClick={handleWorkClick}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-finale-ink transition-colors hover:bg-ink/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-stone"
            >
              <span>{tHero("primaryCta")}</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => openConnect("contact")}
              className="border-b border-ink/35 pb-0.5 text-sm font-medium text-ink transition-colors hover:border-ink hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {tHero("secondaryCta")}
            </button>

            <span
              aria-hidden="true"
              className="hidden h-4 w-px bg-hairline sm:inline-block"
            />

            <div className="flex items-center gap-5">
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-ink-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>{tContact("linkedinLabel")}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>

              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-ink-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>{tContact("githubLabel")}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* End Column: Sharp Editorial Portrait Frame & Quiet Metadata Caption */}
        <div className="lg:col-span-5">
          <figure className="mx-auto w-full max-w-[440px] lg:ms-auto lg:me-0">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl border border-hairline bg-stone shadow-2xl shadow-ink/10">
              <div
                ref={portraitInnerRef}
                className="h-full w-full will-change-transform"
              >
                <EditorialPortrait
                  hasPortrait={hasPortrait}
                  alt={tHero("portraitAlt")}
                  variant="hero"
                  className="h-full w-full"
                />
              </div>
            </div>
            <figcaption className="mt-3.5 text-start font-mono text-xs text-ink-muted ltr:tracking-wide rtl:tracking-normal">
              {tHero("portraitCaption")}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
