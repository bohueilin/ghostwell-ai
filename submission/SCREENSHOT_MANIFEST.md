# Screenshot Manifest

Each entry must record the source commit, capture timestamp in Pacific time, viewport, mode/state, artifact path, visual-review round, and any accepted defect. Screenshots must contain no credentials, personal data, exact coordinates, or misleading live labels.

| ID  | Surface / state                  | Viewport | Artifact  | Review / status |
| --- | -------------------------------- | -------- | --------- | --------------- |
| H-D | Homepage, first viewport         | 1440×900 | `pending` | Round 1         |
| H-M | Homepage, first viewport         | 390×844  | `pending` | Round 1         |
| I-0 | Investigation, initial           | 1440×900 | `pending` | Round 2         |
| I-S | Independent specialists complete | 1440×900 | `pending` | Round 2         |
| I-K | Skeptic challenge                | 1440×900 | `pending` | Round 2         |
| I-G | Gate ledger + human boundary     | 1440×900 | `pending` | Round 2         |
| C-D | Case dossier                     | 1440×900 | `pending` | Round 2         |
| C-M | Case dossier                     | 390×844  | `pending` | Round 2         |
| P-1 | Presentation opening             | 1280×720 | `pending` | Round 3         |
| P-2 | Presentation gate                | 1280×720 | `pending` | Round 3         |
| N-K | No-key live state                | 1440×900 | `pending` | Round 3         |
| E-T | Timeout/error state              | 1440×900 | `pending` | Round 3         |
| T-V | Final video thumbnail            | 1280×720 | `pending` | Round 3         |

## Required capture metadata

    commit:
    captured_at_pdt:
    route:
    viewport:
    mode:
    run_state:
    browser:
    artifact_sha256:
    review_round:
    defects:
