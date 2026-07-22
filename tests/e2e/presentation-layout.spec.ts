import { expect, test, type Locator, type Page } from "@playwright/test";

async function waitForPresentationReady(page: Page) {
  await expect(page.locator(".presentation-shell")).toHaveAttribute(
    "data-ready",
    "true",
  );
}

test("homepage keeps the locked judge contract and responsive hero inside the first viewport", async ({
  page,
}) => {
  for (const viewport of [
    { width: 1440, height: 1000, asset: "wide", position: "62% 55%" },
    { width: 390, height: 844, asset: "mobile", position: "56% 55%" },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/");

    const lockedElements = [
      page.locator(".cinematic-hero__eyebrow"),
      page.locator("#cinematic-hero-title"),
      page.locator(".cinematic-hero__definition"),
      page.locator(".cinematic-hero__trust"),
      page.getByRole("link", { name: /Start the 90-second tour/ }),
      page.getByRole("link", { name: /View a worked case/ }),
      page.locator(".cinematic-hero__disclosure"),
      page.locator(".cinematic-hero__conceptual"),
    ];

    const boxes = [];
    for (const locator of lockedElements) {
      await expect(locator).toBeVisible();
      const box = await locator.boundingBox();
      expect(box).not.toBeNull();
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.y).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(viewport.width + 1);
      expect(box!.y + box!.height).toBeLessThanOrEqual(viewport.height + 1);
      boxes.push(box!);
    }

    for (let left = 0; left < boxes.length; left += 1) {
      for (let right = left + 1; right < boxes.length; right += 1) {
        const a = boxes[left]!;
        const b = boxes[right]!;
        const overlaps =
          a.x < b.x + b.width &&
          a.x + a.width > b.x &&
          a.y < b.y + b.height &&
          a.y + a.height > b.y;
        expect(overlaps).toBe(false);
      }
    }

    const media = page.locator(".cinematic-hero__media");
    await expect(media).toBeVisible();
    const mediaBox = await media.boundingBox();
    expect(mediaBox).not.toBeNull();
    expect(mediaBox!.width).toBeGreaterThan(0);
    expect(mediaBox!.height).toBeGreaterThan(0);
    expect(mediaBox!.y + mediaBox!.height).toBeLessThanOrEqual(
      viewport.height + 1,
    );

    const image = page.getByAltText(
      "Conceptual illustration transitioning from a historical map into an aerial landscape with a highlighted evidence-review ring; it is not site evidence.",
    );
    await expect(image).toBeVisible();
    const imageState = await image.evaluate((element) => {
      const imageElement = element as HTMLImageElement;
      return {
        currentSrc: imageElement.currentSrc,
        objectPosition: getComputedStyle(imageElement).objectPosition,
      };
    });
    expect(imageState.currentSrc).toMatch(
      new RegExp(
        `ghostwell-cinematic-hero-${viewport.asset}-v1\\.(?:avif|webp)$`,
      ),
    );
    expect(imageState.objectPosition).toBe(viewport.position);

    for (const cta of lockedElements.slice(4, 6)) {
      expect((await cta.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    }
  }
});

test("homepage reflows without horizontal clipping at 200 percent zoom", async ({
  page,
}) => {
  await page.setViewportSize({ width: 195, height: 422 });
  await page.goto("/");

  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);

  const viewportWidth = await page.evaluate(() => window.innerWidth);
  for (const locator of [
    page.locator(".site-header"),
    page.locator(".cinematic-hero"),
    page.locator(".cinematic-hero__copy"),
    page.locator(".cinematic-hero__actions"),
    page.locator(".cinematic-hero__media"),
    page.locator(".discovery-faq"),
    page.locator("#discovery-faq-title"),
    page.locator(".discovery-faq__list article").first(),
  ]) {
    const box = await locator.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(viewportWidth);
  }
});

test("worked-case eyebrow meets WCAG AA contrast on the dark surface", async ({
  page,
}) => {
  await page.goto("/");

  const ratio = await page
    .locator(".worked-case-preview__heading > p:first-child")
    .evaluate((element) => {
      const parseRgb = (value: string) =>
        (value.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number);
      const luminance = (value: string) => {
        const [red = 0, green = 0, blue = 0] = parseRgb(value).map(
          (channel) => {
            const normalized = channel / 255;
            return normalized <= 0.04045
              ? normalized / 12.92
              : ((normalized + 0.055) / 1.055) ** 2.4;
          },
        );
        return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
      };
      const foreground = luminance(getComputedStyle(element).color);
      const surface = element.closest(".worked-case-preview");
      if (!surface) throw new Error("Worked-case surface is missing.");
      const background = luminance(getComputedStyle(surface).backgroundColor);
      return (
        (Math.max(foreground, background) + 0.05) /
        (Math.min(foreground, background) + 0.05)
      );
    });

  expect(ratio).toBeGreaterThanOrEqual(4.5);
});

test("every public case surface shows the exact synthetic generalized label", async ({
  page,
}) => {
  const exactLabel = "Synthetic, generalized demonstration";
  const surfaces = [
    ["/", ".worked-case-preview"],
    ["/investigate", ".evidence-lens"],
    ["/present", ".presentation-topline"],
    ["/case/gw-strong-candidate", ".dossier-cover"],
  ] as const;

  for (const [route, selector] of surfaces) {
    await page.goto(route);
    const labels = page
      .locator(selector)
      .getByText(exactLabel, { exact: true });
    await expect
      .poll(async () =>
        labels.evaluateAll((elements) =>
          elements.some((element) => {
            const box = element.getBoundingClientRect();
            const style = getComputedStyle(element);
            return (
              box.width > 0 &&
              box.height > 0 &&
              style.display !== "none" &&
              style.visibility !== "hidden"
            );
          }),
        ),
      )
      .toBe(true);
  }
});

test("presentation exposes eight descriptive chapters and complete transport controls", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/present");
  await waitForPresentationReady(page);

  for (const title of [
    "The forgotten record",
    "Historical evidence",
    "Aerial evidence",
    "Registry check",
    "Skeptic challenge",
    "Policy gate",
    "Human authorization",
    "Trace and outcome",
  ]) {
    await expect(
      page.getByRole("button", { name: new RegExp(title, "i") }),
    ).toBeVisible();
  }

  await expect(
    page.getByRole("progressbar", { name: "90-second tour progress" }),
  ).toHaveAttribute("max", "90000");
  await expect(page.getByTestId("presentation-time")).toHaveText(
    "00:00 / 01:30",
  );
  await expect(page.getByRole("button", { name: "Play tour" })).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Back one chapter" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Next chapter" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Restart tour" }),
  ).toBeVisible();
});

test("tour transport edges never wrap or rewind completion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/present");
  await waitForPresentationReady(page);

  const time = page.getByTestId("presentation-time");
  const progress = page.getByRole("progressbar", {
    name: "90-second tour progress",
  });
  const back = page.getByRole("button", { name: "Back one chapter" });
  const next = page.getByRole("button", { name: "Next chapter" });

  await back.click();
  await expect(time).toHaveText("00:00 / 01:30");
  await expect(page.locator(".presentation-copy h1")).toHaveText(
    "The forgotten record",
  );

  await page.getByRole("button", { name: /Trace and outcome/i }).click();
  await expect(time).toHaveText("01:16 / 01:30");
  await expect(next).toBeEnabled();

  await next.click();
  await expect(time).toHaveText("01:30 / 01:30");
  await expect(progress).toHaveAttribute("value", "90000");
  await expect(next).toBeDisabled();

  await page.locator("main").focus();
  await page.keyboard.press("n");
  await expect(progress).toHaveAttribute("value", "90000");

  await page.getByRole("button", { name: "Restart tour" }).click();
  await expect(time).toHaveText("00:00 / 01:30");
  await expect(next).toBeEnabled();
});

test("completion reveals only safe governed closing actions", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/present");
  await waitForPresentationReady(page);

  await expect(
    page.getByRole("link", { name: "View a worked case" }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "Start a governed investigation" }),
  ).toHaveCount(0);

  await page.getByRole("button", { name: /Trace and outcome/i }).click();
  await page.getByRole("button", { name: "Next chapter" }).click();

  await expect(
    page.getByRole("link", { name: "View a worked case" }),
  ).toHaveAttribute("href", "/case/gw-strong-candidate");
  await expect(
    page.getByRole("link", { name: "Start a governed investigation" }),
  ).toHaveAttribute("href", "/investigate");

  const closingActions = page.locator(".presentation-closing-actions");
  await expect(closingActions).toContainText("Authorization remains pending");
  await expect(closingActions).not.toContainText("Approval recorded");
  await expect(closingActions).not.toContainText("Mission created");

  await page.getByRole("button", { name: "Restart tour" }).click();
  await expect(closingActions).toHaveCount(0);
});

test("manual selection pauses and pause-resume retains intra-chapter elapsed time", async ({
  page,
}) => {
  await page.goto("/present");
  await waitForPresentationReady(page);
  await expect(page.getByRole("button", { name: "Pause tour" })).toBeVisible();

  await page.getByRole("button", { name: /Registry check/i }).click();
  await expect(page.locator(".presentation-copy h1")).toHaveText(
    "Registry check",
  );
  await expect(page.getByRole("button", { name: "Play tour" })).toBeVisible();

  const progress = page.getByRole("progressbar", {
    name: "90-second tour progress",
  });
  expect(Number(await progress.getAttribute("value"))).toBe(28_000);

  await page.getByRole("button", { name: "Play tour" }).click();
  await page.waitForTimeout(450);
  await page.getByRole("button", { name: "Pause tour" }).click();
  const pausedAt = Number(await progress.getAttribute("value"));
  expect(pausedAt).toBeGreaterThan(28_000);
  expect(pausedAt).toBeLessThan(38_000);

  await page.waitForTimeout(300);
  expect(Number(await progress.getAttribute("value"))).toBe(pausedAt);

  await page.getByRole("button", { name: "Play tour" }).click();
  await page.waitForTimeout(350);
  await page.getByRole("button", { name: "Pause tour" }).click();
  expect(Number(await progress.getAttribute("value"))).toBeGreaterThan(
    pausedAt,
  );
  await expect(page.locator(".presentation-copy h1")).toHaveText(
    "Registry check",
  );
});

test("page hiding pauses active playback without skipping a chapter", async ({
  page,
}) => {
  await page.goto("/present");
  await waitForPresentationReady(page);
  await expect(page.getByRole("button", { name: "Pause tour" })).toBeVisible();
  const progress = page.getByRole("progressbar", {
    name: "90-second tour progress",
  });

  await page.waitForTimeout(250);
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", {
      configurable: true,
      value: true,
    });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await expect(page.getByRole("button", { name: "Play tour" })).toBeVisible();
  const hiddenAt = Number(await progress.getAttribute("value"));
  await page.waitForTimeout(300);
  expect(Number(await progress.getAttribute("value"))).toBe(hiddenAt);
  await expect(page.locator(".presentation-copy h1")).toHaveText(
    "The forgotten record",
  );
});

test("reduced motion starts paused and focused controls do not double-handle Space", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/present");
  await waitForPresentationReady(page);
  await expect(page.getByRole("button", { name: "Play tour" })).toBeVisible();

  const next = page.getByRole("button", { name: "Next chapter" });
  await next.focus();
  await next.press("Space");
  await expect(page.locator(".presentation-copy h1")).toHaveText(
    "Historical evidence",
  );
  await expect(page.getByRole("button", { name: "Play tour" })).toBeVisible();

  const play = page.getByRole("button", { name: "Play tour" });
  await play.focus();
  await play.press("Space");
  await expect(page.getByRole("button", { name: "Pause tour" })).toBeVisible();
  await expect(page.locator(".keyboard-legend")).toBeHidden();
});

test("public presentation keeps Recorded Demo authorization pending and mission-free", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/present");
  await waitForPresentationReady(page);

  await page.getByRole("button", { name: /Human authorization/i }).click();
  await expect(page.locator(".presentation-copy h1")).toHaveText(
    "Human authorization",
  );
  await expect(
    page.getByText("NO APPROVAL RECORDED IN THIS TOUR"),
  ).toBeVisible();
  await expect(
    page.getByText("A person decides what happens next."),
  ).toBeVisible();

  await page.getByRole("button", { name: /Trace and outcome/i }).click();
  await expect(page.locator(".presentation-copy h1")).toHaveText(
    "Trace and outcome",
  );
  const shell = page.locator(".presentation-shell");
  await expect(shell).toContainText("AUTHORIZATION PENDING");
  await expect(shell).not.toContainText("Authorization recorded");
  await expect(shell).not.toContainText("Approval recorded");
  await expect(shell).not.toContainText("authority source");
  await expect(shell).not.toContainText("mission ID");
  await expect(shell).not.toContainText("mission-linked");
});

for (const viewport of [
  { width: 390, height: 844 },
  { width: 390, height: 664 },
]) {
  test(`human authorization stays inside the ${viewport.width}x${viewport.height} presentation frame`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/present");
    await waitForPresentationReady(page);
    await page.getByRole("button", { name: /Human authorization/i }).click();

    const visual = page.locator(".presentation-visual");
    const authorization = visual.locator(".human-authorization");
    const boundary = visual.locator(".presentation-boundary-note");
    await expect(authorization).toBeVisible();
    await expect(boundary).toBeVisible();

    const [visualBox, authorizationBox, boundaryBox] = await Promise.all([
      visual.boundingBox(),
      authorization.boundingBox(),
      boundary.boundingBox(),
    ]);
    expect(visualBox).not.toBeNull();
    expect(authorizationBox).not.toBeNull();
    expect(boundaryBox).not.toBeNull();

    for (const box of [authorizationBox!, boundaryBox!]) {
      expect(box.x).toBeGreaterThanOrEqual(visualBox!.x);
      expect(box.x + box.width).toBeLessThanOrEqual(
        visualBox!.x + visualBox!.width,
      );
      expect(box.y).toBeGreaterThanOrEqual(visualBox!.y);
      expect(box.y + box.height).toBeLessThanOrEqual(
        visualBox!.y + visualBox!.height,
      );
    }

    expect(
      await authorization.evaluate(
        (element) =>
          element.scrollWidth <= element.clientWidth + 1 &&
          element.scrollHeight <= element.clientHeight + 1,
      ),
    ).toBe(true);
  });
}

test("mobile presentation evidence labels stay inside the frame without collisions", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/present");
  await waitForPresentationReady(page);

  await page.getByRole("button", { name: /Historical evidence/i }).click();

  const visual = page.locator(".presentation-visual");
  const archive = visual.locator(".lens-source--archive");
  const footnote = visual.locator(".lens-footnote");
  await expect(archive).toBeVisible();
  await expect(footnote).toBeVisible();

  const [visualBox, archiveBox, footnoteBox] = await Promise.all([
    visual.boundingBox(),
    archive.boundingBox(),
    footnote.boundingBox(),
  ]);
  expect(visualBox).not.toBeNull();
  expect(archiveBox).not.toBeNull();
  expect(footnoteBox).not.toBeNull();

  for (const box of [archiveBox!, footnoteBox!]) {
    expect(box.x).toBeGreaterThanOrEqual(visualBox!.x);
    expect(box.x + box.width).toBeLessThanOrEqual(
      visualBox!.x + visualBox!.width,
    );
    expect(box.y + box.height).toBeLessThanOrEqual(
      visualBox!.y + visualBox!.height,
    );
  }

  await page.getByRole("button", { name: /Aerial evidence/i }).click();
  const current = visual.locator(".lens-source--current");
  await expect(current).toBeVisible();
  const currentBox = await current.boundingBox();
  expect(currentBox).not.toBeNull();
  expect(currentBox!.x).toBeGreaterThanOrEqual(visualBox!.x);
  expect(currentBox!.x + currentBox!.width).toBeLessThanOrEqual(
    visualBox!.x + visualBox!.width,
  );
  expect(currentBox!.y + currentBox!.height).toBeLessThanOrEqual(
    visualBox!.y + visualBox!.height,
  );

  expect(
    await footnote.evaluate(
      (element) =>
        element.scrollWidth <= element.clientWidth &&
        element.scrollHeight <= element.clientHeight,
    ),
  ).toBe(true);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

test("policy threshold values remain contained across release viewports", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/investigate");
  const runRecorded = page.getByRole("button", {
    name: "Run recorded investigation",
  });
  await expect(async () => {
    await runRecorded.click();
    await expect(
      page.getByText("Recorded events in progress", { exact: true }),
    ).toBeVisible();
  }).toPass();
  await expect(
    page.getByRole("button", { name: "Record explicit approval" }),
  ).toBeEnabled({ timeout: 8_000 });

  for (const viewport of [
    { width: 1440, height: 1000 },
    { width: 1024, height: 1366 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    const rows = page.locator(".policy-row:not(.policy-row--header)");
    await expect(rows).toHaveCount(6);

    for (let index = 0; index < (await rows.count()); index += 1) {
      const cells = rows.nth(index).locator(":scope > span");
      const threshold = cells.nth(3);
      const result = cells.nth(4);
      const [thresholdBox, resultBox] = await Promise.all([
        threshold.boundingBox(),
        result.boundingBox(),
      ]);
      expect(thresholdBox).not.toBeNull();
      expect(resultBox).not.toBeNull();
      expect(thresholdBox!.x + thresholdBox!.width).toBeLessThanOrEqual(
        resultBox!.x,
      );
      expect(
        await threshold.evaluate(
          (element) => element.scrollWidth <= element.clientWidth + 1,
        ),
      ).toBe(true);
    }
  }
});

test("mobile presentation policy shows all six rules without a nested scroll trap", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/present");
  const stageButton = page.getByRole("button", {
    name: /Policy gate/i,
  });
  await expect(async () => {
    await stageButton.click();
    await expect(page.locator(".presentation-copy h1")).toHaveText(
      "Policy gate",
    );
  }).toPass();

  const visual = page.locator(".presentation-visual");
  const ledger = visual.locator(".policy-ledger");
  const table = ledger.locator(".policy-table");
  const rows = table.locator(".policy-row:not(.policy-row--header)");
  await expect(rows).toHaveCount(6);

  expect(
    await table.evaluate(
      (element) =>
        element.scrollWidth <= element.clientWidth + 1 &&
        element.scrollHeight <= element.clientHeight + 1,
    ),
  ).toBe(true);

  const visualBox = await visual.boundingBox();
  expect(visualBox).not.toBeNull();
  for (let index = 0; index < (await rows.count()); index += 1) {
    const rowBox = await rows.nth(index).boundingBox();
    expect(rowBox).not.toBeNull();
    expect(rowBox!.x).toBeGreaterThanOrEqual(visualBox!.x);
    expect(rowBox!.x + rowBox!.width).toBeLessThanOrEqual(
      visualBox!.x + visualBox!.width,
    );
    expect(rowBox!.y + rowBox!.height).toBeLessThanOrEqual(
      visualBox!.y + visualBox!.height,
    );
  }
});

test("mobile presentation trace keeps all six audit stages visible", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/present");
  const stageButton = page.getByRole("button", {
    name: /Trace and outcome/i,
  });
  await expect(async () => {
    await stageButton.click();
    await expect(page.locator(".presentation-copy h1")).toHaveText(
      "Trace and outcome",
    );
  }).toPass();

  const visual = page.locator(".presentation-visual");
  const trace = visual.locator(".trace-ledger");
  const stages = trace.locator("li");
  await expect(stages).toHaveCount(6);
  expect(
    await trace.evaluate(
      (element) => element.scrollWidth <= element.clientWidth + 1,
    ),
  ).toBe(true);

  const visualBox = await visual.boundingBox();
  expect(visualBox).not.toBeNull();
  for (let index = 0; index < (await stages.count()); index += 1) {
    const stageBox = await stages.nth(index).boundingBox();
    expect(stageBox).not.toBeNull();
    expect(stageBox!.x).toBeGreaterThanOrEqual(visualBox!.x);
    expect(stageBox!.x + stageBox!.width).toBeLessThanOrEqual(
      visualBox!.x + visualBox!.width,
    );
    expect(stageBox!.y + stageBox!.height).toBeLessThanOrEqual(
      visualBox!.y + visualBox!.height,
    );
  }
});

test("presentation policy keeps the complete ledger inside the 1280x720 stage", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/present");
  await waitForPresentationReady(page);
  await page.getByRole("button", { name: /Policy gate/i }).click();

  const visual = page.locator(".presentation-visual");
  const ledger = visual.locator(".policy-ledger");
  const header = ledger.locator(":scope > header");
  const footer = ledger.locator(":scope > footer");
  const rows = ledger.locator(".policy-row:not(.policy-row--header)");

  await expect(ledger).toBeVisible();
  await expect(rows).toHaveCount(6);
  await expect(footer.locator("strong")).toHaveText(
    "FIELD_VERIFICATION_RECOMMENDED",
  );
  await expect(footer.locator("p")).toContainText("Machine disposition only");
  const [visualBox, headerBox, footerBox] = await Promise.all([
    visual.boundingBox(),
    header.boundingBox(),
    footer.boundingBox(),
  ]);
  expect(visualBox).not.toBeNull();
  expect(headerBox).not.toBeNull();
  expect(footerBox).not.toBeNull();

  expect(headerBox!.y).toBeGreaterThanOrEqual(visualBox!.y);
  expect(footerBox!.y + footerBox!.height).toBeLessThanOrEqual(
    visualBox!.y + visualBox!.height,
  );
  for (let index = 0; index < (await rows.count()); index += 1) {
    const rowBox = await rows.nth(index).boundingBox();
    expect(rowBox).not.toBeNull();
    expect(rowBox!.x).toBeGreaterThanOrEqual(visualBox!.x);
    expect(rowBox!.x + rowBox!.width).toBeLessThanOrEqual(
      visualBox!.x + visualBox!.width,
    );
    expect(rowBox!.y).toBeGreaterThanOrEqual(visualBox!.y);
    expect(rowBox!.y + rowBox!.height).toBeLessThanOrEqual(
      visualBox!.y + visualBox!.height,
    );
  }
  expect(
    await ledger.evaluate(
      (element) =>
        element.scrollWidth <= element.clientWidth + 1 &&
        element.scrollHeight <= element.clientHeight + 1,
    ),
  ).toBe(true);

  const policyDecisionText = ledger.locator(
    ".policy-row > span, :scope > footer strong, :scope > footer p",
  );
  for (let index = 0; index < (await policyDecisionText.count()); index += 1) {
    expect(
      await policyDecisionText
        .nth(index)
        .evaluate((element) =>
          Number.parseFloat(getComputedStyle(element).fontSize),
        ),
    ).toBeGreaterThanOrEqual(12);
  }

  const supportingLabels = page.locator(
    ".presentation-timeline__status, .presentation-progress button b, .presentation-transport button",
  );
  for (let index = 0; index < (await supportingLabels.count()); index += 1) {
    expect(
      await supportingLabels
        .nth(index)
        .evaluate((element) =>
          Number.parseFloat(getComputedStyle(element).fontSize),
        ),
    ).toBeGreaterThanOrEqual(11);
  }

  await page.getByRole("button", { name: /Human authorization/i }).click();
  const pendingBoundary = page.locator(".presentation-boundary-note");
  const authorizationCard = page.locator(
    ".presentation-authorization .human-authorization",
  );
  await expect(pendingBoundary).toContainText("NO APPROVAL RECORDED");
  expect(
    await pendingBoundary.evaluate((element) =>
      Number.parseFloat(getComputedStyle(element).fontSize),
    ),
  ).toBeGreaterThanOrEqual(12);
  const [pendingLayer, cardLayer] = await Promise.all([
    pendingBoundary.evaluate((element) => {
      const value = Number.parseInt(getComputedStyle(element).zIndex, 10);
      return Number.isNaN(value) ? 0 : value;
    }),
    authorizationCard.evaluate((element) => {
      const value = Number.parseInt(getComputedStyle(element).zIndex, 10);
      return Number.isNaN(value) ? 0 : value;
    }),
  ]);
  expect(pendingLayer).toBeGreaterThan(cardLayer);

  await page.getByRole("button", { name: /Trace and outcome/i }).click();
  const traceOutcome = visual.locator(".presentation-outcome");
  const traceMetadata = page.locator(
    ".presentation-visual .trace-ledger header b, .presentation-visual .trace-ledger li b, .presentation-visual .trace-ledger li small",
  );
  for (let index = 0; index < (await traceMetadata.count()); index += 1) {
    const metadata = traceMetadata.nth(index);
    expect(
      await metadata.evaluate((element) =>
        Number.parseFloat(getComputedStyle(element).fontSize),
      ),
    ).toBeGreaterThanOrEqual(12);
  }
  expect(
    await traceOutcome.evaluate(
      (element) =>
        element.scrollWidth <= element.clientWidth + 1 &&
        element.scrollHeight <= element.clientHeight + 1,
    ),
  ).toBe(true);
  const traceContainmentNodes = traceOutcome.locator(
    ".trace-ledger header, .trace-ledger li, .trace-ledger li div, aside, aside > *",
  );
  const traceVisualBox = await visual.boundingBox();
  expect(traceVisualBox).not.toBeNull();
  for (
    let index = 0;
    index < (await traceContainmentNodes.count());
    index += 1
  ) {
    const nodeBox = await traceContainmentNodes.nth(index).boundingBox();
    expect(nodeBox).not.toBeNull();
    expect(nodeBox!.x).toBeGreaterThanOrEqual(traceVisualBox!.x);
    expect(nodeBox!.x + nodeBox!.width).toBeLessThanOrEqual(
      traceVisualBox!.x + traceVisualBox!.width,
    );
    expect(nodeBox!.y).toBeGreaterThanOrEqual(traceVisualBox!.y);
    expect(nodeBox!.y + nodeBox!.height).toBeLessThanOrEqual(
      traceVisualBox!.y + traceVisualBox!.height,
    );
  }
});

test("home, presentation, and direct worked case reflow exactly at 195 CSS pixels", async ({
  page,
}) => {
  await page.setViewportSize({ width: 195, height: 422 });
  await page.emulateMedia({ reducedMotion: "reduce" });

  const expectReachableAndUncut = async (locator: Locator) => {
    await locator.scrollIntoViewIfNeeded();
    await expect(locator).toBeVisible();
    const [box, viewportWidth, textContained] = await Promise.all([
      locator.boundingBox(),
      page.evaluate(() => window.innerWidth),
      locator.evaluate(
        (element) => element.scrollWidth <= element.clientWidth + 1,
      ),
    ]);
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(viewportWidth);
    expect(textContained).toBe(true);
  };

  for (const route of ["/", "/present", "/case/gw-strong-candidate"]) {
    await page.goto(route);
    if (route === "/present") await waitForPresentationReady(page);

    const reflow = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      viewportWidth: window.innerWidth,
    }));
    expect(reflow).toEqual({
      documentWidth: 195,
      clientWidth: 195,
      viewportWidth: 195,
    });

    if (route === "/") {
      for (const locator of [
        page.locator("#cinematic-hero-title"),
        page.getByRole("link", { name: /Start the 90-second tour/ }),
        page.getByRole("link", { name: /View a worked case/ }),
      ]) {
        await expectReachableAndUncut(locator);
      }
    }

    if (route === "/present") {
      const stageButtons = page.locator(".presentation-progress button");
      await expect(stageButtons).toHaveCount(8);
      for (let index = 0; index < (await stageButtons.count()); index += 1) {
        await stageButtons.nth(index).click();
        await expectReachableAndUncut(page.locator(".presentation-copy h1"));
        await expectReachableAndUncut(stageButtons.nth(index));
        const stageVisual = page.locator(".presentation-visual");
        const stageContent = stageVisual.locator(":scope > *");
        await expect(stageContent).toHaveCount(1);
        const containment = await stageContent.evaluate((element) => ({
          clientHeight: element.clientHeight,
          clientWidth: element.clientWidth,
          scrollHeight: element.scrollHeight,
          scrollWidth: element.scrollWidth,
        }));
        expect(containment.scrollWidth).toBeLessThanOrEqual(
          containment.clientWidth + 1,
        );
        expect(containment.scrollHeight).toBeLessThanOrEqual(
          containment.clientHeight + 1,
        );
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBe(195);
      }
      for (const action of [
        page.getByRole("button", { name: "Back one chapter" }),
        page.getByRole("button", { name: "Play tour" }),
        page.getByRole("button", { name: "Next chapter" }),
        page.getByRole("button", { name: "Restart tour" }),
      ]) {
        await expectReachableAndUncut(action);
      }
    }

    if (route === "/case/gw-strong-candidate") {
      const caseIndex = page.locator(".dossier-cover__index");
      const disclosureTag = caseIndex.locator("span");
      const [indexBox, disclosureBox] = await Promise.all([
        caseIndex.boundingBox(),
        disclosureTag.boundingBox(),
      ]);
      expect(indexBox).not.toBeNull();
      expect(disclosureBox).not.toBeNull();
      expect(
        await caseIndex.evaluate(
          (element) => getComputedStyle(element).flexDirection,
        ),
      ).toBe("column");
      expect(disclosureBox!.width).toBeGreaterThanOrEqual(indexBox!.width - 1);
      for (const locator of [
        page.locator(".dossier-cover h1"),
        page.getByRole("heading", { name: "Recorded policy disposition" }),
        page.getByRole("link", { name: /Run the governed investigation/ }),
      ]) {
        await expectReachableAndUncut(locator);
      }
    }
  }
});

test("195 CSS pixel authorization keeps whole words legible and the pending boundary separate", async ({
  page,
}) => {
  await page.setViewportSize({ width: 195, height: 422 });
  await page.goto("/present");
  await page.getByRole("button", { name: /Human authorization/i }).click();

  const heading = page.locator(".presentation-copy h1");
  await expect(heading).toHaveText("Human authorization");
  const authorizationWordLines = await heading.evaluate((element) => {
    const text = element.textContent ?? "";
    const word = "authorization";
    const start = text.indexOf(word);
    const node = element.firstChild;
    if (!(node instanceof Text) || start < 0) return Number.POSITIVE_INFINITY;
    const range = document.createRange();
    range.setStart(node, start);
    range.setEnd(node, start + word.length);
    return range.getClientRects().length;
  });
  expect(authorizationWordLines).toBe(1);

  const activeStageLabel = page.locator(
    ".presentation-progress button.is-active b",
  );
  const activeLabelWordLines = await activeStageLabel.evaluate((element) => {
    const text = element.textContent ?? "";
    const word = "authorization";
    const start = text.indexOf(word);
    const node = element.firstChild;
    if (!(node instanceof Text) || start < 0) return Number.POSITIVE_INFINITY;
    const range = document.createRange();
    range.setStart(node, start);
    range.setEnd(node, start + word.length);
    return range.getClientRects().length;
  });
  expect(activeLabelWordLines).toBe(1);

  const detail = page.locator(".presentation-authorization small");
  const boundary = page.locator(".presentation-boundary-note");
  const [detailBox, boundaryBox] = await Promise.all([
    detail.boundingBox(),
    boundary.boundingBox(),
  ]);
  expect(detailBox).not.toBeNull();
  expect(boundaryBox).not.toBeNull();
  expect(boundaryBox!.y).toBeGreaterThanOrEqual(
    detailBox!.y + detailBox!.height,
  );

  const reflow = await page.evaluate(() => ({
    documentWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    viewportWidth: window.innerWidth,
  }));
  expect(reflow).toEqual({
    documentWidth: 195,
    clientWidth: 195,
    viewportWidth: 195,
  });
});

test("the global skip link resolves to the loaded main landmark on core interactive routes", async ({
  page,
}) => {
  for (const route of [
    "/investigate",
    "/present",
    "/case/gw-strong-candidate",
  ]) {
    await page.goto(route, { waitUntil: "networkidle" });
    const skipLink = page.locator(".skip-link");
    await expect(skipLink).toHaveAttribute("href", "#main-content");
    const main = page.locator("main#main-content");
    await expect(main).toHaveCount(1);
    await expect(main).toBeVisible();
    await page.evaluate(() => (document.activeElement as HTMLElement)?.blur());
    await page.keyboard.press("Tab");
    await expect(skipLink).toBeFocused();
  }
});
