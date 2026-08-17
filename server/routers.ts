import { COOKIE_NAME } from "@shared/const";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { createBulkQuoteRequest } from "./db";
import { publicProcedure, router } from "./_core/trpc";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),
  quotes: router({
    request: publicProcedure
      .input(
        z.object({
          source: z.enum(["product", "cart"]),
          companyName: z.string().trim().min(2).max(160),
          contactName: z.string().trim().min(2).max(160),
          email: z.string().trim().email().max(320),
          phone: z.string().trim().max(64).optional(),
          productLines: z
            .array(
              z.object({
                productId: z.number().int().positive(),
                productName: z.string().trim().min(2).max(240),
                quantity: z.number().int().positive().max(500000),
              }),
            )
            .min(1)
            .max(25),
          notes: z.string().trim().max(2000).optional(),
        }),
      )
      .mutation(async ({ input }) => {
        await createBulkQuoteRequest({
          ...input,
          phone: input.phone || null,
          notes: input.notes || null,
        });

        return { success: true } as const;
      }),
  }),
});

export type AppRouter = typeof appRouter;
