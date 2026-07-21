# GhostWell AI — Devpost, Demo Video, and Submission Pack

## Official submission facts

- Competition: OpenAI Build Week 2026
- Deadline: Tuesday, July 21, 2026 at 5:00 PM Pacific
- Internal target: 4:30 PM Pacific
- Category: Work & Productivity
- Demo video: public YouTube, less than three minutes, with audio
- Repository: public with relevant licensing, or private and shared with the specified judge accounts
- Required: `/feedback` Codex Session ID from the thread where most core functionality was built

---

## Project identity

### Name

**GhostWell AI**

### Tagline

**Find what the map forgot.**

### One-line description

GhostWell is a GPT-5.6-powered evidence workspace that reconciles historical maps, modern aerial imagery, and public records to help authorized U.S. orphan-well teams decide where field verification is warranted—and shows exactly why.

### Category

**Work & Productivity**

### Technology tags

- GPT-5.6 Sol
- Codex
- OpenAI Agents SDK
- OpenAI Responses API
- Multimodal AI
- Structured Outputs
- Next.js
- TypeScript
- Geospatial analysis
- Human-in-the-loop
- AI safety

---

## Devpost short description

GhostWell AI helps U.S. orphan-well program teams reconcile historical maps, modern aerial imagery, and public well records. Independent GPT-5.6 specialists inspect separate evidence, a Skeptic Agent searches for the strongest alternative explanation, and a deterministic policy gate controls whether a case can be recommended for authorized field verification. Every conclusion remains traceable to its source.

---

## Devpost full description

### Inspiration

America has physical infrastructure that modern databases forgot. Legacy oil and gas wells may be documented across old paper maps, state records, aerial imagery, and field knowledge that do not align cleanly. Program teams must reconcile these fragments before spending scarce inspection resources.

The dangerous failure mode is not merely missing a visual cue. It is turning an uncertain AI interpretation into a physical-world action without enough evidence or accountability.

### What it does

GhostWell AI is an evidence-first investigation workspace for authorized orphan-well program teams.

For each candidate case:

1. A **Map Archaeologist** inspects only the historical map.
2. An **Aerial Analyst** independently inspects only the modern image.
3. A deterministic **Registry Resolver** checks nearby public records.
4. A **Skeptic Agent** tries to disprove the candidate and identifies missing evidence.
5. A deterministic **Evidence Gate** returns rejected, desk review, or field verification recommended.
6. A human approval event is required before GhostWell can generate a field-verification brief.
7. The complete evidence and decision trace remains visible in the case dossier.

GhostWell never calls an unverified candidate a confirmed well and never infers methane or site safety from ordinary imagery.

### How we built it

The application uses **GPT-5.6 Sol** for multimodal reasoning over historical-map and aerial-image evidence. Typed Structured Outputs constrain every specialist and skeptic result. The **OpenAI Agents SDK** or a typed Responses API orchestration layer coordinates independent agents, tools, guardrails, and trace metadata. Deterministic TypeScript handles geospatial record distance, policy gating, and mission authorization.

The product was developed with **Codex** as an engineering command center. Parallel Codex agents worked in isolated worktrees on architecture, OpenAI runtime, visual design, demo data, safety/evaluation, and release documentation. A primary integration thread reviewed and merged each wave, ran tests and browser checks, and maintained a dated build log and decision record. A separate Art Director/Critic thread reviewed rendered screenshots in three rounds so the same agent did not grade its own interface work.

### Challenges

The most important challenge was not maximizing model confidence. It was designing boundaries:

- keeping visual specialists independent to reduce anchoring,
- preventing the model from inventing geospatial facts,
- making disagreement legible,
- blocking operational output behind deterministic policy and human approval,
- creating a reliable no-credential demo without misrepresenting recorded output as live.

### Accomplishments

- A complete cross-era evidence workflow rather than a single detector.
- Meaningfully separated multimodal agents.
- A deliberately adversarial skeptic step.
- Deterministic policy and human approval boundaries.
- An original Forensic Cartography visual system, a polished public product experience, and purpose-built presentation mode.
- Structured provenance and audit events.
- Recorded and live GPT-5.6 modes.
- Automated safety, gate, and end-to-end tests.

### What we learned

Fast, capable models make it possible to run more analysis, but capability alone does not create trust. Trust comes from how the surrounding product separates evidence, verification, permission, and accountability.

### What is next

The orphan-well workflow is a wedge for a broader **Civic Field Intelligence Layer**. The same primitives can support abandoned mines, brownfields, stormwater assets, culverts, sewer outfalls, legacy tanks, and post-disaster inspection—places where the physical world and modern records no longer agree.

---

## Video art direction

The demo must look like a short product film, not an improvised screen recording.

### Visual arc

1. **Archive:** warm historical source, large editorial typography.
2. **Registration:** the cross-era Evidence Lens aligns the past and present.
3. **Operations:** the interface shifts into the dark investigation instrument.
4. **Challenge:** vermilion Skeptic path interrupts the apparent match.
5. **Permission:** amber policy rules resolve; human authorization remains separate.
6. **Trace:** the dossier and audit ledger close the loop.
7. **Return:** finish on the hero line and registration mark.

### Frame rules

- Use the dedicated 1280×720 presentation route wherever possible.
- Keep one focal point per shot.
- Primary labels must remain readable on a phone-sized YouTube player.
- Avoid cursor circling, frantic scrolling, and tiny source-code views.
- Hold every important state for at least 1.2 seconds after it resolves.
- Cut on semantic transitions, not arbitrary animation moments.
- Use hard cuts or restrained dissolves; no template transitions.
- Do not add generic cinematic music. Clear narration and interface sound, if any, are enough.

### Opening frame

The first two seconds must show:

- GhostWell wordmark,
- `Find what the map forgot.`,
- historical/current evidence seam,
- and a small `Built with GPT-5.6 + Codex` line.

### Closing frame

Use a clean archive surface with:

> **Perception is not permission.**

Then resolve to:

> **Find what the map forgot.**


---

## Two-minute-forty-second demo script

Target runtime: 2:30–2:50. Never exceed 2:59.

### 0:00–0:12 — Hook

**Visual:** Purpose-built opening frame. A warm historical map and dark modern aerial field align through the Evidence Lens; the wordmark and headline are already readable.

**Narration:**

> America has physical infrastructure that modern databases forgot. Orphan-well teams may need to reconcile old maps, modern aerial imagery, and incomplete public records before they know where to send a field crew.

### 0:12–0:25 — Product thesis

**Visual:** Scroll to evidence flow; open investigation.

**Narration:**

> GhostWell is an evidence-first investigation workspace built with GPT-5.6 and Codex. It does not ask one model for a confident answer. It separates evidence, challenge, permission, and accountability.

### 0:25–0:42 — Start case

**Visual:** Select case, show provenance, click Run.

**Narration:**

> I’ll open a curated U.S. case. The public demo generalizes the location and labels every source as real, curated, synthetic, recorded, or live.

### 0:42–1:08 — Independent specialists

**Visual:** Parallel Map Archaeologist, Aerial Analyst, Registry Resolver.

**Narration:**

> The Map Archaeologist sees only the historical map. The Aerial Analyst sees only the modern image, so it cannot anchor on the first agent’s conclusion. A deterministic registry tool—not a language model—calculates the nearest documented record.

### 1:08–1:28 — Skeptic

**Visual:** Skeptic panel challenges candidate.

**Narration:**

> Then a Skeptic Agent receives the validated evidence and tries to disprove the hypothesis. It identifies the strongest non-well explanation, contradictions, and what evidence is still missing.

### 1:28–1:48 — Gate and human boundary

**Visual:** Gate rules evaluate; human approval control remains locked until disposition.

**Narration:**

> A deterministic policy gate decides whether the case is rejected, held for desk review, or recommended for authorized field verification. Even then, a human approval event is required before a mission brief can be generated.

### 1:48–2:03 — Trace and safety

**Visual:** Dossier, provenance, audit timeline.

**Narration:**

> Every observation is tied to a source, and the trace records model calls, tools, disagreements, policy rules, and approval. GhostWell never calls an unverified candidate confirmed and never infers methane or site safety from an ordinary image.

### 2:03–2:28 — How Codex and GPT-5.6 were used

**Visual:** `/build-with-codex`; show the worktree figure, one before/after visual-QA pair, tests, and the dated build trace. Do not show tiny terminal text for more than two seconds.

**Narration:**

> GPT-5.6 Sol powers the multimodal specialists and skeptic through structured outputs. Codex built the product through parallel isolated worktrees for architecture, runtime, design, data, safety, and release. The integration thread reviewed each diff, ran the tests, inspected the UI, and deployed the result.

### 2:28–2:43 — Impact and close

**Visual:** Impact page, then hero closing frame.

**Narration:**

> GhostWell begins with orphan wells, but the same evidence-and-permission layer can help teams investigate abandoned mines, brownfields, culverts, and other infrastructure that the database forgot. Find what the map forgot—without confusing an AI hypothesis for permission to act.

---

## Recording shot list

1. Clean hero at 1440×900.
2. Start investigation.
3. Source-provenance badge close-up.
4. Parallel agents.
5. Registry distance tool.
6. Skeptic alternative hypothesis.
7. Gate rule cards.
8. Human approval.
9. Dossier/audit timeline.
10. `/build-with-codex` worktree and test story.
11. Impact/platform view.
12. Before/after visual-QA frame proving design iteration.
13. Closing archive frame with the registration mark.

Use zoom/cursor deliberately. Avoid rapid scrolling.

---

## Recording preparation

- Use a dedicated browser profile or clean window.
- Disable notifications.
- Hide bookmarks and personal extensions when possible.
- Close email, calendar, chat, API dashboards, and unrelated tabs.
- Never display `.env`, API keys, GitHub tokens, or personal data.
- Use 1440×900 or 1920×1080 capture.
- Record system audio only if needed; no copyrighted music.
- Use an external or high-quality microphone.
- Keep cursor movements slow and purposeful.
- Record a deterministic fallback take.

---

## YouTube metadata

### Title

GhostWell AI — Find What the Map Forgot | OpenAI Build Week 2026

### Description

GhostWell AI is an evidence-first multimodal investigation workspace for U.S. orphan-well program teams.

Independent GPT-5.6 agents inspect historical maps and modern aerial imagery, deterministic tools check public well records, a Skeptic Agent challenges each candidate, and a policy gate plus human approval controls whether field verification can be recommended.

Built with GPT-5.6 Sol, Codex, the OpenAI Agents SDK, Next.js, and TypeScript for OpenAI Build Week 2026.

Live demo: [URL]  
Repository: [URL]

GhostWell is a prototype for authorized professional workflows. It does not confirm physical wells, detect methane from RGB imagery, or replace field inspection and safety procedures.

### Chapters

- 0:00 The forgotten-infrastructure problem
- 0:12 GhostWell product thesis
- 0:25 Cross-era investigation
- 0:42 Independent GPT-5.6 specialists
- 1:08 Skeptic Agent
- 1:28 Deterministic gate and human approval
- 1:48 Evidence trace and safety
- 2:03 Built with Codex and GPT-5.6
- 2:28 Impact and platform vision

---

## Thumbnail

Size: **1280×720**. Design it as a high-end editorial poster, not a screenshot collage.

### Composition

- Left 42%: archive-limestone field with a simplified historical well-symbol hypothesis.
- Right 58%: carbon aerial field with one outlined surface cue.
- A precise vertical registration seam crosses both.
- One vermilion Skeptic path interrupts the match.
- The missing-registration mark appears small in the upper-left.

### Text

Use no more than three text elements:

1. `GHOSTWELL AI` — small wordmark
2. `FIND WHAT THE MAP FORGOT` — large headline
3. `GPT-5.6 + CODEX` — compact badge

### Requirements

- Headline readable at 320 px wide.
- No UI collage, faces, dramatic oil rigs, flames, or literal ghost.
- No more than one accent color plus the Skeptic vermilion.
- Export PNG and WebP.
- Agent G must score the thumbnail for one-idea clarity and mobile legibility.

---

## Judge test instructions

### Fast path — no credentials

1. Open the live URL.
2. Click **Run an Evidence Investigation**.
3. Keep **Recorded Demo** selected.
4. Choose the featured case.
5. Click **Run Investigation**.
6. Review the independent agents, skeptic, and gate.
7. Record human approval when enabled.
8. Open the case dossier and provenance.
9. Visit `/build-with-codex` for implementation evidence.

Expected time: under three minutes.

### Live GPT-5.6 path

If the deployed demo exposes a controlled live mode:

1. Select **Live GPT-5.6**.
2. Run the designated sample case.
3. Model results may vary; the schema, gate, and safety rules remain deterministic.

If judges run locally, set `OPENAI_API_KEY` according to `.env.example`.

---

## README Codex collaboration section

Use a section titled `How Codex built GhostWell`.

Include:

- primary Integration Supervisor session,
- seven subagents/worktrees, including an independent visual critic,
- a diagram,
- dated commit timeline,
- examples of Codex-generated implementation,
- examples of human product decisions and constraints,
- automated test and visual-inspection loop,
- `/feedback` session ID placeholder or submission-only note,
- statement that prior PRD concepts existed but the implementation and documented Build Week extensions were created during the submission period.

Do not claim Codex made decisions that were actually made by the owner. Show collaboration honestly.

---

## Required links and fields checklist

- [ ] Project name
- [ ] Category: Work & Productivity
- [ ] Short description
- [ ] Full description
- [ ] Technologies
- [ ] Live project URL
- [ ] Repository URL
- [ ] Public YouTube URL
- [ ] `/feedback` Codex Session ID
- [ ] Team member(s)
- [ ] Screenshots
- [ ] License
- [ ] Test credentials if any
- [ ] Data/source attribution
- [ ] Submission confirmed before 5:00 PM PT

---

## Final submission quality test

A judge who watches only the first thirty seconds should understand:

- the real-world problem,
- the user,
- the product,
- why it is different.

A judge who watches the whole video should understand:

- GPT-5.6’s substantive runtime role,
- Codex’s substantive build role,
- the multi-agent and deterministic architecture,
- the trust boundary,
- the credible impact.

A judge who opens the site should find:

- a working demo with no credentials,
- a coherent visual system,
- no misleading claims,
- clear provenance,
- an easy reset.

A judge who opens the repository should find:

- readable code,
- tests,
- architecture and safety docs,
- clear setup,
- Codex collaboration evidence,
- a current deployment.
