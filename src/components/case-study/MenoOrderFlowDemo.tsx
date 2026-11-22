"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  MessageSquareText,
  Minus,
  Plus,
  RotateCcw,
  Store,
  Truck,
} from "lucide-react";
import type { ProjectsUiCopy } from "@/content/projects";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n";
import {
  DEMO_ORDER_CATALOG,
  calculateOrderFlow,
  createInitialOrderState,
  formatCurrencyAed,
  formatWhatsAppOrderPayload,
  switchOrderMode,
  updateCartItemQuantity,
  type OrderFlowInput,
  type OrderMode,
} from "@/lib/order-flow";

interface MenoOrderFlowDemoProps {
  locale: Locale;
  copy: ProjectsUiCopy["orderDemo"];
}

export function MenoOrderFlowDemo({ locale, copy }: MenoOrderFlowDemoProps) {
  const [orderState, setOrderState] = useState<OrderFlowInput>(() =>
    createInitialOrderState(locale)
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const calculation = calculateOrderFlow(orderState);
  const whatsappPayload = formatWhatsAppOrderPayload(
    orderState,
    calculation,
    locale
  );

  function handleModeChange(nextMode: OrderMode) {
    setOrderState((prev) => switchOrderMode(prev, nextMode));
  }

  function handleQuantityChange(itemId: string, delta: number) {
    setOrderState((prev) => ({
      ...prev,
      cart: updateCartItemQuantity(prev.cart, itemId, delta),
    }));
  }

  async function handleCopyPayload() {
    try {
      await navigator.clipboard.writeText(whatsappPayload);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const minOrderRatio =
    calculation.mode === "delivery" && calculation.minOrderAed > 0
      ? Math.min(100, (calculation.subtotalAed / calculation.minOrderAed) * 100)
      : 100;

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2 text-start">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">
            {copy.eyebrow}
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-text-primary">
            {copy.title}
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-text-muted sm:text-base">
            {copy.description}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOrderState(createInitialOrderState(locale))}
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-white/[0.08] bg-surface px-3.5 py-2 font-mono text-xs text-text-muted transition-colors hover:border-accent/50 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{copy.resetLabel}</span>
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Interactive Order Builder Column */}
        <div className="space-y-6 rounded-2xl border border-white/[0.08] bg-surface p-5 text-start sm:p-6 lg:col-span-7">
          {/* Mode Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
            <span className="font-mono text-xs uppercase tracking-wider text-text-muted">
              {copy.modeLabel}
            </span>

            <div
              role="group"
              aria-label={copy.modeLabel}
              className="inline-flex items-center rounded-xl border border-white/[0.08] bg-canvas p-1"
            >
              {(["delivery", "pickup"] as const).map((mode) => {
                const isActive = orderState.mode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleModeChange(mode)}
                    className={cn(
                      "relative inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-sm",
                      isActive
                        ? "text-text-primary"
                        : "text-text-muted hover:text-text-primary"
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="meno-mode-pill"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-lg border border-accent/35 bg-accent/15"
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      {mode === "delivery" ? (
                        <Truck className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Store className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {mode === "delivery"
                          ? copy.deliveryModeLabel
                          : copy.pickupModeLabel}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Menu Items & Cart Stepper */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted">
              {copy.menuItemsLabel}
            </h3>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {DEMO_ORDER_CATALOG.items.map((item) => {
                const quantity =
                  orderState.cart.find((line) => line.itemId === item.id)
                    ?.quantity ?? 0;

                return (
                  <div
                    key={item.id}
                    className={cn(
                      "flex items-center justify-between gap-3 rounded-xl border p-3 transition-colors",
                      quantity > 0
                        ? "border-accent/35 bg-canvas"
                        : "border-white/[0.08] bg-canvas/60"
                    )}
                  >
                    <div className="min-w-0 space-y-0.5">
                      <p className="truncate text-sm font-medium text-text-primary">
                        {item.name[locale]}
                      </p>
                      <p className="truncate text-xs text-text-muted">
                        {item.modifier[locale]}
                      </p>
                      <p className="font-mono text-xs text-accent">
                        {formatCurrencyAed(item.priceAed, locale)}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(item.id, -1)}
                        disabled={quantity === 0}
                        aria-label={`-${item.name[locale]}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/[0.08] bg-surface text-text-muted transition-colors hover:text-text-primary disabled:opacity-35"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="w-5 text-center font-mono text-xs text-text-primary">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(item.id, 1)}
                        aria-label={`+${item.name[locale]}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/[0.08] bg-surface text-text-primary transition-colors hover:border-accent/50 hover:text-accent"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Customer Name */}
          <div className="space-y-1.5">
            <label
              htmlFor="meno-customer-name"
              className="block font-mono text-xs text-text-muted"
            >
              {copy.customerNameLabel}
            </label>
            <input
              id="meno-customer-name"
              type="text"
              value={orderState.customerName}
              onChange={(event) =>
                setOrderState((prev) => ({
                  ...prev,
                  customerName: event.target.value,
                }))
              }
              placeholder={copy.customerNamePlaceholder}
              className="w-full rounded-lg border border-white/[0.08] bg-canvas px-3 py-2 text-start text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
            />
          </div>

          {/* Branching Delivery vs. Pickup Controls */}
          {orderState.mode === "delivery" ? (
            <div className="space-y-4 border-t border-white/[0.08] pt-4">
              <div className="space-y-2">
                <span className="block font-mono text-xs text-text-muted">
                  {copy.deliveryZoneLabel}
                </span>
                <div className="grid gap-2 sm:grid-cols-3">
                  {DEMO_ORDER_CATALOG.zones.map((zone) => {
                    const selected = orderState.zoneId === zone.id;
                    return (
                      <button
                        key={zone.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() =>
                          setOrderState((prev) => ({ ...prev, zoneId: zone.id }))
                        }
                        className={cn(
                          "space-y-1 rounded-xl border p-3 text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                          selected
                            ? "border-accent/50 bg-accent/10"
                            : "border-white/[0.08] bg-canvas hover:border-white/20"
                        )}
                      >
                        <p className="text-xs font-medium text-text-primary">
                          {zone.name[locale]}
                        </p>
                        <p className="font-mono text-[11px] text-accent">
                          +{formatCurrencyAed(zone.feeAed, locale)}
                        </p>
                        <p className="font-mono text-[11px] text-text-muted">
                          {copy.minOrderPrefix}:{" "}
                          {formatCurrencyAed(zone.minOrderAed, locale)} ·{" "}
                          {zone.eta[locale]}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="meno-delivery-address"
                  className="block font-mono text-xs text-text-muted"
                >
                  {copy.deliveryAddressLabel}
                </label>
                <input
                  id="meno-delivery-address"
                  type="text"
                  value={orderState.address}
                  onChange={(event) =>
                    setOrderState((prev) => ({
                      ...prev,
                      address: event.target.value,
                    }))
                  }
                  placeholder={copy.deliveryAddressPlaceholder}
                  className="w-full rounded-lg border border-white/[0.08] bg-canvas px-3 py-2 text-start text-sm text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none"
                />
              </div>

              {calculation.selectedZone ? (
                <div className="space-y-2 rounded-xl border border-white/[0.08] bg-canvas p-3.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-text-muted">
                      {copy.minOrderProgressLabel}
                    </span>
                    <span
                      className={cn(
                        "font-mono",
                        calculation.shortfallAed === 0 && calculation.itemCount > 0
                          ? "text-availability"
                          : "text-accent"
                      )}
                    >
                      {calculation.shortfallAed === 0 &&
                      calculation.itemCount > 0
                        ? copy.minOrderMetLabel
                        : `${copy.minOrderShortfallPrefix} ${formatCurrencyAed(calculation.shortfallAed, locale)}`}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all duration-300",
                        calculation.shortfallAed === 0 && calculation.itemCount > 0
                          ? "bg-availability"
                          : "bg-accent"
                      )}
                      style={{ width: `${minOrderRatio}%` }}
                    />
                  </div>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="space-y-4 border-t border-white/[0.08] pt-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-availability/30 bg-availability/10 px-3 py-1 font-mono text-xs text-availability">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.pickupFreeBadge}</span>
              </div>

              <div className="space-y-2">
                <span className="block font-mono text-xs text-text-muted">
                  {copy.pickupBranchLabel}
                </span>
                <div className="grid gap-2 sm:grid-cols-3">
                  {DEMO_ORDER_CATALOG.branches.map((branch) => {
                    const selected = orderState.branchId === branch.id;
                    return (
                      <button
                        key={branch.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() =>
                          setOrderState((prev) => ({
                            ...prev,
                            branchId: branch.id,
                          }))
                        }
                        className={cn(
                          "space-y-1 rounded-xl border p-3 text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                          selected
                            ? "border-accent/50 bg-accent/10"
                            : "border-white/[0.08] bg-canvas hover:border-white/20"
                        )}
                      >
                        <p className="text-xs font-medium text-text-primary">
                          {branch.name[locale]}
                        </p>
                        <p className="text-[11px] text-text-muted">
                          {branch.area[locale]}
                        </p>
                        <p className="font-mono text-[11px] text-accent">
                          {branch.prepTime[locale]}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <span className="block font-mono text-xs text-text-muted">
                  {copy.pickupTimeLabel}
                </span>
                <div className="flex flex-wrap gap-2">
                  {DEMO_ORDER_CATALOG.pickupTimes.map((slot) => {
                    const selected = orderState.pickupTime === slot.id;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() =>
                          setOrderState((prev) => ({
                            ...prev,
                            pickupTime: slot.id,
                          }))
                        }
                        className={cn(
                          "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                          selected
                            ? "border-accent/50 bg-accent/15 text-accent"
                            : "border-white/[0.08] bg-canvas text-text-muted hover:text-text-primary"
                        )}
                      >
                        {slot.label[locale]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Live State Inspector & WhatsApp Payload Column */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="space-y-4 rounded-2xl border border-white/[0.08] bg-surface p-5 text-start sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-mono text-xs uppercase tracking-wider text-text-muted">
                {copy.stateInspectorTitle}
              </h3>
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px]",
                  calculation.isValid
                    ? "border-availability/30 bg-availability/10 text-availability"
                    : "border-amber-500/30 bg-amber-500/10 text-amber-300"
                )}
              >
                {calculation.isValid ? (
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <AlertCircle className="h-3 w-3" aria-hidden="true" />
                )}
                <span>
                  {calculation.isValid
                    ? copy.validationReadyLabel
                    : copy.validationBlockedLabel}
                </span>
              </span>
            </div>

            {calculation.errors.length > 0 ? (
              <ul className="space-y-1.5 rounded-xl border border-amber-500/25 bg-amber-500/5 p-3 text-xs text-amber-200">
                {calculation.errors.map((code) => (
                  <li key={code} className="flex items-start gap-2">
                    <AlertCircle
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400"
                      aria-hidden="true"
                    />
                    <span>{copy.errors[code]}</span>
                  </li>
                ))}
              </ul>
            ) : null}

            <dl className="space-y-2.5 border-t border-white/[0.08] pt-4 text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-text-muted">{copy.subtotalLabel}</dt>
                <dd className="font-mono text-text-primary">
                  {formatCurrencyAed(calculation.subtotalAed, locale)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-text-muted">{copy.deliveryFeeLabel}</dt>
                <dd className="font-mono text-text-primary">
                  {calculation.mode === "pickup"
                    ? copy.freeLabel
                    : formatCurrencyAed(calculation.deliveryFeeAed, locale)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-white/[0.08] pt-2.5 text-base font-semibold">
                <dt className="text-text-primary">{copy.totalLabel}</dt>
                <dd className="font-mono text-accent">
                  {formatCurrencyAed(calculation.totalAed, locale)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-1 flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-surface text-start">
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] px-5 py-3.5">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-text-primary">
                <MessageSquareText
                  className="h-4 w-4 text-availability"
                  aria-hidden="true"
                />
                <span>{copy.whatsappPayloadTitle}</span>
              </span>

              <button
                type="button"
                onClick={handleCopyPayload}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-canvas px-2.5 py-1 font-mono text-[11px] text-text-muted transition-colors hover:border-accent/50 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {copied ? (
                  <Check
                    className="h-3 w-3 text-availability"
                    aria-hidden="true"
                  />
                ) : (
                  <Copy className="h-3 w-3" aria-hidden="true" />
                )}
                <span>
                  {copied ? copy.copiedPayloadLabel : copy.copyPayloadLabel}
                </span>
              </button>
            </div>

            <pre className="flex-1 overflow-x-auto bg-canvas/70 p-5 text-start font-mono text-xs leading-relaxed text-text-primary whitespace-pre-wrap">
              {whatsappPayload}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
