import { chromium } from "playwright";

const baseUrl = process.env.VERIFY_BASE_URL || "http://127.0.0.1:3000";

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function run() {
  const browser = await chromium.launch({ headless: true });
  const desktop = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const mobile = await browser.newPage({ viewport: { width: 375, height: 812 }, isMobile: true });

  try {
    await desktop.goto(baseUrl, { waitUntil: "networkidle" });
    await desktop.getByRole("button", { name: "Quick view" }).first().click();
    await desktop.locator(".quick-view-dialog").waitFor();
    await desktop.keyboard.press("Escape");
    await assert(await desktop.locator(".quick-view-dialog").count() === 0, "Quick view did not close with Escape.");
    await desktop.getByRole("button", { name: "Quick view" }).first().click();
    await desktop.locator(".quick-view-dialog").waitFor();
    await desktop.screenshot({ path: "/home/ubuntu/webdev-static-assets/verification-quick-view-desktop.png", fullPage: true });
    await desktop.getByRole("button", { name: /Add 1 to cart/ }).click();
    await desktop.getByRole("button", { name: /Open cart with 1 items/ }).click();
    const cartDrawer = desktop.locator('aside[aria-label="Shopping cart"]');
    await assert(await cartDrawer.evaluate((element) => element.classList.contains("is-open")), "Cart did not open.");
    await cartDrawer.getByRole("button", { name: "Close cart" }).click();
    await assert(!(await cartDrawer.evaluate((element) => element.classList.contains("is-open"))), "Cart did not close with its close button.");
    await desktop.getByRole("button", { name: /Open cart with 1 items/ }).click();
    await cartDrawer.getByRole("button", { name: /Increase 3M™ 8200/ }).click();
    await assert(await cartDrawer.getByText("2", { exact: true }).count() > 0, "Cart quantity did not update.");
    await cartDrawer.getByRole("button", { name: /Request bulk quote/ }).click();
    const quoteForm = desktop.locator("form.quote-form");
    await quoteForm.waitFor();
    await desktop.keyboard.press("Escape");
    await quoteForm.waitFor({ state: "hidden" });
    await desktop.getByRole("button", { name: /Open cart with/ }).click();
    await cartDrawer.getByRole("button", { name: /Request bulk quote/ }).click();
    await quoteForm.waitFor();
    const formIsInvalid = await quoteForm.evaluate((form) => !form.checkValidity());
    assert(formIsInvalid, "Quote form did not expose required validation before contact data was entered.");
    await desktop.getByLabel("Organization").fill("Devon QA Clinic");
    await desktop.getByLabel("Contact name").fill("Testing Coordinator");
    await desktop.getByLabel("Email").fill("qa+devon@example.com");
    await desktop.getByRole("button", { name: /Send quote request/ }).click();
    await desktop.getByText("Quote request received", { exact: true }).waitFor();

    await mobile.goto(baseUrl, { waitUntil: "networkidle" });
    await mobile.getByRole("button", { name: "Quick view" }).first().click();
    const mobileQuickView = mobile.locator(".quick-view-dialog");
    await mobileQuickView.waitFor();
    await mobile.keyboard.press("Escape");
    await mobileQuickView.waitFor({ state: "hidden" });
    await mobile.getByRole("button", { name: "Quick view" }).first().click();
    await mobileQuickView.waitFor();
    await mobile.getByRole("button", { name: /Add 1 to cart/ }).click();
    await mobile.getByRole("button", { name: /Open cart with 1 items/ }).click();
    const mobileCart = mobile.locator('aside[aria-label="Shopping cart"]');
    await assert(await mobileCart.evaluate((element) => element.classList.contains("is-open")), "Mobile cart did not open.");
    await mobileCart.getByRole("button", { name: "Close cart" }).click();
    await assert(!(await mobileCart.evaluate((element) => element.classList.contains("is-open"))), "Mobile cart did not close with its close button.");

    await mobile.goto(`${baseUrl}/products/3m-aura-1870-plus-n95`, { waitUntil: "networkidle" });
    await mobile.getByRole("button", { name: /Request a quote/ }).click();
    await mobile.locator("form.quote-form").waitFor();
    await mobile.keyboard.press("Escape");
    await mobile.locator("form.quote-form").waitFor({ state: "hidden" });
    await mobile.getByRole("button", { name: /Request a quote/ }).click();
    await mobile.locator("form.quote-form").waitFor();
    await mobile.screenshot({ path: "/home/ubuntu/webdev-static-assets/verification-product-quote-mobile.png", fullPage: true });
    await mobile.getByLabel("Organization").fill("Devon QA Clinic");
    await mobile.getByLabel("Contact name").fill("Mobile Testing Coordinator");
    await mobile.getByLabel("Email").fill("qa+devon-mobile@example.com");
    await mobile.getByRole("button", { name: /Send quote request/ }).click();
    await mobile.getByText("Quote request received", { exact: true }).waitFor();

    console.log("Interactive product experience verification passed.");
  } finally {
    await browser.close();
  }
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
