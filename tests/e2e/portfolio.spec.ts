import { expect, test } from "@playwright/test";

test.describe("Nour Zetona Portfolio E2E Smoke Tests", () => {
  test("redirects root / to /en with ltr direction and renders Hero + all 4 case studies", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page).toHaveURL(/\/en$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Engineering fast, bilingual SaaS & e-commerce interfaces."
    );

    const projectsSection = page.locator("#projects");
    await expect(projectsSection).toContainText("Meno");
    await expect(projectsSection).toContainText("QRHUB");
    await expect(projectsSection).toContainText("Head2toes.ae");
    await expect(projectsSection).toContainText("Majarra");
  });

  test("switches to Arabic /ar with <html lang='ar' dir='rtl'>", async ({
    page,
  }) => {
    await page.goto("/en");

    await page
      .getByRole("link", { name: "Switch language to Arabic" })
      .click();

    await expect(page).toHaveURL(/\/ar$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "أبني تطبيقات SaaS ومتاجر إلكترونية سريعة وثنائية اللغة."
    );
  });

  test("opens Command Palette via Cmd/Ctrl+K and navigates to Meno case study", async ({
    page,
  }) => {
    await page.goto("/en", { waitUntil: "networkidle" });

    await page.keyboard.press("ControlOrMeta+k");

    const dialog = page.getByRole("dialog", { name: "Command palette" });
    await expect(dialog).toBeVisible();

    await dialog.getByPlaceholder("Type a command or search...").fill("Meno");
    await dialog
      .getByText("Meno — Multi-Tenant Menu Renderer & Main Site")
      .click();

    await expect(page).toHaveURL(/\/en\/projects\/meno-renderer$/);
    await expect(
      page.getByRole("heading", { name: "Under the Hood" })
    ).toBeVisible();
  });

  test("toggles Delivery vs. Pickup inside Meno simulator and updates fees and validation", async ({
    page,
  }) => {
    await page.goto("/en/projects/meno-renderer", {
      waitUntil: "networkidle",
    });

    await expect(page.getByText("Validation checks active")).toBeVisible();
    await expect(
      page.locator("pre").filter({ hasText: "*Meno · New Order (DELIVERY)*" })
    ).toBeVisible();

    await page.getByRole("button", { name: "Pickup", exact: true }).click();

    await expect(page.getByText("Free (Pickup)")).toBeVisible();
    await expect(
      page.getByText("Valid · Ready for WhatsApp handoff")
    ).toBeVisible();
    await expect(
      page.locator("pre").filter({ hasText: "*Meno · New Order (PICKUP)*" })
    ).toBeVisible();
  });
});
