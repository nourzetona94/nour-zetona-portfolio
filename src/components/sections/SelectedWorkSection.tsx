"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { usePortfolioDrawer } from "@/components/drawer/PortfolioDrawerContext";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { getProjects, getProjectsUiCopy } from "@/content/projects";
import { cn } from "@/lib/cn";
import { getDirection, type Locale } from "@/lib/i18n";

interface SelectedWorkSectionProps {
  locale: Locale;
}

export function SelectedWorkSection({ locale }: SelectedWorkSectionProps) {
  const projects = getProjects(locale);
  const ui = getProjectsUiCopy(locale);
  const dir = getDirection(locale);
  const { openProject } = usePortfolioDrawer();
  const { reducedMotion } = useSmoothScroll();

  const pinRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (
      reducedMotion ||
      !pinRef.current ||
      !viewportRef.current ||
      !trackRef.current
    ) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const getScrollDistance = () => {
        if (!trackRef.current || !viewportRef.current) {
          return 0;
        }
        return Math.max(
          0,
          trackRef.current.scrollWidth - viewportRef.current.clientWidth
        );
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top top",
          end: () => `+=${Math.max(getScrollDistance(), 600)}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(
        trackRef.current,
        {
          x: () => (dir === "rtl" ? getScrollDistance() : -getScrollDistance()),
          ease: "none",
        },
        0
      );

      if (progressBarRef.current) {
        tl.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          { scaleX: 1, ease: "none" },
          0
        );
      }
    });

    return () => mm.revert();
  }, [dir, reducedMotion]);

  return (
    <section
      id={ui.section.id}
      className="relative scroll-mt-20 bg-canvas text-ink"
    >
      <div
        ref={pinRef}
        className={cn(
          "py-20 sm:py-28",
          !reducedMotion &&
            "lg:flex lg:h-screen lg:flex-col lg:justify-between lg:overflow-hidden lg:py-0 lg:pt-24 lg:pb-10"
        )}
      >
        {/* Header Band */}
        <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-4 border-b border-hairline px-6 pb-6 text-start sm:flex-row sm:items-end sm:px-10 lg:px-12">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase text-ink-muted ltr:tracking-[0.18em] rtl:tracking-normal">
              {ui.section.eyebrow} · {ui.section.countLabel}
            </p>
            <h2 className="text-3xl font-bold text-ink sm:text-4xl lg:text-5xl ltr:leading-[1.06] ltr:tracking-[-0.04em] rtl:leading-[1.2] rtl:tracking-normal">
              {ui.section.title}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-ink-muted">
            {ui.section.description}
          </p>
        </div>

        {/* Horizontal Scroll Viewport (Desktop) / Stacked Cards (Mobile or Reduced Motion) */}
        <div
          ref={viewportRef}
          className="mt-10 w-full overflow-hidden lg:mt-6"
        >
          <div
            ref={trackRef}
            className={cn(
              reducedMotion
                ? "mx-auto grid max-w-7xl gap-6 px-6 sm:px-10 lg:grid-cols-2 lg:px-12"
                : "flex flex-col gap-6 px-6 sm:px-10 lg:w-max lg:flex-row lg:flex-nowrap lg:items-stretch lg:gap-8 lg:ps-[max(3rem,calc((100vw-80rem)/2+3rem))] lg:pe-[max(3rem,calc((100vw-80rem)/2+3rem))]"
            )}
          >
            {projects.map((project, index) => (
              <button
                key={project.slug}
                type="button"
                onClick={() => openProject(project.slug)}
                aria-haspopup="dialog"
                className={cn(
                  "group flex w-full flex-col justify-between gap-6 rounded-3xl border border-hairline bg-stone/75 p-7 text-start transition-colors duration-300 hover:border-ink/35 hover:bg-stone sm:p-10 lg:p-12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  !reducedMotion &&
                    "lg:h-[clamp(340px,52vh,480px)] lg:w-[68vw] lg:min-w-[68vw] lg:max-w-[960px] lg:shrink-0"
                )}
              >
                <div className="flex w-full items-start justify-between gap-4">
                  <span className="font-mono text-[clamp(3rem,6vw,5.5rem)] leading-none font-bold tracking-[-0.05em] text-ink/15 transition-colors group-hover:text-ink/30">
                    0{index + 1}
                  </span>

                  <div className="flex flex-col items-end gap-2 text-end">
                    <span className="font-mono text-xs text-ink-muted">
                      {project.category} · {project.year}
                    </span>

                    {project.hasOrderFlowDemo ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-700">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-availability"
                          aria-hidden="true"
                        />
                        <span>{ui.section.interactiveBadge}</span>
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-[clamp(2.75rem,5.5vw,5rem)] font-bold text-ink transition-transform duration-500 ease-out ltr:leading-[1.02] ltr:tracking-[-0.04em] ltr:group-hover:translate-x-2 rtl:leading-[1.18] rtl:tracking-normal rtl:group-hover:-translate-x-2">
                    {project.displayTitle}
                  </h3>
                  <p className="line-clamp-2 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
                    {project.summary}
                  </p>
                </div>

                <div className="flex w-full flex-wrap items-center justify-between gap-4 border-t border-hairline/80 pt-5">
                  <div className="flex flex-wrap gap-2">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-hairline bg-canvas/85 px-3 py-1 font-mono text-[11px] text-ink-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors group-hover:text-accent">
                    <span>{ui.section.readCaseStudyCta}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 ltr:group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Live Scrubbed Progress Bar (Desktop Horizontal Mode) */}
        {!reducedMotion ? (
          <div className="mx-auto mt-6 hidden w-full max-w-7xl items-center gap-4 px-6 sm:px-10 lg:flex lg:px-12">
            <span className="font-mono text-xs text-ink-muted">01</span>
            <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-hairline">
              <div
                ref={progressBarRef}
                className="h-full w-full bg-ink ltr:origin-left rtl:origin-right"
              />
            </div>
            <span className="font-mono text-xs text-ink-muted">
              {ui.section.countLabel}
            </span>
            <span className="ps-3 font-mono text-[11px] uppercase text-ink-muted ltr:tracking-[0.16em] rtl:tracking-normal">
              {ui.section.scrollHint}
            </span>
          </div>
        ) : null}
      </div>
    </section>
  );
}
