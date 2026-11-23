import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { DarkFinaleSection } from "@/components/sections/DarkFinaleSection";
import { EditorialStatementSection } from "@/components/sections/EditorialStatementSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { routing } from "@/i18n/routing";
import { hasEditorialPortrait } from "@/lib/portrait";

interface LocaleHomePageProps {
  params: Promise<{ locale: string }>;
}

export default async function LocaleHomePage({ params }: LocaleHomePageProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const hasPortrait = hasEditorialPortrait();

  return (
    <>
      <HeroSection locale={locale} hasPortrait={hasPortrait} />
      <EditorialStatementSection locale={locale} />
      <SelectedWorkSection locale={locale} />
      <ExperienceSection locale={locale} />
      <DarkFinaleSection locale={locale} hasPortrait={hasPortrait} />
    </>
  );
}
