# Judge-First Release Evidence — `ddd47d…`

This directory is the durable evidence bundle for deployable candidate `ddd47d0294b89f0d179ff5ab320540a443bed7de`.

Key artifacts:

- `release-report.md` and `release-report.json`: verified 19/19 closed-gate result.
- `input.json`: structured release-gate input.
- `commands/`: candidate-bound command receipts.
- `screenshots/`: 29 exact-candidate captures and their manifest.
- `visual-review.json`: independent scorecard bound to the capture manifest.
- `browser-smoke.json`: strict local HTTPS signed-out smoke.
- `production-smoke-platform-aware.json`: separately labeled post-deploy Sites-edge smoke.
- `deployment-record.json`: version, rollback, and deployment decision.
- `evidence-manifest.json`: SHA-256 and byte size for the complete external evidence set.

The deployment tar archive is not duplicated in Git. Sites retains it as the saved version-3 archive. Its hash, size, and source provenance remain recorded in `evidence-manifest.json` and `deployment-record.json`.

The JSON and command receipts are preserved byte-for-byte. They are excluded from routine Prettier rewriting so their recorded hashes remain meaningful.
