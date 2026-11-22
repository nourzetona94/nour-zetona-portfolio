"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getSiteContent } from "@/content/site";
import { cn } from "@/lib/cn";
import { switchLocalePath, type Locale } from "@/lib/i18n";

interface LocaleSwitcherProps {
  locale: Locale;
  className?: string;
}

export function LocaleSwitcher({ locale, className }: LocaleSwitcherProps) {
  const pathname = usePathname() ?? `/${locale}`;
  const content = getSiteContent(locale);

  const items: Array<{
    target: Locale;
    label: string;
    ariaLabel: string;
  }> = [
    {
      target: "en",
      label: content.localeSwitcher.enLabel,
      ariaLabel: content.localeSwitcher.switchToEnAria,
    },
    {
      target: "ar",
      label: content.localeSwitcher.arLabel,
      ariaLabel: content.localeSwitcher.switchToArAria,
    },
  ];

  return (
    <div
      role="group"
      aria-label={content.localeSwitcher.ariaLabel}
      className={cn(
        "inline-flex items-center rounded-lg border border-white/[0.08] bg-surface p-0.5",
        className
      )}
    >
      {items.map((item) => {
        const isActive = locale === item.target;
        return (
          <Link
            key={item.target}
            href={switchLocalePath(pathname, item.target)}
            aria-label={item.ariaLabel}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "rounded-md px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              item.target === "en" ? "font-mono" : "font-sans",
              isActive
                ? "border border-accent/30 bg-accent/15 text-accent"
                : "border border-transparent text-text-muted hover:text-text-primary"
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}
