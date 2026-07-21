import { expect, test } from "@playwright/test";

test("Recorded Demo preserves the human boundary through the evidence dossier", async ({
  page,
}) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: "Find what the map forgot." }),
  ).toBeVisible();
  await expect(
    page.getByText("No model can authorize field action.", { exact: true }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Investigation", exact: true }).click();

  await expect(page).toHaveURL(/\/investigate$/);
  await expect(
    page.getByRole("heading", { name: "Investigation instrument" }),
  ).toBeVisible();
  await expect(
    page.getByText("Recorded Demo", { exact: true }).first(),
  ).toBeVisible();

  const approval = page.getByRole("button", {
    name: "Record explicit approval",
  });
  await expect(approval).toBeDisabled();
  await expect(
    page.getByRole("link", { name: "Open evidence dossier" }),
  ).toHaveCount(0);

  await page
    .getByRole("button", { name: "Run recorded investigation" })
    .click();

  await expect(approval).toBeEnabled({ timeout: 8_000 });
  await expect(
    page.getByText("FIELD_VERIFICATION_RECOMMENDED", { exact: true }).first(),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Next stage" })).toBeDisabled();

  await approval.click();
  await expect(
    page.getByRole("heading", { name: "Authorization recorded." }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Approval recorded" }),
  ).toBeDisabled();

  const dossier = page.getByRole("link", { name: "Open evidence dossier" });
  await expect(dossier).toBeVisible();
  await dossier.click();

  await expect(page).toHaveURL(
    /\/case\/gw-strong-candidate\?runId=.+&missionId=.+$/,
  );
  await expect(
    page.getByRole("heading", { name: "Evidence dossier" }),
  ).toBeVisible();
  await expect(
    page.getByText("FIELD_VERIFICATION_RECOMMENDED", { exact: true }).first(),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Governed field verification" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Run the governed investigation/ }),
  ).toBeVisible();
  await expect(
    page.getByText(/This dossier is not site confirmation/i),
  ).toBeVisible();

  const publicText = await page.locator("body").innerText();
  expect(publicText).not.toMatch(
    /(?<![\d.])[+-]?\d{1,3}\.\d{4,}\s*,\s*[+-]?\d{1,3}\.\d{4,}(?![\d.])/,
  );
});

test("Recorded API produces a mission only after a scoped explicit approval", async ({
  request,
}) => {
  const startResponse = await request.post("/api/investigations", {
    data: { caseId: "gw-strong-candidate", mode: "recorded" },
  });
  expect(startResponse.status()).toBe(200);
  const startPayload = (await startResponse.json()) as {
    run: { id: string; mode: string };
  };
  expect(startPayload.run.mode).toBe("recorded");

  const approvalResponse = await request.post("/api/missions/approvals", {
    data: {
      runId: startPayload.run.id,
      humanConfirmed: true,
    },
  });
  expect(approvalResponse.status()).toBe(200);
  const approvalPayload = (await approvalResponse.json()) as {
    approval: { id: string; runId: string; recordedBy: string };
  };
  expect(approvalPayload.approval).toMatchObject({
    runId: startPayload.run.id,
    recordedBy: "server",
  });

  const missionResponse = await request.post("/api/missions", {
    data: {
      runId: startPayload.run.id,
      approvalId: approvalPayload.approval.id,
    },
  });
  expect(missionResponse.status()).toBe(200);
  const missionPayload = (await missionResponse.json()) as {
    mission: {
      approvalId: string;
      generalizedLocation: Record<string, string>;
      authorizationPrerequisites: string[];
      stopConditions: string[];
    };
  };
  expect(missionPayload.mission.approvalId).toBe(approvalPayload.approval.id);
  expect(missionPayload.mission.generalizedLocation).toEqual(
    expect.objectContaining({ country: "United States" }),
  );
  expect(JSON.stringify(missionPayload)).not.toMatch(
    /"(?:latitude|longitude|coordinates|lat|lng|lon)"\s*:/i,
  );
  expect(
    missionPayload.mission.authorizationPrerequisites.length,
  ).toBeGreaterThan(0);
  expect(missionPayload.mission.stopConditions.length).toBeGreaterThan(0);
});
