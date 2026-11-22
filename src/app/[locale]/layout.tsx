import type { Metadata } from "next";
import { Geist, Geist_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { CommandPalette } from "@/components/command/CommandPalette";
import { CommandPaletteProvider } from "@/components/command/CommandPaletteContext";
import { Navbar } from "@/components/layout/Navbar";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { getSiteContent } from "@/content/site";
import { cn } from "@/lib/cn";
import {
  LOCALES,
  getDirection,
  isValidLocale,
} from "@/lib/i18n";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-ibm-plex-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    return {};
  }
  const content = getSiteContent(locale);
  return {
    title: content.metadata.title,
    description: content.metadata.description,
  };
}

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const direction = getDirection(locale);
  const content = getSiteContent(locale);

  return (
    <html
      lang={locale}
      dir={direction}
      className={cn(
        geistSans.variable,
        geistMono.variable,
        ibmPlexArabic.variable,
        "dark"
      )}
    >
      <body className="flex min-h-screen flex-col bg-canvas text-text-primary antialiased selection:bg-accent/30 selection:text-text-primary">
        <MotionProvider>
          <CommandPaletteProvider>
            <Navbar locale={locale} />
            <main className="flex-1">{children}</main>
            <footer className="border-t border-white/[0.08] py-8">
              <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 text-xs text-text-muted sm:flex-row sm:items-center sm:px-6 lg:px-8">
                <p className="text-start">{content.footer.copyright}</p>
                <p className="font-mono text-start">{content.footer.stackNote}</p>
              </div>
            </footer>
            <CommandPalette locale={locale} />
          </CommandPaletteProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
