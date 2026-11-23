"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, GraduationCap, Minus, Plus } from "lucide-react";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import type { ExperienceContent } from "@/content/experience";

interface ExperienceAccordionProps {
  content: ExperienceContent;
}

export function ExperienceAccordion({ content }: ExperienceAccordionProps) {
  const [openRowId, setOpenRowId] = useState<string | null>(null);
  const { refreshScrollTriggers } = useSmoothScroll();

  function toggleRow(rowId: string) {
    setOpenRowId((prev) => (prev === rowId ? null : rowId));
  }

  const educationRowId = "education-damascus";
  const isEducationOpen = openRowId === educationRowId;

  return (
    <div className="divide-y divide-hairline border-y border-hairline">
      {content.timeline.map((entry) => {
        const rowId = `${entry.company}-${entry.period}`;
        const isOpen = openRowId === rowId;

        return (
          <div key={rowId}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`exp-panel-${rowId}`}
              onClick={() => toggleRow(rowId)}
              className="group flex w-full items-center justify-between gap-4 py-5 text-start transition-colors hover:bg-canvas/40 sm:py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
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
                <span
                  aria-label={
                    isOpen
                      ? content.collapseRoleAriaLabel
                      : content.expandRoleAriaLabel
                  }
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-hairline text-ink-muted transition-colors group-hover:border-ink group-hover:text-ink"
                >
                  {isOpen ? (
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </span>
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={`exp-panel-${rowId}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  onAnimationComplete={refreshScrollTriggers}
                  className="overflow-hidden"
                >
                  <div className="space-y-4 pb-6 pt-1 text-start sm:max-w-3xl">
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
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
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
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
                      >
                        <span>{entry.publicLabel}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 rtl:-scale-x-100"
                          aria-hidden="true"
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
      <div>
        <button
          type="button"
          aria-expanded={isEducationOpen}
          aria-controls={`exp-panel-${educationRowId}`}
          onClick={() => toggleRow(educationRowId)}
          className="group flex w-full items-center justify-between gap-4 py-5 text-start transition-colors hover:bg-canvas/40 sm:py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-2 text-base font-semibold tracking-tight text-ink sm:text-lg">
              <GraduationCap
                className="h-4 w-4 shrink-0 text-accent"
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
            <span
              aria-label={
                isEducationOpen
                  ? content.collapseRoleAriaLabel
                  : content.expandRoleAriaLabel
              }
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-hairline text-ink-muted transition-colors group-hover:border-ink group-hover:text-ink"
            >
              {isEducationOpen ? (
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </span>
          </span>
        </button>

        <AnimatePresence initial={false}>
          {isEducationOpen ? (
            <motion.div
              id={`exp-panel-${educationRowId}`}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onAnimationComplete={refreshScrollTriggers}
              className="overflow-hidden"
            >
              <div className="space-y-1.5 pb-6 pt-1 text-start">
                <p className="font-mono text-xs text-ink-muted">
                  {content.education.period} · {content.education.location}
                </p>
                <p className="text-sm text-ink-muted">
                  {content.education.eyebrow} — {content.education.institution}
                </p>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
