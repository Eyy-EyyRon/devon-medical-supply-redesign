import { describe, expect, it, vi } from "vitest";

vi.mock("./db", () => ({
  createBulkQuoteRequest: vi.fn().mockResolvedValue(undefined),
}));

import { createBulkQuoteRequest } from "./db";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

const context = {
  user: null,
  req: {} as TrpcContext["req"],
  res: {} as TrpcContext["res"],
} as TrpcContext;

describe("quotes.request", () => {
  it("accepts a public bulk quote request with catalog line items", async () => {
    const caller = appRouter.createCaller(context);

    await expect(
      caller.quotes.request({
        source: "product",
        companyName: "North Clinic Group",
        contactName: "Morgan Lee",
        email: "morgan@example.com",
        phone: "860-555-0100",
        productLines: [
          { productId: 680, productName: "3M Aura 1870+ N95", quantity: 240 },
        ],
        notes: "Please include lead time and case configuration.",
      }),
    ).resolves.toEqual({ success: true });

    expect(createBulkQuoteRequest).toHaveBeenCalledWith(
      expect.objectContaining({
        source: "product",
        companyName: "North Clinic Group",
        productLines: [{ productId: 680, productName: "3M Aura 1870+ N95", quantity: 240 }],
      }),
    );
  });

  it("rejects a quote request without a contact email", async () => {
    const caller = appRouter.createCaller(context);

    await expect(
      caller.quotes.request({
        source: "cart",
        companyName: "North Clinic Group",
        contactName: "Morgan Lee",
        email: "not-an-email",
        productLines: [
          { productId: 680, productName: "3M Aura 1870+ N95", quantity: 1 },
        ],
      }),
    ).rejects.toThrow();
  });
});

