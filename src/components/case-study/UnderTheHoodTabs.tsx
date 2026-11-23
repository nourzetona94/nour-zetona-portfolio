"use client";

import { useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Code2, Cpu, Layers, ShieldAlert } from "lucide-react";
import type {
  CaseStudy,
  ProjectsUiCopy,
  UnderTheHoodTabId,
} from "@/content/projects";
import { cn } from "@/lib/cn";

interface UnderTheHoodTabsProps {
  project: CaseStudy;
  ui: ProjectsUiCopy["detail"];
  dir: "ltr" | "rtl";
}

export function UnderTheHoodTabs({ project, ui, dir }: UnderTheHoodTabsProps) {
  const [activeTab, setActiveTab] = useState<UnderTheHoodTabId>("overview");

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) {
    const isNextKey =
      (dir === "ltr" && event.key === "ArrowRight") ||
      (dir === "rtl" && event.key === "ArrowLeft");
    const isPrevKey =
      (dir === "ltr" && event.key === "ArrowLeft") ||
      (dir === "rtl" && event.key === "ArrowRight");

    if (!isNextKey && !isPrevKey) {
      return;
    }

    event.preventDefault();
    const step = isNextKey ? 1 : -1;
    const nextIndex = (currentIndex + step + ui.tabs.length) % ui.tabs.length;
    const nextTab = ui.tabs[nextIndex];
    if (nextTab) {
      setActiveTab(nextTab.id);
    }
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-1 text-start">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            {ui.underTheHoodEyebrow}
          </p>
          <h3 className="text-2xl font-semibold tracking-tight text-ink">
            {ui.underTheHoodTitle}
          </h3>
        </div>

        <div
          role="tablist"
          aria-label={ui.underTheHoodTitle}
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-hairline bg-stone p-1"
        >
          {ui.tabs.map((tab, index) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${tab.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={cn(
                  "relative rounded-lg px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-sm",
                  isSelected
                    ? "text-finale-ink"
                    : "text-ink-muted hover:text-ink"
                )}
              >
                {isSelected ? (
                  <motion.span
                    layoutId="under-the-hood-tab-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-ink"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-hairline bg-stone/60 p-5 text-start sm:p-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            id={`panel-${activeTab}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeTab}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === "overview" ? (
              <div className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2.5 rounded-xl border border-hairline bg-canvas p-5">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-accent">
                      {project.overview.problemTitle}
                    </h4>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {project.overview.problem}
                    </p>
                  </div>

                  <div className="space-y-2.5 rounded-xl border border-hairline bg-canvas p-5">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-accent">
                      {project.overview.solutionTitle}
                    </h4>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {project.overview.solution}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 rounded-xl border border-hairline bg-canvas p-5">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-ink">
                    {project.overview.scopeTitle}
                  </h4>
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {project.overview.scopePoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-ink-muted"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-availability"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null}

            {activeTab === "architecture" ? (
              <div className="space-y-6">
                <p className="max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
                  {project.architecture.intro}
                </p>

                <div className="grid gap-4 md:grid-cols-2">
                  {project.architecture.layers.map((layer) => (
                    <div
                      key={layer.step}
                      className="space-y-2 rounded-xl border border-hairline bg-canvas p-5"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-accent/25 bg-accent/10 font-mono text-xs font-semibold text-accent">
                          {layer.step}
                        </span>
                        <h4 className="text-sm font-semibold text-ink sm:text-base">
                          {layer.title}
                        </h4>
                      </div>
                      <p className="text-sm leading-relaxed text-ink-muted">
                        {layer.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-hairline bg-canvas p-4 text-xs leading-relaxed text-ink-muted">
                  <ShieldAlert
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{project.architecture.confidentialityNote}</span>
                </div>
              </div>
            ) : null}

            {activeTab === "keyLogic" ? (
              <div className="space-y-6">
                <p className="max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
                  {project.keyLogic.intro}
                </p>

                <ul className="space-y-2.5">
                  {project.keyLogic.principles.map((principle) => (
                    <li
                      key={principle}
                      className="flex items-start gap-2.5 rounded-xl border border-hairline bg-canvas p-4 text-sm text-ink-muted"
                    >
                      <Cpu
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{principle}</span>
                    </li>
                  ))}
                </ul>

                <div className="overflow-hidden rounded-xl border border-finale-hairline bg-finale text-finale-ink">
                  <div className="flex items-center gap-2 border-b border-finale-hairline bg-finale-surface px-4 py-2.5 font-mono text-xs text-finale-muted">
                    <Code2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>{project.keyLogic.codeTitle}</span>
                  </div>
                  <pre
                    dir="ltr"
                    className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-finale-ink"
                  >
                    <code>{project.keyLogic.codeSnippet}</code>
                  </pre>
                </div>
              </div>
            ) : null}

            {activeTab === "impactStack" ? (
              <div className="space-y-6">
                <div className="space-y-3">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-accent">
                    {project.impactStack.outcomesTitle}
                  </h4>
                  <ul className="space-y-2.5">
                    {project.impactStack.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2.5 rounded-xl border border-hairline bg-canvas p-4 text-sm leading-relaxed text-ink-muted"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-availability"
                          aria-hidden="true"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-ink">
                    {project.impactStack.stackTitle}
                  </h4>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {project.impactStack.stackGroups.map((group) => (
                      <div
                        key={group.category}
                        className="space-y-3 rounded-xl border border-hairline bg-canvas p-4"
                      >
                        <p className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted">
                          <Layers
                            className="h-3.5 w-3.5 text-accent"
                            aria-hidden="true"
                          />
                          <span>{group.category}</span>
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {group.items.map((item) => (
                            <span
                              key={item}
                              className="rounded-md border border-hairline bg-stone px-2.5 py-1 font-mono text-[11px] text-ink"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
