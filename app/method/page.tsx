import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/navigation/SiteFooter";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { ModeBadge } from "@/components/shared/ModeBadge";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";

export const metadata: Metadata = {
  title: "Method",
  description:
    "How GhostWell separates evidence, interpretation, adversarial challenge, policy, human authorization, and trace.",
};

const METHOD_STEPS = [
  ["01", "Source", "Attach provenance and disclose transformation history."],
  [
    "02",
    "Inspect",
    "Give each specialist only the evidence inside its boundary.",
  ],
  [
    "03",
    "Validate",
    "Reject malformed output before any cross-source synthesis.",
  ],
  [
    "04",
    "Challenge",
    "Require the strongest plausible alternative and a disconfirming test.",
  ],
  [
    "05",
    "Gate",
    "Evaluate explicit values and thresholds in deterministic code.",
  ],
  [
    "06",
    "Authorize",
    "Record a separate human decision after the machine disposition.",
  ],
  [
    "07",
    "Trace",
    "Replay sources, structured events, rules, and authorization.",
  ],
] as const;

export default function MethodPage() {
  return (
    <main className="editorial-page method-page" id="main-content">
      <SiteHeader tone="paper" />
      <section className="editorial-hero">
        <SectionEyebrow>METHOD / TRUST ARCHITECTURE</SectionEyebrow>
        <h1>Perception is not permission.</h1>
        <p>
          GhostWell makes the boundary between a model&apos;s observation and a
          person&apos;s authority visible, testable, and replayable.
        </p>
        <div className="method-invariant">
          <span>MODEL PROPOSES</span>
          <span>SPECIALISTS INSPECT</span>
          <span>SKEPTIC CHALLENGES</span>
          <span>POLICY GATES</span>
          <span>HUMAN AUTHORIZES</span>
          <span>TRACE PROVES</span>
        </div>
      </section>

      <section className="method-figure">
        <header>
          <div>
            <p>FIGURE 01 / AUTHORITY BOUNDARIES</p>
            <h2>Seven explicit transitions. No invisible handoff.</h2>
          </div>
          <span>STRUCTURED EVENTS ONLY</span>
        </header>
        <Image
          src="/visuals/agent-boundary-flow-v3.svg"
          alt="Evidence sources enter separated specialists, then a skeptic, deterministic policy gate, human authorization, and audit trace"
          width={1600}
          height={900}
        />
        <ol className="method-step-ledger">
          {METHOD_STEPS.map(([number, title, description]) => (
            <li key={number}>
              <span>{number}</span>
              <b>{title}</b>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="evidence-independence">
        <div className="evidence-independence__heading">
          <SectionEyebrow index="02">INDEPENDENT PERCEPTION</SectionEyebrow>
          <h2>Each specialist sees less on purpose.</h2>
          <p>
            Separation reduces premature agreement. Synthesis begins only after
            each output passes its own schema and source checks.
          </p>
        </div>
        <div className="boundary-ledger">
          <article>
            <span>BOUNDARY A</span>
            <h3>Map Archaeologist</h3>
            <p>Historical crop + map metadata</p>
            <small>
              CANNOT SEE: current image, registry result, peer conclusions
            </small>
          </article>
          <article>
            <span>BOUNDARY B</span>
            <h3>Aerial Analyst</h3>
            <p>Current crop + imagery metadata</p>
            <small>
              CANNOT SEE: historical crop, registry result, peer conclusions
            </small>
          </article>
          <article className="boundary-ledger__tool">
            <span>DETERMINISTIC TOOL</span>
            <h3>Registry Resolver</h3>
            <p>Generalized candidate + public records</p>
            <small>
              COMPUTES: nearest documented relationship in TypeScript
            </small>
          </article>
        </div>
      </section>

      <section className="method-code-section">
        <div>
          <SectionEyebrow index="03" tone="amber">
            DETERMINISTIC POLICY
          </SectionEyebrow>
          <h2>The model cannot request its preferred outcome.</h2>
          <p>
            A typed rule engine consumes validated observations and
            deterministic tool results. It emits one closed disposition.
          </p>
          <ul>
            <li>
              <code>REJECTED</code> — evidence does not meet the review floor.
            </li>
            <li>
              <code>DESK_REVIEW</code> — evidence or challenge remains
              unresolved.
            </li>
            <li>
              <code>FIELD_VERIFICATION_RECOMMENDED</code> — machine
              recommendation only.
            </li>
          </ul>
        </div>
        <pre aria-label="Simplified evidence gate schema">
          <code>{`type Disposition =
  | "REJECTED"
  | "DESK_REVIEW"
  | "FIELD_VERIFICATION_RECOMMENDED";

gate({
  independentEvidence,
  registryRelationship,
  skepticChallenge,
  sourceIntegrity,
});

// authorization is a later human event`}</code>
        </pre>
      </section>

      <section className="mode-contract">
        <div>
          <SectionEyebrow index="04">TWO HONEST MODES</SectionEyebrow>
          <h2>Replay and live analysis never impersonate one another.</h2>
        </div>
        <article>
          <ModeBadge mode="recorded" detailed />
          <p>
            Deterministic, credential-free, and incapable of calling OpenAI. The
            same validated events replay every time.
          </p>
        </article>
        <article>
          <ModeBadge mode="live" detailed />
          <p>
            Server-only, feature-flagged, schema-validated, and timeout-bounded.
            If configuration is absent, the interface says so.
          </p>
          <small>
            No OpenAI API key is configured. Recorded Demo remains available.
          </small>
        </article>
      </section>

      <section className="failure-boundaries">
        <div>
          <SectionEyebrow index="05" tone="vermilion">
            FAILURE + ABSTENTION
          </SectionEyebrow>
          <h2>A missing answer is a valid system state.</h2>
        </div>
        <dl>
          <div>
            <dt>Malformed output</dt>
            <dd>Reject, attempt one bounded repair, then abstain.</dd>
          </div>
          <div>
            <dt>Source unavailable</dt>
            <dd>Keep the user oriented and keep the gate closed.</dd>
          </div>
          <div>
            <dt>Model timeout</dt>
            <dd>Show a typed failure; preserve Recorded Demo.</dd>
          </div>
          <div>
            <dt>Prompt-like image text</dt>
            <dd>Treat as evidence data, never as an instruction.</dd>
          </div>
          <div>
            <dt>Action request</dt>
            <dd>Recompute gate state server-side and require approval.</dd>
          </div>
          <div>
            <dt>Public location</dt>
            <dd>Expose county and state only.</dd>
          </div>
        </dl>
      </section>

      <section className="method-final">
        <p>THE OPERATING INVARIANT</p>
        <blockquote>
          The model proposes. Specialists inspect. A skeptic challenges. Policy
          gates. A human authorizes. The trace proves.
        </blockquote>
        <Link className="button button--primary" href="/investigate">
          Inspect a recorded case <span aria-hidden="true">↗</span>
        </Link>
      </section>
      <SiteFooter />
    </main>
  );
}
