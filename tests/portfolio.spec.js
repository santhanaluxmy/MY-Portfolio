import { test, expect } from "@playwright/test";
import { projects, profile } from "../src/data.js";

test("the album cycles through all five real screenshots, wraps, and preserves popup access", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("./");
  for (const project of projects) {
    const card = page.locator(".album-card.is-active");
    await expect(
      card.getByRole("heading", { name: project.title, exact: true }),
    ).toBeVisible();
    await card.scrollIntoViewIfNeeded();
    await expect(card.locator(".album-preview img")).toHaveJSProperty(
      "naturalWidth",
      1440,
    );
    await expect(
      card.getByRole("link", { name: "Live website" }),
    ).toHaveAttribute("href", project.live);
    await card
      .getByRole("button", { name: "Project details", exact: true })
      .click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole("heading", { name: project.title, exact: true }),
    ).toBeVisible();
    for (const tech of project.tech)
      await expect(
        dialog.locator(".tags").getByText(tech, { exact: true }),
      ).toBeVisible();
    await expect(
      dialog.getByRole("link", { name: "Live website" }),
    ).toHaveAttribute("href", project.live);
    for (let index = 0; index < 5; index++) {
      await page.keyboard.press("Tab");
      await expect
        .poll(() =>
          page.evaluate(() => !!document.activeElement?.closest("dialog")),
        )
        .toBe(true);
    }
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
    await expect(
      card.getByRole("button", { name: "Project details", exact: true }),
    ).toBeFocused();
    await card
      .getByRole("button", {
        name: `Send ${project.title} to the back and reveal next project`,
      })
      .click();
    await expect(
      page.getByRole("button", { name: "Next project", exact: true }),
    ).toBeEnabled();
  }
  await expect(page.locator(".album-card.is-active h3")).toHaveText("MaxBud");
  await page
    .getByRole("button", { name: "Previous project", exact: true })
    .click();
  await expect(page.locator(".album-card.is-active h3")).toHaveText(
    "Spotify Clone",
  );
  await expect(page.locator(".album-counter")).toContainText("05 / 05");
  await expect(
    page.getByRole("button", { name: "Next project", exact: true }),
  ).toBeEnabled();
  await page.getByRole("button", { name: "Next project", exact: true }).click();
  await expect(page.locator(".album-card.is-active h3")).toHaveText("MaxBud");
  expect(errors).toEqual([]);
});

test("the original design, portrait, navigation, contact, and résumé remain available", async ({
  page,
  request,
}) => {
  await page.goto("./");
  await expect(page.locator(".hero h1")).toHaveText("Hi, I’mSanthana Luxmy.");
  await expect(page.locator(".hero h1 span")).toHaveCSS(
    "color",
    "rgb(8, 102, 217)",
  );
  await expect(page.locator("html")).toHaveCSS(
    "background-color",
    "rgb(255, 255, 255)",
  );
  await expect(page.locator("html")).toHaveCSS("font-family", /Inter/);
  await expect(page.locator("nav")).toHaveCSS("height", "72px");
  await expect(page.locator(".portrait img")).toHaveAttribute(
    "src",
    "./portrait.png",
  );
  await expect(page.locator(".portrait img")).toHaveCSS("border-radius", "50%");
  await expect(page.locator(".portrait img")).toHaveCSS(
    "border-top-width",
    "6px",
  );
  await expect(page.locator(".hero .btn.primary")).toHaveCSS(
    "background-color",
    "rgb(8, 102, 217)",
  );
  expect(await page.locator('img[src*="logo"]').count()).toBe(0);
  const menu = page.getByRole("button", { name: "Toggle navigation" });
  if (await menu.isVisible()) {
    await expect(page.locator("#nav-links")).not.toBeVisible();
    await menu.click();
    await expect(page.locator("#nav-links")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("#nav-links")).not.toBeVisible();
    await menu.click();
  }
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Contact", exact: true })
    .click();
  await expect(page.locator("#contact h2")).toBeVisible();
  if (await menu.isVisible())
    await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByRole("link", { name: "Email me" })).toHaveAttribute(
    "href",
    `mailto:${profile.email}`,
  );
  const response = await request.get("./resume.pdf");
  expect(response.ok()).toBe(true);
  expect(response.headers()["content-type"]).toContain("application/pdf");
  expect((await response.body()).subarray(0, 4).toString()).toBe("%PDF");
  for (const id of ["about", "experience", "skills", "contact"]) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
});

test("reduced motion, touch swipes, and separate website buttons work without automatic rotation", async ({
  page,
  context,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  await page.locator(".album-cover").first().scrollIntoViewIfNeeded();
  const session = await context.newCDPSession(page);
  await session.send("Emulation.setTouchEmulationEnabled", {
    enabled: true,
    maxTouchPoints: 1,
  });
  async function swipe(direction) {
    const cover = page.locator(".album-card.is-active .album-cover");
    await cover.scrollIntoViewIfNeeded();
    const bounds = await cover.boundingBox();
    const x = bounds.x + bounds.width * (direction < 0 ? 0.8 : 0.2);
    const y = bounds.y + bounds.height * 0.5;
    await session.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x, y }],
    });
    for (let step = 1; step <= 6; step++) {
      await session.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [{ x: x + direction * step * 16, y }],
      });
      await page.waitForTimeout(25);
    }
    await session.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
    await expect(
      page.getByRole("button", { name: "Next project", exact: true }),
    ).toBeEnabled();
  }
  await swipe(-1);
  await expect(page.locator(".album-card.is-active h3")).toHaveText(
    "BulkBuddy",
  );
  await swipe(1);
  await expect(page.locator(".album-card.is-active h3")).toHaveText("MaxBud");
  await session.detach();
  await expect(
    page.locator(".album-card.is-active .album-cover"),
  ).toBeEnabled();
  await page.locator(".album-card.is-active .album-cover").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".album-card.is-active h3")).toHaveText(
    "BulkBuddy",
  );
  await expect(
    page.getByRole("button", { name: "Previous project", exact: true }),
  ).toBeEnabled();
  await page
    .getByRole("button", { name: "Previous project", exact: true })
    .click();
  await expect(page.locator(".album-card.is-active h3")).toHaveText("MaxBud");
  await expect(
    page.getByRole("button", { name: "Next project", exact: true }),
  ).toBeEnabled();
  // Intercept the demo: this verifies the independent link without depending on its backend.
  await context.route("https://maxbud-two.vercel.app/**", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: "<title>Project demo</title>",
    }),
  );
  const popupPromise = page.waitForEvent("popup");
  await page
    .locator(".album-card.is-active")
    .getByRole("link", { name: "Live website" })
    .click();
  const popup = await popupPromise;
  await popup.waitForLoadState();
  expect(popup.url()).toBe(projects[0].live);
  await popup.close();
  await expect(page.locator(".album-card.is-active h3")).toHaveText("MaxBud");
  await page.waitForTimeout(1800);
  await expect(page.locator(".album-card.is-active h3")).toHaveText("MaxBud");
  await page
    .getByRole("button", { name: "Show Sunthary Medical Store", exact: true })
    .click();
  await expect(page.locator(".album-card.is-active h3")).toHaveText(
    "Sunthary Medical Store",
  );
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.screenshot({
    path: testInfo.outputPath("album.png"),
    fullPage: true,
    animations: "disabled",
  });
});
