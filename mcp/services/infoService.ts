import { callApi } from "../utils/api.js";
import type { InfoInput } from "../schemas/info.js";

export class InfoService {
  constructor(private apiToken: string) {}

  async getInfo(input: InfoInput = {}) {
    return callApi("/api/v1/info", this.apiToken);
  }
}