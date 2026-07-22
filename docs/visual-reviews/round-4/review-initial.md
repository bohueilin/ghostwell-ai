# Round 4 Initial Independent Visual Review

- **Candidate:** `3666f62ffb6803e59e5aaeb35d89e3f3e2417fd4`
- **Baseline:** Round 3 — 92/100
- **Initial score:** **84/100 — REJECT**
- **Invalid evidence excluded:** `case-desktop-full-1440.png` was an in-app-browser stitching failure and was removed before scoring.

## Canonical scorecard

| Category                             |      Score |
| ------------------------------------ | ---------: |
| Immediate comprehension              |       9/10 |
| Originality and art direction        |       9/10 |
| Typography and hierarchy             |       7/10 |
| Composition and whitespace           |       8/10 |
| Evidence semantics                   |      10/10 |
| Interaction and motion               |       9/10 |
| Product completeness                 |       9/10 |
| Responsive and accessibility quality |       6/10 |
| Video and screenshot readiness       |       7/10 |
| Restraint and credibility            |      10/10 |
| **Total**                            | **84/100** |

## Binary-gate result

Passed: conceptual-art labeling, five-second first-viewport comprehension, truthful CTAs, desktop/mobile focal crop, no public coordinates, no authorization or mission regression, and no Recorded Demo/Live ambiguity.

Failed:

1. The policy chapter did not fit a 1280×720 paused frame.
2. The claimed 200% reflow captures were not true 195 CSS-pixel evidence; presentation and case content overflowed at the browser's 240 CSS-pixel floor.

## Release blockers

### R4-VIS-01 — policy-frame containment

At 1280×720, the policy title and footer were clipped by the playback chrome. Acceptance requires the title, G-01 through G-06, `FIELD_VERIFICATION_RECOMMENDED`, and the machine-disposition-only footnote to be simultaneously visible with no overlap.

### R4-VIS-02 — exact 200% reflow

Homepage, presentation, and worked case require automated proof at a true 195 CSS-pixel viewport: `scrollWidth === clientWidth === 195`, no horizontal page scroll, and no critical heading, label, action, or trust-boundary content cut off.

### R4-VIS-03 — decision-metadata legibility

At 1280×720, decision-relevant metadata must render at least 12px and supporting chapter/navigation labels at least 11px without overlap.

## Non-blocking capture polish

- Recapture case sections so each frame contains one complete primary idea rather than clipping the next section.
- A minimal historical/current source cue could make the cinematic composite even faster to decode, provided it does not clutter the hero.

## Initial decision

**REJECT.** The candidate did not meet 92/100, had three categories below 8, and contained two P0 visual blockers plus one release-blocking P1 defect.
