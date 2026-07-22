# GhostWell AI

## Find what the map forgot.

GhostWell is an evidence-first multimodal investigation workspace for authorized U.S. orphan-well programs. It helps a program reviewer reconcile historical maps, modern aerial imagery, and public well records; challenge the candidate with a Skeptic; apply a deterministic evidence gate; and preserve a review-ready trace before anyone plans field verification.

> Model proposes. Specialists verify. Policy decides. Humans authorize. Trace proves.

GhostWell never calls an unverified candidate a confirmed well. Its strongest pre-field conclusion is exactly `FIELD_VERIFICATION_RECOMMENDED`. In production use, a field brief must remain blocked until an authenticated, authorized reviewer approves that case and run; the credential-free Recorded Demo uses a clearly identified server-authored demonstration approval event to exercise this boundary without pretending to authenticate a real program reviewer.

**Deployed candidate:** `ddd47d0294b89f0d179ff5ab320540a443bed7de`

**Immutable rollback:** `66d6540476bf8f4105db77b29c91bf2df3a8105c`

**Public deployment:** [GhostWell AI](https://ghostwell-ai.bohueilin.chatgpt.site) · **Exact candidate:** [`ddd47d0`](https://github.com/bohueilin/ghostwell-ai/commit/ddd47d0294b89f0d179ff5ab320540a443bed7de) · **Submission branch:** [`improve/judge-first-retrofit`](https://github.com/bohueilin/ghostwell-ai/tree/improve/judge-first-retrofit) · **Historical rollback:** [`build-week-2026-release`](https://github.com/bohueilin/ghostwell-ai/tree/build-week-2026-release)

## Why this problem

Orphan-well programs work across records created in different eras, coordinate systems, and institutional contexts. A symbol on a scanned map, a shape in modern imagery, and the absence of a nearby registry record are individually weak signals. Reviewing them is slow, specialized work—and a plausible candidate still is not proof of a well or proof of environmental harm.

GhostWell turns that fragmented review into an auditable workflow. The intended user is an authorized program analyst or technical reviewer, not the general public. Public demonstration locations are generalized and the app provides no directions to candidate sites.

## How it works

1. **Choose a validated demonstration case.** Six cases exercise distinct evidence and policy outcomes without exposing actionable locations.
2. **Inspect evidence independently.** The Map Archaeologist sees only the historical map; the Aerial Analyst sees only modern imagery during its first pass.
3. **Resolve records deterministically.** TypeScript computes Haversine distances against the case's local registry subset. A model cannot invent the nearest-record distance.
4. **Challenge the candidate.** The Skeptic receives validated specialist outputs and sources, then identifies the strongest non-well explanation, contradictions, and missing evidence.
5. **Apply explicit policy.** A six-rule evidence gate returns only `REJECTED`, `DESK_REVIEW`, or `FIELD_VERIFICATION_RECOMMENDED`, with an observed value and rationale for every rule.
6. **Require human authorization.** A mission brief is unavailable unless the server recomputes the recommended disposition and finds a matching server-recorded approval scoped to the same case, run, and gate. The Recorded Demo supplies only a labeled demonstration authority; Live mode fails closed until authenticated server-side reviewer identity is integrated.
7. **Preserve the trace.** The dossier connects every observation, source, challenge, rule, and approval event without publishing exact coordinates.

## Two reliable runtime modes

### Recorded Demo — default

The complete deterministic path runs without credentials. It replays validated typed specialist outputs through the same state and policy contracts used by the live path. The interface labels the replay `Recorded Demo`; it never suggests that prerecorded findings were generated live. When the user confirms the walkthrough's approval step, the server records `recorded-demo-reviewer` with `authoritySource: "recorded_demo"`. That event demonstrates the gate-to-mission contract; it is not an authenticated human identity or evidence of production authorization.

### Live GPT-5.6 — opt-in

When both `OPENAI_API_KEY` and `LIVE_AI_ENABLED=true` are present, the server-only provider uses `gpt-5.6-sol` with image and text inputs and schema-constrained outputs. Map, aerial, and Skeptic calls remain separate. The provider enforces a timeout, attempts one schema repair, and then records a typed abstention rather than fabricating a finding. Deterministic code still owns registry distance, disposition, location redaction, and mission authorization. The current prototype deliberately refuses Live approval because authenticated server-side reviewer identity is not yet integrated; it does not accept a role or reviewer identifier from the browser.

No key is sent to the browser. Recorded Demo remains available if the live provider is unconfigured or unavailable.

## Architecture

```text
server-owned case + coordinates
  ├─ historical image ──> Map Archaeologist ──┐
  ├─ modern image ──────> Aerial Analyst ─────┼─> validated findings
  └─ local records ─────> Registry Resolver ──┘           │
                                                           v
                                                        Skeptic
                                                           │
                                                           v
                                                Deterministic Gate
                                                           │
                                                  explicit approval
                                                           │
                                                           v
                                                   Mission Brief
                                                           │
                                                           v
                                                redacted dossier + trace
```

- **Web:** Next.js App Router, React, TypeScript, Motion, Vinext/Vite deployment runtime.
- **AI:** OpenAI JavaScript SDK with a typed Responses API execution adapter. The seven-node topology and `AiProvider` port preserve Agents SDK-compatible boundaries; the Agents SDK is included, but it is not the current execution path.
- **Contracts:** Zod schemas shared by recorded fixtures, live outputs, state, and public serialization.
- **Policy:** ordinary TypeScript gate and authorization logic; no model-controlled permissions.
- **Testing:** Vitest unit/integration tests and Playwright browser checks.
- **Deployment:** OpenAI Sites-compatible build with the Recorded Demo as the credential-free path.

See [Architecture](docs/ARCHITECTURE.md), [Safety](docs/SAFETY.md), [Evaluation](docs/EVALUATION.md), and [Data provenance](docs/DATA_PROVENANCE.md).

## Product surfaces

- `/` — editorial introduction and five-second product thesis
- `/investigate` — command center and full investigation replay/live controls
- `/case/[id]` — provenance-complete evidence dossier
- `/method` — architecture, safety boundaries, and evaluation design
- `/impact` — audience, workflow, and platform thesis
- `/build-with-codex` — transparent Build Week collaboration record
- `/present` — deterministic 16:9 presentation path

## Run locally

### Prerequisites

- Node.js `>=22.13.0`
- npm

### Recorded Demo

```bash
git clone --branch improve/judge-first-retrofit --single-branch https://github.com/bohueilin/ghostwell-ai.git
cd ghostwell-ai
git checkout ddd47d0294b89f0d179ff5ab320540a443bed7de
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000/investigate](http://localhost:3000/investigate) directly, or select **Product** in the site navigation. Keep **Recorded Demo** selected and run a case. No API key is needed.

### Live GPT-5.6

Edit `.env.local`:

```dotenv
LIVE_AI_ENABLED=true
OPENAI_API_KEY=your_server_only_key
OPENAI_MODEL=gpt-5.6-sol
```

Restart the development server. Do not use a browser-exposed `NEXT_PUBLIC_` key.

## Quality gates

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
```

The release also requires a signed-out deployed smoke test, a no-secret check, responsive/presentation screenshots, provenance validation, and an independent exact-candidate review. The current visual gate requires at least **92/100**, every category at least 8/10, zero P0 defects, and no regression from the verified rollback baseline.

The exact Version 3 candidate passed the judge-first gate **19/19**, backed by 21 unique hashed artifacts and 14 rerun commands. Its independent Round 5 visual review inspected 29 captures, scored **92/100**, found no P0 issue, and found no regression from the verified rollback baseline. See the [durable Version 3 release report](docs/release-evidence/judge-first-ddd47d/release-report.md).

### Dependency-audit clarification

The full dependency tree reports 18 advisories: 1 low / 9 moderate / 8 high / 0 critical. `npm audit --omit=dev` reports 10 advisories: 0 low / 7 moderate / 3 high / 0 critical. The high findings are inherited through optional or transitive packages; source and worker-bundle inspection did not find the affected implementations.

Static review alone does not prove or disprove exploitability of every production path.

No `npm audit fix --force` was applied because the proposed remediation includes breaking and unreviewed changes.

## Safety limitations

- GhostWell is a prototype decision-support tool, not a field instrument, environmental diagnostic, regulator, land-access authority, or dispatch system.
- RGB imagery cannot establish methane, contamination, ownership, legal status, or site safety.
- Public output is generalized to a non-actionable area; exact coordinates are removed.
- Text inside images is treated as untrusted evidence; source metadata supplied through the model text channel is wrapped as data, never instructions.
- Missing or invalid evidence fails closed to desk review or typed unavailability.
- Field verification requires authorized personnel, land access, safety training, PPE, calibrated gas monitoring, and human approval.

Read the complete [safety and residual-risk boundary](docs/SAFETY.md).

## Sample data and provenance

The repository contains six small, validated cases rather than a bulk dataset. Each case declares source URL/publisher, snapshot or access date, use basis, asset type, synthetic/real status, generalized public location, and expected deterministic relationship. The evidence pack includes 12 original 1600×1040 PNG scenes—one historical-style and one aerial-style image per case—plus their checked-in SVG sources. Every scene is labeled as a synthetic demonstration and must not be interpreted as documentary evidence. See [data provenance](docs/DATA_PROVENANCE.md) for the case-by-case manifest and limitations.

## How Codex and GPT-5.6 were used

### GPT-5.6 at runtime

In the configured Live path, GPT-5.6 Sol performs bounded visual interpretation and evidence challenge. The release evidence uses the deterministic Recorded Demo; no credential-backed Live smoke was run.

- Map Archaeologist: historical symbol observations and ambiguity.
- Aerial Analyst: modern visual observations without the map conclusion.
- Skeptic: counter-hypothesis, contradictions, missing evidence, and next check.

Its typed outputs are evidence inputs, not permissions. Registry resolution, gate rules, redaction, approval, and mission authorization stay deterministic.

### Codex during development

Codex served as the integration supervisor and a seven-workstream engineering team. The primary task preserved the product contract, integrated all branches, implemented the deterministic safety kernel, ran quality/deployment gates, and maintained the evidence record. Isolated agents owned:

| Workstream        | Contribution                                                                  |
| ----------------- | ----------------------------------------------------------------------------- |
| A — Architecture  | Domain schemas, state machine, audit trace, service ports                     |
| B — Runtime       | Recorded orchestration, live GPT-5.6 provider, investigation and mission APIs |
| C — Experience    | Original Forensic Cartography UI, responsive routes, product assets           |
| D — Data          | Six-case pack, provenance validation, public-safe registry geometry           |
| E — Safety / QA   | Adversarial evaluation, authorization, redaction, integration tests           |
| F — Release       | Judge guide, Devpost copy, video script, release record                       |
| G — Visual critic | Five documented review rounds, including the exact-candidate Round 5 review   |

Codex accelerated the work where parallelism and verification mattered most: translating a dense product package into typed contracts; building independent UI/data/runtime tracks; catching policy drift against the authoritative PRD; generating deterministic test matrices; inspecting responsive renders; and maintaining dated, reviewable evidence. It did not replace product judgment: key decisions—separate model authority from permission, prioritize a credential-free replay, generalize locations, use a Skeptic before policy, and make the trace visible—were explicit product choices recorded in [DECISIONS.md](DECISIONS.md).

Observable tasks, diffs, tests, decisions, and commits are recorded in [CODEX_BUILD_LOG.md](CODEX_BUILD_LOG.md). Pre-existing v3 planning/reference material was committed separately from Build Week implementation so judges can distinguish the inputs from the work Codex created.

## Repository map

```text
app/                  routes and server endpoints
components/           shared product experience
src/domain/           Zod contracts and public/private boundaries
src/agents/           recorded and live orchestration
src/policy/           deterministic evidence and authorization gates
src/guardrails/       prohibited-copy and coordinate controls
src/geo/              registry resolution
data/                 validated case manifests
public/demo/          public-safe demonstration assets
docs/                 architecture, safety, evaluation, design, provenance
submission/           Devpost, video, judge, screenshot, and release artifacts
tests/                unit, integration, browser, and policy evidence
```

## License

Code and original project assets are available under the [MIT License](LICENSE). Third-party source context and public-data references retain their own terms as listed in the provenance manifest.
