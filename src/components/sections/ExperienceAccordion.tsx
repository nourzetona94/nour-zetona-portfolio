"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import type { ExperienceContent } from "@/content/experience";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n";

interface ExperienceAccordionProps {
  content: ExperienceContent;
  locale: Locale;
}

function ToggleIndicator({ isOpen }: { isOpen: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
        isOpen
          ? "border-ink bg-ink text-canvas"
          : "border-hairline text-ink-muted group-hover:border-ink group-hover:text-ink"
      )}
    >
      <span className="h-[1.5px] w-3 rounded-full bg-current transition-transform duration-300 ease-out" />
      <span
        className={cn(
          "absolute h-3 w-[1.5px] rounded-full bg-current transition-transform duration-300 ease-out",
          isOpen ? "rotate-90 scale-y-0" : "rotate-0 scale-y-100"
        )}
      />
    </span>
  );
}

export function ExperienceAccordion({
  content,
  locale,
}: ExperienceAccordionProps) {
  const defaultRowId = content.timeline[0]
    ? `${content.timeline[0].company}-${content.timeline[0].period}`
    : null;
  const [openRowId, setOpenRowId] = useState<string | null>(defaultRowId);
  const { reducedMotion, refreshScrollTriggers } = useSmoothScroll();

  const timelineRef = useRef<HTMLDivElement | null>(null);
  const spineProgressRef = useRef<HTMLDivElement | null>(null);

  const handleRefresh = useCallback(() => {
    window.requestAnimationFrame(() => refreshScrollTriggers());
  }, [refreshScrollTriggers]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (reducedMotion || !timelineRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      if (spineProgressRef.current) {
        gsap.fromTo(
          spineProgressRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timelineRef.current,
              start: "top 78%",
              end: "bottom 65%",
              scrub: 0.45,
            },
          }
        );
      }

      gsap.fromTo(
        ".exp-timeline-row",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, timelineRef);

    return () => ctx.revert();
  }, [locale, reducedMotion]);

  function toggleRow(rowId: string) {
    setOpenRowId((prev) => (prev === rowId ? null : rowId));
  }

  const educationRowId = "education-damascus";
  const isEducationOpen = openRowId === educationRowId;

  return (
    <div ref={timelineRef} className="relative">
      {/* Static Hairline Vertical Track */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 start-[9px] w-px bg-hairline sm:start-[11px]"
      />
      {/* Scrubbed Dark Progress Line */}
      <div
        ref={spineProgressRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 start-[8.5px] w-[2px] origin-top bg-ink will-change-transform sm:start-[10.5px]"
      />

      <div className="divide-y divide-hairline border-y border-hairline">
        {content.timeline.map((entry, index) => {
          const rowId = `${entry.company}-${entry.period}`;
          const isOpen = openRowId === rowId;
          const rowNumber = String(index + 1).padStart(2, "0");

          return (
            <div
              key={rowId}
              className={cn(
                "group/row exp-timeline-row relative transition-colors duration-300",
                isOpen ? "bg-canvas/55" : "hover:bg-canvas/40"
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute start-[5px] top-[1.65rem] z-10 h-[9px] w-[9px] rounded-full border transition-all duration-300 sm:start-[7px] sm:top-[1.95rem]",
                  isOpen
                    ? "scale-110 border-ink bg-ink ring-4 ring-ink/10"
                    : "border-ink/35 bg-stone group-hover/row:border-ink group-hover/row:bg-ink/20"
                )}
              />

              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`exp-panel-${rowId}`}
                onClick={() => toggleRow(rowId)}
                className="group flex w-full items-center justify-between gap-4 py-5 ps-8 pe-3 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink sm:py-6 sm:ps-11 sm:pe-4"
              >
                <span className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span
                    aria-hidden="true"
                    className="hidden font-mono text-[11px] text-ink-muted/70 sm:inline-block sm:w-6"
                  >
                    {rowNumber}
                  </span>
                  <span className="text-base font-semibold tracking-tight text-ink sm:text-lg">
                    {entry.role}
                  </span>
                  <span className="text-sm text-ink-muted sm:text-base">
                    · {entry.company}
                  </span>
                  {entry.current ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-700">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-availability"
                        aria-hidden="true"
                      />
                      <span>{content.currentBadge}</span>
                    </span>
                  ) : null}
                </span>

                <span className="flex shrink-0 items-center gap-4">
                  <span className="hidden font-mono text-xs text-ink-muted sm:inline">
                    {entry.period}
                  </span>
                  <span className="sr-only">
                    {isOpen
                      ? content.collapseRoleAriaLabel
                      : content.expandRoleAriaLabel}
                  </span>
                  <ToggleIndicator isOpen={isOpen} />
                </span>
              </button>

              <AnimatePresence initial={false} onExitComplete={handleRefresh}>
                {isOpen ? (
                  <motion.div
                    id={`exp-panel-${rowId}`}
                    initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={
                      reducedMotion
                        ? { opacity: 0 }
                        : { height: 0, opacity: 0 }
                    }
                    transition={
                      reducedMotion
                        ? { duration: 0.01 }
                        : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
                    }
                    onAnimationComplete={handleRefresh}
                    className="overflow-hidden"
                  >
                    <div className="space-y-4 pb-6 ps-8 pe-3 pt-1 text-start sm:max-w-3xl sm:ps-11 sm:pe-4">
                      <p className="font-mono text-xs text-ink-muted sm:hidden">
                        {entry.period} · {entry.location}
                      </p>
                      <p className="hidden font-mono text-xs text-ink-muted sm:block">
                        {entry.location}
                      </p>
                      <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                        {entry.summary}
                      </p>
                      <ul className="space-y-1.5 text-sm text-ink-muted">
                        {entry.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink/60"
                              aria-hidden="true"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>

                      {entry.publicUrl && entry.publicLabel ? (
                        <a
                          href={entry.publicUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link relative inline-flex items-center gap-1.5 pb-0.5 font-mono text-xs font-medium text-ink transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-stone"
                        >
                          <span>{entry.publicLabel}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover/link:-translate-y-0.5 ltr:group-hover/link:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover/link:-translate-x-0.5"
                            aria-hidden="true"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-ink/25"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-ink transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:scale-x-100 group-focus-visible/link:scale-x-100 rtl:origin-right"
                          />
                        </a>
                      ) : null}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          );
        })}

        {/* 7th Row: Damascus University B.Sc. Degree */}
        <div
          className={cn(
            "group/row exp-timeline-row relative transition-colors duration-300",
            isEducationOpen ? "bg-canvas/55" : "hover:bg-canvas/40"
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute start-[5px] top-[1.65rem] z-10 h-[9px] w-[9px] rounded-full border transition-all duration-300 sm:start-[7px] sm:top-[1.95rem]",
              isEducationOpen
                ? "scale-110 border-ink bg-ink ring-4 ring-ink/10"
                : "border-ink/35 bg-stone group-hover/row:border-ink group-hover/row:bg-ink/20"
            )}
          />

          <button
            type="button"
            aria-expanded={isEducationOpen}
            aria-controls={`exp-panel-${educationRowId}`}
            onClick={() => toggleRow(educationRowId)}
            className="group flex w-full items-center justify-between gap-4 py-5 ps-8 pe-3 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink sm:py-6 sm:ps-11 sm:pe-4"
          >
            <span className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="inline-flex items-center gap-2 text-base font-semibold tracking-tight text-ink sm:text-lg">
                <GraduationCap
                  className="h-4 w-4 shrink-0 text-ink"
                  aria-hidden="true"
                />
                <span>{content.education.degree}</span>
              </span>
              <span className="text-sm text-ink-muted sm:text-base">
                · {content.education.institution}
              </span>
              <span className="rounded-full border border-hairline px-2.5 py-0.5 font-mono text-[10px] text-ink-muted">
                {content.educationTypeBadge}
              </span>
            </span>

            <span className="flex shrink-0 items-center gap-4">
              <span className="hidden font-mono text-xs text-ink-muted sm:inline">
                {content.education.period}
              </span>
              <span className="sr-only">
                {isEducationOpen
                  ? content.collapseRoleAriaLabel
                  : content.expandRoleAriaLabel}
              </span>
              <ToggleIndicator isOpen={isEducationOpen} />
            </span>
          </button>

          <AnimatePresence initial={false} onExitComplete={handleRefresh}>
            {isEducationOpen ? (
              <motion.div
                id={`exp-panel-${educationRowId}`}
                initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={
                  reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }
                }
                transition={
                  reducedMotion
                    ? { duration: 0.01 }
                    : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
                }
                onAnimationComplete={handleRefresh}
                className="overflow-hidden"
              >
                <div className="space-y-1.5 pb-6 ps-8 pe-3 pt-1 text-start sm:ps-11 sm:pe-4">
                  <p className="font-mono text-xs text-ink-muted">
                    {content.education.period} · {content.education.location}
                  </p>
                  <p className="text-sm text-ink-muted">
                    {content.education.eyebrow} —{" "}
                    {content.education.institution}
                  </p>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
