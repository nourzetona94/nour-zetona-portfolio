import { ExperienceAccordion } from "@/components/sections/ExperienceAccordion";
import { getExperienceContent } from "@/content/experience";
import type { Locale } from "@/lib/i18n";

interface ExperienceSectionProps {
  locale: Locale;
}

export function ExperienceSection({ locale }: ExperienceSectionProps) {
  const content = getExperienceContent(locale);

  return (
    <section
      id={content.id}
      className="scroll-mt-20 bg-stone py-24 text-ink sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="mb-12 flex flex-col justify-between gap-4 text-start sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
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

        <ExperienceAccordion content={content} />

        {/* Minimal Editorial Skills Index */}
        <div className="mt-20 grid gap-10 border-t border-hairline pt-12 text-start md:grid-cols-3">
          {content.skillGroups.map((group) => (
            <div key={group.id} className="space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                {group.title}
              </h3>
              <ul className="space-y-2 text-sm text-ink">
                {group.skills.map((skill) => (
                  <li key={skill} className="border-b border-hairline/60 pb-2">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
