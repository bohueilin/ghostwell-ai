import { describe, expect, it } from "vitest";
import {
  PRESENTATION_CHAPTERS,
  TOTAL_PRESENTATION_MS,
  getActivePresentationElapsed,
  getChapterStart,
  getPresentationState,
} from "../../components/presentation/timeline";

describe("the deliberate ninety-second presentation timeline", () => {
  it("uses the exact eight chapter names and boundaries", () => {
    expect(PRESENTATION_CHAPTERS).toEqual([
      { startMs: 0, endMs: 8_000, title: "The forgotten record" },
      { startMs: 8_000, endMs: 18_000, title: "Historical evidence" },
      { startMs: 18_000, endMs: 28_000, title: "Aerial evidence" },
      { startMs: 28_000, endMs: 38_000, title: "Registry check" },
      { startMs: 38_000, endMs: 50_000, title: "Skeptic challenge" },
      { startMs: 50_000, endMs: 64_000, title: "Policy gate" },
      { startMs: 64_000, endMs: 76_000, title: "Human authorization" },
      { startMs: 76_000, endMs: 90_000, title: "Trace and outcome" },
    ]);
    expect(TOTAL_PRESENTATION_MS).toBe(90_000);
  });

  it("selects every exact chapter boundary", () => {
    expect(getPresentationState(0).chapterIndex).toBe(0);
    expect(getPresentationState(7_999).chapterIndex).toBe(0);
    expect(getPresentationState(8_000).chapterIndex).toBe(1);
    expect(getPresentationState(18_000).chapterIndex).toBe(2);
    expect(getPresentationState(28_000).chapterIndex).toBe(3);
    expect(getPresentationState(38_000).chapterIndex).toBe(4);
    expect(getPresentationState(50_000).chapterIndex).toBe(5);
    expect(getPresentationState(64_000).chapterIndex).toBe(6);
    expect(getPresentationState(76_000).chapterIndex).toBe(7);
    expect(getPresentationState(90_000).complete).toBe(true);
    expect(getPresentationState(120_000).totalProgress).toBe(1);
  });

  it("clamps invalid elapsed values and chapter indices safely", () => {
    expect(getPresentationState(-1)).toMatchObject({
      chapterIndex: 0,
      chapterElapsedMs: 0,
      chapterProgress: 0,
      totalProgress: 0,
      complete: false,
    });
    expect(getPresentationState(Number.NaN).chapterIndex).toBe(0);
    expect(getPresentationState(Number.NEGATIVE_INFINITY).totalProgress).toBe(
      0,
    );
    expect(getPresentationState(Number.POSITIVE_INFINITY).complete).toBe(true);
    expect(getChapterStart(-2)).toBe(0);
    expect(getChapterStart(Number.NaN)).toBe(0);
    expect(getChapterStart(99)).toBe(76_000);
  });

  it("computes intra-chapter and total progress from the selected boundary", () => {
    expect(getPresentationState(13_000)).toEqual({
      chapterIndex: 1,
      chapterElapsedMs: 5_000,
      chapterProgress: 0.5,
      totalProgress: 13_000 / 90_000,
      complete: false,
    });
    expect(getPresentationState(90_000)).toEqual({
      chapterIndex: 7,
      chapterElapsedMs: 14_000,
      chapterProgress: 1,
      totalProgress: 1,
      complete: true,
    });
  });

  it("advances only by monotonic active time and retains paused elapsed", () => {
    expect(getActivePresentationElapsed(12_345, 1_000, 1_000)).toBe(12_345);
    expect(getActivePresentationElapsed(12_345, 1_000, 1_750)).toBe(13_095);
    expect(getActivePresentationElapsed(12_345, 2_000, 1_500)).toBe(12_345);
    expect(getActivePresentationElapsed(89_900, 1_000, 9_000)).toBe(90_000);
  });
});
