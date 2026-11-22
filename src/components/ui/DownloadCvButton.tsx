"use client";

import { useState } from "react";
import { FileDown, Mail, X } from "lucide-react";
import { cn } from "@/lib/cn";

interface DownloadCvButtonProps {
  label: string;
  notice: string;
  closeLabel: string;
  email: string;
  className?: string;
}

export function DownloadCvButton({
  label,
  notice,
  closeLabel,
  email,
  className,
}: DownloadCvButtonProps) {
  const [showNotice, setShowNotice] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setShowNotice((prev) => !prev)}
        aria-expanded={showNotice}
        className={cn(
          "inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-surface px-4 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-white/20 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
          className
        )}
      >
        <FileDown className="h-4 w-4 text-text-muted" aria-hidden="true" />
        <span>{label}</span>
      </button>

      {showNotice ? (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 end-5 z-50 flex max-w-[calc(100vw-2.5rem)] items-start gap-3 rounded-xl border border-white/[0.08] bg-surface/95 p-4 text-start shadow-2xl shadow-black/70 backdrop-blur-md sm:max-w-sm"
        >
          <div className="space-y-2 text-xs leading-relaxed text-text-muted">
            <p className="text-text-primary">{notice}</p>
            <a
              href={`mailto:${email}?subject=CV%20Request%20-%20Nour%20Zetona`}
              className="inline-flex items-center gap-1.5 font-mono text-accent hover:underline"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{email}</span>
            </a>
          </div>
          <button
            type="button"
            onClick={() => setShowNotice(false)}
            aria-label={closeLabel}
            className="shrink-0 rounded-md p-1 text-text-muted transition-colors hover:bg-white/[0.06] hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </>
  );
}
