# GhostWell AI — Devpost Submission Draft

## Required fields

- **Project:** GhostWell AI
- **Tagline:** Find what the map forgot.
- **Category:** Work & Productivity
- **Repository:** https://github.com/bohueilin/ghostwell-ai
- **Live project:** https://ghostwell-ai.bohueilin.chatgpt.site — private checkpoint; replace this note only after final public/signed-out verification
- **Public YouTube demo:** `[YOUTUBE_URL]`
- **Codex /feedback Session ID:** `019f8331-64fa-79d2-8de1-cfbfda2d3cc3`
- **License:** MIT for code and original project assets; source context retains its listed terms.

## Short description

GhostWell AI helps authorized U.S. orphan-well teams reconcile historical maps, modern aerial imagery, and public records. In Live mode, independent GPT-5.6 specialists inspect separate evidence; a Skeptic searches for the strongest alternative explanation; and deterministic policy plus a server-enforced approval boundary controls whether field verification can be recommended. A credential-free Recorded Demo exercises the same typed evidence and policy contracts without pretending that replayed output is Live.

## Inspiration

America has physical infrastructure that modern databases forgot. Legacy oil and gas wells may be documented across old paper maps, state records, aerial imagery, and field knowledge that do not align cleanly. Program teams must reconcile these fragments before spending scarce inspection resources.

The dangerous failure mode is not only missing a visual cue. It is turning an uncertain AI interpretation into a physical-world action without enough evidence or accountability.

## What it does

GhostWell is an evidence-first investigation workspace for authorized orphan-well program teams.

For each candidate case:

1. A **Map Archaeologist** inspects only the historical map.
2. An **Aerial Analyst** independently inspects only the modern image.
3. A deterministic **Registry Resolver** computes nearby record relationships.
4. A **Skeptic** tries to disprove the candidate and identifies missing evidence.
5. A deterministic **Evidence Gate** returns rejected, desk review, or field verification recommended.
6. A matching server-recorded approval is required before GhostWell can generate a field-verification brief. Recorded Demo uses an explicit demonstration authority; Live mode refuses approval until authenticated server-side reviewer identity exists.
7. The complete evidence and decision trace remains visible in the case dossier.

GhostWell never calls an unverified candidate a confirmed well, never infers methane or site safety from ordinary imagery, and never publishes exact candidate coordinates.

## How we built it

The live path uses **GPT-5.6 Sol** for bounded image-and-text reasoning over separate historical-map, aerial-image, Skeptic, and gated mission-brief tasks. Structured Outputs constrain each result. The current execution path is a typed **OpenAI Responses API** adapter with independent prompt envelopes, cancellation, one schema-repair attempt, and typed abstention. The repository also includes the **OpenAI Agents SDK**, while the seven-node topology and `AiProvider` port keep orchestration replaceable without moving policy or permission into a model. Deterministic TypeScript handles geospatial distance, policy gating, redaction, and mission authorization. Live mission generation is implemented but remains unreachable in this prototype because Live approval fails closed until authenticated reviewer authority exists. No credential-backed Live smoke was run for this release; the verified judge path is Recorded Demo.

The credential-free **Recorded Demo** replays validated typed outputs through the same state and policy contracts and is always labeled as recorded.

**Codex** acted as the integration command center. Parallel agents in isolated worktrees owned architecture, runtime, visual design, data/provenance, safety/evaluation, release materials, and independent visual critique. The primary integration task reviewed each diff, ran quality and browser gates, deployed checkpoints, and maintained dated build and decision records. The Art Director/Critic reviewed actual screenshots rather than source code across three recorded reject-and-fix rounds. The final round passed at 92/100, with every category at least 8/10 and no P0 defect.

## Challenges

The hardest work was designing boundaries rather than maximizing model confidence:

- keeping visual specialists independent to reduce anchoring;
- preventing a model from inventing geospatial facts;
- making disagreement and missing evidence legible;
- blocking operational output behind deterministic policy and human approval;
- creating a reliable no-credential demo without representing replayed output as live.

## Accomplishments

- A complete cross-era evidence workflow rather than a single detector.
- Meaningfully separated multimodal specialists.
- A deliberately adversarial Skeptic step.
- Deterministic policy and scoped approval boundaries that reject browser-authored identity.
- An original **Forensic Cartography** experience: archive by daylight, operations after dark.
- Structured provenance and an audit trace.
- Credential-free Recorded Demo plus a substantive, feature-flagged live GPT-5.6 path.
- Automated policy, safety, and integration checks, plus browser coverage for reflow, zoom, focus, keyboard-oriented contracts, and the governed happy/negative paths.

## What we learned

Fast, capable models make more analysis possible, but capability alone does not create trust. Trust comes from the surrounding product separating evidence, verification, permission, and accountability.

## What is next

The orphan-well workflow is a wedge for a broader **Civic Field Intelligence Layer**. The same primitives can support abandoned mines, brownfields, stormwater assets, culverts, sewer outfalls, legacy tanks, and post-disaster inspection—places where the physical world and modern records no longer agree.

## Technologies

GPT-5.6 Sol, Codex, OpenAI Responses API, Structured Outputs, OpenAI Agents SDK (installed; replaceable runner boundary), Next.js, React, TypeScript, Zod, Motion, Vinext, Vitest, Playwright, multimodal AI, geospatial analysis, human-in-the-loop safety.
