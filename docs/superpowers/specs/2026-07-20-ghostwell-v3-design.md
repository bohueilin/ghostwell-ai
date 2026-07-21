# GhostWell AI V3 Build Design

**Approval source:** The owner-supplied v3 package and autonomous master prompt explicitly direct implementation without routine approval.  
**Deadline:** 2026-07-21 17:00 PDT; internal target 16:30 PDT.

## Outcome

Deliver a public, responsive evidence-first investigation workspace for authorized U.S. orphan-well programs. A judge can run a deterministic case with no credentials, observe separated specialists, deterministic registry resolution, a skeptic challenge, an explicit evidence gate, human authorization, and an auditable dossier. A server-only live path uses GPT-5.6 Sol with image+text input and typed output when configured.

## Architecture

The browser consumes a common `InvestigationRun` contract regardless of mode. Recorded mode replays validated fixtures through the same state reducer used by live events. Live mode invokes separate map, aerial, and skeptic model calls through a server-only provider; deterministic code owns geospatial distance, evidence disposition, redaction, and mission authorization. No client field is trusted for permission.

## Components

1. **Domain contracts:** Zod v4 schemas and inferred TypeScript types for cases, provenance, findings, gate rules, approval, mission brief, audit events, and run state.
2. **State machine:** Rejects invalid transitions and cannot enter mission-ready state without gate plus approval.
3. **Data pack:** Six generalized, provenance-complete cases with distinct outcomes; original synthetic imagery where necessary.
4. **Recorded orchestrator:** Deterministic staged events with reset, pause, and step controls.
5. **Live provider:** GPT-5.6 Sol image/text structured outputs, timeout, cancellation, one repair attempt, typed abstention, safe metadata.
6. **Deterministic safety layer:** Haversine registry resolver, gate, banned-claim guardrail, coordinate redaction, server-side mission authorization.
7. **Product surfaces:** Landing, investigate, case dossier, method, impact, build-with-Codex, presentation, health and investigation/mission APIs.
8. **Visual system:** Archive/operations material seam, Evidence Lens, structured agent rail, skeptic interruption, policy ledger, separate human boundary, trace.
9. **Evidence and release system:** Unit/integration/e2e tests, screenshot matrix, independent critic rounds, docs, video/submission pack, deployment.

## Data flow

```text
case id -> server-owned case + coordinates
        -> map specialist -----\
        -> aerial specialist ----> validated findings -> skeptic
        -> registry resolver ---/                      -> deterministic gate
                                                        -> explicit approval
                                                        -> mission brief
                                                        -> dossier + safe trace
```

Map and aerial specialists do not receive each other’s outputs or the hidden reference. The skeptic receives validated findings only after the specialist pass. The client sees generalized public data and safe summaries.

## Error handling

- No key: recorded mode remains primary; live control explains configuration.
- Timeout: typed unavailable/abstention event; gate holds unless remaining deterministic evidence permits a safe outcome.
- Invalid schema: one repair attempt, then typed abstention.
- Missing asset/provenance: case validator fails build/test; UI never silently substitutes evidence.
- Forged mission request: server reloads case/run, recomputes gate, requires approval nonce/event, returns 409 otherwise.
- Unsafe wording or coordinates: output guard rejects/redacts before public serialization.

## Testing

- Schema bounds and source-reference integrity.
- Every state transition and invalid transition.
- Haversine fixtures and registry relationships.
- Every gate rule and precedence.
- Mission authorization truth table.
- Unsafe wording, exact coordinate, prompt-injection strings.
- Recorded end-to-end run and reset.
- No-key, timeout, invalid-schema, direct mission negative paths.
- Browser screenshots and keyboard/presentation controls.

## Scope

P0 is the complete recorded investigation, one substantive live path, six cases, required pages, safety invariants, responsive/presentation design, tests, documentation, deployment, and submission assets. Uploads, national crawling, authentication, persistent multi-user state, reference reveal, and report export are cut unless P0 is already green.

## Self-review

- No placeholders or contradictory contract values remain.
- `FIELD_VERIFICATION_RECOMMENDED` is the sole strongest disposition.
- The design is one integrated P0 and is decomposed into testable path-owned workstreams.
- The plan preserves the owner’s explicit autonomy instruction and does not broaden the product.

