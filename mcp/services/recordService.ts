import { callApi } from "../utils/api.js";
import type {
  ListRecordsInput,
  GetRecordInput,
  CreateRecordInput,
} from "../schemas/records.js";

export class RecordService {
  constructor(private apiToken: string) {}

  async listRecords(input: ListRecordsInput = {}) {
    const params = new URLSearchParams();
    if (input.page) params.set("page", String(input.page));
    if (input.limit) params.set("limit", String(input.limit));
    const qs = params.toString();
    return callApi(
      `/api/v1/records${qs ? `?${qs}` : ""}`,
      this.apiToken,
    );
  }

  async getRecord(input: GetRecordInput) {
    return callApi(`/api/v1/records/${input.recordId}`, this.apiToken);
  }

  async createRecord(input: CreateRecordInput) {
    return callApi("/api/v1/records", this.apiToken, {
      method: "POST",
      body: JSON.stringify(input),
    });
  }
}