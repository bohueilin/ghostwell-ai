# GhostWell Judge-First Release Report — Pending Template

**Report status:** `PENDING_EXTERNAL_EXACT_CANDIDATE_ATTESTATION`  
**Exact candidate:** not frozen in this tracked template  
**Immutable fallback:** `66d6540476bf8f4105db77b29c91bf2df3a8105c`  
**Current decision:** retain the immutable baseline until the exact candidate passes every check.

This file is not a release attestation. A tracked report cannot truthfully attest the Git commit that contains it. The release supervisor must:

1. Freeze candidate commit **C**.
2. Run all 19 checks against **C** within the 24-hour freshness window.
3. Populate `judge-first-release-evidence.json` with **C**, canonical timestamps, and artifact- or command-specific evidence.
4. Run:

   ```bash
   node scripts/qa/judge-first-release-gate.mjs \
     --input /absolute/path/exact-candidate-evidence.json \
     --json-out /absolute/path/exact-candidate-report.json \
     --markdown-out /absolute/path/exact-candidate-report.md
   ```

5. Treat any nonzero exit as a retain-baseline decision.
6. If an attestation commit **A** is created, identify **C** as the tested/deployable candidate and **A** only as the later evidence container.

## PASS evidence contract

Evidence classes and detail markers are gate-specific. A generic `npm test` result can certify `unit-integration` only; it cannot certify browser smoke, screenshots, visual review, metadata, safety, accessibility, build, or video decisions. Every item must also carry the exact candidate SHA and a fresh canonical timestamp. Any `PENDING:` or `REPLACE_WITH` placeholder in a PASS evidence item is rejected.

| Check                             | Required PASS evidence                                                                                                                                                                                                             |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `hero-conceptual-label`           | `screenshot`; identify a PNG/WebP/AVIF artifact and the visible `Conceptual illustration` label.                                                                                                                                   |
| `first-viewport-comprehension`    | `independent-review`; identify the review artifact and a five-second assessment of problem, product, and trust.                                                                                                                    |
| `truthful-worked-case-cta`        | `browser-smoke`; record both `View a worked case` and `Synthetic, generalized demonstration`.                                                                                                                                      |
| `responsive-hero-crop`            | `screenshot`; identify desktop and mobile artifacts and confirm the evidence ring remains visible.                                                                                                                                 |
| `coordinate-safety`               | `command`; record the targeted `tests/data/cases.test.ts` command, passing result, and no-public-coordinates conclusion.                                                                                                           |
| `authorization-mission-integrity` | `command`; record the targeted presentation-layout E2E command and passing authorization/mission assertions.                                                                                                                       |
| `recorded-live-clarity`           | `browser-smoke`; record that Recorded Demo and Live are unambiguous.                                                                                                                                                               |
| `format-lint-type`                | `command`; record passing `npm run format:check`, `npm run lint`, and `npm run typecheck` commands.                                                                                                                                |
| `unit-integration`                | `command`; record the passing `npm test` command and result.                                                                                                                                                                       |
| `browser-e2e`                     | `command`; record the passing `npm run test:e2e` command and result.                                                                                                                                                               |
| `rendered-routes`                 | `command`; record the passing `npm run test:rendered` command and result.                                                                                                                                                          |
| `production-build`                | `command`; record the passing `npm run build` command and result.                                                                                                                                                                  |
| `accessibility-reflow`            | Both a passing accessibility/reflow `command` and a `screenshot` or `independent-review` proving 195 CSS px reflow with no horizontal overflow.                                                                                    |
| `claims-provenance`               | `command`; record the targeted public-copy test, passing result, prohibited-claim scan, and provenance result.                                                                                                                     |
| `metadata-discovery`              | `command`; record the targeted metadata test and passing metadata, JSON-LD, sitemap, robots, `llms.txt`, and AI-summary results.                                                                                                   |
| `secret-scan`                     | `command`; identify the secret scan scope as tracked files and record zero findings.                                                                                                                                               |
| `candidate-signed-out-smoke`      | `browser-smoke`; identify the HTTPS candidate URL and passing signed-out homepage, `/present`, worked-case, `/health`, authorization, and mission-boundary checks.                                                                 |
| `independent-visual-review`       | `independent-review`; identify the same-SHA review artifact and reviewer, populate all ten `categoryScores` at 8/10 or better, provide their matching total of at least 92/100, record zero P0s, and prove no baseline regression. |
| `video-replacement`               | Decision-specific evidence described below.                                                                                                                                                                                        |

For V1 retention, the gate requires all three items: a `media-attestation` whose structured `artifactPath` is exactly `submission/GhostWell-AI-Demo.mp4` and whose structured `sha256` is exactly `533729397e23d2d5ac2f0160ebf91137cca9cf30c6d635e49a64f2e2f866b3d6`; a candidate-bound `command` showing `test ! -e submission/GhostWell-AI-Demo-v2.mp4` exited 0; and a `decision-record` proving `V1_RETAINED_NATURAL_VOICE_UNAVAILABLE` because eligible natural human narration is unavailable. Free-text detail is not used for media identity, and path prefixes, suffixes, whitespace variants, or lookalikes fail. V2 replacement instead requires the complete material-superiority, narration-provenance, structured media identity, reviewer, and technical-safety record.

The tracked template records V1 as the intended decision, but it does not attest that the V2 MP4 is absent from a future candidate. That absence must be freshly proven against **C**.
