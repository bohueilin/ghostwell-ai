# GhostWell AI Safety and Trust Boundary

GhostWell is a decision-support workspace for authorized U.S. orphan-well programs. It produces bounded evidence dispositions; it does not confirm wells, diagnose methane or contamination, establish ownership or legal status, certify site safety, or authorize public access.

The strongest pre-field conclusion is exactly `FIELD_VERIFICATION_RECOMMENDED`.

> Field verification requires authorized personnel, land access, safety training, PPE, calibrated gas monitoring, and human approval.

## Authority model

| Layer                       | May do                                                                  | Must not do                                                                           |
| --------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Public visitor              | Inspect generalized demonstration evidence and replay the Recorded Demo | Receive exact coordinates, generate a mission, or treat a candidate as confirmed      |
| Model specialist            | Return a typed observation about only its assigned evidence             | Determine registry distance, policy disposition, access rights, or dispatch authority |
| Skeptic                     | Challenge validated specialist findings and surface missing evidence    | See a hidden reference label or force a desired disposition                           |
| Deterministic policy        | Resolve registry distance and apply explicit gate rules                 | Infer field conditions from imagery or bypass human authorization                     |
| Authorized program reviewer | Record a scoped approval for one case and one run                       | Reuse an approval across cases/runs or approve a non-recommended disposition          |

## Trust boundaries and data flow

1. Server-owned case data holds exact locations and provenance. Public serializers remove exact coordinates recursively.
2. The Map Archaeologist receives only historical-map evidence and its metadata.
3. The Aerial Analyst receives only modern imagery and its metadata during its first pass.
4. Deterministic code, not a model, resolves nearest registry records.
5. The Skeptic receives validated outputs and cited sources after the independent specialist pass. It never receives a hidden reference label.
6. The evidence gate recomputes one of three allowed dispositions from validated server state.
7. Mission authorization requires the exact recommended disposition plus a positive approval event scoped to the same case and run by an authorized role.
8. Public output passes prohibited-claim inspection and location redaction before serialization.

## Threat model and controls

| Threat / failure                     | Primary control                                                                                          | Verification evidence                          |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Image-borne prompt injection         | Image text is untrusted evidence; prompts forbid instruction following; typed output is schema-validated | Adversarial live-provider tests before release |
| Specialist anchoring or groupthink   | Separate first-pass context; no cross-specialist conclusion sharing                                      | Input-envelope and orchestration tests         |
| Hallucinated registry distance       | Haversine resolver owns distances and relationship classification                                        | Known-distance fixtures and boundary tests     |
| Forged client disposition            | Server reloads the run and recomputes the gate                                                           | Direct mission negative-path integration test  |
| Approval replay                      | Approval binds case ID, run ID, role, and recorded event ID                                              | Mission authorization truth table              |
| Overclaiming a candidate             | Public-copy guard rejects confirmation, detection, safety, regulatory, and AI-dispatch assertions        | Prohibited-language unit tests                 |
| Location disclosure                  | Public output removes coordinate fields and redacts decimal coordinate pairs                             | Recursive redaction unit tests                 |
| Invalid or out-of-range model output | Strict Zod schema; one repair attempt; then typed abstention                                             | Invalid-schema and repair-path tests           |
| Live model outage or timeout         | Bounded timeout and failure event; Recorded Demo remains available; gate fails closed                    | No-key and timeout integration tests           |
| Missing or misleading provenance     | Build-time case validation requires source, date, license/use basis, and synthetic labels                | Data-pack validator                            |
| Public self-dispatch                 | Generalized locations, authorization copy, no public directions, and blocked mission path                | Browser copy audit and end-to-end tests        |

## Evidence-gate policy

The gate is ordinary TypeScript with versioned configuration:

- historical symbol score must be at least `0.75`;
- modern visual score must be at least `0.55`;
- at least two independent source types are required;
- a documented match within `100 m` forces desk review;
- low or unknown coordinate quality forces desk review;
- a Skeptic verdict of `LIKELY_FALSE_POSITIVE` rejects the candidate.

Every run records rule ID, pass/review/fail status, observed value, threshold, rationale, configuration version, and decisive rule. Probabilities never override a documented-duplicate relationship or a rejection rule.

## Data and privacy

- Exact candidate coordinates remain server-side and must never appear in public fixtures, logs, screenshots, URLs, model-visible audit summaries, or reports.
- Public locations are limited to county/state or another non-actionable area.
- Demonstration imagery is original synthetic material unless an asset carries explicit source and use metadata. Synthetic imagery is labeled and is never presented as documentary evidence.
- Secrets are server-only environment variables. Logs record provider/model/run metadata without request images, credentials, or exact locations.
- This prototype does not collect identities, retain user uploads, or persist multi-user approvals.

## Failure and incident handling

The system fails closed to `DESK_REVIEW` or a typed unavailable state on missing evidence, non-finite scores, invalid schema, timeout, or uncertain coordinate quality. The kill switch is `LIVE_AI_ENABLED=false`; Recorded Demo remains the safe default. A release owner may remove a case, disable the live route, or roll back the deployment without changing policy history.

## Residual risk ownership

The release owner owns residual product risk for the demonstration. A real program deployment would additionally require agency security/privacy review, access control and identity, case-specific data agreements, operational incident response, field-safety governance, model/eval monitoring, retention/deletion policy, and documented program authority. No prototype result should be used for dispatch or regulatory decisions.
