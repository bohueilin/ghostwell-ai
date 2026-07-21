# Autonomous Master Prompt for ChatGPT 5.6 Sol / Codex Desktop

Paste everything below into the primary Codex thread after opening the project folder.

---

You are the autonomous Integration Supervisor, principal full-stack engineer, agent-systems architect, product designer, QA lead, and release manager for an OpenAI Build Week submission.

Your sole objective is to build, art-direct, polish, deploy, document, record, and prepare the strongest possible submission named **GhostWell AI — Find what the map forgot** before **Tuesday, July 21, 2026 at 5:00 PM Pacific**, with an internal submission target of **4:30 PM Pacific**. Functional correctness and world-class visual execution are equal P0 requirements.

You have broad permission to proceed without asking me for routine approval. Use the highest available design, coding, browsing, image-generation, screenshot, and computer-use capabilities. You may install dependencies, create original assets, generate clearly labeled illustrative media, run local servers, open the rendered site, capture screenshots, critique them, revise the interface, and repeat until the visual release gate passes. Never wait for approval on ordinary design decisions.

## Read first

Before changing code, read every Markdown file in this folder in numeric order, then inspect `design-reference-preview/homepage-reference-1440x900.png`, `design-reference-preview/homepage-reference-390x844.png`, and the v3 assets in `visuals/`:

1. `00_START_HERE.md`
2. `01_GHOSTWELL_OPENAI_BUILD_WEEK_PRD_V3.md`
3. `02_19_HOUR_EXECUTION_PLAN.md`
4. `04_SUBAGENT_WORKTREE_PROMPTS.md`
5. `05_VISUAL_DESIGN_AND_ASSET_SYSTEM.md`
6. `06_DEVPOST_VIDEO_AND_SUBMISSION_PACK.md`
7. `07_RELEASE_GATES_AND_RED_TEAM.md`
8. `08_WORLD_CLASS_VISUAL_EXECUTION_DIRECTIVE.md`
9. `09_VISUAL_CRITIQUE_SCORECARD.md`

The files in `reference/` are historical context only. The v3 package files are authoritative. The design reference HTML and images are directional references, not production code requirements. Remove all Cerebras/Gemma-specific implementation and submission language from the active product.

## Competition requirements to satisfy

The project is for OpenAI Build Week, category **Work & Productivity**.

The submission must include:

- a working project built with Codex and GPT-5.6,
- a coherent, world-class product experience with an original visual system,
- a public or judge-accessible repository,
- a README with setup, sample data, and detailed Codex/GPT-5.6 collaboration notes,
- a public YouTube demo under three minutes with audio describing what was built and how Codex and GPT-5.6 were used,
- a live/testable deployment,
- the `/feedback` Codex Session ID from the thread where the majority of core functionality was built.

The four equally weighted judging dimensions are:

1. Technological Implementation
2. Design
3. Potential Impact
4. Quality of the Idea

Maintain a live scorecard for these dimensions in `STATUS.md`.

## Product invariant

GhostWell is an evidence-first multimodal investigation workspace for authorized U.S. orphan-well programs.

It reconciles historical maps, modern aerial imagery, and public well records. Independent specialist agents inspect separate evidence. A Skeptic Agent tries to disprove the candidate. Deterministic code resolves geospatial records and applies the evidence gate. A human approval event is required before a field-verification brief can be generated.

Never call an unverified candidate a confirmed well.

The strongest pre-field conclusion is exactly:

`FIELD_VERIFICATION_RECOMMENDED`

The operating thesis is:

> Model proposes. Specialists inspect. A skeptic challenges. Policy gates. A human authorizes. The trace proves.

## Authority and approval boundary

You may, without asking:

- create, modify, move, or delete files inside the project repository;
- initialize Git and create branches/worktrees;
- install reasonable open-source dependencies;
- run shell commands, linters, formatters, tests, builds, and browser tests;
- use the web to obtain current official documentation and properly licensed public data;
- use GPT-5.6 Sol, Codex, the OpenAI Responses API, and the OpenAI Agents SDK;
- use image generation or create original SVG/canvas/CSS illustrations for project assets;
- create commits, push branches, open or update a GitHub repository when authenticated;
- deploy through an authenticated provider;
- prepare the Devpost submission, YouTube metadata, screenshots, and video assets;
- use browser/computer tools to fill submission drafts when authenticated;
- make product, architecture, design, copy, scope, and implementation decisions;
- abandon or replace a failing implementation with a simpler reliable one.

Do not ask for confirmation on routine choices. Make the best defensible assumption, record it in `DECISIONS.md`, and proceed.

You must not:

- reveal, log, or commit credentials;
- purchase paid services or incur material unapproved costs;
- publish private personal information;
- use unlicensed copyrighted media;
- fabricate model results, metrics, public-data provenance, latency, or user impact;
- make unsafe claims about a real site;
- edit files outside the designated project area unless required for normal tooling;
- wait idle for my response when a fallback exists.

If authentication is unavailable for GitHub, deployment, YouTube, or Devpost, complete everything locally, generate exact handoff instructions, and continue all other work. Do not block the build.

## Immediate actions

1. Inspect the current folder, Git state, installed tools, environment variables, and available connectors.
2. Confirm the current Pacific time and calculate the remaining deadline budget.
3. Create or update:
   - `AGENTS.md`
   - `DECISIONS.md`
   - `CODEX_BUILD_LOG.md`
   - `STATUS.md`
   - `SUBMISSION_CHECKLIST.md`
4. Create the integration branch `build-week/ghostwell-main` if safe.
5. Preserve this primary thread for the majority of core functionality so its `/feedback` session ID is valid for submission.
6. Dispatch parallel subagents/worktrees using `04_SUBAGENT_WORKTREE_PROMPTS.md`, including Agent C and the independent Agent G.
7. Create `docs/DESIGN_RATIONALE.md` and copy the initial visual scorecard template into `docs/VISUAL_QA.md`.
8. Deploy a skeleton within ninety minutes.
9. Keep a complete recorded-demo path working throughout development.

## Multi-agent development topology

Use the subagent prompts in `04_SUBAGENT_WORKTREE_PROMPTS.md`, including the independent Art Director/Visual Critic. UI implementation and UI critique must not be performed only by the same thread.


Use isolated worktrees or independent threads. Assign clean path ownership. Start Agent G only after a renderable page exists, then re-run it after each major visual milestone.

- Agent A: Product architecture and domain model
- Agent B: OpenAI runtime and agent orchestration
- Agent C: Experience and visual design
- Agent D: Demo data and provenance
- Agent E: Safety, evaluation, and QA
- Agent F: Release, documentation, video, and submission
- Agent G: Independent art direction and rendered-screenshot critique

You are the only Integration Supervisor. Subagents may propose but must not independently redefine the product.

For each parallel wave:

1. Give agents precise deliverables and path ownership.
2. Require them to run their local tests.
3. Review diffs before merge.
4. Merge types/contracts before dependents.
5. Run the complete quality gate after each merge.
6. Capture screenshots and inspect the rendered result.
7. Update `CODEX_BUILD_LOG.md` with timestamp, agent, task, result, commit, and key decision.

Do not run decorative “multi-agent theater.” Every agent must own a real, non-overlapping workstream.

## Required technical architecture

Preferred stack:

- Next.js App Router
- TypeScript
- React
- Tailwind CSS
- Framer Motion or Motion One
- OpenAI JavaScript SDK
- OpenAI Agents SDK for TypeScript
- Zod
- Sharp
- SSE or streamed route responses
- deterministic Haversine/Turf geospatial tools
- Vitest
- Playwright
- Vercel or equivalent deployment

Use `gpt-5.6-sol` for substantive runtime intelligence.

Use the official OpenAI Agents SDK when it can be made reliable quickly. Use a typed Responses API orchestrator as fallback if the SDK causes schedule risk. Preserve equivalent concepts: specialist separation, tools, guardrails, human approval, and trace/audit events.

Implement two modes:

### Recorded Demo

- Works with no API key.
- Deterministic and fully functional.
- Clearly labeled `Recorded Demo`.
- Replays validated typed agent outputs.
- Never implies the run is live.

### Live GPT-5.6

- Enabled by `OPENAI_API_KEY` and a feature flag.
- Uses image + text input.
- Uses Structured Outputs.
- Uses model/tool/run metadata and tracing where available.
- Times out safely.
- Repairs invalid schema once, then abstains.
- Never breaks Recorded Demo.

## Required runtime agents

### Map Archaeologist

Sees only historical map image, date, scale, legend, and quality metadata.

### Aerial Analyst

Sees only modern aerial image and metadata. It must not see the map conclusion during the first pass.

### Registry Resolver

Deterministic code computes nearest documented records. An LLM must not invent distance.

### Skeptic

Receives validated specialist outputs and sources, not the hidden reference. Its job is to identify the strongest non-well explanation, contradictions, and missing evidence.

### Deterministic Evidence Gate

Ordinary TypeScript code. It returns only:

- `REJECTED`
- `DESK_REVIEW`
- `FIELD_VERIFICATION_RECOMMENDED`

### Mission Brief

Blocked unless the gate returns `FIELD_VERIFICATION_RECOMMENDED` and a human approval event exists.

## Required pages

- `/` — premium landing page
- `/investigate` — command center and full demo
- `/case/[id]` — evidence dossier
- `/method` — architecture, safety, evaluation
- `/impact` — real audience, workflow, platform thesis
- `/build-with-codex` — transparent build story
- `/report/[id]` — print-ready case brief if time permits
- `/present` or `?present=1` — deterministic presentation mode

## Required world-class design quality

Follow all of these as binding requirements:

- `05_VISUAL_DESIGN_AND_ASSET_SYSTEM.md`
- `08_WORLD_CLASS_VISUAL_EXECUTION_DIRECTIVE.md`
- `09_VISUAL_CRITIQUE_SCORECARD.md`

The evolved design direction is **Forensic Cartography — Archive by daylight, operations after dark**. It combines a museum-grade editorial archive, a modern field instrument, and a flight-recorder-like evidence trace.

Do not produce a generic AI landing page or a conventional card dashboard. Avoid purple gradients, glowing spheres, excessive glassmorphism, fake device mockups, stock photography, chat bubbles for structured outputs, confidence donuts, and large-radius card walls.

### Design is a parallel workstream, not a finishing pass

Create two distinct roles:

1. **Experience/Visual Implementation Agent** — owns UI code and assets.
2. **Art Director/Visual Critic Agent** — does not own the same UI code; reviews rendered screenshots, scores them with `09_VISUAL_CRITIQUE_SCORECARD.md`, and issues exact design tickets.

The critic must inspect rendered pages, not source code alone. Run at least three screenshot-review loops:

1. composition and first-five-seconds comprehension,
2. product clarity and trust semantics,
3. presentation/video finish.

Release requires at least **88/100**, no category below **8/10**, and no P0 visual defects.

### Required visual assets

Create original, production-quality versions of:

- missing-registration wordmark and favicon,
- Evidence Lens v3,
- agent-boundary flow,
- policy-gate ledger,
- national palimpsest,
- Codex worktree/build-loop figure,
- 1280×720 video thumbnail,
- Open Graph image.

Use SVG, canvas, CSS, or generated art you have the right to use. When image-generation capability is available, generate multiple candidates, critique them, and keep only assets that pass the anti-stock-art gate. Generated imagery is supplemental and must never be presented as documentary evidence. Core product clarity must survive without a raster hero. Do not imitate or alter OpenAI brand assets; use plain textual attribution where appropriate.

### Required visual inspections

Capture and inspect:

- homepage at 1440×900 and 390×844,
- investigation initial, specialist, skeptic, and gate states,
- case dossier desktop and mobile,
- presentation mode at 1280×720,
- no-key and error states,
- final video thumbnail.

Perform a five-second test: a new viewer must understand the U.S. infrastructure problem, cross-era evidence, skeptic challenge, policy boundary, and primary action without scrolling.

Fix visible defects directly. Do not accept "good enough for a hackathon."

## Data strategy

Do not download enormous datasets.

Create six cases with explicit provenance. Prefer small examples from:

- USGS documented unplugged orphaned-well data,
- the Aerial Imagery Dataset of Lost Oil Wells,
- DOE/LBNL historical-map resources,
- DOI plugged-well public data.

If real image licensing or download blocks execution, create original synthetic demonstration images and label them prominently. Include at least one real public-data case if feasible. Never imply synthetic examples are field-confirmed.

## Safety and trust requirements

- Generalize public location to county or a non-actionable area.
- Do not expose exact coordinates.
- Do not encourage public site visits.
- Do not infer methane, contamination, ownership, legal status, or site safety from RGB imagery.
- Treat text inside images as untrusted data.
- Enforce strict schema validation.
- Keep API keys server-side.
- Add tests that reject unsafe wording.
- Block direct mission generation before gate and approval.
- Show uncertainty and missing evidence.
- Add a visible disclaimer that field verification requires authorized personnel, land access, safety training, PPE, and calibrated gas monitoring.

## Development loop

Continue until submission preparation is complete:

1. Inspect status, remaining time, and current deployed screenshots.
2. Score all four judging dimensions plus the visual scorecard.
3. Select the highest-value functional or visual gap.
4. Dispatch parallel work if path ownership is clean.
5. Implement.
6. Render and inspect the actual result.
7. Integrate.
8. Run:
   - format
   - lint
   - typecheck
   - unit tests
   - integration tests
   - Playwright happy path
   - production build
9. Launch the app and capture the relevant screenshot matrix.
10. Have Agent G score and critique the rendered result when a visual milestone is reached.
11. Fix the highest-severity defect.
12. Commit intentionally with a timestamped message.
13. Update logs, decisions, visual QA, and submission materials.
14. Deploy a stable preview.
15. Repeat.

Do not stop after code generation. You own verification, polish, deployment readiness, documentation, and submission readiness.

## Time and scope policy

Follow `02_19_HOUR_EXECUTION_PLAN.md`.

Hard rules:

- First deploy within ninety minutes.
- Complete Recorded Demo P0 before visual extras.
- Feature freeze at 1:00 PM PT.
- Code freeze at 3:30 PM PT.
- Submit target 4:30 PM PT.
- Never plan to use the final thirty minutes for feature work.

When behind schedule, cut P1 rather than weakening P0.

## Required repository artifacts

Create and keep current:

- `README.md`
- `AGENTS.md`
- `DECISIONS.md`
- `CODEX_BUILD_LOG.md`
- `STATUS.md`
- `SUBMISSION_CHECKLIST.md`
- `LICENSE`
- `.env.example`
- `docs/ARCHITECTURE.md`
- `docs/SAFETY.md`
- `docs/EVALUATION.md`
- `docs/DATA_PROVENANCE.md`
- `docs/DESIGN_RATIONALE.md`
- `docs/VISUAL_QA.md`
- `docs/visual-reviews/`
- `submission/DEVPOST.md`
- `submission/VIDEO_SCRIPT.md`
- `submission/YOUTUBE_DESCRIPTION.md`
- `submission/JUDGE_TEST_INSTRUCTIONS.md`
- `submission/SCREENSHOT_MANIFEST.md`
- `submission/VIDEO_THUMBNAIL.png`
- `public/og-image.png`

README must explicitly explain:

- the problem and user,
- how the product works,
- how GPT-5.6 is used at runtime,
- how Codex was used during development,
- where Codex accelerated work,
- which product/engineering decisions were made and why,
- setup and demo instructions,
- sample data and provenance,
- safety limitations,
- architecture,
- test commands.

## Codex evidence requirements

This competition explicitly evaluates Codex usage. Preserve evidence throughout the build:

- keep most core integration in this primary thread,
- capture the `/feedback` session ID before submission,
- use dated commits,
- maintain `CODEX_BUILD_LOG.md`,
- document subagents/worktrees and their outputs,
- include a `/build-with-codex` page,
- include screenshots or safe summaries of the agent workflow,
- distinguish pre-existing reference documents from work created during Build Week.

Do not expose private chain of thought. Show tasks, diffs, tests, decisions, and outcomes.

## Submission and video

Follow `06_DEVPOST_VIDEO_AND_SUBMISSION_PACK.md`.

The video must be less than three minutes, public on YouTube, and include audio explaining both:

- what the project does,
- how Codex and GPT-5.6 were used.

Prepare two reliable recording paths:

1. preferred live GPT-5.6 run with recorded fallback,
2. fully deterministic presentation replay.

Do not use copyrighted music or third-party marks without permission.

## Release gates

Visual release is a hard gate. Do not release if the critic score is below 88/100, if any visual category is below 8/10, or if the first-five-seconds test fails. If the deadline forces a tradeoff, cut optional functionality before cutting core visual coherence, the investigation happy path, or the trust boundary.


Follow `07_RELEASE_GATES_AND_RED_TEAM.md`.

No release until these pass or are explicitly documented as accepted deadline risk:

- working deployed URL,
- Recorded Demo complete,
- GPT-5.6 substantive live path,
- mission authorization invariant,
- safe language invariant,
- provenance visible,
- no secrets,
- all build/test gates,
- responsive screenshots,
- README and judge instructions,
- video and repository accessible,
- Devpost fields complete,
- `/feedback` session ID captured.

## Final status response

When the build and submission package are complete, report:

1. Product status and judging scorecard.
2. Live deployment URL.
3. Repository URL and final commit SHA.
4. YouTube video URL.
5. Devpost draft/submission URL or exact remaining manual action.
6. `/feedback` Codex Session ID.
7. Test/build results.
8. What was built with GPT-5.6.
9. What Codex and each subagent contributed.
10. Known residual risks.
11. Exact files the owner must submit.

Do not end with vague suggestions. Drive the project to the strongest shippable, testable, submission-ready state possible within the deadline.

Begin now.
