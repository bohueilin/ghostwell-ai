# GhostWell AI Submission Checklist

This is a release checklist, not a forecast. An item is checked only when the corresponding artifact or evidence exists. Final exact-SHA verification remains required even where an earlier checkpoint passed.

## Competition compliance

- [x] Category selected: Work & Productivity.
- [x] Supplied prior package separated from implementation in Git history.
- [x] Majority-core-work `/feedback` Session ID captured: `019f8331-64fa-79d2-8de1-cfbfda2d3cc3`.
- [x] Public judge-accessible repository and MIT license created.
- [x] Detailed README covers setup, sample data, Codex collaboration, and the `gpt-5.6-sol` runtime.
- [x] Codex-built implementation and typed GPT-5.6 execution path are present.
- [x] Submission copy explicitly discloses that credential-backed `gpt-5.6-sol` smoke was not run.
- [ ] Exact release SHA deployed and testable without owner-only access.
- [ ] Publicly visible YouTube demo is under 3:00 and has narration/audio; the verified local upload package is complete.
- [x] The verified 2:25.8 local video explains both the product and how Codex / GPT-5.6 were used.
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
- [x] Final desktop and mobile Recorded Demo completes from start through authorized dossier on rendered product SHA `6572cf3`.
- [x] Homepage passes the final five-second test at desktop and 390×844 mobile targets.
- [x] No-key and locked-dossier states were captured; timeout, non-recommended gate, and unsafe-input behaviors passed automated inspection.

## Quality proof — exact release SHA

- [ ] `npm ci`
- [ ] `npm run format:check`
- [ ] `npm run lint`
- [ ] `npm run typecheck`
- [ ] `npm test` — product checkpoint evidence: 32 files / 188 tests passed at `6572cf3`; rerun final SHA.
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
- [x] Round 2 P0s and specified P1s retested in Round 3.
- [x] Round 3 records 92/100, every category at least 8/10, and no P0 defect.
- [x] Final screenshot manifest contains exact rendered commit, timestamp, route/state, viewport, SHA-256, and accepted defects.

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
- [x] `docs/VISUAL_QA.md` — three independent rounds recorded; Round 3 passed.
- [x] `submission/DEVPOST.md` — draft; final video/public access/readback pending.
- [x] `submission/VIDEO_SCRIPT.md`
- [x] `submission/YOUTUBE_DESCRIPTION.md` — draft; public video URL pending.
- [x] `submission/JUDGE_TEST_INSTRUCTIONS.md` — draft; public deployment verification pending.
- [x] `submission/SCREENSHOT_MANIFEST.md` — Round 3 release proof indexed and hashed.
- [x] `submission/FINAL_RELEASE_RECORD.md` — draft; sign-off fields pending.
- [x] `submission/VIDEO_THUMBNAIL.png` — 1280×720; SHA-256 `3623963dab8a8e180c59bbc1ec9e6121b92f34acf709af5ac2cb53e5c1e94338`.
- [x] `public/og-image.png` — 1200×630; SHA-256 `7babdfcef4436422b0831639f9199b8d4082e6542fa1c39f1916a480513d536a`.
- [x] Final narrated video archived as `submission/GhostWell-AI-Demo.mp4` with captions in `submission/GhostWell-AI-Demo.srt`.

## External surfaces

- Repository: https://github.com/bohueilin/ghostwell-ai
- Deployment checkpoint: https://ghostwell-ai.bohueilin.chatgpt.site — **private v1; final current-build public promotion pending**
- YouTube: pending
- Devpost: draft/submission pending
- `/feedback` Session ID: `019f8331-64fa-79d2-8de1-cfbfda2d3cc3`

## Final handoff sequence

1. Freeze the candidate SHA and run every exact-SHA quality/visual gate above.
2. Deploy privately, verify all critical paths, promote public access, and repeat signed-out smoke tests.
3. Upload the verified narrated demo package; verify public playback, links, captions, and thumbnail.
4. Complete Devpost from the audited draft, submit, and read back every required field before 16:30 PDT.
