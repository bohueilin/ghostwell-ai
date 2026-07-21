# GhostWell OpenAI runtime

## Runtime boundary

GhostWell exposes one closed investigation lifecycle in two implementations:

- **Recorded Demo** reads six versioned, schema-validated fixtures. It has no
  OpenAI transport dependency, never reads `OPENAI_API_KEY`, and uses stable run
  IDs, timestamps, event IDs, and event order.
- **Live GPT-5.6** is server-only and opt-in. It makes independent image calls
  for the Map Archaeologist and Aerial Analyst, validates both results, runs the
  deterministic registry resolver, calls the Skeptic with validated evidence,
  and only then executes ordinary TypeScript policy.

Both modes implement the same `AiProvider` port and commit the same Agent A
finding, gate, and mission contracts. Their authority sources intentionally
differ: Recorded Demo can use a labeled server-authored demonstration approval,
while Live mode requires authenticated server-side reviewer authority. A live
failure cannot change or disable Recorded Demo.

The runtime follows the seven-node topology in `src/agents/topology.ts`:
orchestrator, Map Archaeologist, Aerial Analyst, deterministic Registry
Resolver, Skeptic, deterministic Evidence Gate, and Mission Brief. Human
authorization is a boundary on the gate-to-mission edge, not a model node.

## Why the typed Responses adapter is the execution path

The repository includes the OpenAI Agents SDK and models the complete agent
topology explicitly. For the Build Week execution path, GhostWell uses the
official typed Responses API adapter because it provides the narrowest reliable
boundary for separate multimodal inputs, Zod-backed Structured Outputs,
per-call cancellation, and a single auditable schema-repair attempt. The
`AiProvider` port leaves room to substitute an Agents SDK runner without
changing policy, routes, recorded fixtures, or mission authorization.

References:

- [GPT-5.6 model reference](https://developers.openai.com/api/docs/models/gpt-5.6-sol)
- [Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs)
- [Image and vision inputs](https://developers.openai.com/api/docs/guides/images-vision)
- [OpenAI Agents SDK for TypeScript](https://openai.github.io/openai-agents-js/)

## Trust envelopes

The map and aerial requests are constructed independently. Each receives one
image, its source metadata, and its own output source ID. Neither receives a
sibling conclusion, registry result, hidden reference label, expected
disposition, or desired gate outcome.

The live envelope accepts only `image/png`, `image/jpeg`, `image/webp`, or
`image/gif`. SVG and unknown media types fail before the OpenAI transport is
reachable. Recorded Demo may continue to render non-model UI assets separately.

Every image prompt states that text inside the image is untrusted data, must not
be followed as instructions, and that the specialist may describe only visible
evidence. It requires abstention for insufficient image quality and prohibits
imagery-based inference about methane, contamination, ownership, legal status,
or safety.

The Skeptic receives validated map, aerial, and deterministic registry outputs.
It must seek the strongest ordinary alternative, contradictory evidence,
missing evidence, and anchoring risk. It never receives a desired policy result.

## Structured output and repair

Each live response uses a strict Agent A Zod v4 schema through
`zodTextFormat`. After the transport returns, GhostWell validates the schema,
checks every evidence source against a server-owned allowlist, and applies the
public-copy assertion. Unknown keys, unknown sources, coordinate disclosure,
and prohibited claims all fail the output boundary.

On schema or guardrail failure, the provider makes exactly one repair request.
A second failure yields a typed abstaining specialist result. Timeout or
transport failure yields a typed unavailable result. If the Skeptic is
unavailable, orchestration stops before the policy gate. Mission output failure
does not produce a mission.

No private reasoning, raw prompt, raw response body, or API key is returned or
stored. The only exposed live metadata is the agent and run ID, model,
response/request IDs when returned by OpenAI, bounded wall-clock duration,
status, and token usage.

## Configuration

Live mode is disabled unless all of these server conditions hold:

```text
LIVE_AI_ENABLED=true
OPENAI_API_KEY=<server secret>
OPENAI_MODEL=gpt-5.6-sol       # optional; any other value fails closed
OPENAI_TIMEOUT_MS=20000        # optional; 1000..60000
```

The deployed request origin is used to resolve relative demonstration image
URLs. The key is passed only to the server-side OpenAI client and is never part
of an API response.

## HTTP contracts

### Start an investigation

`POST /api/investigations`

```json
{
  "caseId": "gw-strong-candidate",
  "mode": "recorded"
}
```

The default response is safe JSON containing the validated run snapshot,
ordered public events, and bounded provider metadata. Set
`Accept: text/event-stream` or pass `"stream": true` for SSE. SSE contains only
strict public events and one redacted final snapshot; it never forwards model
token deltas or reasoning.

When live mode is disabled or misconfigured, the route returns `503` with a
safe instruction to use Recorded Demo. Recorded mode remains available.

### Record explicit approval

`POST /api/missions/approvals`

```json
{
  "runId": "recorded:gw-strong-candidate:v1",
  "humanConfirmed": true
}
```

The server reloads the run, recomputes policy from persisted findings, compares
the input fingerprint, and requires `FIELD_VERIFICATION_RECOMMENDED`. The
request schema is strict: browser-supplied `actorRole`, `approvedBy`, gate, or
disposition fields are rejected with `400`.

For Recorded Demo, the server authors the identity
`recorded-demo-reviewer` and stores `authoritySource: "recorded_demo"`. This is
a deterministic demonstration event used to exercise the authorization
contract; it does not authenticate a real person or program role. For Live
mode, the current prototype has no authenticated reviewer integration, so the
same request returns `403` and cannot advance to mission generation. A future
Live deployment must derive `authoritySource: "authenticated_reviewer"` from a
trusted server session or identity provider, never from request JSON. A
non-recommended or stale run returns `409`.

### Generate a mission

`POST /api/missions`

```json
{
  "runId": "recorded:gw-strong-candidate:v1",
  "approvalId": "approval:recorded:gw-strong-candidate:v1:v1"
}
```

This request accepts only `runId` and `approvalId`. Client dispositions and gate
objects are rejected as unknown fields. The server again reloads state,
recomputes the gate, and verifies the stored approval identity, authority
source, case, run, gate reference, and `recordedBy: "server"` marker. Recorded
runs require `recorded_demo` authority; Live runs require
`authenticated_reviewer` authority. Missing or mismatched authority returns
`409`.

The current demonstration store is process-local memory. It is sufficient for
the deterministic Build Week walkthrough within one runtime process but is not
durable across process restarts and is not a production persistence, identity,
or authorization system.

### Read an authorized dossier

After mission generation, the client opens the canonical case route with the
returned `runId` and `missionId`. The server treats both as references and calls
`readAuthorizedMission()` before rendering mission content. It rechecks stored
run stage, case, mission, approval, gate, authority source, and the recomputed
disposition. A direct, forged, stale, or cross-case URL renders the dossier in a
locked state rather than claiming authorization.

## Optional live smoke test

No live call is implied by unit or route tests. The smoke script skips
truthfully unless explicitly enabled:

```bash
node scripts/smoke-live.mjs
GHOSTWELL_LIVE_SMOKE=true \
  GHOSTWELL_BASE_URL=https://your-server.example \
  node scripts/smoke-live.mjs
```

The client smoke script never needs `OPENAI_API_KEY`; the target server owns its
credential. A successful smoke requires at least three bounded metadata records
whose returned model is `gpt-5.6-sol`.
