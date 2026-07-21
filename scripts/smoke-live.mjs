const enabled = process.env.GHOSTWELL_LIVE_SMOKE === "true";

if (!enabled) {
  process.stdout.write(
    "SKIP: no live call made. Set GHOSTWELL_LIVE_SMOKE=true and GHOSTWELL_BASE_URL to run the optional smoke test.\n",
  );
  process.exit(0);
}

const baseUrl = process.env.GHOSTWELL_BASE_URL;
if (!baseUrl) {
  throw new Error(
    "GHOSTWELL_BASE_URL is required when GHOSTWELL_LIVE_SMOKE=true.",
  );
}

const endpoint = new URL("/api/investigations", baseUrl);
const response = await fetch(endpoint, {
  method: "POST",
  headers: {
    accept: "application/json",
    "content-type": "application/json",
  },
  body: JSON.stringify({ caseId: "gw-strong-candidate", mode: "live" }),
  signal: AbortSignal.timeout(90_000),
});

if (!response.ok) {
  throw new Error(`Live smoke request failed with HTTP ${response.status}.`);
}

const body = await response.json();
if (
  typeof body !== "object" ||
  body === null ||
  !Array.isArray(body.providerMetadata) ||
  body.providerMetadata.length < 3 ||
  body.providerMetadata.some((entry) => entry?.model !== "gpt-5.6-sol")
) {
  throw new Error(
    "Live smoke response did not contain expected GPT-5.6 metadata.",
  );
}

process.stdout.write(
  `PASS: live GhostWell run returned ${body.providerMetadata.length} bounded GPT-5.6 call records.\n`,
);
