"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n";

interface LocaleSwitcherProps {
  locale: Locale;
  tone?: "light" | "dark";
  className?: string;
}

export function LocaleSwitcher({
  locale,
  tone = "light",
  className,
}: LocaleSwitcherProps) {
  const pathname = usePathname() || "/";
  const t = useTranslations("localeSwitcher");
  const isDark = tone === "dark";

  const items: Array<{
    target: Locale;
    label: string;
    ariaLabel: string;
  }> = [
    {
      target: "en",
      label: t("enLabel"),
      ariaLabel: t("switchToEnAria"),
    },
    {
      target: "ar",
      label: t("arLabel"),
      ariaLabel: t("switchToArAria"),
    },
  ];

  return (
    <div
      role="group"
      aria-label={t("ariaLabel")}
      className={cn(
        "inline-flex items-center rounded-full border p-0.5 transition-colors",
        isDark
          ? "border-finale-hairline bg-finale-surface/90"
          : "border-hairline bg-canvas/75",
        className
      )}
    >
      {items.map((item) => {
        const isActive = locale === item.target;
        return (
          <Link
            key={item.target}
            href={pathname}
            locale={item.target}
            aria-label={item.ariaLabel}
            aria-current={isActive ? "page" : undefined}
            onClick={() => {
              if (!isActive) {
                trackEvent("language_switch", { to_lang: item.target });
              }
            }}
            className={cn(
              "rounded-full px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              item.target === "en"
                ? "font-mono"
                : "[font-family:var(--font-arabic)]",
              isActive
                ? isDark
                  ? "bg-finale-ink text-finale"
                  : "bg-ink text-finale-ink"
                : isDark
                  ? "text-finale-muted hover:text-finale-ink"
                  : "text-ink-muted hover:text-ink"
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}
