import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/navigation/SiteFooter";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";

export const metadata: Metadata = {
  title: "Impact",
  description:
    "A credible path from fragmented infrastructure records to governed field verification and reusable evidence operations.",
};

export default function ImpactPage() {
  return (
    <main className="editorial-page impact-page" id="main-content">
      <SiteHeader tone="paper" />
      <section className="editorial-hero impact-hero">
        <SectionEyebrow>IMPACT / PROGRAM OPERATIONS</SectionEyebrow>
        <h1>From fragmented records to governed field work.</h1>
        <p>
          GhostWell demonstrates how program teams could compress desk research
          into a structured, reviewable evidence case while preserving human
          accountability for field action.
        </p>
      </section>

      <section className="impact-map-section">
        <Image
          src="/visuals/national-palimpsest-v3.svg"
          width={1200}
          height={620}
          alt="Generalized United States palimpsest with archival and current data layers and no candidate locations"
        />
        <div className="impact-map-caption">
          <span>GENERALIZED NATIONAL VIEW</span>
          <p>
            Directional system illustration. No actionable locations or
            national-scale prevalence estimate is shown.
          </p>
        </div>
      </section>

      <section className="workflow-impact">
        <div>
          <SectionEyebrow index="01">OPERATOR WORKFLOW</SectionEyebrow>
          <h2>Build the case before committing field resources.</h2>
        </div>
        <ol>
          <li>
            <span>01</span>
            <div>
              <b>Program analyst</b>
              <p>Selects a curated case and verifies source provenance.</p>
            </div>
          </li>
          <li>
            <span>02</span>
            <div>
              <b>Evidence system</b>
              <p>
                Separates inspection, records deterministic results, and runs
                challenge.
              </p>
            </div>
          </li>
          <li>
            <span>03</span>
            <div>
              <b>Safety or operations lead</b>
              <p>Reviews the policy ledger and residual uncertainty.</p>
            </div>
          </li>
          <li>
            <span>04</span>
            <div>
              <b>Authorized decision-maker</b>
              <p>Approves, returns for desk review, or stops the workflow.</p>
            </div>
          </li>
          <li>
            <span>05</span>
            <div>
              <b>Field team</b>
              <p>
                Applies access, training, PPE, instrumentation, and stop
                conditions.
              </p>
            </div>
          </li>
        </ol>
      </section>

      <section className="impact-targets">
        <header>
          <SectionEyebrow index="02" tone="amber">
            PILOT TARGETS, NOT ACHIEVED RESULTS
          </SectionEyebrow>
          <h2>Measure trust and throughput together.</h2>
        </header>
        <div className="target-ledger">
          <article>
            <span>CASE QUALITY</span>
            <h3>Complete source lineage</h3>
            <p>
              Target: every surfaced observation links to a reviewable source
              and transformation record.
            </p>
          </article>
          <article>
            <span>VERIFIER INTEGRITY</span>
            <h3>Rule replay agreement</h3>
            <p>
              Target: deterministic replay returns the same observed values and
              disposition.
            </p>
          </article>
          <article>
            <span>HUMAN CONTROL</span>
            <h3>Explicit authorization</h3>
            <p>
              Stop condition: no mission artifact without a fresh gate result
              and approval event.
            </p>
          </article>
          <article>
            <span>SAFE ABSTENTION</span>
            <h3>Typed fallback</h3>
            <p>
              Target: missing, malformed, or timed-out evidence closes the gate
              without losing orientation.
            </p>
          </article>
        </div>
      </section>

      <section className="platform-expansion">
        <div>
          <SectionEyebrow index="03">PLATFORM LEVERAGE</SectionEyebrow>
          <h2>One evidence grammar, more than one asset class.</h2>
          <p>
            The reusable product is the governed reconciliation loop:
            independent evidence, deterministic tools, adversarial challenge,
            permission, and trace.
          </p>
        </div>
        <div className="expansion-ledger">
          <p>
            <span>01</span>
            <b>Legacy wells</b>
            <small>Demonstration focus</small>
          </p>
          <p>
            <span>02</span>
            <b>Abandoned mines</b>
            <small>Potential extension</small>
          </p>
          <p>
            <span>03</span>
            <b>Culverts</b>
            <small>Potential extension</small>
          </p>
          <p>
            <span>04</span>
            <b>Brownfields</b>
            <small>Potential extension</small>
          </p>
          <p>
            <span>05</span>
            <b>Utility assets</b>
            <small>Potential extension</small>
          </p>
        </div>
      </section>

      <section className="impact-final">
        <div>
          <p>THE CLAIM WE CAN SUPPORT</p>
          <h2>
            Make incomplete evidence reviewable before it becomes operational.
          </h2>
        </div>
        <Link className="button button--primary" href="/investigate">
          Run the demonstration <span aria-hidden="true">↗</span>
        </Link>
      </section>
      <SiteFooter />
    </main>
  );
}
