# GhostWell AI — OpenAI Build Week Product Requirements Document v3

**Tagline:** *Find what the map forgot.*  
**Product category:** Evidence-first multimodal field intelligence  
**OpenAI Build Week category:** Work & Productivity  
**Primary model:** GPT-5.6 Sol  
**Agent framework:** OpenAI Agents SDK for TypeScript, with Responses API fallback  
**Primary surface:** Public interactive web application  
**Version:** 3.0 — World-Class Design Edition  
**Status:** Build immediately  
**Owner:** Bo-Huei Lin

---

## 1. Executive product decision

Build **GhostWell AI**, a multimodal investigation workspace for authorized U.S. orphan-well programs.

GhostWell helps a program analyst answer a constrained operational question:

> Given a candidate location, is the cross-era evidence strong enough to justify authorized field verification?

It combines:

- historical topographic-map imagery,
- modern aerial imagery,
- public well-registry records,
- optional field evidence,
- independent GPT-5.6 specialist agents,
- a deliberately adversarial skeptic agent,
- deterministic geospatial and policy tools,
- a human approval boundary,
- and a complete evidence trace.

GhostWell must not call a candidate a confirmed well. Its strongest pre-field conclusion is:

> **AUTHORIZED FIELD VERIFICATION RECOMMENDED**

The initial use case is real and specific. The product architecture is reusable across abandoned mines, legacy tanks, sewer outfalls, culverts, brownfields, undocumented pipelines, and post-disaster infrastructure.

---

## 2. Why this can win OpenAI Build Week

### 2.1 Technological implementation

The project demonstrates non-trivial Codex and GPT-5.6 usage:

- Codex coordinates multiple parallel worktrees during development.
- GPT-5.6 Sol performs image-and-text reasoning over cross-era evidence.
- The OpenAI Agents SDK coordinates specialists, tools, handoffs, guardrails, approvals, and tracing.
- Structured Outputs enforce typed findings.
- Deterministic tools perform distance calculations and policy checks.
- Automated tests cover schemas, safety language, gates, routes, and the recorded-demo path.
- The repository documents exactly where Codex accelerated implementation and where human product decisions constrained the system.

### 2.2 Design

Design is a primary competitive advantage, not a skin applied after implementation. The website must feel like a mature evidence product: an American cartographic archive crossed with a flight recorder and a modern field-operations instrument.

The product experience includes:

- an editorial, typography-led landing page that explains the problem in five seconds,
- an original missing-registration identity and Evidence Lens visual system,
- a guided “Run Investigation” interaction,
- a coherent investigation instrument rather than a wall of dashboard cards,
- independently visible evidence boundaries,
- a visually distinct skeptic challenge,
- a deterministic gate that looks like policy code rather than an AI opinion,
- an auditable, printable case dossier,
- a purpose-built 16:9 presentation mode,
- intentionally designed recorded, live, loading, error, and no-key states,
- and a responsive mobile evidence story rather than stacked desktop panels.

UI implementation and rendered-screenshot critique are assigned to different agents. The product must complete three visual QA rounds and score at least 88/100 on `09_VISUAL_CRITIQUE_SCORECARD.md`, with no category below 8/10.

### 2.3 Potential impact

The audience is explicit:

- state orphan-well program managers,
- federal and Tribal program analysts,
- geospatial reviewers,
- field supervisors,
- environmental auditors,
- remediation contractors.

The product does not claim to solve every part of orphan-well remediation. It improves a high-friction decision point: where scarce authorized field crews should investigate next and why.

### 2.4 Quality of idea

The novelty is not “AI detects an object.” It is:

- cross-era evidence archaeology,
- evidence separation to reduce anchoring,
- an agent whose job is to disprove the hypothesis,
- deterministic permission gates,
- safe translation of uncertain perception into human-governed physical action,
- a reusable civic field-intelligence platform.

---

## 3. Product vision

### Vision

> Give every public-infrastructure program a trustworthy AI investigation team that can search fragmented visual evidence at machine scale while keeping physical-world action governed, reviewable, and reversible.

### Product promise

GhostWell turns scattered records into a structured case file. It helps professionals decide where to look next. It does not replace certified inspectors, regulators, safety procedures, or field confirmation.

### Positioning

**For** public-sector and environmental program teams  
**who** must reconcile incomplete legacy infrastructure records  
**GhostWell AI** is an evidence-first investigation workspace  
**that** fuses cross-era imagery, registry data, specialist agents, and policy gates  
**unlike** a generic chatbot or opaque detector  
**because** it exposes disagreements, requires evidence, separates capability from permission, and preserves an audit trail.

---

## 4. Users and jobs to be done

| Persona | Current workflow | Job to be done | GhostWell value |
|---|---|---|---|
| Orphan-Well Program Manager | Allocates limited inspection budget across incomplete inventories | Prioritize cases without overstating certainty | Ranked, explainable review queue |
| Geospatial Analyst | Manually compares maps, aerials, coordinates, and state records | Reconcile cross-era evidence faster | Synchronized evidence workspace |
| Field Supervisor | Receives incomplete candidate locations | Know what to verify and what hazards to prepare for | Governed mission brief |
| Environmental Auditor | Reconstructs why a decision was made | Trace every recommendation to evidence and policy | Typed audit timeline |
| Remediation Contractor | Mobilizes after authorization | Understand scope and unresolved questions | Concise, printable dossier |
| Researcher | Studies inventory gaps | Evaluate methods without unsafe operational claims | De-identified reference-evaluation mode |

### Primary JTBD

> When I receive a possible legacy-well location, help me reconcile historical, modern, and registry evidence so I can decide whether an authorized team should inspect it, without presenting an AI hypothesis as fact.

### Secondary JTBDs

- Batch-triage candidate locations.
- Find cases where independent agents disagree.
- See which evidence source is missing or weak.
- Compare model regions with held-out reference masks.
- Export a case packet for human review.
- Re-run a case after changing a policy threshold.

---

## 5. Product principles

1. **Evidence before action.** Every finding needs a source and observation.
2. **Model proposes; specialists inspect; skeptic challenges; policy gates; human authorizes; trace proves.**
3. **Agents must be meaningfully separated.** Different evidence access, tools, and goals.
4. **Abstention is a valid successful outcome.**
5. **Disagreement is a product feature, not an implementation bug.**
6. **A language model never calculates authoritative geospatial distance.**
7. **A language model never grants operational permission.**
8. **No precise hazardous-site coordinates in the public demo.**
9. **Never infer methane or contamination from ordinary RGB imagery.**
10. **Measured claims only.** No invented latency, accuracy, impact, or scale.
11. **Demo mode is labeled.** Recorded outputs are never presented as live calls.
12. **Visual polish must strengthen comprehension, not conceal uncertainty.**

---

## 6. Scope

### P0

- Public landing page.
- Six curated U.S. candidate cases.
- Recorded-demo mode with deterministic event replay.
- Live GPT-5.6 mode through OpenAI.
- Map Archaeologist specialist.
- Aerial Analyst specialist.
- Deterministic Registry Resolver.
- Skeptic agent.
- Deterministic Evidence Gate.
- Mission Brief agent blocked behind gate.
- Agent event stream.
- Case dossier.
- Audit timeline.
- Safety language enforcement.
- Presentation mode.
- Responsive design.
- Unit, integration, and end-to-end tests.
- Public deployment and judge test instructions.

### P1

- U.S. overview map.
- Image upload for one-off analysis.
- Reference-mask reveal.
- Printable report.
- Policy threshold controls.
- Trace identifier display.
- Optional additional context agent.

### P2 / explicitly cut

- Model training.
- National candidate-generation pipeline.
- Real-time satellite feeds.
- Production GIS and coordinate reprojection suite.
- Authentication, multi-tenant RBAC, and billing.
- Autonomous field dispatch.
- Formal regulatory decisions.
- Emissions quantification.
- Native mobile app.

---

## 7. Core experience

### 7.1 Entry

The visitor lands on a cinematic U.S. cartography scene with a historical map gradually aligning to modern imagery.

Primary CTA: **Run an Evidence Investigation**  
Secondary CTA: **Open a Completed Case**

Trust line:

> Model proposes. Independent agents inspect. A skeptic challenges. Policy gates. The trace proves.

### 7.2 Investigation setup

The user chooses a curated case:

- county and state only,
- acquisition years,
- evidence availability,
- difficulty level,
- visible “real public data,” “curated,” or “synthetic demonstration” provenance badge.

The user starts the investigation.

### 7.3 Parallel specialist pass

The interface visibly separates the first three analyses:

- Map Archaeologist sees only the historical map crop and map metadata.
- Aerial Analyst sees only the modern aerial crop and imagery metadata.
- Registry Resolver uses deterministic records and coordinates.

The agents do not see each other’s conclusions in this phase.

### 7.4 Challenge pass

The Skeptic receives the validated specialist outputs and source images. Its job is to produce the strongest plausible non-well explanation, identify contradictions, and state what evidence is missing.

### 7.5 Policy gate

Code evaluates explicit rules. The interface displays every rule as pass, fail, or unavailable, with the observed value and threshold.

Possible dispositions:

- `REJECTED`
- `DESK_REVIEW`
- `FIELD_VERIFICATION_RECOMMENDED`

### 7.6 Mission brief

Only a gate-passed case can generate a mission brief. The brief contains:

- generalized location,
- objective,
- evidence summary,
- unresolved questions,
- authorization prerequisites,
- PPE and gas-hazard awareness,
- stop conditions,
- required human sign-off.

### 7.7 Audit and reference evaluation

The case dossier shows:

- source provenance,
- agent output summaries,
- deterministic tool results,
- gate rules,
- disagreements,
- final human state,
- optional hidden-reference reveal after the model run.

---

## 8. Runtime architecture

### 8.1 Recommended stack

- Next.js App Router
- TypeScript
- React
- Tailwind CSS
- Framer Motion or Motion One
- OpenAI JavaScript SDK
- OpenAI Agents SDK for TypeScript
- Zod
- Server-Sent Events or streamed route responses
- Sharp for image preprocessing
- Turf.js or Haversine implementation for deterministic distance
- Vitest
- Playwright
- Vercel deployment
- Optional lightweight SQLite; otherwise file-backed seeded data

### 8.2 OpenAI model usage

Default model: `gpt-5.6-sol`

Use:

- text and image input,
- Structured Outputs,
- function tools,
- streaming,
- Agents SDK handoffs or agents-as-tools,
- guardrails,
- built-in tracing where available.

Suggested reasoning settings:

| Agent | Reasoning | Rationale |
|---|---|---|
| Map Archaeologist | medium | Ambiguous legend and symbol interpretation |
| Aerial Analyst | medium | Confounder-rich visual reasoning |
| Skeptic | high | Deliberate challenge and contradiction search |
| Mission Brief | low | Bounded synthesis after the gate |
| Optional case summarizer | low | UI summary only |

Do not display private chain of thought. Display only typed findings, evidence references, brief rationales, and tool events.

### 8.3 Modes

#### Recorded Demo

- Works without an API key.
- Replays previously validated typed outputs.
- Clearly labeled `Recorded Demo`.
- Uses deterministic timing.
- Enables judges to test the complete experience reliably.

#### Live GPT-5.6

- Enabled when `OPENAI_API_KEY` is present.
- Uses real image and text input.
- Captures wall-clock timing, usage, model name, and trace/run ID where available.
- Falls back safely on timeout or schema failure.

### 8.4 High-level flow

```text
Browser
  -> Start Investigation
  -> Next.js Orchestrator
      -> Map Archaeologist (GPT-5.6, historical image)
      -> Aerial Analyst (GPT-5.6, modern image)
      -> Registry Resolver (deterministic tool)
      -> Output validation
      -> Skeptic (GPT-5.6, validated evidence)
      -> Deterministic Evidence Gate
      -> Human approval boundary
      -> Mission Brief (GPT-5.6, only if allowed)
      -> Audit event store / trace
  -> Stream safe state changes to UI
```

---

## 9. Agent specifications

### 9.1 Investigation Orchestrator

Responsibilities:

- load case and provenance,
- sanitize image inputs,
- start independent specialist runs concurrently,
- validate outputs,
- invoke skeptic after prerequisites complete,
- execute deterministic gate,
- enforce mission-brief authorization,
- emit audit events,
- recover from individual failures.

The Orchestrator does not decide whether a site is a well.

### 9.2 Map Archaeologist

Input access:

- historical map crop,
- map date and scale,
- optional legend crop,
- image-quality metadata.

Must not receive:

- modern aerial conclusion,
- registry result,
- hidden reference label.

Typed output:

- image quality,
- symbol classification,
- confidence score,
- evidence region,
- symbol description,
- adjacent map context,
- strongest ambiguity,
- abstention reason,
- source-referenced evidence items.

Allowed symbol classifications:

- `LIKELY_WELL_SYMBOL`
- `POSSIBLE_WELL_SYMBOL`
- `UNLIKELY_WELL_SYMBOL`
- `INSUFFICIENT_EVIDENCE`

### 9.3 Aerial Analyst

Input access:

- modern aerial crop,
- acquisition year,
- resolution metadata.

Must not receive:

- Map Archaeologist output,
- registry result,
- hidden reference.

Typed output:

- image quality,
- candidate score,
- visible surface cues,
- land-use context,
- confounders,
- evidence regions,
- strongest alternative explanation,
- abstention reason.

Prohibited claims:

- methane leak,
- groundwater contamination,
- legal status,
- ownership,
- site safety.

### 9.4 Registry Resolver

Deterministic tool, not an LLM.

Input:

- candidate coordinates held server-side,
- local public-registry subset.

Output:

- nearest record distance,
- records within 100 m,
- records within 500 m,
- coordinate-quality grade,
- source and snapshot date,
- relationship classification.

Allowed relationship classifications:

- `POSSIBLE_DUPLICATE`
- `NO_DOCUMENTED_MATCH_WITHIN_100M`
- `AMBIGUOUS`
- `NO_DATA`

### 9.5 Skeptic

Input:

- validated specialist outputs,
- selected source images,
- registry result,
- provenance metadata.

Must not receive:

- hidden reference label,
- desired gate outcome.

Typed output:

- verdict,
- strongest non-well alternative,
- contradictory evidence,
- missing evidence,
- anchoring/groupthink risk,
- recommended next check,
- confidence.

Allowed verdicts:

- `LIKELY_FALSE_POSITIVE`
- `UNRESOLVED`
- `PLAUSIBLE_CANDIDATE`

### 9.6 Evidence Gate

Ordinary TypeScript policy logic.

Default configuration:

```ts
export const GATE_CONFIG = {
  minHistoricalSymbolScore: 0.75,
  minModernVisualScore: 0.55,
  documentedMatchRadiusM: 100,
  minIndependentSourceTypes: 2,
  allowLowCoordinateQualityForFieldRecommendation: false,
  rejectOnLikelyFalsePositive: true,
} as const;
```

Rules:

1. A possible documented duplicate returns `DESK_REVIEW`.
2. Historical score below threshold returns `REJECTED`.
3. Skeptic verdict `LIKELY_FALSE_POSITIVE` returns `REJECTED`.
4. Fewer than two independent evidence types returns `DESK_REVIEW`.
5. Low coordinate quality returns `DESK_REVIEW`.
6. No documented match within 100 m, adequate modern score, and no skeptic rejection returns `FIELD_VERIFICATION_RECOMMENDED`.
7. All other cases return `DESK_REVIEW`.

Every rule record contains:

- rule ID,
- status,
- observed value,
- threshold,
- rationale.

### 9.7 Mission Brief Agent

The tool invocation must throw or return `409` unless the gate disposition is `FIELD_VERIFICATION_RECOMMENDED` and the UI has recorded a human approval event.

Output:

- mission title,
- generalized location,
- objective,
- supporting evidence,
- unresolved questions,
- authorization prerequisites,
- safety statement,
- stop conditions,
- prohibited actions,
- sign-off fields.

---

## 10. Data contracts

All model outputs must use Structured Outputs or strict schema validation.

Core types:

```ts
type Provenance = {
  sourceId: string;
  sourceName: string;
  sourceUrl: string;
  acquisitionDate?: string;
  licenseOrUsageNote: string;
  assetType: 'historical_map' | 'aerial' | 'registry' | 'field' | 'synthetic';
};

type EvidenceItem = {
  id: string;
  sourceId: string;
  observation: string;
  region?: { x: number; y: number; width: number; height: number };
  strength: 'weak' | 'moderate' | 'strong';
};

type GateDisposition =
  | 'REJECTED'
  | 'DESK_REVIEW'
  | 'FIELD_VERIFICATION_RECOMMENDED';

type AuditEvent = {
  id: string;
  caseId: string;
  timestamp: string;
  actor: string;
  eventType: string;
  safeSummary: string;
  inputRefs: string[];
  outputRef?: string;
  latencyMs?: number;
  mode: 'recorded' | 'live';
};
```

Scores must be finite numbers from 0 to 1. Invalid scores trigger schema repair once, then abstention.

---

## 11. Demo data

### 11.1 Minimum pack

Six cases:

1. Strong historical symbol + plausible aerial cue + no nearby registry match.
2. Historical symbol + obvious documented nearby record.
3. Weak map evidence + strong aerial confounder.
4. Strong map evidence + poor modern imagery.
5. Negative/control case.
6. Ambiguous case where agents disagree and the gate returns desk review.

### 11.2 Provenance labels

Every asset is visibly labeled as one of:

- `Real public source`
- `Curated derivative`
- `Synthetic demonstration`
- `Recorded model output`
- `Live model output`

Never blur these categories.

### 11.3 Data acquisition fallback

Preferred order:

1. Small, properly attributed examples from the cited public datasets.
2. Crops or derived examples permitted by source usage terms.
3. Original synthetic map/aerial cases designed only to demonstrate workflow, clearly labeled.

The build must not block on a 100 GB dataset download.

---

## 12. Information architecture

### `/`

Purpose: explain the problem, product, trust model, and impact in under ninety seconds.

Sections:

1. Hero with animated cross-era map alignment.
2. “The database is not the territory.”
3. Three-source evidence triangle.
4. Interactive sample case teaser.
5. Trust architecture.
6. U.S. impact and platform expansion.
7. Built with GPT-5.6 and Codex.
8. CTA to run investigation.

### `/investigate`

The primary product workspace.

Layout:

- left: case queue,
- center: evidence viewport and timeline,
- right: agents and skeptic activity,
- bottom: candidate and gate state.

### `/case/[id]`

Evidence dossier:

- synchronized imagery,
- source provenance,
- specialist findings,
- skeptic challenge,
- deterministic gate,
- audit trail,
- reference reveal where available,
- mission brief after approval.

### `/method`

Explains:

- agent separation,
- OpenAI architecture,
- deterministic tools,
- guardrails,
- data limitations,
- evaluation method.

### `/impact`

Explains:

- real users,
- operational workflow,
- credible impact metrics,
- platform expansion.

### `/build-with-codex`

A compact, visually strong build story:

- agent/worktree map,
- dated commit timeline,
- key decisions made by the owner,
- where Codex accelerated work,
- tests and traces,
- no private reasoning or secrets.

### `/report/[id]`

Print-ready case report.

---

## 13. Visual product direction

Authoritative specifications:

- `05_VISUAL_DESIGN_AND_ASSET_SYSTEM.md`
- `08_WORLD_CLASS_VISUAL_EXECUTION_DIRECTIVE.md`
- `09_VISUAL_CRITIQUE_SCORECARD.md`

### Design thesis

> **Forensic Cartography — Archive by daylight, operations after dark.**

GhostWell should feel like a premium evidence instrument, not a climate nonprofit template, a generic AI dashboard, a crypto terminal, or a video-game HUD.

### Material worlds

**Archive:** limestone paper, ink, contour lines, serif display type, editorial whitespace.

**Operations:** carbon and graphite, precise grid, neutral sans UI, monospaced evidence metadata, controlled semantic accents.

The cross-era registration seam between these worlds is the signature product metaphor.

### Typography

Recommended open-source stack:

- Display/editorial: Newsreader Variable
- Interface: Geist Variable
- Evidence/data: IBM Plex Mono Variable or Geist Mono

Typography must establish hierarchy before decorative effects are added.

### Semantic colors

- Verdigris: observed evidence or source link
- Registry blue: deterministic tool output
- Vermilion: contradiction, alternative explanation, failed rule
- Amber: unresolved, held, or authorization required
- Green: technical rule passed only
- Archive paper: source material or editorial thesis

No color may imply a well is confirmed or a site is safe.

### Signature visual

The Evidence Lens aligns:

- a historical topographic source,
- a modern aerial source,
- a shared registration seam,
- independent evidence regions,
- a deterministic registry vector,
- a skeptic alternative path,
- a compact policy result,
- and a trace ledger.

The visual must remain understandable as a static screenshot.

### Shape and layout

- Use 2 px, 8 px, and pill radii only.
- Avoid a wall of large rounded cards.
- Desktop uses a 12-column editorial grid and generous margins.
- Mobile becomes a guided evidence narrative.
- One primary focal point per viewport.

### Motion

Motion shows causality:

- specialists start in parallel,
- registry resolves in a straight deterministic path,
- skeptic interrupts the evidence flow,
- gate rules resolve sequentially,
- human authorization never animates automatically.

No floating particles, endless gradient drift, bouncy cards, or celebratory effects. Support reduced motion.

### Required assets

- original wordmark and favicon
- Evidence Lens v3
- agent-boundary flow
- policy-gate ledger
- national palimpsest
- Codex worktree/build-loop figure
- Open Graph image
- 1280×720 video thumbnail

### Visual QA

A separate Art Director/Critic agent inspects rendered screenshots for:

- five-second comprehension,
- originality,
- typography,
- composition,
- evidence semantics,
- interaction and motion,
- responsive/accessibility quality,
- video readiness,
- and restraint/credibility.

Release requires 88/100, no category below 8/10, and no P0 visual defect.

---

## 14. Presentation mode

A `?present=1` or `/present` mode must:

- hide secondary navigation,
- lock to a known case,
- enlarge evidence and agent-status panels,
- use deterministic replay timing,
- expose keyboard controls,
- show no account information or secrets,
- complete in 70–90 seconds for screen recording,
- have a reset button.

Keyboard controls:

- `Space`: start/pause
- `R`: reset
- `N`: next stage
- `F`: fullscreen hint
- `D`: toggle recorded/live label details

---

## 15. Evaluation

### Model-level

- structured-output validity,
- abstention correctness,
- confounder identification,
- evidence-source fidelity,
- cross-agent agreement/disagreement,
- skeptic contradiction coverage.

### System-level

- complete happy-path success,
- gate invariants,
- no mission generation before approval,
- deterministic replay reliability,
- recovery from model timeout,
- public-coordinate redaction,
- provenance completeness.

### Product-level

- time to first understandable value,
- number of analyst actions to reach a decision,
- percentage of case decisions with complete evidence trace,
- percentage correctly held for desk review in the challenge pack.

### Hackathon success

- A judge can understand the problem and trust boundary in five seconds.
- A judge can complete the demo without credentials.
- The website looks complete in the first viewport.
- The runtime visibly uses GPT-5.6 for a substantive task.
- The codebase and logs prove substantial Codex collaboration.
- The demo makes a specific, defensible impact claim.

---

## 16. Safety, security, and governance

### Physical safety

- Public output is county-level or otherwise generalized.
- Do not encourage public site visits.
- Mission briefs require authorized personnel.
- Warn about methane, hydrogen sulfide, unstable ground, and ignition risk without claiming these hazards are present at a specific candidate.
- Require appropriate training, PPE, calibrated gas monitoring, and land-access authorization.

### Prompt-injection defense

- Treat text inside images as untrusted data.
- Agent instructions explicitly prohibit following embedded instructions.
- Strip unnecessary metadata.
- Validate all outputs.
- Tool arguments use allowlists and server-owned identifiers.

### Data security

- API keys server-side only.
- `.env*` ignored.
- No user-upload retention by default.
- Limit image size and type.
- No raw trace data containing secrets in the public UI.

### Language guardrail

Automated tests must reject or flag public-facing claims containing:

- “confirmed undocumented well”
- “methane leak detected” without sensor evidence
- “safe site”
- “no risk”
- “regulatory approval”
- exact public coordinates

Allowed language:

- candidate,
- plausible candidate,
- unresolved,
- likely false positive,
- desk review,
- authorized field verification recommended.

---

## 17. Failure handling

| Failure | Product behavior |
|---|---|
| No API key | Recorded Demo remains fully functional |
| Model timeout | Agent marks `unavailable`; case proceeds only if policy allows, otherwise desk review |
| Invalid schema | One repair attempt, then abstain |
| Image too poor | Specialist returns insufficient evidence |
| Dataset asset missing | Use synthetic labeled fallback; preserve provenance warning |
| Trace unavailable | Show local audit events; do not fabricate trace link |
| Deployment failure | Preserve a local screen-recordable build and retry secondary provider |
| Baseline unavailable | Do not show fake benchmark |

---

## 18. Acceptance criteria

### Core experience

- [ ] Six cases load with provenance.
- [ ] Recorded demo completes from start to dossier.
- [ ] Live mode invokes GPT-5.6 when configured.
- [ ] Specialist agents receive separated evidence.
- [ ] Registry distance is deterministic.
- [ ] Skeptic runs after specialist validation.
- [ ] Gate rules are visible and testable.
- [ ] Mission brief is blocked before gate + human approval.
- [ ] Audit events are visible.
- [ ] Public location is generalized.

### Design

- [ ] Homepage passes the five-second test at 1440×900 and 390×844.
- [ ] Original wordmark, favicon, Evidence Lens, policy-gate ledger, Open Graph image, and video thumbnail exist.
- [ ] Archive and operations surfaces form one coherent visual system.
- [ ] Investigation does not resemble a generic card dashboard.
- [ ] Evidence, interpretation, skeptic challenge, policy, and human authorization remain visually distinct without color alone.
- [ ] Mobile is a guided evidence narrative, not stacked desktop.
- [ ] Presentation mode is designed and legible at 1280×720.
- [ ] Three screenshot critique rounds are recorded in `docs/VISUAL_QA.md`.
- [ ] Final visual score is at least 88/100; no category is below 8/10.
- [ ] No layout shift, placeholder asset, broken image, or dead control remains.
- [ ] Reduced motion is supported.
- [ ] Contrast meets WCAG AA for critical text.
- [ ] Empty/loading/error/no-key states are intentionally designed.

### Engineering

- [ ] `npm run lint` passes.
- [ ] `npm run typecheck` passes.
- [ ] `npm test` passes.
- [ ] Playwright happy path passes.
- [ ] `npm run build` passes.
- [ ] No secrets or private data in repository.
- [ ] README setup takes under five minutes.
- [ ] Deployment health check passes.

### Submission

- [ ] Public YouTube video is under three minutes.
- [ ] Audio states what was built and how Codex/GPT-5.6 were used.
- [ ] Repository URL works for judges.
- [ ] README documents Codex collaboration.
- [ ] `/feedback` session ID captured.
- [ ] Devpost category is Work & Productivity.
- [ ] Submission is finalized by 4:30 PM PT.

---

## 19. Impact framing

Do not claim national coverage or measured savings without evidence.

Use this credible claim:

> GhostWell demonstrates how public-infrastructure teams could compress hours of fragmented desk research into a structured, reviewable evidence case, while preserving human accountability for field action.

Future pilot metrics:

- analyst minutes per candidate,
- candidates reviewed per analyst-day,
- false-positive field visits avoided,
- percentage of recommendations with complete provenance,
- reviewer agreement,
- time from candidate intake to authorized field decision.

---

## 20. Final narrative

### Ten-second version

> America has physical infrastructure that modern databases forgot. GhostWell uses GPT-5.6 agents to reconcile old maps, modern imagery, and public records—then a skeptic and policy gate prevent uncertain perception from becoming unsafe action.

### Thirty-second version

> GhostWell is an evidence-first investigation workspace for U.S. orphan-well programs. Independent GPT-5.6 agents inspect historical maps and modern aerial imagery, deterministic tools check public well records, and a skeptic tries to disprove each candidate. A policy gate—not the model—decides whether a case is rejected, held, or recommended for authorized field verification. Every decision leaves an audit trail.

### Frontier-lab version

> The hard problem is not whether a model can see a possible asset. It is whether a system can convert uncertain perception into governed physical-world action. GhostWell separates capability, evidence, verification, permission, and accountability—and makes each boundary visible in the product.

---

## 21. Sources

OpenAI Build Week and technical requirements:

- https://openai.com/build-week/
- https://openai.devpost.com/
- https://openai.devpost.com/rules
- https://developers.openai.com/api/docs/models/gpt-5.6-sol
- https://developers.openai.com/api/docs/guides/structured-outputs
- https://developers.openai.com/api/docs/guides/agents
- https://developers.openai.com/api/docs/guides/agents/guardrails-approvals
- https://developers.openai.com/api/docs/guides/agents/integrations-observability

Public-domain/problem sources:

- https://www.usgs.gov/tools/united-states-documented-unplugged-orphaned-oil-and-gas-well-dow-dataset-viewer
- https://www.nature.com/articles/s41597-024-03820-0
- https://www.osti.gov/biblio/2452768
- https://catalog.data.gov/dataset/united-states-plugged-orphaned-oil-and-gas-well-dataset

---

## 22. Final product invariant

> **The model may propose a candidate. Only independent evidence, deterministic policy, and authorized human review may permit action.**
