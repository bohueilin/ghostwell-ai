# GhostWell AI Live Status

**Updated:** 2026-07-21 01:56 PDT

**Internal target:** 2026-07-21 16:30 PDT

**Hard deadline:** 2026-07-21 17:00 PDT

**Branch:** `build-week/ghostwell-main`

**Immutable release source:** `66d6540476bf8f4105db77b29c91bf2df3a8105c` (`build-week-2026-release`)

**Rendered product checkpoint:** `6572cf3c3f896376d443fdb28b4c8464ce0966d6`

**Verified artifact package:** `d05b09cee5db0904a0b910cd1763b4471ebc2b71`

**Current phase:** The governed product, public repository, immutable release tag, public deployment, complete browser regression, independent visual gate, and local narrated upload package are complete. Authenticated YouTube publication and Devpost submission/readback remain.

**Overall release verdict:** **GO for the public product; NO-GO for final competition submission.** The machine disposition is exactly `FIELD_VERIFICATION_RECOMMENDED`. The release gate records 15 passes, two accepted deadline risks, and one blocker: Devpost cannot be submitted or read back without the project owner's authenticated session.

## Judge-first retrofit — branch only, not deployed

- Branch: `improve/judge-first-retrofit`.
- Immutable public fallback remains `66d6540476bf8f4105db77b29c91bf2df3a8105c`.
- The homepage, 90-second tour, worked case, Round 4 evidence, and discovery layer are implemented on the improvement branch; the exact release candidate is not frozen in this status note.
- The V2 media production package is ready at 192 narrated words, 22 caption cues, eight timed beats, and a deterministic 1280×720 thumbnail derived from the cinematic hero.
- No V2 MP4 was generated. Decision token: `V1_RETAINED_NATURAL_VOICE_UNAVAILABLE`.
- The new judge-first gate accepts only PASS/FAIL and requires all 19 checks to carry fresh, exact-candidate-SHA evidence. Until that external attestation passes, retain the immutable public baseline.

## Deadline budget

- Budget at this update: 14h35m to the 16:30 internal target; 15h05m to the hard deadline.
- Product and release-source code are frozen at the immutable tag.
- Preserve at least 60 minutes before the internal target for the two account-bound actions and readback.

## Judging scorecard

These are evidence-based release scores, not projected scores.

| Dimension                    | Score /5 | Evidence                                                                                                                                                         | Residual gap                                                                                 |
| ---------------------------- | -------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Technological Implementation |     4.50 | 188 passing tests; typed seven-node runtime; six cases; deterministic registry, gate, authorization, redaction, and trace; 22 browser checks; public 11/11 smoke | Credential-backed Live smoke, durable persistence, and authenticated Live reviewer authority |
| Design                       |     4.60 | Original seven-route Forensic Cartography system; independent Round 3 score 92/100; every category >=8; no P0                                                    | Three accepted P1 polish items in mobile policy discovery/type and 720p trace spacing        |
| Potential Impact             |     4.25 | Specific authorized orphan-well reviewer, constrained workflow, field-safety boundary, reusable platform                                                         | Validate workflow value with real program users; no field-impact claim has been made         |
| Quality of the Idea          |     4.60 | Cross-era evidence, independent specialists, Skeptic, mechanical policy, approval boundary, visible trace                                                        | Public YouTube playback and Devpost submission readback                                      |

## P0 status

| Area                        | State                               | Evidence / residual boundary                                                                                                                                     |
| --------------------------- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Repository evidence         | Pass                                | Public repository, MIT license, separated baseline, immutable release tag, dated implementation commits, green product-checkpoint CI                             |
| Seven-route product         | Pass                                | `/`, `/investigate`, `/case/[id]`, `/method`, `/impact`, `/build-with-codex`, and `/present`; eight rendered checks passed                                       |
| Six-case evidence pack      | Pass                                | Six validated manifests, six recorded fixtures, 12 original 1600x1040 PNG scenes, retained SVG sources, explicit synthetic labels                                |
| Recorded Demo               | Pass                                | Full deterministic browser and deployed paths through specialists, Skeptic, six-rule gate, demonstration approval, mission, and bound dossier                    |
| Live GPT-5.6                | Implemented; accepted risk          | Server-only `gpt-5.6-sol` image/text path, strict output, timeout, one repair, typed abstention; no user key was supplied and no credential-backed smoke was run |
| Deterministic gate          | Pass                                | Exact three dispositions; strongest is `FIELD_VERIFICATION_RECOMMENDED`; server fingerprint and consistency checks                                               |
| Approval / mission boundary | Pass for Recorded Demo; Live closed | Recorded uses server-authored demonstration authority; Live returns `403` until trusted reviewer identity exists                                                 |
| Visual QA                   | Pass                                | Round 1: 80 reject; Round 2: 82 reject; Round 3: 92 pass, every category >=8, no P0                                                                              |
| Submission package          | Local package complete              | 2:25.8 narrated 720p MP4, SRT, thumbnail, OG image, Devpost copy, judge guide, screenshots, and account handoff                                                  |
| Deployment                  | Pass                                | Sites version 2 at release source `66d6540`; private 11/11 smoke; public promotion; signed-out 11/11 smoke; browser readback                                     |

## Verification evidence

| Check                        | Release evidence                                                                                          | Result                                       |
| ---------------------------- | --------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| Locked install               | `npm ci` succeeded for the artifact package; lockfile unchanged through release source                    | Pass                                         |
| Format / lint / typecheck    | All passed on exact release source `66d6540`                                                              | Pass                                         |
| Unit/integration             | 32 files / 188 tests passed on exact release source `66d6540`                                             | Pass                                         |
| Browser E2E                  | 22/22 desktop and mobile checks passed; no application code changed afterward                             | Pass                                         |
| Rendered app                 | 8/8 checks passed: seven product routes plus keyboard-legend check                                        | Pass                                         |
| Production build             | Exact `66d6540` build and Sites archive validation passed                                                 | Pass                                         |
| Local production smoke       | 10/10 homepage, health, Recorded, authorization, mission, dossier, no-key, forged-request checks          | Pass                                         |
| Public deployment smoke      | 11/11 private and 11/11 signed-out public checks; in-app browser title/heading/CTA readback               | Pass                                         |
| Public CI                    | Run `29813112848` green at product checkpoint `6572cf3`; release-source delta is docs/media only          | Pass with exact delta disclosure             |
| Dependency review            | 0 high/critical; 2 moderate production findings                                                           | Accepted prototype risk                      |
| Secret / claim audit         | 0 provider tokens, JWTs, private keys, credential URLs, public coordinates, or positive prohibited claims | Pass                                         |
| Visual QA                    | Round 3 passed 92/100 at unchanged rendered product `6572cf3`                                             | Pass                                         |
| Demo video                   | 145.8 seconds, 1280x720 H.264, AAC narration, nine caption cues, full decode, normalized audio            | Local pass; public YouTube risk accepted     |
| Evidence-backed release gate | `submission/release-gate-report.json` / `.md`                                                             | 15 pass, 2 accepted risks, 1 Devpost blocker |

## Residual risks and mitigations

1. **Devpost is not submitted.** The authenticated project owner must submit and read back the entry; this remains the sole release-gate blocker.
2. **The demo is not public on YouTube.** The verified local MP4/SRT/thumbnail package and exact upload handoff exist; do not claim public playback until signed-out verification succeeds.
3. **No credential-backed Live run.** Keep Recorded Demo primary and disclose that Live is implemented/tested but not credential-smoked.
4. **Process-local run store.** Treat persistence as Build Week prototype infrastructure; do not claim horizontal or production durability.
5. **No authenticated Live reviewer identity.** Preserve the intentional `403` fail-closed boundary; never accept browser-authored roles or identity.
6. **Two moderate production dependency findings.** Accept for this time-bounded prototype because no high/critical finding exists; remediate before productionization.
7. **Three non-blocking visual P1s.** Address mobile presentation microtype, mobile policy discovery, and 720p trace spacing after submission.

## Release surfaces

- Public repository: https://github.com/bohueilin/ghostwell-ai
- Immutable release: https://github.com/bohueilin/ghostwell-ai/tree/build-week-2026-release
- Public deployment: https://ghostwell-ai.bohueilin.chatgpt.site
- Codex `/feedback` Session ID: `019f8331-64fa-79d2-8de1-cfbfda2d3cc3`
- Local upload package: `submission/GhostWell-AI-Demo.mp4`, `.srt`, and `VIDEO_THUMBNAIL.png`
- YouTube: authenticated publication pending
- Devpost: authenticated submission/readback pending

## Next release gates

- [x] Freeze, push, tag, build, deploy, and signed-out verify one immutable release source.
- [x] Pass independent Visual QA Round 3 at >=88/100, every category >=8/10, no P0.
- [x] Produce and inspect a narrated demo under 3:00 with captions and a final thumbnail.
- [x] Generate the evidence-backed release report with explicit blockers and accepted risks.
- [ ] Upload and signed-out verify the public YouTube demo from an authenticated owner session.
- [ ] Complete Devpost, verify every link and the Session ID, submit, and read back the final entry before 16:30 PDT.
