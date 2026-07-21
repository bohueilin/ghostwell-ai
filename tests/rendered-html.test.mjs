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
