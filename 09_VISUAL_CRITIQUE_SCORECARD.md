# GhostWell AI — Visual Critique Scorecard

Use this scorecard after every rendered screenshot review. The critic must cite concrete screen regions and produce an ordered fix list. A score without evidence is invalid.

## Release threshold

- **Minimum total:** 88/100
- **Minimum per category:** 8/10
- **No P0 visual defects**
- **No release based on source-code inspection alone**

---

## 1. Immediate comprehension — 10

- Product problem is understood in five seconds.
- Historical map, modern aerial imagery, and evidence reconciliation are visible.
- Primary action is obvious.
- Trust boundary is present without requiring a scroll.

## 2. Originality and art direction — 10

- Distinctive, coherent visual idea.
- Does not look like a default Tailwind, shadcn, Vercel, crypto, or AI template.
- Archive and operations materials are intentional.
- Brand mark and signature visual are memorable.

## 3. Typography and hierarchy — 10

- Clear editorial hierarchy.
- Body copy is readable and appropriately constrained.
- Mono type is reserved for evidence/data.
- No accidental weight, leading, or tracking inconsistency.

## 4. Composition and whitespace — 10

- One primary focal point per viewport.
- Content aligns to a consistent grid.
- Whitespace creates authority rather than emptiness.
- Density is appropriate to the page's job.

## 5. Evidence semantics — 10

- Evidence, interpretation, contradiction, policy, and authorization look different.
- Visual distinctions remain understandable without color.
- No confidence theater or unexplained scores.
- Source provenance is discoverable.

## 6. Interaction and motion — 10

- Motion explains sequence or causality.
- Interaction states are responsive and deliberate.
- No decorative looping distraction.
- Reduced-motion behavior remains coherent.

## 7. Product completeness — 10

- Loading, empty, error, no-key, recorded, and live states are designed.
- No dead controls or placeholder surfaces.
- Case dossier and method page feel like the same product.
- Presentation mode is intentionally composed.

## 8. Responsive and accessibility quality — 10

- Mobile is redesigned for a guided narrative.
- Keyboard focus is visible.
- Contrast and type sizes meet accessibility expectations.
- 200% zoom and narrow widths remain usable.

## 9. Video and screenshot readiness — 10

- Critical text reads at 1280×720.
- Key moments are clear in paused frames.
- Thumbnail has one idea and one strong focal point.
- No personal information, browser clutter, or tiny labels.

## 10. Restraint and credibility — 10

- Visual treatment matches the seriousness of physical infrastructure and public operations.
- Claims do not exceed evidence.
- No gratuitous sci-fi, fear imagery, or environmental catastrophe theater.
- The product feels deployable rather than conceptual.

---

## Critic output template

```md
# Visual QA Round N

## Score

| Category | Score /10 | Evidence |
|---|---:|---|
| Immediate comprehension |  |  |
| Originality and art direction |  |  |
| Typography and hierarchy |  |  |
| Composition and whitespace |  |  |
| Evidence semantics |  |  |
| Interaction and motion |  |  |
| Product completeness |  |  |
| Responsive/accessibility |  |  |
| Video readiness |  |  |
| Restraint/credibility |  |  |
| **Total** | **/100** |  |

## P0 fixes

1. Screen/region — issue — exact correction — acceptance test.

## P1 fixes

1. Screen/region — issue — exact correction — acceptance test.

## Preserve

- Elements that already work and must not regress.

## Verdict

- REJECT / CONDITIONAL PASS / PASS
```

---

## Screenshot matrix

| Screen | Desktop | 720p video | Mobile | State |
|---|---:|---:|---:|---|
| Homepage | 1440×900 | 1280×720 | 390×844 | default |
| Investigation | 1440×900 | 1280×720 | guided | initial |
| Investigation | 1440×900 | 1280×720 | guided | specialists complete |
| Investigation | 1440×900 | 1280×720 | guided | skeptic challenge |
| Investigation | 1440×900 | 1280×720 | guided | gate result |
| Case dossier | 1440×900 | key crop | 390×844 | complete |
| Presentation | — | 1280×720 | — | all seven stages |
| Error/no-key | 1440×900 | — | 390×844 | fallback |
| Video thumbnail | — | 1280×720 | — | final |

---

## Anti-template inspection

Search the rendered product for these failure patterns:

- repeated icon + title + paragraph card grids,
- huge gradient orb behind headline,
- navbar with unnecessary “Pricing” or “Sign in,”
- decorative KPI cards with invented numbers,
- chat bubbles used for structured agent outputs,
- excessive blur/backdrop-filter,
- every container using the same radius,
- empty hero with a generic dashboard screenshot,
- icons from inconsistent families,
- all sections having identical vertical rhythm,
- bland “How it works in three steps” layout,
- unearned “revolutionizing” language.

Each detected pattern must be removed or explicitly justified.
