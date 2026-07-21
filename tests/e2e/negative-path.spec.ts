import { expect, test } from "@playwright/test";

test("mission and reference artifacts stay locked before policy and approval", async ({
  page,
}) => {
  await page.goto("/investigate");

  const approval = page.getByRole("button", {
    name: "Record explicit approval",
  });
  await expect(approval).toBeDisabled();
  await expect(page.getByRole("tab", { name: /Reference/ })).toBeDisabled();
  await expect(
    page.getByRole("link", { name: "Open evidence dossier" }),
  ).toHaveCount(0);

  const runRecorded = page.getByRole("button", {
    name: "Run recorded investigation",
  });
  await expect(async () => {
    await runRecorded.click();
    await expect(
      page.getByText("Recorded events in progress", { exact: true }),
    ).toBeVisible();
  }).toPass();

  await expect(approval).toBeEnabled({ timeout: 8_000 });
  const nextStage = page.getByRole("button", { name: "Next stage" });
  await expect(nextStage).toBeDisabled();
  await expect(
    page.getByRole("link", { name: "Open evidence dossier" }),
  ).toHaveCount(0);
  await expect(page.getByRole("tab", { name: /Reference/ })).toBeDisabled();

  await page.getByRole("button", { name: "Reset" }).click();
  await expect(approval).toBeDisabled();
  await expect(
    page.getByRole("button", { name: "Run recorded investigation" }),
  ).toBeEnabled();
});

test("a direct dossier URL cannot claim authorization or reveal a mission brief", async ({
  page,
}) => {
  await page.goto("/case/gw-strong-candidate");

  await expect(page.getByText("Mission brief locked")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Authorization recorded." }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "Governed field verification" }),
  ).toHaveCount(0);
});

test("Live mode never impersonates a configured model when the key is absent", async ({
  page,
}) => {
  await page.goto("/investigate");

  const liveMode = page.getByRole("button", {
    name: "Live GPT-5.6",
    exact: true,
  });
  await expect(async () => {
    await liveMode.click();
    await expect(liveMode).toHaveAttribute("aria-pressed", "true");
  }).toPass();
  await expect(
    page.getByText(
      "Live GPT-5.6 runs only when server configuration is available.",
    ),
  ).toBeVisible();
  const runLive = page.getByRole("button", {
    name: "Run live GPT-5.6 investigation",
  });
  await expect(runLive).toBeEnabled();
  await runLive.click();
  await expect(
    page.getByText(
      "Live analysis is unavailable. Recorded Demo remains available.",
    ),
  ).toBeVisible();

  await page.getByRole("button", { name: "Use Recorded Demo" }).click();
  await expect(
    page.getByRole("button", { name: "Run recorded investigation" }),
  ).toBeEnabled();
});

test("mission APIs reject forged authority and pre-approval action", async ({
  request,
}) => {
  const forgedAuthority = await request.post("/api/missions", {
    data: {
      runId: "forged-run",
      approvalId: "forged-approval",
      gateDisposition: "FIELD_VERIFICATION_RECOMMENDED",
    },
  });
  expect(forgedAuthority.status()).toBe(400);

  const startResponse = await request.post("/api/investigations", {
    data: { caseId: "gw-strong-candidate", mode: "recorded" },
  });
  expect(startResponse.status()).toBe(200);
  const startPayload = (await startResponse.json()) as { run: { id: string } };

  const missionBeforeApproval = await request.post("/api/missions", {
    data: {
      runId: startPayload.run.id,
      approvalId: "forged-approval",
    },
  });
  expect(missionBeforeApproval.status()).toBe(409);

  const publicVisitorApproval = await request.post("/api/missions/approvals", {
    data: {
      runId: startPayload.run.id,
      humanConfirmed: true,
      actorRole: "public_visitor",
      approvedBy: "e2e-public-visitor",
    },
  });
  expect(publicVisitorApproval.status()).toBe(400);
});
