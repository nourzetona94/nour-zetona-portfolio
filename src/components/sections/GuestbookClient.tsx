"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, MessageSquare, Send, ShieldCheck } from "lucide-react";
import { ViewCounter } from "@/components/ui/ViewCounter";
import type { SiteContent } from "@/content/site";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n";

interface GuestbookEntryItem {
  id: string;
  name: string;
  role: string;
  message: string;
  createdAt: string;
}

interface GuestbookClientProps {
  locale: Locale;
  copy: SiteContent["guestbook"];
}

export function GuestbookClient({ locale, copy }: GuestbookClientProps) {
  const [entries, setEntries] = useState<GuestbookEntryItem[]>([]);
  const [mode, setMode] = useState<"live" | "demo">("demo");
  const [loadingEntries, setLoadingEntries] = useState(true);

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "rate-limited" | "error"
  >("idle");

  useEffect(() => {
    let cancelled = false;

    fetch("/api/guestbook")
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Failed to load guestbook");
        }
        return (await response.json()) as {
          entries: GuestbookEntryItem[];
          mode: "live" | "demo";
        };
      })
      .then((data) => {
        if (!cancelled) {
          setEntries(data.entries ?? []);
          setMode(data.mode ?? "demo");
          setLoadingEntries(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setEntries([]);
          setMode("demo");
          setLoadingEntries(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    try {
      const response = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, role, message, website }),
      });

      if (response.status === 429) {
        setStatus("rate-limited");
        return;
      }

      if (!response.ok) {
        setStatus("error");
        return;
      }

      setName("");
      setRole("");
      setMessage("");
      setWebsite("");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <ViewCounter
          locale={locale}
          label={copy.viewsLabel}
          loadingLabel={copy.viewsLoadingLabel}
        />

        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs",
            mode === "live"
              ? "border-availability/30 bg-availability/10 text-availability"
              : "border-white/[0.08] bg-surface text-text-muted"
          )}
        >
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{mode === "live" ? copy.liveBadge : copy.demoBadge}</span>
        </span>
      </div>

      {!loadingEntries && mode === "demo" ? (
        <p className="rounded-xl border border-white/[0.08] bg-surface/70 px-4 py-3 text-start text-xs leading-relaxed text-text-muted">
          {copy.demoNotice}
        </p>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Guestbook Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-white/[0.08] bg-surface p-6 text-start lg:col-span-5"
        >
          <h3 className="font-mono text-xs uppercase tracking-wider text-text-primary">
            {copy.formTitle}
          </h3>

          {/* Honeypot field for spam protection */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="guestbook-website">Website</label>
            <input
              id="guestbook-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="guestbook-name"
              className="block font-mono text-xs text-text-muted"
            >
              {copy.nameLabel}
            </label>
            <input
              id="guestbook-name"
              type="text"
              required
              minLength={2}
              maxLength={80}
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={copy.namePlaceholder}
              className="w-full rounded-lg border border-white/[0.08] bg-canvas px-3 py-2 text-start text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="guestbook-role"
              className="block font-mono text-xs text-text-muted"
            >
              {copy.roleLabel}
            </label>
            <input
              id="guestbook-role"
              type="text"
              required
              minLength={2}
              maxLength={80}
              value={role}
              onChange={(event) => setRole(event.target.value)}
              placeholder={copy.rolePlaceholder}
              className="w-full rounded-lg border border-white/[0.08] bg-canvas px-3 py-2 text-start text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="guestbook-message"
              className="block font-mono text-xs text-text-muted"
            >
              {copy.messageLabel}
            </label>
            <textarea
              id="guestbook-message"
              required
              rows={3}
              minLength={3}
              maxLength={400}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder={copy.messagePlaceholder}
              className="w-full resize-y rounded-lg border border-white/[0.08] bg-canvas px-3 py-2 text-start text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-60"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>
              {status === "submitting"
                ? copy.submittingLabel
                : copy.submitLabel}
            </span>
          </button>

          {status === "success" ? (
            <p
              role="status"
              aria-live="polite"
              className="flex items-start gap-2 rounded-lg border border-availability/30 bg-availability/10 p-3 text-xs text-availability"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copy.successMessage}</span>
            </p>
          ) : null}

          {status === "rate-limited" ? (
            <p
              role="alert"
              className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200"
            >
              {copy.rateLimitError}
            </p>
          ) : null}

          {status === "error" ? (
            <p
              role="alert"
              className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-200"
            >
              {copy.genericError}
            </p>
          ) : null}
        </form>

        {/* Approved Entries List */}
        <div className="space-y-4 rounded-2xl border border-white/[0.08] bg-surface p-6 text-start lg:col-span-7">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted">
            <MessageSquare className="h-4 w-4 text-accent" aria-hidden="true" />
            <span>{copy.entriesTitle}</span>
          </div>

          {loadingEntries ? (
            <p className="py-8 text-sm text-text-muted">{copy.loadingMessage}</p>
          ) : entries.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/[0.08] bg-canvas/50 p-8 text-center text-sm text-text-muted">
              {copy.emptyMessage}
            </div>
          ) : (
            <ul className="space-y-3">
              {entries.map((entry) => (
                <li
                  key={entry.id}
                  className="space-y-2 rounded-xl border border-white/[0.08] bg-canvas p-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-text-primary">
                      {entry.name}
                    </p>
                    <span className="font-mono text-[11px] text-text-muted">
                      {entry.role}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-text-muted">
                    {entry.message}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
