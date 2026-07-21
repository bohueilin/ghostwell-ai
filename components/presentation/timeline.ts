export const PRESENTATION_CHAPTERS = [
  { startMs: 0, endMs: 8_000, title: "The forgotten record" },
  { startMs: 8_000, endMs: 18_000, title: "Historical evidence" },
  { startMs: 18_000, endMs: 28_000, title: "Aerial evidence" },
  { startMs: 28_000, endMs: 38_000, title: "Registry check" },
  { startMs: 38_000, endMs: 50_000, title: "Skeptic challenge" },
  { startMs: 50_000, endMs: 64_000, title: "Policy gate" },
  { startMs: 64_000, endMs: 76_000, title: "Human authorization" },
  { startMs: 76_000, endMs: 90_000, title: "Trace and outcome" },
] as const;

export const TOTAL_PRESENTATION_MS = 90_000;

export type PresentationState = {
  readonly chapterIndex: number;
  readonly chapterElapsedMs: number;
  readonly chapterProgress: number;
  readonly totalProgress: number;
  readonly complete: boolean;
};

const clampElapsed = (elapsedMs: number): number => {
  if (Number.isNaN(elapsedMs) || elapsedMs === Number.NEGATIVE_INFINITY) {
    return 0;
  }
  if (elapsedMs === Number.POSITIVE_INFINITY) return TOTAL_PRESENTATION_MS;
  return Math.min(TOTAL_PRESENTATION_MS, Math.max(0, elapsedMs));
};

export function getChapterStart(index: number): number {
  const safeIndex = Number.isFinite(index)
    ? Math.min(PRESENTATION_CHAPTERS.length - 1, Math.max(0, Math.trunc(index)))
    : 0;
  return PRESENTATION_CHAPTERS[safeIndex].startMs;
}

export function getPresentationState(elapsedMs: number): PresentationState {
  const elapsed = clampElapsed(elapsedMs);
  const complete = elapsed === TOTAL_PRESENTATION_MS;
  const chapterIndex = complete
    ? PRESENTATION_CHAPTERS.length - 1
    : PRESENTATION_CHAPTERS.findIndex(
        ({ startMs, endMs }) => elapsed >= startMs && elapsed < endMs,
      );
  const chapter = PRESENTATION_CHAPTERS[chapterIndex];
  const chapterElapsedMs = elapsed - chapter.startMs;
  const chapterProgress = chapterElapsedMs / (chapter.endMs - chapter.startMs);

  return {
    chapterIndex,
    chapterElapsedMs,
    chapterProgress,
    totalProgress: elapsed / TOTAL_PRESENTATION_MS,
    complete,
  };
}

export function getActivePresentationElapsed(
  elapsedAtStartMs: number,
  startedAtMs: number,
  nowMs: number,
): number {
  const elapsedAtStart = clampElapsed(elapsedAtStartMs);
  const activeDelta = Math.max(0, nowMs - startedAtMs);
  return clampElapsed(elapsedAtStart + activeDelta);
}
