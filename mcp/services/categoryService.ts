import { callApi } from "../utils/api.js";
import type {
  ListCategoriesInput,
  GetCategoryInput,
  CreateCategoryInput,
} from "../schemas/categories.js";

export class CategoryService {
  constructor(private apiToken: string) {}

  async listCategories(input: ListCategoriesInput = {}) {
    const params = new URLSearchParams();
    if (input.page) params.set("page", String(input.page));
    if (input.limit) params.set("limit", String(input.limit));
    const qs = params.toString();
    return callApi(
      `/api/v1/categories${qs ? `?${qs}` : ""}`,
      this.apiToken,
    );
  }

  async getCategory(input: GetCategoryInput) {
    return callApi(`/api/v1/categories/${input.categoryId}`, this.apiToken);
  }

  async createCategory(input: CreateCategoryInput) {
    return callApi("/api/v1/categories", this.apiToken, {
      method: "POST",
      body: JSON.stringify(input),
    });
  }
}