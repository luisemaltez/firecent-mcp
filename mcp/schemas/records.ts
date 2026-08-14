import { z } from "zod";
import { RecordTypeEnum, PaymentTypeEnum } from "../utils/api.js";

// ============================================
// Records (transactions)
// ============================================

export const ListRecordsInputSchema = z
  .object({
    page: z.number().int().positive().optional(),
    limit: z.number().int().positive().max(100).optional(),
  })
  .strict();
export type ListRecordsInput = z.infer<typeof ListRecordsInputSchema>;

export const GetRecordInputSchema = z
  .object({
    recordId: z
      .number()
      .int()
      .positive()
      .describe("ID numérico del record"),
  })
  .strict();
export type GetRecordInput = z.infer<typeof GetRecordInputSchema>;

export const CreateRecordInputSchema = z
  .object({
    accountId: z.number().int().positive().describe("ID de la cuenta"),
    transferAccountId: z
      .number()
      .int()
      .positive()
      .optional()
      .nullable()
      .describe("ID de cuenta destino (solo TRANSFER)"),
    transferGroupId: z
      .number()
      .int()
      .optional()
      .nullable()
      .describe("ID de grupo de transferencia"),
    categoryId: z.number().int().positive().optional().nullable(),
    payeeId: z.number().int().positive().optional().nullable(),
    envelopeId: z.number().int().positive().optional().nullable(),
    type: RecordTypeEnum.default("EXPENSE").describe("Tipo de record"),
    paymentType: PaymentTypeEnum.default("CASH"),
    paymentTypeLocal: z.string().optional().nullable(),
    amount: z.number().int().describe("Monto en centavos"),
    refCurrencyAmount: z.number().int().optional().nullable(),
    note: z.string().optional().nullable().describe("Nota del record"),
    recordDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Formato YYYY-MM-DD")
      .describe("Fecha del record (YYYY-MM-DD)"),
    recordTime: z
      .string()
      .regex(/^\d{2}:\d{2}(:\d{2})?$/, "Formato HH:MM:SS")
      .default("00:00:00"),
    transfer: z.boolean().default(false),
    gpsLatitude: z.number().optional().nullable(),
    gpsLongitude: z.number().optional().nullable(),
    gpsAccuracy: z.number().optional().nullable(),
    warrantyInMonth: z.number().int().optional().nullable(),
    customCategory: z.boolean().default(false),
  })
  .strict();
export type CreateRecordInput = z.infer<typeof CreateRecordInputSchema>;
