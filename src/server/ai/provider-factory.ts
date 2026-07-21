import type { AiProvider } from "../../domain/services";
import { RecordedAiProvider } from "../recorded/provider";

export type ProviderFactoryInput =
  { mode: "recorded"; caseId: string } | { mode: "live"; caseId: string };

export interface ProviderFactoryDependencies {
  createLiveProvider?: (caseId: string) => AiProvider;
}

export function createAiProvider(
  input: ProviderFactoryInput,
  dependencies: ProviderFactoryDependencies = {},
): AiProvider {
  if (input.mode === "recorded") {
    return new RecordedAiProvider(input.caseId);
  }

  if (dependencies.createLiveProvider === undefined) {
    throw new Error(
      "Live provider construction requires server runtime configuration.",
    );
  }
  return dependencies.createLiveProvider(input.caseId);
}
