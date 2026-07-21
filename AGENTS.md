# GhostWell AI Agent Contract

## Mission

Build the strongest judgeable OpenAI Build Week submission for GhostWell AI while preserving this invariant:

> Model proposes. Specialists inspect. A skeptic challenges. Policy gates. A human authorizes. The trace proves.

The exact strongest machine disposition is `FIELD_VERIFICATION_RECOMMENDED`. Never use “confirmed well,” claim hazards from RGB imagery, reveal exact real coordinates, or imply that a model can authorize field action.

## Sources of truth

Read these before changing behavior or UI:

1. `01_GHOSTWELL_OPENAI_BUILD_WEEK_PRD_V3.md`
2. `05_VISUAL_DESIGN_AND_ASSET_SYSTEM.md`
3. `07_RELEASE_GATES_AND_RED_TEAM.md`
4. `08_WORLD_CLASS_VISUAL_EXECUTION_DIRECTIVE.md`
5. `09_VISUAL_CRITIQUE_SCORECARD.md`

The numbered v3 package and `visuals/` are pre-existing inputs. New implementation must be distinguishable in Git history and `CODEX_BUILD_LOG.md`.

## Technical contract

- Next.js App Router semantics through the repository’s Sites-compatible Vinext runtime.
- TypeScript strict mode; do not introduce `any`.
- Recorded Demo is deterministic, credential-free, and incapable of calling OpenAI.
- Live mode is server-only, feature-flagged, schema-validated, bounded by timeout, and must never break Recorded Demo.
- Registry distance and evidence disposition are deterministic TypeScript.
- Mission generation requires a server-recomputed `FIELD_VERIFICATION_RECOMMENDED` result and an explicit human approval event.
- Public cases expose only generalized county/state locations.
- Model-visible contracts use Zod v4.
- No private chain of thought in UI, logs, fixtures, traces, or docs.

## Visual contract

- Forensic Cartography: archive by daylight, operations after dark.
- Evidence is verdigris; registry output is blue; skeptic challenge is vermilion; policy hold is amber.
- Policy must look mechanical and human authorization must remain visually separate.
- Use only 2 px, 8 px, and pill radii.
- Avoid generic AI gradients, glass-card walls, chat bubbles, confidence donuts, stock imagery, and decorative motion.
- Mobile is a guided evidence narrative, not a compressed desktop dashboard.
- Respect reduced motion, keyboard navigation, and WCAG AA for critical text.

## Path ownership

- Domain/contracts: `src/domain/**`, `src/lib/state/**`, `src/lib/audit/**`
- Runtime: `src/agents/**`, `src/server/ai/**`, `app/api/investigations/**`
- Product UI: `app/**`, `components/**`, `public/visuals/**`, `app/globals.css`
- Demo data: `data/**`, `public/demo/**`, `src/data/**`, `docs/DATA_PROVENANCE.md`
- Safety/evals: `src/policy/**`, `src/guardrails/**`, `tests/**`, `scripts/qa/**`
- Release/submission: root operational docs, `submission/**`, deployment metadata
- Visual critic: `docs/VISUAL_QA.md`, `docs/visual-reviews/**`; the critic does not edit UI code.

Agents must stay inside assigned paths unless the Integration Supervisor explicitly expands scope.

## Required verification

Run the narrowest relevant test first, then before handoff run:

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
```

If a command is temporarily unavailable during scaffold work, state that precisely; do not report it as passing.

## Handoff format

Return: status; files changed; behavior delivered; exact commands and results; screenshots when visual; assumptions; residual risks; commit SHA. Do not include private reasoning.

