import {
  STAGE_SEQUENCE,
  TRACE_STEPS,
  type InvestigationStage,
} from "@/components/investigation/presentation-models";

type TraceLedgerProps = {
  readonly stage: InvestigationStage;
  readonly approved?: boolean;
};

export function TraceLedger({ stage, approved = false }: TraceLedgerProps) {
  const activeIndex = STAGE_SEQUENCE.indexOf(stage);

  return (
    <section className="trace-ledger" aria-label="Replayable audit trace">
      <header>
        <span>AUDIT TRACE</span>
        <b>STRUCTURED EVENTS · NO PRIVATE REASONING</b>
      </header>
      <ol>
        {TRACE_STEPS.map((step, index) => {
          const complete =
            index < activeIndex || (step === "authorize" && approved);
          const active = index === activeIndex;
          return (
            <li
              className={complete ? "is-complete" : active ? "is-active" : ""}
              key={step}
            >
              <span aria-hidden="true">
                {complete ? "✓" : String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <b>{step}</b>
                <small>
                  {complete
                    ? `T+0${index + 1}:2${index}`
                    : active
                      ? "CURRENT"
                      : "PENDING"}
                </small>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
