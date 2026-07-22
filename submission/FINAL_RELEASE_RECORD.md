# GhostWell AI Final Release Record

**Status:** PUBLIC PRODUCT RELEASED — competition submission blocked on owner authentication

**Last audited:** 2026-07-21 01:56 PDT

**Audited product commit:** `6572cf3c3f896376d443fdb28b4c8464ce0966d6`

**Round 3 evidence commit:** `9745bde`

**Verified artifact-package commit:** `d05b09cee5db0904a0b910cd1763b4471ebc2b71`

**Immutable release source:** `66d6540476bf8f4105db77b29c91bf2df3a8105c` (`build-week-2026-release`)

**Release owner:** Integration Supervisor

**Internal submit target:** 2026-07-21 16:30 PDT

**Hard deadline:** 2026-07-21 17:00 PDT

This record is evidence-led. A pending account-bound write is not converted to a pass based on intent, and the absence of a credential-backed Live run is disclosed rather than inferred.

## Judge-first retrofit addendum — not a release replacement

Work on `improve/judge-first-retrofit` is a candidate-only improvement stream. It does not modify the immutable release source or replace the public deployment recorded below.

- Immutable fallback: `66d6540476bf8f4105db77b29c91bf2df3a8105c`.
- V2 production package: complete script, teleprompter, 22-cue SRT, shot list, YouTube description, and cinematic thumbnail.
- V2 MP4: not generated; no provenance-backed natural human narration is available locally.
- Video decision: `V1_RETAINED_NATURAL_VOICE_UNAVAILABLE`.
- Release evidence: pending external exact-candidate attestation. The committed JSON and Markdown files are templates and cannot attest their own containing commit.
- Deployment decision: retain the baseline unless the frozen candidate passes all 19 judge-first checks, including signed-out candidate smoke and a fresh independent visual review at least as strong as 92/100.

## Release surfaces

| Surface                      | Current value                               | Release state                                                |
| ---------------------------- | ------------------------------------------- | ------------------------------------------------------------ |
| Repository                   | https://github.com/bohueilin/ghostwell-ai   | Public `main` and immutable release tag read back            |
| Deployment                   | https://ghostwell-ai.bohueilin.chatgpt.site | Public; exact release source; 11/11 signed-out checks passed |
| Local demo video             | `submission/GhostWell-AI-Demo.mp4`          | Verified 2:25.8 narrated 720p upload artifact                |
| YouTube                      | `PENDING AUTHENTICATED OWNER UPLOAD`        | Public upload/playback readback required                     |
| Devpost                      | `PENDING AUTHENTICATED OWNER SUBMISSION`    | Final submission/readback required                           |
| Codex `/feedback` Session ID | `019f8331-64fa-79d2-8de1-cfbfda2d3cc3`      | Captured                                                     |

## Shipped product contract

### Investigation topology

GhostWell models seven runtime nodes:

1. Investigation Orchestrator — deterministic orchestration.
2. Map Archaeologist — `gpt-5.6-sol` in Live mode; historical image only.
3. Aerial Analyst — `gpt-5.6-sol` in Live mode; modern image only.
4. Registry Resolver — deterministic TypeScript; server-only candidate position.
5. Skeptic — `gpt-5.6-sol` in Live mode; validated findings only.
6. Evidence Gate — deterministic TypeScript; exact three-disposition output.
7. Mission Brief — deterministic fixture output in Recorded Demo and model-backed output in Live, both behind the gate and approval boundary. Live mission generation remains closed until authenticated reviewer authority exists.

Human authorization is a boundary between the gate and mission node, not a model node. The exact strongest machine disposition is `FIELD_VERIFICATION_RECOMMENDED`; it is neither site confirmation nor permission to conduct field work.

### Runtime modes

| Mode          | Implemented behavior                                                                                                                                                                        | Evidence boundary                                                                      |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Recorded Demo | Six versioned, schema-validated fixtures; deterministic IDs, timestamps, events, gate, server-authored demonstration approval, and bound mission; no OpenAI transport or API-key dependency | Verified release/judge path; replayed outputs are visibly labeled Recorded Demo        |
| Live GPT-5.6  | Server-only, feature-flagged `gpt-5.6-sol` image/text calls through the typed Responses API; strict Zod/Structured Outputs; timeout; one repair; typed abstention                           | Implemented and tested with transport doubles; credential-backed smoke was **not run** |

The OpenAI Agents SDK is installed and the topology/`AiProvider` ports preserve SDK-compatible separation. The current execution adapter is the OpenAI Responses API; release copy does not imply that the Agents SDK runner executes this path.

### Approval and mission authority

- Approval accepts only `runId` and `humanConfirmed`; unknown identity, role, gate, or disposition fields fail strict parsing.
- The server reloads persisted evidence, recomputes the canonical gate, and requires `FIELD_VERIFICATION_RECOMMENDED`.
- Recorded Demo assigns `approvedBy: "recorded-demo-reviewer"` and `authoritySource: "recorded_demo"` on the server. This is a demonstration event, not authenticated human identity.
- Live requires `authoritySource: "authenticated_reviewer"`. With no trusted reviewer identity integration, Live approval returns `403` and mission generation remains closed.
- Mission generation rechecks run, case, gate, approval, authority source, and the server-recorded marker.
- A dossier shows an authorized mission only when case, run, and mission references match server state. A direct dossier URL remains locked.

### Demonstration data

- Six canonical synthetic cases and six versioned recorded-output fixtures.
- Twelve original 1600x1040 PNG evidence scenes, with SVG sources retained for provenance.
- Public locations generalized to county/state/country; exact real candidate coordinates are not published.
- Public USGS material supplies documented context and vocabulary only; it is not represented as a GhostWell case.

## Verification ledger

| Gate                    | Command / method                                                               | Release result                                                                       | Scope                                       | Status                  |
| ----------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------- | ----------------------- |
| Locked install          | `npm ci`                                                                       | Passed; lockfile/dependency tree unchanged afterward                                 | artifact package `d05b09c` → release source | Pass                    |
| Formatting              | `npm run format:check`                                                         | Passed                                                                               | exact `66d6540`                             | Pass                    |
| Lint                    | `npm run lint`                                                                 | Passed                                                                               | exact `66d6540`                             | Pass                    |
| TypeScript              | `npm run typecheck`                                                            | Passed                                                                               | exact `66d6540`                             | Pass                    |
| Unit/integration        | `npm test`                                                                     | 32 files / 188 tests passed                                                          | exact `66d6540`                             | Pass                    |
| Browser E2E             | `npm run test:e2e`                                                             | 22/22 desktop + mobile checks passed                                                 | unchanged application tree                  | Pass                    |
| Rendered app            | `npm run test:rendered`                                                        | 8/8 checks: seven routes plus keyboard legend                                        | unchanged application tree                  | Pass                    |
| Production build        | `npm run build`                                                                | Passed; Sites archive validated                                                      | exact `66d6540`                             | Pass                    |
| Local production smoke  | homepage, health, Recorded, approval, mission, dossier, no-key, forged request | 10/10 passed                                                                         | artifact package                            | Pass                    |
| Dependency review       | `npm audit --omit=dev --audit-level=high`                                      | 0 high/critical; 2 moderate                                                          | release package                             | Accepted prototype risk |
| Secret / claim scan     | tracked files, reachable history, media, release delta                         | 0 credentials, private keys, JWTs, public coordinates, or positive prohibited claims | through exact `66d6540`                     | Pass                    |
| Live GPT-5.6 smoke      | credential-backed request                                                      | Not run; no user key supplied                                                        | release                                     | Accepted disclosed risk |
| Private deployed smoke  | exact Sites version and critical paths                                         | 11/11 passed                                                                         | Sites version 2 / exact `66d6540`           | Pass                    |
| Signed-out public smoke | homepage, health, Recorded, approval, mission, dossier, no-key, forged request | 11/11 passed; browser heading and CTA read back                                      | exact `66d6540`                             | Pass                    |
| Evidence-backed gate    | generated JSON and Markdown report                                             | 15 pass, 2 accepted risks, 1 Devpost blocker                                         | post-release attestation                    | Accurate blocker        |

## Visual release ledger

| Round                   | Reviewed build                             |  Score | Verdict  | Release meaning                                               |
| ----------------------- | ------------------------------------------ | -----: | -------- | ------------------------------------------------------------- |
| 1 — composition         | `c8f50cfecf47`                             | 80/100 | Reject   | Two P0s and four P1s issued                                   |
| 2 — product clarity     | `6325562e935e`                             | 82/100 | Reject   | Round 1 P0s passed; two new P0s and three P1s issued          |
| 3 — presentation finish | `6572cf3c3f896376d443fdb28b4c8464ce0966d6` | 92/100 | **Pass** | Every category >=8/10; no P0; three accepted non-blocking P1s |

Round 3 inspected 56 exact-product-SHA captures. Two native presentation stills caught in-progress animation and are retained but excluded from paused-frame proof; clean settled frames are used in the final video. The curated manifest and hashes are in `docs/visual-reviews/round-3/manifest.md` and `submission/SCREENSHOT_MANIFEST.md`.

## Video ledger

| Property        | Evidence                                                                   | Status           |
| --------------- | -------------------------------------------------------------------------- | ---------------- |
| File            | `submission/GhostWell-AI-Demo.mp4`                                         | Present          |
| Duration        | 145.800 seconds                                                            | Pass: under 3:00 |
| Video           | H.264, 1280x720, 30 fps                                                    | Pass             |
| Audio           | AAC mono, 48 kHz; integrated -16.1 LUFS; true peak -1.5 dBTP               | Pass             |
| Content         | Product, trust boundary, Codex build, and configured GPT-5.6 role narrated | Pass             |
| Captions        | `submission/GhostWell-AI-Demo.srt`, nine cues                              | Pass             |
| Decode          | Full ffmpeg decode completed without error                                 | Pass             |
| SHA-256         | `533729397e23d2d5ac2f0160ebf91137cca9cf30c6d635e49a64f2e2f866b3d6`         | Recorded         |
| Public playback | Authenticated YouTube upload and signed-out readback                       | Pending          |

## External submission ledger

| Item       | Required evidence                                                                         | Status                                              |
| ---------- | ----------------------------------------------------------------------------------------- | --------------------------------------------------- |
| Repository | Release source visible on public `main` and immutable tag; README links work              | Pass                                                |
| Deployment | Exact release source deployed; public/signed-out critical-path smoke passes               | Pass                                                |
| Video      | Public YouTube playback; duration <3:00; narration; product + Codex/GPT-5.6 explanation   | Local artifact passed; account-bound upload pending |
| Devpost    | Work & Productivity; repository/live/video links; Session ID; final description; readback | Account-bound submission pending                    |

## Claim-control attestations

- [x] Strongest machine disposition is exactly `FIELD_VERIFICATION_RECOMMENDED`.
- [x] No release copy calls a candidate a confirmed well.
- [x] No release copy claims methane, contamination, ownership, legal status, or site safety from RGB imagery.
- [x] Recorded output is not described as a Live model call.
- [x] Recorded demonstration approval is not described as authenticated production authority.
- [x] Live approval does not accept browser-authored identity or role.
- [x] Public cases and screenshots expose neither exact coordinates nor site directions.
- [x] Final repository, deployment, narration, video description, and Devpost copy received a prohibited-claim and secret scan.

## Product release / competition submission signature

Release can be marked **GO** only when all of the following are true:

- [x] One immutable release-source SHA is recorded, pushed, tagged, and deployed.
- [x] Exact release-source static checks, tests, build, and application-equivalent browser gates pass.
- [x] Visual QA Round 3 passes the binding threshold.
- [x] Exact-SHA deployment passes private and signed-out public smoke tests.
- [ ] Public video passes playback, duration, audio, and content checks.
- [ ] Devpost is submitted and read back with correct live, repository, video, and Session ID fields.
- [x] Residual risks are disclosed without overstating production readiness or real-world impact.

**Final verdict:** `GO — public product release; NO-GO — final competition submission until YouTube and Devpost are authenticated and read back`

**Signed by:** `Integration Supervisor`

**Signed at (PDT):** `2026-07-21 01:56`
