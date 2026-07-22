export type HealthMode = "recorded" | "live-capable";

type HealthOptions = {
  liveEnabled: boolean;
  candidateSha: string | null;
};

const FULL_SHA_PATTERN = /^[0-9a-f]{40}$/;

export function resolveCandidateSha(
  environment: Readonly<Record<string, string | undefined>>,
): string | null {
  const candidateSha = environment.GHOSTWELL_CANDIDATE_SHA;
  return typeof candidateSha === "string" && FULL_SHA_PATTERN.test(candidateSha)
    ? candidateSha
    : null;
}

export function healthPayload({ liveEnabled, candidateSha }: HealthOptions) {
  return {
    status: "ok" as const,
    service: "ghostwell" as const,
    mode: (liveEnabled ? "live-capable" : "recorded") as HealthMode,
    candidateSha,
  };
}

export function isLiveRuntimeEnabled(
  environment: Record<string, string | undefined>,
): boolean {
  return (
    environment.LIVE_AI_ENABLED === "true" &&
    typeof environment.OPENAI_API_KEY === "string" &&
    environment.OPENAI_API_KEY.length > 0
  );
}
