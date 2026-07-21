# GhostWell AI — World-Class Visual Execution Directive

**Status:** Mandatory design instruction for GPT-5.6 Sol, Codex, and every UI-producing subagent  
**Priority:** P0, equal to functional correctness  
**Design objective:** Make a judge understand the problem, trust model, and product quality within five seconds—then reward deeper inspection for the next three minutes.

---

## 1. Design thesis

GhostWell must feel like **a national archive crossed with a flight recorder and a modern field-operations instrument**.

The interface should not merely decorate the workflow. It should make the product's epistemology visible:

1. **A source exists.**
2. **A specialist interprets it.**
3. **Another source remains independent.**
4. **A skeptic searches for a stronger alternative.**
5. **A deterministic rule evaluates permission.**
6. **A human authorizes action.**
7. **The trace preserves what happened.**

The visual system must help a non-expert distinguish **evidence, interpretation, contradiction, policy, and authorization** without reading a manual.

### The memorable sentence

> **Find what the map forgot—without confusing a model's hypothesis for permission to act.**

Every screen should reinforce that sentence.

---

## 2. The visual concept: Archive → Evidence → Action

GhostWell uses two intentionally different material worlds.

### Archive world

Purpose: history, uncertainty, source material, human memory.

- warm limestone / archival paper
- black or umber ink
- contour lines, registration marks, marginalia
- serif display typography
- physical texture used sparingly
- asymmetry and editorial whitespace

### Operations world

Purpose: current investigation, machine-readable evidence, policy, trace.

- carbon / graphite surfaces
- clean grid and aligned data
- neutral sans-serif UI typography
- monospaced identifiers
- restrained spectral accents
- minimal radii and mechanically precise boundaries

### The transition

The signature experience is the moment the archive surface crosses into the operations surface. That seam is the product metaphor.

- It may be vertical on desktop and horizontal on mobile.
- It must remain legible in a still screenshot.
- It may animate once during entry or replay.
- It must never become an endless glowing effect.

---

## 3. Creative north star

The best version of GhostWell should feel closer to:

- an investigative editorial feature,
- a museum-grade digital archive,
- a professional geospatial instrument,
- and an aircraft incident recorder,

than to:

- a generic dark SaaS dashboard,
- a crypto terminal,
- a climate nonprofit template,
- a video game HUD,
- an AI-generated gradient landing page,
- or a wall of rounded cards.

Do not imitate another company's brand. Build an original visual identity.

---

## 4. First-five-seconds test

A first-time viewer should immediately perceive:

1. **What:** AI investigates forgotten physical infrastructure.
2. **How:** historical map + current aerial + records.
3. **Why different:** independent agents + skeptic + policy gate.
4. **Tone:** serious, safe, premium, credible.
5. **Action:** run or watch one case.

The first viewport must contain:

- the wordmark,
- the main thesis,
- one short product sentence,
- one primary action,
- the cross-era evidence lens,
- and one trust statement.

Do not put six metric cards, partner logos, or a long navigation bar above the fold.

---

## 5. Brand architecture

### Product name

**GhostWell AI**

### Primary line

**Find what the map forgot.**

### Product descriptor

**An evidence operating system for America's forgotten infrastructure.**

### Trust line

**Independent perception. Adversarial challenge. Deterministic permission. Human authorization. Full trace.**

### Wordmark behavior

The wordmark should be simple typography plus a custom registration mark.

Recommended mark:

- four incomplete corner brackets,
- a tiny missing center point,
- a short offset survey line,
- no literal ghost,
- no oil derrick silhouette,
- no AI sparkle.

The missing center conveys an absent record; the outer registration brackets convey search and reconciliation.

### Favicon

A reduced 32×32 version of the missing-registration mark.

---

## 6. Typography system

Use typography as the primary visual asset.

### Recommended open-source stack

- **Display/editorial:** Newsreader Variable
- **Interface:** Geist Variable
- **Evidence/data:** IBM Plex Mono Variable or Geist Mono

Install through package dependencies or a trusted web-font path. Do not add raw font files to the submission package.

### Hierarchy

| Role | Font | Suggested size | Weight/behavior |
|---|---|---:|---|
| Hero | Newsreader | `clamp(4.5rem, 8vw, 8.5rem)` | 420–520, tight leading |
| Statement | Newsreader | 64–96 px | editorial, 0.92 line-height |
| Section title | Geist | 36–56 px | 500–600 |
| Product title | Geist | 24–32 px | 560 |
| Body lead | Geist | 20–24 px | 420 |
| Body | Geist | 16–18 px | 400 |
| Evidence metadata | Plex Mono | 11–13 px | 450, uppercase sparingly |
| State label | Plex Mono | 10–11 px | 550, wide tracking |

### Rules

- One hero statement per page.
- Avoid extra-bold sans-serif everywhere.
- Keep paragraphs 45–68 characters wide.
- Use monospace only for source IDs, timings, coordinates, thresholds, and machine states.
- Never use centered body copy for more than two lines.
- Use optical size and line-height intentionally.

---

## 7. Color system

### Core surfaces

```css
:root {
  --ink: #090b0c;
  --carbon: #0d1113;
  --graphite: #151b1e;
  --slate: #20292d;
  --limestone: #f0eadf;
  --paper: #e6dccb;
  --paper-deep: #cfc0a6;
  --ink-on-paper: #191815;
  --verdigris: #62c7b5;
  --verdigris-muted: #2e746a;
  --survey-amber: #e8b44c;
  --skeptic-vermilion: #e66d4f;
  --registry-blue: #83a5c3;
  --fog: #a1a9ad;
  --rule-pass: #87cba3;
  --rule-hold: #e8b44c;
  --rule-fail: #e66d4f;
}
```

### Semantic mapping

- **Verdigris:** evidence observed or source linked.
- **Registry blue:** deterministic registry/tool result.
- **Vermilion:** contradiction, alternative hypothesis, unsafe claim, failed gate.
- **Amber:** unresolved, policy hold, authorization required.
- **Green:** technical rule passed—not “the well is confirmed.”
- **Paper:** source material, not a generic light theme.

### Composition rule

A screen may have one dominant surface and one accent material. Avoid mixing every accent color in every panel.

---

## 8. Shape and spacing language

### Radii

Use only three:

- `2px`: field labels, evidence bounds, technical controls
- `8px`: functional panels
- `999px`: compact state pills only

Do not use large 20–32 px radii on every card.

### Borders

- 1 px low-contrast hairlines on dark surfaces
- 1 px ink lines on paper
- 2 px only for active evidence or critical policy states

### Grid

Desktop:

- max content width: 1480 px
- outer margin: 40–72 px
- 12 columns
- 24 px gutters
- 8 px baseline grid

Mobile:

- 20 px outer margin
- 4 columns
- 12 px gutters

### Spacing

Prefer fewer, larger spacing decisions:

- 8, 12, 16, 24, 32, 48, 72, 96, 144

Avoid arbitrary values and dense padding everywhere.

---

## 9. Signature visual system

### 9.1 Evidence Lens

The Evidence Lens is not merely an image. It is a reusable interaction pattern.

Layers:

1. historical map crop
2. modern aerial crop
3. shared registration seam
4. independent evidence regions
5. public-record vector
6. skeptic alternative path
7. policy result
8. trace footer

Required visual distinctions:

- hypothesis: dashed verdigris outline
- source reference: solid paper/ink outline
- skeptic alternative: broken vermilion path
- deterministic tool: straight registry-blue vector
- gate rule: compact line-item evaluation
- human action: separate physical confirmation control

### 9.2 Palimpsest field

Use faint map fragments, survey marks, and data grids as a background system. They must never reduce text contrast.

### 9.3 Evidence ledger

Every case may use a narrow horizontal ledger showing:

`SOURCE → OBSERVATION → CHALLENGE → POLICY → AUTHORIZATION → TRACE`

Each step should expose state and timestamp when selected.

### 9.4 Missing-registration mark

Use as:

- logo
- loading indicator
- map cursor
- section divider
- focus state motif

Keep it geometric and quiet.

---

## 10. Homepage storyboard

### Frame 1 — Hero: 0–5 seconds

Desktop composition:

- 5-column editorial copy block on left
- 7-column Evidence Lens on right
- no card wall
- nav limited to Product, Method, Impact, Build, and Run investigation

Copy:

**Eyebrow**  
`AI FOR AMERICA'S FORGOTTEN INFRASTRUCTURE`

**Headline**  
`Find what the map forgot.`

**Subhead**  
`GhostWell reconciles historical maps, current aerial imagery, and public records—then challenges the evidence before a field team is ever sent.`

**Primary CTA**  
`Run an evidence investigation`

**Secondary CTA**  
`Watch the 90-second case`

**Trust line**  
`No model can authorize field action.`

### Frame 2 — Full-bleed statement

Light archive surface.

> **The database is not the territory.**

Support with three oversized source fragments:

- a 1950s map notation
- a modern aerial cue
- a registry record

Each fragment should state what it can prove—and what it cannot.

### Frame 3 — Investigation in one screen

Embed a real product view, not a decorative mock.

- case queue
- split evidence lens
- agent activity
- policy gate

Use a subtle “Open case” action to transition to `/investigate`.

### Frame 4 — The disagreement is the feature

Make Skeptic visually central.

Editorial copy:

> `A useful agent does not only find evidence. It finds the strongest reason the evidence may be wrong.`

Show the specialist outputs and one alternate hypothesis.

### Frame 5 — Permission is code

Large rule table showing thresholds and observed values.

Do not show a generic AI confidence ring.

### Frame 6 — National impact, safely framed

- county-level aggregate map only
- no actionable coordinates
- workflow outcome targets labeled “pilot targets”
- platform expansion to mines, culverts, brownfields, and utility assets

### Frame 7 — Built with Codex

Show the worktree system, build trace, testing loops, and one compact before/after design iteration.

### Final CTA

> **Turn incomplete evidence into governed action.**

Button: `Open the investigation`

---

## 11. Investigation workspace storyboard

### Structure

The workspace should feel like one coherent instrument, not three dashboards placed side-by-side.

#### Top command strip

- wordmark
- case selector
- Recorded / Live mode
- elapsed time
- reset
- presentation mode

#### Left evidence index — 260–300 px

- six cases
- compact source availability
- current stage
- disposition
- no decorative charts

#### Center evidence stage — flexible 55–65%

- Historical / Modern / Lens / Reference tabs
- large image area
- shared registration seam
- contextual tool rail
- source metadata dock

#### Right reasoning boundary — 340–400 px

- specialist outputs
- deterministic result
- skeptic challenge
- policy gate

The right rail should show **structured claims**, not chat bubbles.

#### Bottom trace strip

- stage timeline
- selected event details
- source lineage
- no hidden chain-of-thought

### Interaction beats

1. Case loads with sources visible but no conclusions.
2. Historical and aerial specialists start simultaneously.
3. Each result appears on its own side without seeing the other.
4. Registry tool resolves in a straight deterministic motion.
5. Skeptic enters after structured outputs validate.
6. Gate rules resolve in sequence.
7. Human authorization remains locked until requirements pass.
8. Dossier becomes available.

---

## 12. Case dossier storyboard

The dossier should feel like a high-quality investigative report, not a repeat of the dashboard.

### Header

- case ID
- county/state
- disposition
- date
- evidence completeness
- print/export

### Hero evidence plate

Large split-view plate with numbered callouts and a caption.

### Executive finding

Three lines maximum:

- what evidence suggests
- strongest competing explanation
- what the system recommends next

### Evidence table

Columns:

- source
- observation
- reliability
- limitation
- provenance

### Policy decision

A readable rules ledger with exact thresholds and observed values.

### Audit chronology

A vertical timeline showing tool calls, validations, challenge, gate, and human action.

### Safety footer

Explicitly state that the case is not site confirmation and requires authorized field personnel.

---

## 13. Method page storyboard

This page is the trust proof.

Sections:

1. `Perception is not permission.`
2. Independent evidence boundaries
3. The Skeptic challenge
4. Deterministic gate rules
5. Human authorization
6. Provenance and replay
7. Failure and abstention
8. Security and physical-safety controls

Use diagrams, code excerpts, and one real trace. Avoid marketing claims without evidence.

---

## 14. Presentation mode

Presentation mode is a designed product surface, not the normal UI in fullscreen.

### Visual properties

- 16:9 safe area
- 48 px minimum primary text
- no tiny nav
- one message per stage
- control legend hidden after start
- mode/provenance indicator always visible
- black frame around imagery for cinematic focus

### Seven-stage choreography

1. **The forgotten record** — historical map
2. **The present surface** — aerial imagery
3. **Independent interpretation** — two agents in parallel
4. **The challenge** — strongest alternative
5. **The rule boundary** — deterministic gate
6. **The human boundary** — explicit authorization
7. **The trace** — replayable dossier

Each stage must be understandable in a paused screenshot.

---

## 15. Motion direction

Motion is used to reveal causality, not to signal “AI magic.”

### Durations

- micro response: 120–160 ms
- component change: 220–280 ms
- panel reveal: 360–480 ms
- evidence path: 520–720 ms
- stage transition: 700–900 ms

### Easing

Use restrained cubic-bezier curves. Avoid bouncy springs for serious workflow states.

### Required motions

- cross-era seam reveal
- parallel specialist start
- deterministic registry line
- skeptic path interruption
- rule-by-rule gate resolution
- trace ledger progression

### Prohibited motions

- pulsing every card forever
- floating particles
- endless gradient drift
- random parallax
- celebratory confetti
- automatic human authorization

### Reduced motion

Every state must remain legible with all motion disabled.

---

## 16. Data visualization rules

- Prefer direct labels to legends.
- Use exact values beside thresholds.
- Never imply false precision.
- Avoid donut charts for confidence.
- Avoid radar charts.
- Avoid animated counters unless values are measured.
- Show uncertainty as a range, missing field, or explicit “insufficient evidence.”
- County-level maps must be generalized and non-actionable.
- Do not color a map as if it proves a national prevalence claim without supported data.

---

## 17. Image and illustration policy

### Preferred order

1. real licensed public source imagery with provenance
2. original SVG/canvas/cartographic compositions
3. clearly labeled synthetic illustration
4. generated atmospheric artwork as supplemental background only

### Generated image requirements

- no text baked into generated artwork
- no literal ghost
- no dramatic oil rig silhouette
- no dystopian flames
- no stereotypical “AI brain”
- no purple/blue neon cyberpunk
- no fake documentary photography presented as real
- preserve room for typography and UI overlays

### Image quality gate

Reject any generated image that:

- has mushy map labels,
- looks like stock AI art,
- dominates the interface,
- conflicts with the evidence model,
- or cannot be clearly labeled as illustrative.

---

## 18. Component recipes

### Evidence card

- source label in mono
- one observation sentence
- one limitation sentence
- provenance affordance
- subtle border, no large shadow

### Agent output

- role
- evidence boundary
- structured finding
- schema state
- elapsed time
- no avatar and no chat bubble

### Skeptic challenge

- vermilion left rule
- “Strongest alternative” headline
- missing evidence list
- disconfirming test
- cannot look like an error alert

### Policy gate

- rule ID
- rule description
- observed value
- threshold
- result icon + text
- final disposition separated by heavy rule

### Human authorization

- explicit checkbox/hold-to-confirm interaction
- identity represented generically in demo
- never auto-selected
- explain why authorization is required

### Provenance drawer

- source title
- provider
- date
- license/status
- transformation history
- hash or asset ID where available

---

## 19. Responsive behavior

### Desktop

Use the full instrument layout.

### Tablet

- collapse case queue into a drawer
- preserve center evidence and decision rail

### Mobile

Mobile is not a compressed command center.

Use a guided case story:

1. source pair
2. specialist results
3. skeptic
4. gate
5. trace

The first mobile viewport must still show product name, thesis, CTA, and part of the Evidence Lens.

---

## 20. Accessibility as visual quality

- AA contrast for all essential text
- visible focus rings using shape and color
- state never communicated by color alone
- semantic reading order must match visual order
- charts and diagrams require text equivalents
- support 200% zoom
- motion can be disabled
- touch targets at least 44×44 px

A beautiful interface that fails accessibility is not world-class.

---

## 21. Mandatory visual critique loops

The implementation agent and critic agent must be different threads.

### Loop 1 — Composition

Capture:

- homepage 1440×900
- investigation 1440×900
- mobile homepage 390×844

Critique:

- first-five-seconds comprehension
- hierarchy
- composition
- density
- generic-template signals

Fix all P0 issues.

### Loop 2 — Product clarity

Capture:

- mid-investigation
- skeptic state
- gate state
- case dossier

Critique:

- evidence boundaries
- causality
- uncertainty
- permission model
- visual consistency

Fix all P0/P1 issues.

### Loop 3 — Presentation and finish

Capture:

- 16:9 presentation stages
- video thumbnail
- mobile dossier
- error/no-key state

Critique:

- screenshot memorability
- typography
- motion timing
- video legibility
- final-detail defects

No release before the design critic scores the build at least **88/100** and no category is below 8/10.

---

## 22. Design quality rejection criteria

The Supervisor must reject the UI and send it back for revision if any are true:

- it could be mistaken for a generic AI dashboard,
- every section is a rounded card,
- the hero requires scrolling to understand,
- the product uses decorative gradients as its main identity,
- the evidence model is hidden behind prose,
- the skeptic is visually indistinguishable from a normal agent,
- the policy gate looks like another model response,
- the screenshot has more than three competing focal points,
- typography is inconsistent,
- mobile is merely stacked desktop,
- presentation mode contains text too small for a video,
- or the design feels complete only when animated.

---

## 23. Final design deliverables

Required before submission:

- responsive deployed website
- original wordmark and favicon
- Evidence Lens visual
- homepage desktop/mobile screenshots
- investigation run screenshots
- gate state screenshot
- case dossier screenshot
- presentation-mode screenshot set
- 1280×720 video thumbnail
- Open Graph image
- design tokens documented in code
- `docs/DESIGN_RATIONALE.md`
- `docs/VISUAL_QA.md` with before/after screenshots or issue log

---

## 24. Final instruction to the design agents

Do not optimize for “looks impressive for a hackathon.”

Optimize for this reaction:

> **This looks like a credible product team spent months turning a difficult public problem into a trustworthy operating system.**

The restraint, hierarchy, and evidence clarity are what make it feel expensive—not decorative complexity.
