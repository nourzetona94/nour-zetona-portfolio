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
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Nour Zetona"
    );
    await expect(page.getByText("Located in the UAE")).toBeVisible();
    await expect(page.getByText("Senior Frontend Engineer")).toBeVisible();
    const uaePill = page.locator("#hero .hero-meta-fade").first();
    await expect(uaePill).toHaveCSS("opacity", "1");
    const roleText = page.locator("#hero").getByText("Senior Frontend Engineer");
    await expect(roleText).toHaveCSS("opacity", "1");
    await expect(
      page.getByText("8 Years · Next.js · TypeScript · GSAP")
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Open command palette" })
    ).toHaveCount(0);

    const header = page.locator("header").first();
    await expect(header).toHaveClass(/bg-transparent/);

    const aboutSection = page.locator("#about");
    await aboutSection.scrollIntoViewIfNeeded();
    await expect(header).toHaveClass(/bg-canvas\/85/);
    await expect(aboutSection).toContainText("I own the entire frontend");
    await expect(aboutSection).not.toContainText("8 Years");
    await expect(aboutSection).toContainText(
      "I partner directly with backend engineers and founders"
    );
    await expect(
      aboutSection.getByRole("button", { name: "Explore Selected Work" })
    ).toBeVisible();

    const workSection = page.locator("#work");
    await expect(workSection).toContainText("Featured Work");
    await expect(workSection).toContainText("Meno");
    await expect(workSection).toContainText("QRHUB");
    await expect(workSection).toContainText("IGOP");
    await expect(workSection).toContainText("Fahhad Group");
    await expect(workSection).toContainText("Head2toes.ae");

    const experienceSection = page.locator("#experience");
    await expect(experienceSection).toContainText(
      "8 Years of Production Web Engineering"
    );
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
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "نور زيتونة"
    );
    await expect(page.getByText("مقيم في الإمارات")).toBeVisible();
    await expect(
      page.getByText("8 سنوات · Next.js · TypeScript · GSAP")
    ).toBeVisible();
    const arWorkSection = page.locator("#work").filter({
      hasText: "أعمال مختارة",
    });
    await expect(arWorkSection).toContainText("Meno");
    await expect(arWorkSection).toContainText("طُوّر في Effective");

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
      name: "Meno",
    });
    await expect(projectDialog).toBeVisible();
    await expect(
      projectDialog.getByText("Frontend Developer · Built at Effective")
    ).toBeVisible();
    await expect(
      projectDialog.getByRole("link", { name: /Visit Live Site/i })
    ).toHaveAttribute("href", "https://getmeno.io");
    await expect(projectDialog.getByText("Under the Hood")).toHaveCount(0);
    await expect(
      projectDialog.getByText(
        "Conceptual UI Demo — Delivery vs. Pickup State Logic (built independently for this portfolio)"
      )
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

  test("renders Featured Work Lusion gallery grid, shows VIEW cursor pill on hover, and opens drawers", async ({
    page,
  }) => {
    await page.goto("/en", { waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute(
      "data-preloader-state",
      "lifted"
    );

    const workSection = page.locator("#work");
    await expect(
      workSection.getByRole("heading", { name: "Featured Work" })
    ).toBeVisible();

    const menoButton = workSection.getByRole("button", { name: /Meno/i });
    const qrhubButton = workSection.getByRole("button", { name: /QRHUB/i });
    const igopButton = workSection.getByRole("button", { name: /IGOP/i });
    const fahhadButton = workSection.getByRole("button", {
      name: /Fahhad Group/i,
    });
    const head2toesButton = workSection.getByRole("button", {
      name: /Head2toes\.ae/i,
    });

    for (const cardButton of [
      menoButton,
      qrhubButton,
      igopButton,
      fahhadButton,
      head2toesButton,
    ]) {
      await cardButton.scrollIntoViewIfNeeded();
      await expect(cardButton).toBeVisible();
    }

    const menoBox = await menoButton.boundingBox();
    const qrhubBox = await qrhubButton.boundingBox();
    expect(menoBox).not.toBeNull();
    expect(qrhubBox).not.toBeNull();
    expect(menoBox!.width).toBeGreaterThan(qrhubBox!.width * 1.5);

    await menoButton.scrollIntoViewIfNeeded();
    await menoButton.locator("img").hover();
    const cursorPill = page.getByTestId("work-cursor-pill");
    await expect(cursorPill).toContainText("VIEW");
    await expect
      .poll(async () =>
        Number(
          await cursorPill.evaluate((el) => getComputedStyle(el).opacity)
        )
      )
      .toBeGreaterThan(0.5);

    await qrhubButton.scrollIntoViewIfNeeded();
    await qrhubButton.click();
    const qrhubDialog = page.getByRole("dialog", { name: "QRHUB" });
    await expect(qrhubDialog).toBeVisible();
    await qrhubDialog
      .getByRole("button", { name: "Close project drawer" })
      .click();
    await expect(qrhubDialog).toBeHidden();
  });

  test("opens Connect Drawer from Dark Finale and switches tabs", async ({
    page,
  }) => {
    await page.goto("/en", { waitUntil: "networkidle" });

    await page
      .locator("#contact")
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
