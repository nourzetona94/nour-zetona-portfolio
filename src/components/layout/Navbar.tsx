"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { PORTFOLIO_REPO_URL, SITE_CONFIG } from "@/content/site";
import { Link, usePathname } from "@/i18n/navigation";
import { trackEvent } from "@/lib/analytics";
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
  const { scrollTo, pause, resume, reducedMotion } = useSmoothScroll();
  const tBrand = useTranslations("brand");
  const tNav = useTranslations("nav");
  const tContact = useTranslations("contact");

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

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    pause();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    desktopQuery.addEventListener("change", handleViewportChange);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      desktopQuery.removeEventListener("change", handleViewportChange);
      resume();
    };
  }, [mobileMenuOpen, pause, resume]);

  function handleAnchorClick(
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) {
    const wasMobileOpen = mobileMenuOpen;
    const isLocaleHome = pathname === "/" || pathname === `/${locale}`;
    if (!isLocaleHome || !href.startsWith("#")) {
      setMobileMenuOpen(false);
      return;
    }

    const target = document.getElementById(href.slice(1));
    if (target) {
      event.preventDefault();
      setMobileMenuOpen(false);
      if (wasMobileOpen) {
        resume();
        window.requestAnimationFrame(() => scrollTo(target));
      } else {
        scrollTo(target);
      }
    }
  }

  const isDarkTone =
    navTone === "hero" || navTone === "work" || navTone === "dark";

  return (
    <>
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
      </header>

      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.div
            key="mobile-fullscreen-menu"
            role="dialog"
            aria-modal="true"
            aria-label={tNav("ariaLabel")}
            data-surface="dark"
            data-testid="mobile-menu-overlay"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { clipPath: "inset(0% 0% 100% 0%)" }
            }
            animate={
              reducedMotion
                ? { opacity: 1 }
                : { clipPath: "inset(0% 0% 0% 0%)" }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { clipPath: "inset(0% 0% 100% 0%)" }
            }
            transition={{
              duration: reducedMotion ? 0.15 : 0.45,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="fixed inset-0 z-[70] flex flex-col justify-between overflow-y-auto bg-[#0B0B0D] text-[#FAFAFA] md:hidden"
          >
            {/* Top Bar */}
            <div className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-white/10 px-6 sm:px-10">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded text-sm font-medium tracking-tight text-[#FAFAFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAFAFA]"
              >
                {tBrand("name")}
              </Link>

              <div className="flex items-center gap-2">
                <LocaleSwitcher locale={locale} tone="dark" />

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label={tNav("menuCloseAriaLabel")}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#FAFAFA] transition-colors hover:border-white/30 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAFAFA]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Center Monumental Navigation Links */}
            <nav
              aria-label={tNav("ariaLabel")}
              className="my-auto flex flex-col gap-5 px-6 py-10 text-start sm:gap-6 sm:px-10"
            >
              {SITE_CONFIG.navItems.map((item, index) => {
                const indexNumber = String(index + 1).padStart(2, "0");

                return (
                  <div key={item.id} className="overflow-hidden pb-1">
                    <motion.div
                      initial={
                        reducedMotion ? { opacity: 0 } : { y: "100%" }
                      }
                      animate={
                        reducedMotion ? { opacity: 1 } : { y: "0%" }
                      }
                      exit={
                        reducedMotion ? { opacity: 0 } : { y: "100%" }
                      }
                      transition={{
                        duration: reducedMotion ? 0.12 : 0.5,
                        delay: reducedMotion ? 0 : 0.12 + index * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        href={`/${item.href}`}
                        onClick={(event) => handleAnchorClick(event, item.href)}
                        className="group inline-flex items-baseline gap-4 text-4xl font-bold tracking-tight text-[#FAFAFA] transition-colors hover:text-[#FAFAFA]/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAFAFA] sm:text-5xl"
                      >
                        <span className="font-mono text-xs font-medium text-[#A1A1AA] tabular-nums sm:text-sm">
                          {indexNumber}
                        </span>
                        <span>{tNav(item.labelKey)}</span>
                      </Link>
                    </motion.div>
                  </div>
                );
              })}
            </nav>

            {/* Bottom Footer Strip */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: reducedMotion ? 0.12 : 0.4,
                delay: reducedMotion ? 0 : 0.34,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="shrink-0 space-y-3 border-t border-white/15 px-6 py-6 text-start sm:px-10"
            >
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("contact_click", { method: "linkedin" })
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FAFAFA] transition-colors hover:text-[#A1A1AA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAFAFA]"
                >
                  <span>{tContact("linkedinLabel")}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 rtl:-scale-x-100"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={PORTFOLIO_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("contact_click", { method: "github" })
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#FAFAFA] transition-colors hover:text-[#A1A1AA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAFAFA]"
                >
                  <span>{tContact("githubLabel")}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 rtl:-scale-x-100"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                dir="ltr"
                onClick={() =>
                  trackEvent("contact_click", { method: "email" })
                }
                className="block font-mono text-xs text-[#A1A1AA] transition-colors hover:text-[#FAFAFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAFAFA]"
              >
                {SITE_CONFIG.email}
              </a>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
