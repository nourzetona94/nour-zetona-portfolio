import { Reveal } from "@/components/motion/Reveal";
import { GuestbookClient } from "@/components/sections/GuestbookClient";
import { getSiteContent } from "@/content/site";
import { getDirection, type Locale } from "@/lib/i18n";

interface GuestbookSectionProps {
  locale: Locale;
}

export function GuestbookSection({ locale }: GuestbookSectionProps) {
  const content = getSiteContent(locale);
  const dir = getDirection(locale);

  return (
    <section id={content.guestbook.id} className="scroll-mt-24 space-y-8">
      <Reveal dir={dir} direction="up">
        <div className="space-y-2 text-start">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            {content.guestbook.eyebrow}
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
            {content.guestbook.title}
          </h2>
          <p className="max-w-2xl text-sm text-text-muted sm:text-base">
            {content.guestbook.description}
          </p>
        </div>
      </Reveal>

      <Reveal dir={dir} direction="up" delay={0.05}>
        <GuestbookClient locale={locale} copy={content.guestbook} />
      </Reveal>
    </section>
  );
}
