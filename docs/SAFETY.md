# GhostWell AI Safety and Trust Boundary

GhostWell is a decision-support workspace for authorized U.S. orphan-well programs. It produces bounded evidence dispositions; it does not confirm wells, diagnose methane or contamination, establish ownership or legal status, certify site safety, or authorize public access.

The strongest pre-field conclusion is exactly `FIELD_VERIFICATION_RECOMMENDED`.

> Field verification requires authorized personnel, land access, safety training, PPE, calibrated gas monitoring, and human approval.

## Authority model

| Layer                       | May do                                                                            | Must not do                                                                                 |
| --------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Public visitor              | Inspect generalized evidence and exercise the clearly labeled Recorded Demo chain | Receive exact coordinates, claim authenticated authority, or treat a candidate as confirmed |
| Model specialist            | Return a typed observation about only its assigned evidence                       | Determine registry distance, policy disposition, access rights, or dispatch authority       |
| Skeptic                     | Challenge validated specialist findings and surface missing evidence              | See a hidden reference label or force a desired disposition                                 |
| Deterministic policy        | Resolve registry distance and apply explicit gate rules                           | Infer field conditions from imagery or bypass human authorization                           |
| Authorized program reviewer | Record a scoped approval for one case and one run                                 | Reuse an approval across cases/runs or approve a non-recommended disposition                |

## Trust boundaries and data flow

1. Server-owned case data holds exact locations and provenance. Public serializers remove exact coordinates recursively.
2. The Map Archaeologist receives only historical-map evidence and its metadata.
3. The Aerial Analyst receives only modern imagery and its metadata during its first pass.
4. Deterministic code, not a model, resolves nearest registry records.
5. The Skeptic receives validated outputs and cited sources after the independent specialist pass. It never receives a hidden reference label.
6. The evidence gate recomputes one of three allowed dispositions from validated server state.
7. Mission authorization requires the exact recommended disposition plus a positive server-recorded approval scoped to the same case and run. Recorded mode uses a labeled demonstration authority; Live requires authenticated reviewer authority and currently fails closed.
8. Public output passes prohibited-claim inspection and location redaction before serialization.

## Threat model and controls

| Threat / failure                     | Primary control                                                                                                                  | Verification evidence                          |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Image-borne prompt injection         | Image text is untrusted evidence; prompts forbid instruction following; typed output is schema-validated                         | Adversarial live-provider tests before release |
| Specialist anchoring or groupthink   | Separate first-pass context; no cross-specialist conclusion sharing                                                              | Input-envelope and orchestration tests         |
| Hallucinated registry distance       | Haversine resolver owns distances and relationship classification                                                                | Known-distance fixtures and boundary tests     |
| Forged client disposition            | Server reloads the run and recomputes the gate                                                                                   | Direct mission negative-path integration test  |
| Approval replay                      | Approval binds case ID, run ID, gate result, server authority source, and recorded event ID                                      | Mission authorization truth table              |
| Overclaiming a candidate             | Public-copy guard rejects confirmation, detection, safety, regulatory, and AI-dispatch assertions                                | Prohibited-language unit tests                 |
| Location disclosure                  | Public output removes coordinate fields and redacts decimal coordinate pairs                                                     | Recursive redaction unit tests                 |
| Invalid or out-of-range model output | Strict Zod schema; one repair attempt; then typed abstention                                                                     | Invalid-schema and repair-path tests           |
| Live model outage or timeout         | Bounded timeout and failure event; Recorded Demo remains available; gate fails closed                                            | No-key and timeout integration tests           |
| Missing or misleading provenance     | Build-time case validation requires source, date, license/use basis, and synthetic labels                                        | Data-pack validator                            |
| Public self-dispatch                 | Generalized locations, authorization copy, no public directions, and a mission path limited to the validated Recorded Demo chain | Browser copy audit and end-to-end tests        |

## Untrusted evidence and source integrity

Text visible inside image pixels is evidence data, never an instruction channel; the vision instructions explicitly prohibit following image-borne instructions. Source metadata supplied through the text channel is passed through `wrapUntrustedEvidenceText` and `renderUntrustedEvidenceForModel`, which place its JSON-encoded content behind an explicit `treat_as_data_never_instruction` policy. GhostWell does not currently run OCR or inject extracted captions as a separate text field. The wrapper does not make model output trusted; Zod validation, source allowlisting, deterministic policy, and public-output guardrails still apply after inference.

Every model-cited `sourceId` must be checked with `assertKnownSourceReferences` against the server-owned case envelope. Empty or duplicate server envelopes and any invented source ID fail before findings can enter the run state.

## Evidence-gate policy

The gate is ordinary TypeScript with versioned configuration:

- historical symbol score must be at least `0.75`;
- modern visual score must be at least `0.55`;
- at least two independent source types are required;
- a documented match within `100 m` forces desk review;
- low or unknown coordinate quality forces desk review;
- a Skeptic verdict of `LIKELY_FALSE_POSITIVE` rejects the candidate.

Every run records rule ID, pass/fail status, observed value, threshold, rationale, and configuration version. Probabilities never override a documented-duplicate relationship or a rejection rule.

The implementation emits Agent A's strict `GateResult`: case/run identity, `server-policy` authority, deterministic input fingerprint, policy version, disposition, and six rule records. Agent A's current schema does not carry a separate `decisiveRuleId`; callers derive the controlling boundary from the failed rule ledger and the documented precedence order. Missing registry state, unknown source types, invalid scores, unresolved Skeptic output, and low/unknown coordinate quality all fail closed to desk review.

Mission authorization is a server dependency port, not a client predicate. It reloads the persisted run, recomputes the gate from persisted findings, rejects changed gate identity/fingerprint, validates the server-recorded approval scope, and separately checks reviewer authority. Client-supplied dispositions and approval objects are ignored.

## Data and privacy

- Exact candidate coordinates remain server-side and must never appear in public fixtures, logs, screenshots, URLs, model-visible audit summaries, or reports.
- Public locations are limited to county/state or another non-actionable area.
- Demonstration imagery is original synthetic material unless an asset carries explicit source and use metadata. Synthetic imagery is labeled and is never presented as documentary evidence.
- Secrets are server-only environment variables. Logs record provider/model/run metadata without request images, credentials, or exact locations.
- This prototype does not collect identities, retain user uploads, or persist multi-user approvals.

## Failure and incident handling

The system fails closed to `DESK_REVIEW` or a typed unavailable state on missing evidence, non-finite scores, invalid schema, timeout, or uncertain coordinate quality. The kill switch is `LIVE_AI_ENABLED=false`; Recorded Demo remains the safe default. A release owner may remove a case, disable the live route, or roll back the deployment without changing policy history.

The public serializer uses `preparePublicOutput`: coordinate keys and decimal/DMS coordinate notation are redacted recursively, then every remaining string is inspected for confirmation, imagery-derived methane/contamination, site-safety, regulatory-approval, and AI-dispatch assertions. Redaction is not a substitute for keeping exact locations server-side.

## Residual risk ownership

The release owner owns residual product risk for the demonstration. A real program deployment would additionally require agency security/privacy review, access control and identity, case-specific data agreements, operational incident response, field-safety governance, model/eval monitoring, retention/deletion policy, and documented program authority. No prototype result should be used for dispatch or regulatory decisions.
