"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { SITE_CONFIG } from "@/content/site";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n";

type NavTone = "hero" | "light" | "work" | "dark";

interface NavbarProps {
  locale: Locale;
}

export function Navbar({ locale }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navTone, setNavTone] = useState<NavTone>("hero");

  const pathname = usePathname() ?? "/";
  const { scrollTo } = useSmoothScroll();
  const tBrand = useTranslations("brand");
  const tNav = useTranslations("nav");

  useEffect(() => {
    const NAV_TRIGGER_OFFSET = 96;

    const checkScroll = () => {
      const contactEl = document.getElementById(SITE_CONFIG.sectionIds.contact);
      if (contactEl) {
        const rect = contactEl.getBoundingClientRect();
        if (
          rect.top <= NAV_TRIGGER_OFFSET &&
          rect.bottom > NAV_TRIGGER_OFFSET
        ) {
          setNavTone("dark");
          return;
        }
      }

      const workEl = document.getElementById(SITE_CONFIG.sectionIds.work);
      if (workEl) {
        const rect = workEl.getBoundingClientRect();
        if (
          rect.top <= NAV_TRIGGER_OFFSET &&
          rect.bottom > NAV_TRIGGER_OFFSET
        ) {
          setNavTone("work");
          return;
        }
      }

      const heroEl = document.getElementById("hero");
      const heroThreshold = (heroEl?.offsetHeight || window.innerHeight) * 0.8;
      if (window.scrollY < heroThreshold) {
        setNavTone("hero");
      } else {
        setNavTone("light");
      }
    };

    const rafId = window.requestAnimationFrame(checkScroll);
    window.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  function handleAnchorClick(
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) {
    const isLocaleHome = pathname === "/" || pathname === `/${locale}`;
    if (!isLocaleHome || !href.startsWith("#")) {
      setMobileMenuOpen(false);
      return;
    }

    const target = document.getElementById(href.slice(1));
    if (target) {
      event.preventDefault();
      setMobileMenuOpen(false);
      scrollTo(target);
      window.history.replaceState(null, "", href);
    }
  }

  const isDarkTone =
    navTone === "hero" || navTone === "work" || navTone === "dark";

  return (
    <header
      data-surface={isDarkTone ? "dark" : "light"}
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300",
        navTone === "hero"
          ? "border-transparent bg-transparent text-finale-ink"
          : navTone === "work"
            ? "border-white/10 bg-[#0B0B0D]/80 text-[#FAFAFA] backdrop-blur-md"
            : navTone === "dark"
              ? "border-finale-hairline bg-finale/85 text-finale-ink backdrop-blur-md"
              : "border-hairline bg-canvas/85 text-ink backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6 sm:px-10 lg:px-12">
        <Link
          href="/"
          className={cn(
            "rounded text-sm font-medium tracking-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
            isDarkTone ? "text-finale-ink" : "text-ink"
          )}
        >
          {tBrand("name")}
        </Link>

        <nav
          aria-label={tNav("ariaLabel")}
          className="hidden items-center gap-8 md:flex"
        >
          {SITE_CONFIG.navItems.map((item) => (
            <Link
              key={item.id}
              href={`/${item.href}`}
              onClick={(event) => handleAnchorClick(event, item.href)}
              className={cn(
                "rounded text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                navTone === "hero"
                  ? "text-finale-ink/85 hover:text-finale-ink"
                  : navTone === "work" || navTone === "dark"
                    ? "text-finale-muted hover:text-finale-ink"
                    : "text-ink-muted hover:text-ink"
              )}
            >
              {tNav(item.labelKey)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LocaleSwitcher
            locale={locale}
            tone={isDarkTone ? "dark" : "light"}
          />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen
                ? tNav("menuCloseAriaLabel")
                : tNav("menuOpenAriaLabel")
            }
            className={cn(
              "inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:hidden",
              navTone === "hero"
                ? "border-finale-hairline bg-finale/45 text-finale-ink backdrop-blur-md"
                : navTone === "work"
                  ? "border-white/15 bg-[#141417] text-[#FAFAFA]"
                  : navTone === "dark"
                    ? "border-finale-hairline bg-finale-surface text-finale-ink"
                    : "border-hairline bg-canvas/80 text-ink"
            )}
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
          "border-t md:hidden",
          isDarkTone
            ? "border-finale-hairline bg-finale/95 text-finale-ink backdrop-blur-md"
            : "border-hairline bg-canvas/95 text-ink",
          mobileMenuOpen ? "block" : "hidden"
        )}
      >
        <nav
          aria-label={tNav("ariaLabel")}
          className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4"
        >
          {SITE_CONFIG.navItems.map((item) => (
            <Link
              key={item.id}
              href={`/${item.href}`}
              onClick={(event) => handleAnchorClick(event, item.href)}
              className={cn(
                "rounded-xl px-3 py-2.5 text-start text-sm transition-colors",
                isDarkTone
                  ? "text-finale-muted hover:bg-white/5 hover:text-finale-ink"
                  : "text-ink-muted hover:bg-stone hover:text-ink"
              )}
            >
              {tNav(item.labelKey)}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
