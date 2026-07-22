import {
  healthPayload,
  isLiveRuntimeEnabled,
  resolveCandidateSha,
} from "@/src/server/health";

export const runtime = "nodejs";

type CandidateImportMeta = ImportMeta & {
  env?: { VITE_GHOSTWELL_CANDIDATE_SHA?: string };
};

// Captured once when the detached server loads this module. Vinext/Workers
// receives the public SHA through Vite at build time; a Node start can supply
// the same value through the server-only fallback.
const candidateSha = resolveCandidateSha({
  GHOSTWELL_CANDIDATE_SHA:
    (import.meta as CandidateImportMeta).env?.VITE_GHOSTWELL_CANDIDATE_SHA ??
    process.env.GHOSTWELL_CANDIDATE_SHA,
});

export async function GET() {
  return Response.json(
    healthPayload({
      liveEnabled: isLiveRuntimeEnabled(process.env),
      candidateSha,
    }),
    {
      headers: {
        "cache-control": "no-store",
      },
    },
  );
}
