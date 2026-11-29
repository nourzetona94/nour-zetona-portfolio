"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";

interface UaeClockProps {
  locale: Locale;
  className?: string;
}

function formatDubaiTime(locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-AE" : "en-US", {
    timeZone: "Asia/Dubai",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(new Date());
}

export function UaeClock({ locale, className }: UaeClockProps) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      setTime(formatDubaiTime(locale));
    };

    const rafId = window.requestAnimationFrame(update);
    const intervalId = window.setInterval(update, 1000);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(intervalId);
    };
  }, [locale]);

  return (
    <span className={className} suppressHydrationWarning>
      {time ?? "--:--"}
    </span>
  );
}
