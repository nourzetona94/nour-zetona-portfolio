import { ArrowUpRight, Mail } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { getSiteContent } from "@/content/site";
import { getDirection, type Locale } from "@/lib/i18n";

interface ContactSectionProps {
  locale: Locale;
}

export function ContactSection({ locale }: ContactSectionProps) {
  const content = getSiteContent(locale);
  const dir = getDirection(locale);

  return (
    <section id={content.contact.id} className="scroll-mt-24">
      <Reveal dir={dir} direction="up">
        <div className="grid gap-8 rounded-2xl border border-white/[0.08] bg-surface p-6 text-start sm:p-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-availability/30 bg-availability/10 px-3 py-1 text-xs text-availability">
                <span
                  className="h-2 w-2 rounded-full bg-availability"
                  aria-hidden="true"
                />
                <span>{content.contact.availabilityBadge}</span>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  {content.contact.eyebrow}
                </p>
                <h2 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
                  {content.contact.title}
                </h2>
                <p className="text-sm leading-relaxed text-text-muted sm:text-base">
                  {content.contact.subtext}
                </p>
              </div>
            </div>

            <div className="space-y-3 border-t border-white/[0.08] pt-5">
              <div className="flex flex-wrap items-center gap-2.5">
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
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={content.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-canvas px-3.5 py-2 text-xs font-medium text-text-primary transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>{content.contact.linkedinLabel}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 rtl:-scale-x-100"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={content.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-canvas px-3.5 py-2 text-xs font-medium text-text-primary transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>{content.contact.githubLabel}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 rtl:-scale-x-100"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm copy={content.contact.form} />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
