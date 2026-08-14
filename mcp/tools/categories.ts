import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { CategoryService } from "../services/categoryService.js";
import { withErrorHandling } from "../utils/response.js";
import {
  ListCategoriesInputSchema,
  GetCategoryInputSchema,
  CreateCategoryInputSchema,
} from "../schemas/categories.js";

export function registerCategoryTools(server: McpServer, apiToken: string) {
  const service = new CategoryService(apiToken);

  // List categories
  server.registerTool(
    "firecent_list_categories",
    {
      title: "List Categories",
      description: "Obtiene una lista paginada de todas las categorías de la organización",
      inputSchema: ListCategoriesInputSchema,
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
      },
    },
    async (args) => {
      return withErrorHandling(() => service.listCategories(args));
    }
  );

  // Get category
  server.registerTool(
    "firecent_get_category",
    {
      title: "Get Category",
      description: "Obtiene los detalles de una categoría específica por su ID",
      inputSchema: GetCategoryInputSchema,
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
      },
    },
    async (args) => {
      return withErrorHandling(() => service.getCategory(args));
    }
  );

  // Create category
  server.registerTool(
    "firecent_create_category",
    {
      title: "Create Category",
      description: "Crea una nueva categoría en la organización",
      inputSchema: CreateCategoryInputSchema,
      annotations: {
        readOnlyHint: false,
        destructiveHint: false,
        idempotentHint: false,
      },
    },
    async (args) => {
      return withErrorHandling(() => service.createCategory(args));
    }
  );
}