# GhostWell AI Decision Log

## D-001 — Treat v3 as the approved design specification

- **Time:** 2026-07-20 22:45 PDT
- **Decision:** Do not restart ideation or wait for routine approval. The supplied v3 PRD, execution plan, visual system, release gates, and master prompt are the approved product/design specification.
- **Why:** The owner explicitly authorized autonomous execution and instructed the agent not to wait on ordinary design choices.

## D-002 — Canonical machine disposition

- **Time:** 2026-07-20 22:46 PDT
- **Decision:** Use exactly `FIELD_VERIFICATION_RECOMMENDED` in contracts, APIs, tests, recorded outputs, and product copy that names the disposition.
- **Why:** The master prompt declares this exact invariant. The earlier PRD phrase “AUTHORIZED FIELD VERIFICATION RECOMMENDED” is treated as descriptive prose, not a contract value.

## D-003 — Deployment-compatible Next.js architecture

- **Time:** 2026-07-20 22:50 PDT
- **Decision:** Use Next.js 16 App Router semantics through the Sites-compatible Vinext/Vite/Cloudflare runtime, with TypeScript and React 19.
- **Why:** It preserves the requested Next.js product model while providing an authenticated deployment route in the available environment. Vercel CLI credentials are not currently present.

## D-004 — Reliability-first runtime split

- **Time:** 2026-07-20 22:51 PDT
- **Decision:** Ship a fully deterministic Recorded Demo first. Implement live multimodal GPT-5.6 behind `LIVE_AI_ENABLED` using typed OpenAI primitives, with one schema-repair attempt and typed abstention. Recorded mode has no code path that can call OpenAI.
- **Why:** No `OPENAI_API_KEY` is currently present; judges still need a complete, reliable demo.

## D-005 — Evidence and data safety

- **Time:** 2026-07-20 22:52 PDT
- **Decision:** Use original/synthetic demonstration imagery where licensing or safe location disclosure is unclear; label every asset. Use official public datasets only for verifiable context or generalized case provenance unless a small lawful crop is confirmed.
- **Why:** A credible labeled synthetic asset is safer than fabricated provenance or actionable hazardous coordinates.

## D-006 — Git evidence boundary

- **Time:** 2026-07-20 22:53 PDT
- **Decision:** Commit the supplied planning/reference package first (`0286f72`), then keep implementation, tests, visual QA, and submission assets in dated follow-on commits on `build-week/ghostwell-main`.
- **Why:** The rules require a clear distinction between prior work and new Build Week work.

## D-007 — No database in P0

- **Time:** 2026-07-20 22:59 PDT
- **Decision:** Remove the starter D1/Drizzle sample and keep case/run state file-backed and ephemeral.
- **Why:** Authentication, persistence, and multi-user state are explicitly out of scope. The unused sample also referenced a nonexistent binding and weakened the strict type gate.

## D-008 — Treat the complete v3 gate configuration as a tested contract

- **Time:** 2026-07-20 23:16 PDT
- **Decision:** Pin the historical threshold at `0.75`, modern threshold at `0.55`, documented-match radius at `100 m`, minimum independent source types at `2`, low-coordinate field recommendation disabled, and likely-false-positive rejection enabled. Preserve the full configuration in an exact regression test.
- **Why:** A working note carried a stale `0.65` historical value. Policy thresholds are authority boundaries and must not drift silently from the authoritative v3 PRD.

## D-009 — Deploy the first real GhostWell surface, not the disposable starter

- **Time:** 2026-07-20 23:20 PDT
- **Decision:** Reserve the Sites project immediately but publish only after the first production-identity UI commit passes unit, type, build, and browser smoke checks.
- **Why:** The ninety-minute deployment gate is evidence of delivery, not a reason to expose a generic starter that could be mistaken for the product.

## D-010 — Historical narrow dependency scope (superseded)

- **Time:** 2026-07-20 23:24 PDT
- **Decision:** The original release review pinned the direct `ws` remediation and recorded two moderate findings from `npm audit --omit=dev --omit=optional`. That result excluded optional packages and is retained only as historical Version 2 evidence; it is not the complete production-scope dependency result.
- **Why:** Collapsing full-tree, `--omit=dev`, and `--omit=dev --omit=optional` counts created an ambiguous release claim. The Version 3 record supersedes it with explicit scopes.

## D-011 — Report dependency scope and reachability separately

- **Time:** 2026-07-21 21:47 PDT
- **Decision:** Report the current full tree as 18 advisories (1 low / 9 moderate / 8 high / 0 critical) and `npm audit --omit=dev` as 10 advisories (0 low / 7 moderate / 3 high / 0 critical). State separately that the high findings are optional/transitive and their affected implementations were not found in source or worker-bundle inspection.
- **Why:** Package scope is not proof of runtime exploitability. Static review alone does not prove or disprove every production path. No `npm audit fix --force` was applied because the proposed remediation includes breaking and unreviewed changes.
