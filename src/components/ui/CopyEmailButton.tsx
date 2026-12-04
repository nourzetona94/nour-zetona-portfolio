"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";

interface CopyEmailButtonProps {
  email: string;
  copyLabel: string;
  copiedLabel: string;
  variant?: "pill" | "icon";
  className?: string;
}

export function CopyEmailButton({
  email,
  copyLabel,
  copiedLabel,
  variant = "pill",
  className,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    trackEvent("contact_click", { method: "email" });
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? copiedLabel : copyLabel}
        title={copied ? copiedLabel : copyLabel}
        className={cn(
          "inline-flex h-7 w-7 items-center justify-center rounded-full text-finale-muted transition-colors hover:bg-white/10 hover:text-finale-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
          className
        )}
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-availability" aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-finale-hairline bg-finale-surface px-5 py-3 text-sm font-medium text-finale-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        className
      )}
    >
      {copied ? (
        <Check className="h-4 w-4 text-availability" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4 text-finale-muted" aria-hidden="true" />
      )}
      <span>{copied ? copiedLabel : copyLabel}</span>
    </button>
  );
}
