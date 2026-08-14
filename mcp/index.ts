import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import {
  createServer,
  type IncomingMessage,
  type ServerResponse,
} from "node:http";

import { registerAccountTools } from "./tools/accounts.js";
import { registerCategoryTools } from "./tools/categories.js";
import { registerInfoTools } from "./tools/info.js";
import { registerRecordTools } from "./tools/records.js";

function buildMcpServer(apiToken: string) {
  const server = new McpServer({
    name: "Firecent API",
    version: "1.0.0",
    description:
      "API para gestionar finanzas personales — cuentas, transacciones, categorías y consultas",
  });

  registerAccountTools(server, apiToken);
  registerCategoryTools(server, apiToken);
  registerInfoTools(server, apiToken);
  registerRecordTools(server, apiToken);

  return server;
}

function createHtmlResponse(): string {
  return `
<html>
  <head>
    <title>Firecent MCP Server</title>
    <style>
      body { font-family: system-ui, sans-serif; margin: 40px; }
      .status-ok { color: #22c55e; font-weight: bold; }
      .endpoint { font-family: monospace; background: #f3f4f6; padding: 2px 6px; border-radius: 4px; }
    </style>
  </head>
  <body>
    <h1>🚀 Firecent MCP Server</h1>
    <p>Estado: <span class="status-ok">Activo</span></p>
    <p>Endpoint MCP: <span class="endpoint">/mcp</span></p>
    <p>El servidor está listo para aceptar conexiones MCP.</p>
    <p>Los agentes de IA deben conectarse a este endpoint con un header <code>Authorization: Bearer <token></code>.</p>
    <hr>
    <p><small>Firecent MCP Server v1.0.0 — Herramientas disponibles:</small></p>
    <ul>
      <li>firecent_info</li>
      <li>firecent_list_accounts</li>
      <li>firecent_get_account</li>
      <li>firecent_list_records</li>
      <li>firecent_get_record</li>
      <li>firecent_list_account_records</li>
      <li>firecent_list_categories</li>
      <li>firecent_get_category</li>
      <li>firecent_query</li>
      <li>firecent_create_record</li>
      <li>firecent_create_account</li>
      <li>firecent_create_category</li>
    </ul>
  </body>
</html>
`.trim();
}

function createServer() {
  const httpServer = createServer(
    async (req: IncomingMessage, res: ServerResponse) => {
      // Normalize URL
      const url = req.url ?? "/";

      // Health check endpoint
      if (url === "/" || url === "") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(createHtmlResponse());
        return;
      }

      // MCP endpoint
      if (url === "/mcp") {
        const authHeader = req.headers["authorization"];
        const apiToken = authHeader
          ?.toString()
          .replace(/^Bearer\s+/i, "")
          .trim();

        if (!apiToken) {
          res.writeHead(401, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "Missing Authorization header" }));
          return;
        }

        try {
          const server = buildMcpServer(apiToken);
          const transport = new StreamableHTTPServerTransport({
            // Allow sessionIdGenerator to be undefined for simplicity
            // sessionIdGenerator: undefined,
          });

          await server.connect(transport);
          await transport.handleRequest(req, res);
          return;
        } catch (err) {
          console.error("MCP error:", err);
          res.writeHead(500, { "Content-Type": "application/json" });
          res.end(
            JSON.stringify({
              error: String(err),
            })
          );
          return;
        }
      }

      // Not found
      res.writeHead(404);
      res.end("Not Found");
      return;
    }
  );

  return httpServer;
}

// Start server
const port = Number(process.env.PORT) || 3000;
const host = process.env.HOST || "0.0.0.0";

const server = createServer();

server.listen(port, host, () => {
  console.log(`🚀 Firecent MCP Server corriendo en http://${host}:${port}`);
  console.log(`   Health check: GET http://${host}:${port}/`);
  console.log(`   MCP endpoint: POST http://${host}:${port}/mcp`);
  console.log(`   Requiere header: Authorization: Bearer <api-token>`);
});