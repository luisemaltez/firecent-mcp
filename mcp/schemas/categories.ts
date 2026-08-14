import { z } from "zod";

// ============================================
// Categories
// ============================================

export const ListCategoriesInputSchema = z
  .object({
    page: z.number().int().positive().optional(),
    limit: z.number().int().positive().max(100).optional(),
  })
  .strict();
export type ListCategoriesInput = z.infer<typeof ListCategoriesInputSchema>;

export const GetCategoryInputSchema = z
  .object({
    categoryId: z
      .number()
      .int()
      .positive()
      .describe("ID numérico de la categoría"),
  })
  .strict();
export type GetCategoryInput = z.infer<typeof GetCategoryInputSchema>;

export const CreateCategoryInputSchema = z
  .object({
    name: z.string().min(1).describe("Nombre de la categoría"),
    description: z.string().optional(),
    color: z.string().optional().describe("Color de la categoría (HEX)"),
    icon: z.string().optional().describe("Icono de la categoría"),
    parentId: z
      .number()
      .int()
      .positive()
      .optional()
      .nullable()
      .describe("ID de la categoría padre (para subcategorías)"),
  })
  .strict();
export type CreateCategoryInput = z.infer<typeof CreateCategoryInputSchema>;
