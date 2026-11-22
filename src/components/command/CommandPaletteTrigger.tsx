"use client";

import type { ReactNode } from "react";
import { useCommandPalette } from "@/components/command/CommandPaletteContext";
import { cn } from "@/lib/cn";

interface CommandPaletteTriggerProps {
  children: ReactNode;
  ariaLabel: string;
  className?: string;
}

export function CommandPaletteTrigger({
  children,
  ariaLabel,
  className,
}: CommandPaletteTriggerProps) {
  const { toggle } = useCommandPalette();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={ariaLabel}
      className={cn(
        "inline-flex items-center justify-center rounded-lg border border-white/[0.08] bg-surface px-3.5 py-2 font-mono text-xs text-text-primary transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        className
      )}
    >
      {children}
    </button>
  );
}
