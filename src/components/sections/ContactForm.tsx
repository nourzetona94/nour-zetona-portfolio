"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import type { SiteContent } from "@/content/site";

interface ContactFormProps {
  copy: SiteContent["contact"]["form"];
}

export function ContactForm({ copy }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success-live" | "success-demo" | "rate-limited" | "error"
  >("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website }),
      });

      if (response.status === 429) {
        setStatus("rate-limited");
        return;
      }

      if (!response.ok) {
        setStatus("error");
        return;
      }

      const data = (await response.json()) as { mode?: "live" | "demo" };
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
      setStatus(data.mode === "live" ? "success-live" : "success-demo");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border border-white/[0.08] bg-canvas p-5 text-start sm:p-6"
    >
      <h3 className="font-mono text-xs uppercase tracking-wider text-text-primary">
        {copy.title}
      </h3>

      {/* Honeypot field for spam protection */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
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
            htmlFor="contact-name"
            className="block font-mono text-xs text-text-muted"
          >
            {copy.nameLabel}
          </label>
          <input
            id="contact-name"
            type="text"
            required
            minLength={2}
            maxLength={80}
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={copy.namePlaceholder}
            className="w-full rounded-lg border border-white/[0.08] bg-surface px-3 py-2 text-start text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="block font-mono text-xs text-text-muted"
          >
            {copy.emailLabel}
          </label>
          <input
            id="contact-email"
            type="email"
            required
            maxLength={120}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={copy.emailPlaceholder}
            className="w-full rounded-lg border border-white/[0.08] bg-surface px-3 py-2 text-start text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="block font-mono text-xs text-text-muted"
        >
          {copy.messageLabel}
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          minLength={5}
          maxLength={2000}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder={copy.messagePlaceholder}
          className="w-full resize-y rounded-lg border border-white/[0.08] bg-surface px-3 py-2 text-start text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-60"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>
          {status === "submitting" ? copy.submittingLabel : copy.submitLabel}
        </span>
      </button>

      {status === "success-live" || status === "success-demo" ? (
        <p
          role="status"
          aria-live="polite"
          className="flex items-start gap-2 rounded-lg border border-availability/30 bg-availability/10 p-3 text-xs text-availability"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {status === "success-live"
              ? copy.successLiveMessage
              : copy.successDemoMessage}
          </span>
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
  );
}
