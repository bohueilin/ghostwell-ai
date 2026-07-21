import {
  POLICY_RULES,
  type InvestigationStage,
} from "@/components/investigation/presentation-models";

type PolicyLedgerProps = {
  readonly stage: InvestigationStage;
};

const gateReached = (stage: InvestigationStage) =>
  ["gate", "authorization", "dossier"].includes(stage);

export function PolicyLedger({ stage }: PolicyLedgerProps) {
  const isResolved = gateReached(stage);

  return (
    <section className="policy-ledger" aria-labelledby="policy-title">
      <header>
        <div>
          <p>DETERMINISTIC POLICY LEDGER</p>
          <h2 id="policy-title">Permission is code.</h2>
        </div>
        <span className="policy-engine">TYPE-SAFE RULE ENGINE</span>
      </header>

      <div
        className="policy-table"
        role="table"
        aria-label="Evidence gate rules"
      >
        <div className="policy-row policy-row--header" role="row">
          <span role="columnheader">Rule</span>
          <span role="columnheader">Requirement</span>
          <span role="columnheader">Observed</span>
          <span role="columnheader">Threshold</span>
          <span role="columnheader">Result</span>
        </div>
        {POLICY_RULES.map((rule) => {
          const result = !isResolved ? "WAIT" : rule.result;
          return (
            <div className="policy-row" role="row" key={rule.id}>
              <span role="cell">{rule.id}</span>
              <span role="cell">{rule.rule}</span>
              <span role="cell">{rule.observed}</span>
              <span role="cell">{rule.threshold}</span>
              <span
                role="cell"
                className={`rule-result rule-result--${result.toLowerCase()}`}
              >
                <i aria-hidden="true">
                  {result === "PASS" ? "✓" : result === "WAIT" ? "·" : "!"}
                </i>
                {result}
              </span>
            </div>
          );
        })}
      </div>

      <footer>
        <span>DISPOSITION</span>
        <strong>
          {isResolved ? "FIELD_VERIFICATION_RECOMMENDED" : "PENDING"}
        </strong>
        <p>
          Machine disposition only. Human authorization remains a separate
          event.
        </p>
      </footer>
    </section>
  );
}
