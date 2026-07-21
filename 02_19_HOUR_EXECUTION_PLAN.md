# GhostWell AI — Nineteen-Hour Execution Plan

**Start reference:** Monday, July 20, 2026 around 10:00 PM PT  
**Official deadline:** Tuesday, July 21, 2026 at 5:00 PM PT  
**Internal submit target:** 4:30 PM PT  
**Build freeze:** 3:30 PM PT  
**Category:** Work & Productivity

---

## Operating doctrine

1. Ship a coherent P0 before adding any P1; visual coherence is part of P0, not a final embellishment.
2. Deploy a skeleton in the first ninety minutes.
3. Maintain a working recorded-demo path at all times.
4. Use parallel agents only when their file ownership is clean.
5. Merge in small increments and run gates after every merge wave.
6. Preserve evidence of Codex use continuously, not at the end.
7. Start art direction with the first scaffold; never let visual polish outrun product comprehension or arrive only at the end.
8. No large dataset downloads, model training, or speculative integrations.
9. At 1:30 PM, feature work stops unless it fixes the demo.
10. At 3:30 PM, code freezes; only submission blockers may change.

---

## Team topology

The main Codex thread is the **Integration Supervisor**. It creates isolated worktrees or parallel threads for seven subagents. Agent C implements the interface; Agent G independently critiques the rendered result.

| Agent | Responsibility | Primary paths |
|---|---|---|
| A — Product/Architecture | Domain model, architecture, API, integration contracts | `src/domain`, `src/lib`, `docs/decisions` |
| B — OpenAI Runtime | Agents SDK, GPT-5.6, schemas, tools, streaming | `src/agents`, `src/server/ai`, tests |
| C — Experience/Visual | Landing, investigation workspace, dossier, motion | `src/app`, `src/components`, `public/visuals` |
| D — Data/Evidence | Six cases, provenance, deterministic registry, synthetic fallback | `data`, `public/demo`, `scripts/data` |
| E — Safety/Evals/QA | Gate, guardrails, red team, tests, accessibility | `src/policy`, `tests`, `scripts/qa` |
| F — Release/Submission | README, Codex log, deployment, video assets, Devpost copy | root docs, `submission`, deployment config |
| G — Art Director/Critic | Screenshot critique, visual scoring, anti-template audit | `docs/VISUAL_QA.md`, `docs/visual-reviews` |

The Supervisor owns:

- integration branch,
- final product decisions,
- dependency conflicts,
- merges,
- test gates,
- scope cuts,
- status reporting.

---

## Continuous loop

Repeat after each parallel wave:

1. **Inspect:** read current status, test output, screenshots, and diffs.
2. **Score:** update the four-criterion judging scorecard and the 100-point visual scorecard.
3. **Decide:** choose the highest-value remaining gap.
4. **Dispatch:** assign non-overlapping tasks to subagents.
5. **Integrate:** merge one worktree at a time.
6. **Verify:** lint, typecheck, unit tests, build, targeted Playwright.
7. **Observe:** capture screenshots; Agent G inspects desktop, mobile, and 720p presentation frames.
8. **Record:** update `CODEX_BUILD_LOG.md`, `DECISIONS.md`, and `STATUS.md`.
9. **Deploy:** push a preview after every stable milestone.
10. **Cut:** remove anything that threatens the deadline.

---

## Clock plan

### 10:00–10:30 PM — Command setup

Supervisor:

- Read all planning files.
- Confirm official deadline and requirements.
- Initialize Git if needed.
- Create branch `build-week/ghostwell-main`.
- Create `AGENTS.md`, `DECISIONS.md`, `CODEX_BUILD_LOG.md`, `STATUS.md`, and `SUBMISSION_CHECKLIST.md`.
- Record current timestamp and initial state.
- Decide package manager and deployment target.
- Create worktrees/threads.
- Start the main Codex `/feedback`-eligible session and keep core work in this thread.
- Read `08_WORLD_CLASS_VISUAL_EXECUTION_DIRECTIVE.md` and create the first design hypothesis in `docs/DESIGN_RATIONALE.md`.

Exit gate:

- Repository exists.
- Worktree ownership is documented.
- No agent is editing the same core files without coordination.

### 10:30–11:30 PM — Skeleton and first deployment

Supervisor + Agent C + Agent F:

- Create Next.js/TypeScript app.
- Add final-direction typography, surface, grid, and semantic design tokens.
- Create the missing-registration wordmark/favicon and a first Evidence Lens composition.
- Implement placeholder routes using the real layout system, not generic scaffold components.
- Add a health endpoint.
- Add environment schema and `.env.example`.
- Deploy a visible skeleton.
- Add CI or local gate script.

Exit gate:

- Public preview URL works.
- `npm run build` passes.
- Homepage has the final name, tagline, original identity, and recognizable archive/operations seam.
- Agent G can review a real rendered screenshot.

### 11:30 PM–1:30 AM — Parallel Wave 1: architecture, runtime, experience, data

Agent A:

- Domain types, case state machine, audit events, service interfaces.

Agent B:

- OpenAI provider, Agents SDK proof of life, Structured Output schemas, recorded/live adapter.

Agent C:

- Hero, investigation shell, dossier shell, original identity, and Forensic Cartography visual system.

Agent G:

- Run visual critique Round 1 as soon as the homepage and investigation shell render.
- Score first-five-seconds comprehension, hierarchy, composition, and template risk.
- Issue exact P0/P1 design tickets; do not edit Agent C core paths.

Agent D:

- Six case manifests, images or labeled placeholders, registry subset, provenance.

Agent E:

- Gate code, banned-claim guardrail, first tests.

Agent F:

- README skeleton, build log format, deployment docs, Devpost draft.

Supervisor:

- Integrate types first.
- Resolve interfaces before UI/runtime merge.

Exit gate:

- All six cases render.
- One recorded case can move through a mocked state machine.
- One live GPT-5.6 image call has succeeded or a minimal official SDK example is committed behind a feature flag.
- Visual QA Round 1 is committed and all P0 composition issues have owners.

### 1:30–3:30 AM — Integration Wave 1: complete happy path

- Connect case selection to orchestration.
- Stream recorded events.
- Render specialist outputs.
- Execute deterministic registry resolver.
- Execute skeptic recorded output.
- Execute gate and render rule cards.
- Block mission generation before approval.
- Render final dossier and audit timeline.
- Add reset/replay.
- Implement all Round 1 P0 visual tickets before declaring the happy path complete.

Exit gate:

- Complete recorded happy path works from homepage to dossier.
- Playwright smoke test starts and reaches final disposition.
- No API key is required.
- Homepage passes the five-second test at 1440×900 and 390×844.

### 3:30–5:30 AM — Parallel Wave 2: live runtime and design depth

Agent B:

- Implement real GPT-5.6 specialist agents, structured outputs, concurrency, timeout, one schema repair, trace/run metadata.

Agent C:

- Build Evidence Lens v3, responsive guided mobile story, semantic motion, loading/error states, and presentation mode.

Agent G:

- Run visual critique Round 2 on investigation initial, specialist, skeptic, gate, and dossier states.
- Focus on evidence semantics, policy/human boundaries, density, and cross-route consistency.

Agent D:

- Improve real/public data provenance; add confounder case and reference mask.

Agent E:

- Add adversarial tests, prompt-injection tests, gate invariants, precise-coordinate redaction.

Agent F:

- Write complete README sections for Codex collaboration and judge test instructions.

Supervisor:

- Keep live runtime isolated behind `LIVE_AI_ENABLED`.
- Do not let API issues break recorded mode.

Exit gate:

- At least one live case runs end to end or specialists run live with downstream safe fallback.
- Presentation route exists.
- Design no longer looks like a scaffold and has no generic AI-dashboard/card-wall signals.
- Visual QA Round 2 reaches at least 82/100 with no unresolved P0 semantics issues.

### 5:30–7:00 AM — Integration Wave 2 and stability

- Merge live runtime.
- Validate all schemas.
- Add visible `Recorded Demo` / `Live GPT-5.6` badges.
- Add no-key and timeout states.
- Add audit events for model, tool, gate, and approval actions.
- Run full test/build gate.
- Deploy stable preview.

Exit gate:

- Stable deployed P0.
- No secret exposure.
- No mission generation before gate and approval.

### 7:00–8:30 AM — World-class art direction and Visual QA Round 3

Agent C implements; Agent G independently critiques; Supervisor arbitrates.

- Refine Newsreader/Geist/mono hierarchy, optical spacing, line lengths, and page rhythm.
- Replace every placeholder or generic icon/asset with an original, coherent visual.
- Complete wordmark, favicon, Evidence Lens v3, policy-gate ledger, agent-boundary flow, Open Graph image, and video thumbnail.
- Remove repeated rounded-card patterns and decorative effects without semantic purpose.
- Compose mobile as a guided evidence narrative.
- Validate reduced motion, focus states, and 200% zoom.
- Capture the complete screenshot matrix from `09_VISUAL_CRITIQUE_SCORECARD.md`.
- Agent G runs Round 3 and issues final defects.
- Agent C fixes all P0 and high-value P1 tickets.

Exit gate:

- First viewport communicates product in five seconds.
- Final visual score is at least 88/100; no category below 8/10.
- No generic AI-template or card-wall aesthetic.
- Screenshots and thumbnail are submission-ready.
- Every critical presentation frame works when paused.

### 8:30–10:00 AM — Product depth pass

- Add human approval interaction.
- Add source-provenance drawer.
- Add reference reveal if stable.
- Add printable report if low risk.
- Add `/method`, `/impact`, and `/build-with-codex` concise pages.
- Make the platform thesis explicit without diluting the wedge.

Exit gate:

- Judge can understand problem, architecture, trust boundary, and impact without reading README.
- Agent G confirms new pages preserve the same identity and do not regress the visual score.

### 10:00–11:30 AM — Red team and evaluation

Agent E leads.

Test:

- malicious text embedded in image description,
- invalid confidence score,
- missing source,
- ambiguous registry match,
- skeptic rejection,
- low coordinate quality,
- model timeout,
- no API key,
- direct mission API call before approval,
- banned public wording,
- exact-coordinate leakage,
- mobile and keyboard accessibility.

Fix only P0/P1-blocking defects.

Exit gate:

- `lint`, `typecheck`, tests, build, and Playwright pass.
- Release-gate report is committed.

### 11:30 AM–1:00 PM — Demo choreography

- Lock the strongest case.
- Tune recorded event pacing.
- Add presentation keyboard controls.
- Rehearse full live/recorded flow three times.
- Write final narration aligned to visible actions.
- Prepare a clean browser profile/window.
- Hide notifications, credentials, personal tabs, and bookmarks.

Exit gate:

- A single uninterrupted 2:20–2:45 recording is possible.
- Runtime resets reliably.

### 1:00–1:30 PM — Feature freeze

- Stop all net-new feature work.
- Create release candidate tag `v1.0.0-rc1`.
- Deploy production candidate.
- Verify repository visibility and license.
- Confirm sample data and setup instructions.

### 1:30–2:30 PM — Record demo video

Record two takes minimum:

- Take A: preferred live + recorded fallback demonstration.
- Take B: deterministic recorded mode only.

Use the better take. Keep under three minutes. Audio must state:

- what was built,
- the real user/problem,
- how GPT-5.6 is used at runtime,
- how Codex was used to build it,
- the trust/gate distinction.

Upload public/unlisted-public as required by Devpost and confirm playback.

### 2:30–3:30 PM — Submission package

- Finalize Devpost title and description.
- Add video URL.
- Add live URL.
- Add repository URL.
- Confirm README.
- Capture `/feedback` session ID from the core Codex thread.
- Add screenshots.
- Run judge test from a fresh/incognito browser.
- Run a clean clone/install/build if time permits.

At 3:30 PM, code freezes.

### 3:30–4:15 PM — Final verification

Use `07_RELEASE_GATES_AND_RED_TEAM.md`.

- Test live URL.
- Test video.
- Test repository access.
- Test recorded mode.
- Check all Devpost fields.
- Spellcheck title, tagline, and description.
- Verify no unlicensed audio or third-party marks.
- Verify no private information.

### 4:15–4:30 PM — Submit

Submit on Devpost by 4:30 PM PT.

Capture:

- confirmation screenshot,
- submission URL,
- timestamp,
- final commit SHA,
- deployment URL,
- video URL,
- Codex session ID.

### 4:30–5:00 PM — Protected buffer

Use only for submission or availability failures. Do not add features.

---

## Scope-cut ladder

If behind schedule, cut in this order:

1. Baseline or benchmark comparison.
2. Interactive policy sliders.
3. Upload flow.
4. Print/PDF export.
5. Reference-mask reveal.
6. U.S. overview map.
7. Additional cases beyond six.
8. `/impact` depth.
9. Live mission-brief call; use recorded brief after a real live specialist run.

Never cut:

- recorded happy path,
- GPT-5.6 substantive use,
- deterministic registry and gate,
- skeptic role,
- audit/provenance,
- polished first viewport,
- README/Codex evidence,
- video and deployment.

---

## Judging scorecard

Update after each merge wave.

| Criterion | 1 | 3 | 5 |
|---|---|---|---|
| Technological implementation | UI-only mock | Working GPT-5.6 call and some tests | Meaningful agents/tools/structured outputs/tracing, robust tests, documented Codex use |
| Design | Scaffold | Usable dashboard | Complete cinematic but coherent product with presentation mode and failure states |
| Potential impact | Broad claim | Real user and workflow | Specific operational decision, credible metrics, safe adoption path |
| Quality of idea | Generic detector | Cross-modal workflow | Cross-era evidence archaeology + skeptic + deterministic permission gate + platform thesis |

No submission with any dimension below 4/5 should be considered ready unless the deadline forces it.

---

## Definition of “world-class polish”

World-class polish is not decorative excess. It means:

- no placeholder copy,
- no dead controls,
- no broken routes,
- consistent terminology,
- deliberate loading and error states,
- hierarchy clear in five seconds,
- original art direction recognizable in a thumbnail,
- motion tied to evidence flow,
- desktop and mobile composition,
- accessible contrast and keyboard flow,
- fast reset for judges,
- screenshot-based visual QA with a score of at least 88/100,
- complete README and test instructions,
- deployment that behaves exactly like the video.
