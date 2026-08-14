import { z } from "zod";

export const API_URL = process.env.API_URL;

export async function callApi(
  path: string,
  apiToken: string,
  options: RequestInit = {},
) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "x-api-key": apiToken,
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
  return res.json();
}

// ===== Enums shared across services =====

export const AccountTypeEnum = z.enum([
  "GENERAL",
  "BANK",
  "SAVINGS_ACCOUNT",
  "CHECKING_ACCOUNT",
  "CASH",
  "CREDIT_CARD",
]);

export const RecordTypeEnum = z.enum([
  "EXPENSE",
  "INCOME",
  "TRANSFER",
]);

export const PaymentTypeEnum = z.enum([
  "CASH",
  "CREDIT_CARD",
  "WEB_PAYMENT",
]);

export const PaymentDayTypeEnum = z.enum([
  "MONTHLY_DAY",
  "EVERY_X_DAYS",
]);

export const DisplayCreditModeEnum = z.enum([
  "CREDIT_BALANCE",
  "AVAILABLE_CREDIT",
]);
