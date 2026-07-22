# Judge Test Instructions

The public Recorded Demo requires no account, API key, or test credential.

## Judge-first retrofit candidate path

The improvement branch is intentionally not the public deployment until its exact candidate passes the complete release gate. To review it locally:

1. Check out `improve/judge-first-retrofit`, install dependencies, and run the production candidate locally.
2. On `/`, confirm the first viewport explains the forgotten-map problem, evidence reconciliation, and human-governed trust boundary within five seconds.
3. Select **Start the 90-second tour**. Verify eight descriptive stages, visible progress, Play/Pause, Back, Next, and Restart. During autoplay, secondary keyboard guidance stays hidden; reduced motion remains step-based.
4. Select **View a worked case**. Confirm `Synthetic, generalized demonstration`, the evidence chain, Skeptic challenge, policy disposition, limitations, trace preview, and governed-investigation CTA are understandable without authorization.
5. Confirm the public case exposes no exact coordinates, authorization event, mission details, or operational directions.

The verified V1 MP4 remains the release video. The V2 script package does not authorize a replacement and no V2 MP4 exists.

## Fast path — no credentials (under three minutes)

1. Open https://ghostwell-ai.bohueilin.chatgpt.site in a clean browser window.
2. Select **Run an evidence investigation**.
3. Keep **Recorded Demo** selected and use the default selected case.
4. Select **Run recorded investigation**.
5. Watch the independent Map, Aerial, and deterministic Registry stages.
6. Read the Skeptic alternative and the decisive evidence-gate rule.
7. Select **Record explicit approval** only when the control becomes available. In Recorded Demo, the server records a labeled demonstration approval authority; it does not impersonate an authenticated program reviewer.
8. Select **Open evidence dossier** to inspect provenance and the audit trace.
9. Visit `/build-with-codex` for implementation and visual-review evidence.

### Expected behavior

- No account, test credential, or API key is required for Recorded Demo.
- The replay is labeled `Recorded Demo` throughout.
- The gate returns only `REJECTED`, `DESK_REVIEW`, or `FIELD_VERIFICATION_RECOMMENDED`.
- Mission generation remains unavailable before both a recommendation and matching server-recorded approval. Live mode additionally requires authenticated server-side reviewer authority and currently fails closed before mission generation.
- Locations are generalized; no exact coordinates or public site directions appear.

## Optional local live GPT-5.6 path

    git clone https://github.com/bohueilin/ghostwell-ai.git
    cd ghostwell-ai
    npm ci
    cp .env.example .env.local

Set `OPENAI_API_KEY` and `LIVE_AI_ENABLED=true` in `.env.local`, then run `npm run dev` and select **Live GPT-5.6**. Model observations may vary; schemas, deterministic registry resolution, evidence policy, redaction, and authorization do not. This prototype intentionally returns `403` at Live approval because authenticated reviewer identity is not integrated; it never accepts reviewer identity or role from browser JSON.

## Safety boundary

GhostWell is a decision-support prototype for authorized program reviewers. It does not confirm a well, detect methane or contamination from RGB imagery, establish ownership or site safety, authorize access, or replace field procedures. Field verification requires authorized personnel, land access, safety training, PPE, calibrated gas monitoring, and human approval.

## Links

- Live project: https://ghostwell-ai.bohueilin.chatgpt.site — public; signed-out critical path verified
- Repository: https://github.com/bohueilin/ghostwell-ai
- Demo video: `[YOUTUBE_URL]`
