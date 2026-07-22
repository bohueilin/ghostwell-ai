# GhostWell Judge-First Release Report — Superseded Template

**Report status:** `SUPERSEDED_BY_DURABLE_VERSION_3_ATTESTATION`

**Deployed candidate:** `ddd47d0294b89f0d179ff5ab320540a443bed7de`

**Immutable fallback:** `66d6540476bf8f4105db77b29c91bf2df3a8105c`

**Current decision:** keep Version 3 live and retain the immutable Version 2 baseline only as rollback.

This file is retained as the gate-contract template; it is not the current release attestation. The completed, externally generated and hash-verified report is [`docs/release-evidence/judge-first-ddd47d/release-report.md`](../docs/release-evidence/judge-first-ddd47d/release-report.md). It records 19/19 passed, 21 unique evidence artifacts, and 14 commands rerun against the exact candidate.

For a future candidate, the release supervisor must:

1. Freeze candidate commit **C**.
2. Run all 19 checks against **C** within the 24-hour freshness window.
3. Populate `judge-first-release-evidence.json` with **C**, canonical timestamps, and artifact- or command-specific evidence.
4. Run:

   ```bash
   node scripts/qa/judge-first-release-gate.mjs \
     --input /absolute/path/exact-candidate-evidence.json \
     --evidence-root /absolute/path/external-evidence-root \
     --json-out /absolute/path/exact-candidate-report.json \
     --markdown-out /absolute/path/exact-candidate-report.md
   ```

5. Treat any nonzero exit as a retain-baseline decision.
6. If an attestation commit **A** is created, identify **C** as the tested/deployable candidate and **A** only as the later evidence container.

## PASS evidence contract

Evidence classes and detail markers are gate-specific. A generic `npm test` result can certify `unit-integration` only; it cannot certify browser smoke, screenshots, visual review, metadata, safety, accessibility, build, or video decisions. Every item must also carry the exact candidate SHA and a fresh canonical timestamp. Artifact-backed items require a relative `artifactPath`, an explicit `artifactScope`, and the actual SHA-256. Command items additionally require the exact structured command, exit code `0`, and a candidate-bound JSON log generated outside the repository. Each check has a closed evidence contract: surplus artifacts, reviews, and commands fail. These records are not trusted on assertion alone: the clean-tree CLI verifies the files, structured screenshot/review/provenance contents, and independently reruns every exact allowlisted command with the candidate identity injected. Signed-out checks rerun the HTTPS Chromium verifier against a loopback candidate that reports the exact SHA, remains on one HTTPS origin, begins and ends with empty storage, and proves signed-out API boundaries. The external evidence root cannot overlap the repository, and the input must live beneath that root. Any `PENDING:` or `REPLACE_WITH` placeholder in a PASS evidence item is rejected.

| Check                             | Required PASS evidence                                                                                                                                                                                                                                            |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `hero-conceptual-label`           | `screenshot`; bind the 1440×1000 homepage viewport capture and visible `Conceptual illustration` label.                                                                                                                                                           |
| `first-viewport-comprehension`    | Candidate-bound structured `independent-review`; include the capture-manifest hash and a five-second assessment of problem, product, and trust.                                                                                                                   |
| `truthful-worked-case-cta`        | `browser-smoke`; record both `View a worked case` and `Synthetic, generalized demonstration`.                                                                                                                                                                     |
| `responsive-hero-crop`            | Two structured `screenshot` items with exact 1440×1000 desktop and 390×844 mobile capture identities; confirm the evidence ring remains visible.                                                                                                                  |
| `coordinate-safety`               | `command`; record the targeted `tests/data/cases.test.ts` command, passing result, and no-public-coordinates conclusion.                                                                                                                                          |
| `authorization-mission-integrity` | `command`; record the targeted presentation-layout E2E command and passing authorization/mission assertions.                                                                                                                                                      |
| `recorded-live-clarity`           | `browser-smoke`; record that Recorded Demo and Live are unambiguous.                                                                                                                                                                                              |
| `format-lint-type`                | `command`; record passing `npm run format:check`, `npm run lint`, and `npm run typecheck` commands.                                                                                                                                                               |
| `unit-integration`                | `command`; record the passing `npm test` command and result.                                                                                                                                                                                                      |
| `browser-e2e`                     | `command`; record the passing `npm run test:e2e` command and result.                                                                                                                                                                                              |
| `rendered-routes`                 | `command`; record the passing `npm run test:rendered` command and result.                                                                                                                                                                                         |
| `production-build`                | `command`; record the passing `npm run build` command and result.                                                                                                                                                                                                 |
| `accessibility-reflow`            | Both the passing accessibility/reflow `command` and the exact 195×422 CSS px at DPR 2 screenshot proving no horizontal overflow.                                                                                                                                  |
| `claims-provenance`               | `command`; record the targeted public-copy test, passing result, prohibited-claim scan, and provenance result.                                                                                                                                                    |
| `metadata-discovery`              | `command`; record the targeted metadata test and passing metadata, JSON-LD, sitemap, robots, `llms.txt`, and AI-summary results.                                                                                                                                  |
| `secret-scan`                     | `command`; identify the secret scan scope as tracked files and record zero findings.                                                                                                                                                                              |
| `candidate-signed-out-smoke`      | Candidate-bound `browser-smoke`; prove exact `/api/health` SHA, one HTTPS loopback origin, empty storage, required routes, Recorded and no-key Live behavior, forged/pre-approval mission rejection, unauthorized approval rejection, and zero browser errors.    |
| `independent-visual-review`       | Structured same-SHA review JSON; identify reviewer and capture manifest, populate all ten `categoryScores` at 8/10 or better, provide their matching total of at least 92/100, record zero P0s, pass five-second comprehension, and prove no baseline regression. |
| `video-replacement`               | Decision-specific evidence described below.                                                                                                                                                                                                                       |

For V1 retention, the gate requires all three items: a `media-attestation` whose structured `artifactPath` is exactly `submission/GhostWell-AI-Demo.mp4` and whose structured `sha256` is exactly `533729397e23d2d5ac2f0160ebf91137cca9cf30c6d635e49a64f2e2f866b3d6`; a candidate-bound `command` showing `test ! -e submission/GhostWell-AI-Demo-v2.mp4` exited 0; and a `decision-record` proving `V1_RETAINED_NATURAL_VOICE_UNAVAILABLE` because eligible natural human narration is unavailable. Free-text detail is not used for media identity, and path prefixes, suffixes, whitespace variants, or lookalikes fail. V2 replacement instead requires the complete material-superiority record plus parsed candidate-bound `narration-provenance` and two `video-review` JSON artifacts, exact media identity, and technical-safety proof.

The tracked template records V1 as the intended decision, but it does not attest that the V2 MP4 is absent from a future candidate. That absence must be freshly proven against **C**.
