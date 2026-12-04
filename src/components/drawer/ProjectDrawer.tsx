"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  X,
} from "lucide-react";
import { ProjectScreenshot } from "@/components/case-study/ProjectScreenshot";
import { usePortfolioDrawer } from "@/components/drawer/PortfolioDrawerContext";
import {
  getAdjacentProjects,
  getProjectBySlug,
  getProjectsUiCopy,
} from "@/content/projects";
import { trackEvent } from "@/lib/analytics";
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
          data-surface="dark"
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
            data-surface="light"
            initial={{ x: hiddenX }}
            animate={{ x: 0 }}
            exit={{ x: hiddenX }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-4xl flex-col border-s border-hairline bg-canvas text-ink shadow-2xl"
          >
            {/* Sticky Drawer Header */}
            <header className="flex items-center justify-between gap-4 border-b border-hairline bg-canvas/90 px-6 py-4 backdrop-blur-md sm:px-10">
              <div className="min-w-0 text-start">
                <p className="truncate font-mono text-xs uppercase text-ink-muted ltr:tracking-[0.16em] rtl:tracking-normal">
                  {project.number} · {project.category}
                </p>
              </div>

              <button
                type="button"
                onClick={closeProject}
                aria-label={ui.detail.closeDrawerAriaLabel}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-hairline bg-stone text-ink transition-colors hover:border-ink hover:bg-ink hover:text-finale-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </header>

            {/* Scrollable Project Detail Body */}
            <div
              ref={scrollBodyRef}
              data-lenis-prevent
              className="flex-1 space-y-10 overflow-y-auto px-6 py-8 sm:px-10 sm:py-10"
            >
              {/* Crisp 16:10 Public Homepage Screenshot */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-finale-hairline bg-finale shadow-lg">
                <ProjectScreenshot
                  key={project.slug}
                  project={project}
                  fallbackCaption={ui.section.fallbackCaption}
                  sizes="(max-width: 1024px) 100vw, 820px"
                  eager
                />
              </div>

              {/* Role/Attribution Badge + Title + 2-Line Overview */}
              <div className="space-y-4 text-start">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-block rounded-full border border-hairline bg-stone px-3.5 py-1 font-mono text-xs leading-relaxed text-ink-muted">
                    {project.agencyName &&
                    project.agencyUrl &&
                    project.roleAttribution.includes(project.agencyName) ? (
                      <>
                        {project.roleAttribution.slice(
                          0,
                          project.roleAttribution.indexOf(project.agencyName)
                        )}
                        <a
                          href={project.agencyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-baseline gap-0.5 font-medium text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-stone"
                        >
                          <span>{project.agencyName}</span>
                          <ArrowUpRight
                            className="h-3 w-3 self-center opacity-70 rtl:-scale-x-100"
                            aria-hidden="true"
                          />
                        </a>
                        {project.roleAttribution.slice(
                          project.roleAttribution.indexOf(project.agencyName) +
                            project.agencyName.length
                        )}
                      </>
                    ) : (
                      project.roleAttribution
                    )}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    {project.year}
                  </span>
                </div>

                <h2
                  id="project-drawer-title"
                  className="text-3xl font-bold text-ink sm:text-4xl ltr:tracking-[-0.03em] rtl:tracking-normal"
                >
                  {project.title}
                </h2>

                <p className="max-w-3xl text-base leading-relaxed text-ink-muted sm:text-lg">
                  {project.overview}
                </p>
              </div>

              {/* 3 Crisp Engineering Bullets */}
              <div className="space-y-4 border-t border-hairline pt-6 text-start">
                <h3 className="font-mono text-xs uppercase text-ink-muted ltr:tracking-[0.16em] rtl:tracking-normal">
                  {ui.detail.highlightsTitle}
                </h3>
                <ul className="space-y-3">
                  {project.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-relaxed text-ink sm:text-base"
                    >
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-availability"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Pills & Primary Visit Live Site CTA */}
              <div className="flex flex-col justify-between gap-6 border-t border-hairline pt-6 text-start sm:flex-row sm:items-end">
                <div className="space-y-3">
                  <h3 className="font-mono text-xs uppercase text-ink-muted ltr:tracking-[0.16em] rtl:tracking-normal">
                    {ui.detail.stackTitle}
                  </h3>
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

                <a
                  href={project.publicUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("project_click", { project_name: project.slug })
                  }
                  className="inline-flex shrink-0 items-center gap-2.5 self-start rounded-full border border-ink bg-ink px-6 py-3 text-sm font-medium text-canvas transition-colors hover:bg-ink/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:self-end"
                >
                  <span>{ui.detail.visitLiveSiteCta}</span>
                  <span
                    dir="ltr"
                    className="font-mono text-xs text-canvas/70"
                  >
                    ({project.publicLabel})
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 rtl:-scale-x-100"
                    aria-hidden="true"
                  />
                </a>
              </div>

              {/* Previous / Next Project Navigation */}
              <nav
                aria-label={ui.detail.drawerNavAriaLabel}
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
                      <span>{ui.detail.previousProject}</span>
                    </p>
                    <p className="text-sm font-semibold text-ink transition-colors group-hover:text-accent">
                      {adjacent.previous.number} · {adjacent.previous.title}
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
                      <span>{ui.detail.nextProject}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </p>
                    <p className="text-sm font-semibold text-ink transition-colors group-hover:text-accent">
                      {adjacent.next.number} · {adjacent.next.title}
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
