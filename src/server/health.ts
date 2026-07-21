export type HealthMode = "recorded" | "live-capable";

type HealthOptions = {
  liveEnabled: boolean;
};

export function healthPayload({ liveEnabled }: HealthOptions) {
  return {
    status: "ok" as const,
    service: "ghostwell" as const,
    mode: (liveEnabled ? "live-capable" : "recorded") as HealthMode,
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
