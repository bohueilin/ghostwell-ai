# Visual QA Round 3 — Presentation and Video Finish

- **Reviewed build:** `6572cf3c3f896376d443fdb28b4c8464ce0966d6`
- **Reviewed:** 2026-07-21 01:18 PDT
- **Critic:** Agent G, independent of UI implementation
- **Verdict:** **PASS — 92/100**

GhostWell passes the visual release gate: 92/100 total, every category at least
8/10, no P0 visual defect, and a passing first-five-seconds test. The corrected
Skeptic frame exposes the complete challenge without discovery scrolling; the
post-approval console now has one truthful primary action; policy and human
authorization remain mechanically and visually separate; and the 390 px and
200% zoom compositions remain usable.

The proof set was captured from the running Vinext application at the reviewed
commit and inspected at original resolution. Two native presentation files,
`present-stage2-native-1280x720.png` and
`present-stage6-native-1280x720.png`, caught in-progress slide motion. They are
retained as raw capture artifacts but are explicitly excluded from paused-frame
release proof and from this score.

## Rendered evidence

The complete curated index, hashes, and exclusions are in
[manifest.md](manifest.md).

| Route / state                           |                  Viewport | Artifact                                                                   |
| --------------------------------------- | ------------------------: | -------------------------------------------------------------------------- |
| `/` default                             |               1440 × 1000 | [Homepage desktop](home-desktop-1440x1000.png)                             |
| `/` default                             |               1024 × 1366 | [Homepage tablet](home-tablet-1024x1366.png)                               |
| `/` guided narrative                    |                 390 × 844 | [Homepage mobile](home-mobile-390x844.png)                                 |
| `/` 200% reflow proxy                   | 195 × 422 CSS px at DPR 2 | [Homepage zoom](home-mobile-zoom200-390x844.png)                           |
| `/investigate` initial                  |               1440 × 1000 | [Initial desktop](investigate-initial-desktop-1440x1000.png)               |
| `/investigate` initial                  |                 390 × 844 | [Initial mobile](investigate-initial-mobile-390x844.png)                   |
| `/investigate` keyboard focus           |               1440 × 1000 | [Focus state](investigate-keyboard-focus-desktop-1440x1000.png)            |
| `/investigate` specialists              |               1440 × 1000 | [Specialists](investigate-specialists-desktop-1440x1000.png)               |
| `/investigate` Skeptic                  |               1440 × 1000 | [Skeptic](investigate-skeptic-desktop-1440x1000.png)                       |
| `/investigate` Skeptic                  |                 390 × 844 | [Skeptic mobile](investigate-skeptic-mobile-390x844.png)                   |
| `/investigate` gate                     |               1440 × 1000 | [Gate overview](investigate-gate-overview-desktop-1440x1000.png)           |
| `/investigate` gate                     |                 390 × 844 | [Gate mobile](investigate-gate-mobile-390x844.png)                         |
| `/investigate` approved                 |               1440 × 1000 | [Post-approval](investigate-post-approval-desktop-1440x1000.png)           |
| `/investigate` no-key fallback          |               1440 × 1000 | [No-key desktop](investigate-no-key-desktop-1440x1000.png)                 |
| `/case/gw-strong-candidate` direct view |                 390 × 844 | [Locked dossier](dossier-locked-mobile-390x844.png)                        |
| `/case/gw-strong-candidate` authorized  |               1440 × 1000 | [Authorized mission](dossier-authorized-mission-desktop-1440x1000.png)     |
| `/case/gw-strong-candidate` authorized  |                 390 × 844 | [Authorized mission mobile](dossier-authorized-mission-mobile-390x844.png) |
| `/present` archive                      |                1280 × 720 | [Stage 1](present-stage1-native-1280x720.png)                              |
| `/present` specialists                  |                1280 × 720 | [Stage 3](present-stage3-native-1280x720.png)                              |
| `/present` Skeptic                      |                1280 × 720 | [Stage 4](present-stage4-native-1280x720.png)                              |
| `/present` policy                       |                1280 × 720 | [Stage 5](present-stage5-native-1280x720.png)                              |
| `/present` trace                        |                1280 × 720 | [Stage 7](present-stage7-native-1280x720.png)                              |
| `/present` compression preview          |                 320 × 180 | [Stage 1 preview](present-stage1-preview-320x180.png)                      |
| `/build-with-codex`                     |               1440 × 1000 | [Build trace](build-trace-desktop-1440x1000.png)                           |

## Round-2 ticket acceptance

| Ticket                            | Result                 | Measured evidence                                                                                                                                                                                                  |
| --------------------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| G2-VIS-01 · Skeptic visibility    | **PASS**               | At 1440 × 1000 the reasoning rail spans `y=145..685`; the complete Skeptic card spans `y=350..555.6`. Strongest alternative, missing evidence, and disconfirming test are visible without internal scrolling.      |
| G2-VIS-02 · Post-approval control | **PASS**               | The only enabled and filled next action is `Open evidence dossier`. `Investigation complete` and `Next stage` are disabled; no Resume/Pause replay action remains.                                                 |
| G2-VIS-03 · 720p mark and labels  | **PASS**               | Presentation evidence labels are 18 px, source metadata and safety footnotes are 16 px, and the 40 px light registration mark remains recognizable in the 320 × 180 preview.                                       |
| G2-VIS-04 · Sticky command strip  | **PASS**               | The fixed strip is opaque `rgb(7, 9, 10)` at `z-index: 40`; no evidence text bleeds through during decision review.                                                                                                |
| G2-VIS-05 · Mobile guide          | **PASS for usability** | At 390 px all four guide items are inside the viewport with 12 px inset. At the 200% proxy, the document remains 195 CSS px wide without clipping; guide type resolves to 19.84 device pixels and remains legible. |

## First-five-seconds test

**PASS.** The homepage's archive/current split, evidence labels, policy preview,
direct `PERCEPTION ≠ PERMISSION` boundary, and single `Start recorded
investigation` action establish the infrastructure problem, cross-era evidence,
decision boundary, and next step without a scroll. The distinctive registration
mark and absence of generic AI ornament make the product recognizable in the
same interval.

## Recorded-flow and trust-boundary findings

The deterministic sequence completed:

`sources → specialists → Skeptic → gate → explicit human approval → dossier`

- Historical and current evidence use real rendered synthetic-demonstration
  assets rather than placeholders.
- Specialist observations remain separate until synthesis; structured findings
  are not rendered as chat.
- The Skeptic's vermilion alternate path and full challenge are visible in the
  default stage.
- All six policy rows expose rule, observed value, threshold, and result. The
  exact strongest machine disposition is `FIELD_VERIFICATION_RECOMMENDED`.
- The amber authorization surface is a separate human event, never a model
  conclusion.
- Direct dossier navigation remains locked; an authorized run/mission pair
  exposes the bounded mission brief and authorization trace.
- The no-key path says live analysis is unavailable and keeps Recorded Demo
  available; no live result is simulated.
- Public locations remain generalized and the UI does not claim hazard,
  confirmed-well status, or field authority from RGB evidence.

## Responsive and geometry acceptance

| Check                    | Result   | Evidence                                                                                                                                                      |
| ------------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Page reflow              | **PASS** | `/`, `/investigate`, `/present`, `/case/gw-strong-candidate`, and `/build-with-codex` match client width at 1440 × 1000, 1024 × 1366, and 390 × 844.          |
| Hero boundary            | **PASS** | Case note, gate preview, safety footnote, and human-boundary copy have no pairwise intersections at desktop.                                                  |
| 200% zoom                | **PASS** | At 195 × 422 CSS px / DPR 2, body and document widths equal 195 px and the four-item guide stacks inside `x=13..182`.                                         |
| Initial action           | **PASS** | Exactly one enabled run action is present; it is 44 px tall and fully inside the desktop first viewport.                                                      |
| Keyboard focus           | **PASS** | Primary focus uses a solid 2 px verdigris outline with 4 px offset.                                                                                           |
| Policy containment       | **PASS** | G-01 through G-06 remain contained at desktop, tablet, and mobile; the repaired G-03 value no longer collides with Result.                                    |
| Presentation containment | **PASS** | Stage 1 labels and footnote, all six Stage 5 rules, and all six Stage 7 trace events remain inside their visual frame at desktop, tablet, and mobile targets. |
| Codex build trace        | **PASS** | Seven workstreams render without node or label overlap across desktop, tablet, and mobile checks.                                                             |

## Score

| Category                             |  Score /10 | Evidence                                                                                                                                                                                        |
| ------------------------------------ | ---------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Immediate comprehension              |          9 | Cross-era evidence, primary action, policy preview, and human-authority boundary read immediately; deeper Skeptic detail belongs to the guided run.                                             |
| Originality and art direction        |         10 | The daylight archive/dark operations seam, missing-registration mark, survey geometry, and flight-recorder trace form a distinctive product language.                                           |
| Typography and hierarchy             |          9 | Editorial headlines, evidence mono, mechanical policy labels, and restrained body copy are consistently assigned; only mobile presentation policy detail falls into microtype.                  |
| Composition and whitespace           |          9 | Desktop, tablet, mobile, dossier, and authorization frames have deliberate focal points and strong asymmetry; the 720p trace row is slightly crowded.                                           |
| Evidence semantics                   |         10 | Source, interpretation, deterministic registry, Skeptic challenge, policy, human authorization, and audit trace remain visually distinct with explicit labels beyond color.                     |
| Interaction and motion               |          9 | Recorded progression, manual stage controls, truthful disabled states, focus, and reduced-motion behavior are coherent; transition frames must be allowed to settle before still capture.       |
| Product completeness                 |          9 | Initial, queued, running, no-key, approved, locked dossier, authorized dossier, presentation, and build-story states are all designed and connected.                                            |
| Responsive and accessibility quality |          8 | Mobile is a guided narrative, 200% reflow and focus pass, and critical page text remains usable. Mobile presentation policy microtype and the gate's horizontal discovery affordance remain P1. |
| Video and screenshot readiness       |          9 | 1280 × 720 stages, 18/16 px evidence labels, strong standalone thumbnail, recognizable mark, and 320 px preview pass; Stage 7 can gain spacing.                                                 |
| Restraint and credibility            |         10 | Claims remain bounded, synthetic evidence is labeled, locations are generalized, and human authorization is visually and semantically separate.                                                 |
| **Total**                            | **92/100** | **Above 88; every category is at least 8; no P0 defect.**                                                                                                                                       |

## P0 fixes

None.

## P1 fixes

1. **G3-VIS-01 — `/present`, 390 × 844, Stage 5 policy ledger**

   - **Observed:** The six rules fit without clipping or a nested scroll trap,
     but supporting text is approximately 0.38–0.50 rem and too small for
     comfortable mobile reading.
   - **Correction:** Stack requirement, observed value, and threshold into a
     mobile rule summary with at least 11–12 px supporting type while preserving
     all six results and the separate disposition footer.
   - **Acceptance test:** G-01 through G-06 and their Pass states remain visible
     at 390 × 844 with no internal scroll; all decision-critical text computes
     to at least 11 px.

2. **G3-VIS-02 — `/present`, 1280 × 720, Stage 7 trace row**

   - **Observed:** The six events are readable and contained, but event labels
     sit too tightly against status circles and connectors in the paused frame.
   - **Correction:** Add at least 8 px of circle-to-label separation and shorten
     connectors or use a balanced two-row trace at the tight breakpoint.
   - **Acceptance test:** Circle, label, timestamp, and connector bounding boxes
     do not intersect at 1280 × 720, and all six events remain visible together.

3. **G3-VIS-03 — `/investigate`, 390 × 844, policy ledger**

   - **Observed:** Threshold and Result are available through horizontal
     scrolling, but the frame does not explicitly announce that affordance.
   - **Correction:** Add a compact `Swipe for threshold + result` cue and a
     keyboard-focusable labeled scroll region, or convert each rule to a stacked
     mobile row.
   - **Acceptance test:** A new mobile viewer can discover observed value,
     threshold, and result for every rule without inference; keyboard focus and
     screen-reader labeling identify the region.

## Preserve

- Preserve the asymmetric archive/current seam and missing-registration mark.
- Preserve one unmistakable initial primary action and the 44 px target.
- Preserve the complete default Skeptic card and broken vermilion alternate
  path.
- Preserve typed policy values and the exact
  `FIELD_VERIFICATION_RECOMMENDED` disposition.
- Preserve the heavy visual separation between amber human authorization and
  machine policy.
- Preserve the direct-view dossier lock, run/mission binding, generalized
  location, and synthetic-demonstration language.
- Preserve the opaque sticky strip, verdigris focus ring, 200% reflow, and
  reduced-motion behavior.
- Preserve the standalone thumbnail's single idea: archive mark reconciled with
  a bounded modern signal, not a confirmed site.

## Anti-template audit

| Failure pattern                      | Round 3 result                                                                          |
| ------------------------------------ | --------------------------------------------------------------------------------------- |
| Repeated icon-card grid              | Not detected.                                                                           |
| Decorative AI gradient/glow          | Not detected.                                                                           |
| Generic Pricing / Sign in navigation | Not detected.                                                                           |
| Invented KPI tiles                   | Not detected.                                                                           |
| Chat bubbles for agent outputs       | Not detected.                                                                           |
| Blur / glass-card wall               | Not detected.                                                                           |
| Universal large radius               | Not detected; only 2 px, 8 px, and pill radii are used.                                 |
| Generic dashboard screenshot hero    | Not detected; Evidence Lens is the signature composition.                               |
| Identical section rhythm             | Not detected; archive, instrument, policy, dossier, and build trace have distinct jobs. |
| Unearned or unsafe claims            | Not detected.                                                                           |

## Verdict

**PASS.** Round 3 scores **92/100**. Every category is at least 8/10,
the first-five-seconds test passes, and no P0 visual defect remains. G3-VIS-01
through G3-VIS-03 are accepted non-blocking polish items; none obscures the core
recorded path, trust boundary, authorization invariant, or judgeable 720p
story.
