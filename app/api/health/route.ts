import { healthPayload, isLiveRuntimeEnabled } from "@/src/server/health";

export const runtime = "nodejs";

export async function GET() {
  return Response.json(
    healthPayload({ liveEnabled: isLiveRuntimeEnabled(process.env) }),
    {
      headers: {
        "cache-control": "no-store",
      },
    },
  );
}
