# GhostWell AI Design Rationale

## Design thesis

GhostWell uses **Forensic Cartography: archive by daylight, operations after dark**. The landing, dossier, method, and impact surfaces use an archival limestone material; investigation, presentation, and build surfaces use a carbon operations field. The Evidence Lens is the registration seam between them.

The product is deliberately an evidence instrument, not a generic AI dashboard. The interface gives source material, specialist interpretation, adversarial challenge, deterministic policy, human authorization, and trace different visual structures.

## Grid and composition

- Editorial routes use a 12-column desktop grid, 24 px gutters, and a 1480 px maximum width.
- The homepage first viewport uses five columns for the thesis and seven for the Evidence Lens. It contains the wordmark, exact tagline, problem sentence, three sources, primary action, and authorization boundary without depending on scroll.
- The desktop investigation uses a bounded case index, a dominant cross-era evidence stage, and a structured reasoning rail. It is one instrument rather than three independent dashboards.
- At mobile widths, investigation becomes a five-step guided evidence sequence. The case index becomes a horizontal selector; sources, specialist outputs, Skeptic, policy, human boundary, and trace follow the reading order.
- Presentation mode is composed for 1280 × 720 with one message per stage and persistent provenance/mode context.

## Typography

- Newsreader supplies editorial thesis, report, and evidence-story hierarchy.
- Geist supplies interface and body typography.
- Geist Mono is reserved for source IDs, rule IDs, thresholds, timestamps, modes, and machine states.

Typography carries the visual hierarchy before texture or motion. Body copy is constrained to readable line lengths; uppercase is reserved for compact evidence metadata and states.

## Evidence semantics

| Meaning                       | Visual grammar                                                                     |
| ----------------------------- | ---------------------------------------------------------------------------------- |
| Source evidence               | Verdigris line or label, solid/dashed source geometry                              |
| Deterministic registry output | Straight registry-blue vector and mono values                                      |
| Specialist interpretation     | Structured finding with explicit evidence boundary and limitation                  |
| Skeptic challenge             | Vermilion interruption, broken path, alternate explanation, and disconfirming test |
| Policy                        | Mechanical six-rule ledger with observed values, thresholds, and text/icon results |
| Human authorization           | Separate amber field with a manual approval control; never a gate rule             |
| Trace                         | Ordered event ledger with state and timestamp; no hidden reasoning                 |

Green means only that a technical rule passed. It never represents site status or safety.

## Evidence Lens

The Evidence Lens aligns an abstract historical survey and current surface scene around an off-center registration seam. It includes:

1. archival contours and survey lines;
2. current generalized imagery geometry;
3. separate historical and modern evidence regions;
4. a straight deterministic registry vector;
5. a broken vermilion alternative path;
6. a compact six-rule policy preview; and
7. explicit synthetic-demonstration and perception/permission labels.

The composition remains legible as a still. Source scenes are labeled `SYNTHETIC DEMONSTRATION`; specialist results are labeled `RECORDED MODEL OUTPUT` until the Integration Supervisor wires the validated public-case pack.

## Modes and resilience states

`Recorded Demo` is visually and verbally distinct from `Live GPT-5.6`. The recorded path is described as replaying validated structured outputs. Live mode is described as analyzing selected evidence now and exposes a designed no-key state rather than fabricating activity.

Loading, empty, timeout/error, no-key, locked-reference, pre-gate, post-gate, and post-approval states are intentional surfaces. Every failure closes or preserves the policy boundary and offers a safe route back to the Recorded Demo.

## Motion and accessibility

Motion communicates causality: specialist outputs reveal before the Skeptic, the gate resolves after challenge, and human authorization occurs only from an explicit control. The UI avoids decorative loops. `prefers-reduced-motion` disables animation and shortens transitions without hiding state.

Essential copy targets WCAG AA contrast. Controls have visible focus rings, 44 px minimum targets in primary workflows, semantic headings, text/icon redundancy, useful image alternatives, keyboard operation, and overflow strategies for dense ledgers at 200% zoom.

## Shape and restraint

Functional surfaces use only 2 px, 8 px, or pill radii. Background grids and paper lines are quiet orientation devices, not decorative gradients. The system avoids glass panels, chat bubbles, confidence donuts, invented KPI tiles, stock imagery, and celebratory motion.

## Key tradeoffs

- The Agent C branch uses typed local presentational models so the complete experience can render before domain/runtime integration. Those models are intentionally isolated under `components/**` and are the replacement seam for Agent A/D public contracts.
- Exact public case IDs, locations, years, source claims, and measured outputs are not asserted by the placeholder experience. The Integration Supervisor must replace the synthetic case list with Agent D's validated six-case pack.
- The browser backend was unavailable in this agent session. Source, type, build, and server-render verification were completed here; independent screenshot critique remains an explicit Agent G/Supervisor release gate.
