import { ArrowRight, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { notFound } from "next/navigation";
import { CommandPaletteTrigger } from "@/components/command/CommandPaletteTrigger";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { getSiteContent } from "@/content/site";
import { isValidLocale } from "@/lib/i18n";

interface LocaleHomePageProps {
  params: Promise<{ locale: string }>;
}

export default async function LocaleHomePage({ params }: LocaleHomePageProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const content = getSiteContent(locale);

  return (
    <div className="mx-auto max-w-6xl space-y-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      {/* Phase 1 Hero Shell (Three.js scene added in Phase 2) */}
      <section className="space-y-8">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-surface px-3.5 py-1.5 text-xs text-text-muted">
          <span
            className="h-2 w-2 shrink-0 rounded-full bg-availability"
            aria-hidden="true"
          />
          <span className="text-start">{content.hero.availability}</span>
        </div>

        <div className="max-w-4xl space-y-5">
          <h1 className="text-start text-3xl font-semibold tracking-tight text-text-primary sm:text-5xl lg:text-6xl lg:leading-[1.1]">
            {content.hero.headline}
          </h1>
          <p className="max-w-3xl text-start text-base leading-relaxed text-text-muted sm:text-lg">
            {content.hero.subheadline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`#${content.projects.id}`}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span>{content.hero.primaryCta}</span>
            <ArrowRight
              className="h-4 w-4 rtl:rotate-180"
              aria-hidden="true"
            />
          </a>

          <a
            href={`mailto:${content.contact.email}`}
            className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-surface px-4 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span>{content.hero.secondaryCta}</span>
          </a>

          <CommandPaletteTrigger
            ariaLabel={content.nav.commandTriggerAriaLabel}
            className="px-4 py-2.5 text-sm"
          >
            {content.hero.commandCta}
          </CommandPaletteTrigger>
        </div>

        <div className="inline-flex items-center gap-2 font-mono text-xs text-text-muted">
          <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>
            {content.hero.locationLabel}: {content.hero.locationValue}
          </span>
        </div>
      </section>

      {/* Flagship Case Studies Preview */}
      <section id={content.projects.id} className="scroll-mt-24 space-y-8">
        <div className="space-y-2 text-start">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            {content.projects.eyebrow}
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
            {content.projects.title}
          </h2>
          <p className="max-w-2xl text-sm text-text-muted sm:text-base">
            {content.projects.description}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {content.projects.items.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col justify-between gap-6 rounded-xl border border-white/[0.08] bg-surface p-6 text-start transition-colors hover:border-white/15"
            >
              <div className="space-y-3">
                <p className="font-mono text-xs text-text-muted">
                  {project.role}
                </p>
                <h3 className="text-lg font-semibold text-text-primary">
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

                {project.publicUrl && project.publicLabel ? (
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
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Experience Timeline Preview */}
      <section id={content.experience.id} className="scroll-mt-24 space-y-8">
        <div className="space-y-2 text-start">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            {content.experience.eyebrow}
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
            {content.experience.title}
          </h2>
          <p className="max-w-2xl text-sm text-text-muted sm:text-base">
            {content.experience.description}
          </p>
        </div>

        <div className="divide-y divide-white/[0.08] rounded-xl border border-white/[0.08] bg-surface">
          {content.experience.items.map((item) => (
            <div
              key={`${item.company}-${item.period}`}
              className="grid gap-3 p-5 text-start sm:grid-cols-[200px_1fr] sm:gap-6"
            >
              <div className="space-y-1 font-mono text-xs text-text-muted">
                <p>{item.period}</p>
                <p>{item.location}</p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-medium text-text-primary">
                  {item.role} · <span className="text-accent">{item.company}</span>
                </h3>
                <p className="text-sm leading-relaxed text-text-muted">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id={content.about.id} className="scroll-mt-24 space-y-6">
        <div className="rounded-xl border border-white/[0.08] bg-surface p-6 text-start sm:p-8">
          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              {content.about.eyebrow}
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-text-primary">
              {content.about.title}
            </h2>
            <p className="max-w-3xl text-sm leading-relaxed text-text-muted sm:text-base">
              {content.about.summary}
            </p>
            <div className="grid gap-4 border-t border-white/[0.08] pt-5 sm:grid-cols-2">
              <div className="space-y-1">
                <p className="font-mono text-xs text-text-muted">
                  {content.about.educationLabel}
                </p>
                <p className="text-sm text-text-primary">
                  {content.about.educationValue}
                </p>
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs text-text-muted">
                  {content.about.locationLabel}
                </p>
                <p className="text-sm text-text-primary">
                  {content.about.locationValue}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id={content.contact.id} className="scroll-mt-24">
        <div className="rounded-xl border border-white/[0.08] bg-surface p-6 text-start sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                {content.contact.eyebrow}
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-text-primary">
                {content.contact.title}
              </h2>
              <p className="text-sm leading-relaxed text-text-muted sm:text-base">
                {content.contact.subtext}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${content.contact.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono text-xs sm:text-sm">
                  {content.contact.email}
                </span>
              </a>

              <CopyEmailButton
                email={content.contact.email}
                copyLabel={content.contact.copyEmailLabel}
                copiedLabel={content.contact.copiedLabel}
              />

              <a
                href={content.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-canvas px-4 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>{content.contact.linkedinLabel}</span>
                <ArrowUpRight
                  className="h-4 w-4 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
