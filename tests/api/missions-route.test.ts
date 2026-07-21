import { beforeEach, describe, expect, it } from "vitest";

import { POST as approve } from "../../app/api/missions/approvals/route";
import { POST as generateMission } from "../../app/api/missions/route";
import { POST as investigate } from "../../app/api/investigations/route";
import { resetRunStoreForTests } from "../../src/server/runs/investigation-runner";

function post(path: string, body: unknown): Request {
  return new Request(`https://ghostwell.example${path}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

async function start(caseId = "gw-strong-candidate"): Promise<string> {
  const response = await investigate(
    post("/api/investigations", { caseId, mode: "recorded" }),
  );
  const body = (await response.json()) as { run: { id: string } };
  return body.run.id;
}

beforeEach(() => resetRunStoreForTests());

describe("server-authorized mission API", () => {
  it("returns 409 before a server-recorded human approval", async () => {
    const runId = await start();

    const response = await generateMission(
      post("/api/missions", { runId, approvalId: "approval:missing" }),
    );

    expect(response.status).toBe(409);
    expect((await response.json()) as unknown).toMatchObject({
      error: "MISSION_NOT_AUTHORIZED",
    });
  });

  it("records scoped reviewer approval then generates a referenced mission", async () => {
    const runId = await start();
    const approvalResponse = await approve(
      post("/api/missions/approvals", {
        runId,
        humanConfirmed: true,
        actorRole: "authorized_program_reviewer",
        approvedBy: "build-week-demo-reviewer",
      }),
    );
    const approvalBody = (await approvalResponse.json()) as {
      approval: { id: string; gateResultId: string };
      run: { stage: string };
    };

    expect(approvalResponse.status).toBe(200);
    expect(approvalBody.run.stage).toBe("APPROVED");

    const missionResponse = await generateMission(
      post("/api/missions", {
        runId,
        approvalId: approvalBody.approval.id,
      }),
    );
    const missionBody = (await missionResponse.json()) as {
      mission: {
        approvalId: string;
        gateResultId: string;
        generalizedLocation: Record<string, string>;
      };
      run: { stage: string };
    };

    expect(missionResponse.status).toBe(200);
    expect(missionBody.run.stage).toBe("MISSION_READY");
    expect(missionBody.mission.approvalId).toBe(approvalBody.approval.id);
    expect(missionBody.mission.gateResultId).toBe(
      approvalBody.approval.gateResultId,
    );
    expect(Object.keys(missionBody.mission.generalizedLocation).sort()).toEqual(
      ["country", "county", "state"],
    );
  });

  it("never accepts a client-supplied gate disposition", async () => {
    const runId = await start();
    const response = await generateMission(
      post("/api/missions", {
        runId,
        approvalId: "approval:forged",
        gateDisposition: "FIELD_VERIFICATION_RECOMMENDED",
      }),
    );

    expect(response.status).toBe(400);
  });

  it("refuses approval when the server-recomputed gate is not recommended", async () => {
    const runId = await start("gw-documented-duplicate");
    const response = await approve(
      post("/api/missions/approvals", {
        runId,
        humanConfirmed: true,
        actorRole: "authorized_program_reviewer",
        approvedBy: "build-week-demo-reviewer",
      }),
    );

    expect(response.status).toBe(409);
    expect((await response.json()) as unknown).toMatchObject({
      error: "APPROVAL_NOT_ALLOWED",
    });
  });

  it("rejects a public visitor role even when confirmation is true", async () => {
    const runId = await start();
    const response = await approve(
      post("/api/missions/approvals", {
        runId,
        humanConfirmed: true,
        actorRole: "public_visitor",
        approvedBy: "visitor",
      }),
    );

    expect(response.status).toBe(403);
  });
});
