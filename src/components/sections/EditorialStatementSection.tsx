"use client";

import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTranslations } from "next-intl";
import { ArrowDown } from "lucide-react";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { DownloadCvButton } from "@/components/ui/DownloadCvButton";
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

  const statement = tAbout("statement");
  const words = useMemo(() => statement.split(" "), [statement]);

  const stats = [
    { value: tAbout("stats.yearsValue"), label: tAbout("stats.yearsLabel") },
    { value: tAbout("stats.rtlValue"), label: tAbout("stats.rtlLabel") },
    { value: tAbout("stats.archValue"), label: tAbout("stats.archLabel") },
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (reducedMotion || !sectionRef.current || !statementRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const wordEls =
        statementRef.current?.querySelectorAll(".statement-word");
      if (!wordEls || wordEls.length === 0) {
        return;
      }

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
    }, sectionRef);

    return () => ctx.revert();
  }, [locale, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id={SITE_CONFIG.sectionIds.about}
      className="scroll-mt-20 border-b border-hairline bg-canvas py-28 text-ink sm:py-36 lg:py-44"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <div className="space-y-8 text-start lg:col-span-7">
          <p className="font-mono text-xs uppercase text-ink-muted ltr:tracking-[0.18em] rtl:tracking-normal">
            {tAbout("eyebrow")}
          </p>

          <h2
            ref={statementRef}
            className="text-[clamp(2.25rem,4.4vw,4.25rem)] font-semibold text-ink ltr:leading-[1.12] ltr:tracking-[-0.035em] rtl:leading-[1.28] rtl:tracking-normal"
          >
            {words.map((word, index) => (
              <span key={`${index}-${word}`}>
                <span className="statement-word">{word}</span>
                {index < words.length - 1 ? " " : ""}
              </span>
            ))}
          </h2>

          <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-hairline pt-8 text-start">
            {stats.map((stat) => (
              <div key={stat.label} className="space-y-1.5">
                <dt className="font-mono text-lg font-bold text-ink sm:text-xl">
                  {stat.value}
                </dt>
                <dd className="text-xs text-ink-muted sm:text-sm">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col items-start gap-10 text-start lg:col-span-4 lg:col-start-9">
          <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
            {tAbout("summary")}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <MagneticButton
              onClick={() => scrollTo(`#${SITE_CONFIG.sectionIds.work}`)}
              className="h-36 w-36 rounded-full bg-ink text-sm font-medium text-finale-ink hover:bg-accent sm:h-44 sm:w-44"
              innerClassName="flex-col gap-1.5 px-4 text-center"
            >
              <span>{tAbout("magneticCta")}</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </MagneticButton>

            <DownloadCvButton
              label={tAbout("cvCta")}
              notice={tAbout("cvNotice")}
              closeLabel={tAbout("cvNoticeCloseLabel")}
              email={SITE_CONFIG.email}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
