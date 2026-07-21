import Link from "next/link";
import { BrandMark } from "@/components/brand/BrandMark";
import { EvidenceLens } from "@/components/evidence/EvidenceLens";
import { HumanAuthorization } from "@/components/investigation/HumanAuthorization";
import { PolicyLedger } from "@/components/investigation/PolicyLedger";
import { TraceLedger } from "@/components/investigation/TraceLedger";
import { CASES } from "@/components/investigation/presentation-models";

type CaseDossierProps = {
  readonly caseId: string;
  readonly missionAuthorized?: boolean;
};

const FIELD_SAFETY_DISCLAIMER =
  "Field verification requires authorized personnel, documented land access, safety training, PPE, calibrated gas monitoring, and human approval.";

export function CaseDossier({
  caseId,
  missionAuthorized = false,
}: CaseDossierProps) {
  const selected = CASES.find((item) => item.id === caseId) ?? CASES[0];

  return (
    <main className="dossier-page">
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
          <span>{selected.provenance}</span>
        </div>
        <div className="dossier-cover__title">
          <div>
            <p>{selected.location}</p>
            <h1>Evidence dossier</h1>
          </div>
          <div className="dossier-disposition">
            <span>
              {missionAuthorized
                ? "MACHINE DISPOSITION"
                : "RECORDED FIXTURE OUTCOME"}
            </span>
            <strong>{selected.disposition}</strong>
            <small>
              {missionAuthorized
                ? "Human authorization recorded separately"
                : "No authorization is asserted by this direct view"}
            </small>
          </div>
        </div>
        <div className="dossier-cover__summary">
          {missionAuthorized ? (
            <>
              <p>
                Two independent image sources support a review candidate; a
                deterministic records search finds no documented match inside
                the configured radius.
              </p>
              <p>
                The strongest competing explanation remains removed agricultural
                equipment aligned to a reused access path.
              </p>
              <p>
                Next step: authorized field personnel may evaluate the candidate
                under access, instrumentation, and stop-condition controls.
              </p>
            </>
          ) : (
            <>
              <p>{selected.summary}</p>
              <p>
                The recorded fixture outcome is visible for transparent demo
                review. It is not an authorization event.
              </p>
              <p>
                Run the investigation, satisfy the deterministic gate, and
                record the separate human event to generate a mission brief.
              </p>
            </>
          )}
        </div>
      </section>

      <section
        className="dossier-evidence"
        aria-labelledby="evidence-plate-title"
      >
        <header>
          <div>
            <p>PLATE 01 / CROSS-ERA REGISTRATION</p>
            <h2 id="evidence-plate-title">
              What the sources suggest—and what they cannot prove.
            </h2>
          </div>
          <span>PUBLIC LOCATION GENERALIZED</span>
        </header>
        <EvidenceLens
          variant="dossier"
          stage={missionAuthorized ? "dossier" : "sources"}
          historicalAsset={selected.historicalAsset}
          currentAsset={selected.currentAsset}
        />
        {missionAuthorized && (
          <ol className="evidence-callouts">
            <li>
              <span>01</span>
              <p>
                <b>Historical notation</b>
                Circular mark intersects an archived access line. Asset type
                remains unresolved.
              </p>
            </li>
            <li>
              <span>02</span>
              <p>
                <b>Current surface cue</b>
                Bounded disturbance persists near the modern path. RGB imagery
                cannot establish cause.
              </p>
            </li>
            <li>
              <span>03</span>
              <p>
                <b>Registry relationship</b>
                Deterministic lookup returns no documented match inside the
                review radius.
              </p>
            </li>
          </ol>
        )}
      </section>

      {missionAuthorized ? (
        <>
          <section className="dossier-challenge">
            <div>
              <p>ADVERSARIAL CHALLENGE</p>
              <h2>Disagreement is part of the evidence.</h2>
            </div>
            <article>
              <span>STRONGEST ALTERNATIVE</span>
              <h3>Removed agricultural equipment</h3>
              <p>
                A historical equipment pad and a later surface disturbance could
                align because both used the same access route.
              </p>
            </article>
            <dl>
              <div>
                <dt>Missing evidence</dt>
                <dd>Independent field instrument survey</dd>
              </div>
              <div>
                <dt>Disconfirming test</dt>
                <dd>Parcel-use history and authorized instrument inspection</dd>
              </div>
            </dl>
          </section>

          <section className="evidence-matrix" aria-labelledby="matrix-title">
            <header>
              <p>STRUCTURED EVIDENCE</p>
              <h2 id="matrix-title">Evidence matrix</h2>
            </header>
            <div className="evidence-matrix__table" role="table">
              <div className="matrix-row matrix-row--header" role="row">
                <span role="columnheader">Source</span>
                <span role="columnheader">Observation</span>
                <span role="columnheader">Reliability</span>
                <span role="columnheader">Limitation</span>
              </div>
              <div className="matrix-row" role="row">
                <span role="cell">Historical map</span>
                <span role="cell">
                  Circular notation near archived access line
                </span>
                <span role="cell">Legible transformed crop</span>
                <span role="cell">
                  Symbol meaning is not independently established
                </span>
              </div>
              <div className="matrix-row" role="row">
                <span role="cell">Current aerial</span>
                <span role="cell">Persistent bounded surface cue</span>
                <span role="cell">Recent generalized imagery</span>
                <span role="cell">No subsurface or material inference</span>
              </div>
              <div className="matrix-row" role="row">
                <span role="cell">Public records</span>
                <span role="cell">No documented match in review radius</span>
                <span role="cell">Deterministic computation</span>
                <span role="cell">Registry coverage may be incomplete</span>
              </div>
            </div>
          </section>

          <div className="dossier-policy" id="policy">
            <PolicyLedger stage="dossier" />
          </div>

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
          <Link className="button button--primary" href="/investigate">
            Run the governed investigation <span aria-hidden="true">↗</span>
          </Link>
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
