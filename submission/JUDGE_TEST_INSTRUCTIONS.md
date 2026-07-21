# Judge Test Instructions

## Fast path — no credentials (under three minutes)

1. Open https://ghostwell-ai.bohueilin.chatgpt.site in a clean browser window.
2. Select **Open Recorded Demo**.
3. Keep **Recorded Demo** selected and choose the featured case.
4. Select **Run Investigation**.
5. Watch the independent Map, Aerial, and deterministic Registry stages.
6. Read the Skeptic alternative and the decisive evidence-gate rule.
7. Record human approval only when the control becomes available.
8. Open the dossier to inspect provenance and the audit trace.
9. Visit `/build-with-codex` for implementation and visual-review evidence.

### Expected behavior

- No account, test credential, or API key is required.
- The replay is labeled `Recorded Demo` throughout.
- The gate returns only `REJECTED`, `DESK_REVIEW`, or `FIELD_VERIFICATION_RECOMMENDED`.
- Mission generation remains unavailable before both a recommendation and scoped human approval.
- Locations are generalized; no exact coordinates or public site directions appear.

## Optional local live GPT-5.6 path

    git clone https://github.com/bohueilin/ghostwell-ai.git
    cd ghostwell-ai
    npm ci
    cp .env.example .env.local

Set `OPENAI_API_KEY` and `LIVE_AI_ENABLED=true` in `.env.local`, then run `npm run dev` and select **Live GPT-5.6**. Model observations may vary; schemas, deterministic registry resolution, evidence policy, redaction, and authorization do not.

## Safety boundary

GhostWell is a decision-support prototype for authorized program reviewers. It does not confirm a well, detect methane or contamination from RGB imagery, establish ownership or site safety, authorize access, or replace field procedures. Field verification requires authorized personnel, land access, safety training, PPE, calibrated gas monitoring, and human approval.

## Links

- Live: https://ghostwell-ai.bohueilin.chatgpt.site
- Repository: https://github.com/bohueilin/ghostwell-ai
- Demo video: `[YOUTUBE_URL]`
