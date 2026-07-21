import { z } from "zod";

const TimeoutSchema = z.coerce.number().int().min(1_000).max(60_000);

export class LiveAiConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "LiveAiConfigurationError";
  }
}

export type AiRuntimeConfig =
  | {
      enabled: false;
      model: "gpt-5.6-sol";
      timeoutMs: number;
    }
  | {
      enabled: true;
      apiKey: string;
      model: "gpt-5.6-sol";
      timeoutMs: number;
    };

export function readAiRuntimeConfig(
  environment: Readonly<Record<string, string | undefined>> = process.env,
): AiRuntimeConfig {
  const enabled = environment.LIVE_AI_ENABLED === "true";
  const model = environment.OPENAI_MODEL ?? "gpt-5.6-sol";
  if (model !== "gpt-5.6-sol") {
    throw new LiveAiConfigurationError(
      "GhostWell live mode requires the contracted gpt-5.6-sol model.",
    );
  }

  const timeoutResult = TimeoutSchema.safeParse(
    environment.OPENAI_TIMEOUT_MS ?? "20000",
  );
  if (!timeoutResult.success) {
    throw new LiveAiConfigurationError(
      "OPENAI_TIMEOUT_MS must be an integer from 1000 through 60000.",
    );
  }

  if (!enabled) {
    return { enabled: false, model, timeoutMs: timeoutResult.data };
  }

  const apiKey = environment.OPENAI_API_KEY?.trim();
  if (!apiKey) {
    throw new LiveAiConfigurationError(
      "OPENAI_API_KEY is required only when LIVE_AI_ENABLED=true.",
    );
  }

  return {
    enabled: true,
    apiKey,
    model,
    timeoutMs: timeoutResult.data,
  };
}
