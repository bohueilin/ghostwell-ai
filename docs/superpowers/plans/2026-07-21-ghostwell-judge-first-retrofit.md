# GhostWell AI Judge-First Retrofit Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Produce a judge-first GhostWell candidate that is immediately understandable, preserves every safety and authorization boundary, adds a deliberate 90-second proof path and safe worked case, completes answer-engine discovery and V2 media artifacts, and earns an evidence-backed deploy-or-retain decision.

**Architecture:** Preserve the existing Next.js/Vinext application and deterministic runtime. Add one canonical P0 copy module, bounded homepage components, a pure monotonic presentation timeline, a server-resolved mission view for the dossier, and a P1 discovery module that reuses the locked copy. Generate media derivatives and release reports through deterministic scripts, then validate the exact SHA on an isolated candidate URL before any public replacement.

**Tech Stack:** Next.js 16, React 19, TypeScript 5.9, Vinext/Vite, Vitest, Playwright, Zod, Sharp 0.34.5 from the locked dependency graph, ffmpeg/ffprobe, OpenAI Sites.

## Global Constraints

- Immutable fallback: `66d6540476bf8f4105db77b29c91bf2df3a8105c` (`build-week-2026-release`).
- Work only on `improve/judge-first-retrofit` in `.worktrees/judge-first-retrofit`.
- Do not rerun `03_SOL_AUTONOMOUS_MASTER_PROMPT.md` or restart the original build.
- Do not alter deterministic policy thresholds, the exact strongest disposition `FIELD_VERIFICATION_RECOMMENDED`, location redaction, mode labeling, or server authorization.
- Homepage copy is locked verbatim in `docs/superpowers/specs/2026-07-21-ghostwell-judge-first-retrofit-design.md` section 5.
- `Specialists verify` means evidence/source-integrity verification, not physical-site truth; `Policy decides` means machine disposition only, not authorization.
- The secondary CTA is exactly `View a worked case`; no `real case` language may appear.
- Public cases are synthetic and generalized; no operational coordinates or directions may appear.
- `/present` never displays a completed authorization, approval identity, authority source, or mission without a bound server event; this public tour remains unapproved.
- `CaseDossier` may reveal gated content only from a typed server-resolved mission view, never a URL/client boolean.
- P0 homepage, tour, worked case, and regression/visual QA complete before P1 discovery work.
- A V2 MP4 is conditional on a natural human recording and auditable A/B superiority; V1 remains the fallback.
- Every product behavior follows red-green-refactor with the expected failure observed first.
- No new runtime dependency is allowed.
- Missing release evidence is a failure; the candidate never uses `ACCEPTED DEADLINE RISK`.
- Public deployment remains at the immutable baseline unless the exact candidate passes every required gate.

---

### Task 1: P0 locked copy, cinematic hero assets, and first-viewport homepage

**Files:**

- Create: `src/content/product-copy.ts`
- Create: `components/home/CinematicHero.tsx`
- Create: `components/home/OperatingModel.tsx`
- Create: `components/home/WorkedCasePreview.tsx`
- Create: `scripts/assets/build-judge-hero.mjs`
- Create: `visuals/ghostwell-cinematic-hero-v1.png` (verified binary copy)
- Create: `public/visuals/ghostwell-cinematic-hero-wide-v1.avif`
- Create: `public/visuals/ghostwell-cinematic-hero-wide-v1.webp`
- Create: `public/visuals/ghostwell-cinematic-hero-mobile-v1.avif`
- Create: `public/visuals/ghostwell-cinematic-hero-mobile-v1.webp`
- Create: `public/visuals/ghostwell-cinematic-hero-fallback-v1.png`
- Modify: `app/page.tsx`
- Modify: `app/globals.css`
- Modify: `components/navigation/SiteHeader.tsx`
- Modify: `package.json`
- Modify: `tests/ui/copy-contract.test.ts`
- Modify: `tests/ui/visual-acceptance-contract.test.ts`
- Modify: `tests/rendered-html.test.mjs`
- Modify: `tests/e2e/presentation-layout.spec.ts`

**Interfaces:**

- Produces `PRODUCT_COPY` with `eyebrow`, `headline`, `definition`, `trustLine`, `primaryCta`, `secondaryCta`, `disclosure`, and `conceptualLabel` readonly fields.
- Produces `CinematicHero`, `OperatingModel`, and `WorkedCasePreview` server components with no client state.
- Produces reproducible responsive assets consumed by `CinematicHero` through `<picture>`.
- Preserves `/investigate` as the full product surface while `/present` becomes the primary judge route.

- [ ] **Step 1: Write failing homepage copy and asset-contract tests**

Add exact assertions before copying or generating any asset:

```ts
expect(homepage).toContain("AI EVIDENCE SYSTEM FOR ORPHAN-WELL REVIEW");
expect(homepage).toContain("Find what the map forgot.");
expect(homepage).toContain(
  "GhostWell reconciles historical maps, aerial imagery, and public records to help infrastructure teams prioritize safe field verification.",
);
expect(homepage).toContain(
  "Model proposes. Specialists verify. Policy decides. Humans authorize. Trace proves.",
);
expect(homepage).toContain("Start the 90-second tour");
expect(homepage).toContain("View a worked case");
expect(homepage).toContain(
  "Synthetic, generalized demonstration. No operational location disclosed.",
);
expect(homepage).toContain("Conceptual illustration — not site evidence.");
expect(homepage).not.toContain("See a real case");
```

Add filesystem assertions for all five checked-in hero outputs and parse the AVIF/WebP metadata through Sharp to assert 1600×900 and 1200×900 dimensions.

- [ ] **Step 2: Run the focused tests and verify RED**

Run:

```bash
npm test -- tests/ui/copy-contract.test.ts tests/ui/visual-acceptance-contract.test.ts
```

Expected: failures for missing locked copy, missing conceptual label, missing `View a worked case`, and missing derivative files.

- [ ] **Step 3: Add the canonical P0 copy module**

Create:

```ts
export const PRODUCT_COPY = {
  eyebrow: "AI EVIDENCE SYSTEM FOR ORPHAN-WELL REVIEW",
  headline: "Find what the map forgot.",
  definition:
    "GhostWell reconciles historical maps, aerial imagery, and public records to help infrastructure teams prioritize safe field verification.",
  trustLine:
    "Model proposes. Specialists verify. Policy decides. Humans authorize. Trace proves.",
  primaryCta: "Start the 90-second tour",
  secondaryCta: "View a worked case",
  disclosure:
    "Synthetic, generalized demonstration. No operational location disclosed.",
  conceptualLabel: "Conceptual illustration — not site evidence.",
} as const;
```

- [ ] **Step 4: Create the deterministic image script and verify the source checksum**

The script must:

```js
import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const EXPECTED_SHA =
  "f12485bba26a98ebf34c92970aac4bbe285838dd7d52c23f1d62f18e4e42f738";
const source = process.argv[2];
if (!source) throw new Error("Pass the absolute owner-supplied PNG path.");
const bytes = await readFile(source);
const actual = createHash("sha256").update(bytes).digest("hex");
if (actual !== EXPECTED_SHA) throw new Error(`Unexpected hero SHA: ${actual}`);
await mkdir("visuals", { recursive: true });
await mkdir("public/visuals", { recursive: true });
await copyFile(source, "visuals/ghostwell-cinematic-hero-v1.png");
await copyFile(
  source,
  "public/visuals/ghostwell-cinematic-hero-fallback-v1.png",
);
await sharp(bytes)
  .resize(1600, 900, { fit: "fill" })
  .avif({ quality: 58, effort: 6 })
  .toFile("public/visuals/ghostwell-cinematic-hero-wide-v1.avif");
await sharp(bytes)
  .resize(1600, 900, { fit: "fill" })
  .webp({ quality: 82 })
  .toFile("public/visuals/ghostwell-cinematic-hero-wide-v1.webp");
const mobile = sharp(bytes).extract({
  left: 330,
  top: 0,
  width: 1255,
  height: 941,
});
await mobile
  .clone()
  .resize(1200, 900, { fit: "fill" })
  .avif({ quality: 58, effort: 6 })
  .toFile("public/visuals/ghostwell-cinematic-hero-mobile-v1.avif");
await mobile
  .clone()
  .resize(1200, 900, { fit: "fill" })
  .webp({ quality: 82 })
  .toFile("public/visuals/ghostwell-cinematic-hero-mobile-v1.webp");
for (const [file, max] of [
  ["public/visuals/ghostwell-cinematic-hero-wide-v1.avif", 500_000],
  ["public/visuals/ghostwell-cinematic-hero-wide-v1.webp", 800_000],
  ["public/visuals/ghostwell-cinematic-hero-mobile-v1.avif", 450_000],
  ["public/visuals/ghostwell-cinematic-hero-mobile-v1.webp", 700_000],
]) {
  if ((await stat(file)).size > max) throw new Error(`${file} exceeds ${max}`);
}
```

Add `"assets:hero": "node scripts/assets/build-judge-hero.mjs"` to `package.json`, then run:

```bash
npm run assets:hero -- /Users/bohueilin/Documents/GitHub/Ghostwell/Ghostwell_web.png
```

- [ ] **Step 5: Implement the cinematic hero and concise homepage sequence**

`CinematicHero` must render a `<picture>` with AVIF/WebP sources, an `<img>` PNG fallback, the locked copy, `/present` and `/case/gw-strong-candidate` CTAs, the conceptual label, and the disclosure. Use direct descriptive alt text:

```text
Conceptual illustration transitioning from a historical map into an aerial landscape with a highlighted evidence-review ring; it is not site evidence.
```

Keep the image visually dominant and free of dashboard widgets. `OperatingModel` uses the four steps from the design spec. `WorkedCasePreview` uses recorded synthetic case data, states `Recommendation is not authorization`, and routes to the direct worked case.

- [ ] **Step 6: Implement measurable responsive styling**

Use `object-position` values aligned to the two derivatives, a restrained linear scrim, and explicit 390×844 minimums: 44 px H1, 16 px definition, 11 px metadata, 44 px controls. Keep both CTAs visible and the evidence ring within the hero media box. Preserve 200% reflow with no horizontal scroll.

- [ ] **Step 7: Add and run browser geometry tests**

At 1440×1000 and 390×844, assert the locked content and both CTA boxes fall inside the viewport, the hero media is visible, the image uses the expected source/crop, each CTA is at least 44 px tall, and no elements overlap. At 195×422, assert reflow has no horizontal overflow.

Run:

```bash
npm test -- tests/ui/copy-contract.test.ts tests/ui/visual-acceptance-contract.test.ts
npm run test:e2e -- tests/e2e/presentation-layout.spec.ts
npm run test:rendered
```

Expected: all focused contracts pass.

- [ ] **Step 8: Commit Task 1**

```bash
git add app components/home components/navigation src/content scripts/assets visuals public/visuals package.json tests
git commit -m "feat: build judge-first cinematic homepage"
```

---

### Task 2: P0 monotonic 90-second presentation and safe authorization boundary

**Files:**

- Create: `components/presentation/timeline.ts`
- Create: `tests/ui/presentation-timeline.test.ts`
- Modify: `components/presentation/PresentationController.tsx`
- Modify: `components/investigation/TraceLedger.tsx`
- Modify: `app/globals.css`
- Modify: `tests/e2e/presentation-layout.spec.ts`
- Modify: `tests/rendered-html.test.mjs`

**Interfaces:**

- Produces `PRESENTATION_CHAPTERS`, `TOTAL_PRESENTATION_MS`, `getPresentationState(elapsedMs)`, and `getChapterStart(index)`.
- `getPresentationState` returns `{ chapterIndex, chapterElapsedMs, chapterProgress, totalProgress, complete }`.
- `PresentationController` owns one elapsed millisecond value and never infers authorization from stage position.
- `TraceLedger` gains an explicit safe preview state or the presentation uses a dedicated trace preview that cannot mark authorization complete.

- [ ] **Step 1: Write failing pure timeline tests**

Test exactly these boundaries:

```ts
expect(TOTAL_PRESENTATION_MS).toBe(90_000);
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
```

- [ ] **Step 2: Run timeline tests and verify RED**

```bash
npm test -- tests/ui/presentation-timeline.test.ts
```

Expected: module-not-found failure for the missing pure timeline.

- [ ] **Step 3: Implement the chapter table and pure helpers**

The chapter ranges and names are exact:

```ts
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
```

Clamp invalid elapsed values to `[0, 90_000]` and compute chapter progress from the selected chapter boundaries.

- [ ] **Step 4: Write failing presentation behavior and safety tests**

Add E2E/source contracts for:

- descriptive eight-stage buttons;
- visible elapsed/total progress;
- Play/Pause, Back, Next, Restart;
- direct selection pauses autoplay;
- pause/resume retains intra-stage elapsed position;
- page hiding pauses instead of skipping;
- reduced motion starts paused;
- keyboard shortcuts ignore focused controls and Space toggles only once;
- authorization stage remains unapproved;
- final trace does not mark authorize or mission complete;
- no approval identity, authority source, mission ID, or mission-linked event appears.

- [ ] **Step 5: Run focused behavior tests and verify RED**

```bash
npm run test:e2e -- tests/e2e/presentation-layout.spec.ts
npm test -- tests/ui/visual-acceptance-contract.test.ts
```

Expected: missing controls/stages, old seven-stage names, unsafe final approved trace, and uniform timer behavior fail.

- [ ] **Step 6: Rebuild `PresentationController` around monotonic elapsed time**

Use `performance.now()` only while playing, accumulate active deltas into `elapsedMs`, pause on `visibilitychange`, and use a 100 ms interval or animation frame only to refresh progress. Manual actions set elapsed to `getChapterStart(index)` and pause. Respect `matchMedia("(prefers-reduced-motion: reduce)")` on initial mount.

The eight visuals are:

1. cinematic problem/promise frame;
2. `EvidenceLens` focused historical;
3. `EvidenceLens` focused current;
4. deterministic registry finding;
5. Skeptic challenge;
6. `PolicyLedger`;
7. `HumanAuthorization gateReached approved={false}` with Recorded Demo boundary copy;
8. safe trace/outcome preview with authorization pending and no mission.

- [ ] **Step 7: Implement controls, focus rules, progress semantics, and responsive styling**

Use a `<progress max={90000} value={elapsedMs}>` or equivalent labelled progress. Buttons have explicit accessible names. Hide `.keyboard-legend` while playing. Do not globally intercept events from interactive or editable targets.

- [ ] **Step 8: Run and commit Task 2**

```bash
npm test -- tests/ui/presentation-timeline.test.ts tests/ui/visual-acceptance-contract.test.ts
npm run test:e2e -- tests/e2e/presentation-layout.spec.ts
npm run test:rendered
git add components/presentation components/investigation/TraceLedger.tsx app/globals.css tests
git commit -m "feat: deliver deliberate ninety-second tour"
```

---

### Task 3: P0 direct worked case with server-resolved mission gating

**Files:**

- Create: `components/case/PublicTracePreview.tsx`
- Create: `components/case/types.ts`
- Modify: `components/case/CaseDossier.tsx`
- Modify: `app/case/[id]/page.tsx`
- Modify: `app/globals.css`
- Modify: `tests/ui/case-data-integration.test.ts`
- Modify: `tests/ui/copy-contract.test.ts`
- Modify: `tests/ui/route-contract.test.ts`
- Modify: `tests/e2e/negative-path.spec.ts`
- Modify: `tests/e2e/recorded-flow.spec.ts`

**Interfaces:**

- Produces `AuthorizedMissionView = { caseId; runId; missionId; disposition; authoritySource: "recorded_demo" | "authenticated_reviewer" }` from server-validated mission state.
- `CaseDossier` accepts `authorizedMission: AuthorizedMissionView | null`, never `missionAuthorized: boolean`.
- `PublicTracePreview` renders source/specialist/registry/Skeptic/policy events only.

- [ ] **Step 1: Write failing direct-case and prop-contract tests**

Assert the direct case source contains:

```ts
expect(caseSource).toContain("Synthetic, generalized demonstration");
expect(caseSource).toContain("Recorded evidence chain");
expect(caseSource).toContain("Strongest alternative");
expect(caseSource).toContain("Recorded policy disposition");
expect(caseSource).toContain("Recommendation is not authorization");
expect(caseSource).toContain("Trace preview");
expect(caseSource).toContain("Run the governed investigation");
expect(caseSource).not.toContain("missionAuthorized?: boolean");
```

Add rendered/browser assertions that direct, forged, mismatched, and missing mission references show public proof plus `Mission brief locked`, no approval identity, no completed authorization, and no mission details.

- [ ] **Step 2: Run focused tests and verify RED**

```bash
npm test -- tests/ui/case-data-integration.test.ts tests/ui/copy-contract.test.ts tests/ui/route-contract.test.ts
npm run test:e2e -- tests/e2e/negative-path.spec.ts
```

Expected: missing worked-case proof and old boolean prop contract fail.

- [ ] **Step 3: Define the public-safe authorized mission view**

Create:

```ts
export type AuthorizedMissionView = {
  readonly caseId: string;
  readonly runId: string;
  readonly missionId: string;
  readonly disposition: "FIELD_VERIFICATION_RECOMMENDED";
  readonly authoritySource: "recorded_demo" | "authenticated_reviewer";
};
```

In the server page, call `readAuthorizedMission({ runId, missionId, caseId })`; on success derive the view from the validated result; on any error pass `null`. Do not accept disposition, identity, authority, or approval from query values.

- [ ] **Step 4: Implement always-visible recorded proof**

Use existing validated `CASES`, `SPECIALIST_FINDINGS`, and `POLICY_RULES`. Render evidence sources and limitations, deterministic registry relationship, Skeptic alternative, policy outcome, explicit authority boundary, and `PublicTracePreview`. Keep mission brief, authorization component, full mission trace, approval identity, and authority source inside the `authorizedMission !== null` branch.

`PublicTracePreview` uses only these labels:

```ts
[
  "Historical source inspected",
  "Aerial source inspected",
  "Registry relationship computed",
  "Skeptic challenge recorded",
  "Policy disposition recorded",
];
```

- [ ] **Step 5: Run focused and negative-path tests**

```bash
npm test -- tests/ui/case-data-integration.test.ts tests/ui/copy-contract.test.ts tests/ui/route-contract.test.ts tests/api/missions-route.test.ts
npm run test:e2e -- tests/e2e/negative-path.spec.ts tests/e2e/recorded-flow.spec.ts
```

Expected: direct and forged routes remain locked; a real server-generated Recorded Demo run can still open the authorized mission dossier.

- [ ] **Step 6: Commit Task 3**

```bash
git add app/case components/case app/globals.css tests
git commit -m "feat: expose safe worked-case proof"
```

---

### Task 4: P0 regression and independent visual gate

**Files:**

- Create: `docs/visual-reviews/round-4/manifest.md`
- Create: `docs/visual-reviews/round-4/review.md`
- Create: `docs/visual-reviews/round-4/*.png`
- Modify: `docs/VISUAL_QA.md`
- Modify: P0 source/tests only when the independent review returns a concrete defect

**Interfaces:**

- Uses immutable Round 3 screenshots as before evidence.
- Produces matched Round 4 after screenshots and a score using the unchanged `09_VISUAL_CRITIQUE_SCORECARD.md` rubric.
- Produces a P0/P1/P2 defect ledger. All P0 and all release-blocking P1 defects are resolved and recaptured.

- [ ] **Step 1: Run the full P0 automated gate**

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run test:rendered
npm run build
```

Expected: all commands exit 0 before screenshots.

- [ ] **Step 2: Capture matched local-production screenshots**

Use the in-app browser against the production build and capture:

- homepage 1440×1000, 390×844, and 195×422 reflow;
- presentation 1280×720 at opening, registry, policy, authorization, and trace stages;
- worked case 1440×1000 and 390×844;
- homepage, presentation, and worked-case 200% reflow evidence.

Record the candidate SHA, URL, viewport, route/state, and file SHA-256 in `manifest.md`.

- [ ] **Step 3: Dispatch an independent visual critic**

The critic reads the canonical rubric, Round 3 review, before images, Round 4 manifest, and after images. It returns numeric category scores, overall score, and P0/P1/P2 tickets without editing source.

- [ ] **Step 4: Resolve P0 and blocking P1 findings test-first**

For each product defect, first add or tighten the smallest failing test, observe RED, implement the minimal correction, rerun the focused test, recapture the affected states, and re-dispatch the critic.

- [ ] **Step 5: Complete the P0 visual record and commit**

Pass threshold: at least 92/100, every canonical category at least 8/10, no P0, no regression against Round 3, and every retrofit-specific binary gate passes.

```bash
git add docs/visual-reviews/round-4 docs/VISUAL_QA.md app components tests
git commit -m "test: prove judge-first visual gate"
```

---

### Task 5: P1 canonical discovery, FAQ, metadata, and machine summaries

**Files:**

- Create: `src/content/discovery.ts`
- Create: `src/lib/metadata.ts`
- Create: `components/discovery/StructuredData.tsx`
- Create: `app/robots.ts`
- Create: `app/sitemap.ts`
- Create: `app/llms.txt/route.ts`
- Create: `app/ai-summary.json/route.ts`
- Create: `tests/discovery/metadata.test.ts`
- Create: `tests/e2e/discovery.spec.ts`
- Modify: `src/content/product-copy.ts`
- Modify: `app/layout.tsx`
- Modify: `app/page.tsx`
- Modify: `app/case/[id]/page.tsx`
- Modify: route metadata files under `app/`
- Modify: `.env.example`
- Modify: `tests/rendered-html.test.mjs`
- Modify: `tests/ui/copy-contract.test.ts`

**Interfaces:**

- `DISCOVERY` imports `PRODUCT_COPY` and exports `canonicalOrigin`, `summary`, `faq`, `publicRoutes`, `limitations`, `workflow`, and `modes`.
- `createPageMetadata({ title, description, path, imageAlt })` returns complete Next `Metadata` with HTTPS canonical and route-specific Open Graph/Twitter values.
- `serializeStructuredData(value)` escapes `<`, `>`, `&`, U+2028, and U+2029.

- [ ] **Step 1: Write failing discovery tests**

Test HTTPS canonicals, unique route titles/descriptions, case-query exclusion, visible FAQ/schema parity, public-only sitemap routes, robots API exclusion, `llms.txt`, versioned AI summary, no localhost, no exact coordinates, and no prohibited claims.

Add the adversarial serializer test:

```ts
const payload = { value: "</script><script>alert(1)</script>\u2028\u2029&" };
const serialized = serializeStructuredData(payload);
expect(serialized).not.toContain("</script>");
expect(JSON.parse(serialized)).toEqual(payload);
```

- [ ] **Step 2: Run discovery tests and verify RED**

```bash
npm test -- tests/discovery/metadata.test.ts tests/ui/copy-contract.test.ts
```

Expected: missing modules/routes/FAQ and localhost metadata fail.

- [ ] **Step 3: Implement canonical content, metadata, structured data, and FAQ**

The six FAQ questions are those locked in the design spec. Answers reuse Safety/Data Provenance claims and never claim a real field result. `StructuredData` renders exactly one inert `application/ld+json` script for each supplied graph.

- [ ] **Step 4: Implement discovery routes and route-specific metadata**

Use the known public origin `https://ghostwell-ai.bohueilin.chatgpt.site` as the production fallback and document `NEXT_PUBLIC_SITE_URL`. Include `/`, `/investigate`, `/method`, `/impact`, `/build-with-codex`, `/present`, and six generalized case routes in the sitemap. Exclude APIs and query strings.

- [ ] **Step 5: Run all P1 tests and build**

```bash
npm test -- tests/discovery/metadata.test.ts tests/ui/copy-contract.test.ts
npm run test:e2e -- tests/e2e/discovery.spec.ts
npm run test:rendered
npm run build
```

- [ ] **Step 6: Commit Task 5**

```bash
git add src/content src/lib components/discovery app .env.example tests
git commit -m "feat: add canonical discovery layer"
```

---

### Task 6: V2 media package and exact-SHA release harness

**Files:**

- Create: `submission/GhostWell-AI-Demo-v2.srt`
- Create: `submission/VIDEO_SCRIPT_V2.md`
- Create: `submission/VOICEOVER_TELEPROMPTER_V2.md`
- Create: `submission/SHOTLIST_V2.md`
- Create: `submission/YOUTUBE_DESCRIPTION_V2.md`
- Create: `submission/VIDEO_THUMBNAIL_V2.png`
- Create: `visuals/video-thumbnail-v4.svg`
- Create: `scripts/qa/judge-first-release-gate.mjs`
- Create: `tests/integration/judge-first-release-gate.test.ts`
- Create: `submission/judge-first-release-evidence.json`
- Create: `submission/judge-first-release-report.json`
- Create: `submission/judge-first-release-report.md`
- Modify: `CODEX_BUILD_LOG.md`
- Modify: `submission/JUDGE_TEST_INSTRUCTIONS.md`
- Modify: `submission/SCREENSHOT_MANIFEST.md`
- Modify: `STATUS.md`
- Modify: `submission/FINAL_RELEASE_RECORD.md`

**Interfaces:**

- V2 narration is 185–205 words and follows the 0–90 second presentation beats.
- Captions contain 18–26 cues, at most two lines each.
- Release harness accepts `{ schemaVersion, candidateSha, immutableFallbackSha, generatedAt, checks }`, rejects unknown/missing gates, rejects evidence not bound to `candidateSha`, and supports only `PASS` or `FAIL`.

- [ ] **Step 1: Write failing release-harness tests**

Test missing gates, unknown gates, non-HEAD candidate SHA, wrong immutable fallback, empty evidence, accepted-risk status, and failed checks. Test a complete all-PASS fixture returns exit 0 and writes JSON/Markdown with the exact SHA.

- [ ] **Step 2: Run the harness test and verify RED**

```bash
npm test -- tests/integration/judge-first-release-gate.test.ts
```

Expected: missing script/schema failure.

- [ ] **Step 3: Implement the versioned release harness**

Required check IDs:

```js
[
  "hero-conceptual-label",
  "first-viewport-comprehension",
  "truthful-worked-case-cta",
  "responsive-hero-crop",
  "coordinate-safety",
  "authorization-mission-integrity",
  "recorded-live-clarity",
  "format-lint-type",
  "unit-integration",
  "browser-e2e",
  "rendered-routes",
  "production-build",
  "accessibility-reflow",
  "claims-provenance",
  "metadata-discovery",
  "secret-scan",
  "candidate-signed-out-smoke",
  "independent-visual-review",
  "video-replacement",
];
```

`video-replacement` passes when V1 is explicitly retained or a V2 MP4 passes every superiority criterion.

- [ ] **Step 4: Write the V2 narrative artifacts**

Use eight concise story beats aligned to the presentation. Name GhostWell by 0:05 and show product UI by 0:12. Keep release caveats in the description, not dense narration. Include pronunciation notes for GPT-5.6, Codex, and Allegheny.

- [ ] **Step 5: Produce and inspect the V2 thumbnail**

Use the cinematic hero source as the dominant visual with GhostWell wordmark, `Find what the map forgot.`, and `90-second evidence tour` as the only three text elements. Generate the SVG deterministically and rasterize to 1280×720 PNG. Inspect at 1280×720 and 320×180.

- [ ] **Step 6: Apply the conditional MP4 rule**

Check for a natural human narration source. If absent, do not create `GhostWell-AI-Demo-v2.mp4`; record `V1_RETAINED_NATURAL_VOICE_UNAVAILABLE` in the evidence. If present, assemble and run every audio/video/A-B criterion from the design spec before recommending V2.

- [ ] **Step 7: Update release documentation and commit**

Record the retrofit as separate from the immutable baseline, without claiming deployment or public video before evidence exists.

```bash
git add submission visuals scripts/qa tests/integration CODEX_BUILD_LOG.md STATUS.md
git commit -m "docs: prepare judge-first release package"
```

---

### Task 7: Exact-candidate verification, independent whole-branch review, and deployment decision

**Files:**

- Modify: `submission/judge-first-release-evidence.json`
- Modify: `submission/judge-first-release-report.json`
- Modify: `submission/judge-first-release-report.md`
- Modify: `submission/FINAL_RELEASE_RECORD.md`
- Modify: `STATUS.md`
- Modify: documentation only if verification discovers evidence drift

**Interfaces:**

- Produces one clean candidate SHA after all local code/media/docs changes.
- Produces one independent whole-branch review package for `9ac0d76..candidate`.
- Produces a deploy or retain-baseline verdict; no ambiguous partial release state.

- [ ] **Step 1: Run fresh full local verification**

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run test:rendered
npm run build
node scripts/data/validate-data.mjs
npm audit --omit=dev --audit-level=high
```

Run focused secret, coordinate, prohibited-claim, metadata, asset checksum/dimension, and media checks. Record exact output and candidate SHA.

- [ ] **Step 2: Dispatch the independent whole-branch code/security review**

Generate a review package from `9ac0d76` to candidate HEAD. Reviewer checks spec compliance, authorization and mission paths, copy/provenance, coordinate safety, timeline correctness, structured-data serialization, browser contracts, asset generation, and release harness integrity. Fix all Critical/Important findings test-first and re-review.

- [ ] **Step 3: Freeze the exact candidate SHA**

After all local changes and reviews:

```bash
git status --short
git rev-parse HEAD
```

Require a clean tree. No source or evidence file may change after the candidate SHA is recorded.

- [ ] **Step 4: Build and deploy the exact SHA to an isolated candidate URL**

Package the successful build with the Sites helper, save a version tied to the candidate SHA, and deploy without changing the public baseline. Run uncredentialed/signed-out smoke for homepage, `/present`, worked case, discovery endpoints, `/api/health`, Recorded Demo, authorization, mission, no-key behavior, forged request, claims, and coordinates.

- [ ] **Step 5: Run same-SHA final visual review**

Capture the deployed candidate at the required matched viewports/states, verify image hashes against the manifest, and confirm the canonical score is at least 92/100 with no P0 and every category at least 8/10.

- [ ] **Step 6: Generate the final release-gate report**

Populate every required check with candidate-bound evidence and run:

```bash
node scripts/qa/judge-first-release-gate.mjs \
  --input /absolute/path/exact-candidate-evidence.json \
  --evidence-root /absolute/path/external-evidence-root \
  --json-out /absolute/path/exact-candidate-report.json \
  --markdown-out /absolute/path/exact-candidate-report.md
```

Expected: exit 0 only when every check is `PASS`.

- [ ] **Step 7: Decide deployment**

- If any check fails: `RETAIN BASELINE`; do not promote.
- If every check passes: recommend promotion of the exact candidate.
- Promote only the exact candidate SHA.
- Run immediate signed-out public smoke after promotion.
- On any failure, roll back to `66d6540` and report `RETAIN BASELINE`.

- [ ] **Step 8: Return the required handoff**

Report exact branch and SHA, before/after screenshots, first-viewport comprehension result, full QA evidence, visual score, V1/V2 recommendation, and deploy/retain decision. Disclose any credential/account-bound action not run.
