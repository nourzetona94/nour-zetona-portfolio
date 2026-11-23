import { expect, test } from "@playwright/test";

test.describe("Nour Zetona Portfolio E2E Smoke Tests", () => {
  test("redirects root / to /en with ltr direction and renders all editorial bands", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("pageerror", (error) => consoleErrors.push(error.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });

    await page.goto("/", { waitUntil: "networkidle" });

    await expect(page).toHaveURL(/\/en$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Building fast, bilingual web products."
    );
    await expect(page.getByText("SENIOR FRONTEND ENGINEER")).toBeVisible();
    await expect(
      page.getByText("Sharjah, UAE · 6+ Years Experience")
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Open command palette" })
    ).toHaveCount(0);

    const workSection = page.locator("#work");
    await expect(workSection).toContainText("Meno");
    await expect(workSection).toContainText("QRHUB");
    await expect(workSection).toContainText("Head2toes.ae");
    await expect(workSection).toContainText("Majarra");

    const experienceSection = page.locator("#experience");
    await expect(experienceSection).toContainText("Effective");
    await expect(experienceSection).toContainText("Damascus University");

    await experienceSection
      .getByRole("button", { name: /Damascus University/i })
      .click();
    await expect(experienceSection).toContainText("Damascus, Syria");

    const contactSection = page.locator("#contact");
    await expect(contactSection).toContainText("Let's work together");
    await expect(contactSection).toContainText(
      "UAE On-site / Hybrid & Global Remote"
    );
    await expect(
      page.getByText("NEXT.JS · TYPESCRIPT · GSAP").first()
    ).toBeVisible();

    expect(consoleErrors).toEqual([]);
  });

  test("switches to Arabic /ar with <html lang='ar' dir='rtl'>", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("pageerror", (error) => consoleErrors.push(error.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });

    await page.goto("/en", { waitUntil: "networkidle" });

    await page
      .getByRole("link", { name: "Switch language to Arabic" })
      .click();

    await expect(page).toHaveURL(/\/ar$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "بناء منتجات ويب سريعة وثنائية اللغة."
    );

    expect(consoleErrors).toEqual([]);
  });

  test("clicks Meno row in Selected Work to open Project Drawer and toggles Delivery vs. Pickup simulator", async ({
    page,
  }) => {
    await page.goto("/en", { waitUntil: "networkidle" });

    await page
      .locator("#work")
      .getByRole("button", { name: /Meno/i })
      .click();

    const projectDialog = page.getByRole("dialog", {
      name: "Meno — Multi-Tenant Menu Renderer & Main Site",
    });
    await expect(projectDialog).toBeVisible();
    await expect(
      projectDialog.getByRole("heading", { name: "Under the Hood" })
    ).toBeVisible();

    await expect(
      projectDialog.getByText("Validation checks active")
    ).toBeVisible();
    await expect(
      projectDialog
        .locator("pre")
        .filter({ hasText: "*Meno · New Order (DELIVERY)*" })
    ).toBeVisible();

    await projectDialog
      .getByRole("button", { name: "Pickup", exact: true })
      .click();

    await expect(projectDialog.getByText("Free (Pickup)")).toBeVisible();
    await expect(
      projectDialog.getByText("Valid · Ready for WhatsApp handoff")
    ).toBeVisible();
    await expect(
      projectDialog
        .locator("pre")
        .filter({ hasText: "*Meno · New Order (PICKUP)*" })
    ).toBeVisible();

    await projectDialog
      .getByRole("button", { name: "Close project drawer" })
      .click();
    await expect(projectDialog).toBeHidden();
  });

  test("opens Connect Drawer from Hero CTA and Dark Finale and switches tabs", async ({
    page,
  }) => {
    await page.goto("/en", { waitUntil: "networkidle" });

    await page
      .locator("section")
      .first()
      .getByRole("button", { name: "Get in Touch" })
      .click();

    const connectDialog = page.getByRole("dialog", {
      name: "Connect & Guestbook",
    });
    await expect(connectDialog).toBeVisible();
    await expect(
      connectDialog.getByRole("tab", { name: "Direct Message" })
    ).toHaveAttribute("aria-selected", "true");
    await connectDialog
      .getByRole("button", { name: "Close contact and guestbook drawer" })
      .click();
    await expect(connectDialog).toBeHidden();

    await page
      .locator("#contact")
      .getByRole("button", { name: "Sign Guestbook" })
      .click();

    await expect(connectDialog).toBeVisible();
    await expect(
      connectDialog.getByRole("tab", { name: "Guestbook" })
    ).toHaveAttribute("aria-selected", "true");

    await connectDialog.getByRole("tab", { name: "Direct Message" }).click();
    await expect(
      connectDialog.getByRole("heading", { name: "Send a Direct Message" })
    ).toBeVisible();

    await connectDialog
      .getByRole("button", { name: "Close contact and guestbook drawer" })
      .click();
    await expect(connectDialog).toBeHidden();
  });
});
