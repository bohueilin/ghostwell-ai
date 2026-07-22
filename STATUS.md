# GhostWell AI Live Status

**Updated:** 2026-07-21 21:47 PDT

**Deployed candidate:** `ddd47d0294b89f0d179ff5ab320540a443bed7de`

**Immutable rollback:** `66d6540476bf8f4105db77b29c91bf2df3a8105c`

**Public Sites release:** Version 3

**Canonical repository branch:** [`main`](https://github.com/bohueilin/ghostwell-ai/tree/main)

**Current phase:** The judge-first product retrofit is deployed and its exact candidate passed every release gate. Authenticated YouTube publication and Devpost submission/readback remain account-bound actions.

**Release verdict:** **GO — retain Version 3 live; keep the immutable Version 2 baseline only as rollback. NO-GO — final competition submission until YouTube and Devpost are authenticated and read back.**

## Exact release identity

- Public product: <https://ghostwell-ai.bohueilin.chatgpt.site>
- Exact deployed source: <https://github.com/bohueilin/ghostwell-ai/commit/ddd47d0294b89f0d179ff5ab320540a443bed7de>
- Canonical judge-facing source: <https://github.com/bohueilin/ghostwell-ai/tree/main>
- Historical rollback source: <https://github.com/bohueilin/ghostwell-ai/tree/build-week-2026-release>
- Durable Version 3 evidence: [`docs/release-evidence/judge-first-ddd47d/`](docs/release-evidence/judge-first-ddd47d/)
- Codex `/feedback` Session ID: `019f8331-64fa-79d2-8de1-cfbfda2d3cc3`

The default `main` branch is the canonical judge-facing repository. The exact deployed application remains candidate `ddd47d0294b89f0d179ff5ab320540a443bed7de`; later documentation and test commits on `main` do not replace that deployment identity.

## Version 3 release proof

| Gate                            | Exact-candidate result                                                                             |
| ------------------------------- | -------------------------------------------------------------------------------------------------- |
| Closed judge-first release gate | **19/19 passed**                                                                                   |
| Evidence verification           | 21 unique hashed artifacts; 14 allowlisted commands rerun                                          |
| Format / lint / typecheck       | Passed                                                                                             |
| Unit / integration              | 38 files / 277 tests passed                                                                        |
| Browser E2E                     | 68 passed across desktop and mobile                                                                |
| Rendered routes / discovery     | 16 passed                                                                                          |
| Production build                | Passed                                                                                             |
| Signed-out candidate smoke      | Homepage, tour, worked case, health, authorization, and mission boundaries passed                  |
| Claims / coordinates / secrets  | Passed; no public coordinates, prohibited positive claims, or tracked/history secret findings      |
| Independent visual review       | Round 5: 29 captures, 92/100, no P0, two non-blocking P1 findings, no rollback-baseline regression |
| Video replacement gate          | Verified V1 retained at approved hash; no V2 MP4 exists                                            |

## Judge-first product state

- The homepage locks the problem, product definition, trust contract, truthful CTAs, synthetic disclosure, and conceptual-art label into the first viewport.
- `/present` is an eight-stage, 90-second narrative with descriptive stages, visible progress, Play/Pause, Back, Next, Restart, autoplay-safe guidance, and reduced-motion stepping.
- The direct worked case exposes the recorded evidence chain, Skeptic challenge, deterministic policy disposition, limitations, trace preview, and governed-investigation CTA without granting or implying a mission.
- Exact coordinates, authorization records, and mission details remain server-gated.
- Recorded Demo and Live mode remain visibly distinct. Live approval fails closed until trusted server-side reviewer identity exists.
- The strongest machine disposition remains exactly `FIELD_VERIFICATION_RECOMMENDED`; it is not authorization.

## Dependency-audit clarification

The package lock is byte-identical to the immutable rollback. Current audit results are:

- Full dependency tree: **18 advisories — 1 low / 9 moderate / 8 high / 0 critical**.
- `npm audit --omit=dev`: **10 advisories — 0 low / 7 moderate / 3 high / 0 critical**.
- The older two-moderate result came from the narrower `--omit=dev --omit=optional` scope; it must not be represented as the complete production-scope audit.
- High findings are inherited through optional or transitive packages. Source and worker-bundle inspection did not find the affected implementations.

Static review alone does not prove or disprove exploitability of every production path.

No `npm audit fix --force` was applied because the proposed remediation includes breaking and unreviewed changes.

## Video decision

The complete V2 production package exists: script, teleprompter, captions, shot list, description, and thumbnail. No V2 MP4 was generated because eligible natural human narration was unavailable. The verified V1 remains the release video.

Retain V1 unless a natural human-narrated V2 is materially better in a blinded comprehension comparison; do not delay submission otherwise.

## Residual risks and mitigations

1. **YouTube and Devpost remain account-bound.** Publish, submit, and verify both from the project owner's authenticated sessions before claiming competition completion.
2. **Dependency exploitability is not fully proven or disproven.** Perform package-by-package runtime reachability and upstream-remediation review in a new candidate; do not force-fix the released tree.
3. **Two non-blocking visual P1s remain at extreme reflow.** Repair the stage 2–3 overlay/source-band composition and worked-case ticker clipping only in a new candidate with repeated visual review.
4. **No credential-backed Live run was performed.** Keep Recorded Demo primary and preserve the explicit Live disclosure.
5. **No authenticated Live reviewer identity exists.** Preserve the intentional `403` boundary and never accept browser-authored identity or roles.

## Next three actions

1. Publish and signed-out verify the retained V1 video, then complete and read back Devpost.
2. Keep exact candidate `ddd47d0294b89f0d179ff5ab320540a443bed7de` live and preserve `66d6540476bf8f4105db77b29c91bf2df3a8105c` as immutable rollback.
3. Open a separate post-submission candidate for dependency remediation and the two visual P1s; repeat the full release and independent-review gates before deployment.
