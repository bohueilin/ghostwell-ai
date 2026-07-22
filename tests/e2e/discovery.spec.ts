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

const CASES = [
  ["gw-strong-candidate", "Ledger Gap 07"],
  ["gw-documented-duplicate", "Record Echo 12"],
  ["gw-aerial-confounder", "Tank Shadow 04"],
  ["gw-poor-modern-imagery", "Cloud Deck 09"],
  ["gw-negative-control", "Control Parcel 02"],
  ["gw-disagreement", "Split Signal 15"],
] as const;

test("homepage exposes six visible answers and exactly one inert JSON-LD graph", async ({
  page,
}) => {
  await page.goto("/");

  const faq = page.getByRole("region", { name: "Questions judges ask" });
  await expect(faq).toBeVisible();
  const scripts = page.locator('script[type="application/ld+json"]');
  await expect(scripts).toHaveCount(1);
  const graph = JSON.parse((await scripts.textContent()) ?? "{}");
  expect(
    graph["@graph"].map((node: { "@type": string }) => node["@type"]),
  ).toEqual(["WebSite", "SoftwareApplication", "FAQPage"]);
  const schemaFaq = graph["@graph"][2].mainEntity.map(
    (entry: { name: string; acceptedAnswer: { text: string } }) => ({
      question: entry.name,
      answer: entry.acceptedAnswer.text,
    }),
  );
  const visibleFaq = await faq.locator("article").evaluateAll((articles) =>
    articles.map((article) => ({
      question: article.querySelector("h3")?.textContent?.trim() ?? "",
      answer: article.querySelector("p")?.textContent?.trim() ?? "",
    })),
  );
  expect(visibleFaq).toHaveLength(6);
  expect(visibleFaq).toEqual(schemaFaq);
});

test("all worked cases keep clean/query metadata equivalent and query tokens private", async ({
  page,
}) => {
  const seenTitles = new Set<string>();

  for (const [caseId, caseTitle] of CASES) {
    const cleanPath = `/case/${caseId}`;
    const readTuple = async () => ({
      title: await page.title(),
      description: await page
        .locator('meta[name="description"]')
        .getAttribute("content"),
      canonical: await page
        .locator('link[rel="canonical"]')
        .getAttribute("href"),
      ogTitle: await page
        .locator('meta[property="og:title"]')
        .getAttribute("content"),
      ogUrl: await page
        .locator('meta[property="og:url"]')
        .getAttribute("content"),
      twitterTitle: await page
        .locator('meta[name="twitter:title"]')
        .getAttribute("content"),
    });

    await page.goto(cleanPath);
    const cleanTuple = await readTuple();
    await expect(page).toHaveTitle(`${caseTitle} — Worked Case · GhostWell AI`);
    expect(cleanTuple.canonical).toBe(
      `https://ghostwell-ai.bohueilin.chatgpt.site${cleanPath}`,
    );
    expect(cleanTuple.description).toMatch(
      /^Synthetic, generalized demonstration\./,
    );
    seenTitles.add(cleanTuple.title);

    await page.goto(
      `${cleanPath}?runId=run-secret-${caseId}&missionId=mission-secret-${caseId}`,
    );
    const queryTuple = await readTuple();
    expect(queryTuple).toEqual(cleanTuple);
    const dossier = page.locator(".dossier-page");
    await expect(dossier).toBeVisible();
    const publicSurface = [
      ...Object.values(queryTuple),
      await dossier.innerText(),
    ].join("\n");
    expect(publicSurface).not.toContain("run-secret");
    expect(publicSurface).not.toContain("mission-secret");
  }

  expect(seenTitles.size).toBe(6);

  const invalid = await page.goto("/case/not-a-public-case");
  expect(invalid?.status()).toBe(404);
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
