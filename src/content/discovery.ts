import { PRODUCT_COPY } from "./product-copy";
import { listPublicCases } from "../data/case-repository";

export const CANONICAL_FALLBACK_ORIGIN =
  "https://ghostwell-ai.bohueilin.chatgpt.site";

function isLocalHostname(hostname: string): boolean {
  const normalized = hostname
    .toLowerCase()
    .replace(/\.$/, "")
    .replace(/^\[|\]$/g, "");

  const ipv4 = normalized.split(".").map(Number);
  const isIpv4 =
    ipv4.length === 4 &&
    ipv4.every((part) => Number.isInteger(part) && part >= 0 && part <= 255);

  if (isIpv4) {
    const [first, second] = ipv4;
    return (
      first === 0 ||
      first === 10 ||
      first === 127 ||
      (first === 169 && second === 254) ||
      (first === 172 && second >= 16 && second <= 31) ||
      (first === 192 && second === 168)
    );
  }

  if (normalized === "localhost" || normalized.endsWith(".localhost")) {
    return true;
  }

  const isIpv6 = normalized.includes(":");
  return (
    isIpv6 &&
    (normalized === "::" ||
      normalized === "::1" ||
      normalized.startsWith("fc") ||
      normalized.startsWith("fd") ||
      /^fe[89ab]/.test(normalized) ||
      normalized.startsWith("::ffff:7f"))
  );
}

export function resolveCanonicalOrigin(configured: string | undefined): string {
  if (!configured?.trim()) return CANONICAL_FALLBACK_ORIGIN;

  try {
    const url = new URL(configured.trim());
    const isOriginOnly =
      url.pathname === "/" &&
      url.search === "" &&
      url.hash === "" &&
      url.username === "" &&
      url.password === "";

    if (
      url.protocol !== "https:" ||
      !isOriginOnly ||
      isLocalHostname(url.hostname)
    ) {
      return CANONICAL_FALLBACK_ORIGIN;
    }

    return url.origin;
  } catch {
    return CANONICAL_FALLBACK_ORIGIN;
  }
}

export type DiscoveryRoute = {
  readonly path: string;
  readonly title: string;
  readonly description: string;
  readonly imageAlt: string;
  readonly kind: "product" | "editorial" | "case";
};

const EDITORIAL_ROUTES: readonly DiscoveryRoute[] = [
  {
    path: "/",
    title: "GhostWell AI — Find what the map forgot.",
    description: PRODUCT_COPY.definition,
    imageAlt:
      "Conceptual GhostWell map-to-aerial illustration with a highlighted evidence-review ring; not site evidence.",
    kind: "product",
  },
  {
    path: "/investigate",
    title: "Run the Recorded Demo",
    description:
      "Run GhostWell's deterministic, credential-free Recorded Demo and inspect the evidence, Skeptic challenge, policy disposition, human boundary, and trace.",
    imageAlt:
      "GhostWell Recorded Demo workspace showing bounded evidence and policy review.",
    kind: "product",
  },
  {
    path: "/method",
    title: "Method and Trust Architecture",
    description:
      "See how GhostWell separates evidence inspection, typed validation, Skeptic challenge, deterministic policy, human authorization, and audit trace.",
    imageAlt:
      "GhostWell trust architecture separating model, policy, human authority, and trace.",
    kind: "editorial",
  },
  {
    path: "/impact",
    title: "Governed Infrastructure Review",
    description:
      "Explore a credible path from fragmented infrastructure records to reviewable evidence operations and safely governed field-verification planning.",
    imageAlt:
      "Generalized GhostWell infrastructure-review system illustration without candidate locations.",
    kind: "editorial",
  },
  {
    path: "/build-with-codex",
    title: "Built with Codex and GPT-5.6",
    description:
      "See how GhostWell used Codex worktrees, explicit ownership, typed GPT-5.6 boundaries, tests, safety gates, and independent visual critique.",
    imageAlt:
      "GhostWell Codex build trace connecting isolated workstreams through verification gates.",
    kind: "editorial",
  },
  {
    path: "/present",
    title: "90-Second Product Tour",
    description:
      "Follow GhostWell's deliberate 90-second narrative from historical and aerial evidence through registry, Skeptic, policy, human boundary, and trace.",
    imageAlt:
      "GhostWell 90-second product tour moving from evidence to a governed trace.",
    kind: "product",
  },
];

const CASE_ROUTES: readonly DiscoveryRoute[] = listPublicCases().map(
  (publicCase) => ({
    path: `/case/${publicCase.id}`,
    title: `${publicCase.title} — Worked Case`,
    description: `Synthetic, generalized demonstration. Review the recorded ${publicCase.title} evidence chain, Skeptic challenge, deterministic policy disposition, limitations, and public trace.`,
    imageAlt: `GhostWell synthetic worked-case dossier for ${publicCase.title}; no operational location is disclosed.`,
    kind: "case" as const,
  }),
);

const FAQ = [
  {
    question: "What is GhostWell AI?",
    answer:
      "GhostWell AI is an evidence system for orphan-well review. It reconciles historical maps, aerial imagery, and public records so infrastructure teams can prioritize safe field verification.",
  },
  {
    question: "What evidence does it reconcile?",
    answer:
      "The demonstration aligns synthetic historical-map and aerial evidence with generalized public-record context, then preserves source provenance, limitations, challenge, policy, and trace.",
  },
  {
    question: "Does GhostWell confirm a well or detect methane?",
    answer:
      "No. RGB imagery cannot confirm a well or detect methane or contamination. GhostWell produces bounded evidence observations; its strongest machine disposition is FIELD_VERIFICATION_RECOMMENDED.",
  },
  {
    question: "Can the AI authorize field work?",
    answer:
      "No. Models cannot authorize field work. Deterministic policy produces a bounded disposition; any field action requires separate human authorization plus program access and safety controls.",
  },
  {
    question: "What is the difference between Recorded Demo and Live GPT-5.6?",
    answer:
      "Recorded Demo is deterministic, credential-free, and incapable of calling OpenAI. Live GPT-5.6 is server-only, opt-in, schema-validated, timeout-bounded, and fails closed without weakening Recorded Demo.",
  },
  {
    question: "Are the displayed cases and locations real operational sites?",
    answer:
      "No. Every displayed case is a synthetic, generalized demonstration. County and state labels are contextual only; no operational location, field destination, or documentary site evidence is disclosed.",
  },
] as const;

const WORKFLOW = [
  {
    name: "Reconcile evidence",
    description: "Align historical maps, aerial imagery, and public records.",
  },
  {
    name: "Inspect and challenge",
    description:
      "Bounded specialists inspect independently; typed validation verifies evidence integrity, and the Skeptic produces the strongest alternative.",
  },
  {
    name: "Apply policy",
    description:
      "Deterministic rules expose inputs, thresholds, rationales, and the bounded disposition.",
  },
  {
    name: "Authorize and prove",
    description:
      "A human records a separate scoped authorization event; the trace preserves the sequence.",
  },
] as const;

const LIMITATIONS = [
  "GhostWell does not confirm physical wells or infer methane, contamination, ownership, legality, or site safety from RGB imagery.",
  "Public cases expose generalized county and state context, never actionable site locations.",
  "Registry coverage can be incomplete, so absence of a documented match is evidence context rather than proof.",
  "A machine disposition is decision support, not permission for field action.",
] as const;

const MODES = [
  {
    name: "Recorded Demo",
    description:
      "Deterministic, credential-free, and incapable of calling OpenAI; the same validated structured outputs replay every time.",
  },
  {
    name: "Live GPT-5.6",
    description:
      "Server-only, opt-in, schema-validated, timeout-bounded, and fail-closed; Recorded Demo remains available when live configuration is absent.",
  },
] as const;

const AUTHORITY_BOUNDARIES = [
  {
    actor: "Model specialists",
    boundary:
      "Inspect only assigned evidence and return typed observations; they do not control registry distance, policy, or field permission.",
  },
  {
    actor: "Skeptic",
    boundary:
      "Challenges validated findings and identifies disconfirming tests; it cannot override deterministic policy.",
  },
  {
    actor: "Deterministic policy",
    boundary:
      "Computes the bounded machine disposition from explicit rules; it cannot authorize field action.",
  },
  {
    actor: "Human authority",
    boundary:
      "Any action requires a separate, scoped, server-gated authorization event outside the public case view.",
  },
] as const;

export const DISCOVERY = {
  canonicalOrigin: resolveCanonicalOrigin(process.env.NEXT_PUBLIC_SITE_URL),
  productName: "GhostWell AI",
  productCopy: PRODUCT_COPY,
  summary: PRODUCT_COPY.definition,
  trustInvariant: PRODUCT_COPY.trustLine,
  disclosure: PRODUCT_COPY.disclosure,
  strongestDisposition: "FIELD_VERIFICATION_RECOMMENDED",
  faq: FAQ,
  workflow: WORKFLOW,
  limitations: LIMITATIONS,
  modes: MODES,
  authorityBoundaries: AUTHORITY_BOUNDARIES,
  publicRoutes: [
    ...EDITORIAL_ROUTES,
    ...CASE_ROUTES,
  ] as readonly DiscoveryRoute[],
} as const;

export function getDiscoveryRoute(path: string): DiscoveryRoute {
  const route = DISCOVERY.publicRoutes.find((item) => item.path === path);
  if (!route) throw new RangeError(`Unknown public discovery route: ${path}`);
  return route;
}

export const HOME_STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${DISCOVERY.canonicalOrigin}/#website`,
      name: DISCOVERY.productName,
      url: `${DISCOVERY.canonicalOrigin}/`,
      description: DISCOVERY.summary,
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${DISCOVERY.canonicalOrigin}/#application`,
      name: DISCOVERY.productName,
      url: `${DISCOVERY.canonicalOrigin}/`,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: DISCOVERY.summary,
    },
    {
      "@type": "FAQPage",
      "@id": `${DISCOVERY.canonicalOrigin}/#faq`,
      mainEntity: DISCOVERY.faq.map((item) => ({
        "@type": "Question" as const,
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer" as const,
          text: item.answer,
        },
      })),
    },
  ],
} as const;
