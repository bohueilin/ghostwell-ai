import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod";
import type { z } from "zod";

export type LiveAgentName =
  "map_archaeologist" | "aerial_analyst" | "skeptic" | "mission_brief";

export interface SafeTokenUsage {
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
}

export interface LiveStructuredRequest {
  agent: LiveAgentName;
  runId: string;
  model: "gpt-5.6-sol";
  instructions: string;
  inputText: string;
  imageUrl?: string;
  schema: z.ZodType<unknown>;
  schemaName: string;
  attempt: "initial" | "repair";
  signal: AbortSignal;
}

export interface LiveTransportResult {
  output: unknown;
  model: string;
  responseId?: string;
  requestId?: string;
  usage?: SafeTokenUsage;
}

export interface LiveTransport {
  generate(request: LiveStructuredRequest): Promise<LiveTransportResult>;
}

function extractRequestId(value: unknown): string | undefined {
  if (typeof value !== "object" || value === null) return undefined;
  const record = value as Record<string, unknown>;
  return typeof record._request_id === "string"
    ? record._request_id
    : undefined;
}

/** Server-only typed Responses API adapter. It never returns prompts or reasoning. */
export class OpenAiResponsesTransport implements LiveTransport {
  readonly #client: OpenAI;

  constructor(apiKey: string) {
    this.#client = new OpenAI({ apiKey });
  }

  async generate(request: LiveStructuredRequest): Promise<LiveTransportResult> {
    const content: Array<
      | { type: "input_text"; text: string }
      | {
          type: "input_image";
          image_url: string;
          detail: "high";
        }
    > = [{ type: "input_text", text: request.inputText }];
    if (request.imageUrl !== undefined) {
      content.push({
        type: "input_image",
        image_url: request.imageUrl,
        detail: "high",
      });
    }

    const response = await this.#client.responses.parse(
      {
        model: request.model,
        instructions: request.instructions,
        input: [{ role: "user", content }],
        text: {
          format: zodTextFormat(request.schema, request.schemaName),
        },
        store: false,
      },
      { signal: request.signal },
    );

    return {
      output: response.output_parsed,
      model: response.model,
      responseId: response.id,
      requestId: extractRequestId(response),
      usage:
        response.usage === undefined
          ? undefined
          : {
              inputTokens: response.usage.input_tokens,
              outputTokens: response.usage.output_tokens,
              totalTokens: response.usage.total_tokens,
            },
    };
  }
}
