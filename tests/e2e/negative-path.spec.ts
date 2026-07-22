import {
  expect,
  test,
  type APIRequestContext,
  type Page,
} from "@playwright/test";

async function expectPublicWorkedCaseLocked(page: Page) {
  await expect(
    page
      .locator(".dossier-cover__index")
      .getByText("Synthetic, generalized demonstration", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Recorded evidence chain" }),
  ).toBeVisible();
  await expect(
    page.getByText("Strongest alternative", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Small vegetation or grading artifact", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Authorized field observation", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "Independent authorized field verification with appropriate safety controls",
      { exact: true },
    ),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Recorded policy disposition" }),
  ).toBeVisible();
  await expect(
    page.getByText("Recommendation is not authorization", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Trace preview" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Run the governed investigation/ }),
  ).toBeVisible();
  await expect(page.getByText("Mission brief locked")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Authorization recorded." }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "Governed field verification" }),
  ).toHaveCount(0);

  const text = await page.locator("body").innerText();
  expect(text).not.toMatch(/recorded-demo-reviewer|authenticated_reviewer/i);
  expect(text).not.toMatch(/Mission ID|Approval ID|Authority source/i);
  expect(text).not.toMatch(
    /Removed agricultural equipment|Independent field instrument survey|Parcel-use history and authorized instrument inspection/i,
  );
}

async function createRecordedMission(request: APIRequestContext) {
  const startResponse = await request.post("/api/investigations", {
    data: { caseId: "gw-strong-candidate", mode: "recorded" },
  });
  const start = (await startResponse.json()) as { run: { id: string } };
  const approvalResponse = await request.post("/api/missions/approvals", {
    data: { runId: start.run.id, humanConfirmed: true },
  });
  const approval = (await approvalResponse.json()) as {
    approval: { id: string };
  };
  const missionResponse = await request.post("/api/missions", {
    data: { runId: start.run.id, approvalId: approval.approval.id },
  });
  const mission = (await missionResponse.json()) as { mission: { id: string } };

  return { runId: start.run.id, missionId: mission.mission.id };
}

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

  await expectPublicWorkedCaseLocked(page);
});

test("missing and forged mission references keep the worked case public-only", async ({
  page,
}) => {
  for (const suffix of [
    "?runId=run%3Aonly",
    "?missionId=mission%3Aonly",
    "?runId=run%3Aforged&missionId=mission%3Aforged",
  ]) {
    await page.goto(`/case/gw-strong-candidate${suffix}`);
    await expectPublicWorkedCaseLocked(page);
  }
});

test("array-shaped mission references cannot unlock the worked case", async ({
  page,
  request,
}) => {
  const authorized = await createRecordedMission(request);
  const runId = encodeURIComponent(authorized.runId);
  const missionId = encodeURIComponent(authorized.missionId);

  await page.goto(
    `/case/gw-strong-candidate?runId=${runId}&runId=${runId}&missionId=${missionId}&missionId=${missionId}`,
  );

  await expectPublicWorkedCaseLocked(page);
});

test("a stale valid-format mission reference keeps the worked case public-only", async ({
  page,
}) => {
  await page.goto(
    "/case/gw-strong-candidate?runId=recorded%3Agw-strong-candidate%3Av0&missionId=mission%3Arecorded%3Agw-strong-candidate%3Av0",
  );

  await expectPublicWorkedCaseLocked(page);
});

test("a valid run cannot borrow another valid mission reference", async ({
  page,
  request,
}) => {
  const authorized = await createRecordedMission(request);
  const otherRunResponse = await request.post("/api/investigations", {
    data: { caseId: "gw-documented-duplicate", mode: "recorded" },
  });
  const otherRun = (await otherRunResponse.json()) as { run: { id: string } };

  await page.goto(
    `/case/gw-strong-candidate?runId=${encodeURIComponent(otherRun.run.id)}&missionId=${encodeURIComponent(authorized.missionId)}`,
  );
  await expectPublicWorkedCaseLocked(page);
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
