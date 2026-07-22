# Round 4 Judge-First Visual Evidence Manifest

- **Reviewed application commit:** `cf28d0d2888d11da7a6af6197fea788f91b832a6`
- **Capture date:** 2026-07-21 PDT
- **Capture origin:** local Vinext production server at `http://127.0.0.1:4179`
- **Capture surface:** in-app browser for standard viewports; fresh Chromium with a 195×422 CSS-pixel viewport and device scale factor 2 for exact 200% reflow evidence
- **Before evidence:** immutable [Round 3 manifest](../round-3/manifest.md) and screenshots
- **Status:** corrected independent-review set; fresh rescore pending

## Required P0 captures

| Artifact                                                                 | Route / state                                  |        Viewport | SHA-256                                                            |
| ------------------------------------------------------------------------ | ---------------------------------------------- | --------------: | ------------------------------------------------------------------ |
| [home-desktop-1440x1000.png](home-desktop-1440x1000.png)                 | `/` default                                    |       1440×1000 | `5bfad9b55dcd9c5dd259126a9864b5b733291ad3edde5defba692f68ac564c85` |
| [home-mobile-390x844.png](home-mobile-390x844.png)                       | `/` default                                    |         390×844 | `9b9d5e51dfe990d4da1b74687a1108cb1b6a834839fd7a251c0092093e161d4d` |
| [home-reflow-195css-2x.png](home-reflow-195css-2x.png)                   | `/` exact 200% reflow                          | 195×422 CSS @2× | `d00a7fd00ae6f2053977c848d2f1eb2d266409d2ba12590603bbd04212d68e28` |
| [present-opening-1280x720.png](present-opening-1280x720.png)             | `/present` chapter 1, paused                   |        1280×720 | `81b9d76145711139b46377e07c1a5ac3a2a56619bc513dbcf5b664bfce5c9603` |
| [present-registry-1280x720.png](present-registry-1280x720.png)           | `/present` chapter 4, paused                   |        1280×720 | `1da85bc398929b442e450769a41625ad913f3e97cecdaeee9ea081b0275030c2` |
| [present-policy-1280x720.png](present-policy-1280x720.png)               | `/present` chapter 6, paused                   |        1280×720 | `09bf03baa3aa35db2598545ce56676177d588c45852685a6b0127e8687da6562` |
| [present-authorization-1280x720.png](present-authorization-1280x720.png) | `/present` chapter 7, paused                   |        1280×720 | `29759a1e5f0517b8576a42bdecb3b82624da74065f96145d218d1cffcca2a9b0` |
| [present-trace-1280x720.png](present-trace-1280x720.png)                 | `/present` chapter 8, paused                   |        1280×720 | `857b9f6bb7311f50170e7bcbe289fd976b9c04b1cf96e324b9f7ab7fa8896e4e` |
| [present-reflow-195css-2x.png](present-reflow-195css-2x.png)             | `/present` chapter 1, exact 200% reflow        | 195×422 CSS @2× | `3b6eea9a6b1f776690649c6f5ee9667aef5865ea905b389c2b306ee2b524d46b` |
| [case-desktop-1440x1000.png](case-desktop-1440x1000.png)                 | `/case/gw-strong-candidate`, signed out        |       1440×1000 | `d462d56ae08684f1ac17d3817b890df6357a91a23aa4f3eb9bcf02148fe4dc72` |
| [case-mobile-390x844.png](case-mobile-390x844.png)                       | `/case/gw-strong-candidate`, signed out        |         390×844 | `1fe5755ecfb444100e3d4a0b8c99e4540ca8c80e27294b034eed100de256f20b` |
| [case-reflow-195css-2x.png](case-reflow-195css-2x.png)                   | `/case/gw-strong-candidate`, exact 200% reflow | 195×422 CSS @2× | `0f0b03140733091e9bdb145d6794b3120b83bf60a48eff3eaba4c598976564f7` |

## Supporting captures

| Artifact                                                                       | Purpose                                             | SHA-256                                                            |
| ------------------------------------------------------------------------------ | --------------------------------------------------- | ------------------------------------------------------------------ |
| [case-evidence-desktop-1440x1000.png](case-evidence-desktop-1440x1000.png)     | Recorded evidence chain                             | `3a7843c28f54e2833b1c067b9b2ee403acc5d1ea9329d28cf8f76d2ceed6c408` |
| [case-skeptic-desktop-1440x1000.png](case-skeptic-desktop-1440x1000.png)       | Recorded Skeptic challenge and bounded observations | `515ca0e554360caaec9e627d591899ec7ab7df6a4400593965a526a43dea3063` |
| [case-policy-desktop-1440x1000.png](case-policy-desktop-1440x1000.png)         | Deterministic policy disposition                    | `0e6347f7127ff84a76069382fba14ccbbed4054c4ed95b5daf9ee8f32cc89442` |
| [case-trace-desktop-1440x1000.png](case-trace-desktop-1440x1000.png)           | Public-safe trace and governed-workflow CTA         | `007f662ac644aa90a6a1f65b0061427ead165a2dc3d80d1ab73304b8a860ccba` |
| [case-locked-cta-desktop-1440x1000.png](case-locked-cta-desktop-1440x1000.png) | Server-gated mission boundary and provenance        | `f42d0da2cca39d6b2413d4d3e69e8d897e2bedfee06670bb7d25d9c105693e05` |

## Automated evidence before corrected capture

The complete pre-fix P0 gate ran sequentially at `3666f62` and passed:

- `npm run format:check`
- `npm run lint`
- `npm run typecheck`
- `npm test` — 33 files, 204 tests
- `npm run test:e2e` — 52/52 tests
- `npm run test:rendered` — fresh production build plus 8/8 rendered tests
- `npm run build` — fresh five-stage Vinext build

After the visual fixes, the reviewed SHA `cf28d0d` passed:

- `npm run format:check`
- `npm run lint`
- `npm run typecheck`
- `npx playwright test tests/e2e/presentation-layout.spec.ts` — 36/36 tests across desktop and mobile
- exact 195 CSS-pixel containment for homepage, all eight presentation stages, and direct worked case
- fresh five-stage `npm run build` before production capture

The full exact-candidate release gate remains reserved for the final candidate after P1 discovery and the media package are committed.
