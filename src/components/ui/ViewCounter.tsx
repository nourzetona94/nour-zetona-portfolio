"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n";

interface ViewsResponse {
  views: number;
  mode: "live" | "demo";
}

let inflightViewsPromise: Promise<ViewsResponse> | null = null;
let cachedViewsResult: ViewsResponse | null = null;

async function fetchOrIncrementViews(): Promise<ViewsResponse> {
  if (cachedViewsResult) {
    return cachedViewsResult;
  }

  if (inflightViewsPromise) {
    return inflightViewsPromise;
  }

  const storageKey = "nz_portfolio_viewed";
  let alreadyViewed = false;

  try {
    alreadyViewed = window.sessionStorage.getItem(storageKey) === "1";
  } catch {
    alreadyViewed = false;
  }

  inflightViewsPromise = (async () => {
    const method = alreadyViewed ? "GET" : "POST";
    const response = await fetch("/api/views", {
      method,
      headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
      throw new Error("Failed to sync portfolio views");
    }

    const data = (await response.json()) as ViewsResponse;
    cachedViewsResult = data;

    if (!alreadyViewed) {
      try {
        window.sessionStorage.setItem(storageKey, "1");
      } catch {
        // Ignore storage restriction errors in private browsing
      }
    }

    return data;
  })();

  try {
    return await inflightViewsPromise;
  } finally {
    inflightViewsPromise = null;
  }
}

interface ViewCounterProps {
  locale: Locale;
  label: string;
  loadingLabel: string;
  variant?: "light" | "dark";
  className?: string;
}

export function ViewCounter({
  locale,
  label,
  loadingLabel,
  variant = "dark",
  className,
}: ViewCounterProps) {
  const [views, setViews] = useState<number | null>(
    () => cachedViewsResult?.views ?? null
  );

  useEffect(() => {
    let cancelled = false;

    fetchOrIncrementViews()
      .then((data) => {
        if (!cancelled) {
          setViews(data.views);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setViews((prev) => prev ?? 0);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const formattedCount =
    views === null
      ? loadingLabel
      : views.toLocaleString(locale === "ar" ? "ar-AE" : "en-US");

  const isDark = variant === "dark";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs",
        isDark
          ? "border-finale-hairline bg-finale-surface text-finale-muted"
          : "border-hairline bg-stone text-ink-muted",
        className
      )}
    >
      <Eye className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
      <span>{label}:</span>
      <span
        className={cn(
          "font-semibold",
          isDark ? "text-finale-ink" : "text-ink"
        )}
      >
        {formattedCount}
      </span>
    </span>
  );
}
