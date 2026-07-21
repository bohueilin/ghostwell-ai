import {
  SPECIALIST_FINDINGS,
  type InvestigationStage,
} from "@/components/investigation/presentation-models";
import type { InvestigationRun } from "../../src/domain/types";

type AgentRailProps = {
  readonly stage: InvestigationStage;
  readonly run?: InvestigationRun;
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

const findingState = (status: string | undefined, fallback: string) =>
  status === undefined ? fallback : status.replaceAll("_", " ").toUpperCase();

export function AgentRail({ stage, run }: AgentRailProps) {
  const specialistsVisible = visibleAt(stage, "specialists");
  const skepticVisible = visibleAt(stage, "skeptic");
  const specialistFindings = [
    {
      ...SPECIALIST_FINDINGS[0],
      finding:
        run?.mapFinding?.symbolDescription ?? SPECIALIST_FINDINGS[0].finding,
      limitation:
        run?.mapFinding?.strongestAmbiguity ??
        SPECIALIST_FINDINGS[0].limitation,
      state: findingState(
        run?.mapFinding?.status,
        SPECIALIST_FINDINGS[0].state,
      ),
    },
    {
      ...SPECIALIST_FINDINGS[1],
      finding:
        run?.aerialFinding?.visibleSurfaceCues.join(" ") ||
        SPECIALIST_FINDINGS[1].finding,
      limitation:
        run?.aerialFinding?.strongestAlternativeExplanation ??
        SPECIALIST_FINDINGS[1].limitation,
      state: findingState(
        run?.aerialFinding?.status,
        SPECIALIST_FINDINGS[1].state,
      ),
    },
    {
      ...SPECIALIST_FINDINGS[2],
      finding: run?.registryResult
        ? `Registry relationship: ${run.registryResult.relationship.replaceAll("_", " ").toLowerCase()}.`
        : SPECIALIST_FINDINGS[2].finding,
      state: run?.registryResult
        ? "TOOL VERIFIED"
        : SPECIALIST_FINDINGS[2].state,
    },
  ] as const;
  const skeptic = run?.skepticFinding;

  return (
    <aside
      className={`agent-rail ${skepticVisible ? "agent-rail--skeptic-focus" : ""}`}
      aria-label="Structured specialist outputs"
    >
      <div className="rail-heading">
        <span>REASONING BOUNDARIES</span>
        <b>{specialistsVisible ? "VALIDATED" : "QUEUED — RUN NOT STARTED"}</b>
      </div>

      <div className="specialist-stack">
        {specialistFindings.map((finding, index) => (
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
              {skeptic?.strongestNonWellAlternative ??
                "The paired marks could reflect removed agricultural equipment aligned by a reused access route."}
            </p>
            <dl>
              <div>
                <dt>Missing evidence</dt>
                <dd>
                  {skeptic?.missingEvidence[0] ??
                    "Independent field instrument survey"}
                </dd>
              </div>
              <div>
                <dt>Disconfirming test</dt>
                <dd>
                  {skeptic?.recommendedNextCheck ??
                    "Compare historical parcel-use records"}
                </dd>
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
