import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/navigation/SiteFooter";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";

export const metadata: Metadata = {
  title: "Built with Codex",
  description:
    "How GhostWell used isolated Codex worktrees, explicit ownership, integration gates, tests, and visual critique loops.",
};

const WORKTREES = [
  ["A", "Architecture", "Contracts · state · audit"],
  ["B", "OpenAI runtime", "Agents · tools · schemas"],
  ["C", "Experience", "Visual system · motion · UI"],
  ["D", "Evidence data", "Cases · provenance · registry"],
  ["E", "Safety + QA", "Guardrails · evals · red team"],
  ["F", "Release", "Deploy · video · submission"],
  ["G", "Visual critic", "Rendered review · art direction"],
] as const;

export default function BuildWithCodexPage() {
  return (
    <main className="build-page" id="main-content">
      <SiteHeader tone="dark" />
      <section className="build-hero">
        <SectionEyebrow tone="paper">
          BUILD TRACE / GPT-5.6 + CODEX
        </SectionEyebrow>
        <h1>Built in parallel. Proven in sequence.</h1>
        <p>
          GhostWell was decomposed into explicit responsibilities, built in
          isolated worktrees, and reunited through test, safety, and visual
          gates.
        </p>
        <div className="build-hero__trace">
          <span>PLAN</span>
          <i />
          <span>ISOLATE</span>
          <i />
          <span>BUILD</span>
          <i />
          <span>VERIFY</span>
          <i />
          <span>INTEGRATE</span>
          <i />
          <span>RELEASE</span>
        </div>
      </section>

      <section className="worktree-map-section">
        <header>
          <div>
            <p>FIGURE 01 / COORDINATION MODEL</p>
            <h2>Seven bounded workstreams. One integration supervisor.</h2>
          </div>
          <span>WORKTREE ISOLATION</span>
        </header>
        <Image
          src="/visuals/codex-worktree-map-v3.svg"
          width={1600}
          height={900}
          alt="Seven Codex worktrees merge through integration and release gates"
        />
        <div className="worktree-ledger">
          {WORKTREES.map(([id, title, scope]) => (
            <article key={id}>
              <span>{id}</span>
              <div>
                <b>{title}</b>
                <small>{scope}</small>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="owner-decisions">
        <div>
          <SectionEyebrow index="02" tone="amber">
            OWNER-HELD DECISIONS
          </SectionEyebrow>
          <h2>
            Codex accelerated execution. Product judgment stayed explicit.
          </h2>
        </div>
        <ol>
          <li>
            <span>01</span>
            <div>
              <b>One invariant</b>
              <p>
                Recommendation, policy, and human authority remain separate.
              </p>
            </div>
          </li>
          <li>
            <span>02</span>
            <div>
              <b>One honest conclusion</b>
              <p>
                <code>FIELD_VERIFICATION_RECOMMENDED</code> is the strongest
                machine disposition.
              </p>
            </div>
          </li>
          <li>
            <span>03</span>
            <div>
              <b>One reliable demo path</b>
              <p>
                Recorded Demo is deterministic and credential-free; live mode is
                additive.
              </p>
            </div>
          </li>
          <li>
            <span>04</span>
            <div>
              <b>One evidence grammar</b>
              <p>
                Source, observation, challenge, policy, authorization, and trace
                are visually distinct.
              </p>
            </div>
          </li>
        </ol>
      </section>

      <section className="codex-contributions">
        <header>
          <SectionEyebrow index="03">CODEX CONTRIBUTIONS</SectionEyebrow>
          <h2>From plan to judgeable product.</h2>
        </header>
        <div className="contribution-ledger">
          <article>
            <span>SPECIFICATION</span>
            <h3>
              Translated the product invariant into typed contracts and state
              transitions.
            </h3>
            <small>Artifact: domain schemas + state machine</small>
          </article>
          <article>
            <span>IMPLEMENTATION</span>
            <h3>
              Built isolated product, runtime, evidence, safety, and release
              surfaces.
            </h3>
            <small>Artifact: bounded worktree commits</small>
          </article>
          <article>
            <span>VERIFICATION</span>
            <h3>
              Requires narrow tests first, then formatting, lint, type, unit,
              browser, and build gates.
            </h3>
            <small>Artifact: executable command results</small>
          </article>
          <article>
            <span>VISUAL QA</span>
            <h3>
              Separated implementation from independent art-direction critique.
            </h3>
            <small>Artifact: screenshot tickets + review log</small>
          </article>
        </div>
      </section>

      <section className="build-timeline">
        <div>
          <SectionEyebrow index="04" tone="paper">
            DATED BUILD TRACE
          </SectionEyebrow>
          <h2>The repository shows what changed during Build Week.</h2>
        </div>
        <ol>
          <li>
            <time dateTime="2026-07-20">20 JUL</time>
            <span>CONTROL</span>
            <p>Build, release, safety, and visual standards established.</p>
          </li>
          <li>
            <time dateTime="2026-07-20">20 JUL</time>
            <span>SCAFFOLD</span>
            <p>Sites-compatible Next.js runtime and test harness verified.</p>
          </li>
          <li>
            <time dateTime="2026-07-20">20 JUL</time>
            <span>PARALLEL BUILD</span>
            <p>Owned paths implemented in isolated worktrees.</p>
          </li>
          <li>
            <time dateTime="2026-07-21">21 JUL</time>
            <span>RELEASE GATE</span>
            <p>
              Merge waves passed through functional and rendered-product gates.
            </p>
          </li>
        </ol>
      </section>

      <section className="build-gates">
        <div>
          <p>THE BUILD LOOP</p>
          <h2>Every merge wave has evidence.</h2>
        </div>
        <div
          className="gate-command"
          aria-label="Required verification commands"
        >
          <code>npm run format:check</code>
          <code>npm run lint</code>
          <code>npm run typecheck</code>
          <code>npm test</code>
          <code>npm run test:e2e</code>
          <code>npm run build</code>
        </div>
        <p>
          No private reasoning, credentials, or hidden prompts are included in
          the public trace.
        </p>
      </section>

      <section className="build-final">
        <span className="build-final__mark" aria-hidden="true" />
        <h2>
          The build trace follows the product thesis: boundaries first, evidence
          always.
        </h2>
        <Link className="button button--primary" href="/investigate">
          See the product run <span aria-hidden="true">↗</span>
        </Link>
      </section>
      <SiteFooter />
    </main>
  );
}
