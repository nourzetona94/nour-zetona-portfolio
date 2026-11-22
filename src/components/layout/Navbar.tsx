"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Search, X } from "lucide-react";
import { useCommandPalette } from "@/components/command/CommandPaletteContext";
import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";
import { getSiteContent } from "@/content/site";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n";

interface NavbarProps {
  locale: Locale;
}

export function Navbar({ locale }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { toggle } = useCommandPalette();
  const content = getSiteContent(locale);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href={`/${locale}`}
          className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-surface font-mono text-xs font-semibold text-text-primary transition-colors group-hover:border-accent/50 group-hover:text-accent">
            {content.brand.initials}
          </span>
          <span className="flex items-center gap-2 text-start">
            <span className="text-sm font-semibold tracking-tight text-text-primary">
              {content.brand.name}
            </span>
            <span
              className="inline-block h-2 w-2 rounded-full bg-availability"
              aria-label={content.brand.availabilityAriaLabel}
              title={content.brand.availabilityAriaLabel}
            />
          </span>
        </Link>

        <nav
          aria-label={content.command.groups.navigation}
          className="hidden items-center gap-6 md:flex"
        >
          {content.nav.links.map((item) => (
            <Link
              key={item.id}
              href={`/${locale}${item.href}`}
              className="text-sm text-text-muted transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label={content.nav.commandTriggerAriaLabel}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-surface px-2.5 py-1.5 font-mono text-xs text-text-muted transition-colors hover:border-accent/50 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{content.nav.commandTriggerLabel}</span>
          </button>

          <LocaleSwitcher locale={locale} />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen
                ? content.nav.menuCloseAriaLabel
                : content.nav.menuOpenAriaLabel
            }
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-surface text-text-muted transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "border-t border-white/[0.08] bg-surface/95 md:hidden",
          mobileMenuOpen ? "block" : "hidden"
        )}
      >
        <nav
          aria-label={content.command.groups.navigation}
          className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3"
        >
          {content.nav.links.map((item) => (
            <Link
              key={item.id}
              href={`/${locale}${item.href}`}
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 text-start text-sm text-text-muted transition-colors hover:bg-white/[0.04] hover:text-text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
