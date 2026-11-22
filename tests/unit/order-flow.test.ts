import { describe, expect, it } from "vitest";
import {
  DEMO_ORDER_CATALOG,
  calculateOrderFlow,
  createInitialOrderState,
  formatCurrencyAed,
  formatWhatsAppOrderPayload,
  switchOrderMode,
  updateCartItemQuantity,
} from "@/lib/order-flow";

describe("order-flow engine", () => {
  it("calculates delivery fees, minimum order shortfall, and validation state", () => {
    const initial = createInitialOrderState("en");
    const result = calculateOrderFlow(initial);

    // 1x Iced Spanish Latte (26 AED) in Al Majaz (min 45 AED, fee 8 AED)
    expect(result.mode).toBe("delivery");
    expect(result.itemCount).toBe(1);
    expect(result.subtotalAed).toBe(26);
    expect(result.deliveryFeeAed).toBe(8);
    expect(result.minOrderAed).toBe(45);
    expect(result.shortfallAed).toBe(19);
    expect(result.totalAed).toBe(34);
    expect(result.errors).toContain("BELOW_MINIMUM_ORDER");
    expect(result.isValid).toBe(false);

    // Adding a second latte (total 52 AED) clears minimum order shortfall
    const updated = {
      ...initial,
      cart: updateCartItemQuantity(initial.cart, "specialty-latte", 1),
    };
    const validResult = calculateOrderFlow(updated);
    expect(validResult.subtotalAed).toBe(52);
    expect(validResult.shortfallAed).toBe(0);
    expect(validResult.totalAed).toBe(60);
    expect(validResult.errors).toEqual([]);
    expect(validResult.isValid).toBe(true);
  });

  it("enforces delivery-only required fields (zone and address)", () => {
    const state = {
      ...createInitialOrderState("en"),
      customerName: "   ",
      zoneId: null,
      address: "",
      cart: [],
    };
    const result = calculateOrderFlow(state);

    expect(result.isValid).toBe(false);
    expect(result.errors).toEqual([
      "EMPTY_CART",
      "MISSING_CUSTOMER_NAME",
      "MISSING_DELIVERY_ZONE",
      "MISSING_ADDRESS",
    ]);
  });

  it("resets delivery fees and minimum-order rules when switching to pickup", () => {
    const deliveryState = {
      ...createInitialOrderState("en"),
      address: "", // missing delivery address should not block pickup
    };

    const pickupState = switchOrderMode(deliveryState, "pickup");
    const result = calculateOrderFlow(pickupState);

    expect(pickupState.mode).toBe("pickup");
    expect(result.deliveryFeeAed).toBe(0);
    expect(result.minOrderAed).toBe(0);
    expect(result.shortfallAed).toBe(0);
    expect(result.totalAed).toBe(26);
    expect(result.selectedZone).toBeNull();
    expect(result.selectedBranch?.id).toBe("sharjah-corniche");
    expect(result.errors).toEqual([]);
    expect(result.isValid).toBe(true);
  });

  it("validates pickup branch and pickup time window in pickup mode", () => {
    const pickupState = {
      ...switchOrderMode(createInitialOrderState("en"), "pickup"),
      branchId: "non-existent-branch",
      pickupTime: "",
    };
    const result = calculateOrderFlow(pickupState);

    expect(result.isValid).toBe(false);
    expect(result.errors).toContain("MISSING_PICKUP_BRANCH");
    expect(result.errors).toContain("MISSING_PICKUP_TIME");
  });

  it("updates cart line quantities cleanly and removes items at zero", () => {
    const added = updateCartItemQuantity([], "truffle-burger", 1);
    expect(added).toEqual([{ itemId: "truffle-burger", quantity: 1 }]);

    const incremented = updateCartItemQuantity(added, "truffle-burger", 2);
    expect(incremented).toEqual([{ itemId: "truffle-burger", quantity: 3 }]);

    const removed = updateCartItemQuantity(incremented, "truffle-burger", -3);
    expect(removed).toEqual([]);
  });

  it("formats AED currency deterministically in English and Arabic", () => {
    expect(formatCurrencyAed(45, "en")).toBe("AED 45.00");
    expect(formatCurrencyAed(45.5, "ar")).toBe("45.50 د.إ");
  });

  it("formats structured bilingual WhatsApp order payloads for delivery and pickup", () => {
    const deliveryState = {
      ...createInitialOrderState("en"),
      cart: [{ itemId: "truffle-burger", quantity: 1 }],
    };
    const deliveryCalc = calculateOrderFlow(deliveryState);
    const enPayload = formatWhatsAppOrderPayload(
      deliveryState,
      deliveryCalc,
      "en",
      DEMO_ORDER_CATALOG
    );

    expect(enPayload).toContain("*Meno · New Order (DELIVERY)*");
    expect(enPayload).toContain("Zone: Al Majaz / Corniche");
    expect(enPayload).toContain("Delivery Fee: AED 8.00");
    expect(enPayload).toContain("*Total: AED 56.00*");

    const arPickupState = switchOrderMode(createInitialOrderState("ar"), "pickup");
    const arPickupCalc = calculateOrderFlow(arPickupState);
    const arPayload = formatWhatsAppOrderPayload(
      arPickupState,
      arPickupCalc,
      "ar",
      DEMO_ORDER_CATALOG
    );

    expect(arPayload).toContain("*Meno · طلب جديد (استلام من الفرع)*");
    expect(arPayload).toContain("الفرع: فرع كورنيش الشارقة");
    expect(arPayload).toContain("رسوم التوصيل: 0.00 د.إ (استلام مجاني)");
    expect(arPayload).toContain("*الإجمالي: 26.00 د.إ*");
  });
});
