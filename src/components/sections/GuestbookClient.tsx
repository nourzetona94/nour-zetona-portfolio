"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2, MessageSquare, Send, ShieldCheck } from "lucide-react";
import { ViewCounter } from "@/components/ui/ViewCounter";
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
}

export function GuestbookClient({ locale }: GuestbookClientProps) {
  const t = useTranslations("guestbook");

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
          label={t("viewsLabel")}
          loadingLabel={t("viewsLoadingLabel")}
          variant="dark"
        />

        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs",
            mode === "live"
              ? "border-availability/30 bg-availability/10 text-availability"
              : "border-finale-hairline bg-finale-surface text-finale-muted"
          )}
        >
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{mode === "live" ? t("liveBadge") : t("demoBadge")}</span>
        </span>
      </div>

      {!loadingEntries && mode === "demo" ? (
        <p className="rounded-xl border border-finale-hairline bg-finale-surface/70 px-4 py-3 text-start text-xs leading-relaxed text-finale-muted">
          {t("demoNotice")}
        </p>
      ) : null}

      <div className="space-y-6">
        {/* Guestbook Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-finale-hairline bg-finale-surface p-5 text-start sm:p-6"
        >
          <h3 className="font-mono text-xs uppercase tracking-wider text-finale-ink">
            {t("formTitle")}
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

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="guestbook-name"
                className="block font-mono text-xs text-finale-muted"
              >
                {t("nameLabel")}
              </label>
              <input
                id="guestbook-name"
                type="text"
                required
                minLength={2}
                maxLength={80}
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={t("namePlaceholder")}
                className="w-full rounded-xl border border-finale-hairline bg-finale px-3.5 py-2.5 text-start text-sm text-finale-ink placeholder:text-finale-muted focus:border-accent focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="guestbook-role"
                className="block font-mono text-xs text-finale-muted"
              >
                {t("roleLabel")}
              </label>
              <input
                id="guestbook-role"
                type="text"
                required
                minLength={2}
                maxLength={80}
                value={role}
                onChange={(event) => setRole(event.target.value)}
                placeholder={t("rolePlaceholder")}
                className="w-full rounded-xl border border-finale-hairline bg-finale px-3.5 py-2.5 text-start text-sm text-finale-ink placeholder:text-finale-muted focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="guestbook-message"
              className="block font-mono text-xs text-finale-muted"
            >
              {t("messageLabel")}
            </label>
            <textarea
              id="guestbook-message"
              required
              rows={3}
              minLength={3}
              maxLength={400}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder={t("messagePlaceholder")}
              className="w-full resize-y rounded-xl border border-finale-hairline bg-finale px-3.5 py-2.5 text-start text-sm text-finale-ink placeholder:text-finale-muted focus:border-accent focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-60"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>
              {status === "submitting"
                ? t("submittingLabel")
                : t("submitLabel")}
            </span>
          </button>

          {status === "success" ? (
            <p
              role="status"
              aria-live="polite"
              className="flex items-start gap-2 rounded-xl border border-availability/30 bg-availability/10 p-3 text-xs text-availability"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t("successMessage")}</span>
            </p>
          ) : null}

          {status === "rate-limited" ? (
            <p
              role="alert"
              className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200"
            >
              {t("rateLimitError")}
            </p>
          ) : null}

          {status === "error" ? (
            <p
              role="alert"
              className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-200"
            >
              {t("genericError")}
            </p>
          ) : null}
        </form>

        {/* Approved Entries List */}
        <div className="space-y-4 rounded-2xl border border-finale-hairline bg-finale-surface p-5 text-start sm:p-6">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-finale-muted">
            <MessageSquare className="h-4 w-4 text-accent" aria-hidden="true" />
            <span>{t("entriesTitle")}</span>
          </div>

          {loadingEntries ? (
            <p className="py-6 text-sm text-finale-muted">{t("loadingMessage")}</p>
          ) : entries.length === 0 ? (
            <div className="rounded-xl border border-dashed border-finale-hairline bg-finale/60 p-6 text-center text-sm text-finale-muted">
              {t("emptyMessage")}
            </div>
          ) : (
            <ul className="space-y-3">
              {entries.map((entry) => (
                <li
                  key={entry.id}
                  className="space-y-2 rounded-xl border border-finale-hairline bg-finale p-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-finale-ink">
                      {entry.name}
                    </p>
                    <span className="font-mono text-[11px] text-finale-muted">
                      {entry.role}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-finale-muted">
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
