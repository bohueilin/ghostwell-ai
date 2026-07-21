# Visual QA Round 1 — Composition and Five-Second Comprehension

- **Reviewed build:** `c8f50cfecf47`
- **Reviewed:** 2026-07-20 23:50 PDT
- **Critic:** Agent G, independent of UI implementation
- **Verdict:** **REJECT — 80/100**

The build is visually distinctive and immediately communicates the core problem. It is not release-ready: two P0 composition defects obscure the permission model and weaken the initial investigation action, and three scorecard categories remain below 8/10.

## Rendered evidence

All captures were taken from the running Vinext application at the exact viewport dimensions, then inspected at original resolution.

| Route / state          |   Viewport | Artifact                                                  | SHA-256                                                            |
| ---------------------- | ---------: | --------------------------------------------------------- | ------------------------------------------------------------------ |
| `/` default            | 1440 × 900 | [Homepage desktop](home-1440x900.png)                     | `2b96de416d0223517d63f620f2532d57c022bdc50f3d3e1613398c118b08e76c` |
| `/` default            |  390 × 844 | [Homepage mobile](home-390x844.png)                       | `abc2b3eda1ae55b62e8fcb73d4324c8c7efe35d7d7d072fe27d95088fc85dc30` |
| `/investigate` initial | 1440 × 900 | [Investigation initial](investigate-initial-1440x900.png) | `90c72e37ddb520233642a8d220852e81c30497773315ff004945175fb7c79524` |
| `/present` stage 1     | 1280 × 720 | [Presentation stage 1](presentation-1280x720.png)         | `2b75986fe885d6fc8df263e7ed5d4ad419c4cc0697547bccbb0fbb3ea1aac9aa` |

Capture command pattern:

```bash
npx playwright screenshot --browser=chromium \
  --viewport-size="<width>,<height>" \
  --wait-for-timeout=1800 \
  http://127.0.0.1:3217/<route> <artifact>
```

The in-app Browser backend was unavailable in this worker. The approved fallback used the local live application and the repository's installed Playwright browser. No source-only judgment is included in this score.

## Five-second comprehension

| Surface               | Result                       | Evidence                                                                                                                                                                                                                                |
| --------------------- | ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Homepage desktop      | Pass with blocking collision | Product name, “Find what the map forgot,” source trio, primary action, cross-era lens, and “No model can authorize field action” all appear without scrolling. The featured-case annotation covers the lens's human-authorization line. |
| Homepage mobile       | Conditional                  | Product name, thesis, primary action, authorization boundary, and lens all appear in 844 px. The desktop lens has been scaled until several semantic labels are too small to carry meaning.                                             |
| Investigation initial | Fail                         | The evidence instrument is legible, but the first action is a small outlined control at the far right of the lower rail and competes equally with “Next stage.”                                                                         |
| Presentation stage 1  | Pass                         | “The forgotten record” and the cross-era evidence plate form a clear two-part composition. Critical labels inside the plate are too small for reliable 720p narration.                                                                  |

## Score

| Category                             |  Score /10 | Evidence                                                                                                                                                                                                    |
| ------------------------------------ | ---------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Immediate comprehension              |          9 | The desktop and mobile hero expose what, how, primary action, and authorization boundary above the fold. Investigation start hierarchy is the exception.                                                    |
| Originality and art direction        |          9 | The archive-to-operations seam, original registration mark, editorial serif, restrained cartography, and evidence geometry are recognizably GhostWell rather than a template.                               |
| Typography and hierarchy             |          8 | The hero and presentation titles are authoritative. Investigation queued-state copy and 720p evidence metadata are too small or too dim.                                                                    |
| Composition and whitespace           |          8 | Desktop hero and presentation each establish a clear dominant focal pair. The hero annotation collision and competing investigation controls prevent a higher score.                                        |
| Evidence semantics                   |          8 | Historical, aerial, registry, skeptic, and policy use distinct material, color, line style, and structure. The hero's human boundary is obscured, and the initial reasoning rail is over-dimmed.            |
| Interaction and motion               |          7 | Static states remain coherent and no decorative loop is visible in the captures. The initial action hierarchy is ambiguous; motion causality and reduced-motion parity are not yet evidenced in this round. |
| Product completeness                 |          7 | Homepage, investigation, and a designed presentation surface render without placeholders. Mid-run, no-key/error, dossier, and final gate states remain outside Round 1 evidence.                            |
| Responsive and accessibility quality |          7 | Mobile reading order is deliberate and the primary target is large. Lens labels become microcopy, while essential queued roles on desktop lack sufficient visual contrast.                                  |
| Video and screenshot readiness       |          8 | The 1280 × 720 stage has one strong message and a clear image field. Source labels, case metadata, and the reduced registration mark are too fine for final video capture.                                  |
| Restraint and credibility            |          9 | Synthetic/generalized labels are present; claims remain bounded; there is no sci-fi glow, catastrophe theater, confidence donut, or decorative KPI wall.                                                    |
| **Total**                            | **80/100** | **Below the 88/100 threshold; three categories are below 8/10; two P0s remain.**                                                                                                                            |

## P0 fixes

1. **G-VIS-01 — `/`, 1440 × 900, Evidence Lens lower-right decision cluster**

   - **Observed:** The floating featured-case annotation intersects the policy preview and covers the lens's `HUMAN AUTHORIZATION` line. This makes the signature diagram contradict the product's separation of policy and human permission.
   - **Correction:** Move the case annotation into a reserved non-overlapping caption zone, or reflow the policy and human-boundary rows so each has permanent space inside the lens. Do not solve this with lower opacity.
   - **Acceptance test:** At 1440 × 900, the annotation, policy ledger, and human-boundary row have non-intersecting bounding boxes; `POLICY PREVIEW`, the disposition row, and `HUMAN AUTHORIZATION` are fully visible with no clipping.

2. **G-VIS-02 — `/investigate`, 1440 × 900, initial-state action rail**

   - **Observed:** `Run recorded investigation` is a small outlined control aligned at the far right and has the same visual weight as `Next stage`. The first action is not obvious within five seconds.
   - **Correction:** Give the recorded-run control the sole primary treatment in the initial state and make `Next stage` disabled, hidden, or clearly tertiary until the run begins. Keep the `Recorded Demo` mode label adjacent to the action or status copy.
   - **Acceptance test:** The initial 1440 × 900 screenshot contains exactly one visually dominant enabled action, fully visible without scrolling and at least 44 px high; `Next stage` cannot compete with or precede the run action; keyboard focus remains clearly visible.

## P1 fixes

1. **G-VIS-03 — `/`, 390 × 844, Evidence Lens**

   - **Observed:** The desktop lens is reduced as a single unit. `PUBLIC RECORDS`, the alternative path label, the safety caption, and source metadata approach thumbnail-scale text, so the visual reads as atmosphere rather than evidence.
   - **Correction:** Create a mobile-specific lens composition: stronger crop, fewer simultaneous annotations, and a short guided source → registry → challenge sequence below or within the image. Preserve the archive/operations seam.
   - **Acceptance test:** At 390 × 844 and 100% zoom, the historical, current, registry, and perception/permission labels are readable without zoom; no critical semantic label is clipped or overlaps another mark.

2. **G-VIS-04 — `/investigate`, 1440 × 900, reasoning-boundary rail**

   - **Observed:** Queued role names, boundary labels, and explanatory copy are dim enough to look disabled or unavailable. The viewer cannot quickly distinguish “waiting for run” from missing content.
   - **Correction:** Increase hierarchy and contrast for role names and evidence-boundary labels while reserving dimming for result bodies that have not arrived. Add a clear text state such as `QUEUED — RUN NOT STARTED`.
   - **Acceptance test:** Every specialist role and boundary is readable at 1440 × 900; essential labels meet 4.5:1 contrast; queued state remains distinguishable through text and shape without relying on opacity alone.

3. **G-VIS-05 — `/investigate`, 1440 × 900, viewport bottom**

   - **Observed:** The next policy surface enters the viewport as a deep partial panel with a second large headline, creating a competing focal point before the investigation has started.
   - **Correction:** Either fit the initial instrument cleanly within the viewport and begin the ledger below a deliberate section boundary, or expose only a compact, labeled continuation affordance.
   - **Acceptance test:** At 1440 × 900, no second large headline or table is unintentionally cropped; the initial evidence stage remains the single primary focal point.

4. **G-VIS-06 — `/present`, 1280 × 720, evidence plate and masthead**

   - **Observed:** The stage title is video-ready, but source chips, case metadata, and safety annotations are below comfortable 720p reading size. The registration mark collapses toward an empty square at video scale.
   - **Correction:** Enlarge narration-critical evidence labels and case context; simplify secondary metadata; render the complete missing-registration mark with enough stroke weight to survive 720p compression.
   - **Acceptance test:** At native 1280 × 720, every label referenced by narration is at least 18 px and readable in a paused frame; the mark retains its incomplete corners, missing center, and offset tick after a 320 px-wide preview downscale.

## Preserve

- Preserve the oversized Newsreader hero, three-line desktop break, and compact source ledger beneath the descriptor.
- Preserve the limestone archive surface crossing into the carbon operations field; it is the strongest and most original compositional idea.
- Preserve the non-color distinctions: dashed historical hypothesis, straight registry vector, broken skeptic path, mechanical ledger, and separate human boundary.
- Preserve the direct `NO MODEL CAN AUTHORIZE FIELD ACTION.` statement above the fold.
- Preserve generalized/synthetic labels and the absence of exact coordinates or hazard claims.
- Preserve the investigation's three-zone instrument structure and the presentation stage's strong 16:9 two-part composition.
- Preserve the 2 px / 8 px / pill radius discipline, hairline grids, and lack of decorative gradients or glass effects.

## Anti-template inspection

| Failure pattern                              | Round 1 result                                                         |
| -------------------------------------------- | ---------------------------------------------------------------------- |
| Repeated icon + title + paragraph card grid  | Not detected in captured viewports.                                    |
| Huge gradient orb                            | Not detected.                                                          |
| Generic Pricing / Sign in navigation         | Not detected.                                                          |
| Decorative or invented KPI cards             | Not detected.                                                          |
| Chat bubbles for structured outputs          | Not detected.                                                          |
| Excessive blur / backdrop filter             | Not detected.                                                          |
| Universal large card radius                  | Not detected; technical radii remain restrained.                       |
| Empty hero plus generic dashboard screenshot | Not detected; the Evidence Lens is an original primary visual.         |
| Inconsistent icon families                   | Not detected in captured states.                                       |
| Identical rhythm on every section            | Not determinable from first-viewport captures; audit again in Round 2. |
| Bland “How it works in three steps” pattern  | Not detected.                                                          |
| Unearned “revolutionizing” language          | Not detected.                                                          |

## Verdict

**REJECT.** Round 1 scores 80/100, has two P0 defects, and has three categories below 8/10. Resolve G-VIS-01 and G-VIS-02 before Round 2 capture. Then verify the mobile lens, reasoning rail, viewport transition, and 720p labels without regressing the preserved archive-to-operations identity.
