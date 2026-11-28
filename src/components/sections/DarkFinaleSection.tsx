"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTranslations } from "next-intl";
import { ArrowUpRight, BookOpenText, Mail, MessageSquare } from "lucide-react";
import { usePortfolioDrawer } from "@/components/drawer/PortfolioDrawerContext";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { UaeClock } from "@/components/ui/UaeClock";
import { ViewCounter } from "@/components/ui/ViewCounter";
import { SITE_CONFIG } from "@/content/site";
import { cn } from "@/lib/cn";
import { getDirection, type Locale } from "@/lib/i18n";

interface DarkFinaleSectionProps {
  locale: Locale;
}

export function DarkFinaleSection({ locale }: DarkFinaleSectionProps) {
  const tFinale = useTranslations("finale");
  const tContact = useTranslations("contact");
  const tFooter = useTranslations("footer");
  const tGuestbook = useTranslations("guestbook");
  const dir = getDirection(locale);
  const { openConnect } = usePortfolioDrawer();
  const { reducedMotion } = useSmoothScroll();

  const marqueeTrackRef = useRef<HTMLDivElement | null>(null);
  const footerRef = useRef<HTMLElement | null>(null);
  const horizonRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (reducedMotion) {
      return;
    }

    let xPercent = dir === "rtl" ? -50 : 0;
    let velocityTarget = 0;
    let velocityCurrent = 0;

    const onMarqueeTick = () => {
      if (!marqueeTrackRef.current) {
        return;
      }

      velocityCurrent += (velocityTarget - velocityCurrent) * 0.1;
      velocityTarget *= 0.9;

      const baseDirection = dir === "rtl" ? 1 : -1;
      const baseSpeed = 0.035;
      xPercent += baseDirection * baseSpeed + velocityCurrent * 0.06;

      if (xPercent <= -50) {
        xPercent += 50;
      } else if (xPercent > 0) {
        xPercent -= 50;
      }

      gsap.set(marqueeTrackRef.current, { xPercent });
    };

    const ctx = gsap.context(() => {
      if (marqueeTrackRef.current) {
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            velocityTarget = gsap.utils.clamp(
              -3.5,
              3.5,
              self.getVelocity() / 700
            );
          },
        });
        gsap.ticker.add(onMarqueeTick);
      }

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
              start: "top 86%",
              once: true,
            },
          }
        );
      }
    }, footerRef);

    return () => {
      gsap.ticker.remove(onMarqueeTick);
      ctx.revert();
    };
  }, [dir, reducedMotion]);

  const marqueeText = tFinale("marqueeText");
  const marqueeStrip = `${marqueeText} · ${marqueeText} · `;

  return (
    <>
      {/* Scroll-Velocity Kinetic Typography Marquee */}
      <div
        dir="ltr"
        className="overflow-hidden border-t border-hairline bg-stone py-7 text-ink sm:py-9"
      >
        <div ref={marqueeTrackRef} className="flex w-max will-change-transform">
          <p className="whitespace-nowrap pe-8 text-[clamp(1.75rem,3.6vw,3.25rem)] font-bold uppercase tracking-[-0.03em] text-ink/85">
            {marqueeStrip}
          </p>
          <p
            aria-hidden="true"
            className="whitespace-nowrap pe-8 text-[clamp(1.75rem,3.6vw,3.25rem)] font-bold uppercase tracking-[-0.03em] text-ink/85"
          >
            {marqueeStrip}
          </p>
        </div>
      </div>

      <footer
        ref={footerRef}
        id={SITE_CONFIG.sectionIds.contact}
        className="relative scroll-mt-20 overflow-hidden bg-stone text-finale-ink"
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
                        src="/images/nour-zetona-hero-image.jpg"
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

            {/* Hairline Divider + Overlapping Magnetic Cobalt CTA */}
            <div className="relative mt-16 border-t border-finale-hairline pt-12 sm:mt-24 sm:pt-16">
              <div className="mb-10 flex justify-end sm:absolute sm:end-10 sm:-top-22 sm:mb-0 lg:end-16">
                <MagneticButton
                  onClick={() => openConnect("contact")}
                  className="h-36 w-36 rounded-full bg-accent text-sm font-medium text-white shadow-xl shadow-accent/25 hover:bg-accent/90 sm:h-44 sm:w-44"
                  innerClassName="px-4 text-center"
                >
                  {tFinale("magneticCta")}
                </MagneticButton>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-start">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-finale-hairline bg-finale-surface px-5 py-3 font-mono text-xs text-finale-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-sm"
                >
                  <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>

                <CopyEmailButton
                  email={SITE_CONFIG.email}
                  copyLabel={tContact("copyEmailLabel")}
                  copiedLabel={tContact("copiedLabel")}
                />

                <button
                  type="button"
                  onClick={() => openConnect("contact")}
                  className="inline-flex items-center gap-2 rounded-full border border-finale-hairline bg-transparent px-5 py-3 text-sm font-medium text-finale-ink transition-colors hover:border-finale-ink hover:bg-finale-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <MessageSquare
                    className="h-4 w-4 text-accent"
                    aria-hidden="true"
                  />
                  <span>{tFinale("openContactLabel")}</span>
                </button>

                <button
                  type="button"
                  onClick={() => openConnect("guestbook")}
                  className="inline-flex items-center gap-2 rounded-full border border-finale-hairline bg-transparent px-5 py-3 text-sm font-medium text-finale-ink transition-colors hover:border-finale-ink hover:bg-finale-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <BookOpenText
                    className="h-4 w-4 text-accent"
                    aria-hidden="true"
                  />
                  <span>{tFinale("openGuestbookLabel")}</span>
                </button>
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
                  loadingLabel={tGuestbook("viewsLoadingLabel")}
                  variant="dark"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-finale-ink transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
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
    </>
  );
}
