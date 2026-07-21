# GhostWell AI Visual QA

**Release threshold:** 88/100 total, every category at least 8/10, no P0 defect.  
**Critic independence:** Agent G owns critique artifacts and does not edit the core UI.

## Baseline reference inspection — 2026-07-20

Inputs inspected at native resolution:

- desktop and mobile homepage reference renders,
- world-class art-direction board,
- Evidence Lens v3,
- policy-gate ledger,
- video thumbnail,
- Open Graph image,
- registration-mark SVG source.

Preserve from the references:

- asymmetric archive/operations seam,
- editorial headline scale,
- missing-registration identity,
- visually interruptive skeptic path,
- compact mechanical gate treatment,
- direct “No model can authorize field action” language.

Do not treat the reference score as a product score; no runnable interface existed at baseline.

## Screenshot matrix

| Screen                | Viewport                    | Round | Status  | Artifact |
| --------------------- | --------------------------- | ----: | ------- | -------- |
| Homepage              | 1440x900                    |     1 | Pending | —        |
| Homepage              | 390x844                     |     1 | Pending | —        |
| Investigation initial | 1440x900                    |     1 | Pending | —        |
| Specialists complete  | 1440x900                    |     2 | Pending | —        |
| Skeptic challenge     | 1440x900                    |     2 | Pending | —        |
| Gate result           | 1440x900                    |     2 | Pending | —        |
| Case dossier          | 1440x900 / 390x844          |   2/3 | Pending | —        |
| Presentation stages   | 1280x720                    |     3 | Pending | —        |
| No-key / error        | desktop / mobile            |     3 | Pending | —        |
| Video thumbnail       | 1280x720 and 320 px preview |     3 | Pending | —        |

## Round template

### Visual QA Round N

#### Score

| Category                      | Score /10 | Evidence |
| ----------------------------- | --------: | -------- |
| Immediate comprehension       |           |          |
| Originality and art direction |           |          |
| Typography and hierarchy      |           |          |
| Composition and whitespace    |           |          |
| Evidence semantics            |           |          |
| Interaction and motion        |           |          |
| Product completeness          |           |          |
| Responsive/accessibility      |           |          |
| Video readiness               |           |          |
| Restraint/credibility         |           |          |
| **Total**                     |  **/100** |          |

#### P0 fixes

1. Route + viewport + region — issue — exact correction — acceptance test.

#### P1 fixes

1. Route + viewport + region — issue — exact correction — acceptance test.

#### Preserve

- Element that works and must not regress.

#### Verdict

- REJECT / CONDITIONAL PASS / PASS
