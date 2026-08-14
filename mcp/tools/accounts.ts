import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { AccountService } from "../services/accountService.js";
import { withErrorHandling } from "../utils/response.js";
import {
  ListAccountsInputSchema,
  GetAccountInputSchema,
  ListAccountRecordsInputSchema,
  CreateAccountInputSchema,
} from "../schemas/accounts.js";

export function registerAccountTools(server: McpServer, apiToken: string) {
  const service = new AccountService(apiToken);

  // List accounts
  server.registerTool(
    "firecent_list_accounts",
    {
      title: "List Accounts",
      description: "Obtiene una lista paginada de todas las cuentas de la organización",
      inputSchema: ListAccountsInputSchema,
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
      },
    },
    async (args) => {
      return withErrorHandling(() => service.listAccounts(args));
    }
  );

  // Get account
  server.registerTool(
    "firecent_get_account",
    {
      title: "Get Account",
      description: "Obtiene los detalles de una cuenta específica por su ID",
      inputSchema: GetAccountInputSchema,
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
      },
    },
    async (args) => {
      return withErrorHandling(() => service.getAccount(args));
    }
  );

  // List account records
  server.registerTool(
    "firecent_list_account_records",
    {
      title: "List Account Records",
      description: "Obtiene los registros (transacciones) asociados a una cuenta específica",
      inputSchema: ListAccountRecordsInputSchema,
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
        idempotentHint: true,
      },
    },
    async (args) => {
      return withErrorHandling(() => service.listAccountRecords(args));
    }
  );

  // Create account
  server.registerTool(
    "firecent_create_account",
    {
      title: "Create Account",
      description: "Crea una nueva cuenta en la organización",
      inputSchema: CreateAccountInputSchema,
      annotations: {
        readOnlyHint: false,
        destructiveHint: false,
        idempotentHint: false,
      },
    },
    async (args) => {
      return withErrorHandling(() => service.createAccount(args));
    }
  );
}