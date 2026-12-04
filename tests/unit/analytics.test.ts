import { afterEach, describe, expect, it, vi } from "vitest";
import { trackEvent } from "@/lib/analytics";

describe("trackEvent", () => {
  const originalWindow = globalThis.window;

  afterEach(() => {
    if (originalWindow === undefined) {
      Reflect.deleteProperty(globalThis, "window");
    } else {
      Object.defineProperty(globalThis, "window", {
        value: originalWindow,
        writable: true,
        configurable: true,
      });
    }
    vi.restoreAllMocks();
  });

  it("does not throw when window is undefined (SSR)", () => {
    Reflect.deleteProperty(globalThis, "window");
    expect(() =>
      trackEvent("cv_download", { location: "hero" })
    ).not.toThrow();
  });

  it("does not throw when window.gtag is missing or not a function", () => {
    Object.defineProperty(globalThis, "window", {
      value: {},
      writable: true,
      configurable: true,
    });
    expect(() =>
      trackEvent("contact_click", { method: "email" })
    ).not.toThrow();

    Object.defineProperty(globalThis, "window", {
      value: { gtag: "not-a-function" },
      writable: true,
      configurable: true,
    });
    expect(() =>
      trackEvent("contact_click", { method: "github" })
    ).not.toThrow();
  });

  it("calls window.gtag('event', eventName, params) when available", () => {
    const gtagMock = vi.fn();
    Object.defineProperty(globalThis, "window", {
      value: { gtag: gtagMock },
      writable: true,
      configurable: true,
    });

    trackEvent("project_click", { project_name: "meno" });
    expect(gtagMock).toHaveBeenCalledTimes(1);
    expect(gtagMock).toHaveBeenCalledWith("event", "project_click", {
      project_name: "meno",
    });

    trackEvent("language_switch", { to_lang: "ar" });
    expect(gtagMock).toHaveBeenCalledTimes(2);
    expect(gtagMock).toHaveBeenLastCalledWith("event", "language_switch", {
      to_lang: "ar",
    });

    trackEvent("page_ping");
    expect(gtagMock).toHaveBeenCalledTimes(3);
    expect(gtagMock).toHaveBeenLastCalledWith("event", "page_ping", undefined);
  });
});
