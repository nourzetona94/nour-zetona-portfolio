import Link from "next/link";
import { ViewCounter } from "@/components/ui/ViewCounter";
import { getSiteContent } from "@/content/site";
import type { Locale } from "@/lib/i18n";

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const content = getSiteContent(locale);

  return (
    <footer className="border-t border-white/[0.08] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 text-xs text-text-muted sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1 text-start">
            <p className="font-medium text-text-primary">
              {content.footer.copyright}
            </p>
            <p className="font-mono text-text-muted">
              {content.footer.stackNote}
            </p>
          </div>

          <ViewCounter
            locale={locale}
            label={content.footer.viewsLabel}
            loadingLabel={content.guestbook.viewsLoadingLabel}
          />
        </div>

        <nav
          aria-label={content.footer.quickLinksLabel}
          className="flex flex-wrap items-center gap-5 border-t border-white/[0.06] pt-5"
        >
          {content.nav.links.map((item) => (
            <Link
              key={item.id}
              href={`/${locale}${item.href}`}
              className="transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
