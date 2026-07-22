# GhostWell AI Judge-First Retrofit Design

**Status:** Owner-approved for autonomous execution with binding corrections  
**Date:** 2026-07-21  
**Branch:** `improve/judge-first-retrofit`  
**Base:** `9ac0d764d21c296903471f556376151fe04bceec`  
**Immutable fallback:** `66d6540476bf8f4105db77b29c91bf2df3a8105c` (`build-week-2026-release`)

## 1. Outcome

Improve immediate comprehension, trust, emotional engagement, and judge speed without weakening the verified GhostWell safety architecture or modifying the immutable baseline.

The candidate must make the product understandable in the first viewport, provide a deliberate 90-second proof path, expose a truthful worked demonstration case without granting a mission, add a safe answer-engine discovery layer, and prepare a stronger V2 video package. Feature count is not a success criterion.

The public deployment remains on the immutable release unless the exact candidate passes every required gate and an independent visual review finds it at least as strong as the verified 92/100 baseline.

## 2. Base-selection proof

The proposed base `9ac0d76` was compared directly with immutable release `66d6540` before the improvement branch was created.

- The range contains one documentation commit: `9ac0d76 docs: attest public release and external blockers`.
- Changed paths are limited to release documentation, submission handoff files, and generated release-gate reports.
- There is no delta under `app/`, `components/`, `src/`, `data/`, `public/`, `tests/`, dependency manifests, runtime configuration, or worker code.

Therefore, branching from `9ac0d76` preserves approved attestation evidence without importing application changes. The immutable release remains unchanged.

## 3. Binding global constraints

1. Do not rerun `03_SOL_AUTONOMOUS_MASTER_PROMPT.md` or restart the original build.
2. Do not modify, retag, or overwrite `66d6540` or `build-week-2026-release`.
3. Work only on `improve/judge-first-retrofit` inside the protected worktree.
4. Preserve the complete credential-free Recorded Demo path.
5. Preserve the exact strongest disposition `FIELD_VERIFICATION_RECOMMENDED`.
6. No model may control registry distance, policy disposition, human authorization, mission permission, or public redaction.
7. All public cases remain explicitly labeled `Synthetic, generalized demonstration` or the locked disclosure specified below.
8. Never expose exact coordinates, public directions, or actionable site locations.
9. Never imply that RGB imagery confirms a well, methane, contamination, ownership, legality, site safety, or field permission.
10. Never present Recorded Demo output as a credential-backed Live GPT-5.6 result.
11. Keep all mission and authorization details server-gated.
12. Do not add brittle dependencies for visual, discovery, or media work.
13. Use tests first for every product behavior change and observe the expected failure before implementation.
14. P0 completes before P1; optional interaction is prohibited until all P0 gates pass.
15. Do not replace the verified video with equal or worse synthetic narration.
16. Do not replace the public deployment unless the exact candidate passes every release gate in this specification.
17. Proceed autonomously. Ask only for legal, credential, destructive, or unrecoverable blockers.
18. In the locked trust line, `Specialists verify` means verifying bounded evidence observations and source integrity, not verifying a physical well or site condition.
19. In the locked trust line, `Policy decides` means deciding the bounded machine disposition only; it never means permission, authorization, or field action.

## 4. Priority and scope

### P0 — release-critical experience

- Homepage narrative hierarchy
- Cinematic hero and responsive derivatives
- Deliberate 90-second presentation
- Direct worked-case comprehension
- Regression, safety, accessibility, responsive, and visual QA

### P1 — discovery and answer-engine readiness

- Canonical discovery content
- Visible FAQ
- Route-specific metadata and canonical URLs
- JSON-LD
- Sitemap
- Robots policy
- `llms.txt`
- Machine-readable AI summary

### Conditional media

- V2 script
- V2 teleprompter
- V2 captions
- V2 shot list
- V2 YouTube description
- V2 thumbnail
- Replacement MP4 only with convincingly natural human narration

### Explicitly out of scope

- New application features unrelated to judge comprehension
- New data sources or real candidate locations
- Authentication or production identity integration
- Durable persistence
- Policy threshold changes
- New dispositions
- Public deployment replacement before all gates pass
- Synthetic voice experiments intended for release

## 5. Homepage content contract

The first viewport uses the following text verbatim:

- **Eyebrow:** `AI EVIDENCE SYSTEM FOR ORPHAN-WELL REVIEW`
- **Headline:** `Find what the map forgot.`
- **Definition:** `GhostWell reconciles historical maps, aerial imagery, and public records to help infrastructure teams prioritize safe field verification.`
- **Trust line:** `Model proposes. Specialists verify. Policy decides. Humans authorize. Trace proves.`
- **Primary CTA:** `Start the 90-second tour`
- **Secondary CTA:** `View a worked case`
- **Disclosure:** `Synthetic, generalized demonstration. No operational location disclosed.`

The primary CTA routes to `/present`. The secondary CTA routes to `/case/gw-strong-candidate`. Both remain visible and usable at desktop and mobile widths.

The locked trust line is an executive compression of the fuller invariant already preserved on the Method route. Supporting copy and accessibility text must make its authority boundaries explicit: specialists inspect and validate evidence against typed contracts; the Skeptic challenges; policy decides only the machine disposition; a human separately authorizes any action.

The first viewport must answer, without scroll:

1. **What:** an AI evidence system for orphan-well review.
2. **Why:** fragmented historical, aerial, and registry evidence makes prioritization difficult.
3. **How:** reconcile evidence, verify independently, apply policy, authorize separately, preserve the trace.
4. **Trust:** models do not own policy or permission.
5. **Next action:** take the tour or inspect the worked case.

## 6. Hero visual design

The owner-supplied `Ghostwell_web.png` is the dominant hero image. It is not a dashboard background and does not sit beneath dense controls or multiple floating panels.

### Canonical source and provenance

- Owner-supplied source path: `/Users/bohueilin/Documents/GitHub/Ghostwell/Ghostwell_web.png`
- Source dimensions: 1672×941 RGB PNG
- Source SHA-256: `f12485bba26a98ebf34c92970aac4bbe285838dd7d52c23f1d62f18e4e42f738`
- Ownership/provenance: user-supplied conceptual composite for this GhostWell retrofit; no documentary or field-evidence provenance is asserted
- Checked-in source copy: `visuals/ghostwell-cinematic-hero-v1.png`
- Wide outputs: `public/visuals/ghostwell-cinematic-hero-wide-v1.avif` and `.webp`, 1600×900
- Mobile outputs: `public/visuals/ghostwell-cinematic-hero-mobile-v1.avif` and `.webp`, 1200×900
- PNG fallback: `public/visuals/ghostwell-cinematic-hero-fallback-v1.png`, source dimensions preserved

### Asset processing

- Preserve the source unchanged outside the immutable release.
- Copy it into the improvement worktree as a versioned source asset.
- Produce responsive AVIF and WebP derivatives from the source with a checked-in deterministic script using the already installed Sharp toolchain; no new runtime dependency is introduced.
- Wide derivative: resize the full composition to 1600×900.
- Mobile derivative: extract `{ left: 330, top: 0, width: 1255, height: 941 }`, then resize to 1200×900.
- Encode AVIF at quality 58 / effort 6 and WebP at quality 82.
- Size budgets: wide AVIF ≤ 500 KB, wide WebP ≤ 800 KB, mobile AVIF ≤ 450 KB, mobile WebP ≤ 700 KB.
- Preserve the central evidence ring and the historical-map-to-aerial transition.
- Use `<picture>`/responsive source selection or the established framework image component with explicit format sources.
- Retain a PNG fallback only where required.
- Do not upscale.

### Composition

- The image carries the visual emphasis of the first viewport.
- Copy sits in a bounded adjacent or overlaid field with a restrained dark readability scrim.
- The scrim improves text contrast without flattening the map/aerial seam.
- No dashboard widgets, confidence badges, policy ledgers, or faux live markers are layered over the image.
- The focal evidence ring remains visible across desktop, tablet, and mobile crops.
- Mobile crop rules use an explicit focal position rather than the browser default.
- At 390×844, the H1 is at least 44 px, definition at least 16 px, metadata at least 11 px, both CTAs at least 44 px tall, and no required element overlaps or clips.
- At 390×844, the first viewport visibly contains the eyebrow, headline, definition, trust line, both CTAs, disclosure, conceptual-art label, and the focal evidence ring.

### Truthful labeling

The image receives descriptive alternative text that identifies it as a conceptual map-to-aerial illustration. A visible label states `Conceptual illustration — not site evidence.` The required synthetic/generalized disclosure remains separate and visible.

## 7. Homepage information architecture

1. **Cinematic hero:** locked copy, trust line, two CTAs, conceptual-art label, disclosure.
2. **Four-step operating model:** concise progression from evidence to trace.
3. **Why GhostWell:** fragmented records and scarce field-review capacity.
4. **Guided proof:** direct invitation into the 90-second presentation.
5. **Worked case:** safe summary of one recorded synthetic case.
6. **Trust and safety:** capability, verification, policy, authorization, trace, and limitations.
7. **Built with Codex + GPT-5.6:** concise explanation of substantive runtime and build contributions.
8. **FAQ:** visible answers that match structured data.
9. **Closing judge actions:** repeat the tour and worked-case choices.

Existing long-form material should be compressed rather than duplicated. `/method`, `/impact`, `/investigate`, and `/build-with-codex` remain the depth surfaces.

## 8. Four-step operating model

1. **Reconcile evidence** — align historical maps, aerial imagery, and public records.
2. **Inspect and challenge** — bounded specialists inspect independently; typed validation verifies evidence integrity, and the Skeptic must produce the strongest alternative.
3. **Apply policy** — deterministic rules expose inputs, thresholds, rationales, and disposition.
4. **Authorize and prove** — a human records a separate scoped event; the trace preserves the sequence.

The model does not become a decision-maker through condensed homepage language.

## 9. Deliberate 90-second presentation

`/present` becomes one intentional narrative with eight time-bounded chapters and a total duration of exactly 90 seconds.

| Time  | Stage name           | Narrative purpose                                                            |
| ----- | -------------------- | ---------------------------------------------------------------------------- |
| 0–8   | The forgotten record | Problem and product promise                                                  |
| 8–18  | Historical evidence  | Map specialist observes a bounded historical clue and limitation             |
| 18–28 | Aerial evidence      | Aerial specialist independently observes a modern surface cue and limitation |
| 28–38 | Registry check       | Deterministic code computes the public-record relationship                   |
| 38–50 | Skeptic challenge    | Strongest alternative, missing evidence, and disconfirming test              |
| 50–64 | Policy gate          | Six transparent rules produce the bounded machine disposition                |
| 64–76 | Human authorization  | Separate Recorded Demo authorization event; no production identity claim     |
| 76–90 | Trace and outcome    | Evidence dossier, trace, outcome, and reusable platform thesis               |

### Controls

- Descriptive stage names are visible.
- Progress communicates current stage, elapsed narrative position, and total 90-second duration.
- Controls: Play/Pause, Back, Next, Restart.
- Existing keyboard shortcuts remain usable.
- Secondary keyboard guidance hides during autoplay and returns when paused or complete.
- Direct stage selection is allowed and pauses autoplay.
- Restart returns to 0 seconds and the first chapter.

### Timing model

- Timing derives from an explicit stage-duration table, not one uniform timer.
- The final stage completes at 90 seconds and exposes closing actions.
- Advancing manually uses stage boundaries and never produces impossible negative or over-90 progress.
- A monotonic elapsed-time value is the source of truth. `performance.now()` measures active playback; wall-clock time does not advance a hidden or paused presentation.
- Pausing stores the elapsed position inside the current chapter. Resume uses the remaining chapter duration rather than restarting it.
- `visibilitychange` pauses playback when the page becomes hidden. Returning to the page never skips chapters.
- Manual Back, Next, Restart, and direct stage selection snap to explicit chapter boundaries and pause autoplay.
- Pure timeline helpers receive elapsed milliseconds and return chapter, chapter progress, and total progress; fake-clock tests cover 0 ms, every boundary, pause/resume, delayed timers, and exactly 90,000 ms.

### Reduced motion

- `prefers-reduced-motion` disables autoplay by default.
- All stages remain available through Back, Next, and direct stage controls.
- No information depends on animation or timed disappearance.

### Recorded Demo boundary

- The presentation retains a visible Recorded Demo badge and generalized-location context.
- `/present` shows the separate human-authorization boundary but does not show a completed approval event, approval identity, or mission. The visual remains explicitly unapproved.
- The final presentation trace stops at policy and marks authorization as required/pending. It must not mark authorization, mission, or a mission-linked dossier event complete.
- A completed Recorded Demo approval remains visible only in the full governed investigation after the server creates and binds the event to the same case, run, gate result, authority source, and event ID.
- The presentation must not imply authenticated production identity, public permission, site confirmation, or Live approval.

### Keyboard and focus behavior

- Global shortcuts ignore events originating from buttons, links, inputs, text areas, selects, or editable content.
- Space toggles autoplay only when focus is outside an interactive element; activating the Play/Pause button toggles once.
- Left Arrow moves Back, Right Arrow or `N` moves Next, `R` restarts, and `D` toggles optional detail.
- Manual navigation moves focus only when the user activates a control; autoplay does not steal focus.

## 10. Direct worked case

The direct route `/case/gw-strong-candidate` must be understandable without a mission.

### Always-visible recorded content

- `Synthetic, generalized demonstration` label
- Generalized county/state location
- Recorded fixture outcome
- Historical evidence summary and limitation
- Aerial evidence summary and limitation
- Deterministic registry relationship and coverage limitation
- Skeptic’s strongest alternative
- Missing evidence and disconfirming test
- Recorded policy disposition and a compact rule summary
- Explicit `recommendation is not authorization` statement
- Safe trace preview containing source, specialist, registry, Skeptic, and policy events
- CTA to run the governed investigation

### Server-gated content

- Human authorization details
- Authorized mission status
- Mission objective, prerequisites, stop conditions, and unresolved items
- Approval identity or authority source
- Full mission-linked trace

Direct navigation, absent identifiers, forged identifiers, mismatched run/case/mission references, and stale references must never grant or imply the server-gated content.

`CaseDossier` must not accept a URL-derived or client-derived authorization boolean. The route resolves the mission through `readAuthorizedMission` and passes either `null` or a typed, public-safe authorized-mission view derived from that validated server result. The case component renders gated content only when that object exists and matches the selected case.

The public trace preview contains no completed `authorize`, `mission`, or mission-linked event and contains no approval identity or authority source.

## 11. Canonical discovery content

A single typed content module supplies stable public definitions, FAQ entries, limitations, the trust invariant, and canonical public routes.

It feeds:

- Visible homepage definition and FAQ
- Route metadata
- JSON-LD
- `llms.txt`
- AI summary JSON
- Sitemap generation

This prevents discoverability copy from drifting away from visible product claims.

### Metadata

- Use the known public HTTPS origin as the production fallback.
- Document `NEXT_PUBLIC_SITE_URL` in `.env.example`.
- Prevent duplicate brand suffixes in the homepage title.
- Give every editorial/product route a canonical URL, route-specific description, Open Graph URL/title/description/image, and Twitter metadata.
- Generate public-safe case metadata without run or mission query values.
- Do not emit localhost URLs in production-rendered discovery output.

### JSON-LD

- Use `WebSite`, `SoftwareApplication`, and `FAQPage` only when the visible content supports them.
- FAQ schema answers must match the visible answers.
- Serialize safely so user-controlled or case content cannot terminate the script element.
- Do not add unsupported ratings, offers, awards, customers, or field results.
- An adversarial fixture containing `</script>`, `<`, `>`, `&`, U+2028, and U+2029 must remain inert inside one structured-data script and must not create another executable element.

### Discovery endpoints

- `/robots.txt`: allow public pages; disallow `/api/`.
- `/sitemap.xml`: include public editorial/product routes and the six generalized case routes; exclude query strings and APIs.
- `/llms.txt`: concise definition, workflow, trust invariant, limitations, mode distinction, and preferred links.
- `/ai-summary.json`: versioned product definition, workflow stages, authority boundaries, limitations, modes, and generalized public routes.

All machine-readable output passes the existing prohibited-claim and coordinate guardrails.

## 12. FAQ content themes

The visible FAQ answers:

1. What is GhostWell AI?
2. What evidence does it reconcile?
3. Does GhostWell confirm a well or detect methane?
4. Can the AI authorize field work?
5. What is the difference between Recorded Demo and Live GPT-5.6?
6. Are the displayed cases and locations real operational sites?

Answers remain concise, factual, and consistent with `docs/SAFETY.md` and `docs/DATA_PROVENANCE.md`.

## 13. Video V2 contract

Required deliverables:

- `submission/GhostWell-AI-Demo-v2.srt`
- `submission/VIDEO_SCRIPT_V2.md`
- `submission/VOICEOVER_TELEPROMPTER_V2.md`
- `submission/SHOTLIST_V2.md`
- `submission/YOUTUBE_DESCRIPTION_V2.md`
- `submission/VIDEO_THUMBNAIL_V2.png`

Conditional deliverable:

- `submission/GhostWell-AI-Demo-v2.mp4`

### Content and quality

- Target 90–100 seconds and approximately 185–205 spoken words.
- Name and define GhostWell within five seconds.
- Show product evidence UI within twelve seconds.
- Cover historical, aerial, registry, Skeptic, gate, authorization, trace, Codex/GPT-5.6, and closing thesis.
- Use 18–26 readable caption cues, no more than two lines per cue.
- Use the cinematic hero direction for the V2 thumbnail with a maximum of three text elements.
- Keep the safety boundary in the video and description without turning narration into a release disclaimer.

### Replacement rule

Generate and recommend the V2 MP4 only if a convincingly natural human narration is available. Local synthetic narration may be used for timing experiments but must not ship. If natural narration is unavailable, retain the verified V1 MP4 and deliver the complete V2 production package for later recording.

If a human narration becomes available, V2 replacement additionally requires:

- release-owner and independent-reviewer A/B preference for V2 on naturalness, comprehension, pacing, and emotional credibility;
- 90–100 second runtime, H.264 High/yuv420p, AAC 48 kHz, `+faststart`;
- integrated loudness between −17 and −15 LUFS and true peak no higher than −1.5 dBTP;
- subtitle cue drift no greater than 250 ms in manual spot checks at the opening, registry, authorization, and close;
- full decode, black-frame, silence, secret, coordinate, claim, and signed-out playback checks.

Failure of any video criterion retains V1.

## 14. Test strategy

Every behavior change follows red-green-refactor.

### P0 contract tests

- Exact locked homepage copy
- Primary and secondary CTA text and destinations
- Conceptual-art label and disclosure
- Both CTAs visible at mobile and desktop sizes
- Hero uses responsive AVIF/WebP derivatives and explicit focal crop rules
- First viewport includes what, why/how, trust, and actions
- No existing prohibited claims
- Eight named presentation chapters with exact time ranges totaling 90 seconds
- Play/Pause, Back, Next, Restart, descriptive progress, and autoplay keyboard-guidance behavior
- Reduced-motion stepping
- Recorded Demo authorization wording
- Direct worked-case evidence, Skeptic, policy, limitations, trace preview, and investigation CTA
- Mission and authorization details remain gated under every negative path

### P1 contract tests

- Canonical content module powers visible and machine-readable content
- Homepage title has no duplicate suffix
- HTTPS canonical and route-specific social metadata
- Public-safe case metadata without query identifiers
- Valid JSON-LD matching visible FAQ
- `robots.txt`, `sitemap.xml`, `llms.txt`, and `ai-summary.json` return correct content types
- No localhost, API-route, exact-coordinate, or prohibited-claim leakage

### Regression tests

- Existing 188 unit/integration tests
- Existing 22 browser tests plus new judge-path coverage
- Existing eight rendered-route checks plus discovery routes
- Recorded Demo complete flow
- Live no-key behavior
- Forged mission and direct-case negative paths
- Policy precedence and exact disposition set
- Coordinate redaction and public-copy guardrails
- Presentation timeline fake-clock tests, including retained intra-stage elapsed time
- Keyboard-focus tests proving Space does not double-toggle focused controls
- Negative public-trace tests proving authorization, approval identity, authority source, mission, and mission-linked events are absent without a validated mission
- Server-resolved authorized-mission object tests; no URL/client boolean can reveal gated content

## 15. Visual and accessibility gates

Capture matched before/after evidence at:

- Homepage: 1440×1000 and 390×844
- Presentation: 1280×720 at opening, registry, policy, authorization, and final trace stages
- Worked case: 1440×1000 and 390×844
- 200% zoom/reflow checks for homepage, presentation, and worked case

The independent review uses the unchanged categories and weights in `09_VISUAL_CRITIQUE_SCORECARD.md` so the candidate remains directly comparable to the verified Round 3 baseline. Retrofit-specific checks—first-viewport comprehension, conceptual-art labeling, focal crop, truthful CTA wording, presentation controls, and direct-case trust—are additional pass/fail gates, not replacement scoring categories.

Release threshold:

- Overall score at least 92/100
- Every category at least 8/10
- No P0 defect
- No regression against the verified Round 3 baseline
- Matched baseline and candidate viewports/states scored with the same rubric

## 16. Explicit release gates

The exact candidate must pass:

1. Hero conceptual-art labeling
2. Five-second first-viewport comprehension
3. Truthful `View a worked case` wording
4. Responsive image crop with evidence ring preserved
5. No public coordinates or actionable locations
6. No authorization or mission regression
7. No Recorded Demo / Live ambiguity
8. No video replacement unless V2 is materially better
9. Format
10. Lint
11. TypeScript
12. Full unit/integration suite
13. Browser E2E
14. Rendered-route checks
15. Production build
16. Accessibility and responsive review
17. Safety and authorization tests
18. Prohibited-claim scan
19. Coordinate scan
20. Metadata and discovery checks
21. Secret scan
22. Signed-out candidate smoke
23. Independent visual review at or above baseline

The release system uses a versioned `ghostwell-judge-first-release-gate-v2` evidence schema and executable harness. Each gate records status, evidence tied to the candidate SHA, command or artifact, and timestamp. PASS evidence is gate-specific: generic unit-test output cannot substitute for browser smoke, screenshots, independent review, accessibility/reflow review, metadata, safety, or video-decision proof. The evidence set is closed per gate; any surplus artifact, review, Node, npm, or system command fails before semantic verification or execution. Signed-out smoke requires `browser-smoke` evidence against an HTTPS loopback candidate URL, an exact candidate SHA returned by `/api/health`, same-origin final URLs, empty storage before and after, and real signed-out API probes for Recorded Demo, forged mission, pre-approval mission, unauthorized approval, and no-key Live behavior. Accessibility/reflow requires both a passing command and screenshot evidence with exact route, capture identity, CSS viewport, device-pixel ratio, and decoded pixel dimensions. Independent visual review requires a candidate-bound structured JSON artifact, reviewer identity, at least 92/100 overall, every category at least 8/10, no P0, a five-second problem/product/trust assessment, a separately verified capture-manifest artifact and matching hash, and no baseline regression. V1 video retention requires a structured media attestation whose `artifactPath` and `sha256` exactly equal the verified V1 identity, a candidate-bound command proving `submission/GhostWell-AI-Demo-v2.mp4` absent, and a decision record tying `V1_RETAINED_NATURAL_VOICE_UNAVAILABLE` to unavailable eligible natural human narration. V2 replacement additionally requires parsed narration-consent and two distinct per-reviewer comparison JSON artifacts whose structured identities match the superiority record. Prefix, suffix, whitespace, or lookalike media paths fail rather than being inferred from free text. Missing or semantically unrelated evidence is `FAIL`, not accepted risk. No new gate supports `ACCEPTED DEADLINE RISK`.

Schema validation alone is never release-eligible. Fresh evidence, its input, and reports live under an external evidence root that cannot equal, contain, or be contained by the candidate repository. The CLI resolves filesystem aliases, requires a clean exact-candidate worktree before and after every command and report generation, constrains artifact paths to the declared evidence or repository root, verifies every referenced SHA-256, cross-checks structured screenshots and review/provenance records, and validates structured command and browser records. It then independently executes only the exact per-gate commands with trusted Node/npm/system binaries and injects the candidate SHA into the command runtime; previously written success prose or self-consistent logs cannot substitute for execution. CI Playwright runs cannot reuse an existing server. The signed-out gate reruns the HTTPS Chromium smoke with empty storage and verifies homepage, tour, case, investigation-mode clarity, exact health identity, authorization-pending, mission-locked, signed-out API rejections, same-origin navigation, and zero-browser-error conditions. The secret gate scans raw bytes from the repository root, index, worktree and untracked source, lockfiles, and all reachable blobs; shallow repositories fail closed, encrypted private-key headers are included, and findings redact both matched values and credential-shaped path fragments.

Candidate deployment sequence:

1. Freeze and commit the exact candidate SHA after all local gates pass.
2. Package and deploy that SHA to an isolated candidate URL without changing the public baseline.
3. Run uncredentialed/signed-out candidate smoke against homepage, tour, worked case, discovery endpoints, health, Recorded Demo, authorization, and mission boundaries.
4. Run the independent visual review against that same candidate SHA and URL.
5. Promote only if every gate passes.
6. Retain `66d6540` as the rollback target. Any promotion error or failed signed-out post-promotion readback triggers immediate rollback and a `RETAIN BASELINE` verdict.

Any failed gate results in `RETAIN BASELINE`.

## 17. Error and failure behavior

- Missing hero derivative: build/test fails; do not silently use an unrelated asset.
- Image format unsupported: browser receives the PNG fallback.
- Presentation timer interruption: preserve current chapter and allow manual recovery.
- Reduced motion: default to paused manual stepping.
- Missing or forged mission references: show recorded public case only; never mission content.
- Invalid discovery configuration: use the known HTTPS public origin, not localhost, for production metadata.
- Unsafe machine-readable copy: fail tests/build rather than publish it.
- Natural narration unavailable: omit V2 MP4 and retain V1.
- Candidate deployment or smoke failure: retain the immutable public release.

## 18. Deliverables

Final handoff includes:

- Exact branch and candidate SHA
- Before/after screenshots
- First-viewport comprehension assessment
- Full QA commands and results
- Independent visual-review score and P0 ledger
- V1 versus V2 video recommendation
- Deploy-candidate or retain-baseline decision
- Exact disclosure of any unrun credential-bound or account-bound action
- Candidate-SHA release-gate JSON and Markdown reports
- Updated `CODEX_BUILD_LOG.md`, judge instructions, screenshot manifest, status, release record, and relevant submission copy distinguishing the retrofit from the immutable baseline

## 19. Self-review

- The specification contains no approval pause and no implementation placeholder.
- The locked homepage copy matches the owner’s correction exactly.
- The worked-case CTA is `View a worked case`; no “real case” language remains.
- The hero is conceptual art, not evidence or a dashboard background.
- The presentation ranges cover exactly 0–90 seconds and include all required beats.
- The direct case exposes recorded proof while preserving server-gated authorization and mission content.
- P0 precedes P1; optional interaction remains excluded.
- The video replacement rule fails safe to V1.
- The release decision defaults to retaining the immutable baseline on any failed gate.
