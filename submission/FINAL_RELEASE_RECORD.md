# GhostWell AI Final Release Record

**Status:** VERSION 3 PUBLIC PRODUCT RELEASED — competition submission blocked only on account-bound publication and readback

**Last audited:** 2026-07-21 21:47 PDT

**Deployed candidate:** `ddd47d0294b89f0d179ff5ab320540a443bed7de`

**Immutable rollback:** `66d6540476bf8f4105db77b29c91bf2df3a8105c`

**Public Sites release:** Version 3

**Release owner:** Integration Supervisor

This record is evidence-led. It does not turn a pending account-bound write into a pass, infer a credential-backed Live run, or treat the historical Version 2 rollback as the current release.

## Current release surfaces

| Surface                      | Current value                                                                               | State                                                                                |
| ---------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Deployment                   | <https://ghostwell-ai.bohueilin.chatgpt.site>                                               | Version 3; exact candidate returned by `/api/health`; signed-out safety paths passed |
| Exact source                 | <https://github.com/bohueilin/ghostwell-ai/commit/ddd47d0294b89f0d179ff5ab320540a443bed7de> | Deployed application candidate                                                       |
| Submission branch            | <https://github.com/bohueilin/ghostwell-ai/tree/improve/judge-first-retrofit>               | Current judge-facing documentation; no claim that it is merged to `main`             |
| Historical rollback          | <https://github.com/bohueilin/ghostwell-ai/tree/build-week-2026-release>                    | Immutable Version 2 fallback only                                                    |
| Durable release proof        | [`docs/release-evidence/judge-first-ddd47d/`](../docs/release-evidence/judge-first-ddd47d/) | 19/19 exact-candidate gate                                                           |
| Local release video          | `submission/GhostWell-AI-Demo.mp4`                                                          | Verified V1 retained                                                                 |
| YouTube                      | `PENDING AUTHENTICATED OWNER UPLOAD`                                                        | Public playback/readback required                                                    |
| Devpost                      | `PENDING AUTHENTICATED OWNER SUBMISSION`                                                    | Final submission/readback required                                                   |
| Codex `/feedback` Session ID | `019f8331-64fa-79d2-8de1-cfbfda2d3cc3`                                                      | Captured                                                                             |

## Shipped product contract

GhostWell is an evidence-first multimodal investigation workspace for authorized U.S. orphan-well program teams. The judge path is a clearly labeled, credential-free Recorded Demo using synthetic, generalized cases.

1. Independent historical-map and aerial-image specialists inspect separate evidence.
2. Deterministic TypeScript resolves public-record relationships.
3. A Skeptic challenges the candidate and identifies missing evidence.
4. A six-rule deterministic gate returns only `REJECTED`, `DESK_REVIEW`, or `FIELD_VERIFICATION_RECOMMENDED`.
5. Human authorization remains separate from the model and policy gate.
6. Mission generation requires a matching server-recomputed recommendation and server-recorded approval. Live mission generation fails closed until authenticated reviewer authority exists.
7. The public trace preserves evidence, challenge, policy, limitations, and provenance without coordinates or operational directions.

The strongest machine disposition is exactly `FIELD_VERIFICATION_RECOMMENDED`. It is not confirmation, authorization, permission to access land, or a substitute for field safety procedures.

## Version 3 verification ledger

| Gate                            | Exact-candidate result                    | Evidence                                                                                     |
| ------------------------------- | ----------------------------------------- | -------------------------------------------------------------------------------------------- |
| Candidate identity              | Pass                                      | `/api/health` and production smoke identify exact `ddd47d0294b89f0d179ff5ab320540a443bed7de` |
| Closed release gate             | **19/19 passed**                          | `docs/release-evidence/judge-first-ddd47d/release-report.md`                                 |
| Evidence integrity              | Pass                                      | 21 unique hashed artifacts; 14 allowlisted commands rerun                                    |
| Format / lint / typecheck       | Pass                                      | Exact-candidate command logs                                                                 |
| Unit / integration              | 38 files / 277 tests passed               | Exact-candidate `npm test` log                                                               |
| Browser E2E                     | 68 passed                                 | Desktop and mobile exact-candidate Playwright log                                            |
| Rendered routes / discovery     | 16 passed                                 | Exact-candidate rendered test log                                                            |
| Production build                | Pass                                      | Exact-candidate build log                                                                    |
| Signed-out browser safety       | Pass                                      | Homepage, tour, worked case, health, authorization, and mission probes                       |
| Accessibility / reflow          | Pass                                      | Keyboard, reduced motion, WCAG checks, and 195 CSS px evidence                               |
| Claims / coordinates / metadata | Pass                                      | Public-copy, data, and discovery gates                                                       |
| Secret scan                     | Pass                                      | Tracked files and reachable history; no findings                                             |
| Independent visual review       | **92/100; no P0; no baseline regression** | Round 5, 29 exact-candidate captures; two non-blocking P1 findings                           |
| Video replacement               | Pass                                      | Verified V1 hash retained; V2 MP4 absent                                                     |

## Dependency-audit record

The package lock is byte-identical to the immutable rollback.

- Full dependency tree: **18 advisories — 1 low / 9 moderate / 8 high / 0 critical**.
- `npm audit --omit=dev`: **10 advisories — 0 low / 7 moderate / 3 high / 0 critical**.
- The historical two-moderate count used the narrower `--omit=dev --omit=optional` scope and is not the complete production-scope audit.
- High findings are inherited through optional or transitive packages. Source and worker-bundle inspection did not find the affected implementations.

Static review alone does not prove or disprove exploitability of every production path.

No `npm audit fix --force` was applied because the proposed remediation includes breaking and unreviewed changes.

This is an accepted prototype risk pending package-by-package runtime-reachability and compatible-upstream-remediation review. It is not represented as an absence of high-severity advisories.

## Visual release ledger

| Round   | Role                                   |      Score | Verdict  | Release meaning                                                  |
| ------- | -------------------------------------- | ---------: | -------- | ---------------------------------------------------------------- |
| Round 3 | Historical Version 2 rollback evidence |     92/100 | Pass     | Verified immutable rollback baseline; retained as history        |
| Round 4 | Retrofit design critique               |     92/100 | Pass     | Pre-release review of the improvement stream                     |
| Round 5 | Exact deployed Version 3 candidate     | **92/100** | **Pass** | 29 captures; no P0; two non-blocking P1s; no baseline regression |

Round 5 confirms five-second comprehension of the problem, product, and trust contract. It also verifies the conceptual-art label, responsive hero crop, truthful worked-case CTA, tour controls, direct-case safety, Recorded Demo / Live clarity, and locked authorization/mission boundary.

## Video decision

| Property | V1 evidence                                                        | State                 |
| -------- | ------------------------------------------------------------------ | --------------------- |
| File     | `submission/GhostWell-AI-Demo.mp4`                                 | Present and retained  |
| Duration | 145.800 seconds                                                    | Under 3:00            |
| Video    | H.264, 1280×720, 30 fps                                            | Verified              |
| Audio    | AAC mono, 48 kHz; -16.1 LUFS; -1.5 dBTP                            | Verified              |
| Captions | `submission/GhostWell-AI-Demo.srt`, nine cues                      | Verified              |
| Decode   | Full ffmpeg decode                                                 | Passed                |
| SHA-256  | `533729397e23d2d5ac2f0160ebf91137cca9cf30c6d635e49a64f2e2f866b3d6` | Approved release hash |

The V2 script, teleprompter, 22-cue captions, shot list, description, and thumbnail are complete. No V2 MP4 was generated because eligible natural human narration was unavailable.

**Video recommendation:** Retain V1 unless a natural human-narrated V2 is materially better in a blinded comprehension comparison; do not delay submission otherwise.

No synthetic replacement MP4 is authorized.

## Claim-control attestations

- [x] Strongest machine disposition is exactly `FIELD_VERIFICATION_RECOMMENDED`.
- [x] No release copy calls a candidate a confirmed well.
- [x] No release copy claims methane, contamination, ownership, legal status, or site safety from RGB imagery.
- [x] Every public case surface is labeled `Synthetic, generalized demonstration`.
- [x] The dominant hero is labeled conceptual illustration, not evidence.
- [x] Recorded output is not described as a Live model call.
- [x] Recorded demonstration approval is not described as authenticated production authority.
- [x] Live approval does not accept browser-authored identity or role.
- [x] Public cases and screenshots expose no exact coordinates or operational directions.

## Remaining account-bound gates

- [ ] Publish the verified V1 package on YouTube and verify signed-out playback, audio, duration, thumbnail, captions, and links.
- [ ] Add the verified YouTube URL to Devpost and the judge packet.
- [ ] Submit Devpost from the authenticated project-owner session.
- [ ] Reopen the final entry and verify deployment, exact source/branch, video, category, description, and Session ID.

**Final verdict:** `GO — Version 3 public product release; NO-GO — final competition submission until YouTube and Devpost are authenticated and read back`

**Signed by:** `Integration Supervisor`

**Signed at (PDT):** `2026-07-21 21:47`
