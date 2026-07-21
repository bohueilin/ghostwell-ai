import {
  PublicCaseSchema,
  PublicCaseSummarySchema,
  ServerCaseSchema,
} from "./schemas";
import type { PublicCase, PublicCaseSummary } from "./types";

export function toPublicCase(input: unknown): PublicCase {
  const serverCase = ServerCaseSchema.parse(input);

  return PublicCaseSchema.parse({
    id: serverCase.id,
    title: serverCase.title,
    summary: serverCase.summary,
    archetype: serverCase.archetype,
    publicLocation: serverCase.publicLocation,
    provenance: serverCase.provenance,
    assets: serverCase.assets,
  });
}

export function toPublicCaseSummary(input: unknown): PublicCaseSummary {
  const publicCase = PublicCaseSchema.parse(input);

  return PublicCaseSummarySchema.parse({
    id: publicCase.id,
    title: publicCase.title,
    summary: publicCase.summary,
    archetype: publicCase.archetype,
    publicLocation: publicCase.publicLocation,
  });
}
