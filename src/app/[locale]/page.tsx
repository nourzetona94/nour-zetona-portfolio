import { notFound } from "next/navigation";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { GuestbookSection } from "@/components/sections/GuestbookSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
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
      <div className="mx-auto max-w-6xl space-y-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <HeroSection locale={locale} />

        <ProjectsSection locale={locale} />

            <ExperienceSection locale={locale} />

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

                        <GuestbookSection locale={locale} />

                <ContactSection locale={locale} />
              </div>
              );
}
