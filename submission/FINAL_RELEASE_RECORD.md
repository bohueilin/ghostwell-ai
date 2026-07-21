# GhostWell AI Final Release Record

**Status:** DRAFT — not a release approval

**Last audited:** 2026-07-21 00:42 PDT

**Audited implementation commit:** `798de654782f5942ffc3d0ed821271d7f7f49471`

**Final release commit:** `PENDING`

**Release owner:** Integration Supervisor

**Internal submit target:** 2026-07-21 16:30 PDT

**Hard deadline:** 2026-07-21 17:00 PDT

This record must be completed from one immutable release commit. “Pending” means the evidence does not yet exist; it must not be converted to a pass based on intent or an earlier build.

## Release surfaces

| Surface                      | Current value                               | Release state                                                               |
| ---------------------------- | ------------------------------------------- | --------------------------------------------------------------------------- |
| Repository                   | https://github.com/bohueilin/ghostwell-ai   | Public; final SHA push/readback pending                                     |
| Deployment                   | https://ghostwell-ai.bohueilin.chatgpt.site | Private v1 checkpoint; current-build deploy and public verification pending |
| YouTube                      | `PENDING`                                   | Public narrated video under 3:00 required                                   |
| Devpost                      | `PENDING`                                   | Final submission and readback required                                      |
| Codex `/feedback` Session ID | `019f8331-64fa-79d2-8de1-cfbfda2d3cc3`      | Captured                                                                    |

## Shipped product contract

### Investigation topology

GhostWell models seven runtime nodes:

1. Investigation Orchestrator — deterministic orchestration.
2. Map Archaeologist — `gpt-5.6-sol` in Live mode; historical image only.
3. Aerial Analyst — `gpt-5.6-sol` in Live mode; modern image only.
4. Registry Resolver — deterministic TypeScript; server-only candidate position.
5. Skeptic — `gpt-5.6-sol` in Live mode; validated findings only.
6. Evidence Gate — deterministic TypeScript; exact three-disposition output.
7. Mission Brief — model-backed output behind the gate and approval boundary.

Human authorization is a boundary between the gate and mission node, not a model node. The exact strongest machine disposition is `FIELD_VERIFICATION_RECOMMENDED`; it is not site confirmation or permission to conduct field work.

### Runtime modes

| Mode          | Implemented behavior                                                                                                                                              | Evidence boundary                                                  |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Recorded Demo | Six versioned, schema-validated fixtures; deterministic IDs/timestamps/events; no OpenAI transport or API key dependency                                          | Replayed outputs are labeled Recorded Demo / Recorded model output |
| Live GPT-5.6  | Server-only, feature-flagged `gpt-5.6-sol` image+text calls through the typed Responses API; strict Zod/Structured Outputs; timeout; one repair; typed abstention | No credential-backed smoke result is recorded as of this draft     |

The OpenAI Agents SDK is installed and the topology/`AiProvider` ports preserve SDK-compatible separation. The current execution adapter is the OpenAI Responses API; release copy must not imply that the Agents SDK runner executes the current path.

### Approval and mission authority

- The approval request accepts only `runId` and `humanConfirmed`; unknown identity, role, gate, or disposition fields fail strict parsing.
- The server reloads persisted evidence, recomputes the canonical gate, and requires `FIELD_VERIFICATION_RECOMMENDED`.
- Recorded Demo assigns `approvedBy: "recorded-demo-reviewer"` and `authoritySource: "recorded_demo"` on the server. This is a demonstration event, not authenticated human identity.
- Live mode requires `authoritySource: "authenticated_reviewer"`. Because no trusted reviewer identity integration exists in this prototype, Live approval returns `403` and mission generation remains closed.
- Mission generation rechecks the run, case, gate, approval, authority source, and `recordedBy: "server"` marker.
- A dossier shows an authorized mission only when its case, run, and mission references match server state. A direct dossier URL remains locked.

### Demonstration data

- Six canonical synthetic cases.
- Six versioned recorded-output fixtures.
- Twelve original 1600×1040 PNG evidence scenes: one historical-style and one aerial-style image per case.
- Checked-in SVG source scenes retained for provenance.
- Public locations generalized to county/state/country; no exact real candidate coordinates are published.
- Public USGS material is used only for documented-orphan-well context and vocabulary as described in `docs/DATA_PROVENANCE.md`; no source row or source coordinate is represented as a GhostWell case.

## Verification ledger

| Gate                    | Command / method                                                     | Candidate result                                              | Evidence time        | Status                           |
| ----------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------- | -------------------- | -------------------------------- |
| Locked install          | `npm ci`                                                             | `PENDING`                                                     | —                    | Pending                          |
| Formatting              | `npm run format:check`                                               | `PENDING`                                                     | —                    | Pending                          |
| Lint                    | `npm run lint`                                                       | `PENDING`                                                     | —                    | Pending                          |
| TypeScript              | `npm run typecheck`                                                  | `PENDING`                                                     | —                    | Pending                          |
| Unit/integration        | `npm test`                                                           | 32 files / 184 tests passed on the audited working checkpoint | 2026-07-21 00:36 PDT | Checkpoint only; rerun final SHA |
| Browser E2E             | `npm run test:e2e`                                                   | `PENDING`                                                     | —                    | Pending                          |
| Rendered routes         | `npm run test:rendered`                                              | `PENDING`                                                     | —                    | Pending                          |
| Production build        | `npm run build`                                                      | `PENDING`                                                     | —                    | Pending                          |
| Safety release gate     | `node scripts/qa/release-gate.mjs`                                   | `PENDING`                                                     | —                    | Pending                          |
| Live GPT-5.6 smoke      | gated `scripts/smoke-live.mjs`                                       | No successful credential-backed result recorded               | —                    | Pending or disclose as not run   |
| Private deployed smoke  | health, homepage, Recorded Demo, dossier, no-key, unsafe-copy checks | `PENDING` for final SHA                                       | —                    | Pending                          |
| Signed-out public smoke | same critical paths                                                  | `PENDING`                                                     | —                    | Pending                          |

## Visual release ledger

| Round                   | Reviewed build |  Score | Verdict | Release meaning                                      |
| ----------------------- | -------------- | -----: | ------- | ---------------------------------------------------- |
| 1 — composition         | `c8f50cfecf47` | 80/100 | Reject  | Two P0s and four P1s issued                          |
| 2 — product clarity     | `6325562e935e` | 82/100 | Reject  | Round 1 P0s passed; two new P0s and three P1s issued |
| 3 — presentation finish | `PENDING`      |      — | Pending | Must reach >=88/100, every category >=8/10, no P0    |

Final screenshot evidence must include homepage desktop/mobile; investigation initial, specialists, Skeptic, gate, approval, no-key, and error states; authorized and locked dossier states; presentation 1280×720; and the final video thumbnail. Each manifest row must identify exact commit, Pacific capture time, viewport, mode/state, artifact SHA-256, review round, and accepted defects.

## External submission ledger

| Item       | Required evidence                                                                         | Status                      |
| ---------- | ----------------------------------------------------------------------------------------- | --------------------------- |
| Repository | Final commit visible on public `main`; README links work                                  | Pending final push/readback |
| Deployment | Exact final SHA deployed; public/signed-out critical-path smoke passes                    | Pending                     |
| Video      | Public YouTube playback; duration <3:00; narration; product + Codex/GPT-5.6 explanation   | Pending                     |
| Devpost    | Work & Productivity; repository/live/video links; Session ID; final description; readback | Pending                     |

## Claim-control attestations

- [x] Strongest machine disposition is exactly `FIELD_VERIFICATION_RECOMMENDED`.
- [x] No release copy calls a candidate a confirmed well.
- [x] No release copy claims methane, contamination, ownership, legal status, or site safety from RGB imagery.
- [x] Recorded output is not described as a Live model call.
- [x] Recorded demonstration approval is not described as authenticated production authority.
- [x] Live approval does not accept browser-authored identity or role.
- [x] Public cases and screenshots must not expose exact coordinates or site directions.
- [ ] Final repository, deployment, screenshots, narration, video description, and Devpost copy receive one last prohibited-claim and secret scan.

## Final go/no-go signature

Release can be marked **GO** only when all of the following are true:

- [ ] One final commit SHA is recorded and pushed.
- [ ] Every final-SHA quality command exits successfully.
- [ ] Visual QA Round 3 passes the binding threshold.
- [ ] Exact-SHA deployment passes private and signed-out public smoke tests.
- [ ] Public video passes playback, duration, audio, and content checks.
- [ ] Devpost is submitted and read back with correct live, repository, video, and Session ID fields.
- [ ] Residual risks are disclosed without overstating production readiness or real-world impact.

**Final verdict:** `PENDING`

**Signed by:** `PENDING`

**Signed at (PDT):** `PENDING`
