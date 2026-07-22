# GhostWell AI — Status, Improvement Diagnosis, and Forward Plan

**As of:** July 21, 2026 (America/Los_Angeles)<br>
**Audience:** Product, engineering, design, safety, launch reviewers, and external AI critique<br>
**Release posture:** Judge-first, evidence-bound, rollback-ready

**Deployed candidate:** `ddd47d0294b89f0d179ff5ab320540a443bed7de`

**Immutable rollback:** `66d6540476bf8f4105db77b29c91bf2df3a8105c`

## 1. Executive summary

GhostWell's judge-first retrofit is complete and deployed as Sites version 3. The canonical judge-facing repository is [`main`](https://github.com/bohueilin/ghostwell-ai/tree/main), while the exact deployed application candidate remains `ddd47d0294b89f0d179ff5ab320540a443bed7de`. The immutable release `66d6540476bf8f4105db77b29c91bf2df3a8105c` remains available as version 2 for immediate rollback.

The release decision is **DEPLOY CANDIDATE / RETAIN IMMUTABLE ROLLBACK**.

The candidate passed the closed release gate with **19/19 checks**, **21 independently hashed artifacts**, and **14 allowlisted commands rerun by the gate**. The fresh independent visual review scored **92/100**, with **0 P0 findings**, equal to the verified baseline score of 92. The homepage now communicates the problem, product, and trust model within the first viewport; the tour is a deliberate eight-stage, 90-second narrative; and the direct worked case exposes a safe evidence chain without granting or implying a mission.

The public deployment is live at [ghostwell-ai.bohueilin.chatgpt.site](https://ghostwell-ai.bohueilin.chatgpt.site). A post-deploy browser check confirmed the exact candidate SHA, five public routes, and five negative-path/API safety outcomes with zero console, page, or request errors. The Sites edge adds three secure, HttpOnly platform cookies; that hosting behavior is disclosed separately and did not weaken the strict zero-storage candidate gate.

This remains a **synthetic, generalized product demonstration**, not an operational investigation system and not customer proof.

## 2. Decision record and exact state

| Item                             | Exact state                                        |
| -------------------------------- | -------------------------------------------------- |
| Canonical repository branch      | `main`                                             |
| Deployable candidate SHA         | `ddd47d0294b89f0d179ff5ab320540a443bed7de`         |
| Proposed planning base           | `9ac0d764d21c296903471f556376151fe04bceec`         |
| Immutable release / rollback SHA | `66d6540476bf8f4105db77b29c91bf2df3a8105c`         |
| Public Sites version             | Version 3                                          |
| Immutable rollback version       | Version 2                                          |
| Public URL                       | `https://ghostwell-ai.bohueilin.chatgpt.site`      |
| Release gate                     | PASS, 19/19                                        |
| Visual review                    | 92/100, 0 P0, no baseline regression               |
| Video decision                   | `V1_RETAINED_NATURAL_VOICE_UNAVAILABLE`            |
| Deployment decision              | `DEPLOY_EXACT_CANDIDATE_RETAIN_VERSION_2_ROLLBACK` |

This report and the durable evidence bundle were added after deployment as documentation-only attestation. They are not part of the deployable candidate and must not be substituted for the candidate SHA.

## 3. Base comparison and immutability proof

Before implementation, `9ac0d764d21c296903471f556376151fe04bceec` was compared directly with immutable release `66d6540476bf8f4105db77b29c91bf2df3a8105c`.

The delta contained 12 planning/submission artifacts only:

- `CODEX_BUILD_LOG.md`
- `README.md`
- `STATUS.md`
- `SUBMISSION_CHECKLIST.md`
- `submission/ACCOUNT_BOUND_UPLOAD_HANDOFF.md`
- `submission/DEVPOST.md`
- `submission/FINAL_RELEASE_RECORD.md`
- `submission/JUDGE_TEST_INSTRUCTIONS.md`
- `submission/SCREENSHOT_MANIFEST.md`
- `submission/release-gate-evidence.json`
- `submission/release-gate-report.json`
- `submission/release-gate-report.md`

There were **no application changes** in that delta, so the improvement branch was correctly based on `9ac0d764…`. The candidate is a linear descendant of the immutable release; there are no merge commits in the retrofit chain. The original master build was not rerun, and the immutable baseline was not modified.

The package lock is unchanged from the immutable release.

### 3.1 Dependency-audit reconciliation

The current full dependency tree reports **18 advisories: 1 low / 9 moderate / 8 high / 0 critical**. `npm audit --omit=dev` reports **10 advisories: 0 low / 7 moderate / 3 high / 0 critical**. The earlier two-moderate count came from the narrower `--omit=dev --omit=optional` scope; it is not the complete production-scope result.

The high findings are inherited through optional or transitive packages. Source and worker-bundle inspection did not find the affected implementations. Static review alone does not prove or disprove exploitability of every production path.

No `npm audit fix --force` was applied because the proposed remediation includes breaking and unreviewed changes.

## 4. What was done

### 4.1 P0 — Homepage comprehension and emotional engagement

The homepage is now centered on one immediate judge question: what is GhostWell, why does it matter, and why should the viewer trust its boundaries?

The following public copy is locked exactly:

| Surface       | Locked copy                                                                                                                                 |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Eyebrow       | `AI EVIDENCE SYSTEM FOR ORPHAN-WELL REVIEW`                                                                                                 |
| Headline      | `Find what the map forgot.`                                                                                                                 |
| Definition    | `GhostWell reconciles historical maps, aerial imagery, and public records to help infrastructure teams prioritize safe field verification.` |
| Trust line    | `Model proposes. Specialists verify. Policy decides. Humans authorize. Trace proves.`                                                       |
| Primary CTA   | `Start the 90-second tour`                                                                                                                  |
| Secondary CTA | `View a worked case`                                                                                                                        |
| Disclosure    | `Synthetic, generalized demonstration. No operational location disclosed.`                                                                  |

The supplied cinematic image is the dominant hero asset. It is not used as a dashboard background. Responsive AVIF and WebP derivatives preserve the focal evidence ring on wide and mobile crops, with a restrained readability scrim. The asset is visibly labeled `Conceptual illustration — not site evidence.`

### 4.2 P0 — Deliberate 90-second tour

`/present` was rebuilt as eight descriptive chapters with visible progress and deterministic controls.

|   Time | Stage                | Narrative role                                |
| -----: | -------------------- | --------------------------------------------- |
|   0–8s | The forgotten record | Problem and product promise                   |
|  8–18s | Historical evidence  | Historical-map evidence                       |
| 18–28s | Aerial evidence      | Current aerial evidence                       |
| 28–38s | Registry check       | Deterministic public-record lookup            |
| 38–50s | Skeptic challenge    | Adversarial challenge and uncertainty         |
| 50–64s | Policy gate          | Deterministic disposition and limits          |
| 64–76s | Human authorization  | Separate Recorded Demo authorization boundary |
| 76–90s | Trace and outcome    | Trace, outcome, and platform thesis           |

The tour includes Play/Pause, Back, Next, Restart, descriptive stage names, and visible progress. Secondary keyboard guidance is hidden during autoplay. Reduced-motion users get deliberate stepping rather than forced animation. Transport edges do not wrap or silently rewind.

### 4.3 P0 — Safe direct worked case

The direct public case can now be understood without a mission and without an authorization token. It exposes:

- the recorded historical, aerial, and registry evidence chain;
- the Skeptic challenge and unresolved limitations;
- the deterministic policy disposition;
- a safe trace preview;
- an explicit `Recommendation is not authorization` boundary;
- a visibly locked mission section; and
- a governed-investigation CTA.

All public case surfaces carry the exact label `Synthetic, generalized demonstration`. Coordinates, authorization objects, mission briefs, and operational location details remain server-gated.

### 4.4 P0 — Release and safety hardening

The release proof is executable rather than prose-only:

- candidate SHA is injected into the runtime and checked through `/api/health`;
- command evidence is candidate-bound, hashed, closed per check, and independently rerun;
- the gate rejects surplus evidence, unsupported environment variables, dirty repositories, candidate drift, and stale artifacts;
- signed-out smoke verifies same-origin HTTPS navigation and real API behavior;
- public safety probes cover recorded investigation, forged mission, preapproval mission, unauthorized approval, and Live-without-key behavior;
- screenshot evidence is bound to an exact-candidate capture manifest, decoded, dimension-checked, and rejected if visually blank;
- visual review is bound to the same capture manifest and immutable baseline;
- raw secret scanning covers the repository root, index, worktree/untracked source, and reachable Git history; and
- the V1/V2 video gate is a closed decision contract rather than a subjective overwrite.

### 4.5 P1 — Canonical discovery layer

The candidate adds or hardens:

- six visible homepage FAQ answers;
- route-specific canonical metadata;
- one inert, safe JSON-LD graph;
- `sitemap.xml`;
- `robots.txt`;
- `llms.txt`;
- `ai-summary.json`; and
- query-independent worked-case metadata that does not expose query tokens.

### 4.6 Video package

The V2 production package is complete:

- `submission/VIDEO_SCRIPT_V2.md`
- `submission/VOICEOVER_TELEPROMPTER_V2.md`
- `submission/GhostWell-AI-Demo-v2.srt`
- `submission/SHOTLIST_V2.md`
- `submission/YOUTUBE_DESCRIPTION_V2.md`
- `submission/VIDEO_THUMBNAIL_V2.png`

No replacement MP4 was generated because eligible natural human narration was unavailable. The verified V1 remains unchanged at SHA-256 `533729397e23d2d5ac2f0160ebf91137cca9cf30c6d635e49a64f2e2f866b3d6`.

## 5. Before and after

These are the immutable round-3 baseline and the exact candidate captures used for the final visual review.

### Homepage — desktop

| Before: immutable baseline                                                                     | After: exact candidate                                                                  |
| ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| ![Immutable baseline homepage desktop](docs/visual-reviews/round-3/home-desktop-1440x1000.png) | ![Judge-first homepage desktop](docs/visual-reviews/round-5/home-desktop-1440x1000.png) |

### Homepage — mobile

| Before: immutable baseline                                                                 | After: exact candidate                                                              |
| ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| ![Immutable baseline homepage mobile](docs/visual-reviews/round-3/home-mobile-390x844.png) | ![Judge-first homepage mobile](docs/visual-reviews/round-5/home-mobile-390x844.png) |

### Tour opening — native 1280×720

| Before: immutable baseline                                                                         | After: exact candidate                                                                                |
| -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| ![Immutable baseline tour opening](docs/visual-reviews/round-3/present-stage1-native-1280x720.png) | ![Judge-first tour opening](docs/visual-reviews/round-5/present-01-the-forgotten-record-1280x720.png) |

### Mission boundary

| Before: immutable baseline                                                                             | After: exact candidate                                                                                       |
| ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| ![Immutable baseline locked dossier](docs/visual-reviews/round-3/dossier-locked-desktop-1440x1000.png) | ![Judge-first locked mission boundary](docs/visual-reviews/round-5/case-locked-mission-boundary-desktop.png) |

The complete 29-capture exact-candidate set is in [`docs/visual-reviews/round-5`](docs/visual-reviews/round-5).

## 6. Five-second first-viewport assessment

**Result: PASS.**

| Question                     | What a judge can understand in five seconds                                                                     |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------- |
| What is the problem?         | Historical orphan-well records can disappear from modern maps and databases.                                    |
| What is the product?         | GhostWell reconciles historical maps, aerial imagery, and public records to prioritize safe field verification. |
| Why should I trust it?       | The model proposes; specialists verify; policy decides; humans authorize; and the trace proves the boundary.    |
| Is the hero evidence?        | No. It is visibly labeled conceptual illustration.                                                              |
| Is this an operational case? | No. The disclosure says it is a synthetic, generalized demonstration with no operational location disclosed.    |

The independent reviewer scored immediate comprehension 10/10. The largest improvement versus the baseline is that the product definition, governed operating model, truthful CTA, synthetic disclosure, and conceptual-art label are all available without scrolling.

## 7. Full QA evidence

The durable evidence bundle is at [`docs/release-evidence/judge-first-ddd47d`](docs/release-evidence/judge-first-ddd47d). The canonical closed-gate outputs are the [Markdown report](docs/release-evidence/judge-first-ddd47d/release-report.md) and [JSON report](docs/release-evidence/judge-first-ddd47d/release-report.json).

The deployed tar archive is intentionally not duplicated in Git. Sites retains the saved archive for version 3, while `evidence-manifest.json` preserves its SHA-256, size, and provenance. All non-archive evidence artifacts are copied byte-for-byte into the durable bundle.

| Gate                             | Evidence and result                                                                      |                       Status |
| -------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------: |
| Base provenance                  | `66d654… → 9ac0d7…` contains only 12 planning/submission artifacts                       |                         PASS |
| Candidate identity               | Runtime `/api/health` returns exact `ddd47d…` in recorded mode                           |                         PASS |
| Format                           | `npm run format:check`                                                                   |                         PASS |
| Lint                             | `npm run lint`                                                                           |                         PASS |
| Types                            | `npm run typecheck`                                                                      |                         PASS |
| Unit/integration                 | 38 files, 277 tests                                                                      |                         PASS |
| Full browser E2E                 | 68 tests across desktop/mobile and negative paths                                        |                         PASS |
| Targeted presentation/safety E2E | 42 tests                                                                                 |                         PASS |
| Rendered routes                  | 16 server-rendered route/discovery assertions                                            |                         PASS |
| Production build                 | Vinext five-stage build; expected page/API routes emitted                                |                         PASS |
| Accessibility/reflow             | Exact 195 CSS px / DPR2 captures and no horizontal overflow tests                        |                         PASS |
| Coordinate safety                | 12 case-data tests; no public coordinates                                                |                         PASS |
| Claims/provenance                | 22 public-copy guardrail tests                                                           |                         PASS |
| Metadata/discovery               | 8 metadata, JSON-LD, sitemap, robots, `llms.txt`, and AI-summary tests                   |                         PASS |
| Secret scan                      | 664 reachable blobs plus root/index/worktree/untracked source; 0 findings                |                         PASS |
| Exact visual capture             | 29 SHA-bound captures with dimensions, DPR, and entropy checks                           |                         PASS |
| Independent visual review        | 92/100; 0 P0; every category ≥8; no baseline regression                                  |                         PASS |
| Signed-out candidate smoke       | 5 HTTPS routes + 5 API safety probes; empty initial/final storage; 0 browser errors      |                         PASS |
| Video decision                   | Exact V1 hash retained; V2 MP4 absent; no unsupported superiority claim                  |                         PASS |
| Closed release gate              | 19/19 checks; 21 unique hashed artifacts; 14 allowlisted commands independently executed |                         PASS |
| Saved version provenance         | Sites version 3 bound to exact candidate SHA                                             |                         PASS |
| Post-deploy production smoke     | Exact SHA; 5 routes; 5 API outcomes; 0 console/page/request errors                       | PASS with hosting disclosure |

### Release-gate variance note

One closed-gate attempt observed a non-reproducing failure during its independent full-E2E rerun. The immediately repeated isolated command passed 68/68, and the complete closed gate then reran cleanly and passed 19/19. A separate earlier targeted-E2E evidence attempt correctly refused to reuse an occupied test port; the production proof server was moved to a different port and the evidence was regenerated. No failed artifact was used in the final gate.

This variance is not hidden because reproducibility is part of release safety. The recommended follow-up is to retain retry telemetry and improve gate failure logging so Playwright stdout is preserved when a child command fails.

### Production hosting disclosure

The unmodified strict signed-out smoke passed against the exact local production candidate with zero browser storage. On the public Sites edge, Cloudflare/Sites injects three secure, HttpOnly infrastructure cookies: `__Host-appgarden-visitor`, `__cf_bm`, and `cf_clearance`. That edge behavior also prevents Playwright's generic `networkidle` signal from being a reliable completion condition.

The post-deploy check therefore used a separately labeled, platform-aware harness that:

- retained all five route assertions;
- retained all five real API safety probes;
- required the exact candidate SHA and recorded mode;
- required same-origin HTTPS;
- allowed only the three named secure, HttpOnly platform cookies;
- rejected any origin/local-storage state or additional cookie;
- observed zero console, page, and request errors; and
- did not replace or weaken the closed pre-deployment gate.

See the [post-deploy smoke artifact](docs/release-evidence/judge-first-ddd47d/production-smoke-platform-aware.json) and [deployment record](docs/release-evidence/judge-first-ddd47d/deployment-record.json).

## 8. Independent visual review

**Overall: 92/100 — PASS; 0 P0; no baseline regression.**

| Category                    | Score |
| --------------------------- | ----: |
| Immediate comprehension     | 10/10 |
| Originality / art direction |  9/10 |
| Typography / hierarchy      |  9/10 |
| Composition / whitespace    |  9/10 |
| Evidence semantics          | 10/10 |
| Interaction / motion        |  9/10 |
| Product completeness        |  9/10 |
| Responsive accessibility    |  8/10 |
| Video readiness             |  9/10 |
| Restraint / credibility     | 10/10 |

Two non-blocking P1 findings remain:

1. At 195 CSS px, tour stages 2–3 retain desktop-oriented artwork overlays; safety/source bands can overlap or clip even though the narrative and controls remain readable.
2. The worked-case evidence composite's lower safety ticker clips at the split/frame edges, adding visual noise.

These should be fixed in a new candidate, not by mutating the released SHA.

## 9. Video V1 versus V2 recommendation

**Recommendation: retain V1.**

The V2 script, teleprompter, captions, shot list, description, and thumbnail are materially better aligned with the eight-stage narrative. However, no eligible natural human narration was available, so no V2 MP4 was created. Replacing the verified V1 with equal-or-worse synthetic narration would reduce credibility and violate the release contract.

A V2 MP4 should become eligible only when all of the following are true:

- narration is convincingly natural and human-recorded with consent/provenance;
- two independent reviewers prefer V2;
- V2 is no worse than V1 on naturalness, comprehension, pacing, and emotional credibility;
- the aggregate improvement is material, not marginal;
- recall of problem, product, and trust model is preserved; and
- technical, safety, caption, and claim checks pass.

## 10. Deployment decision

**Decision: keep version 3 live and retain version 2 as the immutable rollback.**

Why:

- the exact candidate passed every required local release gate;
- visual quality is at least as strong as the verified baseline;
- the public deployment identifies the exact candidate SHA;
- public routes and negative-path APIs pass after deployment;
- the candidate improves comprehension and emotional engagement without weakening authorization or mission boundaries; and
- rollback remains immediate and source-bound.

Rollback triggers:

- `/api/health` no longer returns the exact candidate SHA;
- any public route or safety API probe changes outcome;
- a public coordinate, authorization, or mission artifact becomes reachable;
- an unexpected cookie/local-storage origin appears beyond the documented Sites edge behavior;
- a P0 accessibility or visual defect is found; or
- production monitoring shows a meaningful reliability or abuse regression.

## 11. Risks and mitigations

| Risk                                          | Current assessment                                                                     | Mitigation                                                                                                                    |
| --------------------------------------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| 195px visual clipping in two tour stages      | P1, non-blocking                                                                       | Fix in a narrow follow-up branch; repeat exact reflow captures and independent review.                                        |
| Worked-case composite ticker clipping         | P1, non-blocking                                                                       | Simplify or reposition the ticker; verify desktop/mobile/reflow.                                                              |
| One transient full-E2E variance               | Release-infrastructure risk                                                            | Preserve child stdout/stderr on failure and track retry rate; do not normalize flaky passes.                                  |
| Sites edge cookies and `networkidle` behavior | Hosting-specific, disclosed                                                            | Maintain strict zero-storage local gate plus a separate explicit platform-cookie allowlist for production smoke.              |
| No natural human V2 narration                 | Media quality constraint                                                               | Retain verified V1; record and independently compare a human-narrated V2 before replacement.                                  |
| 18 full-tree / 10 `--omit=dev` npm advisories | Full tree: 1 low, 9 moderate, 8 high; `--omit=dev`: 7 moderate, 3 high; lock unchanged | Complete package-by-package runtime-reachability review in a dedicated dependency update; do not use an unreviewed force-fix. |
| Synthetic demo mistaken for operational proof | Narrative / trust risk                                                                 | Keep exact public disclosure and conceptual-art label on every relevant surface.                                              |
| Demo readiness mistaken for customer proof    | Product maturity risk                                                                  | Run customer discovery and collect real workflow evidence separately from launch plumbing.                                    |

## 12. Metrics recommended for the next cycle

### North Star

**Five-second qualified comprehension rate:** percentage of target reviewers who can correctly state the problem, product, and trust boundary after viewing only the first viewport for five seconds.

Initial launch threshold: ≥80% across at least 10 target-domain reviewers, with no systematic confusion between recommendation and authorization.

### Guardrails

| Metric                            | Definition                                                                                  | Stop condition             |
| --------------------------------- | ------------------------------------------------------------------------------------------- | -------------------------- |
| Authorization leakage             | Public sessions exposing approval/mission artifacts before valid server-gated authorization | Any occurrence             |
| Coordinate leakage                | Operational coordinates or location-identifying values on public routes/metadata            | Any occurrence             |
| Claim violation rate              | Public copy violating the synthetic/provenance/permission contract                          | Any release-blocking claim |
| Signed-out safety-probe pass rate | Five public negative-path/API outcomes returning the expected status/outcome                | <100%                      |
| Unexpected browser storage        | Cookie/origin state beyond the explicit hosting allowlist                                   | Any occurrence             |
| Trace completeness                | Required evidence, Skeptic, policy, limitation, authorization, and trace stages present     | <100% on sampled cases     |

### Leading indicators

- 90-second tour start and completion rate;
- worked-case CTA click-through;
- stage-level drop-off, especially Skeptic and policy;
- comprehension recall after the tour;
- governed-investigation CTA conversion; and
- time to identify the `Recommendation is not authorization` boundary.

## 13. Forward recommendations

### Immediate: next 24–48 hours

1. Keep version 3 live while monitoring exact-SHA health, route success, negative-path API outcomes, and unexpected storage.
2. Preserve version 2 as the immutable rollback; do not repoint or rebuild it.
3. Review the two P1 visual findings and define a narrow, new candidate rather than hot-editing the released SHA.

### Next release candidate

1. Repair the 195px stage 2–3 overlay/source-band composition.
2. Remove the worked-case safety-ticker edge clipping.
3. Make full-E2E failure logs preserve both stdout and stderr, and record retry/variance metrics.
4. Add a first-class production smoke mode that distinguishes application auth state from explicitly allowlisted hosting-edge cookies while retaining the strict local gate.
5. Triage inherited dependency advisories by reachable production path, then update with regression and rollback evidence.

### Media follow-up

1. Record the existing V2 teleprompter with an eligible natural human narrator.
2. Produce a candidate MP4 without overwriting V1.
3. Run two independent V1/V2 comparisons against the material-superiority contract.
4. Replace V1 only if V2 wins and every technical/safety check passes.

### Product proof follow-up

1. Test first-viewport comprehension with real infrastructure reviewers.
2. Run discovery sessions around evidence reconciliation, Skeptic value, and authorization boundaries.
3. Keep customer proof distinct from release-plumbing proof; do not turn synthetic demonstration quality into an unsupported traction claim.

## 14. Open questions

- When will an eligible human narrator be available for a true V2 comparison?
- Should the two visual P1s be grouped with the production-smoke logging improvement in one small follow-up candidate or separated?
- What dynamic production-path evidence should supplement the completed source and worker-bundle inspection for inherited advisories?
- What target reviewer cohort will be used for the five-second comprehension metric?
- Does the Sites platform offer a stable documented visitor-cookie contract that can replace the current explicit allowlist?

## 15. Recommendation, top risks, and next three actions

**Recommendation:** Keep exact candidate `ddd47d0294b89f0d179ff5ab320540a443bed7de` live as version 3, retain immutable version 2 for rollback, and make all future changes through a new candidate.

**Top risks + mitigations:**

- Reflow/composite P1 polish → fix in a narrow follow-up and repeat visual review.
- E2E variance → preserve complete child-process output and measure retries.
- Hosting-edge browser state → strict local gate plus explicit platform-aware production smoke.
- Inherited dependency advisories → reachability-led remediation, not force-upgrade.
- V2 narration quality → retain V1 until human V2 is independently superior.

**Next 3 actions:**

1. Monitor version 3 for exact-SHA health and safety-probe stability over the next 24–48 hours.
2. Open a narrow follow-up candidate for the two visual P1s and release-harness logging, with no changes to version 2 or `ddd47d…`.
3. Record and independently evaluate a natural human-narrated V2 before making any MP4 replacement decision.
