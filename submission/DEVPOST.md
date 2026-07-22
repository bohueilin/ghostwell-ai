# GhostWell AI — Devpost Submission Draft

**Deployed candidate:** `ddd47d0294b89f0d179ff5ab320540a443bed7de`

**Immutable rollback:** `66d6540476bf8f4105db77b29c91bf2df3a8105c`

## Required fields

- **Project:** GhostWell AI
- **Tagline:** Find what the map forgot.
- **Category:** Work & Productivity
- **Repository:** https://github.com/bohueilin/ghostwell-ai/tree/main
- **Exact deployed source:** https://github.com/bohueilin/ghostwell-ai/tree/ddd47d0294b89f0d179ff5ab320540a443bed7de
- **Live project:** https://ghostwell-ai.bohueilin.chatgpt.site — public and signed-out verified
- **Public YouTube demo:** `[YOUTUBE_URL]`
- **Codex /feedback Session ID:** `019f8331-64fa-79d2-8de1-cfbfda2d3cc3`
- **License:** MIT for code and original project assets; source context retains its listed terms.

## Short description

GhostWell AI tackles a meaningful U.S. infrastructure problem: orphan-well teams must reconcile historical maps, modern aerial imagery, and fragmented public records before deciding where scarce field-verification resources should go. Multimodal GPT-5.6 specialists inspect separate evidence, a Skeptic Agent challenges the leading hypothesis, deterministic policy returns a bounded disposition, human authorization remains separate, and an auditable trace shows exactly what happened.

## Inspiration

America has physical infrastructure that modern databases forgot. Legacy wells may be described across old paper maps, state records, aerial imagery, and field knowledge that do not align cleanly. Program teams need to reconcile those fragments before spending limited inspection time.

The dangerous failure mode is not only missing a visual cue. It is turning an uncertain AI interpretation into physical-world action without enough evidence, challenge, permission, or accountability.

## What it does

GhostWell is an evidence-first investigation workspace for authorized orphan-well program teams.

1. A **Map Archaeologist** inspects only the historical map.
2. An **Aerial Analyst** independently inspects only the modern image.
3. A deterministic **Registry Resolver** computes nearby public-record relationships.
4. A **Skeptic Agent** searches for the strongest alternative explanation, missing evidence, and the next disconfirming check.
5. A deterministic **Evidence Gate** returns only `REJECTED`, `DESK_REVIEW`, or `FIELD_VERIFICATION_RECOMMENDED`.
6. In Recorded Demo, the server authors an explicit, labeled demonstration authority event; it does not represent authenticated human identity. Live mode requires authenticated server-side reviewer authority before a field-verification brief can be generated and fails closed otherwise.
7. The dossier preserves the evidence, challenge, policy result, limitations, and authorization boundary in one trace.

The strongest machine disposition is exactly `FIELD_VERIFICATION_RECOMMENDED`. It is a recommendation for professional follow-up—not permission to enter land or a substitute for field-safety procedures. GhostWell does not infer hazards or site safety from ordinary imagery, and public cases never expose exact candidate locations.

## How we built it

The Live path uses **multimodal GPT-5.6 specialists** through the OpenAI Responses API and Structured Outputs. Historical-map analysis, aerial analysis, and the Skeptic Agent each receive bounded evidence and return typed findings. Deterministic TypeScript—not a model—handles registry distance, policy, redaction, and enforcement around the authorization boundary; it cannot supply human authorization. Zod contracts keep the model-visible boundary explicit.

The credential-free **Recorded Demo** replays validated typed outputs through the same evidence and policy contracts and is always labeled as recorded. It cannot call OpenAI. The feature-flagged Live path is server-only; this submission does not claim a credential-backed Live validation run.

**Codex-assisted delivery** let us divide architecture, agent runtime, safety evaluation, data provenance, visual design, and release evidence across parallel workstreams while preserving one product contract:

> Model proposes. Specialists verify. Policy decides. Humans authorize. Trace proves.

Here, **Specialists verify** means they verify source and evidence integrity—not field truth, identity, permission, or authorization. The Skeptic challenges the hypothesis; deterministic policy decides only the machine disposition; humans alone authorize real-world action; and the trace records each boundary.

The exact-candidate Round 5 visual review covered **29 captures** and scored **92/100**, with **0 P0**, **2 disclosed non-blocking P1s**, and **no baseline regression**.

## Challenges

The hardest work was designing trustworthy boundaries rather than maximizing model confidence:

- keeping the visual specialists independent to reduce anchoring;
- preventing a model from inventing geospatial facts;
- making disagreement and missing evidence legible;
- keeping deterministic policy mechanically separate from human authorization;
- creating a reliable no-credential demo without representing replayed output as Live.

## Accomplishments

- Built a complete cross-era evidence workflow rather than a single detector.
- Separated multimodal specialists and added a deliberately adversarial Skeptic Agent.
- Made deterministic policy, human authorization, and the trace visibly distinct.
- Created an original **Forensic Cartography** experience: archive by daylight, operations after dark.
- Delivered a credential-free Recorded Demo plus a substantive, feature-flagged GPT-5.6 Live path.
- Added automated policy, safety, accessibility, and integration checks around the governed workflow.

## What we learned

Capable models make more analysis possible, but capability alone does not create trust. Trust comes from separating evidence, verification, permission, and accountability—and making each boundary inspectable.

## What is next

The orphan-well workflow is a wedge for a broader **Civic Field Intelligence Layer**. The same governed-investigation primitives can support abandoned mines, brownfields, stormwater assets, culverts, sewer outfalls, legacy tanks, and post-disaster inspection—places where the physical world and modern records no longer agree.

## Technologies

GPT-5.6 Sol, Codex, OpenAI Responses API, Structured Outputs, OpenAI Agents SDK (installed; replaceable runner boundary), Next.js, React, TypeScript, Zod, Motion, Vinext, Vitest, Playwright, multimodal AI, geospatial analysis, and human-in-the-loop safety.
