import { ArrowRight, MapPin } from "lucide-react";
import { CommandPaletteTrigger } from "@/components/command/CommandPaletteTrigger";
import { Reveal } from "@/components/motion/Reveal";
import { HeroScene } from "@/components/three/HeroScene";
import { DownloadCvButton } from "@/components/ui/DownloadCvButton";
import { getSiteContent } from "@/content/site";
import { getDirection, type Locale } from "@/lib/i18n";

interface HeroSectionProps {
  locale: Locale;
}

export function HeroSection({ locale }: HeroSectionProps) {
  const content = getSiteContent(locale);
  const dir = getDirection(locale);

  return (
    <section className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="space-y-7 lg:col-span-7">
        <Reveal dir={dir} direction="start" delay={0}>
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-surface px-3.5 py-1.5 text-xs text-text-muted">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-availability opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-availability" />
            </span>
            <span className="text-start">{content.hero.availability}</span>
          </div>
        </Reveal>

        <Reveal dir={dir} direction="up" delay={0.05}>
          <div className="space-y-5">
            <h1 className="text-start text-3xl font-semibold tracking-tight text-text-primary sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              {content.hero.headline}
            </h1>
            <p className="max-w-2xl text-start text-base leading-relaxed text-text-muted sm:text-lg">
              {content.hero.subheadline}
            </p>
          </div>
        </Reveal>

        <Reveal dir={dir} direction="up" delay={0.1}>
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

            <DownloadCvButton
              label={content.hero.secondaryCta}
              notice={content.hero.cvNotice}
              closeLabel={content.hero.cvNoticeCloseLabel}
              email={content.contact.email}
            />

            <CommandPaletteTrigger
              ariaLabel={content.nav.commandTriggerAriaLabel}
              className="px-4 py-2.5 text-sm"
            >
              {content.hero.commandCta}
            </CommandPaletteTrigger>
          </div>
        </Reveal>

        <Reveal dir={dir} direction="up" delay={0.15}>
          <div className="space-y-5 border-t border-white/[0.08] pt-6">
            <dl className="grid grid-cols-3 gap-4 text-start">
              {content.hero.stats.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <dt className="font-mono text-sm font-semibold text-text-primary sm:text-base">
                    {stat.value}
                  </dt>
                  <dd className="text-xs text-text-muted">{stat.label}</dd>
                </div>
              ))}
            </dl>

            <div className="inline-flex items-center gap-2 font-mono text-xs text-text-muted">
              <MapPin
                className="h-3.5 w-3.5 shrink-0 text-accent"
                aria-hidden="true"
              />
              <span>
                {content.hero.locationLabel}: {content.hero.locationValue}
              </span>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="lg:col-span-5">
        <Reveal dir={dir} direction="none" delay={0.1}>
          <HeroScene
            ariaLabel={content.hero.scene.ariaLabel}
            statusWebgl={content.hero.scene.statusWebgl}
            statusFallback={content.hero.scene.statusFallback}
            coordinates={content.hero.scene.coordinates}
          />
        </Reveal>
      </div>
    </section>
  );
}
