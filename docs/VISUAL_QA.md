# GhostWell AI Visual QA

**Current judge-first release threshold:** 92/100 total, every category at least 8/10, no P0 defect, no baseline regression, and every retrofit-specific binary gate passing.
**Critic independence:** Agent G owns critique artifacts and does not edit the core UI.

## Baseline reference inspection — 2026-07-20

Inputs inspected at native resolution:

- desktop and mobile homepage reference renders,
- world-class art-direction board,
- Evidence Lens v3,
- policy-gate ledger,
- video thumbnail,
- Open Graph image,
- registration-mark SVG source.

Preserve from the references:

- asymmetric archive/operations seam,
- editorial headline scale,
- missing-registration identity,
- visually interruptive skeptic path,
- compact mechanical gate treatment,
- direct “No model can authorize field action” language.

Do not treat the reference score as a product score; no runnable interface existed at baseline.

## Screenshot matrix

| Screen / state          | Viewport                             | Round | Status              | Artifact                                                                           |
| ----------------------- | ------------------------------------ | ----: | ------------------- | ---------------------------------------------------------------------------------- |
| Homepage                | 1440x1000                            |     3 | Pass                | [Desktop](visual-reviews/round-3/home-desktop-1440x1000.png)                       |
| Homepage                | 390x844                              |     3 | Pass                | [Mobile](visual-reviews/round-3/home-mobile-390x844.png)                           |
| Homepage 200% reflow    | 195x422 CSS px at DPR 2              |     3 | Pass                | [Zoom](visual-reviews/round-3/home-mobile-zoom200-390x844.png)                     |
| Investigation initial   | desktop / tablet / mobile            |     3 | Pass                | [Desktop](visual-reviews/round-3/investigate-initial-desktop-1440x1000.png)        |
| Specialists complete    | desktop / mobile                     |     3 | Pass                | [Desktop](visual-reviews/round-3/investigate-specialists-desktop-1440x1000.png)    |
| Skeptic challenge       | desktop / mobile                     |     3 | Pass · P0 closed    | [Desktop](visual-reviews/round-3/investigate-skeptic-desktop-1440x1000.png)        |
| Gate result             | desktop / mobile                     |     3 | Pass                | [Desktop](visual-reviews/round-3/investigate-gate-overview-desktop-1440x1000.png)  |
| Human approval          | 1440x1000                            |     3 | Pass · P0 closed    | [Artifact](visual-reviews/round-3/investigate-post-approval-desktop-1440x1000.png) |
| Dossier direct / locked | 390x844                              |     3 | Pass                | [Mobile](visual-reviews/round-3/dossier-locked-mobile-390x844.png)                 |
| Dossier authorized      | desktop / tablet / mobile            |     3 | Pass                | [Desktop](visual-reviews/round-3/dossier-authorized-mission-desktop-1440x1000.png) |
| Presentation            | 1280x720                             |     3 | Settled frames pass | [Stage 1](visual-reviews/round-3/present-stage1-native-1280x720.png)               |
| Presentation policy     | desktop / tablet / mobile            |     3 | Pass · mobile P1    | [Mobile](visual-reviews/round-3/present-stage5-mobile-390x844.png)                 |
| Presentation trace      | 1280x720 / responsive                |     3 | Pass · spacing P1   | [720p](visual-reviews/round-3/present-stage7-native-1280x720.png)                  |
| No-key fallback         | desktop / mobile                     |     3 | Pass                | [Desktop](visual-reviews/round-3/investigate-no-key-desktop-1440x1000.png)         |
| Video thumbnail         | 1280x720; native + 320 px inspection |     3 | Pass                | [Canonical thumbnail](../submission/VIDEO_THUMBNAIL.png)                           |
| Codex build story       | desktop / tablet / mobile            |     3 | Pass                | [Desktop](visual-reviews/round-3/build-trace-desktop-1440x1000.png)                |
| Judge-first homepage    | 1440×1000 / 390×844 / 195×422 CSS    |     4 | Pass                | [Desktop](visual-reviews/round-4/home-desktop-1440x1000.png)                       |
| Judge-first tour        | 1280×720 / exact 195×422 CSS         |     4 | Pass · 8 stages     | [Policy](visual-reviews/round-4/present-policy-1280x720.png)                       |
| Direct worked case      | 1440×1000 / 390×844 / 195×422 CSS    |     4 | Pass · signed out   | [Desktop](visual-reviews/round-4/case-desktop-1440x1000.png)                       |

## Round 1 — Composition and five-second comprehension

- **Reviewed build:** `c8f50cfecf47`
- **Score:** **80/100**
- **Verdict:** **REJECT**
- **Release state:** below 88/100; three categories below 8/10; two P0 defects open
- **Formal review:** [Round 1 review](visual-reviews/round-1/review.md)
- **P0 tickets:** G-VIS-01 hero policy/human-boundary collision; G-VIS-02 ambiguous initial investigation action hierarchy

Round 2 must begin only after the two P0 tickets are corrected in the integrated UI and exact target screenshots are recaptured.

## Round 2 — Product clarity and trust semantics

- **Reviewed build:** `6325562e935e`
- **Score:** **82/100**
- **Verdict:** **REJECT**
- **Release state:** Product completeness below 8/10; two new P0 defects open
- **Formal review:** [Round 2 review](visual-reviews/round-2/review.md)
- **Round-1 retest:** G-VIS-01 through G-VIS-05 pass; G-VIS-06 partial
- **P0 tickets:** G2-VIS-01 clipped default Skeptic frame; G2-VIS-02 misleading dead post-approval replay control

Round 3 must recapture the corrected Skeptic and authorization states, then complete the seven presentation stages, mobile dossier, no-key/error states, and final thumbnail audit.

## Round 3 — Presentation and video finish

- **Reviewed build:** `6572cf3c3f896376d443fdb28b4c8464ce0966d6`
- **Score:** **92/100**
- **Verdict:** **PASS**
- **Release state:** Above 88/100; every category at least 8/10; no P0 visual defect; first-five-seconds test passes
- **Formal review:** [Round 3 review](visual-reviews/round-3/review.md)
- **Evidence manifest:** [Round 3 manifest](visual-reviews/round-3/manifest.md)
- **Round-2 retest:** G2-VIS-01 through G2-VIS-04 pass; G2-VIS-05 passes the usability and reflow requirement
- **P0 tickets:** None
- **Accepted P1s:** mobile presentation policy microtype; 720p trace-row spacing; mobile gate scroll affordance

Two native presentation capture files caught in-progress slide motion and are
excluded from paused-frame proof. The settled 720p proof uses Stages 1, 3, 4,
5, and 7, with the deterministic sequence and responsive checks covering the
full seven-stage controller.

## Round 4 — Judge-first retrofit

- **Reviewed build:** `cf28d0d2888d11da7a6af6197fea788f91b832a6`
- **Score:** **92/100**
- **Verdict:** **PASS**
- **Release state:** Meets the stricter 92/100 retrofit threshold; every category is 9/10 or 10/10; no P0 or blocking P1 defect; every binding binary gate passes
- **Formal review:** [Round 4 review](visual-reviews/round-4/review.md)
- **Evidence manifest:** [Round 4 manifest](visual-reviews/round-4/manifest.md)
- **Initial rejection:** 84/100 with policy clipping and masked reflow; preserved in [initial review](visual-reviews/round-4/review-initial.md)
- **Independent code-review proof:** trace 801/801 contained; all eight tour stages contained at exact 195 CSS pixels; no overflow masking
- **P0 tickets:** None
- **P1 tickets:** None
- **Accepted P2s:** one policy-token wrap, lower-rail density, and submission-only case-capture edge polish

Round 4 uses true 195×422 CSS-pixel Chromium captures at device scale factor 2. The 390×844 PNG files therefore prove actual 200% reflow rather than relying on the in-app browser's 240 CSS-pixel minimum.

## Round template

### Visual QA Round N

#### Score

| Category                      | Score /10 | Evidence |
| ----------------------------- | --------: | -------- |
| Immediate comprehension       |           |          |
| Originality and art direction |           |          |
| Typography and hierarchy      |           |          |
| Composition and whitespace    |           |          |
| Evidence semantics            |           |          |
| Interaction and motion        |           |          |
| Product completeness          |           |          |
| Responsive/accessibility      |           |          |
| Video readiness               |           |          |
| Restraint/credibility         |           |          |
| **Total**                     |  **/100** |          |

#### P0 fixes

1. Route + viewport + region — issue — exact correction — acceptance test.

#### P1 fixes

1. Route + viewport + region — issue — exact correction — acceptance test.

#### Preserve

- Element that works and must not regress.

#### Verdict

- REJECT / CONDITIONAL PASS / PASS
