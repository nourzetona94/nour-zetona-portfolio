import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  Sparkles,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { getProjects, getProjectsUiCopy } from "@/content/projects";
import { cn } from "@/lib/cn";
import { getDirection, type Locale } from "@/lib/i18n";

interface ProjectsSectionProps {
  locale: Locale;
}

export function ProjectsSection({ locale }: ProjectsSectionProps) {
  const projects = getProjects(locale);
  const ui = getProjectsUiCopy(locale);
  const dir = getDirection(locale);

  const featuredProject = projects.find((project) => project.featured) ?? projects[0];
  const secondaryProjects = projects.filter(
    (project) => project.slug !== featuredProject?.slug
  );

  return (
    <section id={ui.section.id} className="scroll-mt-24 space-y-8">
      <Reveal dir={dir} direction="up">
        <div className="space-y-2 text-start">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            {ui.section.eyebrow}
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
            {ui.section.title}
          </h2>
          <p className="max-w-2xl text-sm text-text-muted sm:text-base">
            {ui.section.description}
          </p>
        </div>
      </Reveal>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {featuredProject ? (
          <Reveal
            dir={dir}
            direction="up"
            delay={0.04}
            className="md:col-span-2 lg:col-span-3"
          >
            <article className="group rounded-2xl border border-white/[0.08] bg-surface p-6 text-start transition-colors hover:border-accent/40 sm:p-8">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="space-y-5 lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/15 px-3 py-1 font-mono text-[11px] font-medium text-accent">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      <span>{ui.section.featuredBadge}</span>
                    </span>
                    {featuredProject.hasOrderFlowDemo ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-availability/30 bg-availability/10 px-3 py-1 font-mono text-[11px] text-availability">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-availability"
                          aria-hidden="true"
                        />
                        <span>{ui.section.interactiveBadge}</span>
                      </span>
                    ) : null}
                  </div>

                  <div className="space-y-2">
                    <p className="font-mono text-xs text-text-muted">
                      {featuredProject.role} · {featuredProject.company} ·{" "}
                      {featuredProject.period}
                    </p>
                    <h3 className="text-xl font-semibold tracking-tight text-text-primary sm:text-2xl">
                      {featuredProject.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-text-muted sm:text-base">
                      {featuredProject.summary}
                    </p>
                  </div>

                  <ul className="space-y-1.5 text-sm text-text-muted">
                    {featuredProject.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {featuredProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-canvas px-2.5 py-1 font-mono text-[11px] text-text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Link
                      href={`/${locale}/projects/${featuredProject.slug}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span>{ui.section.readCaseStudyCta}</span>
                      <ArrowRight
                        className="h-4 w-4 rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </Link>

                    <a
                      href={featuredProject.publicUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-canvas px-3.5 py-2 font-mono text-xs text-text-muted transition-colors hover:border-white/20 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <span>{featuredProject.publicLabel}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 rtl:-scale-x-100"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>

                {/* Sanitized architectural preview panel */}
                <div className="lg:col-span-5">
                  <div className="space-y-4 rounded-xl border border-white/[0.08] bg-canvas p-5">
                    <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
                      <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-text-primary">
                        <Layers
                          className="h-4 w-4 text-accent"
                          aria-hidden="true"
                        />
                        <span>{ui.section.sanitizedPreviewTitle}</span>
                      </span>
                      <span className="rounded border border-white/[0.08] bg-surface px-2 py-0.5 font-mono text-[10px] text-text-muted">
                        ISR · RTL
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-lg border border-accent/30 bg-accent/10 px-3 py-2 text-center font-mono text-xs text-accent">
                        {ui.orderDemo.deliveryModeLabel}
                      </div>
                      <div className="rounded-lg border border-white/[0.08] bg-surface px-3 py-2 text-center font-mono text-xs text-text-muted">
                        {ui.orderDemo.pickupModeLabel}
                      </div>
                    </div>

                    <ol className="space-y-2.5 text-xs text-text-muted">
                      {ui.section.sanitizedPreviewPoints.map((point, index) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 rounded-lg border border-white/[0.06] bg-surface/70 px-3 py-2"
                        >
                          <span className="font-mono text-[11px] text-accent">
                            0{index + 1}
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ) : null}

        {secondaryProjects.map((project, index) => (
          <Reveal
            key={project.slug}
            dir={dir}
            direction="up"
            delay={0.08 + index * 0.04}
            className="h-full"
          >
            <article
              className={cn(
                "flex h-full flex-col justify-between gap-6 rounded-xl border border-white/[0.08] bg-surface p-6 text-start transition-colors hover:border-accent/40"
              )}
            >
              <div className="space-y-3">
                <p className="font-mono text-xs text-text-muted">
                  {project.company} · {project.period}
                </p>
                <h3 className="text-lg font-semibold tracking-tight text-text-primary">
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed text-text-muted">
                  {project.summary}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-canvas px-2 py-0.5 font-mono text-[11px] text-text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                  <Link
                    href={`/${locale}/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                  >
                    <span>{ui.section.readCaseStudyCta}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 rtl:rotate-180"
                      aria-hidden="true"
                    />
                  </Link>

                  <a
                    href={project.publicUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-text-muted transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                  >
                    <span>{project.publicLabel}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 rtl:-scale-x-100"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
