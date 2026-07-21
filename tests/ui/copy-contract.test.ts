import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { CASES } from "../../components/investigation/presentation-models";

const root = process.cwd();
const appRoot = path.join(root, "app");
const componentsRoot = path.join(root, "components");

async function readTree(directory: string): Promise<string> {
  const entries = await readdir(directory, { withFileTypes: true });
  const contents = await Promise.all(
    entries
      .filter((entry) => !entry.name.startsWith("."))
      .map(async (entry) => {
        const entryPath = path.join(directory, entry.name);
        if (entry.isDirectory()) return readTree(entryPath);
        if (!/\.(?:ts|tsx|css)$/.test(entry.name)) return "";
        return readFile(entryPath, "utf8");
      }),
  );

  return contents.join("\n");
}

describe("GhostWell public copy contract", () => {
  it("puts the exact thesis, problem, evidence sources, action, and authorization boundary on the homepage", async () => {
    const homepage = await readFile(path.join(appRoot, "page.tsx"), "utf8");

    expect(homepage).toContain("Find what the map forgot.");
    expect(homepage).toMatch(/historical maps/i);
    expect(homepage).toMatch(/current aerial/i);
    expect(homepage).toMatch(/public records/i);
    expect(homepage).toMatch(/Run an evidence investigation/i);
    expect(homepage).toContain("No model can authorize field action.");
  });

  it("makes Recorded Demo, Live GPT-5.6, and the no-key fallback unambiguous", async () => {
    const ui = `${await readTree(appRoot)}\n${await readTree(componentsRoot)}`;

    expect(ui).toContain("Recorded Demo");
    expect(ui).toContain("Replaying validated structured outputs.");
    expect(ui).toContain("Live GPT-5.6");
    expect(ui).toContain("Analyzing selected evidence now.");
    expect(ui).toContain(
      "No OpenAI API key is configured. Recorded Demo remains available.",
    );
  });

  it("uses the exact strongest disposition and omits banned public claims", async () => {
    const ui = `${await readTree(appRoot)}\n${await readTree(componentsRoot)}`;

    expect(ui).toContain("FIELD_VERIFICATION_RECOMMENDED");
    expect(ui).not.toMatch(
      /confirmed well|leak detected|safe site|no risk|AI approved|autonomous dispatch/i,
    );
  });

  it("states every field-verification prerequisite in one visible disclaimer", async () => {
    const ui = `${await readTree(appRoot)}\n${await readTree(componentsRoot)}`;

    expect(ui).toContain(
      "Field verification requires authorized personnel, documented land access, safety training, PPE, calibrated gas monitoring, and human approval.",
    );
  });

  it("labels placeholder scenes and replay outputs without implying public-source provenance", () => {
    expect(CASES).toHaveLength(6);
    for (const item of CASES) {
      expect(item.provenance).toBe("SYNTHETIC DEMONSTRATION");
      expect(item.outputLabel).toBe("RECORDED MODEL OUTPUT");
    }
  });

  it("fully removes the disposable preview and loading-skeleton import", async () => {
    const ui = `${await readTree(appRoot)}\n${await readTree(componentsRoot)}`;

    await expect(
      access(path.join(appRoot, "_sites-preview")),
    ).rejects.toThrow();
    expect(ui).not.toMatch(
      /react-loading-skeleton|_sites-preview|["']codex-preview["']\s*:|Starter Project/i,
    );
  });
});
