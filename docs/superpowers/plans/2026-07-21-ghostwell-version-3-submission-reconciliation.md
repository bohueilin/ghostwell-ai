# GhostWell Version 3 Submission Reconciliation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reconcile every judge-facing submission artifact to the exact deployed Version 3 candidate, replace the contradictory dependency statement with verified current audit facts, preserve the concise product story, and document the evidence-based decision to retain the verified V1 video.

**Architecture:** Treat the deployed candidate and immutable rollback as two distinct release constants. Update only canonical current-state documentation and contract tests; retain prior signed evidence as immutable historical records. Keep the public application at the already deployed candidate unless a verified public-surface defect requires a new candidate. Encode the release, dependency, Devpost, and video decisions in a narrow Vitest contract so future edits cannot silently reintroduce contradictions.

**Tech Stack:** Markdown, TypeScript, Vitest, Git, GitHub CLI.

## Global Constraints

- Deployed candidate: `ddd47d0294b89f0d179ff5ab320540a443bed7de`.
- Immutable rollback: `66d6540476bf8f4105db77b29c91bf2df3a8105c`.
- Work only on `improve/judge-first-retrofit` in `.worktrees/judge-first-retrofit`.
- Do not rerun the original master build or modify the immutable baseline.
- Do not rewrite signed or captured Version 2 evidence; label it historical where a canonical index links to it.
- Do not claim zero high production findings. The current audit truth must report both full-tree and `--omit=dev` results, and must distinguish audit scope from proven runtime reachability.
- Do not apply `npm audit fix --force` or any breaking dependency remediation in this pass.
- Keep the Devpost narrative centered on the infrastructure problem, multimodal GPT-5.6 specialists, Skeptic Agent, deterministic policy, human authorization, trace, and Codex-assisted delivery.
- Keep platform cookie allowlists, network-idle behavior, occupied test ports, archive storage, child-process output, and exact command allowlists out of the Devpost story.
- Retain V1 unless a natural human-narrated V2 exists and wins a blinded comprehension comparison. No synthetic replacement MP4 is authorized.
- Do not change the deployed candidate or redeploy for documentation-only corrections.
- Observe a failing focused contract before editing canonical artifacts, then make it pass.

---

### Task 1: Add a failing canonical submission-integrity contract

**Files:**

- Create: `tests/submission/canonical-submission-artifacts.test.ts`

- [ ] Assert the exact deployed-candidate and immutable-rollback lines in `README.md`, `STATUS.md`, `SUBMISSION_CHECKLIST.md`, `submission/DEVPOST.md`, `submission/FINAL_RELEASE_RECORD.md`, `submission/JUDGE_TEST_INSTRUCTIONS.md`, and `submission/SCREENSHOT_MANIFEST.md`.
- [ ] Assert canonical current-state artifacts do not describe Version 2 or `66d6540` as current/deployed, except when explicitly labeled rollback, immutable release, baseline, or historical evidence.
- [ ] Assert current dependency language includes 18 full-tree advisories and 10 `--omit=dev` advisories, explicitly avoids a zero-high claim, and records why no force-fix was applied.
- [ ] Assert `submission/DEVPOST.md` contains the judge-facing product thesis and excludes the six release-engineering detail classes named in the global constraints.
- [ ] Assert the V2 production package is present, no V2 MP4 is claimed as produced, and the recommendation retains V1 absent a materially better natural human take.
- [ ] Run the focused test and capture the expected failures before editing documentation.

---

### Task 2: Reconcile canonical Version 3 and dependency truth

**Files:**

- Modify: `README.md`
- Modify: `STATUS.md`
- Modify: `SUBMISSION_CHECKLIST.md`
- Modify: `DECISIONS.md`
- Modify: `CODEX_BUILD_LOG.md`
- Modify: `submission/FINAL_RELEASE_RECORD.md`
- Modify: `submission/JUDGE_TEST_INSTRUCTIONS.md`
- Modify: `submission/SCREENSHOT_MANIFEST.md`
- Modify: `submission/ACCOUNT_BOUND_UPLOAD_HANDOFF.md`
- Modify: `submission/YOUTUBE_DESCRIPTION.md`
- Modify: `submission/YOUTUBE_DESCRIPTION_V2.md`
- Modify: `GHOSTWELL_AI_STATUS_IMPROVEMENT_DIAGNOSIS_AND_FORWARD_PLAN.md`
- Verify, and modify only if stale: `app/build-with-codex/page.tsx`

- [ ] Add the exact deployed-candidate and immutable-rollback lines to every canonical judge-facing artifact.
- [ ] Replace stale current Version 2 language with Version 3 facts while retaining correctly labeled rollback/history references.
- [ ] Record live audit facts: full tree `1 low / 9 moderate / 8 high / 0 critical`; `npm audit --omit=dev` `0 low / 7 moderate / 3 high / 0 critical`.
- [ ] State that static review alone does not prove or disprove exploitability of every production path; do not convert dependency scope into an unsupported reachability claim.
- [ ] State that no force-fix was applied because proposed remediation includes breaking and unreviewed changes.
- [ ] Point repository references to the exact candidate commit or current improvement branch without implying it is already merged to the default branch.
- [ ] Mark legacy release-gate artifacts as Version 2 history and direct judges to `docs/release-evidence/judge-first-ddd47d/` for the current 19/19 proof.
- [ ] Verify `/build-with-codex` has no stale release claim; avoid changing application code if it already satisfies the contract.

---

### Task 3: Tighten the Devpost story and lock the video decision

**Files:**

- Modify: `submission/DEVPOST.md`
- Modify as needed: `submission/YOUTUBE_DESCRIPTION_V2.md`
- Verify: `submission/VIDEO_SCRIPT_V2.md`
- Verify: `submission/VOICEOVER_TELEPROMPTER_V2.md`
- Verify: `submission/GhostWell-AI-Demo-v2.srt`
- Verify: `submission/SHOTLIST_V2.md`
- Verify: `submission/VIDEO_THUMBNAIL_V2.png`

- [ ] Keep the Devpost story concise and judge-first: problem, specialist evidence synthesis, Skeptic challenge, deterministic policy, human authorization, trace, and Codex acceleration.
- [ ] Remove or relocate implementation-level release mechanics from the Devpost narrative.
- [ ] Confirm the full V2 script, teleprompter, captions, shot list, description, and thumbnail remain present.
- [ ] Record the decision: retain verified V1 now; replace only with a natural human V2 that is materially clearer in a blinded comparison; do not delay submission otherwise.
- [ ] Run the focused submission-integrity contract until green.

---

### Task 4: Verify, independently review, commit, push, and update the draft PR

- [ ] Re-run `npm audit --json` and `npm audit --omit=dev --json`; compare the summaries with the documentation.
- [ ] Run format check, lint, typecheck, unit tests, rendered tests, build, and any focused claim/coordinate/metadata/signed-out gates required by the existing release harness.
- [ ] Review the diff for accidental edits to immutable evidence or application behavior.
- [ ] Obtain an independent review of the complete correction diff and resolve all P0/important findings.
- [ ] Commit the reconciled artifacts with an intentional message and push `improve/judge-first-retrofit`.
- [ ] Update draft PR #1 with the Version 3, dependency, Devpost, and video decisions.
- [ ] Report the final branch/head SHA, exact deployed candidate, rollback SHA, verification evidence, and retain-or-deploy decision.
