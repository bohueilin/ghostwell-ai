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
