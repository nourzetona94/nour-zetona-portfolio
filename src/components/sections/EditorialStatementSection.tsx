"use client";

import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTranslations } from "next-intl";
import { ArrowDown } from "lucide-react";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { SITE_CONFIG } from "@/content/site";
import type { Locale } from "@/lib/i18n";

interface EditorialStatementSectionProps {
  locale: Locale;
}

export function EditorialStatementSection({
  locale,
}: EditorialStatementSectionProps) {
  const tAbout = useTranslations("about");
  const { reducedMotion, scrollTo } = useSmoothScroll();

  const sectionRef = useRef<HTMLElement | null>(null);
  const statementRef = useRef<HTMLHeadingElement | null>(null);
  const rightColumnRef = useRef<HTMLDivElement | null>(null);
  const hairlineRef = useRef<HTMLDivElement | null>(null);

  const statement = tAbout("statement");
  const words = useMemo(() => statement.split(" "), [statement]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (reducedMotion || !sectionRef.current || !statementRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const wordEls =
        statementRef.current?.querySelectorAll(".statement-word");
      if (wordEls && wordEls.length > 0) {
        gsap.fromTo(
          wordEls,
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: statementRef.current,
              start: "top 82%",
              end: "bottom 42%",
              scrub: 0.6,
            },
          }
        );
      }

      if (rightColumnRef.current && hairlineRef.current) {
        const revealItems =
          rightColumnRef.current.querySelectorAll(".about-right-reveal");

        const rightTl = gsap.timeline({
          scrollTrigger: {
            trigger: rightColumnRef.current,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });

        rightTl.fromTo(
          hairlineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.65, ease: "power3.out" }
        );

        if (revealItems.length > 0) {
          rightTl.fromTo(
            revealItems,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.12,
              ease: "power3.out",
            },
            "-=0.35"
          );
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [locale, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id={SITE_CONFIG.sectionIds.about}
      data-surface="light"
      className="scroll-mt-20 border-b border-hairline bg-canvas py-20 text-ink sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <div className="space-y-8 text-start lg:col-span-7">
          <p className="font-mono text-xs uppercase text-ink-muted ltr:tracking-[0.18em] rtl:tracking-normal">
            {tAbout("eyebrow")}
          </p>

          <h2
            ref={statementRef}
            className="text-[clamp(1.85rem,3.2vw,3rem)] font-semibold text-ink ltr:leading-[1.18] ltr:tracking-[-0.03em] rtl:leading-[1.32] rtl:tracking-normal"
          >
            {words.map((word, index) => (
              <span key={`${index}-${word}`}>
                <span className="statement-word">{word}</span>
                {index < words.length - 1 ? " " : ""}
              </span>
            ))}
          </h2>
        </div>

        <div
          ref={rightColumnRef}
          className="flex flex-col items-start gap-8 text-start lg:col-span-4 lg:col-start-9"
        >
          <div
            ref={hairlineRef}
            className="h-px w-full origin-left bg-hairline rtl:origin-right"
            aria-hidden="true"
          />

          <p className="about-right-reveal text-base leading-relaxed text-ink-muted sm:text-lg">
            {tAbout("summary")}
          </p>

          <div className="about-right-reveal flex flex-wrap items-center">
            <MagneticButton
              strength={0.2}
              onClick={() => scrollTo(`#${SITE_CONFIG.sectionIds.work}`)}
              className="group rounded-full border border-ink bg-ink px-6 py-3.5 text-sm font-medium text-canvas transition-[background-color,border-color,box-shadow] duration-300 ease-out hover:border-ink/85 hover:bg-ink/90 hover:shadow-md hover:shadow-ink/10"
              innerClassName="gap-3"
            >
              <span>{tAbout("magneticCta")}</span>
              <span
                className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-canvas/12 transition-colors duration-300 group-hover:bg-canvas/20"
                aria-hidden="true"
              >
                <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-y-0.5" />
              </span>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
