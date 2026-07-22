# Account-bound upload handoff

**Deployed candidate:** `ddd47d0294b89f0d179ff5ab320540a443bed7de`

**Immutable rollback:** `66d6540476bf8f4105db77b29c91bf2df3a8105c`

The Version 3 product is public at <https://ghostwell-ai.bohueilin.chatgpt.site>, the exact source is <https://github.com/bohueilin/ghostwell-ai/commit/ddd47d0294b89f0d179ff5ab320540a443bed7de>, and the upload package is complete locally. The Version 2 tag `build-week-2026-release` is rollback history only. The in-app browser reached sign-in screens for both YouTube Studio and Devpost, so only these two writes require the project owner's authenticated sessions.

## 1. Publish the YouTube demo

1. Sign in at <https://studio.youtube.com>.
2. Select **Create → Upload videos**.
3. Upload `submission/GhostWell-AI-Demo.mp4`.
4. Use the title and description in `submission/YOUTUBE_DESCRIPTION.md`.
5. Upload `submission/VIDEO_THUMBNAIL.png` as the custom thumbnail.
6. Set the audience to **No, it is not made for kids**.
7. Upload `submission/GhostWell-AI-Demo.srt` under **Subtitles**.
8. Set visibility to **Public** and publish.
9. In a signed-out window, verify playback, audible narration, 2:25 duration, 720p availability, thumbnail, description links, and public access.
10. Copy the public URL into `submission/DEVPOST.md`, `submission/JUDGE_TEST_INSTRUCTIONS.md`, `submission/FINAL_RELEASE_RECORD.md`, and the release checklist.

## 2. Submit on Devpost

1. Sign in at <https://openai.devpost.com/> and join OpenAI Build Week if the account has not joined yet.
2. Select **Create project / Submit a project**.
3. Copy the project name, tagline, category, description, technologies, repository, live deployment, and Codex `/feedback` Session ID from `submission/DEVPOST.md`.
4. Set the category to **Work & Productivity**.
5. Use the exact candidate commit or `improve/judge-first-retrofit` branch URL and the public deployment URL recorded in `submission/DEVPOST.md`; do not imply Version 3 is already merged to the default branch.
6. Add the public YouTube URL from step 1.
7. Upload the final screenshots listed in `submission/SCREENSHOT_MANIFEST.md` if the form requests a gallery.
8. Preview every field, verify that no draft caveat or placeholder remains, accept the required attestations, and submit.
9. Reopen the submitted project and verify the repository, deployment, video, category, description, and Session ID by readback.
10. Record the final Devpost URL and submission time in `submission/FINAL_RELEASE_RECORD.md`.

Do not replace the verified Recorded Demo claim with a claim that a credential-backed Live run occurred. No credential-backed Live GPT-5.6 smoke was run for this release.
