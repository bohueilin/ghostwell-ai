# GhostWell AI Submission Checklist

This is a release checklist, not a forecast. An item is checked only when the corresponding artifact or evidence exists. Final exact-SHA verification remains required even where an earlier checkpoint passed.

## Competition compliance

- [x] Category selected: Work & Productivity.
- [x] Supplied prior package separated from implementation in Git history.
- [x] Majority-core-work `/feedback` Session ID captured: `019f8331-64fa-79d2-8de1-cfbfda2d3cc3`.
- [x] Public judge-accessible repository and MIT license created.
- [x] Detailed README covers setup, sample data, Codex collaboration, and the `gpt-5.6-sol` runtime.
- [x] Codex-built implementation and typed GPT-5.6 execution path are present.
- [ ] Successful credential-backed `gpt-5.6-sol` smoke evidence recorded, or submission copy explicitly says it was not run.
- [ ] Exact release SHA deployed and testable without owner-only access.
- [ ] Publicly visible YouTube demo is under 3:00 and has narration/audio.
- [ ] Video explicitly explains both the product and how Codex / GPT-5.6 were used.
- [ ] Devpost submitted and read back before the 16:30 PDT internal target.

## Product proof

- [x] Six provenance-complete cases load from canonical data.
- [x] Twelve original 1600×1040 PNG evidence scenes are model-compatible and visibly synthetic; SVG sources are retained.
- [x] Recorded provider is deterministic, credential-free, and incapable of calling OpenAI.
- [x] Live provider is server-only, feature-flagged, image+text, strict-output, timeout-bounded, one-repair, and fail-closed.
- [x] Map and aerial prompt envelopes are independent and reject sibling conclusions / desired dispositions.
- [x] Registry distance and candidate-record relationships are deterministic TypeScript.
- [x] Skeptic challenges only validated specialist and registry output.
- [x] Canonical gate returns only `REJECTED`, `DESK_REVIEW`, or `FIELD_VERIFICATION_RECOMMENDED`.
- [x] Mission API recomputes the server gate and rejects forged gate, approval, identity, or authority fields.
- [x] Recorded Demo uses a server-authored `recorded_demo` authority, clearly distinct from real authentication.
- [x] Live approval returns `403` until authenticated server-side reviewer identity is integrated.
- [x] Direct dossier URLs cannot claim authorization or reveal a mission without matching server run and mission references.
- [ ] Final desktop and mobile Recorded Demo completes from start through authorized dossier on the exact release SHA.
- [ ] Homepage passes the final five-second test at 1440×900 and 390×844.
- [ ] Final no-key, timeout/error, non-recommended gate, locked dossier, and unsafe-input states are captured and inspected.

## Quality proof — exact release SHA

- [ ] `npm ci`
- [ ] `npm run format:check`
- [ ] `npm run lint`
- [ ] `npm run typecheck`
- [ ] `npm test` — current working checkpoint evidence: 32 files / 184 tests passed at 2026-07-21 00:36 PDT.
- [ ] `npm run test:e2e` — desktop and iPhone 13 projects.
- [ ] `npm run test:rendered` — all required routes.
- [ ] `npm run build`
- [ ] `node scripts/qa/release-gate.mjs`
- [ ] No secrets, credentials, private information, exact coordinates, or unsafe claims in files/history/screenshots/video.
- [ ] Accessibility, reduced motion, keyboard, and 200% zoom checks complete.
- [ ] Dependency audit reviewed; no unresolved high/critical production vulnerability.

## Visual release gate

- [x] Independent rendered Visual QA Round 1 recorded — 80/100, rejected.
- [x] Round 1 P0 corrections integrated and retested in Round 2.
- [x] Independent rendered Visual QA Round 2 recorded — 82/100, rejected.
- [ ] Round 2 P0s and specified P1s retested in Round 3.
- [ ] Round 3 records at least 88/100, every category at least 8/10, and no P0 defect.
- [ ] Final screenshot manifest contains exact commit, timestamp, route/state, viewport, SHA-256, and accepted defects.

## Submission artifacts

- [x] `README.md`
- [x] `LICENSE`
- [x] `.env.example`
- [x] `docs/ARCHITECTURE.md`
- [x] `docs/OPENAI_RUNTIME.md`
- [x] `docs/SAFETY.md`
- [x] `docs/EVALUATION.md`
- [x] `docs/DATA_PROVENANCE.md`
- [x] `docs/DESIGN_RATIONALE.md`
- [x] `docs/VISUAL_QA.md` — Round 3 pending.
- [x] `submission/DEVPOST.md` — draft; final video/public access/readback pending.
- [x] `submission/VIDEO_SCRIPT.md`
- [x] `submission/YOUTUBE_DESCRIPTION.md` — draft; public video URL pending.
- [x] `submission/JUDGE_TEST_INSTRUCTIONS.md` — draft; public deployment verification pending.
- [x] `submission/SCREENSHOT_MANIFEST.md` — final release rows pending.
- [x] `submission/FINAL_RELEASE_RECORD.md` — draft; sign-off fields pending.
- [ ] `submission/VIDEO_THUMBNAIL.png` — source exists at `public/visuals/video-thumbnail-v3.png`; final copy pending.
- [ ] `public/og-image.png` — source exists at `public/visuals/open-graph-v3.png`; final path pending.
- [ ] Final narrated video file archived locally.

## External surfaces

- Repository: https://github.com/bohueilin/ghostwell-ai
- Deployment checkpoint: https://ghostwell-ai.bohueilin.chatgpt.site — **private v1; final current-build public promotion pending**
- YouTube: pending
- Devpost: draft/submission pending
- `/feedback` Session ID: `019f8331-64fa-79d2-8de1-cfbfda2d3cc3`

## Final handoff sequence

1. Freeze the candidate SHA and run every exact-SHA quality/visual gate above.
2. Deploy privately, verify all critical paths, promote public access, and repeat signed-out smoke tests.
3. Record and upload the narrated demo; verify public playback, links, and chapters.
4. Complete Devpost from the audited draft, submit, and read back every required field before 16:30 PDT.
