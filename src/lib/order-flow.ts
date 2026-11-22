import type { Locale } from "@/lib/i18n";

export type OrderMode = "delivery" | "pickup";

export type LocalizedLabel = Record<Locale, string>;

export interface MenuItem {
  id: string;
  name: LocalizedLabel;
  modifier: LocalizedLabel;
  priceAed: number;
}

export interface CartLine {
  itemId: string;
  quantity: number;
}

export interface DeliveryZone {
  id: string;
  name: LocalizedLabel;
  feeAed: number;
  minOrderAed: number;
  eta: LocalizedLabel;
}

export interface PickupBranch {
  id: string;
  name: LocalizedLabel;
  area: LocalizedLabel;
  prepTime: LocalizedLabel;
}

export interface PickupTimeSlot {
  id: string;
  label: LocalizedLabel;
}

export interface OrderCatalog {
  items: readonly MenuItem[];
  zones: readonly DeliveryZone[];
  branches: readonly PickupBranch[];
  pickupTimes: readonly PickupTimeSlot[];
}

export interface OrderFlowInput {
  mode: OrderMode;
  cart: CartLine[];
  customerName: string;
  zoneId: string | null;
  address: string;
  branchId: string | null;
  pickupTime: string;
}

export type ValidationErrorCode =
  | "EMPTY_CART"
  | "MISSING_CUSTOMER_NAME"
  | "MISSING_DELIVERY_ZONE"
  | "MISSING_ADDRESS"
  | "BELOW_MINIMUM_ORDER"
  | "MISSING_PICKUP_BRANCH"
  | "MISSING_PICKUP_TIME";

export interface OrderCalculation {
  mode: OrderMode;
  itemCount: number;
  subtotalAed: number;
  deliveryFeeAed: number;
  minOrderAed: number;
  shortfallAed: number;
  totalAed: number;
  selectedZone: DeliveryZone | null;
  selectedBranch: PickupBranch | null;
  errors: ValidationErrorCode[];
  isValid: boolean;
}

export const DEMO_ORDER_CATALOG: OrderCatalog = {
  items: [
    {
      id: "specialty-latte",
      name: {
        en: "Iced Spanish Latte",
        ar: "لاتيه إسباني مثلج",
      },
      modifier: {
        en: "Oat Milk · Less Ice",
        ar: "حليب الشوفان · ثلج أقل",
      },
      priceAed: 26,
    },
    {
      id: "truffle-burger",
      name: {
        en: "Wagyu Smash Burger",
        ar: "برجر واغيو سماش",
      },
      modifier: {
        en: "Brioche · Aged Cheddar",
        ar: "بريوش · شيدر معتق",
      },
      priceAed: 48,
    },
    {
      id: "zaatar-manousheh",
      name: {
        en: "Artisan Zaatar Flatbread",
        ar: "مناقيش زعتر حرفية",
      },
      modifier: {
        en: "Wood-Fired · Fresh Mint",
        ar: "مخبوز على الحطب · نعناع",
      },
      priceAed: 22,
    },
    {
      id: "pistachio-tiramisu",
      name: {
        en: "Pistachio Tiramisu",
        ar: "تيراميسو بالفستق",
      },
      modifier: {
        en: "Roasted Pistachio Cream",
        ar: "كريمة الفستق المحمص",
      },
      priceAed: 34,
    },
  ],
  zones: [
    {
      id: "al-majaz",
      name: {
        en: "Al Majaz / Corniche",
        ar: "المجاز / الكورنيش",
      },
      feeAed: 8,
      minOrderAed: 45,
      eta: {
        en: "25–35 min",
        ar: "25–35 دقيقة",
      },
    },
    {
      id: "al-jada",
      name: {
        en: "Aljada / Muwaileh",
        ar: "الجادة / مويلح",
      },
      feeAed: 12,
      minOrderAed: 60,
      eta: {
        en: "30–40 min",
        ar: "30–40 دقيقة",
      },
    },
    {
      id: "dubai-marina",
      name: {
        en: "Dubai Downtown / Marina",
        ar: "وسط مدينة دبي / المارينا",
      },
      feeAed: 18,
      minOrderAed: 90,
      eta: {
        en: "45–60 min",
        ar: "45–60 دقيقة",
      },
    },
  ],
  branches: [
    {
      id: "sharjah-corniche",
      name: {
        en: "Sharjah Corniche Branch",
        ar: "فرع كورنيش الشارقة",
      },
      area: {
        en: "Al Majaz Waterfront",
        ar: "واجهة المجاز المائية",
      },
      prepTime: {
        en: "15 min",
        ar: "15 دقيقة",
      },
    },
    {
      id: "aljada-hub",
      name: {
        en: "Aljada East Boulevard",
        ar: "جادة شرق — مويلح",
      },
      area: {
        en: "Muwaileh Commercial",
        ar: "مويلح التجارية",
      },
      prepTime: {
        en: "15–20 min",
        ar: "15–20 دقيقة",
      },
    },
    {
      id: "dubai-difc",
      name: {
        en: "Dubai Gate Avenue",
        ar: "دبي جيت أفينيو",
      },
      area: {
        en: "DIFC Zone D",
        ar: "مركز دبي المالي — المنطقة D",
      },
      prepTime: {
        en: "20 min",
        ar: "20 دقيقة",
      },
    },
  ],
  pickupTimes: [
    {
      id: "asap",
      label: {
        en: "ASAP (15 min)",
        ar: "أسرع وقت (15 دقيقة)",
      },
    },
    {
      id: "30m",
      label: {
        en: "In 30 minutes",
        ar: "خلال 30 دقيقة",
      },
    },
    {
      id: "45m",
      label: {
        en: "In 45 minutes",
        ar: "خلال 45 دقيقة",
      },
    },
  ],
};

export function createInitialOrderState(locale: Locale): OrderFlowInput {
  return {
    mode: "delivery",
    cart: [{ itemId: "specialty-latte", quantity: 1 }],
    customerName: locale === "ar" ? "طارق المنصوري" : "Tariq Al Mansoori",
    zoneId: "al-majaz",
    address:
      locale === "ar"
        ? "شارع الكورنيش، برج المجاز، شقة 402"
        : "Corniche Street, Al Majaz Tower, Apt 402",
    branchId: "sharjah-corniche",
    pickupTime: "asap",
  };
}

export function roundCurrency(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function formatCurrencyAed(amount: number, locale: Locale): string {
  const formatted = roundCurrency(amount).toFixed(2);
  return locale === "ar" ? `${formatted} د.إ` : `AED ${formatted}`;
}

export function updateCartItemQuantity(
  cart: readonly CartLine[],
  itemId: string,
  delta: number
): CartLine[] {
  const existing = cart.find((line) => line.itemId === itemId);

  if (!existing) {
    if (delta <= 0) {
      return [...cart];
    }
    return [...cart, { itemId, quantity: delta }];
  }

  const nextQuantity = existing.quantity + delta;
  if (nextQuantity <= 0) {
    return cart.filter((line) => line.itemId !== itemId);
  }

  return cart.map((line) =>
    line.itemId === itemId ? { ...line, quantity: nextQuantity } : line
  );
}

export function switchOrderMode(
  input: OrderFlowInput,
  nextMode: OrderMode,
  catalog: OrderCatalog = DEMO_ORDER_CATALOG
): OrderFlowInput {
  if (input.mode === nextMode) {
    return input;
  }

  if (nextMode === "pickup") {
    return {
      ...input,
      mode: "pickup",
      branchId: input.branchId ?? catalog.branches[0]?.id ?? null,
      pickupTime: input.pickupTime || catalog.pickupTimes[0]?.id || "asap",
    };
  }

  return {
    ...input,
    mode: "delivery",
    zoneId: input.zoneId ?? catalog.zones[0]?.id ?? null,
  };
}

export function calculateOrderFlow(
  input: OrderFlowInput,
  catalog: OrderCatalog = DEMO_ORDER_CATALOG
): OrderCalculation {
  const itemMap = new Map<string, MenuItem>(
    catalog.items.map((item) => [item.id, item])
  );

  let itemCount = 0;
  let subtotal = 0;

  for (const line of input.cart) {
    if (line.quantity <= 0) continue;
    const item = itemMap.get(line.itemId);
    if (!item) continue;
    itemCount += line.quantity;
    subtotal += item.priceAed * line.quantity;
  }

  const subtotalAed = roundCurrency(subtotal);
  const errors: ValidationErrorCode[] = [];

  if (itemCount === 0) {
    errors.push("EMPTY_CART");
  }

  if (input.customerName.trim().length === 0) {
    errors.push("MISSING_CUSTOMER_NAME");
  }

  if (input.mode === "delivery") {
    const selectedZone =
      catalog.zones.find((zone) => zone.id === input.zoneId) ?? null;

    if (!selectedZone) {
      errors.push("MISSING_DELIVERY_ZONE");
    }

    if (input.address.trim().length === 0) {
      errors.push("MISSING_ADDRESS");
    }

    const minOrderAed = selectedZone ? selectedZone.minOrderAed : 0;
    const deliveryFeeAed =
      selectedZone && itemCount > 0 ? selectedZone.feeAed : 0;
    const shortfallAed =
      selectedZone && itemCount > 0 && subtotalAed < selectedZone.minOrderAed
        ? roundCurrency(selectedZone.minOrderAed - subtotalAed)
        : 0;

    if (selectedZone && itemCount > 0 && shortfallAed > 0) {
      errors.push("BELOW_MINIMUM_ORDER");
    }

    return {
      mode: "delivery",
      itemCount,
      subtotalAed,
      deliveryFeeAed,
      minOrderAed,
      shortfallAed,
      totalAed: roundCurrency(subtotalAed + deliveryFeeAed),
      selectedZone,
      selectedBranch: null,
      errors,
      isValid: errors.length === 0,
    };
  }

  const selectedBranch =
    catalog.branches.find((branch) => branch.id === input.branchId) ?? null;

  if (!selectedBranch) {
    errors.push("MISSING_PICKUP_BRANCH");
  }

  if (input.pickupTime.trim().length === 0) {
    errors.push("MISSING_PICKUP_TIME");
  }

  return {
    mode: "pickup",
    itemCount,
    subtotalAed,
    deliveryFeeAed: 0,
    minOrderAed: 0,
    shortfallAed: 0,
    totalAed: subtotalAed,
    selectedZone: null,
    selectedBranch,
    errors,
    isValid: errors.length === 0,
  };
}

export function formatWhatsAppOrderPayload(
  input: OrderFlowInput,
  calculation: OrderCalculation,
  locale: Locale,
  catalog: OrderCatalog = DEMO_ORDER_CATALOG
): string {
  const itemMap = new Map<string, MenuItem>(
    catalog.items.map((item) => [item.id, item])
  );

  const lines: string[] = [];

  if (locale === "ar") {
    const modeLabel =
      calculation.mode === "delivery" ? "توصيل للمنزل" : "استلام من الفرع";
    lines.push(`*Meno · طلب جديد (${modeLabel})*`);
    lines.push(`العميل: ${input.customerName.trim() || "—"}`);

    if (calculation.mode === "delivery") {
      lines.push(
        `المنطقة: ${calculation.selectedZone ? calculation.selectedZone.name.ar : "غير محددة"}`
      );
      lines.push(`العنوان: ${input.address.trim() || "غير محدد"}`);
    } else {
      const slot = catalog.pickupTimes.find((t) => t.id === input.pickupTime);
      lines.push(
        `الفرع: ${calculation.selectedBranch ? calculation.selectedBranch.name.ar : "غير محدد"}`
      );
      lines.push(`وقت الاستلام: ${slot ? slot.label.ar : input.pickupTime || "—"}`);
    }

    lines.push("");
    lines.push("*المنتجات:*");

    if (calculation.itemCount === 0) {
      lines.push("• السلة فارغة");
    } else {
      for (const cartLine of input.cart) {
        if (cartLine.quantity <= 0) continue;
        const item = itemMap.get(cartLine.itemId);
        if (!item) continue;
        const lineTotal = formatCurrencyAed(
          item.priceAed * cartLine.quantity,
          "ar"
        );
        lines.push(
          `• ${cartLine.quantity}× ${item.name.ar} (${item.modifier.ar}) — ${lineTotal}`
        );
      }
    }

    lines.push("");
    lines.push(`المجموع الفرعي: ${formatCurrencyAed(calculation.subtotalAed, "ar")}`);
    lines.push(
      calculation.mode === "delivery"
        ? `رسوم التوصيل: ${formatCurrencyAed(calculation.deliveryFeeAed, "ar")}`
        : `رسوم التوصيل: ${formatCurrencyAed(0, "ar")} (استلام مجاني)`
    );
    lines.push(`*الإجمالي: ${formatCurrencyAed(calculation.totalAed, "ar")}*`);

    return lines.join("\n");
  }

  const modeLabel = calculation.mode === "delivery" ? "DELIVERY" : "PICKUP";
  lines.push(`*Meno · New Order (${modeLabel})*`);
  lines.push(`Customer: ${input.customerName.trim() || "—"}`);

  if (calculation.mode === "delivery") {
    lines.push(
      `Zone: ${calculation.selectedZone ? calculation.selectedZone.name.en : "Not selected"}`
    );
    lines.push(`Address: ${input.address.trim() || "Not provided"}`);
  } else {
    const slot = catalog.pickupTimes.find((t) => t.id === input.pickupTime);
    lines.push(
      `Branch: ${calculation.selectedBranch ? calculation.selectedBranch.name.en : "Not selected"}`
    );
    lines.push(`Pickup Time: ${slot ? slot.label.en : input.pickupTime || "—"}`);
  }

  lines.push("");
  lines.push("*Items:*");

  if (calculation.itemCount === 0) {
    lines.push("• Cart is empty");
  } else {
    for (const cartLine of input.cart) {
      if (cartLine.quantity <= 0) continue;
      const item = itemMap.get(cartLine.itemId);
      if (!item) continue;
      const lineTotal = formatCurrencyAed(
        item.priceAed * cartLine.quantity,
        "en"
      );
      lines.push(
        `• ${cartLine.quantity}× ${item.name.en} (${item.modifier.en}) — ${lineTotal}`
      );
    }
  }

  lines.push("");
  lines.push(`Subtotal: ${formatCurrencyAed(calculation.subtotalAed, "en")}`);
  lines.push(
    calculation.mode === "delivery"
      ? `Delivery Fee: ${formatCurrencyAed(calculation.deliveryFeeAed, "en")}`
      : `Delivery Fee: ${formatCurrencyAed(0, "en")} (Pickup)`
  );
  lines.push(`*Total: ${formatCurrencyAed(calculation.totalAed, "en")}*`);

  return lines.join("\n");
}
