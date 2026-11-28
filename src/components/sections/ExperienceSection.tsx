"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { ExperienceAccordion } from "@/components/sections/ExperienceAccordion";
import { getExperienceContent } from "@/content/experience";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n";

interface ExperienceSectionProps {
  locale: Locale;
}

export function ExperienceSection({ locale }: ExperienceSectionProps) {
  const content = getExperienceContent(locale);
  const { reducedMotion } = useSmoothScroll();

  const sectionRef = useRef<HTMLElement | null>(null);
  const skillsRef = useRef<HTMLDivElement | null>(null);
  const skillsTopRuleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (reducedMotion || !skillsRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const getRevealStart = () =>
        window.matchMedia("(max-width: 767px)").matches
          ? "top 96%"
          : "top 88%";

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: skillsRef.current,
          start: getRevealStart,
          toggleActions: "play none none reverse",
          invalidateOnRefresh: true,
        },
      });

      if (skillsTopRuleRef.current) {
        tl.fromTo(
          skillsTopRuleRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.7, ease: "power3.out" }
        );
      }

      tl.fromTo(
        ".skill-pillar-header",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.09,
          ease: "power3.out",
        },
        "-=0.45"
      )
        .fromTo(
          ".skill-pillar-divider",
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.45"
        )
        .fromTo(
          ".skill-item",
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.035,
            ease: "power3.out",
          },
          "-=0.45"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [locale, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id={content.id}
      data-surface="light"
      className="scroll-mt-20 bg-stone py-24 text-ink sm:py-32 lg:py-40"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 text-start sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase text-ink-muted ltr:tracking-[0.18em] rtl:tracking-normal">
              {content.eyebrow}
            </p>
            <h2 className="text-3xl font-bold text-ink sm:text-4xl lg:text-5xl ltr:leading-[1.06] ltr:tracking-[-0.04em] rtl:leading-[1.2] rtl:tracking-normal">
              {content.title}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-ink-muted">
            {content.description}
          </p>
        </div>

        <ExperienceAccordion content={content} locale={locale} />

        {/* Elevated Editorial Capabilities Matrix */}
        <div ref={skillsRef} className="mt-20 pt-2 text-start sm:mt-24">
          <div
            ref={skillsTopRuleRef}
            aria-hidden="true"
            className="mb-12 h-px w-full origin-left bg-hairline will-change-transform rtl:origin-right"
          />

          <div className="space-y-2">
            <p className="font-mono text-xs uppercase text-ink-muted ltr:tracking-[0.18em] rtl:tracking-normal">
              {content.skillsEyebrow}
            </p>
            <h3 className="text-2xl font-bold text-ink sm:text-3xl ltr:leading-[1.12] ltr:tracking-[-0.03em] rtl:leading-[1.25] rtl:tracking-normal">
              {content.skillsTitle}
            </h3>
          </div>

          <div className="mt-10 grid gap-10 md:grid-cols-3 lg:gap-12">
            {content.skillGroups.map((group) => (
              <div key={group.id}>
                <div className="skill-pillar-header flex items-baseline gap-3">
                  <span className="font-mono text-xs font-medium text-ink">
                    {group.number}
                  </span>
                  <h4 className="text-base font-semibold tracking-tight text-ink sm:text-lg">
                    {group.title}
                  </h4>
                </div>

                <div
                  aria-hidden="true"
                  className="skill-pillar-divider mt-4 h-px w-full origin-left bg-ink/20 will-change-transform rtl:origin-right"
                />

                <ul className="mt-2 divide-y divide-hairline/70">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="skill-item group relative overflow-hidden"
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "pointer-events-none absolute inset-0 bg-canvas/80",
                          reducedMotion
                            ? "opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                            : "origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 rtl:origin-right"
                        )}
                      />
                      <span className="relative z-10 flex items-center justify-between gap-3 px-2 py-3">
                        <span
                          className={cn(
                            "text-sm font-medium text-ink/90 transition-colors duration-300 group-hover:text-ink",
                            !reducedMotion &&
                              "transition-transform duration-300 ease-out ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                          )}
                        >
                          {skill}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-hairline transition-colors duration-300 group-hover:bg-ink"
                        />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
