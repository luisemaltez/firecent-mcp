/**
 * Utilidades para formatear respuestas consistentes en todas las herramientas
 */

export type ToolResponse = {
  content: Array<{ type: "text"; text: string }>;
  isError?: boolean;
};

/**
 * Formatea una respuesta exitosa
 */
export function successResponse(data: unknown): ToolResponse {
  return {
    content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
  };
}

/**
 * Formatea una respuesta de error
 */
export function errorResponse(error: unknown): ToolResponse {
  const message = error instanceof Error ? error.message : String(error);
  return {
    isError: true,
    content: [{ type: "text", text: `Error: ${message}` }],
  };
}

/**
 * Wrapper para ejecutar una operación con manejo de errores automático
 */
export async function withErrorHandling<T>(
  operation: () => Promise<T>,
): Promise<ToolResponse> {
  try {
    const data = await operation();
    return successResponse(data);
  } catch (error) {
    return errorResponse(error);
  }
}
