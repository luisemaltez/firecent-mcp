import { z } from "zod";
import {
  AccountTypeEnum,
  PaymentDayTypeEnum,
  DisplayCreditModeEnum,
} from "../utils/api.js";

// ============================================
// Accounts
// ============================================

export const ListAccountsInputSchema = z
  .object({
    page: z.number().int().positive().optional().describe("Página (default: 1)"),
    limit: z
      .number()
      .int()
      .positive()
      .max(100)
      .optional()
      .describe("Resultados por página (default: 20, max: 100)"),
    select: z
      .string()
      .optional()
      .describe("Campos separados por coma (ej: createdAt,name)"),
  })
  .strict();
export type ListAccountsInput = z.infer<typeof ListAccountsInputSchema>;

export const GetAccountInputSchema = z
  .object({
    accId: z
      .number()
      .int()
      .positive()
      .describe("ID numérico de la cuenta"),
  })
  .strict();
export type GetAccountInput = z.infer<typeof GetAccountInputSchema>;

export const ListAccountRecordsInputSchema = z
  .object({
    accId: z
      .number()
      .int()
      .positive()
      .describe("ID numérico de la cuenta"),
    page: z.number().int().positive().optional(),
    limit: z.number().int().positive().max(100).optional(),
  })
  .strict();
export type ListAccountRecordsInput = z.infer<typeof ListAccountRecordsInputSchema>;

export const CreateAccountInputSchema = z
  .object({
    name: z.string().min(1).describe("Nombre de la cuenta"),
    description: z.string().optional().describe("Descripción de la cuenta"),
    type: AccountTypeEnum.default("GENERAL").describe("Tipo de cuenta"),
    currency: z.string().default("USD").describe("Moneda de la cuenta"),
    color: z.string().optional().describe("Color de la cuenta (HEX)"),
    accountNumber: z.string().optional().describe("Número de cuenta"),
    position: z.number().int().optional().describe("Posición de orden"),
    excludeFromStats: z.boolean().optional(),
    isActive: z.boolean().optional().describe("Si la cuenta está activa"),
    archived: z.boolean().optional().describe("Si la cuenta está archivada"),
    userId: z.string().describe("ID del usuario de la cuenta"),
    initialAmount: z
      .number()
      .int()
      .optional()
      .describe("Monto inicial en centavos"),
    creditLimit: z
      .number()
      .int()
      .nullable()
      .optional()
      .describe("Límite de crédito en centavos"),
    paymentDayType: PaymentDayTypeEnum.nullable().optional(),
    paymentDay: z.number().int().min(1).max(31).nullable().optional(),
    paymentEveryDays: z
      .number()
      .int()
      .min(1)
      .nullable()
      .optional(),
    displayCreditMode: DisplayCreditModeEnum.nullable().optional(),
  })
  .strict();
export type CreateAccountInput = z.infer<typeof CreateAccountInputSchema>;
