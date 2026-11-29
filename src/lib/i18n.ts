import { routing, type AppLocale } from "@/i18n/routing";

export const LOCALES = routing.locales;

export type Locale = AppLocale;

export const DEFAULT_LOCALE: Locale = routing.defaultLocale;

export function isValidLocale(value: string): value is Locale {
  return LOCALES.some((locale) => locale === value);
}

export function getDirection(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  if (!pathname || pathname === "/") {
    return `/${targetLocale}`;
  }

  const segments = pathname.split("/");
  if (segments[1] && isValidLocale(segments[1])) {
    segments[1] = targetLocale;
    const nextPath = segments.join("/");
    return nextPath || `/${targetLocale}`;
  }

  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `/${targetLocale}${normalized}`;
}
