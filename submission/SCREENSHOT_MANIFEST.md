# Screenshot Manifest

**Status:** Round 5 exact-candidate proof complete.

**Deployed candidate:** `ddd47d0294b89f0d179ff5ab320540a443bed7de`

**Immutable rollback:** `66d6540476bf8f4105db77b29c91bf2df3a8105c`

**Capture completed:** 2026-07-21 20:59 PDT

**Browser:** Playwright Chromium 149.0.7827.55

**Capture policy:** Exact production build; empty browser context per artifact; reduced motion; animations disabled; overwrite refused.

**Formal review:** [`docs/visual-reviews/round-5/visual-review.json`](../docs/visual-reviews/round-5/visual-review.json) — **PASS, 92/100**, no P0, two non-blocking P1s, no regression from the verified rollback baseline.

The structured identities and SHA-256 values for all **29 exact-candidate captures** are in [`docs/visual-reviews/round-5/manifest.json`](../docs/visual-reviews/round-5/manifest.json). The current 19/19 release report copied and hash-verified this proof in [`docs/release-evidence/judge-first-ddd47d/`](../docs/release-evidence/judge-first-ddd47d/).

## Candidate proof index

| Surface        | Coverage                                                                                         | Representative artifacts                                                                                                                                        |
| -------------- | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Homepage       | 1440×1000, 390×844, exact 195 CSS px reflow, FAQ                                                 | `home-desktop-1440x1000.png`, `home-mobile-390x844.png`, `home-reflow-195x422-css-dpr2.png`, `home-faq-desktop.png`                                             |
| 90-second tour | All eight settled 1280×720 stages and all eight 195 CSS px full-page reflows                     | `present-01-the-forgotten-record-1280x720.png` through `present-08-trace-and-outcome-1280x720.png`, plus matching `-reflow-195x422-css-dpr2-fullpage.png` files |
| Worked case    | Desktop, mobile, 195 CSS px reflow, evidence, Skeptic, policy, trace, mission lock, governed CTA | `case-desktop-1440x1000.png`, `case-mobile-390x844.png`, `case-reflow-195x422-css-dpr2.png`, and six section captures                                           |

## Representative hashes

| Artifact                                       | State                                | SHA-256                                                            |
| ---------------------------------------------- | ------------------------------------ | ------------------------------------------------------------------ |
| `home-desktop-1440x1000.png`                   | Homepage first viewport              | `b9ec934da860f52bb0cc79eef38d23a8cee1b6bc001636ef46b00e53034c9b49` |
| `home-mobile-390x844.png`                      | Homepage first viewport              | `afd146f32cef97790e35ff7c4ad54892f76f9d09eca2e7a1c8ab053a2725f18f` |
| `home-reflow-195x422-css-dpr2.png`             | Homepage exact 200% reflow           | `d00a7fd00ae6f2053977c848d2f1eb2d266409d2ba12590603bbd04212d68e28` |
| `present-01-the-forgotten-record-1280x720.png` | Tour problem/promise                 | `a662b6bc795183fdd2b50be80dd2659aea72370290c7ad1e9c633e8b8aef0a27` |
| `present-06-policy-gate-1280x720.png`          | Deterministic policy                 | `17b196657d0af96a4ef87b8615c2a0bdc1551c4fe0df4e394af61622cf63ac29` |
| `present-07-human-authorization-1280x720.png`  | Separate Recorded Demo authorization | `601a295f45c33f46d51e4482940378422dddb3241dd128dfc99c3b1246cf34aa` |
| `present-08-trace-and-outcome-1280x720.png`    | Trace and platform thesis            | `24f11753b77e78a6b7b28bdd294633425ad461e7ad7f1e0013919cdaa93e46f5` |
| `case-desktop-1440x1000.png`                   | Signed-out worked-case cover         | `96f05ae689efd378dd16e7b1892c17f0833e3f6d0c52cb0e86bd91ac47c84b85` |
| `case-skeptic-desktop.png`                     | Recorded Skeptic challenge           | `19faff00ad90a3caf4b6400ebe6bf6971967094ce9de104a3b1a957cfd3c7e10` |
| `case-policy-desktop.png`                      | Recorded deterministic policy        | `64ccf849acfc46dfe6b6a930aeb9a0cda3b71b3ca7193534b9bcfdb83fb22fb9` |
| `case-trace-desktop.png`                       | Public-safe trace preview            | `47c9f869bdb5673d5133de6db137392d8e2d0c845b7ed0a751f3aab31b24b001` |
| `case-locked-mission-boundary-desktop.png`     | Server-gated mission boundary        | `19897c4ea8a3f7a3ec6fceecc6df3f8258b03893d09b9cef6da73409756811fa` |

## Five-second assessment

- **Problem:** Historical orphan-well records can disappear from modern maps and databases.
- **Product:** GhostWell reconciles historical maps, aerial imagery, and public records to prioritize safe field verification.
- **Trust:** Specialists verify, policy decides, humans authorize, and the trace proves the boundary.
- **Disclosure:** The hero is conceptual illustration, and the worked case is explicitly synthetic and generalized.
- **Verdict:** Pass.

## Non-blocking Round 5 findings

1. At 195 CSS px, tour stages 2–3 retain desktop-oriented artwork overlays; source/safety bands can overlap or clip while the narrative and controls remain readable.
2. The worked-case evidence composite's lower safety ticker clips at split/frame edges.

These are P1 follow-ups. They did not reduce the score below the verified rollback baseline and are not authorization, coordinate, claim, or comprehension defects.

## Historical evidence

Round 3 remains the immutable Version 2 rollback's historical release proof: 56 captures, 92/100, no P0. Round 4 remains a pre-release retrofit critique. Neither is described as the current deployed release; Round 5 is the canonical Version 3 screenshot set.

## Capture safety checklist

- [x] No API key, cookie, session token, email, notification, bookmark, or personal data.
- [x] No exact coordinate pair, latitude/longitude field, operational direction, or unredacted private case field.
- [x] Every public case surface shows `Synthetic, generalized demonstration`.
- [x] Homepage hero shows `Conceptual illustration — not site evidence.`
- [x] Recorded states say Recorded Demo; no replayed output is labeled Live.
- [x] Strongest disposition is exactly `FIELD_VERIFICATION_RECOMMENDED`; no confirmed-well claim appears.
- [x] Approval evidence is demonstration authority, not authenticated production identity.
- [x] Native-resolution files were inspected for clipping, overlap, tiny text, focus artifacts, and stale controls.
