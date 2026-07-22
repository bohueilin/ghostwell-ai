import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { CASES } from "../../components/investigation/presentation-models";

const root = process.cwd();
const appRoot = path.join(root, "app");
const componentsRoot = path.join(root, "components");
const contentRoot = path.join(root, "src", "content");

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

async function readOptional(file: string): Promise<string> {
  try {
    return await readFile(file, "utf8");
  } catch {
    return "";
  }
}

describe("GhostWell public copy contract", () => {
  it("puts the locked judge-first copy and truthful actions on the homepage", async () => {
    const pageSource = await readFile(path.join(appRoot, "page.tsx"), "utf8");
    const homepage = [
      pageSource,
      await readTree(path.join(componentsRoot, "home")).catch(() => ""),
      await readOptional(path.join(contentRoot, "product-copy.ts")),
    ].join("\n");

    expect(pageSource).toContain("<CinematicHero />");
    expect(pageSource).toContain("<OperatingModel />");
    expect(pageSource).toContain("<WorkedCasePreview />");
    expect(pageSource).toContain("<DiscoveryFaq />");
    expect(homepage).toContain("AI EVIDENCE SYSTEM FOR ORPHAN-WELL REVIEW");
    expect(homepage).toContain("Find what the map forgot.");
    expect(homepage).toContain(
      "GhostWell reconciles historical maps, aerial imagery, and public records to help infrastructure teams prioritize safe field verification.",
    );
    expect(homepage).toContain(
      "Model proposes. Specialists verify. Policy decides. Humans authorize. Trace proves.",
    );
    expect(homepage).toContain("Start the 90-second tour");
    expect(homepage).toContain("View a worked case");
    expect(homepage).toContain(
      "Synthetic, generalized demonstration. No operational location disclosed.",
    );
    expect(homepage).toContain("Conceptual illustration — not site evidence.");
    expect(homepage).not.toContain("See a real case");
  });

  it("keeps all six canonical discovery answers visible on the homepage", async () => {
    const discovery = await readOptional(
      path.join(contentRoot, "discovery.ts"),
    );
    const faq = await readOptional(
      path.join(componentsRoot, "discovery", "DiscoveryFaq.tsx"),
    );

    expect(faq).toContain("DISCOVERY.faq.map");
    for (const question of [
      "What is GhostWell AI?",
      "What evidence does it reconcile?",
      "Does GhostWell confirm a well or detect methane?",
      "Can the AI authorize field work?",
      "What is the difference between Recorded Demo and Live GPT-5.6?",
      "Are the displayed cases and locations real operational sites?",
    ]) {
      expect(discovery).toContain(question);
    }
  });

  it("makes the tour primary while preserving the full investigation surface", async () => {
    const header = await readFile(
      path.join(componentsRoot, "navigation", "SiteHeader.tsx"),
      "utf8",
    );

    expect(header).toContain('<Link href="/investigate">Product</Link>');
    expect(header).toMatch(
      /className="header-action" href="\/present"[\s\S]*?90-second tour/,
    );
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

  it("makes the direct worked case a complete public proof without implying permission", async () => {
    const caseUi = await readTree(path.join(componentsRoot, "case"));

    expect(caseUi).toContain("PRODUCT_COPY.publicCaseLabel");
    expect(caseUi).toContain("Recorded evidence chain");
    expect(caseUi).toContain("Registry coverage may be incomplete.");
    expect(caseUi).toContain("Strongest alternative");
    expect(caseUi).toContain("Recorded policy disposition");
    expect(caseUi).toContain("Recommendation is not authorization");
    expect(caseUi).toContain("Trace preview");
    expect(caseUi).toContain("Run the governed investigation");
  });

  it("uses the exact synthetic disclosure on every public case surface", async () => {
    const productCopy = await readOptional(
      path.join(contentRoot, "product-copy.ts"),
    );
    const publicCaseSurfaces = await Promise.all([
      readFile(
        path.join(componentsRoot, "home", "WorkedCasePreview.tsx"),
        "utf8",
      ),
      readFile(
        path.join(componentsRoot, "presentation", "PresentationController.tsx"),
        "utf8",
      ),
      readFile(
        path.join(componentsRoot, "evidence", "EvidenceLens.tsx"),
        "utf8",
      ),
      readFile(path.join(componentsRoot, "case", "CaseDossier.tsx"), "utf8"),
    ]);

    expect(productCopy).toContain(
      'publicCaseLabel: "Synthetic, generalized demonstration"',
    );
    for (const surface of publicCaseSurfaces) {
      expect(surface).toContain("PRODUCT_COPY.publicCaseLabel");
    }
    expect(publicCaseSurfaces.join("\n")).not.toMatch(
      /RECORDED SYNTHETIC CASE|· GENERALIZED<|>SYNTHETIC DEMONSTRATION</,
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
