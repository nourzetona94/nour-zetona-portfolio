import { ArrowUpRight, GraduationCap, Layers } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { getExperienceContent } from "@/content/experience";
import { cn } from "@/lib/cn";
import { getDirection, type Locale } from "@/lib/i18n";

interface ExperienceSectionProps {
  locale: Locale;
}

export function ExperienceSection({ locale }: ExperienceSectionProps) {
  const content = getExperienceContent(locale);
  const dir = getDirection(locale);

  return (
    <section id={content.id} className="scroll-mt-24 space-y-10">
      <Reveal dir={dir} direction="up">
        <div className="space-y-2 text-start">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            {content.eyebrow}
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
            {content.title}
          </h2>
          <p className="max-w-2xl text-sm text-text-muted sm:text-base">
            {content.description}
          </p>
        </div>
      </Reveal>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Vertical Career Timeline */}
        <div className="lg:col-span-7">
          <ol className="relative space-y-6 border-s border-white/[0.08] ps-6">
            {content.timeline.map((entry, index) => (
              <li key={`${entry.company}-${entry.period}`} className="relative">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -start-[29px] top-6 h-2.5 w-2.5 rounded-full border",
                    entry.current
                      ? "border-availability bg-availability"
                      : "border-white/25 bg-canvas"
                  )}
                />

                <Reveal dir={dir} direction="up" delay={Math.min(index * 0.04, 0.2)}>
                  <article className="space-y-3 rounded-xl border border-white/[0.08] bg-surface p-5 text-start transition-colors hover:border-white/15 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-text-muted">
                          {entry.period}
                        </span>
                        <span className="text-xs text-white/20" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-mono text-xs text-text-muted">
                          {entry.location}
                        </span>
                      </div>

                      {entry.current ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-availability/30 bg-availability/10 px-2.5 py-0.5 font-mono text-[11px] text-availability">
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-availability"
                            aria-hidden="true"
                          />
                          <span>{content.currentBadge}</span>
                        </span>
                      ) : null}
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-base font-semibold text-text-primary sm:text-lg">
                        {entry.role} ·{" "}
                        <span className="text-accent">{entry.company}</span>
                      </h3>
                      <p className="text-sm leading-relaxed text-text-muted">
                        {entry.summary}
                      </p>
                    </div>

                    <ul className="space-y-1.5 text-xs leading-relaxed text-text-muted sm:text-sm">
                      {entry.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2">
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    {entry.publicUrl && entry.publicLabel ? (
                      <div className="pt-1">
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
                      </div>
                    ) : null}
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        {/* Education & Skills Matrix */}
        <div className="space-y-6 lg:col-span-5">
          <Reveal dir={dir} direction="up" delay={0.05}>
            <div className="space-y-3 rounded-xl border border-white/[0.08] bg-surface p-6 text-start">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>{content.education.eyebrow}</span>
              </div>
              <h3 className="text-lg font-semibold text-text-primary">
                {content.education.degree}
              </h3>
              <p className="text-sm text-text-muted">
                {content.education.institution}
              </p>
              <p className="font-mono text-xs text-text-muted">
                {content.education.period} · {content.education.location}
              </p>
            </div>
          </Reveal>

          <Reveal dir={dir} direction="up" delay={0.1}>
            <div className="space-y-5 rounded-xl border border-white/[0.08] bg-surface p-6 text-start">
              <div className="space-y-1">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  {content.skillsEyebrow}
                </p>
                <h3 className="text-lg font-semibold text-text-primary">
                  {content.skillsTitle}
                </h3>
              </div>

              <div className="space-y-5">
                {content.skillGroups.map((group) => (
                  <div
                    key={group.id}
                    className="space-y-2.5 border-t border-white/[0.08] pt-4 first:border-t-0 first:pt-0"
                  >
                    <p className="inline-flex items-center gap-2 font-mono text-xs font-medium text-text-primary">
                      <Layers
                        className="h-3.5 w-3.5 text-accent"
                        aria-hidden="true"
                      />
                      <span>{group.title}</span>
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-white/[0.08] bg-canvas px-2.5 py-1 font-mono text-[11px] text-text-muted"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
