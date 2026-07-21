# Visual QA Round 2 — Product Clarity and Trust Semantics

- **Reviewed build:** `6325562e935e`
- **Reviewed:** 2026-07-21 00:14 PDT
- **Critic:** Agent G, independent of UI implementation
- **Verdict:** **REJECT — 82/100**

All six Round-1 tickets were retested. G-VIS-01 through G-VIS-05 pass. G-VIS-06 partially passes: the 18 px primary evidence labels are fixed, but the dark presentation mark disappears at thumbnail scale and supporting metadata remains undersized.

The recorded flow now communicates evidence, deterministic policy, and separate human authorization with unusual clarity. It is not release-ready because the default Skeptic stage hides the actual alternative behind an internal scroll, and the post-approval console exposes an enabled `Resume replay` control that cannot advance the workflow.

## Rendered evidence

All captures came from the running Vinext application at the exact viewport dimensions and were inspected at original resolution.

| Route / state                            |   Viewport | Artifact                                                      | SHA-256                                                            |
| ---------------------------------------- | ---------: | ------------------------------------------------------------- | ------------------------------------------------------------------ |
| `/` default                              | 1440 × 900 | [Homepage desktop](home-1440x900.png)                         | `8b2309ad1a338364ff6ed4a485d0c5a50e6af4220fd9b112425099aeb86697a1` |
| `/` default                              |  390 × 844 | [Homepage mobile](home-390x844.png)                           | `af60dc205ae4a185010a3780f201a63853796acfe6a5d174a9ceb434e173ed27` |
| `/investigate` initial                   | 1440 × 900 | [Investigation initial](investigate-initial-1440x900.png)     | `9c5ebe697fee9dd3508726a2a17a65db062a41b11721a756f6daf7ee5651682c` |
| `/investigate` initial focus             | 1440 × 900 | [Keyboard focus](investigate-initial-focus-1440x900.png)      | `bc13a0b5eb80044006befcd24ae26ee177af4bdb91f31e7c6083c475ac15f646` |
| `/investigate` specialists               | 1440 × 900 | [Specialists](investigate-specialists-1440x900.png)           | `1d6c1819b9508e5e73c9d80d78a35639ffa834672055f4d5bd272741289810ef` |
| `/investigate` Skeptic default           | 1440 × 900 | [Skeptic default](investigate-skeptic-1440x900.png)           | `2d84dc6256b1fcb17ebfe9b054aa48b2346ad752367b4e211c4818aa7a500ab8` |
| `/investigate` Skeptic manually scrolled | 1440 × 900 | [Skeptic scrolled](investigate-skeptic-scrolled-1440x900.png) | `bc74bd459f860544db24092fd9215293dc7b46b2ff23d36d0ecdeecad2243d59` |
| `/investigate` gate overview             | 1440 × 900 | [Gate overview](investigate-gate-1440x900.png)                | `c0d957440f3fe46dac5c9e64981d408bcca15d5209080a68dce85ccc7003a700` |
| `/investigate` gate decision             | 1440 × 900 | [Gate decision](investigate-gate-decision-1440x900.png)       | `2f553ad88c47544b203cc9fd63971303fc111eaf8d743c469655b0f24e2f1a93` |
| `/investigate` authorization             | 1440 × 900 | [Authorization](investigate-authorization-1440x900.png)       | `479cacec250de6bf7c49bdc0c808ed99ed71c9f34315628f55a60fc67732ee4e` |
| `/case/GW-041` dossier                   | 1440 × 900 | [Dossier](dossier-1440x900.png)                               | `bd76e1c5e81eaa7a2bd8ac47e07079d3f09402481d5fb5efd2adcdb82682b427` |
| `/present` stage 1                       | 1280 × 720 | [Presentation](presentation-1280x720.png)                     | `908e1e05c7dad48baa075ab62842f61bbfff3019ec8f5df356756d8f0f4b968c` |
| `/present` stage 1 downscale             |  320 × 180 | [Presentation preview](presentation-320w.png)                 | `0012518d3d3f6cd9b48738ed6d5aa865b99f0eeead7807d5831562363c352b07` |

## Round-1 ticket acceptance

| Ticket                          | Result                       | Measured evidence                                                                                                                                                                                                                                                                                                                        |
| ------------------------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| G-VIS-01 · Hero collision       | **PASS**                     | Case note bounds `x=1022.4..1382.4, y=694.6..769.6`; gate bounds `x=1133.6..1359.5, y=555.3..644.3`; boundary bounds `x=674.5..1359.5, y=662.3..672.3`. Both intersections are `false`. Policy, disposition, and `PERCEPTION ≠ PERMISSION` are unobscured; the adjacent hero trust line states that no model can authorize field action. |
| G-VIS-02 · Initial action       | **PASS**                     | Exactly one enabled run-console button: `Run recorded investigation`. It is 44 px high, filled limestone, and fully within the first viewport. `Next stage` is disabled at opacity `0.28`. Focus produces a 2 px verdigris outline with 4 px offset.                                                                                     |
| G-VIS-03 · Mobile lens          | **PASS, preserve carefully** | A dedicated four-item guide now exposes Historical map, Current aerial, Public registry, and Perception ≠ permission. Each 174 × 32 px item is unclipped. Guide type is 10.24 px; internal lens chips remain 7.2 px, so the guide—not the SVG microcopy—carries mobile meaning.                                                          |
| G-VIS-04 · Queued rail          | **PASS**                     | Explicit `QUEUED — RUN NOT STARTED` state is present. Role names render at 11.68 px in `rgb(221,216,206)` and remain legible against the carbon rail.                                                                                                                                                                                    |
| G-VIS-05 · Viewport transition  | **PASS**                     | The decision sequence starts at `y=906`, below the 900 px viewport. The initial evidence stage is the single focal surface; no policy headline or table is cropped into view.                                                                                                                                                            |
| G-VIS-06 · 720p labels and mark | **PARTIAL**                  | Historical map, Current aerial, and Public records are exactly 18 px. Source metadata and case context remain 12 px; the safety footnote is 13 px. The 40 px registration SVG uses unresolved black `currentColor` with no filter on `rgb(7,9,10)`, so its corner geometry disappears in the 320 × 180 preview.                          |

## Recorded-flow findings

The automated sequence completed:

`sources → specialists → Skeptic → gate → explicit human approval → dossier`

- Specialists become visible only after the recorded run starts.
- The broken vermilion path appears when the Skeptic stage begins.
- The policy surface displays all six rule IDs, observations, thresholds, and results.
- The exact strongest disposition is `FIELD_VERIFICATION_RECOMMENDED`.
- Human authorization is a separate amber surface and explicit click event.
- The dossier opens at `/case/GW-041` with generalized location and synthetic-demonstration labels.

Two core-flow failures remain:

1. At Skeptic stage, the 540 px rail has a 694 px scroll height and starts at `scrollTop=0`. The Skeptic card spans `y=597.6..825.0`, while the rail ends at `y=685`. The actual alternative, missing evidence, and disconfirming test sit below the default visible region. Manual scrolling to `scrollTop=154` reveals them, but the key paused frame does not.
2. After approval, clicking enabled `Resume replay` changes the label to `Pause replay` and announces `Recorded events in progress`, but the workflow remains at stage `05 / 06` after 1.8 seconds. The control is misleading and competes visually with `Open evidence dossier`.

## Score

| Category                             |  Score /10 | Evidence                                                                                                                                                                       |
| ------------------------------------ | ---------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Immediate comprehension              |          9 | Homepage and initial investigation expose the problem, evidence sources, action, and authorization boundary without scrolling. The corrected run control is unmistakable.      |
| Originality and art direction        |          9 | Archive-to-operations material, cartographic registration, restrained evidence geometry, and the editorial dossier remain distinctive and coherent.                            |
| Typography and hierarchy             |          8 | Hero, gate, authorization, and dossier hierarchy are excellent. Rail detail and 720p metadata remain small.                                                                    |
| Composition and whitespace           |          8 | Hero collision and policy peek are fixed; dossier and decision surfaces are composed with authority. The default Skeptic card extends 140 px beyond its visible rail.          |
| Evidence semantics                   |          8 | Source, specialist, registry, Skeptic, deterministic gate, human event, and trace have distinct grammars. The strongest challenge is not visible in the default Skeptic frame. |
| Interaction and motion               |          8 | Recorded stage progression, keyboard focus, explicit approval, and deterministic capture work. The post-approval replay control is not semantically truthful.                  |
| Product completeness                 |          7 | The complete core route reaches a strong dossier, but an enabled primary control is dead and the signature Skeptic state requires undisclosed internal scrolling.              |
| Responsive and accessibility quality |          8 | Mobile has a dedicated guide, the primary control is 44 px, focus is visible, and critical contrast improved. The mobile guide remains microtype.                              |
| Video and screenshot readiness       |          8 | The 720p composition and 18 px primary labels are strong. The brand mark disappears at 320 px and supporting metadata is too fine for compression.                             |
| Restraint and credibility            |          9 | Exact disposition, generalized location, synthetic labels, explicit limitations, and separate authorization remain bounded and credible.                                       |
| **Total**                            | **82/100** | **Below 88; Product completeness is below 8; two P0s remain.**                                                                                                                 |

## P0 fixes

1. **G2-VIS-01 — `/investigate`, 1440 × 900, Skeptic stage reasoning rail**

   - **Observed:** The stage labeled `Adversarial challenge` shows only the Skeptic heading and `STRONGEST ALTERNATIVE`; the explanation, missing evidence, and disconfirming test are below the rail viewport.
   - **Correction:** On transition to Skeptic, either collapse validated specialist cards into summary rows or programmatically focus/scroll the complete Skeptic card into view. The stage must not depend on a viewer discovering an internal scroll region.
   - **Acceptance test:** In a fresh default run at `03 / 06`, without user scrolling, the complete Skeptic card is inside the rail bounds and visibly includes the alternative explanation, missing evidence, and disconfirming test. The card's bottom must be less than or equal to the rail bottom.

2. **G2-VIS-02 — `/investigate`, 1440 × 900, post-approval run console**

   - **Observed:** `Resume replay` is enabled and receives the same filled primary treatment as `Open evidence dossier`; clicking it announces progress but does not advance beyond `05 / 06`.
   - **Correction:** Remove or disable replay at non-resumable stages, or bind it to a truthful next transition. After approval, expose one primary next action and keep the trace state consistent with that action.
   - **Acceptance test:** No enabled control labeled Resume/Pause appears at a non-resumable authorization state. Every enabled control changes route or stage predictably within one second. The post-approval console has exactly one filled primary next action.

## P1 fixes

1. **G2-VIS-03 — `/present`, 1280 × 720 and 320 × 180, brand and metadata**

   - **Observed:** The registration asset's black `currentColor` corners disappear against the carbon masthead, leaving only the tiny colored center at thumbnail scale. Case/source metadata remains 12 px and the safety footnote 13 px.
   - **Correction:** Render an explicit light-stroke presentation variant or inline the SVG with a limestone current color. Raise narration- or safety-critical supporting labels to a compression-safe size while keeping secondary detail subordinate.
   - **Acceptance test:** The four incomplete corners, missing center, and offset tick remain recognizable in the 320 px-wide preview. Narration-critical labels are at least 18 px at 1280 × 720; safety/provenance context remains readable after downscale.

2. **G2-VIS-04 — `/investigate`, 1440 × 900, sticky command strip during gate/authorization review**

   - **Observed:** When the decision surface is scrolled into view, content from the instrument faintly bleeds behind the sticky masthead, creating stray text along its top edge.
   - **Correction:** Give the sticky command strip an opaque carbon background and stable stacking boundary during vertical review.
   - **Acceptance test:** At the gate-decision scroll position, no underlying case or evidence text is visible through or above the command strip.

3. **G2-VIS-05 — `/`, 390 × 844, mobile evidence guide**

   - **Observed:** The new guide fixes semantic loss but renders at 10.24 px, close to micro-metadata size despite carrying the mobile lens's primary meaning.
   - **Correction:** Raise the four guide labels to at least 12 px and preserve the two-column narrative and first-viewport fit.
   - **Acceptance test:** All four labels render at 12 px or larger, remain unclipped at 390 × 844 and 200% zoom, and preserve the archive/current/registry/permission reading order.

## Preserve

- Preserve every Round-1 P0 correction: non-overlapping hero caption, sole initial primary action, disabled `Next stage`, and below-fold decision boundary.
- Preserve the homepage's asymmetric archive/operations seam and direct `No model can authorize field action` line.
- Preserve the structured specialist findings and explicit evidence-boundary labels; do not turn them into chat bubbles.
- Preserve the vermilion Skeptic treatment and broken alternate path while making its full content visible.
- Preserve the six-rule mechanical ledger, exact observed values, and heavy separation from the amber human surface.
- Preserve the explicit approval event and completed authorization state.
- Preserve the dossier's editorial first viewport, generalized public location, competing explanation, and restrained report typography.
- Preserve the visible 2 px verdigris keyboard focus ring and 44 px initial action target.

## Anti-template audit

| Failure pattern                      | Round 2 result                                                                        |
| ------------------------------------ | ------------------------------------------------------------------------------------- |
| Repeated icon-card grid              | Not detected across homepage, investigation, gate, dossier, or presentation.          |
| Decorative gradient / glow identity  | Not detected.                                                                         |
| Generic Pricing / Sign in navigation | Not detected.                                                                         |
| Invented KPI tiles                   | Not detected.                                                                         |
| Chat bubbles for structured outputs  | Not detected.                                                                         |
| Blur / glass-card wall               | Not detected.                                                                         |
| Universal large radius               | Not detected.                                                                         |
| Generic dashboard screenshot hero    | Not detected; the Evidence Lens remains original.                                     |
| Identical section rhythm             | Not detected; archive, instrument, decision, and dossier surfaces have distinct jobs. |
| Unearned superlative or unsafe claim | Not detected.                                                                         |

## Verdict

**REJECT.** Round 2 scores 82/100, Product completeness is below 8/10, and G2-VIS-01 plus G2-VIS-02 are release-blocking. Fix both P0s before Round 3. Then close the presentation mark, sticky-header, and mobile-label P1s without regressing the corrected composition or trust semantics.
