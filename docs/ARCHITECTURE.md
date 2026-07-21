# GhostWell AI architecture

## Product invariant

> Model proposes. Specialists inspect. A skeptic challenges. Policy gates. A
> human authorizes. The trace proves.

The domain layer treats `FIELD_VERIFICATION_RECOMMENDED` as the strongest
machine disposition. It never represents a confirmed well, a site-specific
hazard claim, or model-authorized field action.

## Domain boundary

| Module                        | Responsibility                                                                                                        | Must not do                                                       |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `src/domain/schemas.ts`       | Strict Zod v4 validation for cases, findings, gate output, approval, mission, audit, public events, and run snapshots | Call models, read environment variables, or apply UI formatting   |
| `src/domain/types.ts`         | Infer the TypeScript contract from the Zod schemas                                                                    | Define parallel handwritten data shapes                           |
| `src/domain/cases.ts`         | Reconstruct allowlisted public case and list-summary shapes from a validated server case                              | Pass through server-only coordinates                              |
| `src/domain/state-machine.ts` | Apply closed, schema-validated run transitions                                                                        | Evaluate evidence policy or trust a client disposition            |
| `src/domain/services.ts`      | Define ports for repositories, AI providers, registry resolution, gate evaluation, and public event streaming         | Select infrastructure implementations                             |
| `src/lib/audit/events.ts`     | Create bounded public-safe audit events                                                                               | Store prompts, reasoning, coordinates, or arbitrary caller fields |

Recorded Demo and Live mode implement the same ports and produce the same typed
domain shapes. `RunMode` records which implementation produced the result. It
also selects the required authority source at the gate-to-mission edge:
`recorded_demo` for the credential-free walkthrough and
`authenticated_reviewer` for Live. This difference is deliberate and
server-enforced; it does not let either mode bypass the gate, approval linkage,
or mission schema.

## Public and server case separation

`ServerCaseSchema` is the only case contract that contains
`candidateCoordinates`. `CaseSchema` and `PublicCaseSchema` contain a
generalized county/state/country location and reject unknown fields.
`toPublicCase()` constructs a new allowlisted object rather than spreading the
server object, so adding another private server field cannot expose it by
accident.

Every asset references declared provenance by `sourceId`. Public provenance
preserves source name and URL, acquisition/access/snapshot dates, usage basis,
asset type, and one of four labels:

- `Real public source`
- `Curated derivative`
- `Synthetic demonstration`
- `Recorded model output`

Synthetic and recorded sources require a public disclosure. Assets inherit the
label and disclosure through their validated source reference rather than
duplicating potentially inconsistent metadata.

## Model-output validation

All model-visible findings are strict schemas. Scores are finite numbers in the
inclusive range `0..1`. Evidence regions are normalized and bounded within the
source image. Unknown output keys fail validation.

At the provider boundary, `parseWithKnownSources()` parses a typed output and
checks every `sourceId` and `reviewedSourceIds` entry against the server-owned
source allowlist. `InvestigationRunSchema` repeats this check when a snapshot is
committed. A missing or spoofed source therefore fails before the evidence can
be marked validated.

Runtime-specific repair policy remains outside the domain: Live mode may make
one bounded schema-repair attempt and then return an abstaining/unavailable
finding. Recorded Demo uses already validated objects and never calls OpenAI.

## Closed investigation lifecycle

```mermaid
stateDiagram-v2
    [*] --> INITIALIZED
    INITIALIZED --> SPECIALISTS_RUNNING: START_SPECIALISTS
    SPECIALISTS_RUNNING --> SPECIALISTS_RUNNING: record partial output
    SPECIALISTS_RUNNING --> SPECIALISTS_COMPLETE: all three outputs present
    SPECIALISTS_COMPLETE --> EVIDENCE_VALIDATED: VALIDATE_SPECIALISTS
    EVIDENCE_VALIDATED --> SKEPTIC_COMPLETE: RECORD_SKEPTIC_FINDING
    SKEPTIC_COMPLETE --> GATE_EVALUATED: rejected or desk review
    SKEPTIC_COMPLETE --> AWAITING_APPROVAL: field verification recommended
    AWAITING_APPROVAL --> APPROVED: matching server-recorded approval
    APPROVED --> MISSION_READY: mission references gate and approval
    INITIALIZED --> FAILED
    SPECIALISTS_RUNNING --> FAILED
    SPECIALISTS_COMPLETE --> FAILED
    EVIDENCE_VALIDATED --> FAILED
    SKEPTIC_COMPLETE --> FAILED
    AWAITING_APPROVAL --> FAILED
    APPROVED --> FAILED
```

The three first-stage outputs are independent: map, aerial, and deterministic
registry results may arrive in any order, but validation cannot start until all
three exist. The skeptic cannot run before validation, and the gate cannot run
before the skeptic.

A gate transition requires the complete `GateResult`, including
`evaluationAuthority: "server-policy"`, an input fingerprint, rule ledger, run
identity, and case identity. A client disposition string is insufficient. Only
`FIELD_VERIFICATION_RECOMMENDED` enters `AWAITING_APPROVAL`; every other
disposition closes the mission path at `GATE_EVALUATED`.

An approval must be explicitly marked `recordedBy: "server"`, match the run and
case, and reference that run's gate result. The runtime store also binds it to
an authority source. Recorded Demo accepts only the server-authored
`recorded_demo` source; this is a transparent simulation of the approval
boundary, not authenticated reviewer identity. Live accepts only
`authenticated_reviewer`, and the current prototype refuses Live approval
until a trusted server-side identity integration can supply it. The approval
request never accepts a client role or reviewer identifier.

A mission must reference the same gate and approval. `InvestigationRunSchema`
rechecks those domain invariants, while `generateAuthorizedMission()` also
checks the stored authority source. Neither a transition nor a reconstructed
snapshot can produce `MISSION_READY` without the matching chain.

The server remains the authorization boundary. The literal provenance markers
and fingerprint are auditable domain evidence, not cryptographic capabilities;
the mission API must reload server state, recompute policy, and reject an
unauthorized request with `409`.

The dossier route applies the same rule. A case ID by itself renders a locked
evidence dossier. Mission content appears only when `runId` and `missionId`
resolve to stored server state whose case, gate, approval, authority source, and
mission references still match. Query parameters are references, not bearer
authorization: a forged or stale combination remains locked.

## Service ports

- `CaseRepository` exposes separate public and server reads.
- `AiProvider` returns the same typed findings and mission in recorded and live
  implementations. Its inputs intentionally omit exact coordinates.
- `RegistryResolver` is the only declared service port that receives candidate
  coordinates; its public result contains distances and relationship, not the
  coordinates.
- `EvidenceGate` accepts validated findings and returns a deterministic
  `GateResult`.
- `InvestigationEventStream` publishes only strict `PublicRunEvent` objects.

Infrastructure adapters must validate at both edges: parse storage/provider
input before domain use, then parse domain output before persistence or public
streaming.

## Audit and trace safety

`createAuditEvent()` accepts an allowlisted `SafeAuditInput` and rejects unknown
runtime fields. It normalizes a short summary and fails closed on exact
coordinate pairs, latitude/longitude language, private-reasoning or raw-prompt
markers, and prohibited public claims. The resulting event contains references
to inputs and outputs, not their raw content.

Provider trace IDs may be stored as safe references when available. A missing
provider trace must never cause a fabricated link; local audit events remain
the authoritative public trace.

## Failure handling

| Failure                                  | Domain/runtime response                                                                     |
| ---------------------------------------- | ------------------------------------------------------------------------------------------- |
| API key absent                           | Use Recorded Demo; no AI provider call is possible                                          |
| Model timeout                            | Return an unavailable/abstaining typed finding; policy decides whether the run can continue |
| Invalid model schema or source reference | One runtime repair attempt, then abstain; never advance validation with invalid output      |
| Missing specialist output                | Remain before `SPECIALISTS_COMPLETE` or enter `FAILED`                                      |
| Poor image quality                       | Preserve an insufficient-evidence/abstaining finding rather than asserting a conclusion     |
| Registry has no usable record            | Return deterministic `NO_DATA`; do not infer a match                                        |
| Skeptic unavailable                      | Do not evaluate the gate                                                                    |
| Gate is rejected or desk review          | End at `GATE_EVALUATED`; approval and mission transitions remain closed                     |
| Approval missing or mismatched           | Remain at `AWAITING_APPROVAL`; mission transition throws                                    |
| Live reviewer authority unavailable      | Return `403`; never accept browser-authored identity or role                                |
| Unsafe audit summary                     | Reject the event; do not truncate or silently redact it into a misleading statement         |
| Public serialization fails               | Return an error; never fall back to a spread of server data                                 |

## Verification focus

Domain tests prove score bounds, exact dispositions, public/server separation,
provenance labels and disclosures, known-source validation, every valid run
transition, invalid skeptic/gate/mission ordering, server gate and approval
provenance, terminal non-recommended gates, coordinate-free public
serialization, and safe audit creation.
