import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { RecordService } from "../services/recordService.js";
import { withErrorHandling } from "../utils/response.js";
import {
  ListRecordsInputSchema,
  GetRecordInputSchema,
  CreateRecordInputSchema,
} from "../schemas/records.js";

export function registerRecordTools(server: McpServer, apiToken: string) {
  const service = new RecordService(apiToken);

  // List records
  server.registerTool(
    "firecent_list_records",
    {
      title: "List Records",
      description: "Obtiene una lista paginada de todos los registros (transacciones)",
      inputSchema: ListRecordsInputSchema,
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
      },
    },
    async (args) => {
      return withErrorHandling(() => service.listRecords(args));
    }
  );

  // Get record
  server.registerTool(
    "firecent_get_record",
    {
      title: "Get Record",
      description: "Obtiene los detalles de un registro específico por su ID",
      inputSchema: GetRecordInputSchema,
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
      },
    },
    async (args) => {
      return withErrorHandling(() => service.getRecord(args));
    }
  );

  // Create record
  server.registerTool(
    "firecent_create_record",
    {
      title: "Create Record",
      description: "Crea un nuevo registro (gasto, ingreso o transferencia)",
      inputSchema: CreateRecordInputSchema,
      annotations: {
        readOnlyHint: false,
        destructiveHint: false,
        idempotentHint: false,
      },
    },
    async (args) => {
      return withErrorHandling(() => service.createRecord(args));
    }
  );
}