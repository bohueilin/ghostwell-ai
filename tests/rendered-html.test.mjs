import assert from "node:assert/strict";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

function tagAttribute(tag, name) {
  return tag.match(new RegExp(`${name}="([^"]*)"`))?.[1] ?? null;
}

function metaContent(html, selectorName, selectorValue) {
  const tags = html.match(/<meta\b[^>]*>/g) ?? [];
  const tag = tags.find(
    (candidate) => tagAttribute(candidate, selectorName) === selectorValue,
  );
  return tag ? tagAttribute(tag, "content") : null;
}

function canonicalHref(html) {
  const tags = html.match(/<link\b[^>]*>/g) ?? [];
  const tag = tags.find(
    (candidate) => tagAttribute(candidate, "rel") === "canonical",
  );
  return tag ? tagAttribute(tag, "href") : null;
}

test("server-renders the complete first-viewport trust contract", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>GhostWell AI/);
  assert.match(html, /AI EVIDENCE SYSTEM FOR ORPHAN-WELL REVIEW/);
  assert.match(html, /Find what the map forgot\./);
  assert.match(
    html,
    /GhostWell reconciles historical maps, aerial imagery, and public records to help infrastructure teams prioritize safe field verification\./,
  );
  assert.match(
    html,
    /Model proposes\. Specialists verify\. Policy decides\. Humans authorize\. Trace proves\./,
  );
  assert.match(html, /Start the 90-second tour/);
  assert.match(html, /View a worked case/);
  assert.match(
    html,
    /Synthetic, generalized demonstration\. No operational location disclosed\./,
  );
  assert.match(html, /Conceptual illustration — not site evidence\./);
  assert.match(html, /No model can authorize field action\./);
  assert.doesNotMatch(html, /See a real case/);
  assert.doesNotMatch(html, /Codex is working|Your site is taking shape/);
});

const renderedRoutes = [
  ["/investigate", /Investigation instrument/i],
  ["/case/gw-strong-candidate", /Evidence dossier/i],
  ["/method", /Perception is not permission/i],
  ["/impact", /From fragmented records to governed field work/i],
  ["/build-with-codex", /Built in parallel\. Proven in sequence\./i],
  ["/present", /The forgotten record/i],
];

for (const [pathname, marker] of renderedRoutes) {
  test(`server-renders ${pathname}`, async () => {
    const response = await render(pathname);
    assert.equal(response.status, 200);
    assert.match(await response.text(), marker);
  });
}

test("presentation output exposes the deliberate tour and deterministic controls", async () => {
  const response = await render("/present");
  const html = await response.text();

  for (const chapter of [
    "The forgotten record",
    "Historical evidence",
    "Aerial evidence",
    "Registry check",
    "Skeptic challenge",
    "Policy gate",
    "Human authorization",
    "Trace and outcome",
  ]) {
    assert.match(html, new RegExp(chapter));
  }
  assert.match(html, /90-second tour progress/);
  assert.match(html, /00:00/);
  assert.match(html, /01:30/);
  assert.match(html, /Play tour/);
  assert.match(html, /Back one chapter/);
  assert.match(html, /Next chapter/);
  assert.match(html, /Restart tour/);
  assert.match(html, /Space/);
  assert.match(html, />R</);
  assert.match(html, />N</);
  assert.match(html, />F</);
  assert.match(html, />D</);
  assert.match(html, /Recorded Demo/);
});

test("homepage renders six visible FAQ answers and exactly one safe JSON-LD graph", async () => {
  const response = await render("/");
  const html = await response.text();

  for (const question of [
    "What is GhostWell AI?",
    "What evidence does it reconcile?",
    "Does GhostWell confirm a well or detect methane?",
    "Can the AI authorize field work?",
    "What is the difference between Recorded Demo and Live GPT-5.6?",
    "Are the displayed cases and locations real operational sites?",
  ]) {
    assert.match(html, new RegExp(question.replace(/[?.]/g, "\\$&")));
  }
  assert.equal((html.match(/type="application\/ld\+json"/g) ?? []).length, 1);
  assert.doesNotMatch(html, /<script>alert\(1\)<\/script>/);
});

test("renders canonical case metadata without query-token leakage", async () => {
  const response = await render(
    "/case/gw-strong-candidate?runId=run-secret&missionId=mission-secret",
  );
  const html = await response.text();

  assert.match(html, /<title>Ledger Gap 07/);
  assert.match(
    html,
    /<meta name="description" content="Synthetic, generalized demonstration\./,
  );
  assert.match(
    html,
    /<link rel="canonical" href="https:\/\/ghostwell-ai\.bohueilin\.chatgpt\.site\/case\/gw-strong-candidate"/,
  );
  const publicSurface = [
    html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "",
    metaContent(html, "name", "description") ?? "",
    metaContent(html, "property", "og:title") ?? "",
    metaContent(html, "property", "og:description") ?? "",
    metaContent(html, "property", "og:url") ?? "",
    metaContent(html, "name", "twitter:title") ?? "",
    metaContent(html, "name", "twitter:description") ?? "",
    canonicalHref(html) ?? "",
    html.match(/<main\b[\s\S]*?<\/main>/)?.[0] ?? "",
  ].join("\n");
  assert.doesNotMatch(publicSurface, /run-secret|mission-secret/);
});

for (const [pathname, contentType, marker] of [
  ["/robots.txt", /^text\/plain/i, /Disallow: \/api\//],
  ["/sitemap.xml", /^application\/xml/i, /<urlset/],
  ["/llms.txt", /^text\/plain/i, /Recorded Demo/],
  ["/ai-summary.json", /^application\/json/i, /ghostwell-ai-summary-v1/],
]) {
  test(`server-renders discovery endpoint ${pathname}`, async () => {
    const response = await render(pathname);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", contentType);
    const output = await response.text();
    assert.match(output, marker);
    assert.doesNotMatch(
      output,
      /localhost|runId|missionId|aggregateRating|offers|awards|customers|field results/i,
    );
  });
}

const canonicalMetadataRoutes = [
  ["/", "GhostWell AI — Find what the map forgot."],
  ["/investigate", "Run the Recorded Demo · GhostWell AI"],
  ["/method", "Method and Trust Architecture · GhostWell AI"],
  ["/impact", "Governed Infrastructure Review · GhostWell AI"],
  ["/build-with-codex", "Built with Codex and GPT-5.6 · GhostWell AI"],
  ["/present", "90-Second Product Tour · GhostWell AI"],
  [
    "/case/gw-strong-candidate?runId=run-secret&missionId=mission-secret",
    "Ledger Gap 07 — Worked Case · GhostWell AI",
  ],
];

test("renders unique HTTPS route metadata instead of generic layout metadata", async () => {
  const descriptions = new Set();

  for (const [pathname, expectedTitle] of canonicalMetadataRoutes) {
    const response = await render(pathname);
    const html = await response.text();
    const cleanPath = pathname.split("?")[0];
    const expectedCanonical = `https://ghostwell-ai.bohueilin.chatgpt.site${cleanPath === "/" ? "/" : cleanPath}`;
    const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? null;
    const description = metaContent(html, "name", "description");

    assert.equal(title, expectedTitle);
    assert.equal(canonicalHref(html), expectedCanonical);
    assert.equal(metaContent(html, "property", "og:title"), expectedTitle);
    assert.equal(metaContent(html, "property", "og:url"), expectedCanonical);
    assert.equal(metaContent(html, "name", "twitter:title"), expectedTitle);
    assert.equal(
      metaContent(html, "name", "twitter:image"),
      "https://ghostwell-ai.bohueilin.chatgpt.site/visuals/open-graph-v3.png",
    );
    assert.ok(description);
    descriptions.add(description);
    const metadataSurface = [
      title ?? "",
      description ?? "",
      canonicalHref(html) ?? "",
      metaContent(html, "property", "og:title") ?? "",
      metaContent(html, "property", "og:url") ?? "",
      metaContent(html, "name", "twitter:title") ?? "",
      metaContent(html, "name", "twitter:image") ?? "",
    ].join("\n");
    assert.doesNotMatch(metadataSurface, /run-secret|mission-secret|localhost/);
  }

  assert.equal(descriptions.size, canonicalMetadataRoutes.length);
});
