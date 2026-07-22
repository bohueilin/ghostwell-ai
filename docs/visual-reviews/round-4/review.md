# Visual QA Round 4 — Corrected Judge-First Candidate

- **Candidate:** `cf28d0d2888d11da7a6af6197fea788f91b832a6`
- **Baseline:** Round 3 — 92/100
- **Verdict:** **PASS — 92/100**

## Canonical score

| Category                             |      Score | Evidence                                                                                                                                                         |
| ------------------------------------ | ---------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Immediate comprehension              |       9/10 | The homepage first viewport communicates the problem, the three evidence classes, safe field-verification purpose, the human boundary, and two truthful actions. |
| Originality and art direction        |       9/10 | Forensic cartography, the evidence ring, daylight dossier, dark tour, and registration mark remain distinctive.                                                  |
| Typography and hierarchy             |       9/10 | The corrected policy and trace metadata are readable while the editorial hierarchy remains strong.                                                               |
| Composition and whitespace           |       9/10 | Policy, authorization, and trace each fit as a single deliberate focal frame; dossier sections retain authoritative spacing.                                     |
| Evidence semantics                   |      10/10 | Historical/current evidence, registry, Skeptic, policy, human boundary, trace, mission lock, and provenance remain structurally distinct beyond color.           |
| Interaction and motion               |       9/10 | Eight-chapter playback, progress, active state, manual controls, and narrow-width stepping remain coherent.                                                      |
| Product completeness                 |       9/10 | The worked case shows evidence, challenge, bounded observations, policy, trace, mission lock, provenance, and a governed next action.                            |
| Responsive and accessibility quality |       9/10 | Mobile remains strong; exact 195×422 CSS captures at DPR 2 and automated equality cover homepage, case, and all eight tour chapters.                             |
| Video and screenshot readiness       |       9/10 | Every critical 1280×720 paused frame fits, including the exact disposition, no-approval badge, pending trace, withheld dossier, and bounded outcome.             |
| Restraint and credibility            |      10/10 | Concept art is labeled, locations remain generalized, Recorded Demo stays explicit, and no authorization or field result is implied.                             |
| **Total**                            | **92/100** | **Meets the binding threshold without regressing the verified baseline.**                                                                                        |

## Binding gate result

| Gate                                     | Result   | Evidence                                                                                                                                  |
| ---------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Hero conceptual-art labeling             | **PASS** | “Conceptual illustration — not site evidence” remains attached to desktop and mobile imagery.                                             |
| Five-second first-viewport comprehension | **PASS** | What, why/how, trust boundary, and actions appear without scrolling.                                                                      |
| Truthful CTA wording                     | **PASS** | “Start the 90-second tour” and “View a worked case” match their destinations.                                                             |
| Responsive image crop                    | **PASS** | Desktop and mobile crops retain the focal evidence ring.                                                                                  |
| No public coordinates                    | **PASS** | Only generalized county/state context appears.                                                                                            |
| No authorization or mission regression   | **PASS** | The tour says “NO APPROVAL RECORDED IN THIS TOUR”; trace says `AUTHORIZATION PENDING`; the direct dossier keeps the mission brief locked. |
| No Recorded Demo / Live ambiguity        | **PASS** | Recorded Demo is continuously labeled and no live result is simulated.                                                                    |
| 1280×720 paused-frame readability        | **PASS** | Policy title, G-01–G-06, disposition, machine-only footnote, authorization badge, trace, and bounded outcome are contained.               |
| Homepage / tour / case 200% reflow       | **PASS** | True 195×422 CSS captures at DPR 2 are backed by document/client equality and all-eight-stage containment checks.                         |

## Ticket ledger

### P0

None.

### P1

None.

### P2 — accepted non-blocking polish

1. Allow the policy G-05 `PLAUSIBLE_CANDIDATE` value to wrap at its underscore rather than mid-token.
2. Further simplify the chapter rail or shortcut hints if additional breathing room is desired.
3. For submission-only case screenshots, align scroll positions so neighboring section fragments do not enter each focal frame.

## Independent code-review readback

- Trace outcome at 1280×720: `scrollWidth/clientWidth = 801/801`; `scrollHeight/clientHeight = 455/455`.
- Every asserted trace and outcome node remains inside the visual frame.
- All eight 195×422 tour-stage roots have no horizontal or vertical overflow.
- Document width is rechecked at exactly 195 CSS pixels after every chapter selection.
- Horizontal masking was removed; containment is not produced by clipping.
- Full presentation-layout suite: 36/36 across desktop and mobile.

## Decision

**PASS.** Round 4 is at least as strong as the 92/100 verified baseline, every category is at least 9/10, every binding retrofit gate passes, and no P0 or blocking P1 issue remains.
