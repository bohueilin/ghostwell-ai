# GhostWell AI — OpenAI Build Week: Start Here

**Authoritative plan version:** 3.0 — World-Class Design Edition  
**Competition:** OpenAI Build Week 2026  
**Primary category:** Work & Productivity  
**Submission deadline:** Tuesday, July 21, 2026 at **5:00 PM Pacific**  
**Internal submission target:** **4:30 PM Pacific**  
**Project owner:** Bo-Huei Lin  
**Build model and coding system:** GPT-5.6 Sol + Codex  
**Runtime model:** GPT-5.6 Sol through the OpenAI Responses API / Agents SDK

---

## Executive decision

Build and submit **GhostWell AI — Find what the map forgot.**

GhostWell is an evidence-first, multimodal investigation workspace for U.S. orphan-well program teams. It reconciles historical maps, modern aerial imagery, and public well records; runs independent specialist and skeptic agents; applies a deterministic policy gate; and produces an auditable recommendation for authorized field verification.

The project is entered in **Work & Productivity** because it makes environmental and public-infrastructure teams substantially faster and more reliable at a real back-office and field-operations workflow.

This package supersedes the earlier Cerebras/Gemma plan and the v2 OpenAI package. The concept remains GhostWell, but implementation, judging, submission, and visual execution are now optimized for **OpenAI Build Week, Codex, GPT-5.6, and a world-class rendered product experience**.

---

## Important deadline correction

The official deadline is **July 21 at 5:00 PM PT**. At approximately 9:53 PM PT on July 20, the remaining window is about nineteen hours, not twenty-six. The execution plan therefore protects the last thirty minutes for Devpost submission and assumes the working build must be frozen by 3:30 PM.

Do not plan against midnight.

---

## What to give ChatGPT 5.6 Sol Desktop

Place this entire folder in the root of a new or existing project directory and open that directory in the ChatGPT/Codex desktop app.

The folder should contain:

1. `00_START_HERE.md`
2. `01_GHOSTWELL_OPENAI_BUILD_WEEK_PRD_V3.md`
3. `02_19_HOUR_EXECUTION_PLAN.md`
4. `03_SOL_AUTONOMOUS_MASTER_PROMPT.md`
5. `04_SUBAGENT_WORKTREE_PROMPTS.md`
6. `05_VISUAL_DESIGN_AND_ASSET_SYSTEM.md`
7. `06_DEVPOST_VIDEO_AND_SUBMISSION_PACK.md`
8. `07_RELEASE_GATES_AND_RED_TEAM.md`
9. `08_WORLD_CLASS_VISUAL_EXECUTION_DIRECTIVE.md`
10. `09_VISUAL_CRITIQUE_SCORECARD.md`
11. `10_DESIGN_DIRECTOR_OVERRIDE_PROMPT.md` for an already-running build thread
12. `design-reference-preview/` with an art-direction prototype and screenshots
13. `visuals/` with original directional assets
14. `reference/` with the earlier GhostWell documents for background only

Then paste the full contents of `03_SOL_AUTONOMOUS_MASTER_PROMPT.md` into the main Codex thread.

That is the only project instruction the primary agent should need.

---

## Preflight the owner should do once

These checks are useful but the agent must continue in demo mode even if any optional credential is missing.

- Be logged into ChatGPT/Codex Desktop.
- Open or create the project folder as a Git repository.
- Make GitHub credentials available if you want the agent to push automatically.
- Make a deployment provider available, preferably Vercel, Cloudflare Pages, or another provider already authenticated on the machine.
- Set `OPENAI_API_KEY` if available. The site must still work without it through a clearly labeled recorded-demo mode.
- Be logged into Devpost and YouTube in the browser if browser automation is available.

The agent is authorized to make all ordinary engineering, design, repository, dependency, testing, deployment, documentation, and submission-preparation decisions without asking for confirmation. It must never print or commit credentials.

---

## Non-negotiable outcome

By 3:30 PM PT, the project must have:

- A deployed, public, coherent website.
- A complete happy-path demo that works without an API key.
- A live GPT-5.6 mode when an API key is present.
- A meaningful multi-agent workflow using the official OpenAI Agents SDK or a typed Responses API orchestration layer.
- At least one real or properly licensed public-data case, plus clearly labeled synthetic/curated cases if needed.
- A deterministic gate that prevents an AI hypothesis from becoming an operational recommendation without policy checks.
- A polished presentation mode designed for 1280×720 video.
- An original visual identity, wordmark, Evidence Lens, Open Graph image, and thumbnail.
- Three independent rendered-screenshot critique rounds with a final score of at least 88/100.
- A public or judge-accessible repository.
- A README explaining how Codex and GPT-5.6 were used.
- A Codex build log and commit history proving new work during the submission period.
- A less-than-three-minute YouTube demo with audio.
- The `/feedback` Codex Session ID from the thread where most core functionality was built.
- A completed Devpost draft ready to submit.

---

## Product thesis

> **AI should not be trusted because it sounds certain. It should be trusted because independent evidence is checked, permission is gated, and the trace shows why.**

Operating model:

> **Model proposes. Specialists inspect. A skeptic challenges. Policy gates. A human authorizes. The trace proves.**

The first use case is orphan wells. The platform thesis is broader:

> **A civic field-intelligence layer for physical infrastructure that modern databases forgot.**

---

## Judging strategy

OpenAI Build Week scores four equally weighted dimensions:

1. **Technological implementation** — substantial, skillful Codex use and a non-trivial working implementation.
2. **Design** — a complete, coherent product experience rather than a technical proof of concept.
3. **Potential impact** — a credible solution for a real audience and problem.
4. **Quality of the idea** — creativity, novelty, and differentiation.

GhostWell should visibly map to all four:

| Criterion | Winning proof |
|---|---|
| Technological implementation | Codex multi-agent worktrees, GPT-5.6 multimodal runtime, Agents SDK tracing, structured outputs, deterministic tools, tests, deployment |
| Design | Original Forensic Cartography system, five-second hero, coherent investigation instrument, evidence dossier, presentation mode, screenshot-based visual QA |
| Potential impact | Specific state/federal/Tribal program workflow, scarce inspection resources, auditable field decisions |
| Quality of idea | Cross-era evidence archaeology, skeptic agent, policy-gated physical action, reusable civic-intelligence platform |

---

## Hard prioritization

### P0 — required to submit

- Landing page
- Scan command center
- Six curated cases
- Historical-map and aerial specialist agents
- Deterministic registry resolver
- Skeptic agent
- Deterministic gate
- Case dossier and audit trail
- Recorded-demo mode
- Live GPT-5.6 mode
- Presentation mode
- Tests, deployment, README, demo video, Devpost copy

### P1 — add only after P0 is green

- Interactive U.S. map
- Image upload
- Reference-mask reveal
- Exportable report
- OpenAI trace link or trace-ID display
- Additional visual transitions

### P2 — cut without regret

- National-scale crawling
- Model training
- Real-time satellite acquisition
- Authentication/RBAC
- Persistent multi-user database
- Mobile app
- Full GIS editing
- Live regulatory APIs
- Autonomous dispatch

---

## First command to the agent

Paste `03_SOL_AUTONOMOUS_MASTER_PROMPT.md` into the main Codex thread. The agent should immediately:

1. Inspect the directory and environment.
2. Create or verify the Git repository.
3. Create `AGENTS.md`, `DECISIONS.md`, `CODEX_BUILD_LOG.md`, and `STATUS.md`.
4. Establish the main integration branch.
5. Dispatch isolated subagents/worktrees from `04_SUBAGENT_WORKTREE_PROMPTS.md`, including separate UI implementation and Art Director/Critic agents.
6. Deploy a skeleton immediately using the real visual tokens and identity—not a generic placeholder theme.
7. Integrate, render, screenshot, critique, and test continuously.
8. Keep the Devpost draft and demo script current throughout the build.

---

## World-class design mandate

Visual design is a P0 judged capability. The implementation must follow the archive-to-operations art direction and must not look like a generic AI/Tailwind dashboard.

The primary agent must:

1. assign Agent C to implement the visual system,
2. assign Agent G to independently critique rendered screenshots,
3. run three visual review loops,
4. fix all P0 design tickets,
5. reach at least 88/100 with no category below 8/10,
6. capture the complete screenshot matrix,
7. and produce a video thumbnail that reads at mobile size.

Cut optional product features before cutting the investigation happy path, trust boundary, or visual coherence.

---

## Sources of truth

Competition and OpenAI requirements:

- https://openai.com/build-week/
- https://openai.devpost.com/
- https://openai.devpost.com/rules
- https://developers.openai.com/api/docs/models/gpt-5.6-sol
- https://developers.openai.com/api/docs/guides/structured-outputs
- https://developers.openai.com/api/docs/guides/agents
- https://developers.openai.com/api/docs/guides/agents/integrations-observability

GhostWell public-data sources:

- https://www.usgs.gov/tools/united-states-documented-unplugged-orphaned-oil-and-gas-well-dow-dataset-viewer
- https://www.nature.com/articles/s41597-024-03820-0
- https://www.osti.gov/biblio/2452768
- https://catalog.data.gov/dataset/united-states-plugged-orphaned-oil-and-gas-well-dataset

---

## Final instruction

Do not broaden the product. Do not restart ideation. Do not chase model training. Build the strongest possible GhostWell submission and make every visible surface reinforce this sentence:

> **Find what the map forgot — without confusing an AI hypothesis for permission to act.**
