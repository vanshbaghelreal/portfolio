import { expect, test, type Browser, type BrowserContextOptions } from "@playwright/test";

type OpenOptions = BrowserContextOptions & {
  blockImages?: boolean;
  blockFonts?: boolean;
};

async function openPage(browser: Browser, options: OpenOptions = {}) {
  const { blockImages, blockFonts, ...contextOptions } = options;
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    colorScheme: "dark",
    ...contextOptions,
  });
  const page = await context.newPage();

  if (blockImages) {
    await page.route("**/*hero-portrait*", (route) => route.abort());
  }
  if (blockFonts) {
    await page.route("**/*.woff2", (route) => route.abort());
  }

  return { context, page };
}

async function waitForLoader(page: import("@playwright/test").Page, timeout = 9000) {
  await page.waitForSelector(".cinematic-loader", {
    state: "detached",
    timeout,
  });
}

test("first visit plays the cinematic preloader, then hands off to hero and navbar", async ({
  browser,
}) => {
  const { context, page } = await openPage(browser);
  await page.goto("/", { waitUntil: "domcontentloaded" });

  await expect(page.locator(".cinematic-loader")).toBeVisible();
  await expect(page.locator(".cinematic-loader")).toHaveAttribute("data-mode", "full");
  await expect(page.locator(".rolling-counter")).toBeVisible();
  await expect(page.locator(".rolling-counter__digit")).toHaveCount(3);
  await expect(page.locator(".cinematic-loader__tagline")).toContainText(
    "Curiosity into Creation",
  );
  await expect(page.locator(".loader-monogram")).toBeAttached();
  await expect(page.locator(".kinetic-item--name")).toBeAttached();
  await expect(page.locator(".cinematic-loader__marquee")).toBeAttached();
  await expect(page.locator(".loading-orbit")).toBeAttached();

  await waitForLoader(page);
  await expect(page.locator(".portfolio-hero")).toHaveClass(/is-ready/);
  await expect(page.locator(".site-nav")).toHaveClass(/is-ready/);

  const state = await page.evaluate(() => ({
    experience: document.documentElement.dataset.experience,
    bodyOverflow: document.body.style.overflow,
    htmlOverflow: document.documentElement.style.overflow,
    preloaderSeenClass: document.documentElement.classList.contains("preloader-seen"),
    introSeen: localStorage.getItem("vb-intro-seen"),
    horizontalOverflow:
      document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  }));

  expect(state.experience).toBe("ready");
  expect(state.bodyOverflow).toBe("");
  expect(state.htmlOverflow).toBe("");
  expect(state.preloaderSeenClass).toBe(true);
  expect(state.introSeen).toBe("4");
  expect(state.horizontalOverflow).toBe(false);

  await context.close();
});

test("returning visit uses the shortened preloader and still hands off cleanly", async ({
  browser,
}) => {
  const { context, page } = await openPage(browser);
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitForLoader(page);
  await expect(page.locator(".cinematic-loader")).toHaveCount(0);

  const stored = await page.evaluate(() => localStorage.getItem("vb-intro-seen"));
  expect(stored).toBe("4");

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator(".cinematic-loader")).toBeVisible();
  await expect(page.locator(".cinematic-loader")).toHaveAttribute("data-mode", "short");
  await expect(page.locator(".rolling-counter")).toBeVisible();

  const seenEarly = await page.evaluate(() =>
    document.documentElement.classList.contains("preloader-seen"),
  );
  expect(seenEarly).toBe(false);

  await waitForLoader(page);
  await expect(page.locator(".portfolio-hero")).toHaveClass(/is-ready/);
  await expect(page.locator(".site-nav")).toHaveClass(/is-ready/);

  const state = await page.evaluate(() => ({
    bodyOverflow: document.body.style.overflow,
    horizontalOverflow:
      document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  }));
  expect(state.bodyOverflow).toBe("");
  expect(state.horizontalOverflow).toBe(false);

  await context.close();
});

test("theme toggles use the circular transition, persist, and survive rapid clicks", async ({
  browser,
}) => {
  const { context, page } = await openPage(browser);
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitForLoader(page);
  await page.waitForTimeout(900);

  await page.click(".site-theme");
  await page.waitForTimeout(60);
  const mid = await page.evaluate(() => ({
    transitioning: document.documentElement.classList.contains("theme-transitioning"),
    theme: document.documentElement.dataset.theme,
  }));
  expect(mid.transitioning).toBe(true);

  await page.waitForTimeout(1000);
  const after = await page.evaluate(() => ({
    transitioning: document.documentElement.classList.contains("theme-transitioning"),
    theme: document.documentElement.dataset.theme,
    stored: localStorage.getItem("vb-theme"),
  }));
  expect(after.transitioning).toBe(false);
  expect(after.theme).toBe("light");
  expect(after.stored).toBe("light");

  await page.evaluate(() => document.querySelector<HTMLElement>(".site-theme")?.click());
  await page.waitForTimeout(60);
  await page.evaluate(() => document.querySelector<HTMLElement>(".site-theme")?.click());
  await page.waitForTimeout(60);
  await page.evaluate(() => document.querySelector<HTMLElement>(".site-theme")?.click());
  await page.waitForTimeout(2400);

  const rapid = await page.evaluate(() => ({
    theme: document.documentElement.dataset.theme,
    stored: localStorage.getItem("vb-theme"),
    transitioning: document.documentElement.classList.contains("theme-transitioning"),
  }));
  expect(rapid.transitioning).toBe(false);
  expect(rapid.theme).toBe("dark");
  expect(rapid.stored).toBe("dark");

  await context.close();
});

test("theme fallback works when View Transitions are unavailable", async ({
  browser,
}) => {
  const { context, page } = await openPage(browser);
  await page.addInitScript(() => {
    Object.defineProperty(Document.prototype, "startViewTransition", {
      configurable: true,
      value: undefined,
    });
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitForLoader(page);
  await page.waitForTimeout(900);

  await page.click(".site-theme");
  await page.waitForTimeout(100);
  const mid = await page.evaluate(() => ({
    fallback: document.documentElement.classList.contains("theme-fallback"),
    wave: Boolean(document.querySelector(".theme-wave")),
    theme: document.documentElement.dataset.theme,
  }));
  expect(mid.fallback).toBe(true);
  expect(mid.wave).toBe(true);
  expect(mid.theme).toBe("light");

  await page.waitForTimeout(900);
  const done = await page.evaluate(() => ({
    fallback: document.documentElement.classList.contains("theme-fallback"),
    wave: Boolean(document.querySelector(".theme-wave")),
    stored: localStorage.getItem("vb-theme"),
  }));
  expect(done.fallback).toBe(false);
  expect(done.wave).toBe(false);
  expect(done.stored).toBe("light");

  await context.close();
});

test("reduced motion keeps a short fade and switches theme without motion", async ({
  browser,
}) => {
  const { context, page } = await openPage(browser, { reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitForLoader(page);

  const after = await page.evaluate(() => ({
    reduced: document.documentElement.dataset.reducedMotion,
    heroReady: document
      .querySelector(".portfolio-hero")
      ?.classList.contains("is-ready"),
    bodyOverflow: document.body.style.overflow,
  }));
  expect(after.reduced).toBe("true");
  expect(after.heroReady).toBe(true);
  expect(after.bodyOverflow).toBe("");

  await page.click(".site-theme");
  await page.waitForTimeout(100);
  const theme = await page.evaluate(() => ({
    theme: document.documentElement.dataset.theme,
    transitioning: document.documentElement.classList.contains("theme-transitioning"),
  }));
  expect(theme.theme).toBe("light");
  expect(theme.transitioning).toBe(false);

  await context.close();
});

test("internal route transition works and browser history stays functional", async ({
  browser,
}) => {
  const { context, page } = await openPage(browser);
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitForLoader(page);
  await page.waitForTimeout(900);

  const caseLink = page.locator('a[href="/work/trazofy"]').first();
  await caseLink.scrollIntoViewIfNeeded();
  await caseLink.click();
  await page.waitForTimeout(100);
  const overlay = page.locator(".route-transition");
  await expect(overlay).toBeVisible();
  await expect(overlay).toContainText("01 / SELECTED WORK");
  await expect(overlay).toContainText("Trazofy");
  await expect(overlay).toContainText("Opening project");

  await page.waitForURL("**/work/trazofy");
  await page.waitForSelector(".route-transition", { state: "detached", timeout: 4000 });
  await expect(page.locator(".case-hero__title")).toContainText("Trazofy");

  await page.goBack();
  await page.waitForURL((url) => url.pathname === "/");
  await page.waitForSelector(".route-transition", { state: "detached", timeout: 4000 });
  await expect(page.locator("#main-content")).toBeVisible();

  await page.goForward();
  await page.waitForURL("**/work/trazofy");
  await page.waitForSelector(".route-transition", { state: "detached", timeout: 4000 });
  await expect(page.locator(".case-hero__title")).toContainText("Trazofy");

  await context.close();
});

test("failed portrait and failed fonts do not trap the preloader", async ({
  browser,
}) => {
  const { context, page } = await openPage(browser, {
    blockImages: true,
    blockFonts: true,
  });
  const started = Date.now();
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitForLoader(page, 9000);
  const elapsed = Date.now() - started;

  const state = await page.evaluate(() => ({
    heroReady: document
      .querySelector(".portfolio-hero")
      ?.classList.contains("is-ready"),
    bodyOverflow: document.body.style.overflow,
    htmlOverflow: document.documentElement.style.overflow,
  }));

  expect(elapsed).toBeLessThan(8500);
  expect(state.heroReady).toBe(true);
  expect(state.bodyOverflow).toBe("");
  expect(state.htmlOverflow).toBe("");

  await context.close();
});

test("slow portrait keeps the loader visible with real status, then completes", async ({
  browser,
}) => {
  const { context, page } = await openPage(browser);
  await page.route("**/*hero-portrait*", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    await route.continue();
  });

  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(700);
  await expect(page.locator(".cinematic-loader")).toBeVisible();
  const status = await page
    .locator(".cinematic-loader__status-label")
    .textContent();
  expect(status).not.toBe("Ready to explore");

  await waitForLoader(page, 9000);
  await expect(page.locator(".portfolio-hero")).toHaveClass(/is-ready/);
  const state = await page.evaluate(() => ({
    bodyOverflow: document.body.style.overflow,
    htmlOverflow: document.documentElement.style.overflow,
  }));
  expect(state.bodyOverflow).toBe("");
  expect(state.htmlOverflow).toBe("");

  await context.close();
});

test("contact form shows a real pending indicator and settles on the API result", async ({
  browser,
}) => {
  const { context, page } = await openPage(browser);
  await page.route("**/api/contact", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 700));
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        message: "Message accepted by the mail service.",
      }),
    });
  });

  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitForLoader(page);
  await page.waitForTimeout(900);

  await page.fill("#contact-name", "Test Visitor");
  await page.fill("#contact-email", "visitor@example.com");
  await page.fill("#contact-subject", "Hello");
  await page.fill("#contact-message", "Testing the pending state for a real request.");
  await page.check("#contact-consent");
  await page.locator(".contact-form__submit").click();

  await expect(page.locator(".contact-form__submit .button-loader")).toBeVisible();
  await expect(page.locator(".contact-form")).toHaveAttribute("aria-busy", "true");
  await expect(page.locator(".contact-form__success")).toBeVisible({ timeout: 5000 });
  await expect(page.locator(".contact-form")).toHaveAttribute("aria-busy", "false");
  await expect(page.locator(".contact-form__submit")).toHaveText(/Send message/);

  await context.close();
});

test("mobile preloader, theme switch, and menu have no overflow and restore focus", async ({
  browser,
}) => {
  const { context, page } = await openPage(browser, {
    viewport: { width: 390, height: 844 },
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator(".cinematic-loader")).toBeVisible();
  const loadingOverflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth + 1,
  );
  expect(loadingOverflow).toBe(false);
  await waitForLoader(page);
  await page.waitForTimeout(900);

  const initial = await page.evaluate(() => ({
    overflow:
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth + 1,
  }));
  expect(initial.overflow).toBe(false);

  await page.click(".site-theme");
  await page.waitForTimeout(1000);
  const theme = await page.evaluate(() => ({
    theme: document.documentElement.dataset.theme,
    stored: localStorage.getItem("vb-theme"),
    overflow:
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth + 1,
  }));
  expect(theme.theme).toBe("light");
  expect(theme.stored).toBe("light");
  expect(theme.overflow).toBe(false);

  await page.click(".site-nav__menu");
  await expect(page.locator("#mobile-navigation")).toBeVisible();
  await page.waitForTimeout(450);
  const openState = await page.evaluate(() => ({
    scrollLocked:
      document.body.style.overflow === "hidden" ||
      document.documentElement.style.overflow === "hidden",
    expanded: document
      .querySelector(".site-nav__menu")
      ?.getAttribute("aria-expanded"),
  }));
  expect(openState.scrollLocked).toBe(true);
  expect(openState.expanded).toBe("true");

  await page.keyboard.press("Escape");
  await page.waitForSelector("#mobile-navigation", { state: "detached", timeout: 3000 });
  const closed = await page.evaluate(() => ({
    expanded: document
      .querySelector(".site-nav__menu")
      ?.getAttribute("aria-expanded"),
    focus: document.activeElement?.className,
    bodyOverflow: document.body.style.overflow,
  }));
  expect(closed.expanded).toBe("false");
  expect(closed.focus).toContain("site-nav__menu");
  expect(closed.bodyOverflow).toBe("");

  await context.close();
});
