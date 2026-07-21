import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EvidenceLens } from "@/components/evidence/EvidenceLens";
import { SiteFooter } from "@/components/navigation/SiteFooter";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";

export const metadata: Metadata = {
  title: "GhostWell AI — Find what the map forgot.",
};

export default function Home() {
  return (
    <main className="home-page" id="main-content">
      <section className="hero-shell">
        <SiteHeader tone="paper" />
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-eyebrow">
              AI FOR AMERICA&apos;S FORGOTTEN INFRASTRUCTURE
            </p>
            <h1>Find what the map forgot.</h1>
            <p className="hero-subhead">
              GhostWell reconciles historical maps, current aerial imagery, and
              public records—then challenges the evidence before a field team is
              ever sent.
            </p>
            <div
              className="hero-sources"
              aria-label="Three independent evidence sources"
            >
              <span>
                <b>01</b> Historical map
              </span>
              <span>
                <b>02</b> Current aerial
              </span>
              <span>
                <b>03</b> Public records
              </span>
            </div>
            <div className="hero-actions">
              <Link className="button button--primary" href="/investigate">
                Run an evidence investigation <span aria-hidden="true">↗</span>
              </Link>
              <Link className="button button--quiet" href="/present">
                Watch the 90-second case <span aria-hidden="true">▶</span>
              </Link>
            </div>
            <p className="hero-boundary">
              <span aria-hidden="true">⊘</span>
              No model can authorize field action.
            </p>
          </div>
          <div className="hero-lens">
            <div className="hero-lens__frame">
              <EvidenceLens variant="hero" stage="gate" />
            </div>
            <div className="hero-case-note">
              <span>FEATURED CASE / GW-SC-07</span>
              <b>Allegheny County, Pennsylvania</b>
              <small>Synthetic demonstration · public view generalized</small>
            </div>
            <ol
              className="mobile-lens-guide"
              aria-label="Mobile evidence sequence"
            >
              <li>Historical map</li>
              <li>Current aerial</li>
              <li>Public registry</li>
              <li>Perception ≠ permission</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="territory-section">
        <div className="editorial-grid">
          <SectionEyebrow index="01">THE EVIDENCE PROBLEM</SectionEyebrow>
          <h2>The database is not the territory.</h2>
          <p className="territory-lead">
            Infrastructure can remain in the ground after ownership changes,
            paper records age, and modern registries inherit the gaps.
          </p>
        </div>
        <div className="source-fragments">
          <article>
            <span>ARCHIVE / 1956</span>
            <h3>A mark on paper.</h3>
            <p>
              <b>Can show:</b> what a surveyor recorded in one moment.
            </p>
            <p>
              <b>Cannot show:</b> what survives today.
            </p>
          </article>
          <article>
            <span>CURRENT / 2025</span>
            <h3>A cue on the surface.</h3>
            <p>
              <b>Can show:</b> visible geometry and disturbance.
            </p>
            <p>
              <b>Cannot show:</b> hazard, material, or subsurface cause.
            </p>
          </article>
          <article>
            <span>REGISTRY / NOW</span>
            <h3>A deterministic relationship.</h3>
            <p>
              <b>Can show:</b> documented matches inside a review radius.
            </p>
            <p>
              <b>Cannot show:</b> that an omitted asset is absent.
            </p>
          </article>
        </div>
      </section>

      <section className="trust-sequence">
        <div className="trust-sequence__heading">
          <SectionEyebrow index="02" tone="paper">
            THE OPERATING MODEL
          </SectionEyebrow>
          <h2>Evidence becomes action only through explicit boundaries.</h2>
          <Link href="/method">
            Inspect the method <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ol className="trust-steps">
          <li>
            <span>01</span>
            <b>Source</b>
            <small>Provenance attached</small>
          </li>
          <li>
            <span>02</span>
            <b>Inspect</b>
            <small>Boundaries preserved</small>
          </li>
          <li className="trust-steps__skeptic">
            <span>03</span>
            <b>Challenge</b>
            <small>Alternative required</small>
          </li>
          <li className="trust-steps__policy">
            <span>04</span>
            <b>Policy</b>
            <small>Rules evaluate</small>
          </li>
          <li className="trust-steps__human">
            <span>05</span>
            <b>Authorize</b>
            <small>Person decides</small>
          </li>
          <li>
            <span>06</span>
            <b>Trace</b>
            <small>Events replay</small>
          </li>
        </ol>
        <div className="product-window">
          <div className="product-window__rail">
            <span>CASE INDEX</span>
            <b>GW-SC-07</b>
            <small>Allegheny County, Pennsylvania</small>
            <i>3 SOURCES READY</i>
          </div>
          <EvidenceLens variant="workspace" stage="skeptic" />
          <div className="product-window__finding">
            <span>ADVERSARIAL PASS</span>
            <b>Strongest alternative</b>
            <p>Removed equipment aligned by a reused access route.</p>
            <Link href="/investigate">Open the live instrument</Link>
          </div>
        </div>
      </section>

      <section className="skeptic-section">
        <div className="skeptic-section__copy">
          <SectionEyebrow index="03" tone="vermilion">
            ADVERSARIAL BY DESIGN
          </SectionEyebrow>
          <h2>Disagreement is the feature.</h2>
          <blockquote>
            A useful agent does not only find evidence. It finds the strongest
            reason the evidence may be wrong.
          </blockquote>
        </div>
        <article className="skeptic-exhibit">
          <header>
            <span>SKEPTIC / STRUCTURED CHALLENGE</span>
            <b>AFTER VALIDATION</b>
          </header>
          <p className="skeptic-exhibit__label">STRONGEST ALTERNATIVE</p>
          <h3>Removed agricultural equipment</h3>
          <p>
            A shared access route could align unrelated historical and modern
            marks.
          </p>
          <dl>
            <div>
              <dt>Missing</dt>
              <dd>Independent instrument survey</dd>
            </div>
            <div>
              <dt>Disconfirm</dt>
              <dd>Parcel-use history</dd>
            </div>
          </dl>
        </article>
      </section>

      <section className="permission-section">
        <div className="permission-heading">
          <SectionEyebrow index="04" tone="amber">
            DETERMINISTIC BOUNDARY
          </SectionEyebrow>
          <h2>Permission is code.</h2>
          <p>
            Models provide observations. Typed rules expose observed values,
            thresholds, and results.
          </p>
        </div>
        <div
          className="permission-preview"
          role="table"
          aria-label="Policy preview"
        >
          <div role="row">
            <span>G-01</span>
            <b>Independent sources</b>
            <span>2</span>
            <span>≥ 2</span>
            <strong>✓ PASS</strong>
          </div>
          <div role="row">
            <span>G-02</span>
            <b>Historical evidence</b>
            <span>0.82</span>
            <span>≥ 0.75</span>
            <strong>✓ PASS</strong>
          </div>
          <div role="row">
            <span>G-03</span>
            <b>Registry relationship</b>
            <span>NO_MATCH</span>
            <span>Review rule</span>
            <strong>✓ PASS</strong>
          </div>
          <div role="row">
            <span>G-04</span>
            <b>Modern visual</b>
            <span>0.63</span>
            <span>≥ 0.55</span>
            <strong>✓ PASS</strong>
          </div>
          <div role="row">
            <span>G-05</span>
            <b>Skeptic verdict</b>
            <span>Candidate</span>
            <span>Not rejection</span>
            <strong>✓ PASS</strong>
          </div>
          <div role="row">
            <span>G-06</span>
            <b>Coordinate quality</b>
            <span>High</span>
            <span>Med / high</span>
            <strong>✓ PASS</strong>
          </div>
          <footer>
            <span>DISPOSITION</span>
            <b>FIELD_VERIFICATION_RECOMMENDED</b>
            <small>Authorization remains separate</small>
          </footer>
        </div>
      </section>

      <section className="impact-preview">
        <div className="impact-preview__visual">
          <Image
            src="/visuals/national-palimpsest-v3.svg"
            alt="Generalized United States infrastructure palimpsest with no candidate locations"
            width={1200}
            height={620}
          />
        </div>
        <div className="impact-preview__copy">
          <SectionEyebrow index="05">
            PUBLIC-INTEREST INFRASTRUCTURE
          </SectionEyebrow>
          <h2>Turn fragmented desk research into a reviewable case.</h2>
          <p>
            GhostWell demonstrates a governed evidence workflow for program
            teams—not a national prevalence claim and not a dispatch system.
          </p>
          <div className="target-list">
            <p>
              <span>PILOT TARGET</span>
              <b>Faster evidence assembly</b>
            </p>
            <p>
              <span>PILOT TARGET</span>
              <b>Explicit abstention and escalation</b>
            </p>
            <p>
              <span>PLATFORM PATH</span>
              <b>Mines · culverts · brownfields · utilities</b>
            </p>
          </div>
          <Link href="/impact">
            Explore credible impact <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="codex-preview">
        <div className="codex-preview__copy">
          <SectionEyebrow index="06" tone="paper">
            BUILT WITH GPT-5.6 + CODEX
          </SectionEyebrow>
          <h2>Parallel work. One evidence standard.</h2>
          <p>
            Isolated worktrees separate architecture, runtime, experience, data,
            safety, and release work. Integration gates verify the whole.
          </p>
          <Link href="/build-with-codex">
            See the build trace <span aria-hidden="true">→</span>
          </Link>
        </div>
        <Image
          src="/visuals/codex-worktree-map-v3.svg"
          alt="Diagram of parallel Codex worktrees merging through test and release gates"
          width={1600}
          height={900}
        />
      </section>

      <section className="final-cta">
        <span className="final-cta__mark" aria-hidden="true" />
        <SectionEyebrow>BEGIN THE RECORDED CASE</SectionEyebrow>
        <h2>Turn incomplete evidence into governed action.</h2>
        <Link className="button button--primary" href="/investigate">
          Open the investigation <span aria-hidden="true">↗</span>
        </Link>
      </section>
      <SiteFooter />
    </main>
  );
}
