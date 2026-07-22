# GhostWell AI Submission Checklist

This checklist reflects the deployed Version 3 candidate. A checked item is backed by exact-candidate evidence; historical Version 2 evidence is labeled only as rollback context.

**Deployed candidate:** `ddd47d0294b89f0d179ff5ab320540a443bed7de`

**Immutable rollback:** `66d6540476bf8f4105db77b29c91bf2df3a8105c`

## Competition compliance

- [x] Category selected: Work & Productivity.
- [x] Supplied prior package separated from implementation in Git history.
- [x] Majority-core-work `/feedback` Session ID captured: `019f8331-64fa-79d2-8de1-cfbfda2d3cc3`.
- [x] Public judge-accessible repository and MIT license created.
- [x] Exact Version 3 candidate deployed and verified signed out.
- [x] Detailed README covers setup, sample data, Codex collaboration, and the `gpt-5.6-sol` runtime.
- [x] Submission copy discloses that credential-backed `gpt-5.6-sol` smoke was not run.
- [x] Verified V1 local video is 2:25.8, narrated, under 3:00, and explains the product and Codex / GPT-5.6 use.
- [ ] Publicly publish and signed-out verify the retained V1 on YouTube.
- [ ] Submit Devpost from the project-owner session and read it back.

## Product proof

- [x] Homepage first viewport states the forgotten-record problem, product definition, trust contract, truthful CTAs, synthetic disclosure, and conceptual-art label.
- [x] Responsive AVIF/WebP hero variants preserve the focal evidence ring on desktop and mobile.
- [x] Eight-stage 90-second tour exposes descriptive names, progress, Play/Pause, Back, Next, Restart, and reduced-motion stepping.
- [x] Direct worked case shows recorded evidence, Skeptic challenge, policy disposition, limitations, trace preview, and governed-investigation CTA without authorization or mission leakage.
- [x] Six provenance-complete cases load from canonical data; every public case is labeled `Synthetic, generalized demonstration`.
- [x] Recorded provider is deterministic, credential-free, and incapable of calling OpenAI.
- [x] Live provider is server-only, feature-flagged, image+text, schema-validated, timeout-bounded, one-repair, and fail-closed.
- [x] Registry distance, evidence disposition, redaction, approval, and mission authorization remain deterministic TypeScript.
- [x] Skeptic challenges only validated specialist and registry output.
- [x] Canonical gate returns only `REJECTED`, `DESK_REVIEW`, or `FIELD_VERIFICATION_RECOMMENDED`.
- [x] Mission generation requires a server-recomputed recommendation and matching server-recorded approval.
- [x] Live approval returns `403` until authenticated server-side reviewer identity is integrated.
- [x] Public routes expose no exact coordinates, authorization records, mission details, or operational directions.

## Exact-candidate quality proof

- [x] Closed judge-first release gate: **19/19 passed**.
- [x] Evidence verification: **21 unique hashed artifacts; 14 allowlisted commands rerun**.
- [x] `npm run format:check`, `npm run lint`, and `npm run typecheck` passed.
- [x] `npm test` passed **38 files / 277 tests**.
- [x] `npm run test:e2e` passed **68 tests** across desktop and mobile.
- [x] `npm run test:rendered` passed **16 tests**.
- [x] `npm run build` passed.
- [x] Signed-out browser checks passed the homepage, tour, worked case, health, authorization, and mission boundaries.
- [x] Claim, coordinate, metadata/discovery, accessibility/reflow, and secret-scan gates passed.
- [x] Round 5 inspected 29 exact-candidate captures and scored **92/100**, with no P0, two non-blocking P1 findings, and no regression from the verified rollback baseline.
- [x] Durable proof is recorded in [`docs/release-evidence/judge-first-ddd47d/`](docs/release-evidence/judge-first-ddd47d/).

## Dependency review

- [x] Lockfile confirmed byte-identical to the immutable rollback.
- [x] Full dependency tree reviewed: **18 advisories — 1 low / 9 moderate / 8 high / 0 critical**.
- [x] `npm audit --omit=dev` reviewed: **10 advisories — 0 low / 7 moderate / 3 high / 0 critical**.
- [x] High findings traced to optional or transitive packages; source and worker-bundle inspection did not find the affected implementations.

Static review alone does not prove or disprove exploitability of every production path.

No `npm audit fix --force` was applied because the proposed remediation includes breaking and unreviewed changes.

## Submission artifacts

- [x] `README.md`, `STATUS.md`, and this checklist identify Version 3 as current.
- [x] `submission/DEVPOST.md`, `submission/JUDGE_TEST_INSTRUCTIONS.md`, and `submission/FINAL_RELEASE_RECORD.md` are the canonical judge packet.
- [x] `submission/SCREENSHOT_MANIFEST.md` indexes the 29-capture Round 5 candidate proof.
- [x] V2 script, teleprompter, 22-cue captions, shot list, description, and thumbnail are complete.
- [x] Verified V1 remains unchanged at SHA-256 `533729397e23d2d5ac2f0160ebf91137cca9cf30c6d635e49a64f2e2f866b3d6`.
- [x] V2 MP4 remains absent; no synthetic replacement is authorized.

## External surfaces

- Product: <https://ghostwell-ai.bohueilin.chatgpt.site>
- Exact candidate source: <https://github.com/bohueilin/ghostwell-ai/commit/ddd47d0294b89f0d179ff5ab320540a443bed7de>
- Submission branch: <https://github.com/bohueilin/ghostwell-ai/tree/improve/judge-first-retrofit>
- Historical rollback: <https://github.com/bohueilin/ghostwell-ai/tree/build-week-2026-release>
- YouTube: pending authenticated publication
- Devpost: pending authenticated submission/readback

The default branch may lag this submission branch; use the exact commit or branch links above for Version 3 review.

## Final handoff sequence

1. Upload `submission/GhostWell-AI-Demo.mp4`, `submission/GhostWell-AI-Demo.srt`, and `submission/VIDEO_THUMBNAIL.png`; publish and verify playback signed out.
2. Replace `[YOUTUBE_URL]` in the submission packet with the verified public URL.
3. Preview and submit Devpost from the authenticated project-owner session.
4. Reopen the entry and verify repository, deployment, video, category, description, and Session ID.
5. Record the Devpost URL and submission time in `submission/FINAL_RELEASE_RECORD.md`.
