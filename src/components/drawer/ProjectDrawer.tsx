"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { MenoOrderFlowDemo } from "@/components/case-study/MenoOrderFlowDemo";
import { UnderTheHoodTabs } from "@/components/case-study/UnderTheHoodTabs";
import { usePortfolioDrawer } from "@/components/drawer/PortfolioDrawerContext";
import {
  getAdjacentProjects,
  getProjectBySlug,
  getProjectsUiCopy,
} from "@/content/projects";
import { getDirection, type Locale } from "@/lib/i18n";

interface ProjectDrawerProps {
  locale: Locale;
}

export function ProjectDrawer({ locale }: ProjectDrawerProps) {
  const { activeProjectSlug, openProject, closeProject } =
    usePortfolioDrawer();
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);

  const dir = getDirection(locale);
  const ui = getProjectsUiCopy(locale);
  const project = activeProjectSlug
    ? getProjectBySlug(locale, activeProjectSlug)
    : null;
  const adjacent = project
    ? getAdjacentProjects(locale, project.slug)
    : { previous: null, next: null };

  useEffect(() => {
    if (activeProjectSlug && scrollBodyRef.current) {
      scrollBodyRef.current.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [activeProjectSlug]);

  const hiddenX = dir === "rtl" ? "-100%" : "100%";

  return (
    <AnimatePresence>
      {project ? (
        <div
          key="project-drawer-root"
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeProject}
            aria-hidden="true"
            className="fixed inset-0 bg-ink/55 backdrop-blur-sm"
          />

          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-drawer-title"
            initial={{ x: hiddenX }}
            animate={{ x: 0 }}
            exit={{ x: hiddenX }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-4xl flex-col border-s border-hairline bg-canvas text-ink shadow-2xl"
          >
            {/* Sticky Drawer Header */}
            <header className="flex items-center justify-between gap-4 border-b border-hairline bg-canvas/90 px-6 py-4 backdrop-blur-md sm:px-10">
              <div className="min-w-0 text-start">
                <p className="truncate font-mono text-[11px] uppercase tracking-widest text-accent">
                  {project.eyebrow}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                <a
                  href={project.publicUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden items-center gap-1.5 rounded-full border border-hairline bg-stone px-3.5 py-1.5 font-mono text-xs text-ink-muted transition-colors hover:border-ink hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:inline-flex"
                >
                  <span>{project.publicLabel}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 rtl:-scale-x-100"
                    aria-hidden="true"
                  />
                </a>

                <button
                  type="button"
                  onClick={closeProject}
                  aria-label={ui.detail.closeDrawerAriaLabel}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-stone text-ink transition-colors hover:border-ink hover:bg-ink hover:text-finale-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </header>

            {/* Scrollable Case Study Content */}
            <div
              ref={scrollBodyRef}
              data-lenis-prevent
              className="flex-1 space-y-12 overflow-y-auto px-6 py-8 sm:px-10 sm:py-10"
            >
              <div className="space-y-6 text-start">
                <div className="space-y-3">
                  <h2
                    id="project-drawer-title"
                    className="text-2xl font-bold text-ink sm:text-4xl ltr:tracking-[-0.03em] rtl:tracking-normal"
                  >
                    {project.title}
                  </h2>
                  <p className="max-w-3xl text-base leading-relaxed text-ink-muted sm:text-lg">
                    {project.subtitle}
                  </p>
                </div>

                <dl className="grid gap-4 border-y border-hairline py-4 sm:grid-cols-4">
                  <div className="space-y-1">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      {ui.detail.roleLabel}
                    </dt>
                    <dd className="text-sm font-medium text-ink">
                      {project.role} · {project.company}
                    </dd>
                  </div>
                  <div className="space-y-1">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      {ui.detail.periodLabel}
                    </dt>
                    <dd className="font-mono text-sm text-ink">
                      {project.period}
                    </dd>
                  </div>
                  <div className="space-y-1">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      {ui.detail.locationLabel}
                    </dt>
                    <dd className="text-sm text-ink">{project.location}</dd>
                  </div>
                  <div className="space-y-1">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      {ui.detail.liveLinkLabel}
                    </dt>
                    <dd>
                      <a
                        href={project.publicUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
                      >
                        <span>{project.publicLabel}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 rtl:-scale-x-100"
                          aria-hidden="true"
                        />
                      </a>
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-hairline bg-stone px-3 py-1 font-mono text-xs text-ink-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <UnderTheHoodTabs
                key={`tabs-${project.slug}`}
                project={project}
                ui={ui.detail}
                dir={dir}
              />

              {project.hasOrderFlowDemo ? (
                <MenoOrderFlowDemo
                  key={`demo-${project.slug}`}
                  locale={locale}
                  copy={ui.orderDemo}
                />
              ) : null}

              <nav
                aria-label={ui.detail.backToProjects}
                className="grid gap-4 border-t border-hairline pt-8 sm:grid-cols-2"
              >
                {adjacent.previous ? (
                  <button
                    type="button"
                    onClick={() => openProject(adjacent.previous!.slug)}
                    className="group space-y-1 rounded-2xl border border-hairline bg-stone/60 p-5 text-start transition-colors hover:border-ink/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <p className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                      <ArrowLeft
                        className="h-3.5 w-3.5 rtl:rotate-180"
                        aria-hidden="true"
                      />
                      <span>{ui.detail.previousCaseStudy}</span>
                    </p>
                    <p className="text-sm font-semibold text-ink transition-colors group-hover:text-accent">
                      {adjacent.previous.title}
                    </p>
                  </button>
                ) : (
                  <div className="hidden sm:block" />
                )}

                {adjacent.next ? (
                  <button
                    type="button"
                    onClick={() => openProject(adjacent.next!.slug)}
                    className="group space-y-1 rounded-2xl border border-hairline bg-stone/60 p-5 text-end transition-colors hover:border-ink/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <p className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                      <span>{ui.detail.nextCaseStudy}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </p>
                    <p className="text-sm font-semibold text-ink transition-colors group-hover:text-accent">
                      {adjacent.next.title}
                    </p>
                  </button>
                ) : null}
              </nav>
            </div>
          </motion.section>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
