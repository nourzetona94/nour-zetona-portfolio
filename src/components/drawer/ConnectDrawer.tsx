"use client";

import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { X } from "lucide-react";
import { usePortfolioDrawer } from "@/components/drawer/PortfolioDrawerContext";
import { ContactForm } from "@/components/sections/ContactForm";
import { getDirection, type Locale } from "@/lib/i18n";

interface ConnectDrawerProps {
  locale: Locale;
}

export function ConnectDrawer({ locale }: ConnectDrawerProps) {
  const { isConnectOpen, closeConnect } = usePortfolioDrawer();
  const tFinale = useTranslations("finale");
  const tContact = useTranslations("contact");
  const dir = getDirection(locale);

  const hiddenX = dir === "rtl" ? "-100%" : "100%";

  return (
    <AnimatePresence>
      {isConnectOpen ? (
        <div
          key="connect-drawer-root"
          data-surface="dark"
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeConnect}
            aria-hidden="true"
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
          />

          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="connect-drawer-title"
            initial={{ x: hiddenX }}
            animate={{ x: 0 }}
            exit={{ x: hiddenX }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-s border-finale-hairline bg-finale text-finale-ink shadow-2xl"
          >
            <header className="flex flex-wrap items-center justify-between gap-4 border-b border-finale-hairline bg-finale/95 px-6 py-4 backdrop-blur-md sm:px-8">
              <div className="space-y-0.5 text-start">
                <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
                  {tContact("eyebrow")}
                </p>
                <h2
                  id="connect-drawer-title"
                  className="text-lg font-semibold tracking-tight text-finale-ink"
                >
                  {tFinale("drawerTitle")}
                </h2>
              </div>

              <button
                type="button"
                onClick={closeConnect}
                aria-label={tFinale("drawerCloseAriaLabel")}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-finale-hairline bg-finale-surface text-finale-ink transition-colors hover:border-finale-ink hover:bg-finale-ink hover:text-finale focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </header>

            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 sm:py-8"
            >
              <div className="space-y-6">
                <p className="text-start text-sm leading-relaxed text-finale-muted">
                  {tFinale("drawerSubtitle")}
                </p>
                <ContactForm />
              </div>
            </div>
          </motion.section>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
