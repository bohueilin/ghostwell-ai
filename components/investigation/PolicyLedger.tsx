import {
  POLICY_RULES,
  type InvestigationStage,
} from "@/components/investigation/presentation-models";
import type { GateResult } from "../../src/domain/types";

type PolicyLedgerProps = {
  readonly stage: InvestigationStage;
  readonly gateResult?: GateResult;
};

const gateReached = (stage: InvestigationStage) =>
  ["gate", "authorization", "dossier"].includes(stage);

const displayValue = (value: string | number | boolean | null): string => {
  if (value === null) return "—";
  return typeof value === "boolean"
    ? String(value).toUpperCase()
    : String(value);
};

export function PolicyLedger({ stage, gateResult }: PolicyLedgerProps) {
  const isResolved = gateReached(stage);
  const rows = gateResult
    ? gateResult.rules.map((serverRule) => {
        const presentation = POLICY_RULES.find(
          ({ id }) => id === serverRule.ruleId,
        );
        return {
          id: serverRule.ruleId,
          rule: presentation?.rule ?? serverRule.rationale,
          observed: displayValue(serverRule.observedValue),
          threshold: displayValue(serverRule.threshold),
          result:
            serverRule.status === "passed"
              ? "PASS"
              : serverRule.status === "failed"
                ? "FAIL"
                : "N/A",
        } as const;
      })
    : POLICY_RULES;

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
        {rows.map((rule) => {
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
          {isResolved
            ? (gateResult?.disposition ?? "FIELD_VERIFICATION_RECOMMENDED")
            : "PENDING"}
        </strong>
        <p>
          Machine disposition only. Human authorization remains a separate
          event.
        </p>
      </footer>
    </section>
  );
}
