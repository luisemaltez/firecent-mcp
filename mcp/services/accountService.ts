import { callApi } from "../utils/api.js";
import type {
  ListAccountsInput,
  GetAccountInput,
  ListAccountRecordsInput,
  CreateAccountInput,
} from "../schemas/accounts.js";

export class AccountService {
  constructor(private apiToken: string) {}

  async listAccounts(input: ListAccountsInput = {}) {
    const params = new URLSearchParams();
    if (input.page) params.set("page", String(input.page));
    if (input.limit) params.set("limit", String(input.limit));
    if (input.select) params.set("select", input.select);
    const qs = params.toString();
    return callApi(
      `/api/v1/accounts${qs ? `?${qs}` : ""}`,
      this.apiToken,
    );
  }

  async getAccount(input: GetAccountInput) {
    return callApi(`/api/v1/accounts/${input.accId}`, this.apiToken);
  }

  async listAccountRecords(input: ListAccountRecordsInput) {
    const params = new URLSearchParams();
    if (input.page) params.set("page", String(input.page));
    if (input.limit) params.set("limit", String(input.limit));
    const qs = params.toString();
    return callApi(
      `/api/v1/accounts/${input.accId}/records${qs ? `?${qs}` : ""}`,
      this.apiToken,
    );
  }

  async createAccount(input: CreateAccountInput) {
    return callApi("/api/v1/accounts", this.apiToken, {
      method: "POST",
      body: JSON.stringify(input),
    });
  }
}
