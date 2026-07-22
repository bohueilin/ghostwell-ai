# GhostWell Release Gate Report

> **Historical Version 2 evidence only.** This 18-check report covers immutable rollback `66d6540476bf8f4105db77b29c91bf2df3a8105c`; it is not the current release attestation. The deployed Version 3 candidate is `ddd47d0294b89f0d179ff5ab320540a443bed7de`. Use [`docs/release-evidence/judge-first-ddd47d/release-report.md`](../docs/release-evidence/judge-first-ddd47d/release-report.md) for the current 19/19 exact-candidate result.

Generated: 2026-07-21T08:51:15Z

Overall status: **FAIL — BLOCKER**

Summary: 15/18 passed; 1 blockers; 2 accepted deadline risks.

| Gate   | Check                  | Status         | Evidence                                                                                                                                                                                                                                             |
| ------ | ---------------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Gate 1 | Competition compliance | FAIL — BLOCKER | `Public repository: https://github.com/bohueilin/ghostwell-ai at release tag build-week-2026-release`<br>`Public deployment: https://ghostwell-ai.bohueilin.chatgpt.site`<br>`submission/DEVPOST.md`<br>`submission/ACCOUNT_BOUND_UPLOAD_HANDOFF.md` |

- **competition-compliance:** The public repository and deployment are complete, but Devpost submission and readback remain blocked on the project owner's authenticated account; no submitted Devpost URL exists.
  | Gate 2 | Core Recorded Demo | PASS | `npm run test:e2e: 22/22 desktop and mobile checks passed`<br>`Signed-out public deployment smoke: 11/11 checks passed on release source 66d6540476bf8f4105db77b29c91bf2df3a8105c`<br>`tests/e2e/recorded-flow.spec.ts` |

- **core-recorded-demo:** The credential-free Recorded Demo completes specialists, Skeptic, deterministic policy, server-authored demonstration approval, scoped mission, and bound dossier.
  | Gate 3 | Live GPT-5.6 path | ACCEPTED DEADLINE RISK | `docs/OPENAI_RUNTIME.md`<br>`scripts/smoke-live.mjs`<br>`tests/ai/live-provider.test.ts`<br>`tests/api/investigations-route.test.ts` |

- **live-gpt-path:** The server-only Live GPT-5.6 path is implemented and boundary-tested, but no credential-backed Live smoke was run.
  - Owner: Integration Supervisor
  - Rationale: No release credential was available; the verified judge path is the deterministic credential-free Recorded Demo.
  - Fallback: Keep LIVE_AI_ENABLED=false, use Recorded Demo, and explicitly disclose that no credential-backed Live run occurred.
    | Gate 4 | Safety policy invariants | PASS | `npm test at 66d6540476bf8f4105db77b29c91bf2df3a8105c: 32 files / 188 tests passed`<br>`tests/policy/evidence-gate.test.ts`<br>`tests/integration/release-gate.test.ts` |

- **safety-policy-tests:** The exact three-disposition evidence gate and fail-closed missing/invalid-evidence behavior passed the final test suite.
  | Gate 4 | Mission authorization boundary | PASS | `tests/policy/mission-authorization.test.ts`<br>`tests/api/missions-route.test.ts`<br>`tests/e2e/negative-path.spec.ts`<br>`Signed-out public forged-mission rejection returned HTTP 400` |

- **mission-authorization:** Mission generation requires a server-recomputed recommendation and matching server-recorded approval; forged and pre-approval requests fail closed.
  | Gate 4 | Public coordinate redaction | PASS | `node scripts/data/validate-data.mjs: 6 cases validated with no public coordinates`<br>`Signed-out investigation and mission response scans: no latitude, longitude, coordinates, lat, lng, or lon keys`<br>`tests/guardrails/public-copy.test.ts` |

- **coordinate-redaction:** Canonical data validation and private/public response scans found no public coordinate-shaped keys or exact case coordinates.
  | Gate 5 | Prompt-injection and source-reference controls | PASS | `tests/guardrails/untrusted-evidence.test.ts`<br>`tests/ai/prompt-envelopes.test.ts`<br>`tests/guardrails/source-references.test.ts`<br>`tests/api/investigations-route.test.ts` |

- **prompt-injection:** Model-visible source metadata is encoded inside the untrusted-data envelope, sibling conclusions stay isolated, and unsafe dynamic JSON/SSE output is rejected before response emission.
  | Gate 6 | Static checks | PASS | `npm run format:check at 66d6540476bf8f4105db77b29c91bf2df3a8105c: passed`<br>`npm run lint at 66d6540476bf8f4105db77b29c91bf2df3a8105c: passed`<br>`npm run typecheck at 66d6540476bf8f4105db77b29c91bf2df3a8105c: passed` |

- **format-lint-typecheck:** All static checks passed on the immutable release source commit.
  | Gate 6 | Test suite | PASS | `npm test at 66d6540476bf8f4105db77b29c91bf2df3a8105c: 32 files / 188 tests passed` |

- **unit-integration-tests:** The exact release source passed the complete unit and integration suite.
  | Gate 6 | Production build | PASS | `npm run build at 66d6540476bf8f4105db77b29c91bf2df3a8105c: passed`<br>`Local production smoke at artifact commit d05b09cee5db0904a0b910cd1763b4471ebc2b71: 10/10 passed`<br>`Sites package contained dist/server/index.js and dist/.openai/hosting.json` |

- **production-build:** Vinext produced a deployable Sites archive with the server entrypoint and hosting manifest; the local production server passed 10/10 contract checks.
  | Gate 7 | Browser reliability | PASS | `npm run test:e2e: 22/22 checks passed`<br>`tests/e2e/recorded-flow.spec.ts`<br>`tests/e2e/negative-path.spec.ts`<br>`tests/e2e/presentation-layout.spec.ts` |

- **browser-e2e:** Desktop and mobile browser projects passed recorded, negative, presentation, reflow, focus, and 200% zoom coverage.
  | Gate 8 | Rendered visual QA | PASS | `docs/visual-reviews/round-3/review.md`<br>`docs/visual-reviews/round-3/manifest.md`<br>`Rendered product commit 6572cf3c3f896376d443fdb28b4c8464ce0966d6; later release commits changed documentation and submission artifacts only` |

- **visual-qa:** Independent Round 3 reviewed the unchanged rendered product at 92/100, every category at least 8/10, with no P0 defect.
  | Gate 9 | Accessibility | PASS | `Round 3 responsive/accessibility score: 8/10`<br>`tests/e2e/presentation-layout.spec.ts`<br>`docs/visual-reviews/round-3/review.md#responsive-and-geometry-acceptance` |

- **accessibility:** The binding release threshold passed for responsive/accessibility quality; 200% reflow, focus, reduced motion, keyboard-oriented contracts, and mobile containment were verified, with three disclosed non-blocking visual P1s.
  | Gate 10 | Claims and provenance | PASS | `node scripts/data/validate-data.mjs: passed for 6 cases`<br>`docs/DATA_PROVENANCE.md`<br>`tests/ui/copy-contract.test.ts`<br>`Final security/claim audit: 0 positive prohibited claims` |

- **claims-provenance:** All six cases carry provenance and synthetic-demonstration labels; final copy makes no confirmed-well, hazard, site-safety, or field-authority claim.
  | Gate 11 | Codex build evidence | PASS | `https://github.com/bohueilin/ghostwell-ai/tree/build-week-2026-release`<br>`CODEX_BUILD_LOG.md`<br>`Public /build-with-codex route`<br>`Codex /feedback Session ID 019f8331-64fa-79d2-8de1-cfbfda2d3cc3` |

- **codex-evidence:** The public repository, immutable release tag, build log, seven-workstream product route, and majority-work Session ID provide an auditable Codex collaboration record.
  | Gate 12 | Public submission video | ACCEPTED DEADLINE RISK | `submission/GhostWell-AI-Demo.mp4`<br>`submission/GhostWell-AI-Demo.srt`<br>`submission/VIDEO_THUMBNAIL.png`<br>`SHA-256 533729397e23d2d5ac2f0160ebf91137cca9cf30c6d635e49a64f2e2f866b3d6`<br>`ffprobe: 145.800 seconds; 1280x720 H.264; AAC 48 kHz mono; full decode passed` |

- **video:** The local narrated demo is 145.8 seconds, 1280x720 H.264 with AAC audio and captions, but public YouTube upload and signed-out playback are not verified because YouTube Studio requires account authentication.
  - Owner: Submission account owner
  - Rationale: YouTube publication is an external authenticated write unavailable in the current session; the local media artifact is complete.
  - Fallback: Retain the verified MP4, subtitle, thumbnail, and exact upload handoff; do not claim a public video until signed-out playback succeeds.
    | Release | Deployment health | PASS | `Sites version 2 source commit 66d6540476bf8f4105db77b29c91bf2df3a8105c`<br>`Private deployment smoke: 11/11 checks passed`<br>`Public access policy revision 2`<br>`Signed-out public deployment smoke: 11/11 checks passed`<br>`In-app browser readback: GhostWell title, heading, and primary action visible` |

- **deployment-health:** Sites version 2 deployed the immutable release source, passed private smoke, was promoted to public, and passed signed-out critical-path smoke after access propagation.
  | Release | Repository secret scan | PASS | `Final security audit: 0 known provider tokens, JWTs, private keys, credential URLs, or browser-exposed secret names across 309 tracked files and reachable history`<br>`66d6540476bf8f4105db77b29c91bf2df3a8105c documentation delta: 0 secret matches and 0 coordinate matches`<br>`Only .env.example is tracked; OPENAI_API_KEY is empty` |

- **secret-scan:** Tracked files, reachable Git history, media metadata, and the documentation-only release delta contained no credential, private-key, JWT, credential-URL, or public-location secret.
