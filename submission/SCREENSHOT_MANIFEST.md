# Screenshot Manifest

**Status:** final release captures pending.

Rounds 1 and 2 are historical critique evidence, not final-release screenshots. Their exact reviewed builds, capture times, viewports, files, hashes, findings, and reject verdicts are recorded in:

- `docs/visual-reviews/round-1/review.md` — build `c8f50cfecf47`, 80/100, reject.
- `docs/visual-reviews/round-2/review.md` — build `6325562e935e`, 82/100, reject.

The final entries below must all be recaptured from one immutable release SHA after Round 3 corrections. No row is complete until it records commit, Pacific timestamp, route/query, exact viewport, mode, run state, artifact SHA-256, review round, and accepted defect decision.

| ID  | Final surface / state                                 | Viewport | Final artifact | Status                                                                              |
| --- | ----------------------------------------------------- | -------- | -------------- | ----------------------------------------------------------------------------------- |
| H-D | Homepage, first viewport                              | 1440×900 | `pending`      | Round 3 capture pending                                                             |
| H-M | Homepage, guided mobile narrative                     | 390×844  | `pending`      | Round 3 capture pending                                                             |
| I-0 | Investigation, Recorded Demo initial                  | 1440×900 | `pending`      | Round 3 capture pending                                                             |
| I-S | Independent specialists complete                      | 1440×900 | `pending`      | Round 3 capture pending                                                             |
| I-K | Skeptic challenge, complete content visible           | 1440×900 | `pending`      | Round 3 capture pending                                                             |
| I-G | Six-rule gate ledger                                  | 1440×900 | `pending`      | Round 3 capture pending                                                             |
| I-A | Separate Recorded Demo approval boundary              | 1440×900 | `pending`      | Round 3 capture pending                                                             |
| C-L | Direct dossier route, mission locked                  | 1440×900 | `pending`      | Final negative-state capture pending                                                |
| C-D | Authorized Recorded Demo dossier via run/mission refs | 1440×900 | `pending`      | Round 3 capture pending                                                             |
| C-M | Authorized dossier, mobile                            | 390×844  | `pending`      | Round 3 capture pending                                                             |
| P-1 | Presentation opening                                  | 1280×720 | `pending`      | Round 3 capture pending                                                             |
| P-2 | Presentation gate / permission boundary               | 1280×720 | `pending`      | Round 3 capture pending                                                             |
| N-K | Live selected, no key / safe fallback                 | 1440×900 | `pending`      | Final negative-state capture pending                                                |
| E-T | Timeout or typed error / abstention                   | 1440×900 | `pending`      | Final negative-state capture pending                                                |
| T-V | Final video thumbnail                                 | 1280×720 | `pending`      | Source exists at `public/visuals/video-thumbnail-v3.png`; final review/copy pending |

## Per-artifact metadata template

```yaml
id:
commit:
captured_at_pdt:
route_and_query:
viewport:
mode:
run_state:
browser:
artifact_path:
artifact_sha256:
review_round: 3
accepted_defects: none
```

## Capture safety checklist

- [ ] No API key, cookie, session token, email, notification, bookmark, or personal data.
- [ ] No exact coordinate pair, latitude/longitude field, actionable site direction, or unredacted private case field.
- [ ] Recorded states visibly say Recorded Demo; no replayed output is labeled Live.
- [ ] Synthetic imagery and generalized location are visible where relevant.
- [ ] Strongest disposition is exactly `FIELD_VERIFICATION_RECOMMENDED`; no “confirmed well” claim appears.
- [ ] Approval screenshot is described as a demonstration authority, not authenticated production identity.
- [ ] Native-resolution files have been inspected for clipping, overlap, tiny text, focus artifacts, and stale controls.
