"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Command } from "cmdk";
import {
  ArrowUpRight,
  Check,
  Compass,
  Copy,
  FolderGit2,
  Globe,
  Search,
} from "lucide-react";
import { useCommandPalette } from "@/components/command/CommandPaletteContext";
import { getProjects, type ProjectSlug } from "@/content/projects";
import { getSiteContent } from "@/content/site";
import { cn } from "@/lib/cn";
import { switchLocalePath, type Locale } from "@/lib/i18n";

interface CommandPaletteProps {
  locale: Locale;
}

export function CommandPalette({ locale }: CommandPaletteProps) {
  const { open, setOpen } = useCommandPalette();
  const router = useRouter();
  const pathname = usePathname() ?? `/${locale}`;
  const content = getSiteContent(locale);
  const projects = getProjects(locale);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  if (!open) {
    return null;
  }

  function handleNavigate(id: string, href: string) {
    setOpen(false);
    const isLocaleHome = pathname === `/${locale}` || pathname === `/${locale}/`;
    if (isLocaleHome && href.startsWith("#")) {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        window.history.replaceState(null, "", href);
        return;
      }
    }
    router.push(`/${locale}${href}`);
  }

  function handleNavigateProject(slug: ProjectSlug) {
    setOpen(false);
    router.push(`/${locale}/projects/${slug}`);
  }

  function handleSwitchLanguage() {
    setOpen(false);
    router.push(switchLocalePath(pathname, content.command.switchLanguageTarget));
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(content.contact.email);
      setCopied(true);
    } catch {
      setOpen(false);
    }
  }

  function handleOpenLinkedin() {
    setOpen(false);
    window.open(content.contact.linkedinUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={content.command.dialogLabel}
      onClick={() => setOpen(false)}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-[14vh] backdrop-blur-sm"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-xl border border-white/[0.08] bg-surface shadow-2xl shadow-black/60"
      >
        <Command label={content.command.dialogLabel} className="w-full">
          <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3">
            <Search
              className="h-4 w-4 shrink-0 text-text-muted"
              aria-hidden="true"
            />
            <Command.Input
              autoFocus
              placeholder={content.command.placeholder}
              className="w-full bg-transparent text-sm text-text-primary placeholder:text-text-muted focus:outline-none"
            />
            <kbd className="hidden shrink-0 rounded border border-white/[0.08] bg-canvas px-1.5 py-0.5 font-mono text-[11px] text-text-muted sm:inline-block">
              ESC
            </kbd>
          </div>

          <Command.List className="max-h-80 overflow-y-auto p-2">
            <Command.Empty className="px-4 py-8 text-center text-sm text-text-muted">
              {content.command.emptyMessage}
            </Command.Empty>

            <Command.Group
              heading={content.command.groups.navigation}
              className="px-1 py-1.5 text-xs font-medium text-text-muted [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-text-muted"
            >
              {content.nav.links.map((item) => (
                <Command.Item
                  key={item.id}
                  value={`${item.label} ${item.href}`}
                  onSelect={() => handleNavigate(item.id, item.href)}
                  className={cn(
                    "flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm text-text-primary transition-colors",
                    "data-[selected=true]:bg-accent/15 data-[selected=true]:text-text-primary"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <Compass
                      className="h-4 w-4 text-accent"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </span>
                  <span className="font-mono text-xs text-text-muted">
                    {item.href}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Separator className="my-1 h-px bg-white/[0.08]" />

            <Command.Group
              heading={content.command.groups.projects}
              className="px-1 py-1.5 text-xs font-medium text-text-muted [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-text-muted"
            >
              {projects.map((project) => (
                <Command.Item
                  key={project.slug}
                  value={`${project.title} ${project.company} ${project.stack.join(" ")} ${project.slug}`}
                  onSelect={() => handleNavigateProject(project.slug)}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm text-text-primary transition-colors",
                    "data-[selected=true]:bg-accent/15 data-[selected=true]:text-text-primary"
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <FolderGit2
                      className="h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span className="truncate">{project.title}</span>
                  </span>
                  <span className="shrink-0 font-mono text-xs text-text-muted">
                    /projects/{project.slug}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Separator className="my-1 h-px bg-white/[0.08]" />

            <Command.Group
              heading={content.command.groups.language}
              className="px-1 py-1.5 text-xs font-medium text-text-muted [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-text-muted"
            >
              <Command.Item
                value={content.command.switchLanguageLabel}
                onSelect={handleSwitchLanguage}
                className={cn(
                  "flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm text-text-primary transition-colors",
                  "data-[selected=true]:bg-accent/15 data-[selected=true]:text-text-primary"
                )}
              >
                <span className="flex items-center gap-2.5">
                  <Globe
                    className="h-4 w-4 text-accent"
                    aria-hidden="true"
                  />
                  <span>{content.command.switchLanguageLabel}</span>
                </span>
                <span className="font-mono text-xs uppercase text-text-muted">
                  {content.command.switchLanguageTarget}
                </span>
              </Command.Item>
            </Command.Group>

            <Command.Separator className="my-1 h-px bg-white/[0.08]" />

            <Command.Group
              heading={content.command.groups.actions}
              className="px-1 py-1.5 text-xs font-medium text-text-muted [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-text-muted"
            >
              <Command.Item
                value={content.command.copyEmailLabel}
                onSelect={handleCopyEmail}
                className={cn(
                  "flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm text-text-primary transition-colors",
                  "data-[selected=true]:bg-accent/15 data-[selected=true]:text-text-primary"
                )}
              >
                <span className="flex items-center gap-2.5">
                  {copied ? (
                    <Check
                      className="h-4 w-4 text-availability"
                      aria-hidden="true"
                    />
                  ) : (
                    <Copy
                      className="h-4 w-4 text-accent"
                      aria-hidden="true"
                    />
                  )}
                  <span>
                    {copied
                      ? content.command.copiedEmailLabel
                      : content.command.copyEmailLabel}
                  </span>
                </span>
              </Command.Item>

              <Command.Item
                value={content.command.openLinkedinLabel}
                onSelect={handleOpenLinkedin}
                className={cn(
                  "flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm text-text-primary transition-colors",
                  "data-[selected=true]:bg-accent/15 data-[selected=true]:text-text-primary"
                )}
              >
                <span className="flex items-center gap-2.5">
                  <ArrowUpRight
                    className="h-4 w-4 text-accent rtl:-scale-x-100"
                    aria-hidden="true"
                  />
                  <span>{content.command.openLinkedinLabel}</span>
                </span>
              </Command.Item>
            </Command.Group>
          </Command.List>

          <div className="flex items-center justify-between border-t border-white/[0.08] bg-canvas/60 px-4 py-2 font-mono text-[11px] text-text-muted">
            <span>{content.command.navigateHint}</span>
            <span>{content.command.escHint}</span>
          </div>
        </Command>
      </div>
    </div>
  );
}
