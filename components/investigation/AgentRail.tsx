import {
  SPECIALIST_FINDINGS,
  type InvestigationStage,
} from "@/components/investigation/presentation-models";

type AgentRailProps = {
  readonly stage: InvestigationStage;
};

const visibleAt = (stage: InvestigationStage, minimum: InvestigationStage) => {
  const order: readonly InvestigationStage[] = [
    "sources",
    "specialists",
    "skeptic",
    "gate",
    "authorization",
    "dossier",
  ];
  return order.indexOf(stage) >= order.indexOf(minimum);
};

export function AgentRail({ stage }: AgentRailProps) {
  const specialistsVisible = visibleAt(stage, "specialists");
  const skepticVisible = visibleAt(stage, "skeptic");

  return (
    <aside className="agent-rail" aria-label="Structured specialist outputs">
      <div className="rail-heading">
        <span>REASONING BOUNDARIES</span>
        <b>{specialistsVisible ? "VALIDATED" : "QUEUED — RUN NOT STARTED"}</b>
      </div>

      <div className="specialist-stack">
        {SPECIALIST_FINDINGS.map((finding, index) => (
          <article
            className={`agent-finding ${specialistsVisible ? "is-visible" : "is-pending"}`}
            key={finding.role}
          >
            <header>
              <span className="agent-index">0{index + 1}</span>
              <div>
                <h3>{finding.role}</h3>
                <p>{finding.boundary}</p>
              </div>
              <b>{specialistsVisible ? finding.state : "QUEUED"}</b>
            </header>
            {specialistsVisible ? (
              <div className="finding-body">
                <p>{finding.finding}</p>
                <small>
                  <b>LIMITATION</b> {finding.limitation}
                </small>
              </div>
            ) : (
              <div className="finding-pending" role="status">
                Evidence boundary locked. Awaiting recorded run.
              </div>
            )}
          </article>
        ))}
      </div>

      <article
        className={`skeptic-finding ${skepticVisible ? "is-visible" : "is-pending"}`}
      >
        <header>
          <p>ADVERSARIAL PASS · AFTER VALIDATION</p>
          <h3>Skeptic</h3>
        </header>
        {skepticVisible ? (
          <div>
            <p className="skeptic-lead">Strongest alternative</p>
            <p>
              The paired marks could reflect removed agricultural equipment
              aligned by a reused access route.
            </p>
            <dl>
              <div>
                <dt>Missing evidence</dt>
                <dd>Independent field instrument survey</dd>
              </div>
              <div>
                <dt>Disconfirming test</dt>
                <dd>Compare historical parcel-use records</dd>
              </div>
            </dl>
          </div>
        ) : (
          <p className="skeptic-locked">
            QUEUED — locked until all specialist outputs validate.
          </p>
        )}
      </article>
    </aside>
  );
}
