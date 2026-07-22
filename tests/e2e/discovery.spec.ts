import { expect, test } from "@playwright/test";

const PUBLIC_PATHS = [
  "/",
  "/investigate",
  "/method",
  "/impact",
  "/build-with-codex",
  "/present",
  "/case/gw-strong-candidate",
  "/case/gw-documented-duplicate",
  "/case/gw-aerial-confounder",
  "/case/gw-poor-modern-imagery",
  "/case/gw-negative-control",
  "/case/gw-disagreement",
] as const;

const FAQ_QUESTIONS = [
  "What is GhostWell AI?",
  "What evidence does it reconcile?",
  "Does GhostWell confirm a well or detect methane?",
  "Can the AI authorize field work?",
  "What is the difference between Recorded Demo and Live GPT-5.6?",
  "Are the displayed cases and locations real operational sites?",
] as const;

test("homepage exposes six visible answers and exactly one inert JSON-LD graph", async ({
  page,
}) => {
  await page.goto("/");

  const faq = page.getByRole("region", { name: "Questions judges ask" });
  await expect(faq).toBeVisible();
  for (const question of FAQ_QUESTIONS) {
    await expect(faq.getByRole("heading", { name: question })).toBeVisible();
  }

  const scripts = page.locator('script[type="application/ld+json"]');
  await expect(scripts).toHaveCount(1);
  const graph = JSON.parse((await scripts.textContent()) ?? "{}");
  expect(
    graph["@graph"].map((node: { "@type": string }) => node["@type"]),
  ).toEqual(["WebSite", "SoftwareApplication", "FAQPage"]);
  expect(
    graph["@graph"][2].mainEntity.map((entry: { name: string }) => entry.name),
  ).toEqual(FAQ_QUESTIONS);
});

test("case query tokens never enter public metadata or signed-out output", async ({
  page,
}) => {
  await page.goto(
    "/case/gw-strong-candidate?runId=run-secret&missionId=mission-secret",
  );

  await expect(page).toHaveTitle(/Ledger Gap 07/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://ghostwell-ai.bohueilin.chatgpt.site/case/gw-strong-candidate",
  );
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /^Synthetic, generalized demonstration\./,
  );
  const publicSurface = [
    await page.title(),
    await page.locator('meta[name="description"]').getAttribute("content"),
    await page.locator('meta[property="og:title"]').getAttribute("content"),
    await page.locator('meta[property="og:url"]').getAttribute("content"),
    await page.locator('meta[name="twitter:title"]').getAttribute("content"),
    await page.locator('link[rel="canonical"]').getAttribute("href"),
    await page.locator("main").innerText(),
  ].join("\n");
  expect(publicSurface).not.toContain("run-secret");
  expect(publicSurface).not.toContain("mission-secret");
});

test("discovery endpoints publish only canonical public routes and safe summaries", async ({
  request,
}) => {
  const [robots, sitemap, llms, summary] = await Promise.all([
    request.get("/robots.txt"),
    request.get("/sitemap.xml"),
    request.get("/llms.txt"),
    request.get("/ai-summary.json"),
  ]);

  for (const response of [robots, sitemap, llms, summary]) {
    expect(response.ok()).toBe(true);
  }
  expect(robots.headers()["content-type"]).toMatch(/^text\/plain/i);
  expect(sitemap.headers()["content-type"]).toMatch(/^application\/xml/i);
  expect(llms.headers()["content-type"]).toMatch(/^text\/plain/i);
  expect(summary.headers()["content-type"]).toMatch(/^application\/json/i);

  const robotsText = await robots.text();
  const sitemapText = await sitemap.text();
  const llmsText = await llms.text();
  const summaryJson = await summary.json();
  const machineOutput = `${robotsText}\n${sitemapText}\n${llmsText}\n${JSON.stringify(summaryJson)}`;

  expect(robotsText).toContain("Disallow: /api/");
  for (const path of PUBLIC_PATHS) {
    expect(sitemapText).toContain(
      `https://ghostwell-ai.bohueilin.chatgpt.site${path === "/" ? "/" : path}`,
    );
  }
  expect(sitemapText.match(/<url>/g) ?? []).toHaveLength(12);
  expect(summaryJson.schemaVersion).toBe("ghostwell-ai-summary-v1");
  expect(summaryJson.publicRoutes).toHaveLength(12);
  expect(llmsText).toContain("Recorded Demo");
  expect(llmsText).toContain("Live GPT-5.6");
  expect(machineOutput).not.toMatch(
    /localhost|runId|missionId|aggregateRating|offers|awards|customers|field results/i,
  );
});
