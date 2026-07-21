# GhostWell AI — Visual Design and Asset System v3

**Design status:** P0 product requirement  
**Authority:** This file plus `08_WORLD_CLASS_VISUAL_EXECUTION_DIRECTIVE.md`  
**Release gate:** `09_VISUAL_CRITIQUE_SCORECARD.md`

---

## Executive design decision

GhostWell must be experienced as **a premium evidence instrument**, not a hackathon dashboard.

The visual system combines:

- the tactile authority of an American cartographic archive,
- the precision of a modern field-operations console,
- the legibility of investigative journalism,
- and the restraint of a safety-critical system.

Working art direction:

> **Forensic Cartography — Archive by daylight, operations after dark.**

This evolves the earlier “Civic Noir” direction by adding a clear material transition and a more editorial, typography-led homepage.

---

## Design principles

### 1. Typography before decoration

The product should remain visually compelling with every background texture removed. Hierarchy, grid, and composition come first.

### 2. The interface explains the trust model

Evidence, interpretation, challenge, policy, human authorization, and trace must have different visual grammars.

### 3. Two surfaces, one system

- **Archive surface:** warm, tactile, editorial.
- **Operations surface:** dark, precise, instrument-like.

The seam between them is the signature visual.

### 4. Restraint signals credibility

No visual element should imply more certainty, danger, or technical sophistication than the product can support.

### 5. Every key state works as a still image

Motion enhances causality, but judges must understand the screen when the video is paused.

---

## Brand core

### Name

**GhostWell AI**

### Headline

**Find what the map forgot.**

### Product descriptor

**An evidence operating system for America's forgotten infrastructure.**

### Trust line

**Independent perception. Adversarial challenge. Deterministic permission. Human authorization. Full trace.**

### Logo

Create an original missing-registration mark:

- four incomplete crop/register corners,
- a missing center coordinate,
- one subtle offset survey tick,
- paired with a restrained wordmark.

Avoid:

- literal ghosts,
- derricks,
- flames,
- AI sparkles,
- brains,
- shields,
- or generic location pins.

---

## Material system

### Archive

Used for:

- landing-page editorial sections,
- historical map source panels,
- report covers,
- quotations and thesis statements.

Properties:

- limestone base
- ink-black text
- contour lines
- thin technical rules
- subtle paper noise
- measured asymmetry

### Operations

Used for:

- investigation workspace,
- agent states,
- policy gate,
- trace viewer,
- live/recorded system state.

Properties:

- carbon background
- graphite panels
- precise grid
- low-radius containers
- monospaced metadata
- spectral semantic accents

### Transitional seam

Used for:

- hero Evidence Lens,
- split evidence view,
- page transitions,
- video thumbnail.

It may glow subtly only at active evidence intersections. It must not look supernatural.

---

## Design tokens

```css
:root {
  color-scheme: dark;

  --ink-1000: #07090a;
  --ink-950: #090b0c;
  --carbon-900: #0d1113;
  --graphite-850: #11171a;
  --graphite-800: #151b1e;
  --slate-700: #20292d;
  --slate-600: #2b363a;

  --limestone-50: #f5f0e7;
  --limestone-100: #f0eadf;
  --paper-200: #e6dccb;
  --paper-300: #d8cbb7;
  --paper-500: #aa9a7f;
  --ink-on-paper: #191815;

  --verdigris-400: #7bd4c4;
  --verdigris-500: #62c7b5;
  --verdigris-700: #2e746a;
  --survey-amber: #e8b44c;
  --skeptic-vermilion: #e66d4f;
  --registry-blue: #83a5c3;
  --fog: #a1a9ad;
  --rule-pass: #87cba3;
  --rule-hold: #e8b44c;
  --rule-fail: #e66d4f;

  --hairline-dark: rgba(240, 234, 223, 0.12);
  --hairline-light: rgba(25, 24, 21, 0.18);
  --grid-dark: rgba(123, 212, 196, 0.055);
  --shadow-deep: 0 28px 80px rgba(0, 0, 0, 0.34);

  --radius-field: 2px;
  --radius-panel: 8px;
  --radius-pill: 999px;

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-18: 72px;
  --space-24: 96px;
  --space-36: 144px;
}
```

### Semantic color rules

| Color | Meaning |
|---|---|
| Verdigris | visual evidence or a valid source link |
| Registry blue | deterministic lookup/tool output |
| Vermilion | contradiction, alternative explanation, failed rule |
| Amber | unresolved state, hold, authorization needed |
| Green | technical rule passed only |
| Archive paper | primary source or editorial thesis |

Never use green to imply a site or well is confirmed or safe.

---

## Typography

### Recommended stack

- Display: **Newsreader Variable**
- Interface: **Geist Variable**
- Evidence: **IBM Plex Mono Variable** or Geist Mono

Use package dependencies or approved web delivery. Do not add font binaries to this package.

### Scale

```css
--type-hero: clamp(4.5rem, 8vw, 8.5rem);
--type-statement: clamp(3.5rem, 6vw, 6rem);
--type-h1: clamp(2.5rem, 4vw, 4.5rem);
--type-h2: clamp(2rem, 3vw, 3.5rem);
--type-lead: clamp(1.2rem, 1.6vw, 1.5rem);
--type-body: 1rem;
--type-small: 0.8125rem;
--type-micro: 0.6875rem;
```

### Typography rules

- Hero leading: 0.88–0.96.
- Hero tracking: -0.03em to -0.055em.
- Body line-height: 1.55–1.7.
- Paragraph width: 45–68 characters.
- Monospace labels: short, tracked, and functional.
- Uppercase only for evidence states and compact metadata.
- No more than two typefaces visible in one compact component.

---

## Layout system

### Desktop

- max width: 1480 px
- outer margin: 40–72 px
- 12 columns
- 24 px gutters
- 8 px baseline

### Mobile

- 20 px margins
- 4 columns
- 12 px gutters

### Visual density

- Landing: editorial and spacious.
- Investigation: dense but strongly grouped.
- Dossier: document-like and scannable.
- Presentation: cinematic and simplified.

Do not apply one universal card grid to every route.

---

## Signature asset: Evidence Lens v3

### Required layers

1. archival map field
2. current aerial field
3. registration seam
4. map hypothesis
5. aerial surface cue
6. registry relationship
7. skeptic alternative
8. deterministic gate preview

### Static composition

- Seam should be slightly off-center, not a 50/50 split.
- Map field should have real visual depth through contours and marginal notes.
- Aerial field should be abstract enough not to disclose a location.
- Evidence regions must use different line styles.
- Gate panel should be compact and subordinate to the evidence.

### Animation sequence

1. seam registers the two eras
2. historical evidence appears
3. aerial evidence appears independently
4. registry vector resolves
5. skeptic path interrupts
6. policy card evaluates

Duration: 2.4–3.2 seconds for one complete reveal. No endless loop by default.

---

## Original asset inventory

Create or retain under `public/visuals/`:

1. `ghostwell-registration-mark.svg`
2. `hero-evidence-lens-v3.svg`
3. `agent-boundary-flow-v3.svg`
4. `national-palimpsest-v3.svg`
5. `case-reference-overlay-v3.svg`
6. `codex-worktree-map-v3.svg`
7. `policy-gate-ledger-v3.svg`
8. `video-thumbnail-v3.png`
9. `open-graph-v3.png`
10. `favicon.svg`

The package includes reference compositions under `visuals/`. Treat them as a visual specification, not mandatory final production assets.

---

## Homepage visual storyboard

### 1. Hero

Left 5 columns:

- small wordmark
- eyebrow
- serif headline
- restrained body
- primary and secondary actions
- one-line trust boundary

Right 7 columns:

- Evidence Lens
- source dates
- one compact active-case annotation
- no metric-card wall

### 2. The database is not the territory

Light archive surface. One oversized sentence and three source fragments.

Each source fragment states:

- what it contributes,
- what it cannot prove,
- why reconciliation is needed.

### 3. Watch the investigation

Embed the real product interface in a dark operations field. Do not use a fake screenshot.

### 4. Disagreement is a feature

Center the Skeptic Agent and show a plausible alternate explanation.

### 5. Permission is code

Show deterministic policy rules with observed values and thresholds.

### 6. Impact

Use county-level aggregates and explicitly labeled pilot targets.

### 7. Built with Codex

Show parallel worktrees, test gates, screenshot loops, and a concise build trace.

### 8. Final CTA

Return to archive surface with:

> **Turn incomplete evidence into governed action.**

---

## Investigation workspace

### Top strip

- logo
- case title
- state/county
- Recorded / Live badge
- elapsed time
- reset
- presentation mode

### Case index

- 260–300 px
- source availability
- stage
- disposition
- one-line difficulty/ambiguity label

### Evidence stage

- large center area
- Historical / Modern / Lens / Reference tabs
- metadata rail
- zoom and overlay controls
- numbered callouts

### Reasoning boundary rail

Show structured outputs, never chat bubbles:

- Map Archaeologist
- Aerial Analyst
- Registry Resolver
- Skeptic
- Gate

### Decision dock

- evidence count
- registry relationship
- skeptic status
- policy disposition
- human authorization

Human authorization must be visually separated and never animate automatically.

### Trace strip

Show:

`inspect → validate → challenge → gate → authorize → dossier`

No hidden reasoning or chain-of-thought.

---

## Case dossier

### Visual mode

Archive/report surface with dark evidence plates.

### Required sections

- case header
- executive finding
- hero evidence plate
- competing explanation
- evidence matrix
- policy decision ledger
- audit chronology
- provenance
- safety boundary

The dossier must look printable and credible in a PDF screenshot even if export is not implemented.

---

## Method page

Use white/limestone editorial background with dark technical figures.

Required visual sequence:

1. perception boundary
2. evidence independence
3. deterministic tool
4. adversarial challenge
5. policy gate
6. human authorization
7. trace/replay

Include concise code or schema excerpts rather than abstract marketing diagrams only.

---

## Impact page

Avoid generic climate imagery.

Use:

- generalized U.S. map/palimpsest
- operational workflow
- program-team personas
- credible outcome targets
- platform expansion map

Label targets as targets. Do not invent achieved metrics.

---

## Build-with-Codex page

This page must be visually strong because the competition is about Codex.

Show:

- integration supervisor
- isolated worktrees
- named responsibilities
- merge/test gates
- screenshot critique loops
- deployment checkpoints
- concrete examples of Codex contributions

Do not expose private prompts or chain-of-thought. Summarize decisions and artifacts.

---

## Presentation mode

Design specifically for 1280×720 capture.

### Stage titles

1. The forgotten record
2. The present surface
3. Independent interpretation
4. The strongest challenge
5. Permission is code
6. Human authorization
7. The trace proves why

### Rules

- primary text at least 42 px
- evidence labels at least 18 px where spoken
- no fine-print dependency
- mode/provenance badge always visible
- each stage works as a still
- transitions 700–900 ms
- reset is deterministic

---

## Motion system

### Timing

- micro: 120–160 ms
- component: 220–280 ms
- panel: 360–480 ms
- evidence path: 520–720 ms
- presentation stage: 700–900 ms

### Motion semantics

- specialists enter in parallel
- registry uses a straight path
- skeptic interrupts rather than decorates
- gate resolves one rule at a time
- human authorization is click-driven only

### Prohibited

- constant glow
- floating particles
- bouncy cards
- confetti
- decorative parallax
- endless gradient motion
- auto-authorization

Support `prefers-reduced-motion`.

---

## Illustration and image-generation prompts

Use generated artwork only as supplemental atmosphere. Core clarity must come from UI and SVG.

### Hero atmosphere

> Create a wide editorial cartographic composition for GhostWell AI, a public-interest evidence system. Align a tactile mid-century American topographic survey on the left with a restrained modern aerial survey on the right. A precise registration seam connects the eras. Show only abstract evidence marks: one historical hypothesis, one present-day surface cue, one deterministic registry vector, and one skeptical alternate path. Serious, quiet, premium, investigative. Archive limestone, carbon black, oxidized verdigris, survey amber, vermilion accent. No text, people, literal ghosts, oil rigs, flames, AI brains, holograms, purple gradients, or science-fiction interface. Leave generous negative space. 16:10.

### National palimpsest

> Create a wide, restrained editorial map of the continental United States as a layered palimpsest of archival survey fragments and modern geospatial grids. A few abstract evidence paths move from incomplete paper records into clean current data. No precise hazardous locations, flags, political symbols, oil derricks, text, or logos. Museum-quality information design; carbon, limestone, verdigris, amber. 2:1.

### Human accountability

> Create an editorial systems illustration showing three evidence sources feeding independent analysis, an explicit skeptical challenge, a mechanical policy gate, a separate human authorization step, and a replayable trace. Represent AI as precise analytical structure, not a robot or glowing brain. Dark field-instrument aesthetic with archive paper inserts. No text or logos. 16:9.

Reject outputs that look like stock AI art or contain illegible pseudo-map labels.

---

## UI copy rules

### Approved

- Evidence observed
- Evidence weak
- Insufficient evidence
- Possible documented match
- No documented match within review radius
- Strong alternative explanation
- Unresolved
- Desk review
- Authorized field verification recommended

### Prohibited

- Confirmed well
- Leak detected
- Safe site
- No risk
- AI approved
- Autonomous dispatch

### Mode labels

**Recorded Demo** — Replaying validated structured outputs.  
**Live GPT-5.6** — Analyzing selected evidence now.

---

## Responsive behavior

### Desktop

Full three-zone instrument layout.

### Tablet

Case index becomes drawer; evidence and decision rail remain side-by-side.

### Mobile

Use a guided story, not a squeezed dashboard:

1. source pair
2. specialist observations
3. skeptic
4. gate
5. trace

---

## Accessibility

- AA contrast for critical copy
- visible focus rings
- state has icon/text redundancy
- semantic heading order
- useful alt text
- keyboard operation
- touch targets ≥44 px
- 200% zoom support
- reduced motion

---

## Mandatory visual QA

Use a separate Art Director/Critic agent.

Run three rounds using `09_VISUAL_CRITIQUE_SCORECARD.md`:

1. composition and first-five-seconds
2. product clarity and trust semantics
3. presentation/video finish

Required captures:

- homepage 1440×900
- homepage 390×844
- investigation initial/mid/skeptic/gate
- case dossier desktop/mobile
- presentation 1280×720
- no-key/error states
- video thumbnail

Release threshold: 88/100, no category below 8/10, no P0 defects.

---

## Final quality bar

The finished website should create this impression:

> **A credible product team spent months turning a difficult public-infrastructure problem into a trustworthy operating system.**

It should not merely be “good for a hackathon.”
