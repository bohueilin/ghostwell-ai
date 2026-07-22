# Screenshot Manifest

**Status:** Round 3 release proof complete.

**Rendered product commit:** `6572cf3c3f896376d443fdb28b4c8464ce0966d6`

**Deployed release source:** `66d6540476bf8f4105db77b29c91bf2df3a8105c` (`build-week-2026-release`)

**Capture session completed:** 2026-07-21 01:18 PDT

**Browser:** Playwright Chromium

**Formal review:** `docs/visual-reviews/round-3/review.md` — **PASS, 92/100**, every category >=8/10, no P0.

The complete 56-file evidence set, curated proof index, hashes, and exclusions are recorded in `docs/visual-reviews/round-3/manifest.md`. The final release commit is a descendant of the rendered product commit; no product code changed after these captures. Release-document and artifact-only commits do not change the rendered application.

## Judge-first retrofit evidence — branch only

The improvement branch has a separate Round 4 proof set in `docs/visual-reviews/round-4/`. Its independent review is **PASS, 92/100**, every category 9/10 or 10/10, with no P0 or P1 findings. This evidence does not replace the public deployment record until the exact candidate receives fresh signed-out smoke and release attestation.

| Surface        | Viewports / states                                                              | Evidence                                                                                                                                                                                           |
| -------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Homepage       | 1440×1000, 390×844, 195 CSS px reflow                                           | `home-desktop-1440x1000.png`, `home-mobile-390x844.png`, `home-reflow-195css-2x.png`                                                                                                               |
| 90-second tour | opening, registry, policy, authorization, trace at 1280×720; 195 CSS px reflow  | `present-opening-1280x720.png`, `present-registry-1280x720.png`, `present-policy-1280x720.png`, `present-authorization-1280x720.png`, `present-trace-1280x720.png`, `present-reflow-195css-2x.png` |
| Worked case    | 1440×1000, 390×844, 195 CSS px reflow, evidence/Skeptic/policy/trace/locked CTA | `case-desktop-1440x1000.png`, `case-mobile-390x844.png`, `case-reflow-195css-2x.png`, and section captures                                                                                         |
| V2 thumbnail   | 1280×720 native plus manually inspected 320×180 downsample                      | `submission/VIDEO_THUMBNAIL_V2.png`; SHA-256 `ef6788b3c75c7c9aa154b87dd0346a15f0e21a8d870959800d2e4cee30894a24`                                                                                    |

The V2 thumbnail contains exactly the three approved text elements. The cinematic hero remains dominant, the focal evidence ring remains complete near 61% x / 55% y, and the left scrim preserves headline readability at both inspected sizes.

## Curated submission proof

| ID  | Route / state                                    | Viewport                | Mode / run state                  | Artifact                                                                       | SHA-256                                                            | Review / accepted defect                                       |
| --- | ------------------------------------------------ | ----------------------- | --------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------ | -------------------------------------------------------------- |
| H-D | `/`, first viewport                              | 1440x1000               | Recorded Demo entry               | `docs/visual-reviews/round-3/home-desktop-1440x1000.png`                       | `36ed06361a713202d7a48ef0aa7e4d73ccf24e696f39a51cf9a812f5a2e596e5` | Round 3 pass; none                                             |
| H-M | `/`, guided mobile narrative                     | 390x844                 | Recorded Demo entry               | `docs/visual-reviews/round-3/home-mobile-390x844.png`                          | `b5b9471cda98c942527f939268e56ed9012851e9db489aa696ac9d6162c24cfe` | Round 3 pass; none                                             |
| H-Z | `/`, 200% reflow proxy                           | 195x422 CSS px at DPR 2 | Recorded Demo entry               | `docs/visual-reviews/round-3/home-mobile-zoom200-390x844.png`                  | `46c67541b118d79d7ca5eda8a83f088a3ec697f466ff5944894f8358fb9eb71f` | Round 3 pass; none                                             |
| I-0 | `/investigate`, initial                          | 1440x1000               | Recorded Demo / idle              | `docs/visual-reviews/round-3/investigate-initial-desktop-1440x1000.png`        | `e4489d3f80556ce2418dd3a1822fde44883afebd057da1a5fa7a459d7a859b91` | Round 3 pass; none                                             |
| I-S | `/investigate`, specialists complete             | 1440x1000               | Recorded Demo / running           | `docs/visual-reviews/round-3/investigate-specialists-desktop-1440x1000.png`    | `faf1fc3a295cf840e7d905f117636410c9702890e744ccab0cc4af908fe5b72d` | Round 3 pass; none                                             |
| I-K | `/investigate`, complete Skeptic challenge       | 1440x1000               | Recorded Demo / running           | `docs/visual-reviews/round-3/investigate-skeptic-desktop-1440x1000.png`        | `9cd1c4d23227b33f8a64ea993dbd8cebcbc20d7eb8fa6dbea19f18062edee8e8` | Round 3 pass; none                                             |
| I-G | `/investigate`, six-rule policy gate             | 1440x1000               | Recorded Demo / gate complete     | `docs/visual-reviews/round-3/investigate-gate-overview-desktop-1440x1000.png`  | `ab8ca0cb5380c8e1a6fd13d482f9487beac8198458bccb4428f4ae17e067890e` | Round 3 pass; mobile discovery cue is accepted P1 G3-VIS-03    |
| I-A | `/investigate`, separate authorization boundary  | 1440x1000               | Recorded Demo / approved          | `docs/visual-reviews/round-3/investigate-post-approval-desktop-1440x1000.png`  | `db55019b684b79be7e5efdca9b341dc7f1ec4268b2dc198e4102ce0905c56fb2` | Round 3 pass; none                                             |
| C-L | `/case/gw-strong-candidate`, direct view         | 390x844                 | Mission locked                    | `docs/visual-reviews/round-3/dossier-locked-mobile-390x844.png`                | `429209d824e125d1cf4cf48e8c4953bf73197dcba42bc2ce13a0ef77cf923b53` | Round 3 pass; none                                             |
| C-D | `/case/gw-strong-candidate`, bound run + mission | 1440x1000               | Recorded Demo / authorized        | `docs/visual-reviews/round-3/dossier-authorized-mission-desktop-1440x1000.png` | `4d7d27cff405ddeb0e7e713ebd37c61de00289217dd6bb55443c924dd2f5a2ab` | Round 3 pass; none                                             |
| C-M | `/case/gw-strong-candidate`, bound run + mission | 390x844                 | Recorded Demo / authorized        | `docs/visual-reviews/round-3/dossier-authorized-mission-mobile-390x844.png`    | `5e2e05aba4acb416245e9af2570bcae05692e4c0aaa26d8e0d78b7520c9f1caf` | Round 3 pass; none                                             |
| P-1 | `/present`, Stage 1 archive opening selected     | 1280x720                | Deterministic presentation        | `docs/visual-reviews/round-3/present-stage1-native-1280x720.png`               | `fc92f13633e48331fe3de47f124b68b38479011cee9bdcd3f6b2100c34cd2d09` | Round 3 pass; none                                             |
| P-5 | `/present`, Stage 5 policy gate selected         | 1280x720                | Deterministic presentation        | `docs/visual-reviews/round-3/present-stage5-native-1280x720.png`               | `ee373befe393a228ef691cc116a229eaa4c7b83416514195fc6375fab4d58540` | Round 3 pass; mobile policy microtype is accepted P1 G3-VIS-01 |
| P-7 | `/present`, Stage 7 audit trace selected         | 1280x720                | Deterministic presentation        | `docs/visual-reviews/round-3/present-stage7-native-1280x720.png`               | `5411a075dfe13fd448ab26373e2063d221ccb6a6d60ee16dac86194e650f6429` | Round 3 pass; trace spacing is accepted P1 G3-VIS-02           |
| N-K | `/investigate`, Live selected without server key | 1440x1000               | Live / typed unavailable fallback | `docs/visual-reviews/round-3/investigate-no-key-desktop-1440x1000.png`         | `3a787bbd02d5887558f391a2b8d57c7838e5494f1ce7b9f1b03ff2a03eae4772` | Round 3 pass; no Live result simulated                         |
| T-V | Submission thumbnail                             | 1280x720                | Standalone video art              | `submission/VIDEO_THUMBNAIL.png`                                               | `3623963dab8a8e180c59bbc1ec9e6121b92f34acf709af5ac2cb53e5c1e94338` | Round 3 pass; none                                             |

## Explicit exclusions

`present-stage2-native-1280x720.png` and `present-stage6-native-1280x720.png` were captured during in-progress slide motion. They are retained as raw evidence but excluded from paused-frame proof and the score. The final demo video uses independently recaptured, settled Stage 2 and Stage 6 frames.

## Capture safety checklist

- [x] No API key, cookie, session token, email, notification, bookmark, or personal data.
- [x] No exact coordinate pair, latitude/longitude field, actionable site direction, or unredacted private case field.
- [x] Recorded states visibly say Recorded Demo; no replayed output is labeled Live.
- [x] Synthetic imagery and generalized location are visible where relevant.
- [x] Strongest disposition is exactly `FIELD_VERIFICATION_RECOMMENDED`; no confirmed-well claim appears.
- [x] Approval evidence is described as a demonstration authority, not authenticated production identity.
- [x] Native-resolution files were inspected for clipping, overlap, tiny text, focus artifacts, and stale controls.
