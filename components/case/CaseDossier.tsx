import Link from "next/link";
import { BrandMark } from "@/components/brand/BrandMark";
import { PublicTracePreview } from "@/components/case/PublicTracePreview";
import type { AuthorizedMissionView } from "@/components/case/types";
import { EvidenceLens } from "@/components/evidence/EvidenceLens";
import { HumanAuthorization } from "@/components/investigation/HumanAuthorization";
import { TraceLedger } from "@/components/investigation/TraceLedger";
import {
  CASES,
  POLICY_RULES,
  SPECIALIST_FINDINGS,
} from "@/components/investigation/presentation-models";
import { PRODUCT_COPY } from "@/src/content/product-copy";
import { loadRecordedInvestigation } from "../../src/server/recorded/provider";

type CaseDossierProps = {
  readonly caseId: string;
  readonly authorizedMission: AuthorizedMissionView | null;
};

const FIELD_SAFETY_DISCLAIMER =
  "Field verification requires authorized personnel, documented land access, safety training, PPE, calibrated gas monitoring, and human approval.";

const EVIDENCE_SOURCES = [
  {
    label: "Historical map",
    reliability: "Legible transformed crop",
    additionalLimitation: null,
  },
  {
    label: "Current aerial",
    reliability: "Recent generalized imagery",
    additionalLimitation: null,
  },
  {
    label: "Public records",
    reliability: "Deterministic computation",
    additionalLimitation: "Registry coverage may be incomplete.",
  },
] as const;

export function CaseDossier({ caseId, authorizedMission }: CaseDossierProps) {
  const selected = CASES.find((item) => item.id === caseId) ?? CASES[0];
  const isWorkedCase = selected.id === "gw-strong-candidate";
  const { skepticFinding } = loadRecordedInvestigation(selected.id);
  const hasAuthorizedMission =
    authorizedMission !== null &&
    authorizedMission.caseId === selected.id &&
    authorizedMission.disposition === "FIELD_VERIFICATION_RECOMMENDED" &&
    selected.disposition === authorizedMission.disposition;

  return (
    <main className="dossier-page" id="main-content">
      <header className="dossier-masthead">
        <BrandMark tone="paper" />
        <div className="dossier-masthead__actions">
          <Link href="/investigate">← Investigation instrument</Link>
          <Link href="#provenance">Source provenance</Link>
        </div>
      </header>

      <section className="dossier-cover">
        <div className="dossier-cover__index">
          <p>EVIDENCE DOSSIER / {selected.id}</p>
          <span>{PRODUCT_COPY.publicCaseLabel}</span>
        </div>
        <div className="dossier-cover__title">
          <div>
            <p>{selected.location}</p>
            <h1>Evidence dossier</h1>
          </div>
          <div className="dossier-disposition">
            <span>RECORDED FIXTURE OUTCOME</span>
            <strong>{selected.disposition}</strong>
            <small>
              {hasAuthorizedMission
                ? "A separate server-validated human event opened the mission view"
                : "No authorization is asserted by this direct view"}
            </small>
          </div>
        </div>
        <div className="dossier-cover__summary">
          <p>{selected.summary}</p>
          <p>
            Historical, aerial, and public-record evidence is reconciled for
            review. Each source keeps its own limitation.
          </p>
          <p>
            The recorded policy outcome prioritizes verification; it does not
            grant land access, dispatch, or permission.
          </p>
        </div>
      </section>

      <section
        className="dossier-evidence"
        aria-labelledby="evidence-plate-title"
      >
        <header>
          <div>
            <p>RECORDED EVIDENCE CHAIN / SYNTHETIC FIXTURE</p>
            <h2 id="evidence-plate-title">Recorded evidence chain</h2>
          </div>
          <span>PUBLIC LOCATION GENERALIZED</span>
        </header>
        <EvidenceLens
          variant="dossier"
          stage={hasAuthorizedMission ? "dossier" : "sources"}
          historicalAsset={selected.historicalAsset}
          currentAsset={selected.currentAsset}
        />
        {isWorkedCase && (
          <ol className="evidence-callouts">
            {SPECIALIST_FINDINGS.map((finding, index) => (
              <li key={finding.role}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>
                  <b>{finding.role}</b>
                  {finding.finding}{" "}
                  <em>
                    {finding.limitation}{" "}
                    {EVIDENCE_SOURCES[index]?.additionalLimitation}
                  </em>
                </p>
              </li>
            ))}
          </ol>
        )}
      </section>

      {isWorkedCase && (
        <>
          <section className="dossier-challenge">
            <div>
              <p>RECORDED SKEPTIC CHALLENGE</p>
              <h2>Disagreement is part of the evidence.</h2>
            </div>
            <article>
              <span>Strongest alternative</span>
              <h3>{skepticFinding.strongestNonWellAlternative}</h3>
            </article>
            <dl>
              <div>
                <dt>Missing evidence</dt>
                <dd>
                  <ul>
                    {skepticFinding.missingEvidence.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div>
                <dt>Recommended disconfirming check</dt>
                <dd>{skepticFinding.recommendedNextCheck}</dd>
              </div>
            </dl>
          </section>

          <section className="evidence-matrix" aria-labelledby="matrix-title">
            <header>
              <p>STRUCTURED EVIDENCE</p>
              <h2 id="matrix-title">Observations stay bounded.</h2>
            </header>
            <div className="evidence-matrix__table" role="table">
              <div className="matrix-row matrix-row--header" role="row">
                <span role="columnheader">Source</span>
                <span role="columnheader">Observation</span>
                <span role="columnheader">Reliability</span>
                <span role="columnheader">Limitation</span>
              </div>
              {SPECIALIST_FINDINGS.map((finding, index) => (
                <div className="matrix-row" role="row" key={finding.role}>
                  <span role="cell">{EVIDENCE_SOURCES[index]?.label}</span>
                  <span role="cell">{finding.finding}</span>
                  <span role="cell">
                    {EVIDENCE_SOURCES[index]?.reliability}
                  </span>
                  <span role="cell">
                    {finding.limitation}{" "}
                    {EVIDENCE_SOURCES[index]?.additionalLimitation}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section
            className="recorded-policy"
            aria-labelledby="recorded-policy-title"
          >
            <header>
              <div>
                <p>DETERMINISTIC POLICY RECORD</p>
                <h2 id="recorded-policy-title">Recorded policy disposition</h2>
              </div>
              <div className="recorded-policy__outcome">
                <strong>{selected.disposition}</strong>
                <span>Recommendation is not authorization</span>
              </div>
            </header>
            <ol aria-label="Recorded policy rule summary">
              {POLICY_RULES.map((rule) => (
                <li key={rule.id}>
                  <span>{rule.id}</span>
                  <strong>{rule.rule}</strong>
                  <small>{rule.result}</small>
                </li>
              ))}
            </ol>
            <p className="recorded-policy__boundary">
              Policy records the bounded machine disposition only. A human
              separately authorizes any field action.
            </p>
          </section>

          <PublicTracePreview />

          <section
            className="public-case-action"
            aria-label="Worked case action"
          >
            <p>
              Continue into the governed workflow to create a new recorded run.
              The direct case never grants a mission.
            </p>
            <Link className="button button--primary" href="/investigate">
              Run the governed investigation <span aria-hidden="true">↗</span>
            </Link>
          </section>
        </>
      )}

      {hasAuthorizedMission ? (
        <>
          <section className="mission-brief" aria-labelledby="mission-title">
            <header>
              <p>MISSION BRIEF / HUMAN-AUTHORIZED DEMO EVENT</p>
              <h2 id="mission-title">Governed field verification</h2>
            </header>
            <div className="mission-grid">
              <div>
                <span>OBJECTIVE</span>
                <p>
                  Evaluate the generalized candidate using approved field
                  instruments and local procedures.
                </p>
              </div>
              <div>
                <span>PREREQUISITES</span>
                <p>
                  Authorized personnel, documented land access, training, PPE,
                  and calibrated gas monitoring.
                </p>
              </div>
              <div>
                <span>STOP CONDITIONS</span>
                <p>
                  Stop for access uncertainty, unexpected conditions, instrument
                  alarms, or loss of communications.
                </p>
              </div>
              <div>
                <span>UNRESOLVED</span>
                <p>
                  Asset type, present condition, and the competing equipment
                  explanation.
                </p>
              </div>
            </div>
            <HumanAuthorization gateReached approved />
          </section>

          <section className="dossier-trace">
            <TraceLedger stage="dossier" approved />
          </section>
        </>
      ) : (
        <section
          className="mission-brief mission-brief--locked"
          aria-labelledby="mission-locked-title"
        >
          <header>
            <p>MISSION BOUNDARY / SERVER VALIDATION REQUIRED</p>
            <h2 id="mission-locked-title">Mission brief locked</h2>
          </header>
          <p>
            This URL does not carry a matching server-generated mission. Direct
            navigation cannot assert approval or reveal an authorized field
            brief.
          </p>
          {!isWorkedCase && (
            <Link className="button button--primary" href="/investigate">
              Run the governed investigation <span aria-hidden="true">↗</span>
            </Link>
          )}
        </section>
      )}

      <section className="provenance-ledger" id="provenance">
        <header>
          <p>SOURCE LINEAGE</p>
          <h2>Provenance ledger</h2>
        </header>
        <dl>
          <div>
            <dt>Historical survey</dt>
            <dd>
              Synthetic demonstration composite · asset ID HIST-{selected.id}
            </dd>
          </div>
          <div>
            <dt>Current imagery</dt>
            <dd>Generalized demonstration view · asset ID AIR-{selected.id}</dd>
          </div>
          <div>
            <dt>Registry calculation</dt>
            <dd>
              Deterministic TypeScript tool · recorded output · REG-
              {selected.id}
            </dd>
          </div>
        </dl>
      </section>

      <footer className="dossier-safety">
        <b>SAFETY BOUNDARY</b>
        <div>
          <p>{FIELD_SAFETY_DISCLAIMER}</p>
          <p>
            This dossier is not site confirmation, hazard detection, land-access
            permission, or a substitute for authorized field procedures.
          </p>
        </div>
      </footer>
    </main>
  );
}
