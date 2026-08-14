import { z } from "zod";

// ============================================
// Generic query + Info
// ============================================

export const QueryInputSchema = z
  .object({
    params: z
      .record(z.string(), z.union([z.string(), z.number(), z.boolean()]))
      .optional()
      .describe(
        "Parámetros de query como objeto (ej: { accountId: 1, type: 'EXPENSE' })",
      ),
  })
  .strict();
export type QueryInput = z.infer<typeof QueryInputSchema>;

export const InfoInputSchema = z.object({}).strict();
export type InfoInput = z.infer<typeof InfoInputSchema>;
