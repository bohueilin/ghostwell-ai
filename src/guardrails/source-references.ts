export interface SourceReference {
  sourceId: string;
}

export function assertKnownSourceReferences(
  references: readonly SourceReference[],
  knownSourceIds: readonly string[],
): void {
  if (knownSourceIds.length === 0) {
    throw new Error("Server source envelope must not be empty.");
  }

  const knownSources = new Set(knownSourceIds);
  if (knownSources.size !== knownSourceIds.length) {
    throw new Error("Server source envelope IDs must be unique.");
  }

  const unknownSources = references
    .map(({ sourceId }) => sourceId)
    .filter((sourceId) => !knownSources.has(sourceId));
  if (unknownSources.length > 0) {
    throw new Error(
      `Unknown source reference blocked: ${[...new Set(unknownSources)].join(", ")}`,
    );
  }
}
