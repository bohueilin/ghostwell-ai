# GhostWell Judge-First Release Report — Pending Template

**Report status:** `PENDING_EXTERNAL_EXACT_CANDIDATE_ATTESTATION`  
**Exact candidate:** not frozen in this tracked template  
**Immutable fallback:** `66d6540476bf8f4105db77b29c91bf2df3a8105c`  
**Current decision:** retain the immutable baseline until the exact candidate passes every check.

This file is not a release attestation. A tracked report cannot truthfully attest the Git commit that contains it. The release supervisor must:

1. Freeze candidate commit **C**.
2. Run all 19 checks against **C** within the 24-hour freshness window.
3. Populate `judge-first-release-evidence.json` with **C**, canonical timestamps, and artifact- or command-specific evidence.
4. Run:

   ```bash
   node scripts/qa/judge-first-release-gate.mjs \
     --input /absolute/path/exact-candidate-evidence.json \
     --json-out /absolute/path/exact-candidate-report.json \
     --markdown-out /absolute/path/exact-candidate-report.md
   ```

5. Treat any nonzero exit as a retain-baseline decision.
6. If an attestation commit **A** is created, identify **C** as the tested/deployable candidate and **A** only as the later evidence container.

The verified V1 video remains selected with decision token `V1_RETAINED_NATURAL_VOICE_UNAVAILABLE`; no V2 MP4 exists.
