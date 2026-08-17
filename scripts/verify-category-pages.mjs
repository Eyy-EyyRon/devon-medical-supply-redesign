import { chromium } from "playwright";

const baseUrl = process.env.VERIFY_BASE_URL || "http://127.0.0.1:3000";

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function visibleRecordCount(page) {
  return page.locator(".category-product-card").count();
}

async function run() {
  const browser = await chromium.launch({ headless: true });
  const desktop = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true });

  try {
    await desktop.goto(`${baseUrl}/categories/protective-wear`, { waitUntil: "networkidle" });
    assert(await visibleRecordCount(desktop) === 4, "Protective Wear should begin with four records.");
    await desktop.getByRole("button", { name: "Gloves", exact: true }).click();
    assert(await visibleRecordCount(desktop) === 1, "Wear-type filtering did not reduce Protective Wear to gloves.");
    await desktop.getByRole("button", { name: /Add Nitrile Examination Gloves, Powder-Free to cart/ }).click();
    await assert(await desktop.getByRole("link", { name: /Open cart with 1 items/ }).count() === 1, "Inline Protective Wear add did not update the category cart count.");
    await desktop.getByRole("button", { name: /Quick view/ }).click();
    await desktop.locator(".quick-view-dialog").waitFor();
    await desktop.getByRole("link", { name: "Full product record" }).click();
    await desktop.waitForURL(/\/products\/nitrile-examination-gloves/);

    await desktop.goto(`${baseUrl}/categories/exam-supplies`, { waitUntil: "networkidle" });
    assert(await visibleRecordCount(desktop) === 4, "Exam Supplies should begin with four records.");
    await desktop.getByRole("button", { name: "Disposable", exact: true }).click();
    assert(await visibleRecordCount(desktop) === 1, "Reuse-state filtering did not reduce Exam Supplies to disposable records.");
    await desktop.getByRole("button", { name: /Quick view/ }).click();
    await desktop.locator(".quick-view-dialog").waitFor();
    await desktop.getByRole("button", { name: "Add 1 to cart" }).click();
    await assert(await desktop.getByRole("link", { name: /Open cart with 2 items/ }).count() === 1, "Exam Supplies quick view did not update the category cart count.");
    await desktop.getByRole("button", { name: "Clear category filters" }).click();
    await desktop.getByRole("button", { name: "Specimen collection", exact: true }).click();
    assert(await visibleRecordCount(desktop) === 1, "Instrument filtering did not reduce Exam Supplies to specimen collection.");

    await mobile.goto(`${baseUrl}/categories/protective-wear`, { waitUntil: "networkidle" });
    const gridColumns = await mobile.locator(".category-product-grid").evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(" ").length);
    assert(gridColumns === 2, "Protective Wear should retain a two-column product grid on mobile.");
    await mobile.getByRole("button", { name: "Gloves", exact: true }).click();
    assert(await visibleRecordCount(mobile) === 1, "Mobile Protective Wear filter did not update the record list.");
    await mobile.getByRole("button", { name: /Quick view/ }).click();
    await mobile.locator(".quick-view-dialog").waitFor();
    await mobile.getByRole("button", { name: "Add 1 to cart" }).click();
    await assert(await mobile.getByRole("link", { name: /Open cart with 1 items/ }).count() === 1, "Mobile category quick view did not update the cart count.");

    await mobile.goto(`${baseUrl}/categories/exam-supplies`, { waitUntil: "networkidle" });
    await mobile.getByRole("button", { name: "Disposable", exact: true }).click();
    assert(await visibleRecordCount(mobile) === 1, "Mobile Exam Supplies filtering did not reduce to the disposable record.");
    await mobile.getByRole("button", { name: /Quick view/ }).click();
    await mobile.locator(".quick-view-dialog").waitFor();
    await mobile.getByRole("button", { name: "Add 1 to cart" }).click();
    await assert(await mobile.getByRole("link", { name: /Open cart with 2 items/ }).count() === 1, "Mobile Exam Supplies quick view did not update the cart count.");

    console.log("Category page filter verification passed.");
  } finally {
    await browser.close();
  }
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
