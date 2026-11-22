import { describe, expect, it } from "vitest";
import { getDirection, isValidLocale, switchLocalePath } from "@/lib/i18n";

describe("i18n helpers", () => {
  it("validates supported locales strictly", () => {
    expect(isValidLocale("en")).toBe(true);
    expect(isValidLocale("ar")).toBe(true);
    expect(isValidLocale("fr")).toBe(false);
    expect(isValidLocale("")).toBe(false);
  });

  it("returns ltr for English and rtl for Arabic", () => {
    expect(getDirection("en")).toBe("ltr");
    expect(getDirection("ar")).toBe("rtl");
  });

  it("switches locale segments cleanly across root and nested routes", () => {
    expect(switchLocalePath("/", "ar")).toBe("/ar");
    expect(switchLocalePath("", "en")).toBe("/en");
    expect(switchLocalePath("/en", "ar")).toBe("/ar");
    expect(switchLocalePath("/ar", "en")).toBe("/en");
    expect(switchLocalePath("/en/projects/meno-renderer", "ar")).toBe(
      "/ar/projects/meno-renderer"
    );
    expect(switchLocalePath("/ar/projects/qrhub-platform", "en")).toBe(
      "/en/projects/qrhub-platform"
    );
    expect(switchLocalePath("/projects/meno-renderer", "ar")).toBe(
      "/ar/projects/meno-renderer"
    );
  });
});
