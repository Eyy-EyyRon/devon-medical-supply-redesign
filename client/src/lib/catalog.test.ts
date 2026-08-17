import { describe, expect, it } from "vitest";
import { categoryLandingData, getCategoryProducts } from "./catalog";

describe("category landing catalog", () => {
  it("keeps every specialized product record inside its intended category", () => {
    expect(getCategoryProducts("Protective wear")).toHaveLength(4);
    expect(getCategoryProducts("Exam supplies")).toHaveLength(4);
  });

  it("defines filter options that map to every product record in each category", () => {
    for (const landing of Object.values(categoryLandingData)) {
      const products = getCategoryProducts(landing.category);
      for (const filter of landing.filters) {
        const attributes = products.map((product) => product.filterAttributes?.[filter.key]);
        expect(attributes.every((attribute) => typeof attribute === "string" && filter.options.includes(attribute))).toBe(true);
      }
    }
  });
});
