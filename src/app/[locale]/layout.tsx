import type { Metadata } from "next";
import { Geist, Geist_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ConnectDrawer } from "@/components/drawer/ConnectDrawer";
import { PortfolioDrawerProvider } from "@/components/drawer/PortfolioDrawerContext";
import { ProjectDrawer } from "@/components/drawer/ProjectDrawer";
import { Navbar } from "@/components/layout/Navbar";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { PagePreloader } from "@/components/motion/PagePreloader";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import { getDirection } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/site-url";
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
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    return {};
  }

  const tMeta = await getTranslations({ locale, namespace: "metadata" });
  const tBrand = await getTranslations({ locale, namespace: "brand" });
  const siteUrl = getSiteUrl();
  const title = tMeta("title");
  const description = tMeta("description");

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        ar: "/ar",
      },
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/${locale}`,
      siteName: tBrand("name"),
      locale: locale === "ar" ? "ar_AE" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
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

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages({ locale });
  const direction = getDirection(locale);

  return (
    <html
      lang={locale}
      dir={direction}
      suppressHydrationWarning
      className={cn(
        geistSans.variable,
        geistMono.variable,
        ibmPlexArabic.variable
      )}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-screen flex-col bg-canvas text-ink antialiased selection:bg-accent/20 selection:text-ink"
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <MotionProvider>
            <SmoothScrollProvider locale={locale}>
              <ScrollProgressBar locale={locale} />
              <CustomCursor locale={locale} />
              <PagePreloader />
              <PortfolioDrawerProvider>
                <Navbar locale={locale} />
                <main className="flex-1">{children}</main>
                <ProjectDrawer locale={locale} />
                <ConnectDrawer locale={locale} />
              </PortfolioDrawerProvider>
            </SmoothScrollProvider>
          </MotionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
