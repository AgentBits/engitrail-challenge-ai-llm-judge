// A small, finished client for the model endpoint (Messages API format). You don't need to change it.
//   POST {baseUrl}/v1/messages with x-api-key, anthropic-version and content-type headers.

export const API_VERSION = "2023-06-01";
export const DEFAULT_MODEL = "claude-haiku-5-5";
export const DEFAULT_MAX_TOKENS = 512;

export interface ModelOptions {
  baseUrl: string;
  apiKey: string;
  model?: string;
  maxTokens?: number;
}

/** One call: a system prompt, one user message and, optionally, a temperature. */
export interface ModelRequest {
  system: string;
  user: string;
  temperature?: number;
}

/** The endpoint answered with an error, or couldn't be reached. */
export class ModelError extends Error {
  /** The HTTP status, when the endpoint answered. */
  readonly status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "ModelError";
    this.status = status;
  }
}

/** Sends one request and returns the text of the reply. */
export async function callModel(request: ModelRequest, options: ModelOptions): Promise<string> {
  const body: Record<string, unknown> = {
    model: options.model ?? DEFAULT_MODEL,
    max_tokens: options.maxTokens ?? DEFAULT_MAX_TOKENS,
    system: request.system,
    messages: [{ role: "user", content: request.user }],
  };
  if (request.temperature !== undefined) body.temperature = request.temperature;

  let response: Response;
  try {
    response = await fetch(`${options.baseUrl.replace(/\/+$/, "")}/v1/messages`, {
      method: "POST",
      headers: {
        "x-api-key": options.apiKey,
        "anthropic-version": API_VERSION,
        "content-type": "application/json",
      },
      body: JSON.stringify(body),
    });
  } catch {
    throw new ModelError("Couldn't reach the model endpoint.");
  }
  const json = (await response.json().catch(() => undefined)) as
    { content?: Array<{ type?: string; text?: string }>; error?: { message?: string } } | undefined;
  if (!response.ok)
    throw new ModelError(
      json?.error?.message ?? `The endpoint answered ${response.status}.`,
      response.status,
    );
  return (json?.content ?? [])
    .filter((b) => b.type === "text" && typeof b.text === "string")
    .map((b) => b.text)
    .join("");
}
