import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { MenoOrderFlowDemo } from "@/components/case-study/MenoOrderFlowDemo";
import { UnderTheHoodTabs } from "@/components/case-study/UnderTheHoodTabs";
import {
  PROJECT_SLUGS,
  PROJECTS_SECTION_ID,
  getAdjacentProjects,
  getProjectBySlug,
  getProjectsUiCopy,
} from "@/content/projects";
import { getSiteContent } from "@/content/site";
import { LOCALES, getDirection, isValidLocale } from "@/lib/i18n";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    PROJECT_SLUGS.map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;

  if (!isValidLocale(locale)) {
    return {};
  }

  const project = getProjectBySlug(locale, slug);
  if (!project) {
    return {};
  }

  const site = getSiteContent(locale);
  return {
    title: `${project.title} — ${site.brand.name}`,
    description: project.summary,
  };
}

interface ProjectDetailPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

  async function ProjectDetailContent({ params }: ProjectDetailPageProps) {
    const { locale, slug } = await params;

    if (!isValidLocale(locale)) {
      notFound();
    }

    const project = getProjectBySlug(locale, slug);
    if (!project) {
      notFound();
    }

    const ui = getProjectsUiCopy(locale);
    const dir = getDirection(locale);
    const { previous, next } = getAdjacentProjects(locale, project.slug);

    return (
      <div className="mx-auto max-w-6xl space-y-16 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="space-y-8 text-start">
          <Link
            href={`/${locale}#${PROJECTS_SECTION_ID}`}
            className="inline-flex items-center gap-2 font-mono text-xs text-text-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 rtl:rotate-180"
              aria-hidden="true"
            />
            <span>{ui.detail.backToProjects}</span>
          </Link>

          <header className="space-y-6 rounded-2xl border border-white/[0.08] bg-surface p-6 sm:p-8">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                {project.eyebrow}
              </p>
              <h1 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-4xl">
                {project.title}
              </h1>
              <p className="max-w-3xl text-base leading-relaxed text-text-muted sm:text-lg">
                {project.subtitle}
              </p>
            </div>

            <dl className="grid gap-4 border-y border-white/[0.08] py-4 sm:grid-cols-4">
              <div className="space-y-1">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                  {ui.detail.roleLabel}
                </dt>
                <dd className="text-sm font-medium text-text-primary">
                  {project.role} · {project.company}
                </dd>
              </div>
              <div className="space-y-1">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                  {ui.detail.periodLabel}
                </dt>
                <dd className="font-mono text-sm text-text-primary">
                  {project.period}
                </dd>
              </div>
              <div className="space-y-1">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
                  {ui.detail.locationLabel}
                </dt>
                <dd className="text-sm text-text-primary">{project.location}</dd>
              </div>
              <div className="space-y-1">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-text-muted">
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
                  className="rounded-md border border-white/[0.08] bg-canvas px-2.5 py-1 font-mono text-xs text-text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </header>
        </div>

        <UnderTheHoodTabs project={project} ui={ui.detail} dir={dir} />

        {project.hasOrderFlowDemo ? (
          <MenoOrderFlowDemo locale={locale} copy={ui.orderDemo} />
        ) : null}

        <nav
          aria-label={ui.detail.backToProjects}
          className="grid gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-2"
        >
          {previous ? (
            <Link
              href={`/${locale}/projects/${previous.slug}`}
              className="group space-y-1 rounded-xl border border-white/[0.08] bg-surface p-5 text-start transition-colors hover:border-accent/40"
            >
              <p className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
                <ArrowLeft
                  className="h-3.5 w-3.5 rtl:rotate-180"
                  aria-hidden="true"
                />
                <span>{ui.detail.previousCaseStudy}</span>
              </p>
              <p className="text-sm font-semibold text-text-primary transition-colors group-hover:text-accent">
                {previous.title}
              </p>
            </Link>
          ) : (
            <div className="hidden sm:block" />
          )}

          {next ? (
            <Link
              href={`/${locale}/projects/${next.slug}`}
              className="group space-y-1 rounded-xl border border-white/[0.08] bg-surface p-5 text-end transition-colors hover:border-accent/40"
            >
              <p className="inline-flex items-center gap-1.5 font-mono text-xs text-text-muted">
                <span>{ui.detail.nextCaseStudy}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 rtl:rotate-180"
                  aria-hidden="true"
                />
              </p>
              <p className="text-sm font-semibold text-text-primary transition-colors group-hover:text-accent">
                {next.title}
              </p>
            </Link>
          ) : null}
        </nav>
      </div>
    );
  }

  export default function ProjectDetailPage({
    params,
  }: ProjectDetailPageProps) {
    return (
      <Suspense
        fallback={
          <div className="mx-auto min-h-[60vh] max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8" />
        }
      >
        <ProjectDetailContent params={params} />
      </Suspense>
    );
  }
