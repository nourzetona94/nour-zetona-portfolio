"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Download, Mail, Phone } from "lucide-react";
import { usePortfolioDrawer } from "@/components/drawer/PortfolioDrawerContext";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { UaeClock } from "@/components/ui/UaeClock";
import { ViewCounter } from "@/components/ui/ViewCounter";
import { PORTFOLIO_REPO_URL, SITE_CONFIG } from "@/content/site";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n";

interface DarkFinaleSectionProps {
  locale: Locale;
}

export function DarkFinaleSection({ locale }: DarkFinaleSectionProps) {
  const tFinale = useTranslations("finale");
  const tContact = useTranslations("contact");
  const tFooter = useTranslations("footer");
  const { openConnect } = usePortfolioDrawer();
  const { reducedMotion } = useSmoothScroll();

  const footerRef = useRef<HTMLElement | null>(null);
  const horizonRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (reducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      if (horizonRef.current && footerRef.current) {
        gsap.fromTo(
          horizonRef.current,
          { borderTopLeftRadius: "50%", borderTopRightRadius: "50%" },
          {
            borderTopLeftRadius: "0px",
            borderTopRightRadius: "0px",
            ease: "none",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top bottom",
              end: "top 32%",
              scrub: 0.6,
            },
          }
        );
      }

      if (headingRef.current) {
        gsap.fromTo(
          ".finale-reveal-line",
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.95,
            stagger: 0.12,
            ease: "power4.out",
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, footerRef);

    return () => {
      ctx.revert();
    };
  }, [locale, reducedMotion]);

  return (
    <footer
      ref={footerRef}
      id={SITE_CONFIG.sectionIds.contact}
      className="relative scroll-mt-20 overflow-hidden bg-stone/75 text-finale-ink"
    >
      {/* ScrollTrigger-Scrubbed Curved Horizon Transition */}
      <div
        ref={horizonRef}
        aria-hidden="true"
        className={cn(
          "-mb-px h-16 w-full bg-finale sm:h-28",
          !reducedMotion && "rounded-t-[50%]"
        )}
      />

      <div className="bg-finale">
        <div className="mx-auto max-w-[1440px] px-6 pt-12 pb-12 sm:px-10 sm:pt-16 lg:px-14 lg:pt-20">
          <div className="space-y-8 text-start">
            <div className="inline-flex items-center gap-2 rounded-full border border-finale-hairline bg-finale-surface px-3.5 py-1.5 text-xs text-finale-muted">
              <span
                className="h-2 w-2 rounded-full bg-availability"
                aria-hidden="true"
              />
              <span>{tContact("availabilityBadge")}</span>
            </div>

            <h2
              ref={headingRef}
              className="text-[clamp(3.25rem,9vw,7.25rem)] font-bold text-finale-ink ltr:leading-[0.98] ltr:tracking-[-0.04em] rtl:leading-[1.16] rtl:tracking-normal"
            >
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="finale-reveal-line inline-flex flex-wrap items-center gap-4 will-change-transform sm:gap-6">
                  <span
                    aria-hidden="true"
                    className="relative inline-flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-finale-hairline bg-finale-surface align-middle sm:h-20 sm:w-20"
                  >
                    <Image
                      src="/images/nour-zetona-hero-image.webp"
                      alt=""
                      fill
                      sizes="80px"
                      className="object-cover object-top"
                    />
                  </span>
                  <span>{tFinale("headingLine1")} </span>
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <span className="finale-reveal-line block will-change-transform">
                  {tFinale("headingLine2")}
                </span>
              </span>
            </h2>
          </div>

          {/* Hairline Divider + Overlapping Magnetic Cobalt CTA (Desktop) / Full-Width Pill (Mobile) */}
          <div className="relative mt-16 border-t border-finale-hairline pt-12 sm:mt-24 sm:pt-16">
            <div className="hidden md:absolute md:end-10 md:-top-22 md:flex lg:end-16">
              <MagneticButton
                onClick={openConnect}
                className="h-44 w-44 rounded-full bg-accent text-sm font-medium text-white shadow-xl shadow-accent/25 hover:bg-accent/90"
                innerClassName="px-4 text-center"
              >
                {tFinale("magneticCta")}
              </MagneticButton>
            </div>

            <div className="mb-6 md:hidden">
              <button
                type="button"
                onClick={openConnect}
                className="w-full rounded-full bg-accent px-6 py-4 text-center text-sm font-medium text-[#FAFAFA] shadow-lg shadow-accent/25 transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-finale"
              >
                {tFinale("magneticCta")}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-start">
              <div className="inline-flex items-center gap-1 rounded-full border border-finale-hairline bg-finale-surface py-2 ps-5 pe-2 transition-colors hover:border-accent/60">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  onClick={() =>
                    trackEvent("contact_click", { method: "email" })
                  }
                  className="inline-flex items-center gap-2 py-1 font-mono text-xs text-finale-ink transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-sm"
                >
                  <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span dir="ltr">{SITE_CONFIG.email}</span>
                </a>

                <span
                  aria-hidden="true"
                  className="mx-1 h-4 w-px bg-finale-hairline"
                />

                <CopyEmailButton
                  variant="icon"
                  email={SITE_CONFIG.email}
                  copyLabel={tContact("copyEmailLabel")}
                  copiedLabel={tContact("copiedLabel")}
                />
              </div>

              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("contact_click", { method: "whatsapp" })
                }
                className="inline-flex items-center gap-2 rounded-full border border-finale-hairline bg-finale-surface px-5 py-3 font-mono text-xs text-finale-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-sm"
              >
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                <span dir="ltr">{SITE_CONFIG.phoneDisplay}</span>
              </a>

              <a
                href={SITE_CONFIG.cvUrl}
                download={SITE_CONFIG.cvFilename}
                onClick={() =>
                  trackEvent("cv_download", { location: "footer" })
                }
                className="inline-flex items-center gap-2 rounded-full border border-finale-hairline bg-finale-surface px-5 py-3 text-xs font-medium text-finale-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-sm"
              >
                <Download className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{tContact("downloadCvLabel")}</span>
              </a>
            </div>
          </div>

          {/* Bottom Metadata Bar */}
          <div className="mt-20 flex flex-col gap-8 border-t border-finale-hairline pt-8 text-start lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-wrap items-end gap-8 sm:gap-12">
              <div className="space-y-1.5">
                <p className="font-mono text-[11px] uppercase tracking-widest text-finale-muted">
                  {tFinale("versionLabel")}
                </p>
                <p className="text-sm text-finale-ink">
                  {tFooter("copyright")} · {tFinale("versionValue")}
                </p>
              </div>

              <div className="space-y-1.5">
                <p className="font-mono text-[11px] uppercase tracking-widest text-finale-muted">
                  {tFinale("localTimeLabel")}
                </p>
                <p className="font-mono text-sm text-finale-ink">
                  <UaeClock locale={locale} /> ·{" "}
                  {tFinale("localTimeZoneLabel")}
                </p>
              </div>

              <ViewCounter
                locale={locale}
                label={tFooter("viewsLabel")}
                loadingLabel={tFooter("viewsLoadingLabel")}
                variant="dark"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("contact_click", { method: "linkedin" })
                }
                className="inline-flex items-center gap-1.5 text-sm text-finale-ink transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>{tContact("linkedinLabel")}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PORTFOLIO_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("contact_click", { method: "github" })
                }
                className="inline-flex items-center gap-1.5 text-sm text-finale-ink transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
      </div>
    </footer>
  );
}
