# GhostWell Judge-First Retrofit — Independent Design Critique Record

**Reviewed design commit:** `db49543fb447b1ee325e9c79fb7d85571176a7aa`  
**Review mode:** Two independent read-only repository reviews  
**Initial verdict:** REVISE  
**Resolution:** P0 findings adjudicated and incorporated before implementation

## P0 findings and resolutions

### 1. Locked trust-line authority semantics

**Finding:** `Specialists verify. Policy decides.` could be read as site verification or policy permission and differs from the fuller baseline invariant.

**Adjudication:** The wording is owner-locked and remains verbatim. The design now explicitly defines `verify` as typed evidence/source-integrity verification rather than physical-site truth, and `decides` as the bounded machine disposition rather than authorization. Supporting copy preserves the Skeptic and full authority model.

**Status:** Resolved without changing owner-locked copy.

### 2. Presentation authorization provenance

**Finding:** A static presentation could visually fabricate a completed authorization event or show an approved trace after an unapproved authorization stage.

**Resolution:** `/present` now shows only the separate, unapproved human boundary. Its trace stops at policy and marks authorization pending. Completed Recorded Demo authorization remains available only through the server-bound investigation path. Negative tests must exclude approval identity, authority source, mission, and mission-linked events from public presentation and direct-case traces.

**Status:** Resolved.

### 3. Direct-case authorization input

**Finding:** `CaseDossier` currently accepts a plain authorization boolean, which is too weak an interface for the promised server gate.

**Resolution:** The design now requires a typed public-safe authorized-mission view produced only after `readAuthorizedMission` validates case/run/mission state. A direct or forged URL cannot construct or substitute the object.

**Status:** Resolved.

### 4. Visual-score comparability

**Finding:** The proposed retrofit categories differed from the canonical rubric that produced the baseline 92/100 score.

**Resolution:** Candidate scoring must use the unchanged `09_VISUAL_CRITIQUE_SCORECARD.md` categories and weights at matched states. Retrofit-specific criteria are additional binary gates.

**Status:** Resolved.

### 5. Hero source availability and provenance

**Finding:** The source was absent from the linked worktree and therefore appeared unavailable to the independent reviewer.

**Evidence:** The owner-supplied file exists in the primary workspace at `/Users/bohueilin/Documents/GitHub/Ghostwell/Ghostwell_web.png`, is 1672×941 RGB PNG, and has SHA-256 `f12485bba26a98ebf34c92970aac4bbe285838dd7d52c23f1d62f18e4e42f738`.

**Resolution:** The design now locks its absolute source path, checksum, provenance, checked-in source name, exact crop geometry, output dimensions, encoding settings, paths, and size budgets.

**Status:** Resolved.

### 6. Executable exact-SHA release gate

**Finding:** The proposed 23 release gates were prose-only and not mapped to the existing 18-check harness.

**Resolution:** The retrofit receives a separate versioned evidence schema and executable harness. Missing evidence fails. Every result binds to the candidate SHA. The sequence requires an isolated candidate URL, signed-out candidate smoke, same-SHA independent visual review, promotion only after success, and rollback to `66d6540` on any post-promotion failure.

**Status:** Resolved.

## Important findings incorporated into the test contract

- Use a monotonic 90-second timeline with retained intra-stage elapsed time, visibility-change pause, explicit boundaries, and fake-clock tests.
- Ignore global shortcuts originating from interactive or editable elements; prevent Space double-toggle.
- Set measurable mobile type, control, crop, overlap, and first-viewport geometry requirements.
- Add adversarial JSON-LD script-breakout tests.
- Define auditable V1/V2 A/B, media, loudness, caption-sync, decode, and signed-out playback gates.
- Update build/release evidence documents to distinguish the retrofit candidate and exact SHA from the immutable baseline.

## Remaining design judgment

The first viewport is intentionally dense because the owner requires the complete definition, trust line, two actions, disclosure, conceptual-art label, and focal ring at 390×844. The implementation must meet the locked content contract without shrinking text or controls below the measurable accessibility floor. If it cannot, the candidate fails P0 and the baseline is retained; content may not be silently removed.
