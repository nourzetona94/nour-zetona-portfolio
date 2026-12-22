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
    const heroCvLink = page
      .locator("#hero")
      .getByRole("link", { name: "CV" });
    await expect(heroCvLink).toBeVisible();
    await expect(heroCvLink).toHaveAttribute(
      "href",
      "/Nour-Zetona-FullStack-CV.pdf"
    );
    await expect(heroCvLink).toHaveAttribute("target", "_blank");
    await expect(heroCvLink).toHaveAttribute("rel", "noopener noreferrer");

    const cvResponse = await page.request.get("/Nour-Zetona-FullStack-CV.pdf");
    expect(cvResponse.status()).toBe(200);
    expect(cvResponse.headers()["content-type"]).toContain("application/pdf");
    const cvBody = await cvResponse.body();
    expect(cvBody.byteLength).toBeGreaterThan(10_000);

    await expect(
      page.getByRole("button", { name: "Open command palette" })
    ).toHaveCount(0);

    const header = page.locator("header").first();
    await expect(header).toHaveClass(/bg-transparent/);

    const aboutSection = page.locator("#about");
    await aboutSection.scrollIntoViewIfNeeded();
    await expect(header).toHaveClass(/bg-canvas\/85/);
    await expect(aboutSection).toContainText(
      "I own the entire frontend—turning product ideas into fast, bilingual Next.js platforms."
    );
    await expect(aboutSection).not.toContainText("8 Years");
    await expect(aboutSection).toContainText(
      "I partner directly with backend engineers and founders to take products from concept to production"
    );
    await expect(
      aboutSection.getByRole("button", { name: "Explore Selected Work" })
    ).toBeVisible();

    const workSection = page.locator("#work");
    await workSection.evaluate((el) =>
      el.scrollIntoView({ behavior: "instant", block: "start" })
    );
    await expect(header).toHaveClass(/bg-\[#0B0B0D\]\/80/);
    await expect(workSection).toHaveAttribute("data-surface", "dark");
    await expect(workSection).toHaveCSS(
      "background-color",
      "rgb(11, 11, 13)"
    );
    await expect(workSection).toContainText("Featured Work");
    await expect(workSection).toContainText("Meno");
    await expect(workSection).toContainText("QRHUB");
    await expect(workSection).toContainText("IGOP");
    await expect(workSection).toContainText("Fahhad Group");
    await expect(workSection).toContainText("Head2toes.ae");

    const experienceSection = page.locator("#experience");
    await experienceSection.evaluate((el) =>
      el.scrollIntoView({ behavior: "instant", block: "start" })
    );
    await expect(header).toHaveClass(/bg-canvas\/85/);
    await expect(experienceSection).toContainText(
      "8 Years of Production Web Engineering"
    );
    await expect(experienceSection).toContainText("Effective");
    await expect(experienceSection).toContainText("Damascus University");

    // Verify Experience & Skills remove default blue (#2563EB / rgb(37, 99, 235))
    const effectiveLink = experienceSection.getByRole("link", {
      name: /effective\.ae/i,
    });
    await expect(effectiveLink).toBeVisible();
    await expect(effectiveLink).toHaveAttribute("href", "https://effective.ae");
    const linkColor = await effectiveLink.evaluate(
      (el) => getComputedStyle(el).color
    );
    expect(linkColor).not.toBe("rgb(37, 99, 235)");

    await experienceSection
      .getByRole("button", { name: /Damascus University/i })
      .click();
    await expect(experienceSection).toContainText("Damascus, Syria");

    const pillarNumber = experienceSection
      .locator(".skill-pillar-header span")
      .first();
    await expect(pillarNumber).toBeVisible();
    const pillarColor = await pillarNumber.evaluate(
      (el) => getComputedStyle(el).color
    );
    expect(pillarColor).not.toBe("rgb(37, 99, 235)");

    const gradIcon = experienceSection.locator("svg.lucide-graduation-cap");
    await expect(gradIcon).toBeVisible();
    const gradColor = await gradIcon.evaluate(
      (el) => getComputedStyle(el).color
    );
    expect(gradColor).not.toBe("rgb(37, 99, 235)");

    const contactSection = page.locator("#contact");
    await expect(contactSection).toContainText("Let's work together");
    await expect(contactSection).toContainText(
      "UAE On-site / Hybrid & Global Remote"
    );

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
      page.getByText("8 سنوات خبرة · Next.js · TypeScript · GSAP")
    ).toBeVisible();
    const arHeroCvLink = page
      .locator("#hero")
      .getByRole("link", { name: "السيرة الذاتية" });
    await expect(arHeroCvLink).toBeVisible();
    await expect(arHeroCvLink).toHaveAttribute(
      "href",
      "/Nour-Zetona-FullStack-CV.pdf"
    );
    const arDownloadCvLink = page
      .locator("#contact")
      .getByRole("link", { name: "تحميل السيرة الذاتية" });
    await expect(arDownloadCvLink).toHaveAttribute(
      "href",
      "/Nour-Zetona-FullStack-CV.pdf"
    );
    await expect(arDownloadCvLink).toHaveAttribute(
      "download",
      "Nour-Zetona-FullStack-CV.pdf"
    );
    const arWorkSection = page.locator("#work").filter({
      hasText: "أعمال مختارة",
    });
    await expect(arWorkSection).toContainText("Meno");
    await expect(arWorkSection).toContainText("ضمن فريق Effective");

    expect(consoleErrors).toEqual([]);
  });

  test("clicks Meno row in Selected Work to open Project Drawer and verifies details", async ({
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
      projectDialog.getByRole("heading", { level: 2, name: "Meno" })
    ).toBeVisible();
    await expect(
      projectDialog.getByText("Frontend Developer · Built at Effective")
    ).toBeVisible();
    const drawerAgencyLink = projectDialog.getByRole("link", {
      name: "Effective",
    });
    await expect(drawerAgencyLink).toBeVisible();
    await expect(drawerAgencyLink).toHaveAttribute(
      "href",
      "https://effective.ae"
    );
    await expect(drawerAgencyLink).toHaveAttribute("target", "_blank");
    await expect(drawerAgencyLink).toHaveAttribute(
      "rel",
      "noopener noreferrer"
    );
    await expect(
      projectDialog.getByText(
        "Built the full frontend across the main website, merchant dashboard UI, and multi-tenant business/restaurant storefront renderer."
      )
    ).toBeVisible();
    await expect(
      projectDialog.getByText(
        "Partnered closely with backend engineering to integrate REST APIs, dynamic storefront data, and responsive interactive flows."
      )
    ).toBeVisible();
    await expect(
      projectDialog.getByText(
        "Delivered native English LTR and Arabic RTL layout parity alongside ISR caching for fast mobile performance."
      )
    ).toBeVisible();
    await expect(
      projectDialog.getByRole("link", { name: /Visit Live Site/i })
    ).toHaveAttribute("href", "https://getmeno.io");
    await expect(projectDialog.getByText("Under the Hood")).toHaveCount(0);
    await expect(projectDialog.getByText("Conceptual UI Demo")).toHaveCount(0);
    await expect(projectDialog.getByText("Validation checks active")).toHaveCount(
      0
    );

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

    await expect(page.locator("html")).toHaveClass(/has-custom-cursor/);
    await expect(page.getByTestId("scroll-progress-bar")).toHaveCount(1);
    const customCursor = page.getByTestId("custom-cursor");
    await expect(customCursor).toHaveCount(1);

    const aboutSection = page.locator("#about");
    await aboutSection.scrollIntoViewIfNeeded();
    await aboutSection.locator("h2").hover();
    await expect(customCursor).toHaveAttribute("data-cursor-surface", "light");

    const workSection = page.locator("#work");
    await expect(
      workSection.getByRole("heading", { name: "Featured Work" })
    ).toBeVisible();

    for (const indexLabel of ["01", "02", "03", "04", "05"]) {
      await expect(
        workSection.getByText(indexLabel, { exact: true })
      ).toBeVisible();
    }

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

    // Hovering a regular link switches unified cursor to pointer mode and keeps native cursor hidden
    const firstNavLink = page.locator("header nav a").first();
    await firstNavLink.hover();
    await expect(customCursor).toHaveAttribute("data-cursor-mode", "pointer");
    await expect(firstNavLink).toHaveCSS("cursor", "none");

    await menoButton.scrollIntoViewIfNeeded();
    const menoImg = menoButton.locator("img");
    await menoImg.hover();
    await expect(menoButton).toHaveCSS("cursor", "none");
    await expect(menoImg).toHaveCSS("cursor", "none");
    await expect(customCursor).toHaveAttribute("data-cursor-surface", "dark");
    await expect(customCursor).toHaveAttribute("data-cursor-mode", "view");
    const cursorPill = page.getByTestId("work-cursor-pill");
    await expect(cursorPill).toHaveCount(1);
    await expect(cursorPill).toContainText("VIEW");
    await expect(cursorPill).toHaveCSS(
      "background-color",
      "rgb(250, 250, 250)"
    );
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

  test("opens Direct Message contact drawer from Dark Finale and closes cleanly", async ({
    page,
  }) => {
    await page.goto("/en", { waitUntil: "networkidle" });

    const contactSection = page.locator("#contact");
    await expect(
      contactSection.getByRole("button", { name: "Sign Guestbook" })
    ).toHaveCount(0);

    await contactSection.getByRole("button", { name: "Get in Touch" }).click();

    const connectDialog = page.getByRole("dialog", {
      name: "Get in Touch",
    });
    await expect(connectDialog).toBeVisible();
    await expect(connectDialog.getByRole("tab")).toHaveCount(0);
    await expect(
      connectDialog.getByRole("heading", { name: "Send a Direct Message" })
    ).toBeVisible();

    await connectDialog
      .getByRole("button", { name: "Close contact drawer" })
      .click();
    await expect(connectDialog).toBeHidden();

    await expect(
      contactSection.getByRole("button", { name: "Send Message" })
    ).toHaveCount(0);
    await expect(
      contactSection.getByRole("link", { name: "nourzetona1994@gmail.com" })
    ).toHaveAttribute("href", "mailto:nourzetona1994@gmail.com");
    await expect(
      contactSection.getByRole("button", { name: "Copy email" })
    ).toBeVisible();
    await expect(
      contactSection.getByRole("link", { name: "+971 50 518 4410" })
    ).toHaveAttribute("href", "https://wa.me/971505184410");
    const downloadCvLink = contactSection.getByRole("link", {
      name: "Download CV",
    });
    await expect(downloadCvLink).toBeVisible();
    await expect(downloadCvLink).toHaveAttribute(
      "href",
      "/Nour-Zetona-FullStack-CV.pdf"
    );
    await expect(downloadCvLink).toHaveAttribute(
      "download",
      "Nour-Zetona-FullStack-CV.pdf"
    );
    await expect(
      contactSection.getByRole("link", { name: "GitHub" })
    ).toHaveAttribute(
      "href",
      "https://github.com/nourzetona94/nour-zetona-portfolio"
    );
  });

  test("renders fullscreen mobile menu, mobile scroll reveals, and full-width Dark Finale CTA at 390px", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("pageerror", (error) => consoleErrors.push(error.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/en", { waitUntil: "networkidle" });

    await page.getByRole("button", { name: "Open navigation menu" }).click();

    const mobileMenu = page.getByTestId("mobile-menu-overlay");
    await expect(mobileMenu).toBeVisible();
    await expect
      .poll(() =>
        page.evaluate(() => getComputedStyle(document.body).overflow)
      )
      .toBe("hidden");

    for (const item of ["01", "02", "03", "04"]) {
      await expect(mobileMenu.getByText(item, { exact: true })).toBeVisible();
    }
    await expect(
      mobileMenu.getByRole("link", { name: "LinkedIn" })
    ).toBeVisible();
    await expect(
      mobileMenu.getByRole("link", { name: "GitHub" })
    ).toBeVisible();
    await expect(
      mobileMenu.getByRole("link", { name: "nourzetona1994@gmail.com" })
    ).toBeVisible();

    await mobileMenu.getByRole("link", { name: /Work/i }).click();
    await expect(mobileMenu).toBeHidden();
    await expect
      .poll(() =>
        page.evaluate(() => document.body.style.overflow)
      )
      .toBe("");

    const workSection = page.locator("#work");
    const qrhubHeading = workSection.getByRole("heading", { name: "QRHUB" });
    await qrhubHeading.scrollIntoViewIfNeeded();
    await expect(qrhubHeading).toBeVisible();

    const head2toesHeading = workSection.getByRole("heading", {
      name: "Head2toes.ae",
    });
    await head2toesHeading.scrollIntoViewIfNeeded();
    await expect(head2toesHeading).toBeVisible();

    const stackItem = page
      .locator("#experience")
      .getByText("Next.js (App Router)");
    await stackItem.scrollIntoViewIfNeeded();
    await expect(stackItem).toBeVisible();

    const contactSection = page.locator("#contact");
    const mobileCta = contactSection.getByRole("button", {
      name: "Get in Touch",
    });
    await mobileCta.scrollIntoViewIfNeeded();
    await expect(mobileCta).toBeVisible();
    const ctaBox = await mobileCta.boundingBox();
    expect(ctaBox).not.toBeNull();
    expect(ctaBox!.width).toBeGreaterThan(300);

    await mobileCta.click();
    const connectDialog = page.getByRole("dialog", { name: "Get in Touch" });
    await expect(connectDialog).toBeVisible();

    await connectDialog
      .getByRole("button", { name: "Close contact drawer" })
      .click();
    await expect(connectDialog).toBeHidden();

    expect(consoleErrors).toEqual([]);
  });
});
