# Judge Test Instructions

The public Recorded Demo requires no account, API key, or test credential.

**Deployed candidate:** `ddd47d0294b89f0d179ff5ab320540a443bed7de`

**Immutable rollback:** `66d6540476bf8f4105db77b29c91bf2df3a8105c`

## Version 3 judge-first path

Version 3 is the public deployment and passed the exact-candidate gate 19/19. To review the public experience:

1. Open <https://ghostwell-ai.bohueilin.chatgpt.site> in a clean browser window.
2. Confirm the first viewport explains the forgotten-map problem, evidence reconciliation, and human-governed trust boundary within five seconds. The hero must say `Conceptual illustration — not site evidence.`
3. Select **Start the 90-second tour**. Verify eight descriptive stages, visible progress, Play/Pause, Back, Next, and Restart. During autoplay, secondary keyboard guidance stays hidden; reduced motion remains step-based.
4. Select **View a worked case**. Confirm `Synthetic, generalized demonstration`, the evidence chain, Skeptic challenge, policy disposition, limitations, trace preview, and governed-investigation CTA are understandable without authorization.
5. Confirm the public case exposes no exact coordinates, authorization event, mission details, or operational directions.
6. Visit `/api/health` and confirm `candidateSha` equals `ddd47d0294b89f0d179ff5ab320540a443bed7de`.

The verified V1 MP4 remains the release video. The V2 script package does not authorize a replacement and no V2 MP4 exists.

## Fast path — no credentials (under three minutes)

1. Open https://ghostwell-ai.bohueilin.chatgpt.site in a clean browser window.
2. Open `/investigate` directly, or select **Product** in the site navigation.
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

    git clone --branch improve/judge-first-retrofit --single-branch https://github.com/bohueilin/ghostwell-ai.git
    cd ghostwell-ai
    git checkout ddd47d0294b89f0d179ff5ab320540a443bed7de
    npm ci
    cp .env.example .env.local

Set `OPENAI_API_KEY` and `LIVE_AI_ENABLED=true` in `.env.local`, then run `npm run dev` and select **Live GPT-5.6**. Model observations may vary; schemas, deterministic registry resolution, evidence policy, redaction, and authorization do not. This prototype intentionally returns `403` at Live approval because authenticated reviewer identity is not integrated; it never accepts reviewer identity or role from browser JSON.

## Safety boundary

GhostWell is a decision-support prototype for authorized program reviewers. It does not confirm a well, detect methane or contamination from RGB imagery, establish ownership or site safety, authorize access, or replace field procedures. Field verification requires authorized personnel, land access, safety training, PPE, calibrated gas monitoring, and human approval.

## Links

- Live project: https://ghostwell-ai.bohueilin.chatgpt.site — public; signed-out critical path verified
- Exact deployed source: https://github.com/bohueilin/ghostwell-ai/commit/ddd47d0294b89f0d179ff5ab320540a443bed7de
- Current submission branch: https://github.com/bohueilin/ghostwell-ai/tree/improve/judge-first-retrofit
- Historical rollback only: https://github.com/bohueilin/ghostwell-ai/tree/build-week-2026-release
- Demo video: `[YOUTUBE_URL]`
