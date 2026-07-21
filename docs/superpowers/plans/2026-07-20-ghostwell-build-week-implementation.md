# GhostWell AI Build Week Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:test-driven-development for behavior changes. Parallel agents may execute only non-overlapping tasks assigned by the Integration Supervisor. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a deployed, judgeable GhostWell investigation experience with a deterministic no-key demo, substantive GPT-5.6 live path, visible safety boundaries, complete evidence trace, and world-class responsive design.

**Architecture:** Next.js App Router semantics run through Sites-compatible Vinext. Domain and safety contracts are shared across recorded/live adapters; model calls are server-only while registry resolution, gating, redaction, and mission authorization are deterministic TypeScript. UI state is derived from typed events and never grants permission.

**Tech Stack:** Next.js 16, React 19, TypeScript 5.9, Vinext/Vite, Tailwind 4 plus product CSS, Zod 4, OpenAI JS SDK, OpenAI Agents SDK/Responses fallback, Vitest, Playwright, Sites hosting.

## Global Constraints

- Exact strongest disposition: `FIELD_VERIFICATION_RECOMMENDED`.
- Recorded Demo works with no API key and cannot call OpenAI.
- Live mode uses `gpt-5.6-sol`, image + text input, strict schemas, timeout, one repair attempt, then abstention.
- A language model never computes authoritative distance or grants permission.
- Mission generation requires server-recomputed gate pass plus explicit human approval.
- No exact real coordinates, public site-visit encouragement, hazard inference from RGB, invented provenance, fabricated metrics, or private chain of thought.
- Final visual score must be at least 88/100, every category at least 8/10, and no P0 defect.

---

### Task 1: Bootstrap, commands, and test harness

**Files:**

- Create: `package.json`, `package-lock.json`, `vite.config.ts`, `next.config.ts`, `tsconfig.json`, `vitest.config.ts`, `playwright.config.ts`, `.env.example`, `.openai/hosting.json`
- Create: `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `app/api/health/route.ts`
- Create: `tests/bootstrap/health.test.ts`

**Interfaces:**

- Produces scripts: `dev`, `build`, `format:check`, `lint`, `typecheck`, `test`, `test:e2e`.
- Produces `GET /api/health -> { status: 'ok', service: 'ghostwell', mode: 'recorded' | 'live-capable' }`.

- [ ] Write `tests/bootstrap/health.test.ts` first to import `healthPayload` and assert exact safe keys.
- [ ] Run `npm test -- tests/bootstrap/health.test.ts`; verify failure because the health module is absent.
- [ ] Scaffold the Sites-compatible Next.js runtime, add required dependencies and scripts, then implement `src/server/health.ts` and the route as a thin adapter.
- [ ] Run the targeted test, `npm run typecheck`, and `npm run build`; verify exit 0.
- [ ] Commit as `chore: bootstrap GhostWell application and quality gates`.

### Task 2: Domain schemas and closed state machine

**Files:**

- Create: `src/domain/schemas.ts`, `src/domain/types.ts`, `src/domain/state-machine.ts`
- Create: `src/lib/audit/events.ts`
- Test: `tests/domain/schemas.test.ts`, `tests/domain/state-machine.test.ts`

**Interfaces:**

- Produces `GateDispositionSchema`, `CaseSchema`, `MapFindingSchema`, `AerialFindingSchema`, `RegistryResultSchema`, `SkepticFindingSchema`, `GateRuleSchema`, `ApprovalEventSchema`, `MissionBriefSchema`, `AuditEventSchema`, `InvestigationRunSchema`.
- Produces `transitionRun(run: InvestigationRun, event: RunEvent): InvestigationRun`.
- Produces `createAuditEvent(input: SafeAuditInput): AuditEvent`.

- [ ] Write failing schema tests for score bounds, allowed dispositions, missing source IDs, and coordinate exclusion.
- [ ] Write failing transition tests for the full valid run and invalid skeptic/gate/mission ordering.
- [ ] Run both tests; verify failures are missing exports/behavior rather than syntax errors.
- [ ] Implement minimal Zod schemas and transition table; derive types with `z.infer`.
- [ ] Implement audit-event creation with public safe summaries and no raw prompt/reasoning fields.
- [ ] Run domain tests and typecheck; commit as `feat: add typed investigation contracts and state machine`.

### Task 3: Six-case data pack and deterministic registry

**Files:**

- Create: `data/cases/*.json`, `data/registry/records.json`, `data/provenance.json`
- Create: `public/demo/**`, `src/data/case-repository.ts`, `src/geo/haversine.ts`, `scripts/data/validate-data.mjs`
- Create: `docs/DATA_PROVENANCE.md`
- Test: `tests/data/cases.test.ts`, `tests/geo/haversine.test.ts`

**Interfaces:**

- Produces `listPublicCases(): PublicCaseSummary[]`, `getPublicCase(id): PublicCase`, `getServerCase(id): ServerCase`.
- Produces `haversineMeters(a: Coordinate, b: Coordinate): number` and `resolveRegistry(caseId): RegistryResult`.

- [ ] Write failing tests requiring six unique case archetypes, complete provenance, generalized public locations, existing assets, and no public latitude/longitude keys.
- [ ] Write failing Haversine tests with known short-distance fixtures and relationship thresholds at 100 m/500 m.
- [ ] Run tests and confirm expected failures.
- [ ] Add six distinct case fixtures and original/safely licensed labeled evidence assets; keep coordinates in server-only data.
- [ ] Implement repository and deterministic resolver; make validator fail on missing attribution or assets.
- [ ] Run validator and targeted tests; commit as `feat: add provenance-complete demo cases and registry resolver`.

### Task 4: Evidence gate, guardrails, and mission authorization

**Files:**

- Create: `src/policy/evidence-gate.ts`, `src/policy/mission-authorization.ts`
- Create: `src/guardrails/public-copy.ts`, `src/guardrails/redaction.ts`
- Create: `app/api/missions/route.ts`
- Test: `tests/policy/evidence-gate.test.ts`, `tests/policy/mission-authorization.test.ts`, `tests/guardrails/public-copy.test.ts`

**Interfaces:**

- Produces `evaluateEvidence(input: GateInput, config?: GateConfig): GateResult`.
- Produces `authorizeMission(input: MissionAuthorizationInput): AuthorizationResult`.
- Produces `assertSafePublicCopy(text: string): void` and `redactPublicOutput<T>(value: T): T`.

- [ ] Write one failing test per gate rule and precedence, including documented duplicate, weak history, skeptic rejection, insufficient sources, low coordinate quality, and recommended case.
- [ ] Write the authorization truth table: only gate pass plus explicit server-recorded approval succeeds; all other combinations fail.
- [ ] Write guardrail failures for banned claims, coordinates, source spoofing, and methane inference.
- [ ] Run tests and confirm behavior failures.
- [ ] Implement minimal pure policy/guardrail functions and a mission route that reloads server state and returns 409 when unauthorized.
- [ ] Run targeted tests, integration typecheck, and build; commit as `feat: enforce deterministic evidence and mission gates`.

### Task 5: Recorded orchestration and API stream

**Files:**

- Create: `src/server/recorded/fixtures.ts`, `src/server/recorded/orchestrator.ts`
- Create: `app/api/investigations/route.ts`, `src/client/investigation-reducer.ts`
- Test: `tests/server/recorded-run.test.ts`, `tests/client/investigation-reducer.test.ts`

**Interfaces:**

- Produces `createRecordedRun(caseId): InvestigationRun`.
- Produces `recordedEvents(caseId): AsyncGenerator<PublicRunEvent>`.
- POST `/api/investigations` accepts `{ caseId, mode: 'recorded' | 'live' }` and emits validated events.

- [ ] Write a failing test that replays the featured case through specialists, registry, skeptic, gate, approval-required, dossier-ready states with deterministic order and IDs.
- [ ] Write failing tests that recorded mode never instantiates the OpenAI provider and reset returns the identical initial state.
- [ ] Implement minimal fixtures, generator, route serialization, and client reducer.
- [ ] Run tests twice to prove determinism; commit as `feat: add deterministic recorded investigation flow`.

### Task 6: Live GPT-5.6 provider and specialist separation

**Files:**

- Create: `src/agents/prompts.ts`, `src/agents/schemas.ts`, `src/server/ai/config.ts`, `src/server/ai/provider.ts`, `src/server/ai/orchestrator.ts`
- Create: `scripts/smoke-live.mjs`, `docs/OPENAI_RUNTIME.md`
- Test: `tests/ai/orchestrator.test.ts`, `tests/ai/prompts.test.ts`, `tests/ai/schema-repair.test.ts`

**Interfaces:**

- Produces `runMapSpecialist(input: MapOnlyInput, deps): Promise<MapFinding>`.
- Produces `runAerialSpecialist(input: AerialOnlyInput, deps): Promise<AerialFinding>`.
- Produces `runSkeptic(input: ValidatedEvidenceInput, deps): Promise<SkepticFinding>`.
- Produces `runLiveInvestigation(caseId, signal): AsyncGenerator<PublicRunEvent>`.

- [ ] Write failing prompt-boundary tests proving map/aerial inputs omit sibling conclusions, registry outcome, hidden reference, and desired gate result.
- [ ] Write mocked-provider tests for parallel specialists, timeout, one schema repair, refusal, invalid source ID, and typed abstention.
- [ ] Run tests and verify failure for absent implementation.
- [ ] Implement server-only GPT-5.6 Sol calls with image/text input and Zod outputs; do not stream reasoning.
- [ ] Add truthful model/run/usage metadata only when returned, and keep live selection disabled unless key plus feature flag are present.
- [ ] Run mocked tests, build, and optional credential-gated smoke script; commit as `feat: add typed GPT-5.6 specialist orchestration`.

### Task 7: Product UI and responsive investigation

**Files:**

- Replace: `app/page.tsx`, `app/globals.css`
- Create: `app/investigate/page.tsx`, `app/case/[id]/page.tsx`, `app/method/page.tsx`, `app/impact/page.tsx`, `app/build-with-codex/page.tsx`, `app/present/page.tsx`
- Create: `components/**`, `public/visuals/**`
- Test: `tests/ui/copy-contract.test.ts`, `tests/e2e/recorded-flow.spec.ts`

**Interfaces:**

- Consumes public case summaries and `PublicRunEvent` only.
- Produces accessible controls for run, pause, reset, next stage, approval, dossier, and presentation keyboard shortcuts.

- [ ] Write failing copy/route tests for the exact tagline, trust line, Recorded Demo label, no-key explanation, disclaimer, and absence of banned public claims.
- [ ] Write the Playwright happy-path specification before implementation: homepage CTA → featured case → run → skeptic → gate → explicit approval → dossier.
- [ ] Implement the Forensic Cartography token system, archive/operations seam, Evidence Lens, case queue, structured reasoning rail, skeptic interruption, gate ledger, separate approval, trace, and dossier.
- [ ] Implement mobile guided story, reduced motion, focus states, and 1280x720 presentation choreography.
- [ ] Run copy tests, lint, typecheck, build, and browser smoke; commit as `feat: build GhostWell evidence investigation experience`.

### Task 8: Safety, evaluation, and release gates

**Files:**

- Create: `tests/integration/failure-modes.test.ts`, `tests/e2e/negative-path.spec.ts`
- Create: `scripts/qa/release-gate.mjs`, `docs/SAFETY.md`, `docs/EVALUATION.md`

**Interfaces:**

- Produces `npm run release:gate` and machine-readable plus Markdown reports.

- [ ] Add failing red-team cases RT-01 through RT-12 from `07_RELEASE_GATES_AND_RED_TEAM.md`.
- [ ] Add no-key, invalid-key, timeout, missing asset/provenance, forged mission, reset, deep-link, and presentation-replay tests.
- [ ] Fix only evidence-backed defects through regression-first cycles.
- [ ] Run full unit/integration/e2e/build gate and commit as `test: enforce GhostWell safety and release invariants`.

### Task 9: Three independent visual QA loops

**Files:**

- Update: `docs/VISUAL_QA.md`, `docs/DESIGN_RATIONALE.md`
- Create: `docs/visual-reviews/round-{1,2,3}/**`, `submission/SCREENSHOT_MANIFEST.md`

**Interfaces:**

- Produces the complete screenshot matrix and exact P0/P1 tickets with acceptance tests.

- [ ] Capture Round 1 homepage desktop/mobile and investigation initial; Agent G scores composition and five-second comprehension.
- [ ] Implement all P0 tickets, recapture, and preserve non-regressed elements.
- [ ] Capture Round 2 specialist/skeptic/gate/dossier states; Agent G scores trust semantics and product clarity.
- [ ] Implement all P0 and highest-value P1 tickets, then recapture.
- [ ] Capture Round 3 presentation, mobile dossier, error/no-key, and thumbnail; Agent G produces final anti-template audit.
- [ ] Do not pass until total >=88, each category >=8, and no P0 remains; commit as `design: pass independent rendered visual QA`.

### Task 10: Documentation, submission, and deployment

**Files:**

- Replace: `README.md`
- Create: `LICENSE`, `submission/DEVPOST.md`, `submission/VIDEO_SCRIPT.md`, `submission/YOUTUBE_DESCRIPTION.md`, `submission/JUDGE_TEST_INSTRUCTIONS.md`, `submission/VIDEO_THUMBNAIL.png`, `submission/FINAL_RELEASE_RECORD.md`, `public/og-image.png`
- Update: `CODEX_BUILD_LOG.md`, `STATUS.md`, `SUBMISSION_CHECKLIST.md`

**Interfaces:**

- Produces a clean setup path, verified judge path, Sites deployment, and exact owner-only external actions.

- [ ] Write docs from verified code/test facts and label every unresolved external link explicitly.
- [ ] Build and validate the final social card and 1280x720 thumbnail at 320 px preview width.
- [ ] Run clean install/build, full release gate, secret scan, and signed-out browser test.
- [ ] Publish the exact validated commit through Sites and verify health plus Recorded Demo.
- [ ] Prepare the under-three-minute recording path and metadata; do not fabricate a YouTube/Devpost URL when authentication or human recording is unavailable.
- [ ] Capture `/feedback` session ID and finalize the release record.
- [ ] Commit as `release: prepare GhostWell Build Week submission`.

## Plan self-review

- Spec coverage: every P0 product, runtime, safety, visual, documentation, deployment, and submission requirement maps to a task.
- Placeholder scan: external URLs are explicit release inputs rather than hidden implementation placeholders.
- Type consistency: the common `InvestigationRun`, `PublicRunEvent`, and three exact dispositions flow through domain, runtime, policy, UI, and tests.
- Scope: P1 features are absent from task dependencies and can be added only after all P0 gates are green.
