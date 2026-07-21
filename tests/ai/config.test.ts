import { describe, expect, it } from "vitest";

import {
  LiveAiConfigurationError,
  readAiRuntimeConfig,
} from "../../src/server/ai/config";

describe("server-only AI runtime configuration", () => {
  it("keeps live mode disabled by default without requiring a key", () => {
    expect(readAiRuntimeConfig({})).toEqual({
      enabled: false,
      model: "gpt-5.6-sol",
      timeoutMs: 20_000,
    });
  });

  it("requires a server key when live mode is explicitly enabled", () => {
    expect(() => readAiRuntimeConfig({ LIVE_AI_ENABLED: "true" })).toThrow(
      LiveAiConfigurationError,
    );
  });

  it("accepts only the contracted GPT-5.6 model", () => {
    expect(() =>
      readAiRuntimeConfig({
        LIVE_AI_ENABLED: "true",
        OPENAI_API_KEY: "test-key",
        OPENAI_MODEL: "gpt-4o",
      }),
    ).toThrow(/gpt-5\.6-sol/i);
  });

  it("parses an enabled configuration without returning it from an API shape", () => {
    expect(
      readAiRuntimeConfig({
        LIVE_AI_ENABLED: "true",
        OPENAI_API_KEY: "test-key",
        OPENAI_MODEL: "gpt-5.6-sol",
        OPENAI_TIMEOUT_MS: "12500",
      }),
    ).toEqual({
      enabled: true,
      apiKey: "test-key",
      model: "gpt-5.6-sol",
      timeoutMs: 12_500,
    });
  });
});
