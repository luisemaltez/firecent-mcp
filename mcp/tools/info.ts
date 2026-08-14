import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { InfoService } from "../services/infoService.js";
import { withErrorHandling } from "../utils/response.js";
import { InfoInputSchema } from "../schemas/info.js";

export function registerInfoTools(server: McpServer, apiToken: string) {
  const service = new InfoService(apiToken);

  server.registerTool(
    "firecent_info",
    {
      title: "Firecent Info",
      description: "Valida el API key y retorna información de la organización y permisos",
      inputSchema: InfoInputSchema,
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
      },
    },
    async (args) => {
      return withErrorHandling(() => service.getInfo(args));
    }
  );
}